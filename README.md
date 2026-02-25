# HRMS Lite – Frontend

## 📌 Project Overview

This repository contains the frontend for **HRMS Lite**, a lightweight Human Resource Management System.

The frontend provides a clean and professional user interface to:

- Add employees
- View employee list
- Delete employees
- Mark daily attendance
- View attendance history per employee

The application includes loading states, error handling, empty states, and a responsive layout to ensure a realistic and usable experience.

---

## 🛠 Tech Stack

- React (Vite)
- Axios
- Custom CSS
- Environment Variables (VITE_API_URL)

---

## ✨ Features

- Clean navigation bar
- Employee management page
- Attendance management page
- Success and error feedback messages
- Loading indicators
- Duplicate attendance prevention (handled via backend)
- Responsive card-based layout

---

## 🚀 Running the Frontend Locally

1️⃣ Clone the Repository

```bash
git clone <your-frontend-repo-url>

2️⃣ Navigate to the Project Folder

cd hrms-lite-frontend

3️⃣ Install Dependencies

npm install

4️⃣ Create a .env File

Create a .env file in the root directory and add:

VITE_API_URL=http://localhost:5000

5️⃣ Start the Development Server
npm run dev

The application will run at:

http://localhost:5173

🌍 Live Deployment

Frontend deployed on Vercel

🔗 Live Application URL:
https://hrms-lite-frontend-rouge.vercel.app
