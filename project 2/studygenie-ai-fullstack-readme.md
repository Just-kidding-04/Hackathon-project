# StudyGenie AI -- Full Stack AI-Powered Study Material Sharing and Learning Assistant

StudyGenie AI is a full-stack Generative AI-powered Study Material
Sharing Platform designed to transform static study materials into
interactive learning experiences.

This platform combines:

-   Study material sharing
-   AI-powered learning assistant
-   Quiz generation
-   Flashcard generation
-   Personalized study roadmap
-   Collaborative knowledge hub
-   Context-aware doubt solving (RAG)
-   Progress tracking dashboard
-   Authentication system
-   Modern SaaS UI

------------------------------------------------------------------------

# Core Purpose

StudyGenie AI helps students:

-   Upload and manage study materials
-   Interact with AI to understand materials
-   Generate quizzes, summaries, and flashcards
-   Track learning progress
-   Collaborate and share knowledge

------------------------------------------------------------------------

# Complete Feature List

## 1. Authentication System

-   User signup
-   User login
-   JWT authentication
-   Protected routes
-   Profile management

Backend handles authentication securely.

------------------------------------------------------------------------

## 2. Study Material Upload and Management

Users can upload:

-   PDF
-   DOCX
-   PPT
-   TXT
-   Images

Features:

-   Upload files
-   View files
-   Download files
-   Delete files
-   Organize materials

------------------------------------------------------------------------

## 3. AI Chat Assistant

Users can:

-   Chat with AI
-   Ask questions from uploaded files
-   Get explanations
-   Get simplified answers

Uses:

-   OpenAI API or Gemini API

------------------------------------------------------------------------

## 4. RAG (Retrieval-Augmented Generation)

System:

-   extracts file text
-   stores embeddings
-   retrieves relevant context
-   sends to AI

Provides contextual answers.

------------------------------------------------------------------------

## 5. Quiz Generator

From uploaded material, system generates:

-   MCQs
-   Short questions
-   Interview questions

------------------------------------------------------------------------

## 6. Flashcard Generator

Automatically generates:

-   flashcards
-   key concepts
-   revision points

------------------------------------------------------------------------

## 7. Study Roadmap Generator

AI creates:

-   study plan
-   timeline
-   revision schedule

------------------------------------------------------------------------

## 8. Dashboard

Dashboard displays:

-   uploaded materials
-   learning progress
-   recent activity
-   AI usage

------------------------------------------------------------------------

## 9. Collaborative Knowledge Hub

Features:

-   share materials
-   view public materials
-   rating system
-   community contribution

------------------------------------------------------------------------

## 10. Progress Tracking

Tracks:

-   study time
-   materials viewed
-   quizzes completed

------------------------------------------------------------------------

# Tech Stack

Frontend:

-   React
-   Tailwind CSS
-   React Router
-   Axios

Backend:

-   Node.js
-   Express.js

Database:

-   JSON file (local storage) OR MongoDB

AI:

-   OpenAI API OR Gemini API

File Storage:

-   Local storage OR cloud storage

------------------------------------------------------------------------

# Project Folder Structure

    studygenie-ai/
    │
    ├── backend/
    │   ├── server.js
    │   ├── routes/
    │   │   ├── auth.js
    │   │   ├── files.js
    │   │   ├── chat.js
    │   │   ├── quiz.js
    │   │   └── roadmap.js
    │   │
    │   ├── controllers/
    │   │   ├── authController.js
    │   │   ├── fileController.js
    │   │   └── aiController.js
    │   │
    │   ├── middleware/
    │   │   └── authMiddleware.js
    │   │
    │   ├── data/
    │   │   ├── users.json
    │   │   ├── files.json
    │   │   └── chats.json
    │   │
    │   ├── utils/
    │   │   ├── rag.js
    │   │   └── ai.js
    │   │
    │   └── package.json
    │
    ├── frontend/
    │   ├── public/
    │   │   └── images/
    │   │
    │   ├── src/
    │   │   ├── components/
    │   │   ├── pages/
    │   │   ├── context/
    │   │   ├── utils/
    │   │   ├── App.jsx
    │   │   └── main.jsx
    │   │
    │   └── package.json
    │
    └── README.md

------------------------------------------------------------------------

# API Endpoints

Authentication:

POST /api/auth/signup\
POST /api/auth/login

Files:

POST /api/files/upload\
GET /api/files\
DELETE /api/files/:id

AI:

POST /api/chat\
POST /api/quiz\
POST /api/flashcards\
POST /api/roadmap

------------------------------------------------------------------------

# Installation

Backend:

    cd backend
    npm install
    npm run dev

Frontend:

    cd frontend
    npm install
    npm run dev

------------------------------------------------------------------------

# Environment Variables

Backend:

    OPENAI_API_KEY=your_key
    JWT_SECRET=secret

Frontend:

    VITE_API_URL=http://localhost:5000

------------------------------------------------------------------------

# Deployment

Frontend:

Deploy on Vercel

Backend:

Deploy on Render

------------------------------------------------------------------------

# Security

Includes:

-   JWT authentication
-   Protected routes
-   Secure API handling

------------------------------------------------------------------------

# Production Ready Features

-   Scalable architecture
-   Modular design
-   Modern UI
-   AI integration ready

------------------------------------------------------------------------

# Future Improvements

-   MongoDB integration
-   Cloud storage
-   Real RAG embeddings
-   Multi-user collaboration

------------------------------------------------------------------------

# Author

StudyGenie AI -- Full Stack Generative AI Learning Platform
