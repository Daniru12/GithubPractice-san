# 🚀 Full Stack Setup Guide

## React (Vite) Frontend + Express Backend

---

# 📦 1. Create Project Structure

```bash
mkdir my-app
cd my-app
```

---

# ⚛️ FRONTEND (React + Vite)

## 📁 Step 1: Create Frontend App

```bash
npm create vite@latest frontend
```

👉 Select:

* Framework: **React**
* Variant: **JavaScript** (or TypeScript)

---

## 📁 Step 2: Install Dependencies

```bash
cd frontend
npm install
```

---

## ▶️ Step 3: Run Frontend

```bash
npm run dev
```

👉 Runs on: `http://localhost:5173`

---

## 📦 FRONTEND STRUCTURE

```id="f-structure"
frontend/
│
├── src/
├── public/
├── index.html
└── package.json
```

---

# 🖥️ BACKEND (Express)

## 📁 Step 1: Create Backend Folder

```bash
cd ..
mkdir backend
cd backend
```

---

## 📁 Step 2: Initialize Backend

```bash
npm init -y
```

---

## 📦 Step 3: Install Packages

```bash
npm install express cors dotenv
```

### Optional (for development):

```bash
npm install nodemon --save-dev
```

---

## 📄 Step 4: Create Server File

Create `server.js`

```javascript
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

---

## ▶️ Step 5: Run Backend

```bash
node server.js
```

### OR (with nodemon)

```bash
npx nodemon server.js
```

👉 Runs on: `http://localhost:5000`

---

## 📦 BACKEND STRUCTURE

```id="b-structure"
backend/
│
├── server.js
├── package.json
└── .env
```

---

# 🔗 CONNECT FRONTEND ↔ BACKEND

## Example API Call (React)

```javascript
useEffect(() => {
  fetch("http://localhost:5000/")
    .then(res => res.text())
    .then(data => console.log(data));
}, []);
```

---

# 🌐 OPTIONAL: VITE PROXY (Better Practice)

Edit `frontend/vite.config.js`

```javascript
export default {
  server: {
    proxy: {
      "/api": "http://localhost:5000"
    }
  }
};
```

👉 Then call API like:

```javascript
fetch("/api/")
```

---

# 🧪 RUN FULL PROJECT

## Terminal 1 → Frontend

```bash
cd frontend
npm run dev
```

## Terminal 2 → Backend

```bash
cd backend
npx nodemon server.js
```

---

# ⚙️ ENV FILE (Backend)

Create `.env`

```env
PORT=5000
```

---

# ✅ DONE

You now have:

* ⚛️ React + Vite Frontend
* 🚀 Express Backend
* 🔗 Connected Full Stack App

---

# 💡 NEXT IMPROVEMENTS

* Add database (MongoDB / MySQL)
* Use Axios instead of fetch
* Add authentication (JWT)
* Deploy (Vercel + Render / AWS)

---

Happy Coding 🎉
