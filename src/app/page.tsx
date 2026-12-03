import Enlace from 'next/link';

export default function PaginaInicio() {
  return (
    <>
      <a className="salto-contenido" href="#contenido">
        Saltar al contenido
      </a>
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-8">
        <Enlace
          className="font-semibold tracking-tight"
          href="/"
          aria-label="Grano a Taza, inicio"
        >
          Grano a Taza
        </Enlace>
        <span className="text-sm">El primer sorbo está por llegar</span>
      </header>
      <main
        id="contenido"
        className="mx-auto w-full max-w-5xl px-6 py-16 sm:py-24"
        tabIndex={-1}
      >
        <p className="mb-6 text-sm font-semibold uppercase tracking-widest">
          Café de especialidad · Comunidad
        </p>
        <h1 className="max-w-3xl text-5xl leading-tight font-semibold tracking-tight sm:text-7xl">
          Un buen café merece compartirse.
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed">
          Estamos preparando un lugar para descubrir el viaje del grano, conocer otras
          formas de preparar café y compartir lo que encontramos en cada taza.
        </p>
        <section aria-labelledby="estado" className="mt-14 max-w-xl border-t pt-8">
          <h2 id="estado" className="text-xl font-semibold">
            Estamos preparando la casa
          </h2>
          <p className="mt-3 leading-relaxed">
            La cafetería y su comunidad están en construcción. Los intercambios, las catas
            y el asistente llegarán en las próximas etapas.
          </p>
          <a
            className="mt-6 inline-flex rounded-full border px-6 py-3 font-medium"
            href="https://github.com/CzruAyna/grano-a-taza"
          >
            Conoce el proyecto
          </a>
        </section>
      </main>
      <footer className="mx-auto w-full max-w-5xl border-t px-6 py-8 text-sm">
        Del grano a tu taza. De tu taza a una nueva historia.
      </footer>
    </>
  );
}
