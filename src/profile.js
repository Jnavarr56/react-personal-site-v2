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
          'Azure API Management distributes requests by priority and weight across Azure Foundry deployments in different regions and subscriptions. Circuit breakers let the gateway route around a failing deployment.',
          'I integrated Azure AI Content Safety and Redis semantic caching, then updated the C# OpenAI clients to use keyless authentication and session affinity. Across the applications using the gateway, we saw lower token costs, fewer rate-limit responses and a shorter wait for the first token.',
        ],
        tags: ['Azure Foundry', 'Azure API Management', 'Terraform', 'Redis', 'C#'],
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
          'For services without a ready-made integration, I wrote Python jobs to send Datadog the results of Microsoft Fabric pipelines, Salesforce metrics and Lighthouse CI scores. I also built a Slack bot that retrieves job outcomes from the Datadog Events API and can open a Jira ticket for investigation.',
        ],
        tags: ['Datadog', 'Go', 'Terraform', 'Python'],
        links: [],
      },
    ],
    roles: [
      {
        company: 'Bank of America',
        title: 'Senior DevOps Engineer, Vice President',
        period: 'Upcoming',
        highlights: [
          'I’ll lead the design of MongoDB, Redis, and graph database services that application teams can provision through a self-service API.',
          'I’ll use infrastructure as code to standardize deployments and work with infrastructure and security teams on how these services fail over and recover across regions.',
          'I’ll define reference architectures, reliability targets and backup and restore patterns, and guide engineers as they apply those standards across the bank.',
        ],
        tags: ['MongoDB', 'Redis', 'Graph databases', 'Infrastructure as code'],
      },
      {
        company: 'Practising Law Institute',
        title: 'DevOps Engineer',
        period: 'Apr 2024 – present',
        highlights: [
          'I designed the shared Azure infrastructure for applications using language models. Its gateway handled routing, authentication, content checks and cost tracking across multiple applications. I also automated Datadog tracing and log collection across roughly 150 application instances.',
          'I moved more than 6,000 Azure App Configuration keys into a Terraform GitOps workflow, cutting the time needed for pre-release configuration updates by over 60%. I scheduled state refreshes overnight to keep business-hours updates fast.',
          'I took a group of tightly coupled services from overnight releases to daytime blue-green deployments. Terraform provisioned a second environment, and the new pipelines let QA test it privately before traffic switched.',
          'I built a Backstage portal with Node.js, PostgreSQL and Terraform. Engineers could provision a Windows development VM with their tools installed, or try out functions, containers and Azure Logic Apps in a sandbox.',
          'I connected monthly Wiz findings to Jira and Ansible. A Python pipeline grouped VM vulnerabilities by the playbook that could fix them, cutting remediation time by 50%. I also coordinated Veracode scans across 30 build pipelines and 16 container scanning pipelines.',
          'I wrote a Go tool that moved more than 30 repositories from Azure DevOps to GitHub with their history intact and updated the repository references in their YAML pipelines.',
          'I used Terraform to manage subnets, load balancers, firewalls and DNS records, and wrote policies to prevent new resources from defaulting to public access. I also automated hybrid Active Directory and Microsoft Entra operations with Microsoft Graph and PowerShell.',
          'I handled incidents, wrote response runbooks and investigated the causes after recovery. Across nine recurring internal workflows, tools I wrote in Go, TypeScript, Python, PowerShell and Bash brought average completion time from about an hour to about ten minutes.',
        ],
        tags: ['Azure DevOps', 'Terraform', 'Azure Foundry', 'Datadog', 'Backstage', 'PostgreSQL', 'Go', 'Python', 'Ansible', 'Wiz', 'Veracode', 'Microsoft Entra ID'],
      },
      {
        company: 'Payscale',
        title: 'DevOps Engineer II',
        period: 'Apr 2022 – Apr 2024',
        highlights: [
          'I built the GitHub Actions and Argo CD pipeline for a Node.js WebSocket service on Azure Kubernetes Service (AKS). Changing how the service handled shutdown signals let it scale down without dropping active connections. It needed 60% fewer pods on average.',
          'Moving containerized applications from VMs to AKS cut deployment-environment VM costs by 20% in three months. I also moved Jenkins builds onto short-lived Kubernetes agents that scaled with Prometheus metrics, cutting build VM costs by 20%.',
          'I changed a Spring Boot release pipeline so GitHub Actions could deploy producer and consumer JARs to multiple EC2 instances in parallel. Deployment time fell by 75%. I also maintained Jenkins and Octopus Deploy pipelines for .NET and AngularJS applications.',
          'I built a Slack release bot with Django, React and PostgreSQL so developers could request an off-cycle release, follow its progress and record it in Jira. A separate Express, React and MongoDB dashboard showed which build was running in each environment.',
          'For the database team, I built SQL Server pipelines and a TypeScript CLI around RoundhouseDB. It turned migration output into HTML reports that DBAs could review in Slack.',
          'I handled on-call incidents and releases, configured Datadog on AKS and Linux VMs, and represented the engineering team in SOC 2 audit interviews about software delivery controls.',
        ],
        tags: ['AKS', 'Argo CD', 'GitHub Actions', 'Jenkins', 'Prometheus', 'Octopus Deploy', 'Node.js', 'TypeScript', 'MongoDB', 'SQL Server'],
      },
      {
        company: 'Blue Tent Marketing',
        title: 'Junior DevOps Engineer → DevOps Engineer',
        period: 'Feb 2021 – Mar 2022',
        highlights: [
          'I built a Node.js, Express, Redis and React service for blue-green releases across more than 350 live e-commerce sites on Google Kubernetes Engine. It updated the container images and switched incoming traffic to the new version.',
          'I led the migration of an internally hosted development database to an external service and wrote Node.js and Python scripts to provision it. I also supported MySQL in production and development and administered Linux systems.',
          'I built web apps that let colleagues look up client data in Oracle NetSuite themselves. I maintained Jenkins pipelines with Helm and kapp, and fixed cleanup scripts that had been leaving unused cloud resources running.',
          'I joined as a junior engineer and earned a promotion within seven months.',
        ],
        tags: ['GKE', 'Jenkins', 'Helm', 'kapp', 'Node.js', 'React', 'Redis', 'Python', 'MySQL', 'Linux'],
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
        highlights: ['I built web interface components with Next.js and mobile components with React Native. On the back end, I added features to a GraphQL API.'],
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
          'Azure API Management distribuye las solicitudes según su prioridad y peso entre despliegues de Azure Foundry en distintas regiones y suscripciones. Si un despliegue falla, la puerta de enlace puede redirigir el tráfico.',
          'Integré Azure AI Content Safety y una caché semántica en Redis. Adapté los clientes de OpenAI en C# para admitir autenticación sin claves y afinidad de sesión. En las aplicaciones que usaban la puerta de enlace bajaron el coste de los tokens, las respuestas por exceso de solicitudes y el tiempo de espera hasta el primer token.',
        ],
        tags: ['Azure Foundry', 'Azure API Management', 'Terraform', 'Redis', 'C#'],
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
          'Para los servicios sin integración propia, escribí tareas en Python que envían a Datadog resultados de pipelines de Microsoft Fabric, métricas de Salesforce y puntuaciones de Lighthouse CI. También desarrollé un bot de Slack que consulta los resultados en la API de eventos de Datadog y permite abrir un ticket de investigación en Jira.',
        ],
        tags: ['Datadog', 'Go', 'Terraform', 'Python'],
        links: [],
      },
    ],
    roles: [
      {
        company: 'Bank of America',
        title: 'Ingeniero sénior de DevOps, vicepresidente',
        period: 'Próxima incorporación',
        highlights: [
          'Lideraré el diseño de servicios de MongoDB, Redis y bases de datos de grafos que los equipos de desarrollo podrán aprovisionar por su cuenta mediante una API.',
          'Usaré infraestructura como código para estandarizar los despliegues. Con los equipos de infraestructura y seguridad, diseñaré los mecanismos para que el servicio pueda pasar a otra región y recuperarse en caso de fallo.',
          'Definiré arquitecturas de referencia, objetivos de fiabilidad y procedimientos de copia y restauración. También orientaré a los equipos que apliquen esos estándares en el banco.',
        ],
        tags: ['MongoDB', 'Redis', 'Bases de datos de grafos', 'Infraestructura como código'],
      },
      {
        company: 'Practising Law Institute',
        title: 'Ingeniero de DevOps',
        period: 'Abr 2024 – actualidad',
        highlights: [
          'Diseñé la infraestructura compartida de Azure para las aplicaciones que usaban modelos de lenguaje. Su puerta de enlace se encargaba del enrutamiento, la autenticación, la seguridad del contenido y el seguimiento del coste por aplicación. También automaticé la recogida de trazas y registros con Datadog en unas 150 instancias.',
          'Pasé más de 6.000 claves de Azure App Configuration a un flujo GitOps con Terraform. El cambio redujo en más del 60 % el tiempo necesario para actualizar la configuración antes de cada lanzamiento. Programé la sincronización del estado por la noche para agilizar las actualizaciones en horario laboral.',
          'Pasé un conjunto de servicios estrechamente acoplados de despliegues nocturnos a despliegues blue-green durante el día. Terraform creaba el segundo entorno y los nuevos pipelines permitían al equipo de pruebas validarlo en privado antes de dirigirle el tráfico.',
          'Desarrollé un portal con Backstage, Node.js, PostgreSQL y Terraform. Cada ingeniero podía crear su propia máquina virtual de Windows con las herramientas ya instaladas o probar funciones, contenedores y Azure Logic Apps en un entorno de pruebas.',
          'Conecté los resultados mensuales de Wiz con Jira y Ansible. Un pipeline en Python agrupaba las vulnerabilidades de las máquinas virtuales según el playbook capaz de corregirlas, lo que redujo el tiempo de corrección en un 50 %. También coordiné los análisis de Veracode en 30 pipelines de compilación y 16 de análisis de contenedores.',
          'Escribí una herramienta en Go que migró más de 30 repositorios de Azure DevOps a GitHub, conservó su historial y actualizó las referencias a esos repositorios en los pipelines YAML.',
          'Gestioné subredes, balanceadores de carga, cortafuegos y registros DNS con Terraform. Escribí políticas para impedir que los recursos nuevos fueran públicos por defecto y automaticé operaciones de Active Directory y Microsoft Entra con Microsoft Graph y PowerShell.',
          'Atendí incidentes, documenté los procedimientos de respuesta e investigué las causas después de restablecer el servicio. Con herramientas en Go, TypeScript, Python, PowerShell y Bash, reduje el tiempo medio de nueve procesos internos habituales de aproximadamente una hora a unos diez minutos.',
        ],
        tags: ['Azure DevOps', 'Terraform', 'Azure Foundry', 'Datadog', 'Backstage', 'PostgreSQL', 'Go', 'Python', 'Ansible', 'Wiz', 'Veracode', 'Microsoft Entra ID'],
      },
      {
        company: 'Payscale',
        title: 'Ingeniero de DevOps II',
        period: 'Abr 2022 – abr 2024',
        highlights: [
          'Desarrollé con GitHub Actions y Argo CD el pipeline de un servicio WebSocket en Node.js que se ejecutaba en Azure Kubernetes Service (AKS). Adapté la secuencia de apagado para poder retirar instancias sin interrumpir las conexiones activas. El servicio pasó a usar un 60 % menos de pods de media.',
          'La migración de aplicaciones en contenedores desde máquinas virtuales a AKS redujo el coste de las máquinas de los entornos de despliegue en un 20 % en tres meses. También trasladé las compilaciones de Jenkins a agentes efímeros de Kubernetes que escalaban según métricas de Prometheus. El coste de las máquinas de compilación bajó un 20 %.',
          'Modifiqué un pipeline de Spring Boot para que GitHub Actions desplegara los archivos JAR de productores y consumidores en varias instancias de EC2 en paralelo. El tiempo de despliegue bajó un 75 %. También mantuve pipelines de Jenkins y Octopus Deploy para aplicaciones .NET y AngularJS.',
          'Desarrollé un bot de Slack con Django, React y PostgreSQL para solicitar lanzamientos fuera del calendario, consultar su estado y registrarlos en Jira. Otro panel, con Express, React y MongoDB, mostraba qué versión de cada aplicación estaba desplegada en cada entorno.',
          'Para el equipo de bases de datos desarrollé pipelines de SQL Server y una herramienta de línea de comandos en TypeScript que usaba RoundhouseDB. Convertía los resultados de las migraciones en informes HTML que el equipo podía revisar en Slack.',
          'Atendí incidentes durante las guardias, gestioné lanzamientos y configuré Datadog en AKS y en máquinas virtuales Linux. Representé al equipo de ingeniería en entrevistas de auditoría SOC 2 sobre los controles de entrega de software.',
        ],
        tags: ['AKS', 'Argo CD', 'GitHub Actions', 'Jenkins', 'Prometheus', 'Octopus Deploy', 'Node.js', 'TypeScript', 'MongoDB', 'SQL Server'],
      },
      {
        company: 'Blue Tent Marketing',
        title: 'Ingeniero júnior de DevOps → Ingeniero de DevOps',
        period: 'Feb 2021 – mar 2022',
        highlights: [
          'Desarrollé con Node.js, Express, Redis y React un servicio de despliegue blue-green para más de 350 sitios de comercio electrónico en producción en Google Kubernetes Engine. El servicio actualizaba las imágenes de los contenedores y dirigía el tráfico a la nueva versión.',
          'Lideré la migración de una base de datos interna de desarrollo a un servicio externo y escribí scripts en Node.js y Python para aprovisionarla. También trabajé con MySQL en producción y desarrollo y administré sistemas Linux.',
          'Desarrollé aplicaciones web para que mis compañeros pudieran consultar los datos de clientes en Oracle NetSuite por su cuenta. Mantuve pipelines de Jenkins con Helm y kapp y corregí scripts de limpieza que dejaban recursos en la nube activos sin necesidad.',
          'Me incorporé como ingeniero júnior y ascendí en los primeros siete meses.',
        ],
        tags: ['GKE', 'Jenkins', 'Helm', 'kapp', 'Node.js', 'React', 'Redis', 'Python', 'MySQL', 'Linux'],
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
        highlights: ['Desarrollé componentes de interfaz para la web con Next.js y para móviles con React Native. En el backend, añadí funciones a una API GraphQL.'],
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
