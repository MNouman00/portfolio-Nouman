export default function ProjectCard({ project }) {
  const initials = project.title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <article className="rounded-3xl glass p-5 flex flex-col h-full hover:border-indigo-500/40 transition-all hover:-translate-y-1">
      <div className="h-36 rounded-2xl bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-transparent border border-white/10 flex items-center justify-center mb-4">
        <span className="text-3xl font-extrabold tracking-widest text-indigo-300/80">
          {initials}
        </span>
      </div>

      <h3 className="font-bold text-base mb-2">{project.title}</h3>
      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[var(--color-text-muted)]"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="pt-3 border-t border-white/5">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5"
          >
            <i className="fas fa-arrow-up-right-from-square text-xs"></i>
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}