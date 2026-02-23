# AIToolHub -- AI Tool Directory Website (Frontend Only)

AIToolHub is a modern, mobile-responsive AI Tool Directory Website built
using React and Tailwind CSS.\
It provides a platform where users can explore, search, and discover the
best AI tools across multiple categories.

This project uses a clean light theme with attractive contrast colors
and professional SaaS-style UI.

------------------------------------------------------------------------

# Core Purpose

AIToolHub helps users:

-   Discover AI tools
-   Browse tools by category
-   View tool details
-   Save favorite tools
-   Explore trending tools
-   Stay updated with new AI technologies

------------------------------------------------------------------------

# UI & Design

Theme:

-   Light theme (white and soft gray background)
-   Contrast primary colors (indigo / blue)
-   Accent colors (cyan / purple)
-   Clean card-based layout
-   Modern SaaS style design
-   Fully mobile responsive

Built using Tailwind CSS.

------------------------------------------------------------------------

# Key Features

## 1. Landing Page

Includes:

-   Hero section
-   Featured AI tools
-   Categories overview
-   Trending tools
-   Call-to-action buttons
-   Footer

------------------------------------------------------------------------

## 2. Authentication (Frontend Simulated)

-   Signup
-   Login
-   Logout
-   Protected pages
-   User session using localStorage

------------------------------------------------------------------------

## 3. AI Tool Directory

Users can:

-   Browse AI tools
-   View tool cards
-   View tool descriptions
-   View tool categories
-   Visit tool links

------------------------------------------------------------------------

## 4. Categories

Example categories:

-   Chatbots
-   Image generation
-   Video generation
-   Code generation
-   Productivity tools
-   Writing assistants

------------------------------------------------------------------------

## 5. Search and Filter

Features:

-   Search tools by name
-   Filter by category
-   Filter by popularity

------------------------------------------------------------------------

## 6. Tool Detail Page

Displays:

-   Tool name
-   Description
-   Category
-   Features
-   External link
-   Rating

------------------------------------------------------------------------

## 7. Favorites System

Users can:

-   Save tools
-   Remove saved tools
-   View favorites list

Stored in localStorage.

------------------------------------------------------------------------

## 8. User Dashboard

Includes:

-   Saved tools
-   User profile
-   Activity overview

------------------------------------------------------------------------

# Tech Stack

Frontend:

-   React
-   Vite
-   Tailwind CSS
-   React Router
-   Context API

Storage:

-   localStorage

------------------------------------------------------------------------

# Folder Structure

    aitoolhub-frontend/
    │
    ├── public/
    │   └── images/
    │       ├── hero.png
    │       ├── ai-tools.png
    │       └── dashboard.png
    │
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ToolCard.jsx
    │   │   ├── CategoryCard.jsx
    │   │   ├── Sidebar.jsx
    │   │   └── ProtectedRoute.jsx
    │   │
    │   ├── pages/
    │   │   ├── Landing.jsx
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── Directory.jsx
    │   │   ├── ToolDetails.jsx
    │   │   ├── Dashboard.jsx
    │   │   └── Favorites.jsx
    │   │
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   │
    │   ├── utils/
    │   │   ├── storage.js
    │   │   └── toolsData.js
    │   │
    │   ├── App.jsx
    │   └── main.jsx
    │
    ├── package.json
    └── README.md

------------------------------------------------------------------------

# Routes

-   / → Landing page
-   /login → Login
-   /signup → Signup
-   /directory → AI tools directory
-   /tool/:id → Tool details
-   /dashboard → User dashboard
-   /favorites → Saved tools

Protected routes require login.

------------------------------------------------------------------------

# Mobile Responsiveness

Includes:

-   Responsive grid layout
-   Mobile navigation menu
-   Flexible cards
-   Responsive typography
-   Optimized spacing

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

# Future Improvements

-   Backend integration
-   Tool submission system
-   Admin panel
-   Ratings and reviews
-   AI recommendations
-   Real-time updates

------------------------------------------------------------------------

# Author

AIToolHub -- AI Tool Directory Platform Frontend Light-Themed Mobile
Responsive Web Application
