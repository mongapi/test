# MonGame - Sistema de Aprendizaje Inmersivo

Proyecto integral para gestión de sala inmersiva con control docente y estaciones interactivas.

## Stack Tecnológico

- **Backend:** Laravel 11 (API)
- **Frontend:** React + Vite + Tailwind 4 (Atomic Design)
- **Infraestructura:** Docker Compose (Nginx, MySQL, PHP 8.2)

## Instalación y Despliegue

### 1. Requisitos Previos

- Docker Desktop instalado y corriendo.
- Git.

## Dependencias usadas

motion: Para todas las animaciones (entradas suaves, tarjetas, etc.).

lucide-react: Para los iconos (Gamepads, Wifi, Settings).

three: Lo que pediste (Motor 3D).

clsx y tailwind-merge: Utildades obligatorias para que funcionen las clases de Tailwind condicionales (la función cn que usa Shadcn).

comando: docker-compose exec frontend pnpm add motion lucide-react three clsx tailwind-merge

# Librerias Laravel

docker-compose exec app composer install
docker-compose exec app php artisan key:generate

# Crear imagen

docker-compose up -d --build

# Ejecutar

docker-compose up -d

## Componente carta 3D reutilizable

Creamos un componente altamente reutilizable para React Three Fiber llamado Card3D para que pueda ser importador directamente en cualquiera de tus escenas 3D o minijuegos.

Este componente está diseñado con las siguiente especificaciones:

    - Separar la lógica de la carta de su presentación y animándola con físicas (rotación y un escalado al hacer hover).

    - Diferenciación de Caras (front y back): Le puedes pasar el contenido que quieres que renderice delante y detrás mediante props.

    - Puedes pasar la prop isFlipped (ej. desde un estado global de una partida de memory), con lo que el padre controla la carta por completo (Componente Controlado).

    - O puedes no pasarla y dejar que la carta se gire automáticamente al hacer click.

    - Bloqueo (Opcional): La prop canFlipOnClick te permite desactivar que se dé la vuelta (por ejemplo, si en tu juego de memoria esa pareja ya ha sido descubierta).

    - Callbacks Universales: Devuelve onClick normal (para seleccionar con el ratón en la ordenación) y onFlip(newState) para avisar al juego de memoria o minijuego si una carta se ha destapado.

    - Composición via ...props: Se le ha hecho spread a la raíz de la carta, lo que significa que puedes usar librerías como @use-gesture/react y pasarle algo como ...bind() al componente sin reescribir nada.


## añadimos un router

instalamos react-router-dom para implementar un sistema de enrutamiento dentro de App.jsx

