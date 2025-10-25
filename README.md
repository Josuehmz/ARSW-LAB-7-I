# WebSockets Primer - Spring Boot, WebSockets y ReactJS
## Autor: Josué Hernandez
Este proyecto es una aplicación web que demuestra el uso de WebSockets para comunicación bidireccional en tiempo real entre el cliente y el servidor.

## Arquitectura

La aplicación utiliza:
- **Spring Boot** como servidor web y de aplicaciones
- **WebSockets** para establecer la conexión bidireccional
- **ReactJS** como cliente pesado en el navegador

El servidor hace un broadcast de un mensaje cada 5 segundos a todos los clientes conectados.

## Requisitos

- Java 8 o superior
- Maven 3.x

## Estructura del Proyecto

```
websocketsprimer/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── co/edu/escuelaing/websocketsprimer/
│   │   │       ├── WSStartApp.java                    # Clase principal
│   │   │       ├── WebController.java                 # Controlador REST
│   │   │       ├── endpoints/
│   │   │       │   └── TimerEndpoint.java            # Endpoint WebSocket
│   │   │       ├── components/
│   │   │       │   └── TimedMessageBroker.java       # Broadcaster de mensajes
│   │   │       └── configuration/
│   │   │           └── WSConfigurator.java           # Configuración
│   │   └── resources/
│   │       └── static/
│   │           ├── index.html                        # Página principal
│   │           └── js/
│   │               └── WSComponent.jsx               # Componente React
└── pom.xml
```

## Compilar y Ejecutar

### 1. Compilar el proyecto

```bash
mvn clean package
```

### 2. Ejecutar la aplicación

```bash
mvn spring-boot:run
```

O también:

```bash
java -jar target/websocketsprimer-1.0-SNAPSHOT.jar
```

### 3. Verificar que el servidor está funcionando

Abrir en el navegador:
```
http://localhost:8081/status
```

Deberías ver un mensaje JSON con la fecha, hora y estado del servidor.

### 4. Probar la aplicación WebSocket

Abrir en el navegador:
```
http://localhost:8081/index.html
```

Deberías ver los mensajes del servidor actualizándose cada 5 segundos.

## Funcionalidad

- El servidor envía un mensaje con la hora actual cada 5 segundos
- El cliente se conecta automáticamente al servidor mediante WebSocket
- Los mensajes se muestran en tiempo real en la página web
- Soporta múltiples clientes conectados simultáneamente

## Tecnologías Utilizadas

- **Spring Boot 2.3.1** - Framework de aplicaciones
- **WebSockets (Java API)** - Para comunicación bidireccional
- **React 16** - Librería de UI
- **Babel** - Para transpilar JSX a JavaScript
- **Maven** - Gestión de dependencias

## Endpoints

- `GET /status` - Verifica el estado del servidor (REST)
- `WS /timer` - Endpoint WebSocket para recibir actualizaciones en tiempo real



