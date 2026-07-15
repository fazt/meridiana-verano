// Board 3: off-grid editorial. A narrow text plate sits deliberately off the
// grid, overlapping a very large macro of the linen weave, with hairline rhythm
// lines crossing behind it. No eyebrow here: the section plan spends its one
// eyebrow on Colección.

const FACTS = [
  {
    icon: "/assets/icon-sol.webp",
    title: "Refleja, no guarda",
    body: "El lino devuelve la luz en lugar de almacenarla, así que la prenda no acumula el calor del mediodía.",
  },
  {
    icon: "/assets/icon-trama.webp",
    title: "Trama abierta",
    body: "Hilo grueso y tejido suelto. El aire cruza la tela y el sudor se seca antes de asentarse.",
  },
  {
    icon: "/assets/icon-gnomon.webp",
    title: "Cae recto",
    body: "El peso justo para que la prenda cuelgue a plomo y proyecte un borde limpio de sombra.",
  },
];

export function Materiales() {
  return (
    <section id="materiales" className="relative overflow-hidden py-24 md:py-32">
      {/* hairline rhythm lines, the drafting grid the section is measured on */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/2 lg:block"
      >
        <span className="absolute inset-y-0 left-[18%] w-px bg-ink/10" />
        <span className="absolute inset-y-0 left-[42%] w-px bg-ink/10" />
        <span className="absolute inset-y-0 left-[66%] w-px bg-ink/[0.06]" />
      </div>

      <div className="mx-auto max-w-[92rem] px-6 lg:pl-24">
        <div className="relative lg:grid lg:grid-cols-12 lg:items-center">
          {/* the macro, running off the right edge */}
          <div className="lg:col-span-8 lg:col-start-5">
            <img
              src="/assets/plate-linen.webp"
              alt="Macro de una trama de lino sin teñir, con la mitad quemada por el sol y la otra en sombra ultramar"
              loading="lazy"
              decoding="async"
              className="aspect-4/3 w-full object-cover lg:aspect-3/2"
            />
          </div>

          {/* the plate, off the grid and overlapping */}
          <div className="relative z-10 -mt-16 ml-0 bg-chalk-lit p-8 sm:p-12 lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:-mr-16 lg:p-14">
            <h2
              data-reveal
              className="max-w-[14ch] font-display text-3xl leading-[1] tracking-tighter md:text-5xl"
            >
              Lino que mejora con los años
            </h2>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-ink/70">
              Trabajamos lino europeo hilado en Portugal y algodón de fibra
              larga. Nada de mezclas sintéticas: en agosto se notan.
            </p>

            <dl className="mt-10 divide-y divide-ink/15 border-t border-ink/15">
              {FACTS.map((fact) => (
                <div key={fact.title} className="flex gap-5 py-5">
                  <img
                    src={fact.icon}
                    alt=""
                    width={28}
                    height={28}
                    loading="lazy"
                    className="mt-1 h-7 w-7 shrink-0"
                  />
                  <div>
                    <dt className="font-display text-base tracking-tight">
                      {fact.title}
                    </dt>
                    <dd className="mt-1 max-w-[46ch] text-sm leading-relaxed text-ink/60">
                      {fact.body}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
