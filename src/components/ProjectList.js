import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects = [] }) {
  if (!projects.length) {
    return (
      <div className="rounded-3xl glass p-10 text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
          <i className="fas fa-folder-open text-xl text-[var(--color-text-dim)]"></i>
        </div>
        <h3 className="font-bold text-base mb-1">No projects yet</h3>
        <p className="text-xs text-[var(--color-text-dim)]">
          Check back soon for updates.
        </p>
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}