// Definimos los estados posibles que puede tener un contenedor
export type ContainerState = 'running' | 'exited' | 'paused' | 'dead';

// Definimos la estructura exacta de nuestro contenedor
export interface DockerContainer {
    id: string;
    name: string;
    image: string;
    state: ContainerState;
    ports: string;
}