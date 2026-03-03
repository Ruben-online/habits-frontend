# Habits Frontend

Frontend de la aplicación de gestión de hábitos, desarrollado con **Next.js**, **Redux** y **Tailwind CSS**.  
Se conecta a un backend en **Express.js** con **MongoDB** para crear, listar y completar hábitos diarios.

---

## 📂 Estructura del proyecto
```bash
habits-frontend/
├─ src/
│ ├─ components/ ← Componentes reutilizables (HabitCard, formularios, etc.)
│ ├─ pages/ ← Páginas de Next.js (_app.js, index.js)
│ ├─ store/ ← Redux (store.js, habitsSlice.js)
│ └─ styles/ ← Estilos globales y específicos
├─ public/ ← Recursos públicos (imágenes, favicon)
├─ package.json
├─ .gitignore
└─ README.md
```
---

## ⚙️ Requisitos previos

- Node.js >= 18
- npm >= 9
- Backend corriendo en `http://localhost:3000` (o el puerto que tengas configurado)
- MongoDB Atlas configurado en el backend

---

## 🛠 Instalación y ejecución

1. **Clonar el repositorio**

```bash
git clone https://github.com/tu-usuario/habits-frontend.git
cd habits-frontend
```
2. **Instalar dependencias**
```bash
npm install
```
3. **Configurar variables de entorno**
- Crear un archivo .env.local en la raiz del proyecto
```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:3000
```
4. **Ejecutar el proyecto**
```bash
npm run dev
```
