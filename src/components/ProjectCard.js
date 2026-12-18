import Link from "next/link";

export default function ProjectCard({ project }) {
  const initials = project.title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  return (
    <article className="rounded-3xl glass p-5 flex flex-col h-full hover:border-indigo-500/40 transition-all hover:-translate-y-1">
      {/* Shorter thumbnail */}
      <Link href={`/projects/${project.slug}`} className="group block">
        <div className="h-24 rounded-2xl bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-transparent border border-white/10 flex items-center justify-center mb-3 group-hover:border-indigo-500/40 transition-colors">
          <span className="text-2xl font-extrabold tracking-widest text-indigo-300/80">
            {initials}
          </span>
        </div>

        <h3 className="font-bold text-base mb-1.5 group-hover:text-indigo-300 transition-colors leading-snug">
          {project.title}
        </h3>
      </Link>

      {/* Concise description */}
      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4 flex-1 line-clamp-3">
        {project.description}
      </p>

      {/* Two buttons only */}
      <div className="pt-3 border-t border-white/5 flex items-center gap-2">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5"
          >
            <i className="fas fa-arrow-up-right-from-square text-[10px]"></i>
            Live
          </a>
        )}

        <Link
          href={`/projects/${project.slug}`}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[var(--color-text)] text-xs font-semibold transition-all hover:-translate-y-0.5"
        >
          Details
          <i className="fas fa-arrow-right text-[10px]"></i>
        </Link>
      </div>
    </article>
  );
}