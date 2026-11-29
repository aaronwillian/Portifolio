import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page flex min-h-[80vh] flex-col justify-center pt-16">
      <p className="kicker">
        <span className="text-accent">404</span> — Página não encontrada
      </p>
      <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-7xl">
        Esta página <span className="text-accent">não existe</span> ou mudou de lugar.
      </h1>
      <ul className="mt-10 flex gap-8" role="list">
        <li>
          <Link href="/" className="focus-ring link">
            Ir para o início
          </Link>
        </li>
        <li>
          <Link href="/#projetos" className="focus-ring link">
            Ver projetos →
          </Link>
        </li>
      </ul>
    </div>
  );
}
