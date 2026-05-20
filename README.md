# Tasks Backend API

Una API RESTful construida con Express.js para la gestión de tareas y metas. Este proyecto proporciona endpoints para crear, leer y eliminar tareas y metas, con un sistema de autenticación simple.

## 🚀 Características

- **Gestión de Tareas**: Crear, listar y eliminar tareas
- **Gestión de Metas**: Crear, listar y eliminar metas
- **Autenticación Simple**: Sistema de autorización basado en headers
- **Persistencia con MongoDB**: Datos almacenados en base de datos MongoDB
- **Logging**: Integración con Morgan para registro de peticiones
- **Manejo de Errores**: Gestión robusta de errores HTTP
- **CORS**: Configuración de CORS para permitir peticiones desde otros orígenes

## 📋 Requisitos Previos

- Node.js (versión 14 o superior)
- npm (gestor de paquetes de Node.js)
- MongoDB (local o en la nube con MongoDB Atlas)

## 🛠️ Instalación

1. Clona el repositorio:
```bash
git clone <repository-url>
cd tasksbackend
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno creando un archivo `.env`:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/tasksAndGoals?appName=Cluster0
DATABASE=MONGODB
PORT=3000
```

## 🏃‍♂️ Ejecución

Para iniciar el servidor en modo desarrollo:

```bash
npm start
```

El servidor se iniciará en el puerto 3000 por defecto. Puedes especificar un puerto diferente usando la variable de entorno `PORT`:

```bash
PORT=8080 npm start
```

## 🔐 Autenticación

Esta API requiere autenticación para todas las peticiones. Debes incluir el header `Authorization` con el valor `123456`:

```
Authorization: 123456
```

## 📚 Endpoints Disponibles

### Tareas (/tasks)

#### Obtener todas las tareas
```http
GET /tasks/getTasks
```

**Respuesta:**
```json
[]
```

#### Agregar una nueva tarea
```http
POST /tasks/addTask
```

**Body:**
```json
{
  "name": "Nombre de la tarea",
  "description": "Descripción de la tarea",
  "dueDate": "2024-12-31"
}
```

**Respuesta:**
```json
[
  {
    "_id": "6a0e28a89ce84ac13a32787b",
    "name": "Nombre de la tarea",
    "description": "Descripción de la tarea",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "createdAt": "2026-05-20T21:00:00.000Z",
    "updatedAt": "2026-05-20T21:00:00.000Z"
  }
]
```

#### Eliminar una tarea
```http
DELETE /tasks/removeTask/:id
```

**Parámetros:**
- `id`: ID de la tarea a eliminar

**Respuesta:**
```json
[]
```

### Metas (/goals)

#### Obtener todas las metas
```http
GET /goals/getGoals
```

**Respuesta:**
```json
[]
```

#### Agregar una nueva meta
```http
POST /goals/addGoal
```

**Body:**
```json
{
  "name": "Nombre de la meta",
  "description": "Descripción de la meta",
  "dueDate": "2024-12-31"
}
```

**Respuesta:**
```json
[
  {
    "_id": "6a0e28a89ce84ac13a32787c",
    "name": "Nombre de la meta",
    "description": "Descripción de la meta",
    "dueDate": "2024-12-31T00:00:00.000Z",
    "createdAt": "2026-05-20T21:00:00.000Z",
    "updatedAt": "2026-05-20T21:00:00.000Z"
  }
]
```

#### Eliminar una meta
```http
DELETE /goals/removeGoal/:id
```

**Parámetros:**
- `id`: ID de la meta a eliminar

**Respuesta:**
```json
[]
```

### Otros Endpoints

#### Página principal
```http
GET /
```
Devuelve la página HTML principal generada con Pug.

#### Usuarios
```http
GET /users
```
Endpoint de usuarios básico.

## 🏗️ Estructura del Proyecto

```
tasksbackend/
├── bin/
│   └── www              # Script de inicio del servidor
├── config/              # Configuración de la base de datos
│   └── db.js             # Conexión a MongoDB
├── models/              # Modelos Mongoose
│   ├── tasks.js          # Modelo de Task
│   └── goals.js          # Modelo de Goal
├── public/              # Archivos estáticos
├── routes/              # Definición de rutas
│   ├── index.js         # Ruta principal
│   ├── tasks.js         # Rutas de tareas
│   ├── goals.js         # Rutas de metas
│   └── users.js         # Rutas de usuarios
├── views/               # Plantillas Pug
├── app.js               # Configuración principal de Express
├── package.json         # Dependencias y scripts
├── .env                 # Variables de entorno
├── .gitignore           # Archivos ignorados por Git
├── Dockerfile           # Configuración de Docker
└── README.md            # Este archivo
```

## 📦 Dependencias

- **express** (v5.2.1): Framework web para Node.js
- **mongoose** (v9.6.2): ODM para MongoDB
- **morgan** (v1.10.1): Middleware para logging de peticiones HTTP
- **cors** (v2.8.5): Middleware para CORS
- **dotenv** (v16.4.5): Carga de variables de entorno
- **cookie-parser** (v1.4.4): Middleware para parsear cookies
- **debug** (v2.6.9): Utilidad de debugging
- **http-errors** (v1.6.3): Creación de errores HTTP
- **pug** (v3.0.4): Motor de plantillas

## ⚙️ Configuración

### Variables de Entorno

- `PORT`: Puerto en el que se ejecutará el servidor (default: 3000)
- `MONGO_URI`: URI de conexión a MongoDB
- `DATABASE`: Tipo de base de datos a usar (MONGODB)

### Configuración del Servidor

El servidor se configura automáticamente con:
- Motor de plantillas Pug
- Middleware para parsear JSON y URL-encoded bodies
- Servir archivos estáticos desde la carpeta `public`
- Logging de peticiones con Morgan
- Middleware de autenticación global
- Middleware de CORS
- Conexión a MongoDB (si DATABASE=MONGODB)

## 🔧 Desarrollo

### Logging

La aplicación utiliza Morgan para logging de peticiones. En modo desarrollo, verás las peticiones en la consola:

```
GET /tasks/getTasks 200 5.234 ms - 2
POST /tasks/addTask 200 12.456 ms - 45
```

### Manejo de Errores

La aplicación incluye manejo de errores para:
- 404: Recursos no encontrados
- 401: No autorizado (autenticación fallida)
- 500: Errores del servidor

## 🐛 Problemas Conocidos

1. **Validación Básica**: La validación de datos es mínima y podría mejorarse.
2. **Autenticación Simple**: El sistema de autenticación es muy básico y no es seguro para producción.

## 🚀 Mejoras Futuras

- [ ] Sistema de autenticación más robusto (JWT)
- [ ] Validación de datos mejorada
- [ ] Tests unitarios y de integración
- [ ] Documentación con Swagger/OpenAPI
- [ ] Rate limiting
- [ ] Paginación de resultados
- [ ] Filtros y búsqueda avanzada

## 📝 Ejemplos de Uso

### Con cURL

```bash
# Obtener tareas
curl -H "Authorization: 123456" http://localhost:3000/tasks/getTasks

# Agregar tarea
curl -X POST \
  -H "Authorization: 123456" \
  -H "Content-Type: application/json" \
  -d '{"name":"Estudiar Node.js","description":"Completar tutorial","dueDate":"2024-12-31"}' \
  http://localhost:3000/tasks/addTask

# Eliminar tarea (usando ObjectId de MongoDB)
curl -X DELETE \
  -H "Authorization: 123456" \
  http://localhost:3000/tasks/removeTask/6a0e28a89ce84ac13a32787b
```

### Con Postman

1. Configura el header `Authorization` con valor `123456`
2. Usa los siguientes endpoints:
   - `GET http://localhost:3000/tasks/getTasks`
   - `POST http://localhost:3000/tasks/addTask`
   - `DELETE http://localhost:3000/tasks/removeTask/:id`
   - `GET http://localhost:3000/goals/getGoals`
   - `POST http://localhost:3000/goals/addGoal`
   - `DELETE http://localhost:3000/goals/removeGoal/:id`

## 🐳 Docker

Para ejecutar la aplicación con Docker:

1. Construye la imagen:
```bash
docker build -t tasksbackend .
```

2. Ejecuta el contenedor:
```bash
docker run -p 3000:3000 --env-file .env tasksbackend
```

## 📄 Licencia

Este proyecto es para fines educativos. No se especifica una licencia particular.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor, sigue estos pasos:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crea un Pull Request

## 📞 Contacto

Si tienes preguntas o sugerencias, por favor abre un issue en el repositorio.
