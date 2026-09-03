import { Milestone } from '../types/timeline';

export const MILESTONES: Milestone[] = [
  {
    id: 'azure-cloud-2010',
    year: 2010,
    era: '2010-2012',
    categoryTag: 'Nube & Cloud',
    categoryGroup: 'cloud-devops',
    title: 'Disponibilidad General de Windows Azure',
    subtitle: 'La nube deja de ser un experimento y entra a producción global',
    description: 'En 2010, la nube se convirtió en una opción de producción real con el lanzamiento de Windows Azure en 21 países con SLA transparente.',
    extendedDescription: 'El anuncio de la disponibilidad general de Windows Azure con alcance internacional y acuerdos de nivel de servicio (SLA) rigurosos marcó un hito histórico. Para los equipos de desarrollo, el cambio conceptual fue gigantesco: desapareció la necesidad de comprar costosa infraestructura por adelantado; la capacidad de cómputo ahora podía solicitarse y escalarse elásticamente como un servicio bajo demanda.',
    quote: {
      text: 'Ya no hay que comprar costosa infraestructura por adelantado: la capacidad de cómputo ahora es un servicio elástico bajo demanda.',
      author: 'Microsoft Azure Release Announcement (2010)',
    },
    keyTakeaways: [
      'Despliegue inicial en 21 países con acuerdos SLA garantizados.',
      'Transición de capex (inversión de capital) a opex (gasto operativo).',
      'Sentó la infraestructura para aplicaciones web elásticas globales.',
    ],
    codeSnippet: {
      language: 'json',
      title: 'azure-service-config.json',
      code: `{
  "serviceName": "GlobalWebApp2010",
  "instances": 10,
  "scalingPolicy": {
    "minInstances": 2,
    "maxInstances": 100,
    "cpuThreshold": 75
  },
  "sla": "99.9%"
}`,
    },
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRLIdIbEhtNHhjzJKmQmMFZzxOxgLeCTKeVQ-c4hJNLg&s=10',
    impactScore: 92,
    technicalDeepDive: 'Windows Azure en 2010 introdujo una plataforma basada en tres capas: IaaS, PaaS y SaaS. La arquitectura subyacente utilizó virtualización Hyper-V para aislar cargas de trabajo, junto con el Azure Fabric Controller, un sistema distribuido que gestionaba automáticamente la salud, el balanceo de carga y la recuperación ante fallos de miles de nodos. El modelo de almacenamiento incluyó Azure Blob Storage para objetos grandes, Azure Table Storage para datos NoSQL y Azure SQL Database como motor relacional gestionado. La plataforma implementó aislamiento por tenant usando namespaces separados, garantizando que las cargas de distintos clientes nunca compartieran recursos de manera insegura.',
    industryImpact: 'La entrada de Microsoft al mercado cloud con SLAs formales forzó a toda la industria a elevar sus estándares de disponibilidad y transparencia. Empresas que antes requerían años y millones en infraestructura propia pudieron arrancar proyectos globales en semanas. Los roles de sysadmin comenzaron a transformarse hacia ingeniería de plataforma y cloud architecture. El modelo OpEx reemplazó al CapEx en las decisiones de tecnología empresarial. Startups de todo el mundo pudieron competir con corporaciones al acceder a la misma infraestructura de clase mundial.',
    beforeAfter: {
      before: 'Las empresas debían estimar la capacidad máxima posible, comprar servidores físicos meses antes, instalarlos en datacenters propios y soportar costos fijos independientemente del uso. Una aplicación que crecía inesperadamente tardaba semanas o meses en conseguir más hardware.',
      after: 'Con Azure, una empresa podía aprovisionar 100 servidores virtuales en minutos, pagar solo por las horas utilizadas, y escalar automáticamente en respuesta a la demanda. El tiempo de provisión de infraestructura pasó de meses a minutos.',
    },
    relatedTech: ['AWS EC2', 'Google App Engine', 'Hyper-V', 'Azure Blob Storage', 'SQL Azure', 'Azure CDN', 'IaaS', 'PaaS', 'SaaS'],
    metrics: [
      { label: 'Países al lanzamiento', value: '21' },
      { label: 'SLA de disponibilidad', value: '99.9%' },
      { label: 'Reducción costo infraestructura', value: '~40%' },
      { label: 'Tiempo provisión vs. físico', value: 'Minutos vs. Meses' },
    ],
    realWorldCases: [
      'BMW Group migró sus sistemas de manufactura global a Azure, reduciendo el tiempo de aprovisionamiento de infraestructura para nuevas plantas de 18 meses a semanas.',
      'Maersk adoptó Azure para coordinar en tiempo real la logística de millones de contenedores en todos los océanos.',
      'El gobierno del Reino Unido usó Azure para lanzar servicios públicos digitales sin necesidad de grandes contratos con proveedores de hardware tradicionales.',
      'Minecraft operaba sus servidores de juego en Azure, soportando picos de millones de jugadores simultáneos antes de ser adquirida por Microsoft.',
    ],
    legacy: 'Windows Azure evolucionó a Microsoft Azure, hoy el segundo proveedor cloud más grande del mundo con más de 60 regiones globales. Sus principios de elasticidad y SLA transparente se convirtieron en el estándar de facto de la industria. Inspiró servicios clave como Azure Kubernetes Service, Azure Functions, Cosmos DB y Azure DevOps.',
  },
  {
    id: 'continuous-delivery-sommerville-2010',
    year: 2010,
    era: '2010-2012',
    categoryTag: 'DevOps & Ingeniería',
    categoryGroup: 'engineering-standards',
    title: 'Continuous Delivery & Software Engineering 9na Ed.',
    subtitle: 'Fundamentos de DevOps y agilidad en sistemas complejos',
    description: 'Se publica el libro Continuous Delivery de Jez Humble y David Farley, y la 9na edición de Software Engineering por Ian Sommerville.',
    extendedDescription: 'El libro Continuous Delivery sentó las bases de lo que conocemos como DevOps, sistematizando la integración y entrega continua. Sommerville lanzó la 9na edición de Software Engineering, introduciendo formalmente el desarrollo ágil en sistemas sociotécnicos complejos.',
    quote: {
      text: 'If it hurts, do it more frequently, and bring the pain forward.',
      author: 'Jez Humble & David Farley',
    },
    keyTakeaways: [
      'Nacimiento del Deployment Pipeline como concepto central.',
      'Integración del agilismo en arquitecturas corporativas complejas.',
      'Automatización completa de pruebas y despliegues sin fricción.',
    ],
    codeSnippet: {
      language: 'yaml',
      title: 'early-cd-pipeline.yml',
      code: `pipeline:
  stage_build:
    script: make compile
  stage_test:
    script: make test-all
  stage_deploy:
    environment: production
    script: deploy-to-cloud.sh`,
    },
    imageUrl: 'https://m.media-amazon.com/images/I/51Og5G9HTzL._AC_UF1000,1000_QL80_.jpg',
    impactScore: 90,
    technicalDeepDive: 'El libro definió el Deployment Pipeline como el corazón del proceso de entrega: una implementación automatizada para llevar software desde control de versiones hasta producción. Se compone de etapas secuenciales: Commit Stage (compilación, pruebas unitarias, análisis estático), Acceptance Stage (pruebas de integración automatizadas), y despliegue a producción. La clave técnica fue "build once, deploy anywhere": el artefacto compilado una sola vez se promovía a través de los ambientes sin recompilarse. Sommerville introdujo los métodos ágiles (Scrum, XP) en el currículo estándar de ingeniería de software, reconociendo que los sistemas modernos son sociotécnicos.',
    industryImpact: 'Continuous Delivery transformó la relación entre desarrollo y operaciones, sembrando la semilla de DevOps. Las organizaciones que lo adoptaron redujeron sus ciclos de release de meses a días. La mentalidad de "el software siempre debe estar en un estado desplegable" cambió cómo los equipos construían features. La 9na edición de Sommerville fue adoptada en cientos de universidades globales, formando una generación con mentalidad ágil desde el inicio.',
    beforeAfter: {
      before: 'El ciclo típico de releases era de 3 a 6 meses. Los despliegues eran eventos estresantes con congelamiento de código, equipos trabajando de noche y rollbacks casi imposibles. El 60% de los proyectos de software fallaban según el Chaos Report.',
      after: 'Con CD, Amazon comenzó a desplegar decenas de veces por día. Los bugs se detectaban en minutos en el pipeline en lugar de semanas en producción. La tasa de fallos de deployment se redujo drásticamente.',
    },
    relatedTech: ['Jenkins', 'Git', 'Trunk-Based Development', 'Feature Flags', 'Blue-Green Deployment', 'Canary Releases', 'TDD', 'BDD', 'Infrastructure as Code'],
    metrics: [
      { label: 'Reducción tiempo de release', value: 'Meses → Horas' },
      { label: 'Frecuencia deploy (Amazon)', value: '1 cada 11.6 seg.' },
      { label: 'Reducción bugs en producción', value: '~70%' },
      { label: 'Libros vendidos', value: '+100,000' },
    ],
    realWorldCases: [
      'Amazon adoptó CD llegando a más de 50 millones de despliegues por año, con un deploy cada 11.6 segundos en sus momentos pico.',
      'Flickr demostró "10+ deploys per day" en 2009, impulsando la adopción masiva del libro.',
      'Netflix construyó Spinnaker, su plataforma de CD de código abierto, inspirada directamente en los principios del libro.',
      'La U.S. Air Force adoptó Continuous Delivery para modernizar sistemas de misión crítica, reduciendo el ciclo de actualización de años a semanas.',
    ],
    legacy: 'Continuous Delivery fue el catalizador del movimiento DevOps. Sus principios viven hoy en GitHub Actions, GitLab CI/CD, CircleCI y ArgoCD. La 9na edición de Sommerville fue la primera en tratar la Ingeniería de Software como disciplina sociotécnica, un enfoque que hoy es estándar universal.',
  },
  {
    id: 'software-eating-world-2011',
    year: 2011,
    era: '2010-2012',
    categoryTag: 'Visión & Industria',
    categoryGroup: 'engineering-standards',
    title: 'Software Is Eating the World & ISO/IEC 25010',
    subtitle: 'El software asume el rol central en todas las industrias globales',
    description: 'Marc Andreessen publica su célebre ensayo sobre cómo el software transforma industrias no tecnológicas, junto a la norma ISO 25010.',
    extendedDescription: 'Marc Andreessen capturó la tesis central de la década en el Wall Street Journal: el software estaba devorando el mundo. Ese mismo año se promulgó la norma ISO/IEC 25010:2011, estableciendo el modelo estándar para evaluar la calidad del software.',
    quote: {
      text: 'Software is eating the world. Six decades into the computer revolution, all of the technology required to transform industries is finally working.',
      author: 'Marc Andreessen (2011)',
    },
    keyTakeaways: [
      'Transformación digital obligatoria para industrias tradicionales.',
      'Adopción de la norma ISO/IEC 25010 para evaluar calidad de software.',
      'Surgimiento de startups globales basadas 100% en plataformas digitales.',
    ],
    imageUrl: 'http://media.newyorker.com/photos/59096d4cebe912338a3768f4/master/pass/150518_r26512.jpg',
    impactScore: 96,
    technicalDeepDive: 'La ISO/IEC 25010:2011 definió el modelo SQuaRE (System and Software Quality Requirements and Evaluation), estableciendo 8 características de calidad: Adecuación Funcional, Eficiencia de Desempeño, Compatibilidad, Usabilidad, Fiabilidad, Seguridad, Mantenibilidad y Portabilidad. Cada característica se subdivide en sub-características medibles. Este modelo reemplazó al anterior ISO 9126, añadiendo Seguridad como dimensión independiente y Compatibilidad para sistemas distribuidos. El ensayo de Andreessen anticipó arquitectura de plataforma: empresas que controlan el stack de software (app, API, datos, IA) tienen ventajas estructurales permanentes.',
    industryImpact: 'El ensayo se convirtió en la hoja de ruta intelectual para inversores, CEOs y estrategas. Aceleró la adopción de transformación digital en sectores como agricultura, salud, manufactura y gobierno. La ISO 25010 fue adoptada por más de 80 países como estándar de evaluación en contratos públicos. Empresas que ignoraron la tesis pagaron el precio: Blockbuster, Kodak, Borders quebraron, mientras Netflix, Spotify y Amazon escalaron exponencialmente.',
    beforeAfter: {
      before: 'Las empresas tecnológicas eran vistas como proveedoras de herramientas para otros sectores. Taxi, hoteles y retail eran industrias independientes con sus propios actores establecidos. La calidad del software se evaluaba de forma subjetiva sin un estándar universal.',
      after: 'Uber, Airbnb, Netflix y Spotify demostraron que el software puede redefinir industrias completas. Cada sector tradicional necesitó reinventarse digitalmente o morir. ISO 25010 proporcionó un lenguaje común para discutir calidad con criterios objetivos.',
    },
    relatedTech: ['SaaS', 'Platform Business Model', 'API Economy', 'ISO/IEC 25010', 'SQuaRE', 'Agile', 'Lean Startup', 'Network Effects'],
    metrics: [
      { label: 'Capitalización bursátil software (2011)', value: '$2.4T global' },
      { label: 'Países adoptando ISO 25010', value: '+80' },
      { label: 'Empresas Fortune 500 con CTO', value: '35% → 85%' },
      { label: 'Lecturas ensayo Andreessen', value: '+10M' },
    ],
    realWorldCases: [
      'Uber lanzó en 2010 y para 2011 ya valía $60M, demostrando que una plataforma de software redefine el transporte sin poseer un solo vehículo.',
      'John Deere transformó sus tractores en plataformas de software con sensores IoT y análisis de datos, volviéndose una empresa tecnológica agrícola.',
      'La Unión Europea adoptó ISO 25010 como estándar base para la licitación de todos los contratos de software gubernamental.',
      'Goldman Sachs declaró ser "una empresa de tecnología que también hace banca", empleando más ingenieros que traders.',
    ],
    legacy: 'La tesis de Andreessen se cumplió más allá de sus predicciones. En 2020, las 5 empresas más valiosas del mundo eran de software. ISO 25010 sigue siendo el estándar de calidad global y su versión 2023 incorpora seguridad de IA y sistemas autónomos.',
  },
  {
    id: 'alexnet-angular-2012',
    year: 2012,
    era: '2010-2012',
    categoryTag: 'Deep Learning & Web',
    categoryGroup: 'ai-ml',
    title: 'AlexNet en ImageNet & Frameworks JS Client-Side',
    subtitle: 'El inicio de la IA profunda entrenada y el renderizado en el navegador',
    description: 'AlexNet aplasta récords usando GPUs en ImageNet mientras AngularJS y Knockout popularizan las Single Page Applications.',
    extendedDescription: 'AlexNet destrozó los récords de clasificación visual en ImageNet combinando CNNs profundas y aceleración por GPU. Demostró que el software del futuro no se programaría regla por regla, sino que se entrenaría con datos. Simultáneamente, AngularJS lideró la revolución del Client-Side Rendering.',
    quote: {
      text: 'El software dejó de ser únicamente un conjunto de instrucciones escritas por humanos para convertirse en sistemas entrenados por datos.',
      author: 'Alex Krizhevsky, Ilya Sutskever & Geoffrey Hinton',
    },
    keyTakeaways: [
      'Demostración del poder de las GPUs para acelerar redes neuronales profundas.',
      'Reducción drástica del error de clasificación en ImageNet a 15.3%.',
      'Delegación de la lógica visual y estados de UI al cliente web (SPA).',
    ],
    codeSnippet: {
      language: 'javascript',
      title: 'angular-controller-2012.js',
      code: `function AppController($scope) {
  $scope.milestones = [
    { year: 2012, title: 'AlexNet Deep Learning Breakthrough' },
    { year: 2012, title: 'Client-Side Rendering Revolution' }
  ];
}`,
    },
    imageUrl: 'https://miro.medium.com/v2/0*G--uwJnE17TrOWTQ.jpg',
    impactScore: 95,
    technicalDeepDive: 'AlexNet fue una CNN de 8 capas entrenada en 2 GPUs NVIDIA GTX 580. Su arquitectura introdujo ReLU en lugar de funciones sigmoideas, resolviendo el problema de vanishing gradient. Implementó Dropout como regularización, reduciendo el sobreajuste. Las capas convolucionales extrajeron características jerárquicas: bordes en las primeras capas, texturas en las medias, y objetos en las finales. El error top-5 bajó de 26.2% al 15.3% —una brecha de más de 10 puntos que la comunidad no esperaba ver en años. AngularJS introdujo el Two-Way Data Binding: los cambios en el modelo JavaScript se reflejaban automáticamente en la vista HTML y viceversa.',
    industryImpact: 'AlexNet convenció a la industria de que el Deep Learning era el futuro. Google, Facebook, Microsoft y Baidu comenzaron a invertir masivamente en IA. Las GPUs de NVIDIA pasaron a ser el hardware de IA por excelencia, transformando a la empresa en una de las más valiosas del mundo. Las SPAs redujeron drásticamente la diferencia entre aplicaciones nativas y web, impulsando la demanda de desarrolladores JavaScript.',
    beforeAfter: {
      before: 'Los mejores sistemas de visión usaban características artesanales como SIFT y HOG, diseñadas manualmente. El error en ImageNet era del 26%+ y bajaba lentamente. Las apps web cargaban páginas completas del servidor con cada interacción.',
      after: 'Las redes entrenadas con datos superaron a las características humanas. Los modelos de visión artificial alcanzaron y superaron la precisión humana (5% vs 5.1% en 2015). Las SPAs permitieron aplicaciones web con la fluidez de apps nativas.',
    },
    relatedTech: ['NVIDIA CUDA', 'CNN', 'ReLU', 'Dropout', 'ImageNet', 'AngularJS', 'Knockout.js', 'Backbone.js', 'SPA', 'Two-Way Data Binding'],
    metrics: [
      { label: 'Error top-5 ImageNet (AlexNet)', value: '15.3%' },
      { label: 'Mejora sobre 2do lugar', value: '+10.8 puntos' },
      { label: 'GPUs utilizadas', value: '2x GTX 580 (3GB)' },
      { label: 'Parámetros del modelo', value: '60 millones' },
    ],
    realWorldCases: [
      'Google adquirió DeepMind en 2014 directamente motivado por los resultados de AlexNet, invirtiendo $500M para liderar la carrera de IA.',
      'Facebook lanzó FAIR en 2013, contratando a Yann LeCun —pionero de las CNN— para competir en visión artificial.',
      'La startup Clarifai comercializó clasificación de imágenes para cualquier empresa basándose en modelos similares a AlexNet.',
      'Gmail comenzó a usar modelos de visión profunda para detectar spam y adjuntos maliciosos con precisión sin precedentes.',
    ],
    legacy: 'AlexNet es considerado el Big Bang del Deep Learning moderno. Su arquitectura inspiró VGG, GoogLeNet, ResNet y los Vision Transformers. La GPU pasó a ser el hardware estándar de IA. AngularJS fue la semilla del ecosistema moderno: evolucionó a Angular, inspiró React y Vue.js.',
  },
  {
    id: 'docker-containers-2013',
    year: 2013,
    era: '2013-2016',
    categoryTag: 'Contenedores',
    categoryGroup: 'cloud-devops',
    title: 'Docker & La Revolución de la Contenedorización',
    subtitle: 'Empaquetado estandarizado que eliminó el "en mi máquina funciona"',
    description: 'Solomon Hykes presenta Docker en PyCon, haciendo que los contenedores Linux sean portables y accesibles para todo desarrollador.',
    extendedDescription: 'Docker revolucionó el desarrollo al empaquetar aplicaciones junto con todas sus dependencias en una unidad liviana y ejecutable. Este aislamiento garantizó comportamiento idéntico desde la máquina del desarrollador hasta el servidor de producción.',
    quote: {
      text: 'Build, Ship, and Run Any App, Anywhere.',
      author: 'Docker Original Slogan (2013)',
    },
    keyTakeaways: [
      'Empaquetado ligero usando cgroups y namespaces del kernel Linux.',
      'Portabilidad total entre ambientes de desarrollo, staging y producción.',
      'Cimientos indispensables para las arquitecturas de microservicios.',
    ],
    codeSnippet: {
      language: 'dockerfile',
      title: 'Dockerfile',
      code: `FROM node:14-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 8080
CMD ["npm", "start"]`,
    },
    imageUrl: 'https://rails-image-codigofacilito.s3.us-west-1.amazonaws.com/gPhjt6EN7SjNaN47HRZjA7aq?response-content-disposition=inline%3B%20filename%3D%22docker.png%22%3B%20filename%2A%3DUTF-8%27%27docker.png&response-content-type=image%2Fpng&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIASPOVTMS7QNTUOOHB%2F20260903%2Fus-west-1%2Fs3%2Faws4_request&X-Amz-Date=20260903T042703Z&X-Amz-Expires=432000&X-Amz-SignedHeaders=host&X-Amz-Signature=7e837050f2251d661583dd4a77c43910b735bf9779190f16feba12543f82066f',
    impactScore: 98,
    technicalDeepDive: 'Docker aprovechó características del kernel Linux: cgroups para limitar recursos de CPU, memoria y red por proceso, y namespaces para aislar la vista del sistema de archivos, red, PID y usuarios. A diferencia de las VMs que virtualizan hardware completo, los contenedores comparten el kernel del host, siendo 10-100x más ligeros. La innovación fue la capa de imagen inmutable: cada instrucción del Dockerfile crea una capa de solo lectura usando Union File System. Los contenedores son capas de escritura sobre estas imágenes inmutables. Docker Hub creó el primer ecosistema de "software empaquetado listo para usar".',
    industryImpact: 'Docker desató la revolución de los microservicios al proporcionar la unidad de despliegue ideal. Las arquitecturas monolíticas comenzaron a descomponerse en servicios independientes. El Dockerfile vive en el repositorio junto al código, y cualquier desarrollador puede levantar el stack completo en su laptop. Spotify, Netflix y Airbnb adoptaron microservicios con Docker.',
    beforeAfter: {
      before: 'El "en mi máquina funciona" era uno de los mayores problemas de la industria. Los ambientes divergían, causando bugs misteriosos. Configurar el entorno de un proyecto nuevo tomaba días. Los servidores de producción eran "snowflakes": únicos e irreproducibles.',
      after: 'Con Docker, el entorno de desarrollo es idéntico al de producción. Un nuevo desarrollador tiene el stack completo corriendo en minutos con "docker-compose up". Los servidores se volvieron intercambiables: si uno falla, el contenedor se reinicia en otro en segundos.',
    },
    relatedTech: ['Linux cgroups', 'Namespaces', 'Union File System', 'Docker Hub', 'docker-compose', 'Kubernetes', 'OCI', 'Podman', 'containerd'],
    metrics: [
      { label: 'Arranque contenedor vs. VM', value: 'Segundos vs. Minutos' },
      { label: 'Overhead vs. VM', value: '~10MB vs. ~1GB' },
      { label: 'Imágenes en Docker Hub (2016)', value: '+300,000' },
      { label: 'Empresas usando Docker (2016)', value: '+10,000' },
    ],
    realWorldCases: [
      'Spotify dividió su monolito en más de 800 microservicios Docker, permitiendo que cada squad desplegara independientemente.',
      'eBay redujo el tiempo de provisión de un nuevo servicio de semanas a horas.',
      'El CERN adoptó Docker para distribuir entornos de análisis del Gran Colisionador de Hadrones a científicos en todo el mundo.',
      'Google Trends, Gmail y YouTube migraron a contenedores, precursores de lo que se convertiría en Kubernetes.',
    ],
    legacy: 'Docker es uno de los proyectos open source más influyentes de la historia. Inspiró directamente Kubernetes. La OCI estandarizó el formato de contenedores. En 2022, Docker fue utilizado por más del 70% de los desarrolladores profesionales según Stack Overflow.',
  },
  {
    id: 'kubernetes-lambda-gans-2014',
    year: 2014,
    era: '2013-2016',
    categoryTag: 'Orquestación & Serverless',
    categoryGroup: 'cloud-devops',
    title: 'Kubernetes, AWS Lambda, SWEBOK V3 & GANs',
    subtitle: 'Orquestación declarativa, funciones por eventos e IA generativa',
    description: 'Google libera Kubernetes, AWS estrena Lambda serverless, la IEEE publica SWEBOK V3 y Ian Goodfellow presenta las GANs.',
    extendedDescription: 'Kubernetes introdujo orquestación declarativa de contenedores. AWS Lambda llevó la abstracción al extremo. La IEEE actualizó el SWEBOK V3.0, mientras Goodfellow introdujo las GANs, el primer paso hacia la IA generativa.',
    quote: {
      text: 'The code you write is the only infrastructure you manage.',
      author: 'AWS Lambda Launch Tapes (2014)',
    },
    keyTakeaways: [
      'Kubernetes estandariza el manejo de clústeres y autorrecuperación.',
      'AWS Lambda inaugura la era del cómputo Serverless basado en eventos.',
      'Goodfellow presenta las GANs abriendo el camino para la generación sintetizada.',
    ],
    codeSnippet: {
      language: 'yaml',
      title: 'k8s-deployment.yaml',
      code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: microservice-api
spec:
  replicas: 5
  selector:
    matchLabels:
      app: api
  template:
    spec:
      containers:
      - name: api
        image: app/api:v1.0`,
    },
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIhXJ2t5sAcRsdO6W4t6AGSOp6R27T11F2Yg4_MX8M5Q&s=10',
    impactScore: 97,
    technicalDeepDive: 'Kubernetes se basó en la experiencia interna de Google con Borg. Introdujo el paradigma declarativo: en lugar de scripts imperativos, el operador declara el estado deseado y K8s trabaja continuamente para reconciliarlo. Los conceptos clave —Pods, Services, Deployments, ReplicaSets— gestionan miles de contenedores. AWS Lambda implementó FaaS: una función se sube, AWS gestiona el servidor, el runtime, el escalado. Las GANs de Goodfellow introdujeron el framework adversarial: Generator y Discriminator compiten en un juego de suma cero donde el Generator aprende a crear datos realistas.',
    industryImpact: 'Kubernetes se convirtió en el sistema operativo de la nube. Lambda democratizó el backend: un desarrollador frontend puede crear APIs sin gestionar servidores. Las GANs dieron origen a deepfakes, síntesis fotorrealista y eventualmente a los modelos generativos que dominan 2023-2024. El SWEBOK V3.0 actualizó el conocimiento fundamental incluyendo cloud, ágil y seguridad.',
    beforeAfter: {
      before: 'Gestionar cientos de contenedores requería scripts frágiles. El escalado manual era lento. Ejecutar código simple requería configurar infraestructura completa. La IA generativa era solo investigación académica avanzada.',
      after: 'K8s automatiza despliegue, escalado, balanceo y recuperación de miles de contenedores. Lambda ejecuta código sin gestionar nada de infraestructura. Las GANs abrieron la síntesis: imágenes, audio, video y texto generado por máquinas con calidad fotorrealista.',
    },
    relatedTech: ['Kubernetes', 'Helm', 'AWS Lambda', 'Serverless Framework', 'GANs', 'Borg (Google)', 'CNCF', 'Istio', 'Service Mesh', 'SWEBOK'],
    metrics: [
      { label: 'Tiempo escalado K8s', value: 'Segundos vs. horas manual' },
      { label: 'Costo Lambda vs. EC2', value: 'Hasta 90% menos' },
      { label: 'Adopción K8s en Fortune 500', value: '+84%' },
      { label: 'Papers de GANs (2014-2020)', value: '+10,000' },
    ],
    realWorldCases: [
      'Pinterest migró a Kubernetes reduciendo su factura de infraestructura en 40% y el tiempo de despliegue de 40 minutos a 4.',
      'Airbnb usa K8s para gestionar +1,000 microservicios soportando millones de reservas diarias en 190 países.',
      'The Washington Post usa Lambda para generar notificaciones push personalizadas a millones de suscriptores en tiempo real.',
      'NVIDIA desarrolló StyleGAN basándose en los principios de las GANs de Goodfellow, generando rostros humanos fotorrealistas inexistentes.',
    ],
    legacy: 'Kubernetes es hoy la infraestructura sobre la que corre la mayoría de Internet. Lambda inspiró Azure Functions y Google Cloud Functions. Las GANs son la base de Stable Diffusion, DALL-E y MidJourney. El SWEBOK sigue siendo el estándar de referencia para certificaciones de ingeniería de software.',
  },
  {
    id: 'es6-react-tensorflow-2015',
    year: 2015,
    era: '2013-2016',
    categoryTag: 'Web & Deep Learning',
    categoryGroup: 'web-frontend',
    title: 'ECMAScript 2015 (ES6), Virtual DOM & TensorFlow',
    subtitle: 'Modernización del estándar JS, aceleración UI y apertura de ML',
    description: 'Llega ES6 con módulos y promesas; React y Vue democratizan el Virtual DOM; Google libera TensorFlow al público.',
    extendedDescription: 'ES6 modernizó JavaScript con clases, módulos nativos y promesas. React resolvió el cuello de botella del DOM mediante el Virtual DOM. Google publicó TensorFlow como software libre, sacando el ML de los laboratorios.',
    quote: {
      text: 'El Virtual DOM transformó la UI en una función pura del estado de la aplicación.',
      author: 'React Architecture Tapes (2015)',
    },
    keyTakeaways: [
      'ES6 transforma JavaScript en un lenguaje robusto para software complejo.',
      'Virtual DOM elimina la manipulación lenta directa del DOM del navegador.',
      'TensorFlow acelera la investigación y despliegue de modelos de ML en producción.',
    ],
    codeSnippet: {
      language: 'javascript',
      title: 'es6-virtual-dom.js',
      code: `import React, { useState } from 'react';

export const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
};`,
    },
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIhXJ2t5sAcRsdO6W4t6AGSOp6R27T11F2Yg4_MX8M5Q&s=10',
    impactScore: 99,
    technicalDeepDive: 'ES6 introdujo let/const con scope de bloque, arrow functions con lexical this, destructuring, template literals, módulos nativos (import/export), Promises y clases. El Virtual DOM de React es una representación en memoria del árbol DOM real. Cuando el estado cambia, React calcula el nuevo árbol, lo compara con el anterior mediante reconciliación (Fiber en React 16+) y aplica solo las diferencias mínimas al DOM real. TensorFlow fue diseñado con grafos computacionales: las operaciones se definen como nodos de un DAG, permitiendo optimización automática, distribución en múltiples GPUs y ejecución en browsers y móviles.',
    industryImpact: 'ES6 unificó el ecosistema JS: Node.js en backend y browsers usaron el mismo estándar moderno. React se convirtió en el framework dominante de UI con +40% de adopción. TensorFlow democratizó el ML: investigadores de biología, física y finanzas podían entrenar modelos. La separación entre investigación y producción de ML se redujo drásticamente.',
    beforeAfter: {
      before: 'JavaScript tenía inconsistencias: var con hoisting confuso, callbacks encadenados (callback hell), sin módulos nativos. Manipular el DOM directamente era lento. Entrenar modelos de ML requería C++, CUDA y frameworks académicos como Theano.',
      after: 'ES6 hizo JavaScript viable para software enterprise. React hizo el desarrollo de interfaces declarativo. TensorFlow y Keras permitieron entrenar redes neuronales en pocas líneas de Python, acelerando el ciclo de experimentación de semanas a horas.',
    },
    relatedTech: ['ES6/ES2015', 'Babel', 'Webpack', 'React', 'Vue.js', 'TensorFlow', 'Keras', 'Virtual DOM', 'JSX', 'Node.js', 'npm'],
    metrics: [
      { label: 'Adopción React (2020)', value: '#1 framework web' },
      { label: 'Descargas TensorFlow (2023)', value: '+500M' },
      { label: 'Paquetes npm (2015 → 2020)', value: '200K → 1.3M' },
      { label: 'Mejora render Virtual DOM', value: 'Hasta 10x en listas' },
    ],
    realWorldCases: [
      'Facebook migró su feed de noticias a React, manejando la re-renderización de millones de elementos dinámicos sin degradar el rendimiento.',
      'Instagram usó React Native para compartir código entre iOS y Android, reduciendo su equipo móvil a la mitad.',
      'Google Brain mejoró Google Translate de 55% a 85% de precisión en un año usando TensorFlow.',
      'Airbnb adoptó React y TensorFlow para detección de fraude y personalización de precios en tiempo real.',
    ],
    legacy: 'ES6 es la base de TypeScript, el superset más popular. React es la librería de UI más usada del mundo. TensorFlow popularizó PyTorch y juntos son los frameworks de IA dominantes. La arquitectura de TensorFlow inspiró el autodiferenciación que hace posible el entrenamiento de LLMs.',
  },
  {
    id: 'alphago-victory-2016',
    year: 2016,
    era: '2013-2016',
    categoryTag: 'Inteligencia Artificial',
    categoryGroup: 'ai-ml',
    title: 'AlphaGo Derrota al Campeón Mundial de Go',
    subtitle: 'Redes neuronales profundas y Monte Carlo Tree Search conquistan la complejidad',
    description: 'El sistema AlphaGo de Google DeepMind vence 4-1 a Lee Sedol en Seúl, demostrando capacidades que se creían a décadas de distancia.',
    extendedDescription: 'AlphaGo combinó Redes Neuronales Profundas de evaluación de posiciones con búsquedas Monte Carlo. Su movimiento 37 en la segunda partida demostró intuición y creatividad artificial no prevista por los expertos.',
    quote: {
      text: 'It is not a human move. I thought AlphaGo was based on probability calculation, but it made a move of pure creativity.',
      author: 'Lee Sedol, 9-dan Go Champion',
    },
    keyTakeaways: [
      'Superación de la barrera de intuición combinando Value & Policy Networks.',
      'Demostración pública del Deep Reinforcement Learning a escala.',
      'Inspiración global para una nueva oleada de investigación aplicada en IA.',
    ],
    imageUrl: 'https://i.ytimg.com/vi/WXuK6gekU1Y/sddefault.jpg',
    impactScore: 94,
    technicalDeepDive: 'AlphaGo combinó tres componentes: una Policy Network (CNN de 13 capas) que sugería movimientos basándose en millones de partidas humanas, una Value Network que evaluaba la probabilidad de ganar desde cualquier posición, y Monte Carlo Tree Search para explorar el árbol eficientemente. El entrenamiento tuvo tres fases: supervisado con partidas de jugadores expertos, reinforcement learning jugando consigo mismo, y un nuevo entrenamiento de la Value Network. AlphaGo Zero (2017) eliminó el aprendizaje supervisado completamente, superando a AlphaGo con un 100-0.',
    industryImpact: 'La victoria fue un momento "Sputnik" para China: el gobierno anunció un plan nacional de IA de $150B. El evento fue transmitido a más de 200 millones de personas en Asia, transformando la percepción pública de la IA. DeepMind se convirtió en el centro de investigación de IA más respetado del mundo. Las técnicas de RL se aplicaron a diseño de chips, descubrimiento de fármacos y gestión de datacenters.',
    beforeAfter: {
      before: 'Los expertos estimaban que la IA necesitaría al menos 10 años más para vencer a un campeón de Go. Los métodos de búsqueda exhaustiva que funcionaban en ajedrez eran imposibles en Go (10^170 posiciones vs. 10^43 en ajedrez).',
      after: 'AlphaGo venció 4-1 a Lee Sedol. AlphaGo Master derrotó al top-100 mundial sin perder una partida. AlphaZero aprendió solo y superó los mejores programas de ajedrez, shogi y Go. El Deep RL pasó a ser el paradigma de referencia para decisión secuencial.',
    },
    relatedTech: ['Deep Reinforcement Learning', 'Monte Carlo Tree Search', 'Policy Network', 'Value Network', 'CNN', 'AlphaZero', 'MuZero', 'Self-Play', 'DeepMind'],
    metrics: [
      { label: 'Resultado vs. Lee Sedol', value: '4-1 AlphaGo' },
      { label: 'Posiciones Go posibles', value: '10^170 (vs 10^43 ajedrez)' },
      { label: 'Inversión china en IA post-AlphaGo', value: '$150B plan nacional' },
      { label: 'Audiencia en vivo (Asia)', value: '+200 millones' },
    ],
    realWorldCases: [
      'Google DeepMind aplicó los algoritmos de AlphaGo para reducir el consumo energético de sus datacenters en un 40%.',
      'DeepMind usó variantes para predecir la estructura 3D de proteínas (AlphaFold), resolviendo un problema de 50 años.',
      'Waymo incorporó reinforcement learning similar para entrenar sus sistemas de conducción autónoma.',
      'AstraZeneca y Pfizer comenzaron a usar RL para optimizar moléculas candidatas a medicamentos, acelerando el descubrimiento 10x.',
    ],
    legacy: 'AlphaGo generó una cadena de innovaciones: AlphaZero, AlphaFold, AlphaStar, AlphaCode y AlphaGeometry. Las técnicas de RLHF que hacen posibles ChatGPT y Gemini derivan directamente del framework de AlphaGo. El evento transformó la política global de IA y aceleró la inversión en investigación y regulación en todo el mundo.',
  },
  {
    id: 'webassembly-transformers-2017',
    year: 2017,
    era: '2017-2020',
    categoryTag: 'Rendimiento & IA',
    categoryGroup: 'web-frontend',
    title: 'WebAssembly, Kleppmann & "Attention Is All You Need"',
    subtitle: 'Código nativo en navegadores y el nacimiento de la arquitectura Transformer',
    description: 'Los navegadores habilitan WebAssembly, Kleppmann publica su obra sobre datos y Vaswani et al. presentan la atención en IA.',
    extendedDescription: 'En 2017, la web logró ejecutar C, C++ y Rust a velocidad casi nativa con WebAssembly. El paper "Attention Is All You Need" introdujo el Transformer, eliminando la recurrencia y permitiendo el paralelismo masivo que sustenta la IA moderna.',
    quote: {
      text: 'Attention Is All You Need: Recurrent models are replaced entirely by self-attention mechanisms.',
      author: 'Ashish Vaswani et al. (Google Research)',
    },
    keyTakeaways: [
      'WebAssembly permite cómputo pesado (video, 3D, simulación) en la web.',
      'Sistematización de arquitecturas de datos de alta tolerancia a fallos.',
      'La arquitectura Transformer sienta las bases para todos los LLM modernos.',
    ],
    codeSnippet: {
      language: 'rust',
      title: 'wasm-module.rs',
      code: `use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn matrix_attention(q: &[f32], k: &[f32]) -> f32 {
    q.iter().zip(k.iter())
     .map(|(qi, ki)| qi * ki)
     .sum::<f32>()
     .sqrt()
}`,
    },
    imageUrl: 'https://uno-website-assets.s3.amazonaws.com/wp-content/uploads/2019/10/01091008/webassembly-pic.png',
    impactScore: 99,
    technicalDeepDive: 'WebAssembly es un formato de bytecode binario para ejecución eficiente en navegadores. Funciona como target de compilación con tipos estáticos, permitiendo compilación ahead-of-time. El Transformer introdujo la Self-Attention: cada token puede "atender" a todos los demás simultáneamente, capturando dependencias de largo alcance. La Multi-Head Attention aplica múltiples proyecciones en paralelo. El Positional Encoding inyecta información de posición. Esta arquitectura es completamente paralelizable, permitiendo entrenar en miles de GPUs simultáneamente.',
    industryImpact: 'WebAssembly abrió el navegador a aplicaciones imposibles antes: editores de video profesionales, motores 3D, emuladores. El Transformer es el cambio más significativo en arquitecturas de IA desde las CNN: GPT, BERT, T5, LLaMA, Claude y Gemini son todos Transformers. "Designing Data-Intensive Applications" se convirtió en la biblia de los sistemas distribuidos.',
    beforeAfter: {
      before: 'JavaScript era demasiado lento para procesamiento de video, simulaciones físicas o criptografía en el browser. Las RNNs tenían problemas de gradiente que limitaban el contexto a pocas cientos de palabras. Los sistemas NLP procesaban texto secuencialmente sin paralelismo.',
      after: 'Wasm permite ejecutar Photoshop, AutoCAD y motores de juego en el browser. Los Transformers procesan secuencias de decenas de miles de tokens en paralelo. GPT-4 tiene un contexto de 128,000 tokens. El entrenamiento de LLMs escala de forma predecible.',
    },
    relatedTech: ['WebAssembly', 'Emscripten', 'Rust', 'C++', 'wasm-bindgen', 'Transformer', 'Self-Attention', 'BERT', 'GPT', 'Multi-Head Attention', 'WASI'],
    metrics: [
      { label: 'Velocidad Wasm vs. JS', value: 'Hasta 20x más rápido' },
      { label: 'Papers citando Transformer (2023)', value: '+100,000' },
      { label: 'Ventas libro Kleppmann', value: '+500,000 copias' },
      { label: 'Parámetros GPT-4 (estimado)', value: '~1.8 billones' },
    ],
    realWorldCases: [
      'Adobe portó Photoshop al navegador con WebAssembly, con el 95% de las funciones del desktop sin instalación.',
      'Google Translate mejoró masivamente en 2017 al migrar de LSTM a Transformers, reduciendo errores en un 60%.',
      'Figma usa WebAssembly para diseño vectorial colaborativo en tiempo real en el browser a velocidades nativas.',
      'OpenAI entrenó GPT-2 usando la arquitectura Transformer, demostrando generación coherente de párrafos enteros.',
    ],
    legacy: 'El Transformer es la arquitectura más influyente de la historia de la IA. Cada LLM actual es un Transformer. Las técnicas de atención se extendieron a visión (ViT), audio (Whisper), código (Copilot) y multimodal (GPT-4V). WASI permite usar Wasm como runtime universal fuera del navegador.',
  },
  {
    id: 'bert-nlp-2018',
    year: 2018,
    era: '2017-2020',
    categoryTag: 'Modelos de Lenguaje',
    categoryGroup: 'ai-ml',
    title: 'BERT & El Preentrenamiento de Modelos de Lenguaje',
    subtitle: 'Transfer learning bidireccional que transformó la comprensión del texto',
    description: 'Google libera BERT, permitiendo a desarrolladores tomar un modelo base masivo y adaptarlo a tareas específicas.',
    extendedDescription: 'BERT consolidó la era del transfer learning en NLP. En lugar de entrenar desde cero, los desarrolladores toman representaciones bidireccionales preentrenadas y las ajustan (fine-tuning) para tareas específicas en horas.',
    quote: {
      text: 'BERT demonstrated that pre-training language models on unlabeled text yields monumental gains across NLP benchmark tasks.',
      author: 'Jacob Devlin et al. (Google AI)',
    },
    keyTakeaways: [
      'Comprensión contextual del texto a la izquierda y derecha simultáneamente.',
      'Estandarización del paradigma Pre-train + Fine-tune.',
      'Integración inmediata en el motor de búsqueda global de Google.',
    ],
    imageUrl: 'https://serinteligenciaartificial.com/wp-content/uploads/2024/02/algoritmo-de-Google-Bert-1-1024x576.jpg',
    impactScore: 93,
    technicalDeepDive: 'BERT es un encoder Transformer preentrenado con dos tareas: Masked Language Modeling (MLM), donde el 15% de tokens se enmascaran y el modelo los predice, y Next Sentence Prediction (NSP). La bidireccionalidad es clave: BERT ve el contexto completo (izquierda y derecha) simultáneamente, a diferencia de GPT (solo izquierda). BERT-base tiene 12 capas Transformer, 768 dimensiones y 110M parámetros. El fine-tuning añade una capa de clasificación al encoder preentrenado y lo entrena en un dataset específico, típicamente en minutos con una GPU.',
    industryImpact: 'BERT fue integrado en Google Search en 2019, afectando al 10% de todas las búsquedas en inglés —el mayor cambio en el algoritmo en 5 años. Eliminó la necesidad de grandes datasets etiquetados para NLP: el preentrenamiento en texto no etiquetado transfería conocimiento lingüístico poderoso. Surgió el concepto de "Foundation Model". HuggingFace se convirtió en el repositorio central de modelos de IA.',
    beforeAfter: {
      before: 'Cada tarea NLP requería un modelo entrenado desde cero con miles de ejemplos etiquetados. Los modelos no entendían el contexto completo. Los mejores resultados requerían equipos de investigación con GPUs de alta gama.',
      after: 'Con BERT, un equipo puede fine-tunear un modelo de comprensión lectora en horas con cientos de ejemplos. BERT entiende que "banco" en contextos distintos refiere a cosas distintas. Los benchmarks de NLP se rompieron sistemáticamente en los meses siguientes.',
    },
    relatedTech: ['BERT', 'RoBERTa', 'DistilBERT', 'ALBERT', 'XLNet', 'Transfer Learning', 'MLM', 'HuggingFace', 'Fine-tuning', 'Foundation Models'],
    metrics: [
      { label: 'Mejora en GLUE benchmark', value: '+7.7 puntos' },
      { label: 'Impacto en Google Search', value: '10% de búsquedas' },
      { label: 'Descargas en HuggingFace (2023)', value: '+1B/mes' },
      { label: 'Parámetros BERT-large', value: '340 millones' },
    ],
    realWorldCases: [
      'Google implementó BERT mejorando búsquedas complejas en lenguaje natural como "¿puedo recoger a alguien en el aeropuerto de Brasil con visa de turista?"',
      'Microsoft integró BERT en Azure Cognitive Services para que empresas añadieran NLP sin expertos en ML.',
      'Stack Overflow usó BERT para mejorar su búsqueda entendiendo la intención semántica de las preguntas.',
      'LinkedIn usó variantes de BERT para matching de candidatos con ofertas, mejorando la precisión en un 25%.',
    ],
    legacy: 'BERT es el ancestro directo de GPT-3, GPT-4, LLaMA, Claude y Gemini. El paradigma preentrenamiento + fine-tuning es la base de toda la IA moderna. HuggingFace tiene hoy +350,000 modelos. El concepto de Foundation Model que BERT pionereó llevó a la revolución de IA generativa de 2022-2024.',
  },
  {
    id: 'wasm-w3c-github-actions-2019',
    year: 2019,
    era: '2017-2020',
    categoryTag: 'Estándares & CI/CD',
    categoryGroup: 'engineering-standards',
    title: 'WebAssembly W3C Standard & GitHub Actions',
    subtitle: 'Estandarización del 4to lenguaje de la web y automatización nativa de repositorios',
    description: 'Wasm alcanza Recomendación Oficial del W3C; GitHub Actions automatiza el ciclo de vida del código.',
    extendedDescription: 'WebAssembly fue ratificado oficialmente como el cuarto lenguaje estándar de la web por el W3C. GitHub Actions integró la automatización de builds, pruebas y despliegues directamente en los repositorios, masificando la entrega continua.',
    quote: {
      text: 'WebAssembly is the fourth official language of the web standard.',
      author: 'W3C Official Announcement (2019)',
    },
    keyTakeaways: [
      'Wasm obtiene soporte nativo y oficial como cuarto lenguaje web.',
      'GitHub Actions elimina la necesidad de servidores de CI externos.',
      'Automatización y reproducibilidad del flujo de desarrollo desde git push.',
    ],
    codeSnippet: {
      language: 'yaml',
      title: '.github/workflows/deploy.yml',
      code: `name: Production CI/CD
on:
  push:
    branches: [ main ]
jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
      - run: npm run build`,
    },
    imageUrl: 'https://media.geeksforgeeks.org/wp-content/uploads/20260119194207961636/github_actions_architecture.webp',
    impactScore: 95,
    technicalDeepDive: 'La recomendación W3C de WebAssembly definió su especificación core: el formato de módulo binario (.wasm), el modelo de memoria lineal, el sistema de tipos (i32, i64, f32, f64) y el modelo de ejecución en sandbox seguro. GitHub Actions es CI/CD orientado a eventos con "workflow as code": los flujos se definen en YAML dentro del repositorio, se disparan por eventos (push, pull request, cron, release) y se ejecutan en runners efímeros. La arquitectura de marketplace permite que la comunidad publique actions reutilizables que cualquier repo puede orquestar. El contexto de ejecución tiene acceso seguro a secretos inyectados como variables de entorno.',
    industryImpact: 'La estandarización W3C garantizó adopción a largo plazo de Wasm por todos los browsers y su expansión fuera del browser (WASI). GitHub Actions democratizó el CI/CD: equipos sin experiencia en Jenkins podían tener pipelines completos en minutos. Con +100M de desarrolladores, GitHub convirtió Actions en el estándar de automatización para proyectos open source. Eliminó la fricción de configurar servidores de CI externos.',
    beforeAfter: {
      before: 'Wasm era experimental sin garantías de permanencia. Configurar CI/CD requería servidores Jenkins o CircleCI por separado, con configuraciones complejas separadas del código. Equipos pequeños frecuentemente saltaban el CI/CD por complejidad.',
      after: 'Wasm es estándar oficial con soporte garantizado. GitHub Actions hace el CI/CD tan simple como agregar un YAML al repositorio. El marketplace tiene +20,000 actions reutilizables.',
    },
    relatedTech: ['WebAssembly', 'WASI', 'W3C', 'GitHub Actions', 'GitHub Marketplace', 'Jenkins', 'CircleCI', 'GitLab CI', 'Workflow as Code', 'Runners'],
    metrics: [
      { label: 'Actions en GitHub Marketplace', value: '+20,000' },
      { label: 'Repositorios usando Actions (2022)', value: '+4 millones' },
      { label: 'Navegadores con soporte Wasm', value: '100% modernos' },
      { label: 'Tiempo setup CI vs. Jenkins', value: 'Minutos vs. Días' },
    ],
    realWorldCases: [
      'Microsoft migró miles de repositorios internos a GitHub Actions, unificando su pipeline en una sola plataforma.',
      'La NASA usa GitHub Actions para testing y despliegue de software de misiones espaciales.',
      'Cloudflare Workers usa WebAssembly como runtime universal en su red edge de +200 ciudades.',
      'VS Code usa GitHub Actions para +1,000 releases al año en Windows, macOS y Linux simultáneamente.',
    ],
    legacy: 'Wasm evolucionó con SIMD, Threads y GC, acercándose al rendimiento nativo. WASI lo usa como runtime universal en servidores. GitHub Actions es hoy la herramienta de CI/CD más popular según Stack Overflow. El modelo "workflow as code" es estándar en GitLab CI, Bitbucket Pipelines y Azure Pipelines.',
  },
  {
    id: 'pandemic-gpt3-alphafold-2020',
    year: 2020,
    era: '2017-2020',
    categoryTag: 'Transformación & Gran IA',
    categoryGroup: 'ai-ml',
    title: 'Transformación Digital, GPT-3 & AlphaFold 2',
    subtitle: 'El software como sostén social, modelos masivos few-shot y la biología computacional',
    description: 'La pandemia acelera 2 años de transformación en 2 meses; OpenAI presenta GPT-3 y AlphaFold 2 resuelve el plegamiento de proteínas.',
    extendedDescription: 'El año 2020 puso a prueba toda la infraestructura digital construida en la década. Con la pandemia, el software pasó de ser una ventaja a condición indispensable. OpenAI presentó GPT-3 con 175B parámetros, y DeepMind presentó AlphaFold 2, resolviendo el problema de 50 años del plegamiento de proteínas.',
    quote: {
      text: 'Hemos visto dos años de transformación digital en apenas dos meses.',
      author: 'Satya Nadella, CEO de Microsoft (2020)',
    },
    keyTakeaways: [
      'El software se consagra como infraestructura crítica de la economía global.',
      'GPT-3 demuestra la capacidad Few-Shot Learning en modelos masivos.',
      'AlphaFold 2 abre una nueva era en descubrimiento de fármacos y biociencia.',
    ],
    codeSnippet: {
      language: 'python',
      title: 'gpt3-few-shot-prompt.py',
      code: `import openai

# Few-shot: el modelo generaliza sin reentrenamiento
response = openai.Completion.create(
  engine="text-davinci-003",
  prompt="""Traduce al inglés:
  ES: El software devoró el mundo.
  EN: Software ate the world.
  ES: La nube cambió todo.
  EN:""",
  max_tokens=20
)
print(response.choices[0].text)`,
    },
    imageUrl: 'https://i.ytimg.com/vi/B9PL__gVxLI/maxresdefault.jpg',
    impactScore: 100,
    technicalDeepDive: 'GPT-3 es un decoder Transformer con 175B parámetros, entrenado en 570GB de texto. Su capacidad central es el Few-Shot Learning: dado 3-5 ejemplos en el prompt, el modelo generaliza a tareas nuevas sin reentrenamiento —emergencia que no aparecía en modelos más pequeños. GPT-3 usa autoregresión: predice el siguiente token dado todos los anteriores. AlphaFold 2 combinó el Transformer con invariancias geométricas 3D: su módulo Evoformer procesa alineaciones múltiples de secuencias (MSA) para inferir co-evolución entre aminoácidos. Logró un TM-score de 92.4 en CASP14 —prácticamente indistinguible de estructuras experimentales.',
    industryImpact: 'GPT-3 fue el primer modelo que demostró que escalar parámetros y datos produce capacidades emergentes no programadas: traducción, código, matemáticas, humor. Dio origen a la industria de "prompt engineering" y cientos de startups sobre su API. AlphaFold 2 predijo 200 millones de proteínas —el proteoma completo— publicándolas gratuitamente. La pandemia demostró que la infraestructura digital es la columna vertebral de la sociedad: Zoom pasó de 10M a 300M usuarios en 3 meses.',
    beforeAfter: {
      before: 'Los mejores LLMs (GPT-2, BERT) requerían fine-tuning con cientos de ejemplos. Determinar la estructura 3D de una proteína costaba millones y años de trabajo experimental. La digitalización empresarial era un proceso de años.',
      after: 'GPT-3 traduce, resume, programa y responde con unas pocas instrucciones en el prompt sin re-entrenamiento. AlphaFold 2 predice estructuras de proteínas en horas con precisión atómica. La pandemia comprimió 5-10 años de adopción digital en semanas.',
    },
    relatedTech: ['GPT-3', 'Few-Shot Learning', 'Prompt Engineering', 'OpenAI API', 'AlphaFold 2', 'Evoformer', 'Protein Structure', 'Zoom', 'Remote Work', 'Scaling Laws'],
    metrics: [
      { label: 'Parámetros GPT-3', value: '175 mil millones' },
      { label: 'Precisión AlphaFold 2 (CASP14)', value: 'TM-score 92.4/100' },
      { label: 'Proteínas predichas (AlphaFold DB)', value: '+200 millones' },
      { label: 'Crecimiento Zoom (Mar-Abr 2020)', value: '10M → 300M usuarios' },
    ],
    realWorldCases: [
      'Moderna usó biología computacional para diseñar la vacuna ARNm contra COVID-19 en apenas 2 días.',
      'OpenAI lanzó Codex (GPT-3 fine-tuneado) que se convirtió en el motor de GitHub Copilot, instalado por +1M de desarrolladores en su primer año.',
      'Insilico Medicine usó RL y modelos generativos para descubrir un candidato a fármaco contra fibrosis pulmonar en 18 meses —vs. 4-6 años normalmente.',
      'El Laboratorio Nacional de Lawrence Berkeley usó AlphaFold 2 para identificar candidatos a enzimas para degradar plásticos.',
    ],
    legacy: 'GPT-3 fue la semilla de ChatGPT (2022), que alcanzó 100M usuarios en 2 meses —el crecimiento más rápido de cualquier app en la historia. GPT-4, Claude, Gemini y LLaMA son descendientes directos. AlphaFold 2 ganó el Nobel de Química 2024. Su base de datos con 200M estructuras es el mayor avance en biología desde el Proyecto Genoma Humano.',
  },
];
