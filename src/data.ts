export const profile = {
  email: 'daniel.sadig@gmail.com',
  github: 'https://github.com/SadigDaniel',
  linkedin: 'https://www.linkedin.com/in/daniel-sadig-33b93a197/',
  scholar: 'https://scholar.google.ca/citations?user=sG0nkgEAAAAJ&hl=en',
  lab: 'https://www.ecb.torontomu.ca/~samavi/research.html',
  resume: './Daniel-Sadig-Resume.pdf',
}

export const education = [
  {
    degree: 'MASc Software Engineering',
    end: '2026',
    notes: ['Governor General’s Gold Medal – Nominee', 'TMU Graduate Fellowship Award'],
  },
  {
    degree: 'BEng Software Engineering',
    end: '2023',
    notes: ['Graduated with Distinction'],
  },
]

const verifier = 'https://github.com/SadigDaniel/SOCP-Verifier'

export const filters = ['All', 'Published', 'Submissions', 'Posters'] as const
export type Filter = (typeof filters)[number]

export interface Publication {
  id: string
  title: string
  category: Exclude<Filter, 'All'>
  venue: string
  byline: string
  description: string
  artwork: 'network' | 'cone' | 'surface' | 'smoothing' | 'hybrid'
  links: { label: string; href: string }[]
  bibtex?: string
}

export const publications: Publication[] = [
  {
    id: 'cear',
    title: 'CEAR: Certified Ensemble Adversarial Robustness in DNNs',
    category: 'Published',
    venue: 'Canadian AI 2026',
    byline: 'Daniel Sadig, Mohammadreza Maleki, Hamed Karimi, Reza Samavi',
    description: 'We train an ensemble with different noise levels and distillation temperatures, then use randomized smoothing to certify its predictions.',
    artwork: 'network',
    links: [
      { label: 'Paper', href: 'https://proceedings.mlr.press/v318/sadig26a.html' },
      { label: 'Code', href: 'https://github.com/tailabTMU/CEAR' },
      { label: 'Project page', href: './papers/cear/' },
    ],
    bibtex: `@inproceedings{sadig2026cear,
  title = {{CEAR}: Certified Ensemble Adversarial Robustness in {DNNs}},
  author = {Sadig, Daniel and Maleki, Mohammadreza and Karimi, Hamed and Samavi, Reza},
  booktitle = {Proceedings of the 39th Canadian Conference on Artificial Intelligence},
  series = {Proceedings of Machine Learning Research},
  volume = {318},
  pages = {624--635},
  year = {2026},
  publisher = {PMLR},
  url = {https://proceedings.mlr.press/v318/sadig26a.html}
}`,
  },
  {
    id: 'socp',
    title: 'Certified Robustness via Sparse Second-Order Cone Relaxations',
    category: 'Submissions',
    venue: 'AISTATS 2027 submission',
    byline: 'Mohammadreza Maleki, Daniel Sadig, Rushendra Sidibomma, Mahyar Fazlyab, Arman Adibi, Reza Samavi',
    description: 'We select pairs of neurons whose interactions help tighten robustness bounds, saving the cost of modeling every possible pair.',
    artwork: 'cone',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2610.16016' },
      { label: 'Code', href: verifier },
    ],
    bibtex: `@misc{maleki2026sparse,
  title = {Certified Robustness via Sparse Second-Order Cone Relaxations},
  author = {Maleki, Mohammadreza and Sadig, Daniel and Sidibomma, Rushendra and Fazlyab, Mahyar and Adibi, Arman and Samavi, Reza},
  year = {2026},
  eprint = {2610.16016},
  archivePrefix = {arXiv},
  primaryClass = {cs.LG},
  url = {https://arxiv.org/abs/2610.16016}
}`,
  },
  {
    id: 'ensemble',
    title: 'Certified Robustness Guarantee for Ensemble Networks',
    category: 'Published',
    venue: 'Canadian AI 2024',
    byline: 'Daniel Sadig, Reza Samavi',
    description: 'We extend randomized smoothing to ensembles and compare how much input noise an ensemble and a single classifier can tolerate.',
    artwork: 'smoothing',
    links: [
      { label: 'Paper', href: 'https://caiac.pubpub.org/pub/8e7wqdkx/release/1' },
      { label: 'PDF', href: 'https://assets.pubpub.org/z200o9ps/Sadig-01716796814769.pdf' },
    ],
    bibtex: `@inproceedings{sadig2024ensemble,
  title = {Certified Robustness Guarantee for Ensemble Networks},
  author = {Sadig, Daniel and Samavi, Reza},
  booktitle = {Proceedings of the 37th Canadian Conference on Artificial Intelligence},
  year = {2024},
  doi = {10.21428/594757db.10367de3}
}`,
  },
  {
    id: 'vector',
    title: 'Robustness Guarantee for Hybrid Empirical and Certified Methods',
    category: 'Posters',
    venue: 'Vector Institute Workshop 2024',
    byline: 'Presented by Daniel Sadig',
    description: 'In this poster, I explored how to combine empirical testing of adversarial defenses with mathematical guarantees about model predictions.',
    artwork: 'hybrid',
    links: [{ label: 'Workshop post', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7220118574781095939/' }],
  },
]

export interface Talk {
  id: string
  title: string
  venue: string
  details: string
  text: string
  link?: { label: string; href: string }
  // Optional photo, e.g. './images/talk-cear.jpg'. Add the file to public/images first.
  image?: { src: string; alt: string }
}

export const talks: Talk[] = [
  {
    id: 'cear-talk',
    title: 'CEAR: Certified Ensemble Adversarial Robustness in DNNs',
    venue: 'Canadian Conference on Artificial Intelligence (AI/CRV 2026), Simon Fraser University',
    details: 'Paper presentation · May 2026 · Burnaby, British Columbia, Canada',
    text: 'I helped present CEAR, a defense that combines the votes of several neural networks trained with different noise levels. For images it can certify, the method guarantees that small changes to the image will not change the predicted class.',
    link: { label: 'Paper', href: 'https://proceedings.mlr.press/v318/sadig26a.html' },
  },
  {
    id: 'vector-talk',
    title: 'Robustness Guarantee for Hybrid Empirical and Certified Methods',
    venue: 'Vector Institute Workshop',
    details: 'Poster presentation · 2024',
    text: 'I presented a poster on combining empirical testing of adversarial defenses with mathematical guarantees about model predictions, and what each approach can and cannot tell us about a model’s robustness.',
    link: { label: 'Workshop post', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7220118574781095939/' },
  },
]

// Certified accuracy (%) on CIFAR-10 with sigma_v = 1.0, from Table 1 of the CEAR paper,
// at L2 radii 0.0, 0.5, 1.0, 1.5 and 2.0. Higher is better.
export const certifiedRadii = ['0.0', '0.5', '1.0', '1.5', '2.0']
export const certifiedRates = [
  { method: 'RandSmooth', values: [42, 23, 11, 6, 1] },
  { method: 'SWEEN', values: [43, 26, 16, 9, 4] },
  { method: 'CEAR⁻ (GM)', values: [47, 27, 16, 11, 5] },
  { method: 'CEAR⁻ (RW)', values: [47, 26, 15, 8, 4] },
  { method: 'CEAR (GM)', values: [46, 29, 18, 12, 8] },
  { method: 'CEAR (RW)', values: [47, 30, 20, 15, 8] },
]

// Headline certified accuracy of CEAR (RW) against the two baselines (Tables 1 and 2).
export const headlineStats = [
  { value: '20%', setting: 'CIFAR-10, σ = 1.0, R = 1.0', compare: 'RandSmooth 11%, SWEEN 16%' },
  { value: '58%', setting: 'MNIST, σ = 0.5, R = 1.5', compare: 'RandSmooth 39%, SWEEN 50%' },
  { value: '26%', setting: 'TinyImageNet, σ = 0.125, R = 0.3', compare: 'RandSmooth 13%, SWEEN 18%' },
]

// Attacker success rate (%) from Table 3 of the CEAR paper, in the order
// RandSmooth, SWEEN, CEAR⁻ (GM), CEAR (RW). Lower is better.
export const attackRates = [
  { setting: 'MNIST, ℓ2 ε = 1.00', values: [12.20, 11.18, 9.07, 10.60] },
  { setting: 'MNIST, ℓ∞ ε = 0.20', values: [99.82, 56.28, 50.13, 44.60] },
  { setting: 'CIFAR-10, ℓ2 ε = 0.35', values: [33.18, 45.29, 19.9, 16.79] },
  { setting: 'CIFAR-10, ℓ∞ ε = 0.03', values: [96.56, 60.10, 48.31, 46.00] },
]

export const projects = [
  {
    id: 'acas-xu',
    title: 'ACAS Xu: Agentic Aircraft Collision Avoidance',
    tools: 'Python, PyTorch, imitation learning',
    summary: 'I trained a collision avoidance agent to imitate ACAS Xu networks in simulated aircraft encounters.',
    details: 'Each turn advisory changes the aircraft’s next observation. I measured advisory accuracy and aircraft separation as range and bearing measurements varied, then used our verifier to check which decisions stayed stable.',
  },
  {
    id: 'core-crown',
    title: 'CoRe-CROWN: Certified Robust Training',
    tools: 'Python, PyTorch, α,β-CROWN',
    summary: 'I designed the Dual-CROWN objective and co-developed a regularizer based on second-order cone programming (SOCP).',
    details: 'I ran controlled experiments on MNIST and CIFAR-10 to isolate the effect of the regularizer. I compared accuracy on clean inputs, accuracy under adversarial attacks and the fraction of predictions we could certify.',
  },
  {
    id: 'verifier',
    title: 'SOCP Neural Network Verifier',
    tools: 'Python, PyTorch, CVXPY',
    summary: 'I co-developed a verifier that checks whether small changes to an image can cause a classifier to change its prediction.',
    details: 'I benchmarked certification rates and runtime against α,β-CROWN. I’m now studying how to speed up the solver on GPUs while preserving the quality of the certificates.',
    code: verifier,
  },
  {
    id: 'agents',
    title: 'Co-Evolution in AI Agent Ecosystems',
    tools: 'LLM agents, multi-agent reinforcement learning',
    summary: 'I’m co-authoring a survey on how AI agents learn from one another and how shared experience can lead to correlated failures.',
    details: 'We examine how agents choose peers, route tasks and share experience. One question is how to measure the risk of several agents making the same mistake over a sequence of decisions.',
  },
  {
    id: 'distilbert',
    title: 'DistilBERT Question Answering',
    tools: 'Python, PyTorch, Hugging Face Transformers',
    summary: 'I paired DistilBERT with a bidirectional GRU to find the passage that answers a given question.',
    details: 'I prepared question and passage pairs from SQuAD, mapped the labeled answers to token positions and evaluated the spans selected by the model.',
    code: 'https://github.com/SadigDaniel/ML_AI-Code--Python-/tree/main/QuestionAndAnswer',
  },
]

export const employers = [
  {
    name: 'Toronto Metropolitan University',
    logo: 'tmu.svg',
    location: 'Toronto, Ontario',
    roles: [
      {
        title: 'Machine Learning Research Assistant',
        period: 'Sep 2023 – Present',
        text: 'At the Trustworthy AI Lab, I developed CEAR, an ensemble defense published at Canadian AI 2026. I designed the Dual-CROWN objective and co-developed a sparse SOCP regularizer and a neural network verifier. I use PyTorch to compare how well these methods resist adversarial inputs and how long certification takes.',
        tools: 'Python, PyTorch, CVXPY',
      },
      {
        title: 'Graduate Course Instructor',
        period: 'Sep 2024 – Apr 2025',
        text: 'I co-designed and taught Secure Machine Learning. Students trained teacher and student networks, tested models against adversarial examples and learned how to interpret robustness certificates. I built demonstrations covering differential privacy, randomized smoothing and language models.',
        tools: 'Python, PyTorch, Hugging Face Transformers',
      },
    ],
  },
  {
    name: 'Rogers Communications',
    logo: 'rogers.svg',
    location: 'Brampton, Ontario',
    roles: [
      {
        title: 'Full-Stack Developer Intern',
        period: 'Jan 2022 – Aug 2022',
        text: 'On the OSS and Diagnostics team, I built web and mobile tools that helped technicians diagnose customer issues. I developed Spring Boot APIs and automated recurring tasks, saving technicians more than two hours a day. I also mentored new developers and won the 2022 Rogers Hackathon with my team.',
        tools: 'React, React Native, TypeScript, Java, Spring Boot',
      },
    ],
  },
  {
    name: 'Royal Bank of Canada',
    logo: 'rbc.png',
    location: 'Toronto, Ontario',
    roles: [
      {
        title: 'Robotic Process Automation Developer Intern',
        period: 'May 2021 – Dec 2021',
        text: 'I automated web testing with Python and Selenium, cutting manual testing from eight hours to one hour a week. I also automated spreadsheet and email tasks, wrote Ansible deployment scripts and integrated Jenkins, Jira and UrbanCode Deploy into the release process.',
        tools: 'Python, Selenium, Ansible, Jenkins',
      },
      {
        title: 'Technical Systems Analyst',
        text: 'I wrote Bash scripts that reclaimed disk space on a Linux server. Through RBC’s Summer Code Camp, I also taught students the fundamentals of Python programming.',
        tools: 'Linux, Bash, Python',
      },
    ],
  },
]
