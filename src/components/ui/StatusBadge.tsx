import type { ProjectStatus } from "@/types";

const labels: Record<ProjectStatus, { pt: string; en: string }> = {
  concluido: { pt: "Concluído", en: "Completed" },
  "em-desenvolvimento": { pt: "Em andamento", en: "In progress" },
  conceito: { pt: "Conceito", en: "Concept" },
};

export default function StatusBadge({
  status,
  language = "pt",
}: {
  status: ProjectStatus;
  language?: "pt" | "en";
}) {
  return (
    <span className="kicker">
      {status === "em-desenvolvimento" && <span className="text-accent">● </span>}
      {labels[status][language]}
    </span>
  );
}
