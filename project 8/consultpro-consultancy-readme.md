# ConsultPro -- Online Consultancy Service Website (Frontend Only)

ConsultPro is a modern, light-themed Online Consultancy Service Website
built using React and Tailwind CSS.\
It provides a professional platform where users can explore consultancy
services, book consultations, and connect with expert consultants.

Fully mobile responsive with a clean SaaS-style UI.

------------------------------------------------------------------------

# Core Purpose

ConsultPro helps:

-   Showcase consultancy services
-   Connect users with consultants
-   Allow users to book consultations
-   Present consultant profiles
-   Build trust with testimonials
-   Provide professional online presence

------------------------------------------------------------------------

# UI & Design

Theme:

-   Light theme (white / soft gray background)
-   Contrast primary colors (blue / indigo)
-   Accent highlights (cyan / purple)
-   Clean modern cards
-   Professional SaaS layout
-   Fully mobile responsive

Built using Tailwind CSS.

------------------------------------------------------------------------

# Key Features

## 1. Landing Page

Includes:

-   Hero section
-   Service overview
-   Call-to-action buttons
-   Company introduction

------------------------------------------------------------------------

## 2. Services Section

Displays:

-   Consultancy services
-   Service descriptions
-   Service cards

Example services:

-   IT consulting
-   Career consulting
-   Business consulting
-   AI consulting

------------------------------------------------------------------------

## 3. Consultant Profiles

Shows:

-   Consultant photo
-   Name
-   Expertise
-   Experience
-   Bio

------------------------------------------------------------------------

## 4. Booking System (Frontend Simulated)

Users can:

-   Select consultant
-   Choose consultation type
-   Book session (stored in localStorage)

------------------------------------------------------------------------

## 5. Testimonials Section

Displays:

-   Client reviews
-   Ratings
-   Feedback

------------------------------------------------------------------------

## 6. Contact Section

Includes:

-   Contact form (frontend simulated)
-   Email and phone display

------------------------------------------------------------------------

## 7. Authentication (Frontend Simulated)

-   Signup
-   Login
-   Logout
-   User session stored in localStorage

------------------------------------------------------------------------

## 8. User Dashboard

Displays:

-   User profile
-   Booked consultations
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

    consultpro-frontend/
    │
    ├── public/
    │   └── images/
    │       ├── hero.png
    │       ├── consultants.png
    │       └── services.png
    │
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── ServiceCard.jsx
    │   │   ├── ConsultantCard.jsx
    │   │   ├── BookingForm.jsx
    │   │   └── ProtectedRoute.jsx
    │   │
    │   ├── pages/
    │   │   ├── Landing.jsx
    │   │   ├── Login.jsx
    │   │   ├── Signup.jsx
    │   │   ├── ConsultantDetails.jsx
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
-   /consultant/:id → Consultant details
-   /dashboard → User dashboard

Protected routes require login.

------------------------------------------------------------------------

# Mobile Responsiveness

Includes:

-   Responsive layouts
-   Mobile-friendly navigation
-   Flexible cards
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
-   Real booking system
-   Payment integration
-   Calendar integration
-   Video consultation integration

------------------------------------------------------------------------

# Author

ConsultPro -- Online Consultancy Service Website Frontend Light-Themed
Mobile Responsive Web Application
