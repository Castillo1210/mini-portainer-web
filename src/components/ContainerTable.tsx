import type { DockerContainer } from "../types";

// 1. Definimos las Props (Propiedades) => Actualizamos la interfaz para aceptar la nueva función
// Esto es como definir los parámetros que recibe una función
// Le decimos a TypeScript: "Este componente necesita un arreglo de contenedores".
interface Props {
    containers: DockerContainer[];
    onToggleState: (id: string) => void; // Es una función que recibe un string y no devuelve nada (void)
    onDelete: (id: string) => void; // <- Nueva propiedad
}

// 2. Creamos el componente => Extraemos la nueva propiedad => Extraemos 'onDelete' de las Props
export const ContainerTable = ({ containers, onToggleState, onDelete }: Props) => {
    return (
        <table border={1} style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Imagen</th>
                    <th>Estado</th>
                    <th>Puertos</th>
                    <th>Acciones</th> {/** Nueva columna */}
                </tr>
            </thead>
            <tbody>
                {/* 3. El método .map() es el "foreach" de React para dibujar listas */}
                {containers.map((container) => (
                    <tr key={container.id}>
                        <td>{container.id}</td>
                        <td>{container.name}</td>
                        <td>{container.image}</td>
                        <td style={{
                            color: container.state === 'running' ? 'green' : 'red',
                            fontWeight: 'bold'
                        }}>
                            {container.state}
                        </td>
                        <td>{container.ports}</td>
                        <td>
                            {/** 3.1. Agregamos el botón que ejecuta la función al hacer click */}
                            <button 
                                onClick={() => onToggleState(container.id)}
                                style={{ marginRight: '8px' }} // Un poco de margen para separar los botones
                            >
                                {container.state === 'running' ? 'Detener 🛑' : 'Iniciar ▶️'}
                            </button>

                            {/** 3. NUEVO BOTÓN DE ELIMINAR */}
                            <button
                                onClick={() => onDelete(container.id)}
                                style={{
                                    backgroundColor: '#ff4d4f', // Color rojo para acciones destructivas
                                    color: 'white',
                                    border: 'none',
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                }}
                            >
                                Eliminar 🗑️
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
};