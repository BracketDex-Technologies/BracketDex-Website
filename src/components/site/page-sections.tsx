import type { PageSection } from "@/content/pages";

export function PageSections({ sections }: { sections: readonly PageSection[] }) {
  return sections.map((section) => (
    <section className="mt-20" key={section.title}>
      <h2 className="text-3xl">{section.title}</h2>
      {section.description ? <p className="mt-3 max-w-2xl text-muted-foreground">{section.description}</p> : null}
      {section.cards?.length ? (
        <ul className="mt-8 border-t border-border">
          {section.cards.map((card) => (
            <li className="grid gap-2 border-b border-border py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8" key={card.title}>
              <h3 className="text-xl">{card.title}</h3>
              <p className="text-muted-foreground">{card.description}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {section.list?.length ? (
        <ul className="mt-6 list-disc space-y-2 pl-5">
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </section>
  ));
}
