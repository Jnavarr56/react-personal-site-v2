const groups = [
  {
    en: 'Delivery platforms', es: 'Plataformas de entrega',
    tools: ['Jenkins', 'Azure DevOps', 'Octopus Deploy', 'GitHub Actions', 'Argo CD', 'Helm'],
  },
  {
    en: 'Cloud & infrastructure', es: 'Nube e infraestructura',
    tools: ['Terraform', 'Ansible', 'ARM / Bicep', 'Azure', 'AWS', 'GCP', 'Docker', 'Kubernetes (AKS, GKE)'],
  },
  {
    en: 'Languages & scripting', es: 'Lenguajes y scripts',
    tools: ['Python', 'TypeScript', 'JavaScript', 'Go', 'C#', 'Java', 'Bash', 'PowerShell'],
  },
  {
    en: 'Frameworks & runtimes', es: 'Frameworks y entornos de ejecución',
    tools: ['Node.js', 'Express', 'React', 'Next.js', 'React Native', 'Flask', 'Django', '.NET', 'Spring Boot'],
  },
  {
    en: 'Databases & search', es: 'Bases de datos y búsqueda',
    tools: ['PostgreSQL', 'SQL Server', 'MySQL', 'MongoDB', 'Azure Cosmos DB', 'Redis', 'Elasticsearch', 'Azure AI Search'],
  },
  {
    en: 'Observability & security', es: 'Observabilidad y seguridad',
    tools: ['Datadog', 'Prometheus', 'Azure Monitor', 'Application Insights', 'Sentry', 'Wiz', 'Veracode', 'CodeQL'],
  },
]

export default function Skills({ lang }) {
  return <section className="skills light-section" id="skills" aria-labelledby="skills-heading" tabIndex="-1">
    <div className="wrap">
      <h2 className="section-heading" id="skills-heading">
        {lang === 'en' ? 'Technical skills' : 'Tecnologías'}<span className="period" aria-hidden="true">.</span>
      </h2>
      <div className="skills-layout">
        <figure className="skills-presentation">
          <img
            src="/photos/terraform-presentation.webp"
            alt={lang === 'en'
              ? 'Jorge points to a slide showing Datadog monitor settings in Terraform.'
              : 'Jorge señala una diapositiva con la configuración de monitores de Datadog en Terraform.'}
            width="1280" height="800" loading="lazy" decoding="async"
          />
          <figcaption>{lang === 'en'
            ? 'Here I’m explaining how to set alert thresholds for Datadog monitors with Terraform.'
            : 'Aquí explico cómo definir con Terraform los umbrales de alerta de los monitores de Datadog.'}</figcaption>
        </figure>
        <div className="skills-grid">
          {groups.map(group => <div className="skills-group" key={group.en}>
            <h3>{group[lang]}</h3>
            <ul className="tags">{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </div>)}
        </div>
      </div>
    </div>
  </section>
}
