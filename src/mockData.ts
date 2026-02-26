import type { DockerContainer } from './types';

export const mockContainers: DockerContainer[] = [
    {
        id: 'a1b2c3d4',
        name: 'mi_base_de_datos',
        image: 'mysql:8.0',
        state: 'running',
        ports: '3306:3306'
    },
    {
        id: 'e5f6g7h8',
        name: 'api_backend',
        image: 'nginx:alpine',
        state: 'exited',
        ports: '80:80'
    },
    {
        id: 'j9k1l2m3',
        name: 'fronted',
        image: 'react:typescript',
        state: 'running',
        ports: '8080:5173'
    }
];