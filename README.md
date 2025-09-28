# 📘 Práctica Formativa 2 – App con Docker

Este proyecto contiene una aplicación web en **Node.js + Tailwind** que se conecta a una base de datos **MySQL** ejecutándose en contenedores Docker.

La aplicación muestra en la página principal los registros de la tabla `empleados`, inicializada automáticamente al levantar los contenedores.

---

## 🚀 Requisitos previos

- Tener instalado [Docker Desktop](https://www.docker.com/products/docker-desktop/)

---

## 📂 Estructura del proyecto

```
├── docker-compose.yml      # Orquesta los contenedores (app + db)
├── Dockerfile              # Construye la imagen de la app Node.js
├── init.sql                # Script de inicialización de la base de datos
├── config.js               # Validación de variables de entorno presentes
├── index.js                # Código principal de la app
└── views/                  # Vistas EJS con Tailwind
```

---

## 📤 Compartir la app desde Docker Hub

La imagen ya está publicada en **Docker Hub** bajo el repositorio:

👉 [chelomandocker/dev_ops_pf2](https://hub.docker.com/r/chelomandocker/dev_ops_pf2)

### Levantar la app junto con la base de datos MySQL

1. Crear una carpeta con los archivos:

init.sql  
docker-compose.yml

2. Levantá los contenedores usando Docker Compose:

```bash
docker compose up -d
```

- Esto iniciará dos contenedores:

  - `db` → MySQL con la base de datos.
  - `app` → Tu aplicación Node.js conectada automáticamente a MySQL.

3. Abrí tu navegador en [http://localhost:3000](http://localhost:3000) para ver la aplicación.

---

## 📌 Comandos Docker utilizados

### 🔨 Construcción de la imagen

```bash
docker build -t chelomandocker/dev_ops_pf2:latest .
```

👉 Construye la imagen de la app Node.js y le asigna la etiqueta `latest`.

### ▶️ Levantar contenedores

```bash
docker compose up -d
```

👉 Levanta los contenedores definidos en `docker-compose.yml` en segundo plano (`-d`).

```bash
docker compose down
```

👉 Detiene y elimina los contenedores y la red creados por `up`.

### 🐳 Publicar en Docker Hub

```bash
docker login
```

👉 Inicia sesión en Docker Hub.

```bash
docker push chelomandocker/dev_ops_pf2:latest
```

👉 Sube la imagen construida al repositorio remoto en Docker Hub.

---

## ⚠️ Problemas y soluciones

- **Problema:** La base de datos no se inicializaba al levantar los contenedores.  
  **Solución:** Se agregó el archivo `init.sql` montado en `/docker-entrypoint-initdb.d/`, que crea la base de datos y la tabla `empleados` automáticamente.

- **Problema:** Conflictos con volúmenes previos de MySQL (la tabla no se recreaba).  
  **Solución:** Usar `docker compose down -v` para eliminar contenedores y volúmenes y permitir que MySQL ejecute `init.sql` nuevamente.

---

✍️ **Grupo Breaking Code**: Marcelo Galimberti - Gustavo Baranda - Eugenia Bava - Catriel Escobar
