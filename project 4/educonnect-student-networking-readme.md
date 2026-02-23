# EduConnect -- Student Networking Platform (Frontend Only)

EduConnect is a modern, mobile-responsive Student Networking Platform
built using React and Tailwind CSS.\
It features a clean light theme with attractive contrast colors for a
professional yet vibrant UI.

This project is frontend-only and designed to simulate a real-world
networking platform for students.

------------------------------------------------------------------------

# Core Purpose

EduConnect helps students:

-   Connect with peers
-   Share academic interests
-   Collaborate on projects
-   Join study groups
-   Showcase skills
-   Build academic networks

------------------------------------------------------------------------

# UI & Design

Theme:

-   Light background (white / soft gray)
-   Contrast primary color (blue / indigo)
-   Accent color (purple / cyan)
-   Clean cards with shadows
-   Rounded modern UI
-   Fully mobile responsive

Built using Tailwind CSS utility classes.

------------------------------------------------------------------------

# Key Features

## 1. Landing Page

-   Hero section
-   About platform
-   Features section
-   Call-to-action buttons
-   Testimonials
-   Footer

------------------------------------------------------------------------

## 2. Authentication (Frontend Simulated)

-   Signup page
-   Login page
-   Logout
-   Protected routes
-   User session stored in localStorage

------------------------------------------------------------------------

## 3. Dashboard

-   User profile
-   Suggested connections
-   Recent posts
-   Notifications
-   Activity feed

------------------------------------------------------------------------

## 4. Student Profiles

Each student can:

-   Add bio
-   Add skills
-   Add interests
-   Upload profile picture (preview)
-   Display academic details

------------------------------------------------------------------------

## 5. Networking Features

-   Send connection requests
-   Accept / reject requests
-   Follow other students
-   View connections list

------------------------------------------------------------------------

## 6. Posts & Discussions

-   Create posts
-   Like posts
-   Comment on posts
-   View trending discussions

------------------------------------------------------------------------

## 7. Study Groups

-   Create study groups
-   Join groups
-   View group members
-   Post inside groups

------------------------------------------------------------------------

## 8. Messaging UI (Simulated)

-   Chat interface layout
-   Conversation preview
-   Message bubbles

------------------------------------------------------------------------

# Tech Stack

Frontend:

-   React
-   Vite
-   Tailwind CSS
-   React Router
-   Context API

Storage:

-   localStorage (users, posts, groups, connections)

------------------------------------------------------------------------

# Folder Structure

    educonnect-frontend/
    │
    ├── public/
    │   └── images/
    │       ├── hero.png
    │       ├── networking.png
    │       └── dashboard.png
    │
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── PostCard.jsx
    │   │   ├── ProfileCard.jsx
    │   │   └── ProtectedRoute.jsx
    │   │
    │   ├── pages/
    │   │   ├── Landing.jsx
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Profile.jsx
    │   │   ├── Groups.jsx
    │   │   ├── Messages.jsx
    │   │   └── Connections.jsx
    │   │
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   │
    │   ├── utils/
    │   │   └── storage.js
    │   │
    │   ├── App.jsx
    │   └── main.jsx
    │
    ├── package.json
    └── README.md

------------------------------------------------------------------------

# Routes

-   / → Landing Page
-   /login → Login
-   /signup → Signup
-   /dashboard → Main feed
-   /profile → User profile
-   /groups → Study groups
-   /messages → Messaging
-   /connections → Connections

Protected routes require login.

------------------------------------------------------------------------

# Mobile Responsiveness

-   Fully responsive grid layout
-   Collapsible sidebar
-   Mobile-friendly navigation
-   Flexible cards and spacing
-   Responsive typography

------------------------------------------------------------------------

# Installation

Install dependencies:

npm install

Run project:

npm run dev

------------------------------------------------------------------------

# Deployment

Build project:

npm run build

Deploy on:

-   Vercel
-   Netlify
-   Render

Output folder:

dist/

------------------------------------------------------------------------

# Light Theme Styling Guide

Recommended Tailwind classes:

-   bg-white
-   bg-gray-50
-   text-gray-800
-   text-indigo-600
-   hover:bg-indigo-600
-   shadow-lg
-   rounded-xl

------------------------------------------------------------------------

# Future Enhancements

-   Backend integration
-   Real-time chat (Socket.io)
-   File sharing
-   Event management
-   Internship posting
-   AI recommendation system

------------------------------------------------------------------------

# Author

EduConnect -- Student Networking Platform Frontend Light-Themed
Responsive Web Application
