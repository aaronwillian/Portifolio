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
 * Seção no estilo de revista: fio no topo, rubrica numerada à esquerda
 * e conteúdo alinhado numa grade de 12 colunas.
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
      <div className="border-t border-ink pt-6">
        <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-8">
          <AnimatedSection className="md:col-span-4 lg:col-span-3">
            <p className="kicker">
              <span className="text-accent">{index}</span>
              <span className="mx-2">—</span>
              {label}
            </p>
          </AnimatedSection>

          <div className="md:col-span-8 lg:col-span-9">
            <AnimatedSection>
              <h2
                id={`${id}-title`}
                className="max-w-3xl text-[2.25rem] font-normal leading-[1.08] tracking-[-0.02em] sm:text-5xl"
              >
                {title}
              </h2>
              {intro && (
                <p className="mt-5 max-w-prose text-lg leading-relaxed text-ink-soft">
                  {intro}
                </p>
              )}
            </AnimatedSection>
            <div className="mt-14">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
