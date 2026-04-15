# Software Requirements Specification (SRS)
## AI Productivity Dashboard

---

## 1. Introduction

### 1.1 Purpose
The purpose of this Software Requirements Specification (SRS) document is to present a detailed description of the AI Productivity Dashboard application. It explains the purpose, system architecture, functional requirements, and non-functional requirements of the application. This document is intended for developers, project managers, and stakeholders to understand the complete scope of the project.

### 1.2 Scope
The AI Productivity Dashboard is a web-based application structured on the MERN (MongoDB, Express, React, Node.js) stack. It is designed to enhance personal workflow and time management by merging traditional tools with artificial intelligence. The application includes a dynamic Task Board, a Focus Mode (timer), an AI-assisted coaching interface powered by Google Gemini, and a robust user authentication system.

### 1.3 Definitions, Acronyms, and Abbreviations
*   **MERN**: MongoDB, Express.js, React.js, Node.js
*   **API**: Application Programming Interface
*   **JWT**: JSON Web Token
*   **SPA**: Single Page Application
*   **UI/UX**: User Interface / User Experience

### 1.4 Overview
The subsequent sections provide a holistic description of the AI Productivity Dashboard. Section 2 paints an overall perspective of the product and its users. Section 3 details the functional requirements of the system. Finally, Section 4 and Section 5 outline external interfaces and non-functional constraints.

---

## 2. Overall Description

### 2.1 Product Perspective
The AI Productivity Dashboard is an independent web application. The frontend utilizes React (bootstrapped with Vite) to provide a fast, dynamic user interface. The backend uses Express.js running on a Node.js environment to serve RESTful APIs, with MongoDB handling all durable data persistence. Interactions with AI are brokered securely via backend routes communicating with the Google Gemini API.

### 2.2 Product Functions
The core capabilities of the application include:
*   **User Registration and Authentication:** Safe, encrypted account creation and session persistence using JWT.
*   **Task Management (Task Board):** Advanced CRUD interfaces for taking action on daily goals, complete with status, priority, and difficulty tracking.
*   **Focus Mode:** A focused timer environment to encourage deep work blocks and Pomodoro sessions.
*   **AI Coach:** A chat interface delivering contextually accurate productivity advice, unblocking suggestions, and motivation.
*   **Dynamic UI Elements:** Motivational quotes served contextually within the dashboard to encourage the user.

### 2.3 User Characteristics
The target users range from high school and university students to seasoned professionals who struggle with traditional, static to-do lists. The expected user is generally familiar with conventional web applications and desires a streamlined, interactive path to getting work done.

### 2.4 Operating Environment
*   **Client**: Modern web browsers (Google Chrome, Mozilla Firefox, Safari, Microsoft Edge).
*   **Server**: Standard Node.js hosting environments.
*   **Database**: MongoDB server (local instance or cloud-hosted via MongoDB Atlas).

---

## 3. System Features (Functional Requirements)

### 3.1 Authentication & Authorization
*   **REQ-AUTH-01:** The system shall allow users to register by providing a valid email address and a password.
*   **REQ-AUTH-02:** Passwords shall be a minimum of 6 characters and hashed before being committed to the database using `bcryptjs`.
*   **REQ-AUTH-03:** The backend shall utilize JSON Web Tokens (JWT) to formulate and disperse session tokens upon successful login.
*   **REQ-AUTH-04:** Protected routes (e.g., modifying tasks, accessing the dashboard) must reject requests lacking a valid, unexpired JWT authorization header.

### 3.2 Task Board System
*   **REQ-TASK-01:** Users shall be able to create tasks with the following attributes: `title` (max 100 characters), `description` (max 500 characters), `status`, `priority`, and `difficulty`.
*   **REQ-TASK-02:** Task `status` must be categorized strictly as one of the following: *todo*, *in-progress*, *done*.
*   **REQ-TASK-03:** Task `priority` must be categorized as: *low*, *medium*, *high*.
*   **REQ-TASK-04:** Task `difficulty` must be categorized as: *easy*, *medium*, *hard*.
*   **REQ-TASK-05:** The application must associate all created and manipulated tasks exclusively with the authenticated user who authored them.
*   **REQ-TASK-06:** The system must record a `createdAt` timestamp for all tasks when they are generated.

### 3.3 AI Coach System
*   **REQ-AICOACH-01:** The dashboard shall present an interactive chat component allowing users to submit productivity-related inquiries.
*   **REQ-AICOACH-02:** The backend shall receive user prompts and interface seamlessly with the `@google/generative-ai` package.
*   **REQ-AICOACH-03:** The AI Coach response payload shall be communicated back to the client interface dynamically without requiring a page refresh.

### 3.4 Focus Mode
*   **REQ-FOCUS-01:** The system shall include a timer capable of counting backwards from a specified duration.
*   **REQ-FOCUS-02:** The user must be able to Start, Pause, and Reset the timer interactively.

---

## 4. External Interface Requirements

### 4.1 User Interfaces
*   The application must employ responsive web design principles to maintain legibility and usability across desktop, tablet, and mobile displays.
*   The dashboard should maintain a cohesive visual identity, emphasizing modern contrast, readability, and immediate feedback (hover states, loaders) for asynchronous actions.

### 4.2 Software Interfaces
*   **MongoDB:** Data shall be structured using schemas governed by the `mongoose` library.
*   **External AI Service:** The backend must rely on an API key defined in environment variables to securely establish connections to Google Gemini.

---

## 5. Non-Functional Requirements

### 5.1 Performance
*   **NFR-PERF-01:** The single-page application initial payload should be optimized via Vite to load swiftly on average broadband connections.
*   **NFR-PERF-02:** Standard API requests (fetching tasks, logging in) should complete in under 500ms on the backend.

### 5.2 Security
*   **NFR-SEC-01:** Cleartext passwords will strictly be prohibited from being logged or stored in the database.
*   **NFR-SEC-02:** Express routes must utilize `cors` middleware to restrict and authorize cross-origin HTTP requests, primarily limiting access to the specific Vite frontend URL.
*   **NFR-SEC-03:** Environment properties, specifically MongoDB URIs `JWT_SECRET` keys, and external API keys, must never be hardcoded into the repository. They must resolve via `.env` configurations.

### 5.3 Maintainability & Reliability
*   **NFR-MAIN-01:** State management throughout the React application must employ functional react hooks effectively.
*   **NFR-MAIN-02:** The Node.js application architecture must follow the MVC (Model-View-Controller) pattern, safely isolating database schemas (models), logic (controllers), and API endpoints (routes).
