const extensionRepository =
  'https://github.com/Jnavarr56/Azure-Backend-Terraform-State-Lock-Waiter-AZDO-Extension'
const extensionMarketplace =
  'https://marketplace.visualstudio.com/items?itemName=jorge-codes.azure-backend-terraform-state-lock-waiter'

export const profiles = {
  en: {
    projects: [
      {
        kind: 'cloud',
        category: 'AI infrastructure',
        title: 'A gateway for Azure AI models',
        summary: 'At Practising Law Institute, I used Terraform to deploy an AI gateway across three environments. It routes model requests across Azure regions and tracks costs by application.',
        details: [
          'Azure API Management distributes requests across Azure Foundry deployments by priority and weight. Circuit breakers let the gateway route around a failing deployment.',
          'I integrated Azure AI Content Safety and Redis semantic caching, then updated the C# clients to use keyless authentication and session affinity.',
        ],
        tags: ['Azure Foundry', 'API Management', 'Terraform', 'Redis'],
        links: [],
      },
      {
        kind: 'pipeline',
        category: 'Open source',
        title: 'Azure Backend Terraform State Lock Waiter',
        summary: 'I published an Azure DevOps task that lets a pipeline wait for another Terraform run to release its state lock.',
        details: [
          'When two pipelines share a state file, one can reach its Terraform step while the other still holds the lock. This task checks the Azure backend and waits before the next step runs.',
          'Teams can add the task to their pipeline without changing the lock timeout on individual plan or apply commands. I published it on the Visual Studio Marketplace in November 2025.',
        ],
        tags: ['Azure DevOps', 'Terraform', 'TypeScript'],
        links: [
          { label: 'Visual Studio Marketplace', href: extensionMarketplace },
          { label: 'Source on GitHub', href: extensionRepository },
        ],
      },
      {
        kind: 'observability',
        category: 'Observability',
        title: 'Tracing across a fleet of Azure apps',
        summary: 'I automated a Datadog rollout at Practising Law Institute so teams could follow application traces and collect logs across roughly 150 instances.',
        details: [
          'I used reusable Terraform modules and a Go script to configure agent sidecars and environment variables in batches.',
          'For services without a ready-made integration, I wrote Python jobs that send events and metrics to Datadog, including Microsoft Fabric pipeline outcomes and Lighthouse CI web performance scores.',
        ],
        tags: ['Datadog', 'Go', 'Terraform', 'Python'],
        links: [],
      },
    ],
    roles: [
      {
        company: 'Bank of America',
        title: 'Senior / Lead Database Engineer',
        period: 'Upcoming',
        highlights: [
          'I’ll lead the design of MongoDB, Redis, and graph database services that application teams can provision through a self-service API.',
          'I’ll use infrastructure as code to standardize deployments and work with infrastructure and security teams on how these services fail over and recover across regions.',
        ],
        tags: ['MongoDB', 'Redis', 'Graph databases', 'Infrastructure as code'],
      },
      {
        company: 'Practising Law Institute',
        title: 'DevOps Engineer',
        period: 'Apr 2024 – present',
        highlights: [
          'I moved more than 6,000 Azure App Configuration keys into a Terraform GitOps workflow, cutting the time needed for pre-release updates by over 60%.',
          'I built a Backstage developer portal where engineers can provision a Windows development VM or a cloud sandbox themselves.',
        ],
        tags: ['Azure', 'Terraform', 'Backstage'],
      },
      {
        company: 'Payscale',
        title: 'DevOps Engineer II',
        period: 'Apr 2022 – Apr 2024',
        highlights: [
          'I changed how a Node.js WebSocket service handled shutdowns so Kubernetes could scale it down without interrupting active connections. It needed 60% fewer pods on average.',
          'I parallelized a Spring Boot deployment to EC2 with GitHub Actions, cutting deployment time by 75%.',
        ],
        tags: ['Kubernetes', 'Argo CD', 'GitHub Actions', 'Node.js'],
      },
      {
        company: 'Blue Tent Marketing',
        title: 'Junior DevOps Engineer → DevOps Engineer',
        period: 'Feb 2021 – Mar 2022',
        highlights: [
          'I built a service for blue-green releases across more than 350 live e-commerce sites on Google Kubernetes Engine. It updated the container images and switched traffic to the new version.',
          'I started as a junior engineer and earned a promotion within seven months.',
        ],
        tags: ['GKE', 'Express', 'React', 'Redis'],
      },
      {
        company: 'Safekeep Labs',
        title: 'Software Engineer Intern',
        period: 'Aug 2019 – Feb 2020',
        highlights: ['I built a task queue API with Express and developed front-end components in React.'],
        tags: ['Node.js', 'Express', 'React'],
      },
      {
        company: 'aptiviti',
        title: 'Software Developer Intern',
        period: 'Jun 2019 – Aug 2019',
        highlights: ['I developed interface components for web and mobile and added features to a GraphQL API.'],
        tags: ['Next.js', 'React Native', 'GraphQL'],
      },
    ],
    about: [
      'I’m Jorge Andrés Navarro, a software and DevOps engineer in New York City. I started out building web applications. These days I write the tools, deployment pipelines and cloud infrastructure that other developers use to ship theirs.',
      'Python and TypeScript are two languages I particularly enjoy working in. Outside of engineering, I practice Spanish, read about urban politics, and write and record music.',
    ],
    credentials: [
      { title: 'Certified Kubernetes Application Developer (CKAD)', issuer: 'Cloud Native Computing Foundation', date: 'Nov 2025' },
      { title: 'Terraform Associate (003)', issuer: 'HashiCorp', date: 'Aug 2025' },
      { title: 'Graduate coursework in Computer Science', issuer: 'Pace University', date: '2019 – 2020' },
      { title: 'Bachelor’s degree', issuer: 'Binghamton University', date: '2016' },
    ],
  },
  es: {
    projects: [
      {
        kind: 'cloud',
        category: 'Infraestructura de IA',
        title: 'Una puerta de enlace para modelos de IA en Azure',
        summary: 'En Practising Law Institute usé Terraform para desplegar una puerta de enlace de IA en tres entornos. Distribuye las solicitudes entre regiones de Azure y desglosa el coste por aplicación.',
        details: [
          'Azure API Management distribuye las solicitudes entre los despliegues de Azure Foundry según su prioridad y peso. Si un despliegue falla, la puerta de enlace puede redirigir el tráfico.',
          'Integré Azure AI Content Safety y una caché semántica en Redis. Adapté los clientes en C# para admitir autenticación sin claves y afinidad de sesión.',
        ],
        tags: ['Azure Foundry', 'API Management', 'Terraform', 'Redis'],
        links: [],
      },
      {
        kind: 'pipeline',
        category: 'Código abierto',
        title: 'Azure Backend Terraform State Lock Waiter',
        summary: 'Publiqué una tarea de Azure DevOps que permite a un pipeline esperar a que otra ejecución de Terraform libere el bloqueo del archivo de estado.',
        details: [
          'Cuando dos pipelines comparten un archivo de estado, uno puede llegar al paso de Terraform mientras el otro aún tiene el bloqueo. La tarea consulta el backend de Azure y espera antes de dar paso a la siguiente operación.',
          'El equipo puede añadir la tarea al pipeline sin tener que ajustar el tiempo de espera de cada comando plan o apply. La publiqué en Visual Studio Marketplace en noviembre de 2025.',
        ],
        tags: ['Azure DevOps', 'Terraform', 'TypeScript'],
        links: [
          { label: 'Visual Studio Marketplace', href: extensionMarketplace },
          { label: 'Código en GitHub', href: extensionRepository },
        ],
      },
      {
        kind: 'observability',
        category: 'Observabilidad',
        title: 'Trazas para aplicaciones en Azure',
        summary: 'En Practising Law Institute automaticé el despliegue de Datadog para que los equipos pudieran seguir las trazas de sus aplicaciones y recopilar registros en unas 150 instancias.',
        details: [
          'Usé módulos reutilizables de Terraform y un script en Go para configurar por lotes los contenedores auxiliares del agente y las variables de entorno.',
          'Para los servicios sin integración propia, escribí tareas en Python que envían eventos y métricas a Datadog, desde los resultados de los pipelines de Microsoft Fabric hasta las puntuaciones de rendimiento web de Lighthouse CI.',
        ],
        tags: ['Datadog', 'Go', 'Terraform', 'Python'],
        links: [],
      },
    ],
    roles: [
      {
        company: 'Bank of America',
        title: 'Ingeniero de bases de datos sénior / líder técnico',
        period: 'Próxima incorporación',
        highlights: [
          'Lideraré el diseño de servicios de MongoDB, Redis y bases de datos de grafos que los equipos de desarrollo podrán aprovisionar por su cuenta mediante una API.',
          'Usaré infraestructura como código para estandarizar los despliegues. Con los equipos de infraestructura y seguridad, diseñaré los mecanismos para que el servicio pueda pasar a otra región y recuperarse en caso de fallo.',
        ],
        tags: ['MongoDB', 'Redis', 'Bases de datos de grafos', 'Infraestructura como código'],
      },
      {
        company: 'Practising Law Institute',
        title: 'Ingeniero de DevOps',
        period: 'Abr 2024 – actualidad',
        highlights: [
          'Pasé más de 6.000 claves de Azure App Configuration a un flujo GitOps con Terraform. Así reduje en más del 60 % el tiempo dedicado a actualizar la configuración antes de cada lanzamiento.',
          'Desarrollé un portal con Backstage para que cada ingeniero pudiera crear su propia máquina virtual de desarrollo con Windows o un entorno de pruebas en la nube.',
        ],
        tags: ['Azure', 'Terraform', 'Backstage'],
      },
      {
        company: 'Payscale',
        title: 'Ingeniero de DevOps II',
        period: 'Abr 2022 – abr 2024',
        highlights: [
          'Modifiqué la secuencia de apagado de un servicio WebSocket en Node.js para que Kubernetes pudiera retirar instancias sin interrumpir las conexiones activas. El servicio pasó a usar un 60 % menos de pods de media.',
          'Con GitHub Actions conseguí desplegar una aplicación Spring Boot en varias instancias de EC2 en paralelo y reduje el tiempo de despliegue en un 75 %.',
        ],
        tags: ['Kubernetes', 'Argo CD', 'GitHub Actions', 'Node.js'],
      },
      {
        company: 'Blue Tent Marketing',
        title: 'Ingeniero júnior de DevOps → Ingeniero de DevOps',
        period: 'Feb 2021 – mar 2022',
        highlights: [
          'Desarrollé un servicio de despliegue blue-green para más de 350 sitios de comercio electrónico en producción en Google Kubernetes Engine. El servicio actualizaba las imágenes de los contenedores y dirigía el tráfico a la nueva versión.',
          'Me incorporé como ingeniero júnior y ascendí en los primeros siete meses.',
        ],
        tags: ['GKE', 'Express', 'React', 'Redis'],
      },
      {
        company: 'Safekeep Labs',
        title: 'Ingeniero de software en prácticas',
        period: 'Ago 2019 – feb 2020',
        highlights: ['Desarrollé una API para gestionar una cola de tareas con Express y creé componentes de interfaz en React.'],
        tags: ['Node.js', 'Express', 'React'],
      },
      {
        company: 'aptiviti',
        title: 'Desarrollador de software en prácticas',
        period: 'Jun 2019 – ago 2019',
        highlights: ['Desarrollé componentes de interfaz para web y móvil y añadí funciones a una API GraphQL.'],
        tags: ['Next.js', 'React Native', 'GraphQL'],
      },
    ],
    about: [
      'Soy Jorge Andrés Navarro, ingeniero de software y DevOps en la ciudad de Nueva York. Empecé desarrollando aplicaciones web. Hoy creo las herramientas, los pipelines de despliegue y la infraestructura en la nube que otros equipos usan para publicar las suyas.',
      'Python y TypeScript son dos de los lenguajes con los que más disfruto trabajando. Fuera del trabajo, practico español, leo sobre política urbana y compongo y grabo música.',
    ],
    credentials: [
      { title: 'Certified Kubernetes Application Developer (CKAD)', issuer: 'Cloud Native Computing Foundation', date: 'Nov 2025' },
      { title: 'Terraform Associate (003)', issuer: 'HashiCorp', date: 'Ago 2025' },
      { title: 'Cursos de posgrado en informática', issuer: 'Pace University', date: '2019 – 2020' },
      { title: 'Título universitario de grado', issuer: 'Binghamton University', date: '2016' },
    ],
  },
}
