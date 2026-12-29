import { Code2, Cpu, Database, Layout, Server, Wrench } from 'lucide-react';
import { skillCategories } from '../data/skills';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

const ICON_MAP = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export function Skills() {
  const [gridRef, gridVisible] = useReveal();

  return (
    <section id="skills" className="border-b border-[#e4e8ef] bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader title="Technical Skills" />

        <div
          ref={gridRef}
          className={`reveal ${gridVisible ? 'is-visible' : ''} mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3`}
        >
          {skillCategories.map((category) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-[#e4e8ef] bg-[#fafbfc] p-5"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4.5 w-4.5 text-[#1d4ed8]" />
                  <h3 className="font-display text-[16px] font-bold text-[#0f2544]">
                    {category.title}
                  </h3>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-[#e4e8ef] bg-white px-2.5 py-1 text-[13px] font-medium text-[#1e293b]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
