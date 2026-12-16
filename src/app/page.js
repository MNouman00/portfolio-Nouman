import Header from "@/components/Header";
import ProjectList from "@/components/ProjectList";
import SkillsSidebar from "@/components/SkillsSidebar";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <Header />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <i className="fas fa-cube text-indigo-400"></i>
                  Featured Projects
                </h2>
                <p className="text-xs text-[var(--color-text-dim)] mt-1">
                  {projects.length} project{projects.length !== 1 ? "s" : ""} · Latest work
                </p>
              </div>
            </div>

            <ProjectList projects={projects} />
          </section>
        </div>

        <div className="lg:col-span-1">
          <SkillsSidebar />
        </div>
      </div>

      <footer className="mt-24 pt-8 border-t border-white/5 text-center">
  <p className="text-sm text-[var(--color-text-muted)]">
    © 2026 M. Nouman.
  </p>
</footer>
    </div>
  );
}