import AnimatedSection from "./AnimatedSection";

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}

/**
 * Seção: fio no topo com rubrica numerada, título grande ocupando a largura
 * e conteúdo em largura total logo abaixo.
 */
export default function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
}: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="page py-20 md:py-28">
      <div className="border-t border-rule pt-5">
        <AnimatedSection>
          <p className="kicker">
            <span className="text-accent">{index}</span>
            <span className="mx-2">/</span>
            {label}
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2
              id={`${id}-title`}
              className="text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] lg:col-span-8"
            >
              {title}
            </h2>
            {intro && (
              <p className="max-w-prose text-lg leading-relaxed text-ink-soft lg:col-span-4">
                {intro}
              </p>
            )}
          </div>
        </AnimatedSection>
        <div className="mt-14 md:mt-20">{children}</div>
      </div>
    </section>
  );
}
