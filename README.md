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

*   **Frontend**: Built with **Next.js** and **React**, using **ShadCN UI** components for a polished and consistent user interface, styled with **Tailwind CSS**.
*   **Backend & AI**: Server-side logic and generative AI capabilities are handled by **Genkit**. The core AI feature is an agent that analyzes Kolam images and generates new design concepts based on a user's prompt and uploaded image.
*   **Authentication**: **Firebase Authentication** is used to manage user sign-in via Google, providing a secure and seamless login experience.
