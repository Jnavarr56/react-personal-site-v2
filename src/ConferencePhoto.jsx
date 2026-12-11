const photos = {
  2025: {
    en: {
      alt: 'Jorge in front of the colorful GitHub display.',
      caption: 'At the GitHub booth, Microsoft Build 2025.',
    },
    es: {
      alt: 'Jorge frente al expositor de GitHub, rodeado de colores.',
      caption: 'En el estand de GitHub, Microsoft Build 2025.',
    },
  },
  2026: {
    en: {
      alt: 'A colorful Build sign on the side of the conference venue.',
      caption: 'Microsoft Build 2026, San Francisco.',
    },
    es: {
      alt: 'Un cartel de Build de varios colores en la fachada de la sede.',
      caption: 'Microsoft Build 2026, San Francisco.',
    },
  },
}

export default function ConferencePhoto({ year, lang }) {
  const { alt, caption } = photos[year][lang]
  return <figure className="conference-photo">
    <img src={`/photos/microsoft-build-${year}.webp`} alt={alt} width="840" height="630" loading="lazy" decoding="async" />
    <figcaption>{caption}</figcaption>
  </figure>
}
