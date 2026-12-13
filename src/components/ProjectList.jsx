
import ProjectCard from "./ProjectCard";

function ProjectList({ projects }) {
  return (
    <section className="projects-section">
      <h2>My Projects</h2>

      {projects.length === 0 ? (
        <p className="empty-message">No projects found.</p>
      ) : (
        <div className="project-list">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProjectList;
