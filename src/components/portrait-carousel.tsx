"use client";

import { useState } from "react";
import styles from "./portrait-carousel.module.css";

const photos = [
  { src: "/images/retrato-01.jpg", alt: "Retrato de Eduardo Villela Tumani com camisa jeans, olhando para a câmera." },
  { src: "/images/retrato-02.jpg", alt: "Retrato de Eduardo Villela Tumani com camisa xadrez e um sorriso." },
  { src: "/images/retrato-03.jpg", alt: "Retrato frontal de Eduardo Villela Tumani com camisa xadrez." },
] as const;

export function PortraitCarousel() {
  const [active, setActive] = useState(0);
  const previous = () => setActive(index => (index + photos.length - 1) % photos.length);
  const next = () => setActive(index => (index + 1) % photos.length);

  return (
    <figure className="hero-portrait" aria-label="Fotografias profissionais de Eduardo Villela Tumani">
      <div className="portrait-image">
        <div className={styles.track} style={{ transform: `translateX(-${active * 100}%)` }}>
          {photos.map((photo, index) => (
            /* eslint-disable-next-line @next/next/no-img-element -- Retratos locais já dimensionados; exportação estática sem otimizador de imagens no servidor. */
            <img
              key={photo.src}
              className={styles.slide}
              src={photo.src}
              alt={photo.alt}
              aria-hidden={active !== index}
              width={720}
              height={1080}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          ))}
        </div>
        <span className={`portrait-top-label ${styles.topLabel}`}>Presença. Escuta. Contexto.</span>
        <div className={styles.controls} aria-label="Controles das fotografias">
          <button type="button" onClick={previous} aria-label="Fotografia anterior" title="Fotografia anterior">‹</button>
          <button type="button" onClick={next} aria-label="Próxima fotografia" title="Próxima fotografia">›</button>
        </div>
      </div>
      <figcaption>
        <span>O cuidado começa na escuta.</span>
        <span aria-live="polite" aria-atomic="true">{String(active + 1).padStart(2, "0")} / 03</span>
      </figcaption>
    </figure>
  );
}
