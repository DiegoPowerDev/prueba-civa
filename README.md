# Prueba técnica de Gestión de Buses

Este proyecto es una aplicación web para **gestionar y visualizar información de buses**, desarrollada con **React** en el frontend y **Spring Boot** en el backend.

---

## Tecnologías utilizadas

### Frontend

- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **TanStack Table** para la gestión de tablas y paginación
- **Zustand** para manejo de estado global

### Backend

- **Spring Boot 3.5.6**
- **Java 17**
- **Spring Web**
- **Spring Security**
- **Spring Data JPA / Hibernate**
- **PostgreSQL**
- **Lombok**

### Herramientas adicionales

- Git & GitHub
- Postman
- VS Code / IntelliJ IDEA
- Docker
- Node 22.16.0
- NPM 10.9.2

---

## Funcionalidades

### Frontend

- Mostrar la lista de buses en una **tabla dinámica con paginación y búsqueda**.
- Cambiar la **cantidad de elementos por página** dinámicamente.
- Manejo de **loading spinner** mientras se cargan los datos.
- Soporte para **ordenamiento** y **filtros globales** en la tabla.
- Vista de detalle de cada elemento de la tabla.

### Backend

- Endpoints REST para:
  - Listar buses(paginación por defecto:10 elementos por pagina): `/bus`
  - Listar buses con paginación: `/bus?page=X&size=Y`
  - Obtener un bus por ID: `/bus/{id}`
  - Obtener la cantidad total de buses: `/bus/count`
- Arquitectura: `Clean Architecture`.
- Generación de tablas: `buses` y `marcas`
- Seguridad de Endpoints con Spring Security y configuración CORS para frontend en React (`http://localhost:5173`)
- Manejo de errores y respuestas adecuadas (`404` cuando no se encuentra un bus).
- Datos de prueba en resources/data.sql

### Base de datos

**PostgreSQL**

- Username=postgres
- Password=postgres
- Db=busesdb
- Port=5432

## Usuario administrador por defecto

- username=admin
- password=1234

## Despliegue rápido

Para levantar la aplicación de manera rápida con Docker y Docker Compose:

1. Asegúrate de tener Docker instalado y corriendo.
2. Ejecuta el script `run.sh`:

```bash
chmod +x run.sh
./run.sh
```
