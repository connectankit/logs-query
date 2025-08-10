
## **README.md**

```markdown
# Log Ingestion & Querying System

A full-stack application for ingesting, storing, and querying logs.  
Built with **Node.js + Express** (backend) and **React + Vite** (frontend).

---

## 📌 Features
- **Log Ingestion API** (`POST /logs`) to store logs in a JSON file
- **Log Query API** (`GET /logs`) with filters:
  - Full-text search (case-insensitive) in `message`
  - Filter by `level` (error, warn, info, debug)
  - Filter by `resourceId`
  - Filter by timestamp range
  - Filter by `traceId`, `spanId`, `commit`
  - Combine multiple filters (AND logic)
- **Frontend** with:
  - Filter bar
  - Log table with styled severity levels
  - Add random dummy log button for testing

---

## 📂 Project Structure
```

logs-assigment/
│── backend/        # Node.js + Express API
│── frontend/       # React + Vite UI
│── package.json    # Root scripts for running both apps
│── README.md

````

---

## ⚙️ Prerequisites
- Node.js >= 16
- npm >= 8

---

## 🚀 Setup & Installation

### 1️⃣ Clone the repository
```bash
git clone <your-repo-url>
cd logs-assigment
````

### 2️⃣ Install dependencies for backend & frontend

```bash
cd backend
npm install
cd ../frontend
npm install
cd ..
```

### 3️⃣ Install root dependencies (for running both apps together)

```bash
npm install
```

---

## ▶️ Running the App

### Option 1: Run Backend & Frontend Separately

In **backend** terminal:

```bash
cd backend
npm start
```

Backend runs on **[http://localhost:4000](http://localhost:4000)** (or 3000 if configured).

In **frontend** terminal:

```bash
cd frontend
npm run dev
```

Frontend runs on **[http://localhost:5173](http://localhost:5173)**

---

### Option 2: Run Both Simultaneously (Recommended)

From the **root folder**:

```bash
npm start
```

This uses **concurrently** to start both backend and frontend together.

---

## 🛠 API Endpoints

### **POST** `/logs`

Add a new log.

```json
{
  "level": "error",
  "message": "Database connection failed",
  "resourceId": "server-1",
  "timestamp": "2025-08-10T10:00:00Z",
  "traceId": "trace-abc",
  "spanId": "span-123",
  "commit": "5e5342f",
  "metadata": { "key": "value" }
}
```

### **GET** `/logs`

Query logs with optional filters:

```
/logs?level=error&message=database&resourceId=server-1
```

---

## 🖥 Frontend Features

* Filter logs by:

  * Message text
  * Log level
  * Resource ID
  * Timestamp range
* Display logs with severity color coding
* Add random dummy logs for quick testing

---

## 📌 Notes

* Logs are stored in a local `logs.json` file (no database).
* Make sure backend is running before using the frontend.
* If not using Vite proxy, update `frontend/src/api.js` with your backend URL.

---

