import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../components/servicios.css";

export default function Servicios() {
  return (
    <>
      <Helmet>
        <title>Servicios | Juegos de Mesa y Desarrollo Cognitivo</title>
        <meta
          name="description"
          content="Descubrí cómo los juegos de mesa fomentan el pensamiento estratégico, el desarrollo cognitivo y las habilidades sociales en todas las edades."
        />
        <meta
          name="keywords"
          content="juegos de mesa, desarrollo cognitivo, estrategia, aprendizaje lúdico, habilidades sociales"
        />
      </Helmet>

      <main
        className="servicios-container"
        role="main"
        aria-labelledby="titulo-servicios"
      >
        <h1 id="titulo-servicios">Servicios</h1>
        <hr />

        <section className="servicios-content">
          <p>
            La creación de juegos de mesa es un arte que hunde sus raíces en los albores de la civilización.
            Desde el antiguo Senet egipcio hasta el estratégico Go chino y el Ajedrez de origen indio-persa,
            estos entretenimientos han funcionado como un espejo de las sociedades, reflejando sus conflictos,
            rituales y estructuras de poder.
          </p>

          <p>
            Sin embargo, el rol de los juegos de mesa trasciende el mero pasatiempo. En la infancia, son herramientas
            lúdicas fundamentales para aprender reglas, gestionar la frustración, fomentar la participación por turnos
            y desarrollar el pensamiento lógico. En la adultez, se revelan como aliados para la salud cognitiva.
          </p>

          <p>
            La participación en una partida pone en marcha un amplio espectro de habilidades. A nivel cognitivo,
            se potencian el pensamiento estratégico, la planificación de recursos y la resolución de problemas.
            En el plano social y emocional, se fomenta la comunicación, la negociación, el trabajo en equipo
            y la empatía.
          </p>

          <Link to="/">
            <button
              className="btn btn-text-white"
              aria-label="Volver a la página de inicio"
            >
              Volver al Inicio
            </button>
          </Link>
        </section>
      </main>
    </>
  );
}
