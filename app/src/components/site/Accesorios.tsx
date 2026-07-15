// Board 5: a gapless bento under a centered statement. Five cells, five pieces
// of content, no filler tiles: two photographs, one solid ultramarine field, one
// plaster material cell, one text cell. Divided by hairlines rather than gaps so
// the block reads as one plate.
//
// Below lg the bento collapses to a single column in source order.
export function Accesorios() {
  return (
    <section id="accesorios" className="plaster rule-t py-24 md:py-32">
      <div className="mx-auto max-w-[92rem] px-6 lg:pl-24">
        <div className="mx-auto max-w-[34ch] text-center">
          <h2
            data-reveal
            className="font-display text-4xl leading-[0.98] tracking-tighter md:text-5xl"
          >
            Lo que se lleva encima
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/70">
            Rafia, algodón y acetato. Piezas que aguantan agosto entero.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 border border-ink/15 lg:grid-cols-3 lg:grid-rows-2">
          {/* 1. the hat, running the full height of the plate */}
          <figure className="relative border-b border-ink/15 lg:col-start-1 lg:row-span-2 lg:border-r lg:border-b-0">
            <img
              src="/assets/bento-sombrero.webp"
              alt="Sombrero de rafia trenzada sobre una repisa de piedra, cruzado por una franja de sol de mediodía"
              loading="lazy"
              decoding="async"
              className="h-full min-h-[22rem] w-full object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 bg-chalk-lit px-4 py-2 text-xs tracking-[0.14em] uppercase">
              Sombrero Gnomon
            </figcaption>
          </figure>

          {/* 2. the accent field, carrying the line the section turns on */}
          <div className="flex items-center border-b border-ink/15 bg-ultramarine p-10 lg:col-start-2 lg:row-start-1 lg:border-r">
            <p className="font-display text-2xl leading-tight tracking-tight text-chalk-lit md:text-3xl">
              La sombra también se lleva puesta.
            </p>
          </div>

          {/* 3. the material itself */}
          <figure className="relative border-b border-ink/15 lg:col-start-3 lg:row-start-1 lg:border-b-0">
            <img
              src="/assets/plate-plaster.webp"
              alt="Macro de un muro de cal encalado, con su grano de llana"
              loading="lazy"
              decoding="async"
              className="h-full min-h-[16rem] w-full object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 bg-chalk-lit px-4 py-2 text-xs tracking-[0.14em] uppercase">
              Cal, el fondo de todo
            </figcaption>
          </figure>

          {/* 4. the text cell */}
          <div className="border-b border-ink/15 bg-chalk-lit p-10 lg:col-start-2 lg:row-start-2 lg:border-r lg:border-b-0">
            <h3 className="font-display text-xl tracking-tight">
              Trenzado a mano
            </h3>
            <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-ink/60">
              La rafia se trenza en un taller de Almería, ala por ala. Cada
              sombrero tarda dos días y ninguno sale igual al anterior.
            </p>
            <p className="mt-6 text-sm tabular-nums text-ink/45">68 €</p>
          </div>

          {/* 5. the bag */}
          <figure className="relative lg:col-start-3 lg:row-start-2">
            <img
              src="/assets/bento-bolso.webp"
              alt="Bolso de red de algodón con dos limones, sobre cal, con sombra ultramar"
              loading="lazy"
              decoding="async"
              className="h-full min-h-[16rem] w-full object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 bg-chalk-lit px-4 py-2 text-xs tracking-[0.14em] uppercase">
              Bolso Salina
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
