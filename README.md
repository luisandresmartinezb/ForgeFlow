# ForgeFlow

Aplicación web de gestión de proyectos desarrollada con **Angular**, que permite organizar tareas, proyectos y flujos de trabajo mediante un dashboard moderno y un tablero Kanban interactivo.

---

## Descripción

ForgeFlow es una SPA (Single Page Application) orientada a la productividad, donde el usuario puede:

- Gestionar proyectos con documentación y enlaces
- Crear, editar y eliminar tareas
- Organizar tareas mediante un tablero Kanban con drag & drop
- Simular autenticación de usuario (login + registro con confirmación)
- Persistir datos en el navegador

---

## Tecnologías

- Angular (Standalone Components)
- TypeScript
- Angular CDK (Drag & Drop)
- Angular Material
- SCSS
- LocalStorage (simulación de backend)

---

## Autenticación

- Registro de usuario con confirmación simulada
- Login con validación
- Protección de rutas mediante Auth Guard
- Logout funcional

---

## Funcionalidades

### Dashboard
- Panel principal con navegación
- Acceso rápido a proyectos, tareas y Kanban

### Proyectos
- Crear proyectos
- Añadir enlaces a GitHub
- Añadir documentos (Google Drive / Word)
- Eliminar proyectos
- Persistencia en LocalStorage

### Tareas
- Crear tareas con:
  - Título
  - Descripción
  - Fecha límite
- Editar tareas
- Eliminar tareas

### Kanban
- Columnas:
  - Tarea inicial
  - En proceso
  - Finalizada
- Drag & Drop funcional
- Persistencia automática

---

## Persistencia

Todos los datos se almacenan en el navegador mediante:

localStorage

---

Claves utilizadas:
- `taskforge_user`
- `forgeflow_projects`
- `forgeflow_tasks`
- `forgeflow_kanban`

---

## Instalación

```bash
git clone https://github.com/TU-USUARIO/forgeflow.git
cd forgeflow
npm install
ng serve -o


