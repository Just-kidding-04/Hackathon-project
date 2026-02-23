# LearnSphere -- Online Course Landing Page Website (Frontend Only)

LearnSphere is a modern, light-themed Online Course Landing Page Website
built using React and Tailwind CSS.\
It provides a professional platform to showcase online courses, attract
students, and present course details with a clean SaaS-style UI.

Fully mobile responsive and optimized for modern learners.

------------------------------------------------------------------------

# Core Purpose

LearnSphere helps:

-   Showcase online courses
-   Attract potential students
-   Present course curriculum
-   Highlight instructors
-   Display pricing plans
-   Enable course enrollment (frontend simulated)

------------------------------------------------------------------------

# UI & Design

Theme:

-   Light theme (white / gray background)
-   Primary contrast color (blue / indigo)
-   Accent colors (purple / cyan)
-   Modern SaaS layout
-   Clean typography
-   Fully mobile responsive

Built using Tailwind CSS.

------------------------------------------------------------------------

# Key Features

## 1. Landing Page

Includes:

-   Hero section
-   Course highlights
-   Call-to-action buttons
-   Platform introduction

------------------------------------------------------------------------

## 2. Courses Section

Displays:

-   Course cards
-   Course title
-   Description
-   Instructor
-   Duration
-   Rating

------------------------------------------------------------------------

## 3. Course Details Page

Shows:

-   Full course overview
-   Curriculum
-   Learning outcomes
-   Instructor profile
-   Enrollment button

------------------------------------------------------------------------

## 4. Instructor Section

Displays:

-   Instructor profiles
-   Experience
-   Expertise
-   Photos

------------------------------------------------------------------------

## 5. Pricing Section

Shows:

-   Pricing plans
-   Plan features
-   Enrollment options

------------------------------------------------------------------------

## 6. Student Testimonials

Includes:

-   Student feedback
-   Ratings
-   Reviews

------------------------------------------------------------------------

## 7. Authentication (Frontend Simulated)

-   Signup
-   Login
-   Logout
-   User session using localStorage

------------------------------------------------------------------------

## 8. Student Dashboard

Displays:

-   Enrolled courses
-   User profile
-   Course progress (simulated)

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

    learnsphere-frontend/
    │
    ├── public/
    │   └── images/
    │       ├── hero.png
    │       ├── courses.png
    │       └── instructor.png
    │
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── CourseCard.jsx
    │   │   ├── InstructorCard.jsx
    │   │   ├── PricingCard.jsx
    │   │   └── ProtectedRoute.jsx
    │   │
    │   ├── pages/
    │   │   ├── Landing.jsx
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── CourseDetails.jsx
    │   │   └── Dashboard.jsx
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

-   / → Landing page
-   /login → Login
-   /signup → Signup
-   /course/:id → Course details
-   /dashboard → Student dashboard

Protected routes require login.

------------------------------------------------------------------------

# Mobile Responsiveness

Includes:

-   Responsive layouts
-   Mobile navigation menu
-   Flexible course cards
-   Optimized typography
-   Adaptive spacing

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

# Future Enhancements

-   Backend integration
-   Real course enrollment
-   Video player integration
-   Payment integration
-   Course progress tracking
-   Certification system

------------------------------------------------------------------------

# Author

LearnSphere -- Online Course Landing Page Website Frontend Light-Themed
Mobile Responsive Web Application
