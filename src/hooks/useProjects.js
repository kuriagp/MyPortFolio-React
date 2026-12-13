
import { useEffect, useState } from "react";

const STORAGE_KEY = "my-portfolio-projects";

const initialProjects = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    description:
      "A responsive website showcasing my skills and projects.",
  },
  {
    id: 2,
    title: "Weather Application",
    description: "An application that displays weather information.",
  },
];

function useProjects() {
  // Load saved projects from localStorage when the app starts.
  const [projects, setProjects] = useState(() => {
    try {
      const savedProjects = localStorage.getItem(STORAGE_KEY);

      return savedProjects
        ? JSON.parse(savedProjects)
        : initialProjects;
    } catch (error) {
      console.error("Could not load projects:", error);
      return initialProjects;
    }
  });

  // Save projects whenever the projects state changes.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch (error) {
      console.error("Could not save projects:", error);
    }
  }, [projects]);

  // Add a new project.
  const addProject = (newProject) => {
    const project = {
      id: Date.now(),
      ...newProject,
    };

    setProjects((currentProjects) => [
      ...currentProjects,
      project,
    ]);
  };

  return {
    projects,
    addProject,
  };
}

export default useProjects;
