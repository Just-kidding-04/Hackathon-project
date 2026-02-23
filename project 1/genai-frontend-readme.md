# GenAI SaaS Frontend Application (No Backend)

A complete frontend-only Generative AI SaaS application built with
React, Tailwind CSS, and modern tooling. This project simulates a full
SaaS product including authentication, dashboard, chat interface, file
upload, and RAG --- all using browser localStorage instead of a backend.

------------------------------------------------------------------------

# Features

## Core Features

-   Modern SaaS Landing Page
-   Login and Signup (localStorage authentication)
-   Protected Dashboard
-   Chat Interface with OpenAI / Gemini API
-   File Upload Interface (PDF, DOC, TXT)
-   Simulated RAG using browser storage
-   Fully working navigation and routes
-   Responsive UI using Tailwind CSS

------------------------------------------------------------------------

## Authentication (Frontend Only)

Authentication is handled using:

-   localStorage
-   React Context API
-   Protected Routes

No backend required.

User data stored as:

``` json
{
  "name": "User",
  "email": "user@email.com",
  "password": "hashed"
}
```

------------------------------------------------------------------------

## Tech Stack

Frontend: - React - Vite - Tailwind CSS - React Router - Context API

AI Integration: - OpenAI API or Google Gemini API (frontend calls)

Storage: - localStorage - IndexedDB (optional)

Deployment: - Vercel - Render

------------------------------------------------------------------------

## Folder Structure

    genai-frontend/
    │
    ├── public/
    │   └── images/
    │
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Sidebar.jsx
    │   │   └── ProtectedRoute.jsx
    │   │
    │   ├── pages/
    │   │   ├── Landing.jsx
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Chat.jsx
    │   │   └── Upload.jsx
    │   │
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   │
    │   ├── utils/
    │   │   ├── storage.js
    │   │   └── ai.js
    │   │
    │   ├── App.jsx
    │   └── main.jsx
    │
    ├── package.json
    └── README.md

------------------------------------------------------------------------

## Routing Structure

Routes included:

-   / → Landing Page
-   /login → Login
-   /signup → Signup
-   /dashboard → Dashboard
-   /chat → Chat Interface
-   /upload → File Upload

Protected routes require login.

------------------------------------------------------------------------

## OpenAI Integration

Example:

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer YOUR_API_KEY",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: "Hello" }]
      })
    });

------------------------------------------------------------------------

## Gemini Integration

Example:

    https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent

------------------------------------------------------------------------

## Installation

    npm install
    npm run dev

------------------------------------------------------------------------

## Deployment

Deploy frontend on:

-   Vercel
-   Render

Build command:

    npm run build

Output folder:

    dist/

------------------------------------------------------------------------

## Security Note

Since this is frontend-only:

-   Do not expose production API keys
-   Use environment variables

------------------------------------------------------------------------

## Future Improvements

-   Real backend
-   Database integration
-   JWT authentication
-   Cloud storage

------------------------------------------------------------------------

## Author

GenAI Frontend SaaS Project
