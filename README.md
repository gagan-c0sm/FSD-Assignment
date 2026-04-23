# TeamFlow - FSD Team Member Management App

A modern, responsive full-stack Web Application for managing team members. Built using the MERN stack (MongoDB, Express, React, Node.js).

## Features
- **Warm & Dynamic Aesthetics**: Modern glass-morphism navbar, gradient texts, smooth micro-animations.
- **RESTful API backend**: Fully featured API endpoints.
- **Image Upload Integration**: Powered by Multer. 
- **React Router Navigation**: Smooth client-side transitions.

## Project Structure
- `backend/` - Node.js Express server with Mongoose and Multer.
- `frontend/` - React frontend with unified CSS architecture.

## API Endpoints

| Method | Endpoint | Description |
| ---- | --------- | ----------- |
| GET | `/api/members` (`/members`) | Retrieve all team members |
| GET | `/api/members/:id` (`/members/:id`) | Retrieve a single member by ID |
| POST| `/api/members` (`/members`) | Add a new team member (multipart/form-data for image upload) |

## Prerequisites
- Node.js (v14+ recommended)
- MongoDB instance running locally (or adjust `MONGO_URI` in `.env`)

## Installation Steps & How To Run

1. **Clone the repository**
   ```bash
   git clone <repository_url>
   cd <repository_name>
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   # Start the backend server on port 5000:
   npm run dev
   ```

3. **Setup Frontend**
   Open a new terminal window:
   ```bash
   cd frontend
   npm install
   # Start the React app on port 3000:
   npm start
   ```

4. **View App**
   Open `http://localhost:3000` in your browser.
