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
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
    impactScore: 92,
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
    extendedDescription: 'El libro Continuous Delivery sentó las bases fundacionales de lo que hoy conocemos como la cultura y prácticas de DevOps, sistematizando la integración y entrega continua. En paralelo, Ian Sommerville lanzó la 9na edición de su clásico "Software Engineering", introduciendo oficialmente el desarrollo ágil en sistemas sociotécnicos complejos y eliminando enfoques obsoletos.',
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
    imageUrl: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1000&auto=format&fit=crop',
    impactScore: 90,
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
    extendedDescription: 'En 2011, Marc Andreessen capturó la tesis central de la década en el Wall Street Journal: el software estaba devorando el mundo. Empresas tradicionales de transporte, retail, logística y finanzas comenzaron a ser impulsadas y reemplazadas por plataformas de software. Ese mismo año se promulgó la norma ISO/IEC 25010:2011, estableciendo el modelo estándar para evaluar la calidad del software.',
    quote: {
      text: 'Software is eating the world. Six decades into the computer revolution, all of the technology required to transform industries is finally working.',
      author: 'Marc Andreessen (2011)',
    },
    keyTakeaways: [
      'Transformación digital obligatoria para industrias tradicionales.',
      'Adopción de la norma ISO/IEC 25010 para evaluar calidad de software.',
      'Surgimiento de startups globales basadas 100% en plataformas digitales.',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop',
    impactScore: 96,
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
    extendedDescription: 'AlexNet destrozó los récords de clasificación visual en ImageNet combinando Redes Neuronales Convolucionales (CNN) profundas y aceleración por GPU. Demostró que el software del futuro no se programaría regla por regla, sino que se entrenaría con datos. Simultáneamente, en la web, AngularJS y Knockout lideraron la revolución del Client-Side Rendering (CSR), desplazando la carga estructural del servidor al navegador.',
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
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop',
    impactScore: 95,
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
    extendedDescription: 'Docker revolucionó el desarrollo de software al empaquetar aplicaciones junto con todas sus dependencias, librerías y configuraciones en una unidad liviana y ejecutable. Este aislamiento garantizó un comportamiento idéntico desde la máquina del desarrollador hasta el servidor de producción, resolviendo definitivamente la fricción entre desarrollo y operaciones.',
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
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1000&auto=format&fit=crop',
    impactScore: 98,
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
    extendedDescription: 'El año 2014 representó un salto cuántico infraestructural y teórico. Kubernetes introdujo la orquestación declarativa de contenedores a escala masiva. AWS Lambda llevó la abstracción al extremo permitiendo ejecutar funciones sin gestionar servidores. En estándares, la IEEE actualizó el SWEBOK V3.0, mientras que en la ciencia de la computación Ian Goodfellow introdujo las Generative Adversarial Networks (GANs), dando el primer paso decisivo hacia la IA generativa.',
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
    imageUrl: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?q=80&w=1000&auto=format&fit=crop',
    impactScore: 97,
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
    extendedDescription: 'ECMAScript 2015 (ES6) modernizó JavaScript agregando clases, módulos nativos, promesas y sintaxis de flecha. En el diseño de interfaces, React y Vue.js resolvieron el cuello de botella del DOM real mediante la invención del Virtual DOM. En inteligencia artificial, Google publicó TensorFlow como software libre, sacando el machine learning de los laboratorios para dárselo a millones de desarrolladores.',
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
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000&auto=format&fit=crop',
    impactScore: 99,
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
    extendedDescription: 'El juego del Go era considerado la frontera máxima de los juegos de estrategia debido a su espacio de búsquedas prácticamente infinito. AlphaGo combinó Redes Neuronales Profundas de evaluación de posiciones con búsquedas en árbol Monte Carlo (MCTS). Su movimiento 37 en la segunda partida demostró intuición y creatividad artificial no prevista por los expertos.',
    quote: {
      text: 'It is not a human move. I thought AlphaGo was based on probability calculation, but it made a move of pure creativity.',
      author: 'Lee Sedol, 9-dan Go Champion',
    },
    keyTakeaways: [
      'Superación de la barrera de intuición combinando Value & Policy Networks.',
      'Demostración pública del potencial práctico del Deep Reinforcement Learning.',
      'Inspiración global para una nueva oleada de investigación aplicada en IA.',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
    impactScore: 94,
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
    extendedDescription: 'En 2017, la web logró ejecutar C, C++ y Rust a velocidad casi nativa gracias al soporte multiplataforma de WebAssembly. En ingeniería de sistemas, Martin Kleppmann publicó "Designing Data-Intensive Applications", la guía de referencia sobre consistencia y almacenamiento. Mientras tanto, el paper "Attention Is All You Need" introdujo el Transformer, eliminando la recurrencia y permitiendo el paralelismo masivo que sustenta la IA moderna.',
    quote: {
      text: 'Attention Is All You Need: Recurrent models are replaced entirely by self-attention mechanisms.',
      author: 'Ashish Vaswani et al. (Google Research)',
    },
    keyTakeaways: [
      'WebAssembly permite cómputo pesado (video, 3D, simulación) en la web.',
      'Sistematización de arquitecturas de datos de alta tolerancia a fallos.',
      'La arquitectura Transformer sienta las bases para los modelos de lenguaje LLM.',
    ],
    codeSnippet: {
      language: 'rust',
      title: 'wasm-module.rs',
      code: `use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub function calculate_matrix_attention(data: &[f32]) -> f32 {
    data.iter().map(|x| x * x).sum()
}`,
    },
    imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop',
    impactScore: 99,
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
    extendedDescription: 'BERT (Bidirectional Encoder Representations from Transformers) consolidó la era del transfer learning en NLP. En lugar de entrenar modelos de procesamiento de lenguaje desde cero, los desarrolladores pudieron tomar representaciones bidireccionales preentrenadas con miles de millones de palabras y ajustarlas (fine-tuning) para tareas de búsqueda, clasificación y análisis en horas.',
    quote: {
      text: 'BERT demonstrated that pre-training language models on unlabeled text yields monumental gains across NLP benchmark tasks.',
      author: 'Jacob Devlin et al. (Google AI)',
    },
    keyTakeaways: [
      'Comprensión contextual del texto considerando palabras a la izquierda y derecha.',
      'Estandarización del paradigma Pre-train + Fine-tune.',
      'Integración inmediata en el motor de búsqueda global de Google.',
    ],
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1000&auto=format&fit=crop',
    impactScore: 93,
  },
  {
    id: 'wasm-w3c-github-actions-2019',
    year: 2019,
    era: '2017-2020',
    categoryTag: 'Estándares & CI/CD',
    categoryGroup: 'engineering-standards',
    title: 'WebAssembly W3C Standard & GitHub Actions',
    subtitle: 'Estandarización del 4to lenguaje de la web y automatización nativa de repositorios',
    description: 'Wasm alcanza el grado de Recomendación Oficial del W3C; GitHub Actions automatiza el ciclo de vida del código.',
    extendedDescription: 'En 2019, WebAssembly fue ratificado oficialmente como el cuarto lenguaje estándar de la web por el W3C (junto con HTML, CSS y JavaScript). En la práctica diaria de ingeniería, el lanzamiento general de GitHub Actions integró la automatización de builds, pruebas y despliegues directamente en los repositorios donde vive el código, masificando la entrega continua.',
    quote: {
      text: 'WebAssembly is the fourth official language of the web standard.',
      author: 'W3C Official Announcement (2019)',
    },
    keyTakeaways: [
      'Wasm obtiene soporte nativo y oficial como cuarto lenguaje web.',
      'GitHub Actions elimina la necesidad de servidores de CI externos independientes.',
      'Automatización reproducibilidad de flujos de desarrollo desde git push.',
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
      - run: npm ci
      - run: npm test`,
    },
    imageUrl: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=1000&auto=format&fit=crop',
    impactScore: 95,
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
    extendedDescription: 'El año 2020 puso a prueba toda la infraestructura digital construida en la década. Con la pandemia mundial, el software pasó de ser una ventaja a la condición indispensable de la continuidad social. En medio de esta crisis, OpenAI presentó GPT-3 con 175 mil millones de parámetros, y DeepMind presentó AlphaFold 2, resolviendo el problema de 50 años del plegamiento de proteínas con precisión experimental.',
    quote: {
      text: 'Hemos visto dos años de transformación digital en apenas dos meses.',
      author: 'Satya Nadella, CEO de Microsoft (2020)',
    },
    keyTakeaways: [
      'El software se consagra como infraestructura crítica y columna de la economía.',
      'GPT-3 demuestra la capacidad Few-Shot Learning en modelos masivos.',
      'AlphaFold 2 abre una nueva era en el descubrimiento de fármacos y biociencia.',
    ],
    codeSnippet: {
      language: 'python',
      title: 'gpt3-few-shot-prompt.py',
      code: `import openai

response = openai.Completion.create(
  engine="text-davinci-003",
  prompt="Summarize the software decade 2010-2020 in one sentence:",
  max_tokens=50
)`,
    },
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=1000&auto=format&fit=crop',
    impactScore: 100,
  },
];
