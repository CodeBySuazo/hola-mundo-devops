# 🚀 Hola Mundo DevOps - Práctica Final CI/CD

**Práctica Final DevOps CI/CD con GitHub Actions | ITLA**

[![CI/CD Pipeline](https://github.com/TU_USUARIO/hola-mundo-devops/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/TU_USUARIO/hola-mundo-devops/actions)

---

## 📋 Descripción

Aplicación web **Node.js + Express** con pipeline CI/CD completo que automatiza:
- ✅ Instalación de dependencias
- 🧪 Ejecución de pruebas unitarias
- 🐳 Build y push de imagen Docker a Docker Hub
- 🚀 Deploy automático a producción en Render

---

## 📁 Estructura del Proyecto

```
hola-mundo-devops/
├── src/
│   ├── app.js          # Aplicación Express
│   └── server.js       # Punto de entrada
├── test/
│   └── app.test.js     # Pruebas unitarias (Jest)
├── .github/
│   └── workflows/
│       └── ci-cd.yml   # Pipeline GitHub Actions
├── Dockerfile          # Imagen Docker multi-etapa
├── render.yaml         # Configuración Render
├── package.json
└── README.md
```

---

## 🛠️ Instalación Local

```bash
# Clonar repositorio
git clone https://github.com/TU_USUARIO/hola-mundo-devops.git
cd hola-mundo-devops

# Instalar dependencias
npm install

# Ejecutar aplicación
npm start

# Ejecutar pruebas
npm test
```

La aplicación estará disponible en: `http://localhost:3000`

---

## 🐳 Ejecutar con Docker

```bash
# Build de la imagen
docker build -t hola-mundo-devops .

# Ejecutar contenedor
docker run -p 3000:3000 hola-mundo-devops
```

---

## ⚙️ Configurar GitHub Secrets

Ve a tu repositorio → **Settings → Secrets and variables → Actions** y agrega:

| Secret                  | Descripción                              | Cómo obtenerlo                        |
|-------------------------|------------------------------------------|---------------------------------------|
| `DOCKERHUB_USERNAME`    | Tu usuario de Docker Hub                 | Tu nombre de usuario en dockerhub.com |
| `DOCKERHUB_TOKEN`       | Token de acceso de Docker Hub            | Docker Hub → Account Settings → Security → New Access Token |
| `RENDER_DEPLOY_HOOK_URL`| URL del Deploy Hook de Render            | Render → Tu servicio → Settings → Deploy Hook |

---

## 🚀 Configurar Render (Deploy)

1. Crea cuenta en [render.com](https://render.com)
2. **New → Web Service → Connect a Git repository**
3. Conecta tu repositorio de GitHub
4. Configura:
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Ve a **Settings → Deploy Hook** y copia la URL
6. Pégala como secret `RENDER_DEPLOY_HOOK_URL` en GitHub

---

## 🔄 Cómo funciona el Pipeline

```
git push → GitHub Actions
              │
              ▼
        [Job 1: Test]
        npm install
        npm test ✅
              │
              ▼ (si tests pasan)
        [Job 2: Docker]
        docker build
        docker push → Docker Hub 🐳
              │
              ▼ (si build exitoso)
        [Job 3: Deploy]
        curl Render Hook → Deploy 🚀
```

---

## 📡 Endpoints de la API

| Método | Ruta      | Descripción              |
|--------|-----------|--------------------------|
| GET    | `/`       | Mensaje Hola Mundo       |
| GET    | `/health` | Health check del servidor|

---

## 👤 Autor

Práctica Final - Curso DevOps | ITLA
