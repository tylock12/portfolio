import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "workspacehub",
    name: "WorkspaceHub",
    description: [
      "A multi-tenant workspace app for managing projects, tasks, comments, and bookings.",
      "Built with React, TypeScript, Express, and MongoDB, with role-based permissions.",
    ],
    image: "../assets/workspacehub.png",
    githubUrl: "https://github.com/tylock12/ai-se_project_workspacehub",
    liveUrl: "https://ai-se-project-workspacehub-v9j3.vercel.app",
  },
  {
    id: "flashcards",
    name: "Flashcards",
    description: [
      "A flashcard app for studying, built with React and TypeScript.",
      "Cards you can flip to test yourself.",
    ],
    image: "../assets/flashcards.png",
    githubUrl: "https://github.com/tylock12/ai-se_project_flashcards",
    liveUrl: "https://github.com/tylock12/ai-se_project_flashcards",
  },
  {
    id: "mesh-ai",
    name: "Mesh AI",
    description: [
      "A full-stack AI assistant that answers questions over uploaded PDF documents.",
      "Deployed on AWS EC2 with Docker Compose and Caddy. The live server is currently offline.",
    ],
    image: "../assets/mesh-ai.png",
    githubUrl: "https://github.com/tylock12/ai-se_project_mesh-ai",
    liveUrl: "https://github.com/tylock12/ai-se_project_mesh-ai",
  },
];
