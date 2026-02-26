import { useState, useEffect } from "react";
import { ContainerTable } from "./components/ContainerTable";
import type { DockerContainer } from "./types";


function App() {
  // 2. Inicializamos el estado
  // 'containers' es nuestra variable actual.
  // 'setContainers' es la ÚNICA función autorizada para modificar 'containers'
  // Iniciamos el estado como un arreglo vacío (ya no usamos mockContainers)
  const [containers, setContainers] = useState<DockerContainer[]>([]);

  // 1. Nuevo estado: Guardará lo que el usuario escriba en el buscador.
  // Inicia como un string vacío.
  const [searchTerm, setSearchTerm] = useState('');

  // 3. Usamos useEffect para buscar los datos reales
  useEffect(() => {
    // Definimos la función asíncrona
    const fetchContainers = async () => {
      try {
        // Hacemos la petición al backend de NestJS
        const response = await fetch('http://localhost:3000/api/containers');
        const data = await response.json();

        // Actualizamos el estado con los datos reales de tu Docker
        setContainers(data);
      } catch (error) {
        console.error('Error al obtener los contenedores:', error);
      }
    };

    // Ejecutamos la función
    fetchContainers();
  }, []); // 4. IMPORTANTE: Este arreglo vacío [] le dice a React que lo ejecute SOLO UNA VEZ al cargar la página.

  // 3. Creamos una función para cambiar el estado de un contenedor específico => Reemplazo de la función toggleContainerState
  const toggleContainerState = async (id: string) => {
    // 1. Buscamos el contenedor actual para saber si debemos iniciarlo o detenerlo
    const containerToToggle = containers.find(c => c.id === id);
    if (!containerToToggle) return;

    // 2. Definimos que acción enviar a la API
    const action = containerToToggle.state == 'running' ? 'stop' : 'start';

    try {
      // 3. Hacemos la petición POST al backend
      // Usamos await para que REACT espere a que Docker termine de procesar el comando
      await fetch(`http://localhost:3000/api/containers/${id}/${action}`, {
        method: 'POST'
      });

      // 4. Si la petición fue exitosa (no lanzó error), actualizamos la interfaz visualmente
      // .map recorre los contenedores. Si encuentra el ID que buscamos, invierte su estado
      const updatedContainers = containers.map(container => {
        if (container.id === id) {
          return {
            ...container, // Copia todas las propiedades actuales
            state: action == 'start' ? 'running' : 'exited'
          } as DockerContainer; // Forzamos el tipo para que TS no se queje de los literales
        }
        return container; // Si no es el ID, lo deja igual
      });
      // Le decimos a React: "Aquí tienes la nueva lista, actualiza la pantalla"
      setContainers(updatedContainers);
    } catch (error) {
      console.error('Error al intentar cambiar el estado en Docker:', error);
      alert('Hubo un error al comunicarse con el motor de Docker');
    }
  };

  // NUEVA FUNCIÓN: Eliminar un contenedor
  const deleteContainer = (id: string) => {
    // Usamos .filter() para decirle a React:
    // "Quédate con todos los contenedores cuyo ID sea diferente al que quiero borrar"
    const remainingContainers = containers.filter(container => container.id !== id);
    setContainers(remainingContainers);
  };

  // 2. ESTADO DERIVADO: Filtramos la lista original basándonos en el texto de búsqueda
  // No necesitamos un useState para esto, se calcula "al vuelo" cada vez que la pantalla se actualiza
  const filteredContainers = containers.filter(container =>
    container.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Mini Portainer 🐳</h1>
      <p>Panel de control de contenedores locales</p>

      {/** 3. El BUSCADOR (Input controlado) */}
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Buscar contenedor por nombre..."
          value={searchTerm} // El valor está atado al estado
          onChange={(e) => setSearchTerm(e.target.value)} // Al escribir, actualizamos el estado
          style={{ padding: '8px', width: '300px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
      </div>

      {/* Aquí renderizamos el componente y le pasamos los datos falsos por la propiedad 'containers' */}
      {/** 4. Pasamos la lista actual y la función a nuestra tabla => Ahora pasamos la lista FILTRADA a la tabla, no la original */}
      <ContainerTable 
        containers={filteredContainers} 
        onToggleState={toggleContainerState}
        onDelete={deleteContainer}
      />
    </div>
  );
}

export default App
