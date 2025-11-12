# Project Overview: N8N Workflow Documentor

This project is a web application designed to automatically generate comprehensive documentation for N8N workflows. It leverages a powerful multi-agent AI system to analyze workflows and produce detailed documentation, helping to improve clarity and maintainability of automation processes.

## Core Functionality

The application allows users to upload their N8N workflow JSON files. Once uploaded, a sophisticated backend system processes the workflow through a pipeline of specialized AI agents. Each agent analyzes a specific aspect of the workflow, such as business logic, technical architecture, security, data flow, and integrations. The results are then compiled into a comprehensive documentation package that can be exported in various formats like Markdown or JSON.

## Key Features

- **AI-Powered Analysis:** Utilizes Google Gemini AI for intelligent workflow analysis.
- **Multi-Agent System:** Employs a team of specialized AI agents for in-depth analysis from different perspectives.
- **Parallel Processing:** The analysis is performed in parallel to ensure fast and efficient documentation generation.
- **Multiple Export Formats:** Users can export the generated documentation in Markdown, JSON, or view it as an interactive preview.
- **User-Friendly Interface:** A clean and intuitive interface for uploading workflows and viewing results.

## Tech Stack

This project is built on a modern, full-stack JavaScript foundation:

- **Frontend:**
    - **Next.js 16:** A bleeding-edge version of the popular React framework, used for server-side rendering and static site generation.
    - **React 19:** The latest version of the React library for building user interfaces.
    - **Tailwind CSS 4:** A utility-first CSS framework for rapid UI development.
    - **Shadcn/UI:** A collection of re-usable UI components.
    - **Vaul:** A library for creating drawers.

- **Backend:**
    - **Next.js API Routes:** Used to create the backend API for processing workflows.
    - **AI SDK:** The Vercel AI SDK for interacting with the Google Gemini AI.

- **Tooling:**
    - **TypeScript:** For static typing and improved code quality.
    - **pnpm:** A fast and disk-space-efficient package manager.
    - **ESLint:** For code linting and maintaining code style.

## Project Structure

The project is organized into the following key directories:

- `app/`: Contains the core application code, including the main page (`page.tsx`) and the backend API routes (`api/`).
- `components/`: A collection of React components, including UI elements and the main application components like `WorkflowUpload`, `WorkflowProcessor`, and `ResultsDisplay`.
- `lib/`: Contains the core business logic, including the AI agent definitions (`agents/`), the N8N workflow parser (`n8n/`), and the main orchestrator for the AI pipeline.
- `public/`: Static assets like images and icons.
- `styles/`: Global CSS styles.

## Getting Started

To run the project locally, you can use the following commands:

- `pnpm install`: To install the dependencies.
- `pnpm dev`: To start the development server.
- `pnpm build`: To create a production build.
- `pnpm start`: To start the production server.
