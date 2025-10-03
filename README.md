# 📦 BRUNO_3147252 – Backend Final

Este proyecto representa la evidencia final del módulo de desarrollo backend, implementado con **NestJS**, un framework progresivo para construir aplicaciones del lado del servidor con Node.js y TypeScript.

## 🚀 Tecnologías utilizadas

- **NestJS** – Framework principal para estructurar el backend en módulos, controladores y servicios.
- **TypeScript** – Lenguaje base del proyecto, que permite tipado estático y mejor mantenimiento.
- **Node.js** – Entorno de ejecución para JavaScript en el servidor.
- **Express** – Motor HTTP subyacente utilizado por NestJS.
- **Jest** – Framework de pruebas para test unitarios y de integración.
- **npm** – Gestor de paquetes para instalar dependencias y ejecutar scripts.

## 📁 Estructura del proyecto

```
src/
├── main.ts               # Punto de entrada de la aplicación
├── app.module.ts         # Módulo raíz
├── modules/              # Módulos organizados por dominio
│   ├── user/             # Ejemplo: módulo de usuarios
│   ├── auth/             # Ejemplo: autenticación
│   └── ...               # Otros módulos según la lógica del negocio
├── controllers/          # Controladores HTTP
├── services/             # Servicios con lógica de negocio
└── dto/                  # Data Transfer Objects para validación
```

## ⚙️ Instalación y ejecución

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/MiguelLopez1408/BRUNO_3147252.git
   cd BRUNO_3147252
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Ejecutar en modo desarrollo:
   ```bash
   npm run start:dev
   ```

4. Ejecutar pruebas:
   ```bash
   npm run test
   ```

## 🧪 Pruebas

El proyecto incluye pruebas unitarias y de integración utilizando **Jest**. Los archivos de prueba se encuentran en la misma carpeta que sus componentes (`*.spec.ts`).

## 📌 Notas adicionales

- Se recomienda configurar variables de entorno en un archivo `.env` para manejar credenciales y configuraciones sensibles.
- El proyecto está listo para ser desplegado en servicios como Heroku, Vercel o servidores con Node.js.

## 👨‍💻 Autor

**Juan Pablo Devia**  
