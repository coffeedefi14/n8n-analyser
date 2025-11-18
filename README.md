# N8N Workflow Intelligence

## Short Description
N8N Workflow Intelligence: A web app leveraging a multi-agent AI system to perform comprehensive audits and generate detailed documentation for N8N workflows, enhancing clarity, maintainability, and operational resilience.

## Long Description
The N8N Workflow Intelligence is an innovative solution designed to tackle a common yet significant challenge in the world of automation: the lack of clear, comprehensive, and up-to-date understanding of N8N workflows, particularly for auditing and improvement purposes. As automation processes grow in complexity, they often become "black boxes"—difficult to understand, maintain, and improve, especially for new team members or for ensuring compliance and efficiency. This project directly addresses this pain point by transforming complex workflow JSON files into structured, human-readable documentation, underpinned by a deep audit.

The core idea is to leverage a sophisticated multi-agent AI system, where a lead Allocator agent first performs a strategic, multi-lens audit, and then assembles a team of specialized AI agents, each acting as a specialized consultant. When a user uploads their N8N workflow file, the system doesn't just read the data; it performs a holistic analysis from multiple expert perspectives, focusing on uncovering risks and providing actionable insights.

Our virtual "team" of AI agents includes:

*   **The Allocator Agent (Lead Strategic Workflow Examiner):** Performs an initial deep assessment across structural-operational, intent-design, and organisational-risk lenses. It then dynamically spawns and orchestrates other specialist agents.
*   **The Business Strategist:** Analyzes the workflow to understand its business purpose, the value it delivers, and the process it automates, identifying alignment and potential inefficiencies.
*   **The Technical Architect:** Dives deep into the technical implementation, examining the nodes, their configurations, connections, data transformations, and the overall data flow for robustness and best practices.
*   **The Risk & Compliance Officer:** Scrutinizes the workflow for potential security vulnerabilities, error handling deficiencies, data privacy concerns, and adherence to regulatory standards.
*   **The Operations Director:** Focuses on the operational aspects, such as how the workflow is triggered, its expected frequency, dependencies, and potential points of failure or resilience gaps.

These agents work in parallel, each generating a detailed audit report from their unique viewpoint. Finally, a Synthesis Agent compiles these individual analyses into a single, cohesive, and comprehensive intelligence package.

The final output provides users with a complete picture of their workflow, including a high-level summary, detailed audit findings, technical details, security considerations, operational guidance, and prioritized recommendations. This intelligence package can be viewed as an interactive preview within the app or exported as Markdown or JSON files for use in wikis, code repositories, or project management tools.

By automating the audit and documentation process, the N8N Workflow Intelligence empowers teams to improve the clarity, maintainability, security, and operational resilience of their automation infrastructure, fostering better collaboration and ensuring the long-term viability of their automated processes.

## Key Features
- **AI-Powered Audit & Documentation:** Utilizes Google Gemini AI for intelligent workflow analysis, generating both comprehensive audit reports and detailed documentation.
- **Strategic Multi-Lens Audit:** A lead Allocator agent performs a deep-dive audit across Structural-Operational, Intent-Design, and Organisational-Risk lenses to identify critical insights.
- **Multi-Agent System:** Employs a team of specialized AI agents for in-depth analysis from different perspectives, dynamically spawned based on workflow characteristics.
- **Parallel Processing:** The analysis is performed in parallel to ensure fast and efficient audit and documentation generation.
- **Multiple Export Formats:** Users can export the generated intelligence package in Markdown, JSON, or view it as an interactive preview.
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
  - **npm:** A fast and disk-space-efficient package manager.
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

- `npm install`: To install the dependencies.
- `npm dev`: To start the development server.
- `npm build`: To create a production build.
- `npm start`: To start the production server.

## License
This project is licensed under the MIT License.

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue.
