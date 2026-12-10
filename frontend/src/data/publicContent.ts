import type { ProjectCategory } from '../types/project'

export interface EducationEntry {
  institution: string
  degree: string
  field: string
  period: string
  note: string
}

export interface ExperienceEntry {
  company: string
  role: string
  period: string
  type: string
  summary: string
  highlights: string[]
}

export interface SkillGroupEntry {
  name: string
  description: string
  skills: string[]
}

export interface ProjectSectionEntry {
  overline: string
  title: string
  body: string
}

export interface ProjectDetail {
  slug: string
  role: string
  timeline: string
  summary: string
  sections: ProjectSectionEntry[]
  highlights: string[]
  links: { label: string; href: string }[]
}

export interface LabNote {
  slug: string
  index: string
  title: string
  topic: string
  category: string
  date: string
  readTime: string
  excerpt: string
  body: string[]
}

export const profile = {
  name: 'Saurabh Patil',
  firstName: 'Saurabh',
  role: 'AI / Software Engineer',
  location: 'Maharashtra, India',
  availability: 'Open to opportunities',
  email: 'hello@example.com',
  github: 'https://github.com/CODE-SAURABH',
  linkedin: '',
  summary:
    'Computer science graduate building at the intersection of backend engineering and applied AI. I care about the whole loop: the data, the model, the interface, and whether the result earns a place in someone’s day.',
}

export const aboutParagraphs = [
  'I graduated in Computer Science and Engineering in 2024 and have been building my software foundation while exploring how AI can solve real problems. My starting point is usually a simple question: what does the person on the other side actually need?',
  'Most of my work sits between backend engineering and applied AI. I like systems that can be inspected, explained, and improved without pretending the model is the whole product. Retrieval quality, interface decisions, and failure paths matter as much as the model choice.',
  'I am less interested in making every project look like a breakthrough, and more interested in explaining the problem honestly, shipping something useful, and improving the craft in the next iteration.',
]

export const education: EducationEntry[] = [
  {
    institution: 'ADCET, Ashta',
    degree: 'B.Tech',
    field: 'Computer Science & Engineering',
    period: '2020 — 2024',
    note: 'Coursework across data structures, databases, operating systems, and machine learning.',
  },
  {
    institution: 'Cambridge Junior College',
    degree: 'HSC',
    field: 'Science',
    period: '2018 — 2020',
    note: 'Science stream with a focus on mathematics and computer science fundamentals.',
  },
  {
    institution: 'New English School',
    degree: 'SSC',
    field: 'Secondary education',
    period: '2016 — 2018',
    note: 'Where the first experiments with computers and the web began.',
  },
]

export const experience: ExperienceEntry[] = [
  {
    company: 'KPIT Technologies',
    role: 'Software Engineer',
    period: 'Jan 2025 — Present',
    type: 'Full-time',
    summary:
      'Working on software engineering projects in a professional delivery team. Project details are confidential.',
    highlights: [
      'Contributing to production software and established team delivery practices.',
      'Strengthening fundamentals in debugging, code review, and maintainable implementation.',
    ],
  },
  {
    company: 'Independent AI Engineering',
    role: 'Builder / Researcher',
    period: '2024 — 2025',
    type: 'Self-directed',
    summary:
      'Built portfolio projects across retrieval-augmented generation, computer vision, and developer tooling.',
    highlights: [
      'Designed and shipped Vidnyan-Bot, a RAG assistant for educational content.',
      'Explored reusable AI agent skills, offline-first product concepts, and small developer utilities.',
    ],
  },
]

export const skillGroups: SkillGroupEntry[] = [
  {
    name: 'Languages & Backend',
    description: 'The foundation: clear APIs, relational data, and maintainable services.',
    skills: ['Python', 'FastAPI', 'SQL', 'PostgreSQL', 'REST APIs'],
  },
  {
    name: 'AI / ML / LLM',
    description: 'Applied AI with an emphasis on retrieval quality and honest evaluation.',
    skills: ['LangChain', 'RAG', 'Embeddings', 'Prompt Engineering', 'ChromaDB'],
  },
  {
    name: 'Frontend & Delivery',
    description: 'Interfaces that make the system legible and the work easier to use.',
    skills: ['React', 'TypeScript', 'HTML/CSS', 'Vite', 'Git'],
  },
  {
    name: 'Working Style',
    description: 'How the work gets done when the demo is over.',
    skills: ['Systems thinking', 'Documentation', 'Iterative delivery', 'Learning in public'],
  },
]

export const projectDetails: Record<string, ProjectDetail> = {
  'vidnyan-bot': {
    slug: 'vidnyan-bot',
    role: 'Design + engineering',
    timeline: '2025',
    summary:
      'An educational science question-answering assistant built around retrieval-augmented generation and NCERT learning material.',
    sections: [
      {
        overline: '01 / Problem framing',
        title: 'Answers should match the syllabus.',
        body: 'Students benefit from answers tuned to their syllabus, but generic search engines return broad results. The goal was to build a retrieval-augmented assistant that retrieves relevant chunks from a curated knowledge base before asking a language model to respond.',
      },
      {
        overline: '02 / Approach',
        title: 'Retrieve first, generate second.',
        body: 'Documents are ingested, chunked, embedded, and stored in a vector database. At query time, the question is embedded, the nearest chunks are retrieved, and the model generates a grounded answer from that context.',
      },
      {
        overline: '03 / System shape',
        title: 'Keep each layer swappable.',
        body: 'A FastAPI backend sits in front of a LangChain orchestration layer and ChromaDB vector storage. The boundaries are intentionally simple so the embedding model, retriever, or generation layer can change without rewriting the product.',
      },
      {
        overline: '04 / What I learned',
        title: 'Chunking is a product decision.',
        body: 'The quality of the answer is constrained by the quality of retrieval. Chunk size, source structure, and the interface that communicates confidence matter more than swapping one model for another.',
      },
    ],
    highlights: [
      'RAG pipeline over educational source material',
      'FastAPI service with a clear orchestration boundary',
      'Retrieval-first evaluation before generation',
    ],
    links: [
      { label: 'View repository', href: 'https://github.com/CODE-SAURABH' },
    ],
  },
  'sugarcane-disease': {
    slug: 'sugarcane-disease',
    role: 'Model + evaluation',
    timeline: '2024',
    summary:
      'A computer vision project exploring crop-leaf imagery and disease classification for an agriculture use case.',
    sections: [
      {
        overline: '01 / Problem framing',
        title: 'Diagnosis is slow when it depends on a visit.',
        body: 'Manual disease detection in sugarcane farms is slow and error-prone. An image classification model can provide a quick preliminary signal from a phone camera, helping a grower decide when to seek a closer inspection.',
      },
      {
        overline: '02 / Approach',
        title: 'Start with the data, not the architecture.',
        body: 'The project focused on preparing leaf images, understanding class imbalance, and testing a convolutional baseline before adding complexity. The evaluation was designed around the kinds of mistakes that would matter in the field.',
      },
      {
        overline: '03 / System shape',
        title: 'A small model with a clear input contract.',
        body: 'The classifier is intentionally scoped: one image in, a ranked set of likely conditions out. That makes the model easier to evaluate and gives the interface a realistic job to do.',
      },
      {
        overline: '04 / What I learned',
        title: 'A prediction needs context.',
        body: 'A label without confidence, caveats, or a next step is not very useful. The project reinforced that model accuracy is only one part of a trustworthy workflow.',
      },
    ],
    highlights: [
      'Image preprocessing and class-aware evaluation',
      'CNN baseline for leaf disease classification',
      'Interface thinking around confidence and next steps',
    ],
    links: [
      { label: 'View repository', href: 'https://github.com/CODE-SAURABH' },
    ],
  },
  openskills: {
    slug: 'openskills',
    role: 'Research + tooling',
    timeline: '2025',
    summary:
      'A developer-focused repository exploring reusable AI agent skills and tooling resources.',
    sections: [
      {
        overline: '01 / Problem framing',
        title: 'Agent demos rarely survive contact with real work.',
        body: 'Many agent examples are built for a single scripted path. The interesting question is how to package capabilities so they can be reused, inspected, and composed without hiding the underlying behavior.',
      },
      {
        overline: '02 / Approach',
        title: 'Treat skills as small, documented contracts.',
        body: 'The repository explores skill definitions, tool boundaries, and documentation patterns for agent workflows. The goal is not a framework for everything, but a clearer way to reason about what an agent can actually do.',
      },
      {
        overline: '03 / What I learned',
        title: 'Legibility is the feature.',
        body: 'A useful agent skill explains its inputs, outputs, and failure modes. The more a capability reads like a well-documented function, the easier it is to trust and debug.',
      },
    ],
    highlights: [
      'Reusable agent skill patterns',
      'Tool boundaries and documentation',
      'Open-source developer tooling',
    ],
    links: [
      { label: 'View repository', href: 'https://github.com/CODE-SAURABH' },
    ],
  },
  'dayend-journal': {
    slug: 'dayend-journal',
    role: 'Product concept + interface',
    timeline: '2025',
    summary:
      'A personal productivity concept combining guided reflection, habit tracking, and weekly insights.',
    sections: [
      {
        overline: '01 / Problem framing',
        title: 'Reflection needs less friction than motivation.',
        body: 'Journaling apps often ask for too much at the end of a long day. The concept starts with a short nightly check-in and turns those small entries into a weekly view of consistency and mood.',
      },
      {
        overline: '02 / Approach',
        title: 'Design the smallest useful loop.',
        body: 'The interface centers on a quick prompt, a few honest inputs, and a visual record that accumulates over time. Offline-first behavior keeps the ritual available even when the network is not.',
      },
      {
        overline: '03 / What I learned',
        title: 'The product is the habit, not the dashboard.',
        body: 'A good weekly insight is only useful if the nightly action is easy enough to repeat. The design work was mostly about reducing the distance between intention and a finished entry.',
      },
    ],
    highlights: [
      'Guided nightly reflection flow',
      'Offline-first PWA concept',
      'Weekly consistency and mood view',
    ],
    links: [],
  },
  'image-to-pdf': {
    slug: 'image-to-pdf',
    role: 'Utility build',
    timeline: '2024',
    summary:
      'A utility project focused on a simple workflow for combining images into a shareable document.',
    sections: [
      {
        overline: '01 / Problem framing',
        title: 'A small task with unnecessary ceremony.',
        body: 'Turning a handful of images into a single PDF should not require a desktop application or an account. The project explored the shortest useful path from a folder of images to a document someone can share.',
      },
      {
        overline: '02 / Approach',
        title: 'Make the workflow visible.',
        body: 'The interface shows the selected images, their order, and the output state. The implementation focuses on predictable file handling and clear feedback rather than a large feature set.',
      },
      {
        overline: '03 / What I learned',
        title: 'Utility is a design constraint.',
        body: 'Small tools are a good place to practice clarity. Every extra option has to earn its place, and the interface should make the next action obvious.',
      },
    ],
    highlights: [
      'Simple image-to-PDF workflow',
      'Predictable file handling',
      'Focused utility interface',
    ],
    links: [],
  },
}

export const labNotes: LabNote[] = [
  {
    slug: 'what-makes-rag-useful',
    index: '001',
    title: 'What actually makes RAG useful?',
    topic: 'AI systems',
    category: 'Retrieval',
    date: 'Sep 18, 2026',
    readTime: '6 min read',
    excerpt:
      'Chunking strategy matters more than model choice. Retrieval quality determines answer quality, and the interface has to communicate confidence honestly.',
    body: [
      'The most useful question in a retrieval-augmented system is not “which model should I use?” It is “what should the model be allowed to see?” A stronger model reading the wrong context will still produce a confident, unhelpful answer.',
      'Chunking is where that question becomes concrete. A chunk that is too small loses the surrounding argument; a chunk that is too large buries the relevant sentence. The right boundary depends on the source material, not on a default in a framework.',
      'Retrieval quality is also an interface problem. A grounded answer should make it possible to see what it was grounded in. Citations are not decoration; they are a way for the user to decide whether the system understood the question.',
      'The practical lesson: evaluate retrieval separately from generation. If the right passage is never retrieved, no amount of prompt engineering will rescue the response. Start with the data, then the retriever, then the model.',
    ],
  },
  {
    slug: 'interfaces-for-uncertain-answers',
    index: '002',
    title: 'Designing interfaces for uncertain answers',
    topic: 'Product',
    category: 'Interface',
    date: 'Aug 30, 2026',
    readTime: '4 min read',
    excerpt:
      'A confident answer is not the same as a trustworthy one. The interface has to leave room for the system to be unsure.',
    body: [
      'AI interfaces often inherit a pattern from search: a single answer in a clean box. That pattern works when the result is a fact. It is less honest when the result is a synthesis of incomplete evidence.',
      'The interface can do a few simple things. It can show the source material. It can distinguish between “I found this” and “I inferred this.” It can make the next action obvious when the answer is not enough.',
      'Uncertainty is not a failure state to hide. It is information the user needs in order to decide how much weight to give the response. Good interfaces make that information visible without making the product feel broken.',
      'The hard part is restraint. Every warning, badge, and disclaimer competes for attention. The goal is not to decorate uncertainty, but to put it where the decision is being made.',
    ],
  },
  {
    slug: 'boring-infrastructure',
    index: '003',
    title: 'A small case for boring infrastructure',
    topic: 'Backend',
    category: 'Systems',
    date: 'Aug 12, 2026',
    readTime: '5 min read',
    excerpt:
      'The parts that make a system reliable are rarely the parts that demo well. That is usually a good reason to pay attention to them.',
    body: [
      'A demo can survive on a single happy path. A product cannot. The unglamorous parts — validation, migrations, error states, backups — are what make the interesting parts usable over time.',
      'I have started treating infrastructure decisions as product decisions. A slow migration is a product risk. A missing error state is a broken interface. A database constraint is a form of documentation.',
      'Boring infrastructure also makes debugging easier. When the system has clear boundaries and predictable behavior, the surprising part is easier to find. Complexity is not removed; it is moved somewhere it can be inspected.',
      'The goal is not to avoid interesting technology. It is to spend complexity where it earns something the user can feel, and keep the rest as quiet as possible.',
    ],
  },
  {
    slug: 'reading-failure-paths',
    index: '004',
    title: 'Reading the failure paths first',
    topic: 'Engineering',
    category: 'Craft',
    date: 'Jul 24, 2026',
    readTime: '3 min read',
    excerpt:
      'When I open a new codebase, I try to understand what happens when things go wrong before I study the happy path.',
    body: [
      'The happy path tells you what the system is supposed to do. The failure paths tell you what the team actually expects. They reveal the assumptions, the boundaries, and the places where the abstraction leaks.',
      'I look for the error envelope, the retry behavior, the empty states, and the places where a missing value becomes a silent default. Those details explain more about the architecture than a diagram usually does.',
      'This is also a useful way to review my own work. If the failure path is hard to explain, the design is probably not finished yet. The interface should have an honest answer for the moment when the data is not there.',
      'Reading failure paths first has made me a calmer debugger. Most bugs are not mysterious; they are a reasonable decision made in a context that no longer exists.',
    ],
  },
]

export const categoryLabels: Record<ProjectCategory, string> = {
  ai: 'AI systems',
  vision: 'Computer vision',
  tools: 'Developer tools',
  product: 'Product concepts',
}
