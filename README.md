# Ferretería "El Tornillo Feliz"

Este proyecto es un frontend basado en React para una ferretería, integrado con una API de backend en Node.js.

## Cómo Ejecutar el Proyecto

Para poner en marcha este proyecto en tu máquina local, sigue estos pasos:

### 1. Clonar el Repositorio

Si aún no lo has hecho, clona el repositorio del proyecto:

```bash
git clone <url-del-repositorio>
cd ferreteria
```

### 2. Configuración del Backend (API)

La API del backend se encuentra en el directorio `api-ferreteria`.

1.  **Navega al directorio del backend:**

    ```bash
    cd api-ferreteria
    ```

2.  **Instala las dependencias:**

    ```bash
    npm install
    ```

3.  **Inicia el servidor del backend:**

    ```bash
    node server.js
    ```

    El servidor de la API debería estar funcionando, normalmente en `http://localhost:4000`.

### 3. Configuración del Frontend (Aplicación React)

La aplicación React del frontend se encuentra en el directorio raíz del proyecto.

1.  **Vuelve al directorio raíz del proyecto:**

    ```bash
    cd ..
    ```

2.  **Instala las dependencias:**

    ```bash
    npm install
    ```

3.  **Inicia el servidor de desarrollo de React:**

    ```bash
    npm start
    ```

    Esto abrirá la aplicación en tu navegador, usualmente en `http://localhost:3000`.

## Scripts Disponibles (Create React App)

En el directorio del proyecto, puedes ejecutar:

### `npm start`

Ejecuta la aplicación en modo de desarrollo.
Abre [http://localhost:3000](http://localhost:3000) para verla en tu navegador.

La página se recargará cuando hagas cambios.
También puedes ver cualquier error de lint en la consola.

### `npm test`

Inicia el ejecutor de pruebas en modo interactivo de observación.
Consulta la sección sobre [ejecución de pruebas](https://facebook.github.io/create-react-app/docs/running-tests) para más información.

### `npm run build`

Compila la aplicación para producción en la carpeta `build`.
Empaqueta correctamente React en modo de producción y optimiza la compilación para el mejor rendimiento.

La compilación está minificada y los nombres de archivo incluyen los hashes.
¡Tu aplicación está lista para ser desplegada!

Consulta la sección sobre [despliegue](https://facebook.github.io/create-react-app/docs/deployment) para más información.

### `npm run eject`

**Nota: esta es una operación unidireccional. Una vez que haces `eject`, ¡no hay vuelta atrás!**

Si no estás satisfecho con la herramienta de compilación y las opciones de configuración, puedes `eject` en cualquier momento. Este comando eliminará la única dependencia de compilación de tu proyecto.

En su lugar, copiará todos los archivos de configuración y las dependencias transitivas (webpack, Babel, ESLint, etc) directamente en tu proyecto para que tengas control total sobre ellos. Todos los comandos, excepto `eject`, seguirán funcionando, pero apuntarán a los scripts copiados para que puedas ajustarlos. En este punto, estás por tu cuenta.

No tienes que usar `eject` nunca. El conjunto de características curadas es adecuado para despliegues pequeños y medianos, y no deberías sentirte obligado a usar esta característica. Sin embargo, entendemos que esta herramienta no sería útil si no pudieras personalizarla cuando estés listo para ello.

## Aprende Más

Puedes aprender más en la [documentación de Create React App](https://facebook.github.io/create-react-app/docs/getting-started).

Para aprender React, consulta la [documentación de React](https://reactjs.org/).

### División de Código

Esta sección se ha movido aquí: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Análisis del Tamaño del Paquete

Esta sección se ha movido aquí: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Creación de una Aplicación Web Progresiva

Esta sección se ha movido aquí: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Configuración Avanzada

Esta sección se ha movido aquí: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Despliegue

Esta sección se ha movido aquí: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` falla al minificar

Esta sección se ha movido aquí: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
