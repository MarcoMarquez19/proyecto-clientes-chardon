# Sistema de Autenticación y Gestión de Clientes

Proyecto desarrollado como parte de un reto técnico de entrevista.

## Resumen

Aplicación web desarrollada con Angular y NestJS que permite gestionar la autenticación de usuarios y realizar operaciones CRUD sobre clientes.

El proyecto busca aplicar una estructura organizada, buenas prácticas de programación, nomenclatura consistente y patrones de diseño adecuados para cada capa de la aplicación.

## Objetivo

Desarrollar una solución funcional y estructurada que permita demostrar conocimientos en desarrollo frontend y backend, autenticación, persistencia de datos, diseño de APIs REST y buenas prácticas de programación.

## Fecha del reto

29/07/2026

## Tecnologías

- Angular
- NestJS
- TypeORM
- SQL Server
- JWT
- TypeScript

## Funcionalidades

### Autenticación

- Registro de usuarios.
- Inicio de sesión.
- Autenticación mediante JWT.
- Protección de rutas y recursos.

### Gestión de clientes

- Crear clientes.
- Consultar clientes.
- Actualizar clientes.
- Eliminar clientes (soft-delete).

## Arquitectura

El proyecto estará dividido en frontend y backend:

```text
Frontend-Angular
    |
    | HTTP / REST
    |
Backend-NestJS
    |
    | TypeORM
    |
SQL Server
```

La aplicación seguirá una separación de responsabilidades entre controladores, servicios, entidades y acceso a datos, buscando mantener el código organizado y fácil de mantener.
