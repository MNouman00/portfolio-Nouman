import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — M. Nouman`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <main className="max-w-4xl mx-auto px-6 py-16 md:py-24">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white transition-colors mb-10"
      >
        <i className="fas fa-arrow-left text-xs"></i>
        Back to Portfolio
      </Link>

      <header className="mb-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-[var(--color-text-muted)]"
            >
              {t}
            </span>
          ))}
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          {project.title}
        </h1>
        <p className="text-lg text-[var(--color-text-muted)] leading-relaxed">
          {project.description}
        </p>
      </header>

      <div className="rounded-3xl glass p-8 mb-8">
        <h2 className="text-xl font-bold mb-4">Overview</h2>
        <p className="text-[var(--color-text-muted)] leading-relaxed">
          {project.longDescription}
        </p>
      </div>

      {project.features?.length > 0 && (
        <div className="rounded-3xl glass p-8 mb-8">
          <h2 className="text-xl font-bold mb-4">Key Features</h2>
          <ul className="space-y-2">
            {project.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 text-[var(--color-text-muted)]"
              >
                <i className="fas fa-check-circle text-indigo-400 mt-1 text-sm"></i>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-wrap gap-4">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5"
          >
            <i className="fas fa-arrow-up-right-from-square text-sm"></i>
            Live Demo
          </a>
        )}
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/10 text-[var(--color-text)] font-semibold hover:border-white/30 transition-all"
          >
            <i className="fab fa-github"></i>
            View Code
          </a>
        )}
      </div>
    </main>
  );
}