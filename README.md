# KolamChitra: Blending Tradition with Technology

KolamChitra is a web application dedicated to the ancient art of Kolam, a traditional form of drawing originating from Southern India. This project aims to bridge the gap between this beautiful artistic tradition and modern technology, providing a platform for users to learn, practice, and creatively explore Kolam designs.

The application is built with a modern tech stack, including **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**. It also leverages **Genkit (Google's Generative AI toolkit)** for its AI-powered features and **Firebase** for user authentication.

## Key Features

*   **Learn**: An educational gallery where users can discover the rich cultural stories and symbolism behind various Kolam designs. The designs are categorized by complexity (simple, intermediate, and advanced).
*   **Practice**: An interactive digital canvas that allows users to practice drawing Kolams by connecting a grid of dots. It includes a simple scoring system to track progress and encourage skill development.
*   **Generate**: A powerful AI-driven feature where users can upload an image of a Kolam. The AI analyzes its geometry and style and then generates three unique suggestions for new designs, complete with creative names and descriptions.
*   **Leaderboard**: A page showcasing the top-scoring users from the practice canvas, fostering a sense of community and friendly competition.
*   **Authentication**: Users can sign in with their Google account to have a personalized experience.

## Technical Overview

The application is built on a modern, server-centric architecture designed for performance, scalability, and a rich user experience.

### Frontend

*   **Framework**: **Next.js (App Router)** is used as the primary React framework. It enables a hybrid approach with both Server Components (for performance and SEO) and Client Components (for interactivity).
*   **Language**: **TypeScript** is used for all frontend and backend code, providing static typing to improve code quality and maintainability.
*   **Core Library**: **React** is the foundational library for building the user interface's component-based architecture.

### UI & Styling

*   **Component Library**: **ShadCN UI** provides a set of reusable and accessible UI components (like Buttons, Cards, Dialogs) that are built on top of Radix UI primitives.
*   **Styling Engine**: **Tailwind CSS** is used for all styling. It's a utility-first CSS framework that allows for rapid UI development directly within the markup.
*   **Icons**: **Lucide React** is used for a consistent and clean set of icons throughout the application.
*   **Fonts**: **Google Fonts** (`Literata` and `Playfair Display`) are used to create a distinct and elegant typographic style.

### Backend & AI

*   **Generative AI Toolkit**: **Genkit** (specifically `@genkit-ai/googleai` and `@genkit-ai/next`) is the core of the AI functionality. It is used to define server-side "flows" that orchestrate calls to generative models.
*   **AI Model**: The application uses **Google's Gemini 2.5 Flash model** for the image analysis and creative generation tasks in the "Generate" feature.
*   **Schema & Validation**: **Zod** is used to define and enforce strict data schemas for the inputs and outputs of the AI flows, ensuring type safety and predictable data structures.
*   **Server-Side Logic**: **Next.js Server Actions and Route Handlers** are used to expose the Genkit flows to the frontend, allowing client components to securely call server-side functions.

### Authentication

*   **Service**: **Firebase Authentication** is used to manage user identity.
*   **Method**: The application is configured for **Google Sign-In**, allowing users to securely log in with their Google accounts without needing to create a separate password.
