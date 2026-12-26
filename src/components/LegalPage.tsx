import type { ReactNode } from 'react';

export type LegalSection = { id: string; title: string; body: ReactNode };

export const Email = () => <a href="mailto:hello@mafely.com">hello@mafely.com</a>;

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <article className="bg-paper">
      <div className="mx-auto max-w-3xl px-5 py-16 leading-relaxed sm:px-8 sm:py-20 [&_a]:underline [&_a]:underline-offset-4 [&_h3]:pt-3 [&_h3]:text-xl [&_section_li]:pl-1 [&_section_ul]:list-disc [&_section_ul]:space-y-2 [&_section_ul]:pl-6">
        <h1 className="text-5xl sm:text-6xl">{title}</h1>
        <p className="mt-4 text-sm font-medium">Last updated {updated}</p>
        <div className="mt-8 space-y-4 text-lg">{intro}</div>
        <nav aria-label="On this page" className="mt-10 border-y-2 border-ink/20 py-6">
          <ol className="grid gap-x-8 sm:grid-cols-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex min-h-11 items-center">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="space-y-4 pt-12">
            <h2 className="text-3xl">{s.title}</h2>
            {s.body}
          </section>
        ))}
      </div>
    </article>
  );
}
