
import { useState } from "react";

const initialProjects = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    description: "A responsive website showcasing my skills and projects.",
  },
  {
    id: 2,
    title: "Weather Application",
    description: "An application that displays weather information.",
  },
];

function useProjects() {
  const [projects, setProjects] = useState(initialProjects);

  function addProject(newProject) {
    const projectWithId = {
      ...newProject,
      id: Date.now(),
    };

    setProjects((currentProjects) => [
      ...currentProjects,
      projectWithId,
    ]);
  }

  return {
    projects,
    addProject,
  };
}

export default useProjects;
