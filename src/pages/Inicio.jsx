import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import "../components/inicio.css";

export default function Inicio() {
  const imagenes = [
    "https://imagenes.hobbyconsolas.com/files/image_1920_1080/uploads/imagenes/2024/04/26/6903abaaceacb.jpeg",
    "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiU6QJjoFAlWVx-953nWyzQyEmIdlUcOn4-7Iylz4CEzJ1jnj_xAe17F_hOV1O-9pQV3C9ksxRheEXLV6BEhWgsclYNKM2iHihMZy0rkf9WvvM_qEkIMHQ6Ge4JdvJOxGAUt6Iouf4pLPhi/s1600/Juegos-de-mesa.jpg",
    "https://bebeamordor.com/wp-content/uploads/2020/02/troia7-foto-Doctor-Meeple.jpg",
    "https://assets.puzzlefactory.com/puzzle/431/547/original.jpg"
  ];

  const [indiceActual, setIndiceActual] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceActual((prev) => (prev + 1) % imagenes.length);
    }, 4000);

    return () => clearInterval(intervalo);
  }, [imagenes.length]);

  return (
    <div className="inicio-container">
      <Helmet>
        <title>Inicio | BoardGame&apos;s Hub</title>
        <meta
          name="description"
          content="BoardGame's Hub es el portal más completo de juegos de mesa. Descubrí juegos estratégicos, familiares y novedades para todas las edades."
        />
      </Helmet>

      <header>
        <h1>BoardGame&apos;s Hub</h1>
        <h2>El portal más completo de juegos de mesa</h2>
        <hr />
      </header>

      <main>
        <p>
          Descubre la mejor colección de <strong>juegos de mesa</strong> para todas las edades y niveles.
          Desde clásicos estratégicos hasta novedades que desafiarán tu ingenio y creatividad.
        </p>
        <p>
          Nuestro objetivo es ofrecerte experiencias entretenidas, educativas y sociales que puedas disfrutar
          con amigos y familia. Explora, aprende y diviértete mientras desarrollas tus habilidades estratégicas.
        </p>
      </main>

      <section
        className="carrusel"
        aria-label="Galería de imágenes de juegos de mesa"
        aria-live="polite"
      >
        {imagenes.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Imagen de juego de mesa ${i + 1}`}
            className={i === indiceActual ? "activo" : "inactivo"}
          />
        ))}
      </section>

      <nav className="inicio-links" aria-label="Enlaces relacionados">
        <Link to="/productos" aria-label="Ver catálogo de productos">
          Ver productos
        </Link>

        <a
          href="https://www.boardgamegeek.com/"
          target="_blank"
          rel="noreferrer"
          aria-label="Visitar BoardGameGeek (abre en una nueva pestaña)"
        >
          BoardGameGeek
        </a>

        <a
          href="https://www.amazon.com/s?k=board+games"
          target="_blank"
          rel="noreferrer"
          aria-label="Comprar juegos de mesa en Amazon (abre en una nueva pestaña)"
        >
          Comprar en Amazon
        </a>

        <a
          href="https://www.youtube.com/results?search_query=juegos+de+mesa"
          target="_blank"
          rel="noreferrer"
          aria-label="Ver videos y reseñas de juegos de mesa en YouTube (abre en una nueva pestaña)"
        >
          Videos y reseñas
        </a>
      </nav>

      <hr />
    </div>
  );
}
