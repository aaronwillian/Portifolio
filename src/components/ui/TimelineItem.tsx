import type { Experience } from "@/types";

interface TimelineItemProps {
  experience: Experience;
  language: "pt" | "en";
}

export default function TimelineItem({ experience, language }: TimelineItemProps) {
  const isCurrent = experience.endDate === null;
  const pt = language === "pt";

  return (
    <article className="grid gap-4 border-b border-rule py-10 first:pt-0 md:grid-cols-12 md:gap-8">
      <div className="md:col-span-3">
        <p className="font-mono text-sm text-ink-soft">{experience.period}</p>
        {isCurrent && (
          <p className="kicker mt-1 text-accent">{pt ? "Atual" : "Current"}</p>
        )}
      </div>

      <div className="md:col-span-9">
        <h3 className="text-2xl font-normal leading-tight tracking-tight sm:text-[1.75rem]">
          {experience.role}
          <span className="text-ink-faint">, </span>
          <span className="italic">{experience.company}</span>
        </h3>

        <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">
          {experience.description}
        </p>

        <ul className="mt-5 max-w-prose space-y-2 text-[0.95rem] leading-relaxed" role="list">
          {experience.responsibilities.map((resp) => (
            <li key={resp} className="grid grid-cols-[1.25rem_1fr]">
              <span className="text-ink-faint">–</span>
              <span>{resp}</span>
            </li>
          ))}
        </ul>

        {experience.results.length > 0 && (
          <div className="mt-6 max-w-prose border-l-2 border-accent pl-5">
            <p className="kicker mb-2">{pt ? "Resultados" : "Results"}</p>
            <ul className="space-y-1.5 font-serif text-lg leading-snug" role="list">
              {experience.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-6 font-mono text-xs leading-relaxed text-ink-faint">
          {experience.technologies.join(" · ")}
        </p>
      </div>
    </article>
  );
}
