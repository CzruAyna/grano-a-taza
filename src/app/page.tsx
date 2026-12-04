import Imagen from 'next/image';
import Enlace from 'next/link';
import ExplorarCafe from '../componentes/explorar-cafe';

export default function PaginaInicio() {
  return (
    <>
      <a className="salto-contenido" href="#contenido">
        Saltar al contenido
      </a>
      <header className="cabecera marco">
        <Enlace className="marca" href="/">
          Grano a Taza<span>.</span>
        </Enlace>
        <nav aria-label="Navegación principal">
          <a href="#origen">Origen</a>
          <a href="#preparacion">Preparación</a>
          <a href="#cafes">Cafés</a>
          <a href="#calculadora">Calculadora</a>
        </nav>
      </header>
      <main id="contenido" tabIndex={-1}>
        <section className="portada">
          <Imagen src="/medios/cafe-portada.jpg" alt="" fill preload sizes="100vw" />
          <div className="marco portada-texto">
            <p className="rotulo">Café de especialidad</p>
            <h1>Un buen café merece compartirse.</h1>
            <p>
              Descubre lo que cambia en tu taza cuando conoces el origen del grano y
              eliges cómo prepararlo.
            </p>
            <a className="boton" href="#preparacion">
              Explorar métodos <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
        <section id="origen" className="marco bloque origen">
          <div>
            <p className="rotulo">Del grano a la taza</p>
            <h2>Todo comienza en el origen.</h2>
          </div>
          <p>
            La región, la variedad y el proceso dejan huellas en el sabor. Un café lavado
            suele resaltar la claridad y la acidez. Un natural puede dar más protagonismo
            a la fruta y el dulzor.
          </p>
        </section>
        <section id="preparacion" className="metodos">
          <div className="marco bloque">
            <p className="rotulo">Prepara en casa</p>
            <h2>Encuentra tu método.</h2>
            <div className="rejilla">
              {[
                [
                  'V60',
                  '16 g de café · 250 ml de agua',
                  'Molienda media, agua a 94 °C y vertidos suaves. Empieza con 45 ml y espera 30 segundos antes de continuar.',
                ],
                [
                  'Prensa francesa',
                  '30 g de café · 500 ml de agua',
                  'Molienda gruesa y agua a 93 °C. Deja reposar cuatro minutos y sirve para detener la extracción.',
                ],
                [
                  'Espresso',
                  '18 g de café · 36 g en taza',
                  'Molienda fina. Prueba una extracción de 25 a 30 segundos y ajusta según el sabor.',
                ],
              ].map(([nombre, dosis, pasos]) => (
                <details key={nombre}>
                  <summary>
                    <strong>{nombre}</strong>
                    <span>{dosis}</span>
                  </summary>
                  <p>{pasos}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <ExplorarCafe />
        <section className="marco bloque" aria-labelledby="estado">
          <h2 id="estado">Estamos preparando la casa</h2>
          <p>
            Los intercambios, las catas y el asistente llegarán en las próximas etapas.
          </p>
        </section>
      </main>
      <footer className="marco pie">
        <span className="marca">
          Grano a Taza<span>.</span>
        </span>
        <a href="https://github.com/CzruAyna/grano-a-taza">Conoce el proyecto</a>
      </footer>
    </>
  );
}
