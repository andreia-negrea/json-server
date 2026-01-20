# JSON Server

This project uses **JSON Server** as a lightweight mock backend to simulate a REST API.  
It allows us to build and test a React application with **real CRUD operations**, without implementing a full backend.

---

## What is JSON Server?

JSON Server is a development tool that:
- Takes a simple `db.json` file
- Exposes a full REST API automatically
- Persists changes back to the JSON file

It is **not** a production backend, but it is ideal for:
- UI development
- Learning REST APIs
- Practicing CRUD operations
- Prototyping applications

---

## Why we use JSON Server in this project

- No backend setup required
- Fast feedback while developing the UI
- Encourages clean separation between frontend and data layer
- Allows realistic API usage (`GET`, `POST`, `PATCH`, `DELETE`)

---

## Project structure (relevant part)


`db.json` contains all application data:
- restaurants
- reviews

---

## Installing JSON Server

JSON Server can be run without a global install.

From the project root:
npm install

(or, if JSON Server is not in dependencies)

npm install json-server --save-dev

---

## Running JSON Server

From the project root:
npx json-server --watch db/db.json --port 3001

- The server will run at:  
  **http://localhost:3001**
- Any change made through the API will be persisted to `db.json`

---

## Adding JSON Server to an existing project

### 1. Install required dependencies

From the project root:

- npm install json-server concurrently --save-dev

- `json-server` – provides the mock REST API
- `concurrently` – allows running multiple commands in parallel

---

### 2. Create the database file

Create a folder for server data:

server/
db.json

Ex: 
{
"restaurants": [...],
"reviews": [...]
}


---

### 3. Update `package.json` scripts

Add or update the following script:


"scripts": {
"dev": "concurrently "vite" "json-server --watch ./server/db.json --port 3001"",
}


Explanation:
- `vite` runs the frontend
- `json-server --watch` runs the mock backend
- `concurrently` runs both processes in parallel

---

### 4. Start the application

Run: npm run dev

This will start:
- Frontend: http://localhost:5173
- JSON Server: http://localhost:3001

Both will restart automatically on file changes.