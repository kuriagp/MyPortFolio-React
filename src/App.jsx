
import { useState } from "react";

import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";

import useProjects from "./hooks/useProjects";

import "./App.css";

function App() {
  const { projects, addProject } = useProjects();

  const [searchTerm, setSearchTerm] = useState("");

  const filteredProjects = projects.filter((project) => {
    const searchValue = searchTerm.toLowerCase();

    return (
      project.title.toLowerCase().includes(searchValue) ||
      project.description.toLowerCase().includes(searchValue)
    );
  });

  return (
    <div className="app-container">
      <Header />

      <main>
        <ProjectForm onAddProject={addProject} />

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <ProjectList projects={filteredProjects} />
      </main>
      <footer><h4>Build with Love By Peter Gikonyo</h4></footer>
    </div>
  );
}

export default App;
