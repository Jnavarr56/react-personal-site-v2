import './conferences.css'

const text = {
  en: {
    heading: 'Talks & conferences',
    attendance: 'I like getting together with other developers at conferences. I went to Microsoft Build and Microsoft FabCon in 2025 and returned to both in 2026.',
    talk: 'Presenting Datadog monitors in Terraform',
    talkAlt: 'Jorge points to a slide about monitor settings in Terraform as attendees look on.',
    github: 'At the GitHub exhibit',
    githubAlt: 'Jorge in front of a colorful GitHub display at Microsoft Build 2025.',
    sanFrancisco: 'Outside the venue in San Francisco',
    buildAlt: 'A large Microsoft Build 2026 sign on the conference venue in San Francisco.',
  },
  es: {
    heading: 'Charlas y conferencias',
    attendance: 'Me gusta reunirme con otros desarrolladores en conferencias. En 2025 fui a Microsoft Build y a Microsoft FabCon, y en 2026 volví a ambas.',
    talk: 'Cómo configurar monitores de Datadog con Terraform',
    talkAlt: 'Jorge señala una diapositiva sobre la configuración de monitores con Terraform ante el público.',
    github: 'En el espacio de GitHub',
    githubAlt: 'Jorge posa ante la colorida instalación de GitHub en Microsoft Build 2025.',
    sanFrancisco: 'Ante la sede en San Francisco',
    buildAlt: 'Un gran cartel de Microsoft Build 2026 en la sede de la conferencia en San Francisco.',
  },
}

export default function ConferenceGallery({ lang = 'en' }) {
  const labels = text[lang]
  return <section id="conferences" className="conferences light-section" aria-labelledby="conference-heading" tabIndex="-1">
    <div className="wrap">
      <h2 className="section-heading" id="conference-heading">{labels.heading}<span className="period" aria-hidden="true">.</span></h2>
      <p className="conference-intro">{labels.attendance}</p>
      <div className="conference-photos">
        <figure>
          <img src="/photos/terraform-presentation.webp" alt={labels.talkAlt} loading="lazy" decoding="async" width="1280" height="800" />
          <figcaption>{labels.talk}</figcaption>
        </figure>
        <figure>
          <img src="/photos/microsoft-build-2025.webp" alt={labels.githubAlt} loading="lazy" decoding="async" width="840" height="630" />
          <figcaption><span className="mono">Microsoft Build 2025</span>{labels.github}</figcaption>
        </figure>
        <figure>
          <img src="/photos/microsoft-build-2026.webp" alt={labels.buildAlt} loading="lazy" decoding="async" width="840" height="630" />
          <figcaption><span className="mono">Microsoft Build 2026</span>{labels.sanFrancisco}</figcaption>
        </figure>
      </div>
    </div>
  </section>
}
