// All the words on the site live here, so updating the portfolio
// means editing this one file, not hunting through components.

export const profile = {
  name: 'Muritala Mudi',
  shortName: 'Mudi',
  role: 'AI engineer and full stack developer',
  location: 'Ilorin, Nigeria',
  email: 'ibnmuhyideen95@gmail.com',
  phone: '+234 814 094 3947',
  whatsapp: 'https://wa.me/message/Y56B4NJHAFD6H1',
  github: 'https://github.com/mudimurtala',
  linkedin: 'https://www.linkedin.com/in/mudimurtala/',
  cv: '/Muritala_Mudi_CV.pdf',
}

export const heroStats = [
  { value: '2x', label: 'Fewer errors from my speech model', note: 'Word error rate 26.5% down to 13.6%', icon: 'mic' },
  { value: '150+', label: 'Traders have tried ShopPilot', note: 'Mostly in Ilorin markets', icon: 'store' },
  { value: '$4k', label: 'iDICE Founders Lab grant', note: 'ShopPilot, one of 50 startups selected', icon: 'award' },
  { value: '$1k', label: 'MLH x Solana grant', note: 'Awarded for VeriRx', icon: 'trophy' },
] as const

export type TimelineItem = {
  period: string
  title: string
  place: string
  text: string
  tag: 'science' | 'people' | 'code' | 'founder'
}

export const timeline: TimelineItem[] = [
  {
    period: '2015 to 2021',
    title: 'B.Tech, Microbiology',
    place: 'LAUTECH, Ogbomoso',
    text: 'Six years of labs, microbes and classification. It taught me to observe carefully before drawing conclusions, a habit I still use when debugging.',
    tag: 'science',
  },
  {
    period: '2021 to 2024',
    title: 'Science teacher',
    place: 'MKM Schools, Kano',
    text: 'I taught biology and other sciences to learners at very different levels. Making hard ideas simple became my favourite skill.',
    tag: 'people',
  },
  {
    period: '2021 to 2023',
    title: 'Field data officer',
    place: 'AFENET Nigeria',
    text: 'During immunisation campaigns I collected health data in communities and turned it into reports managers used for decisions. I saw how much good, clean records matter.',
    tag: 'people',
  },
  {
    period: '2022 to 2024',
    title: 'From virtual assistant to software engineer',
    place: 'ALX Africa',
    text: 'A colleague pointed me to the ALX Virtual Assistant programme. That door led to the Software Engineering programme, which I finished with a 4.0 GPA.',
    tag: 'code',
  },
  {
    period: '2023 to 2025',
    title: 'Developer and tutor',
    place: 'Lumilab Hub, Katsina',
    text: 'I taught React, JavaScript, Node.js and UI design to more than 30 students and helped maintain the hub website. Teaching code made me a better developer.',
    tag: 'code',
  },
  {
    period: '2025 to now',
    title: 'Chief Technology Officer',
    place: 'InnoHealth Technologies',
    text: 'Leading the technology for a maternal and child health startup in Northern Nigeria: patient consultation requests, doctor onboarding, plus the website, domain and team email.',
    tag: 'code',
  },
  {
    period: '2026 to now',
    title: 'Founder and lead engineer, ShopPilot',
    place: 'iDICE Startup Bridge Founders Lab, Cohort 2 · $4,000 grant',
    text: 'I turned an old job, keeping records in a spare parts shop, into an AI assistant that keeps records for traders on WhatsApp. Then I trained our own speech model so it understands Yoruba, Hausa and Pidgin voice notes.',
    tag: 'founder',
  },
]

export const shoppilot = {
  url: 'https://shoppilotng.com/',
  whatsapp: 'https://wa.me/2348132611826',
  demo: 'https://drive.google.com/file/d/1tE8cTrm6WzmLIF0544ImK6n5PUEwkiqt/view',
  story:
    'Before I wrote code, I was the record keeper in an automobile spare parts shop. Every part sold went into a notebook, every evening I added up the totals for my boss. Most traders around me kept it all in their heads. ShopPilot is the assistant I wish that shop had.',
  steps: [
    {
      title: 'Talk to it',
      text: 'A trader types or sends a voice note on WhatsApp, in English, Pidgin, Yoruba or Hausa. "I sold 2 bags of rice for 30k."',
    },
    {
      title: 'AI does the sorting',
      text: 'Large language models on Amazon Bedrock pull out the item, quantity and amount, even from everyday sentences.',
    },
    {
      title: 'Nothing saves until they confirm',
      text: 'A Confirm card shows what was understood. One tap and it is saved. Mistakes can be fixed by just saying so.',
    },
  ],
  numbers: [
    { value: '150+', label: 'traders have tried it' },
    { value: '96', label: 'active users today' },
    { value: '4', label: 'languages understood' },
    { value: '$4k', label: 'iDICE Base Grant awarded' },
  ],
  features: [
    'Sales, expenses and customer debts from plain chat',
    'Voice notes in Yoruba, Hausa, Pidgin and English',
    'Natural corrections like "change number 4 to 500"',
    'Daily, weekly and monthly summaries',
    'Downloadable PDF reports',
    'Part payments and "Musa paid 2000"',
  ],
  stack: [
    'Node.js',
    'WhatsApp Cloud API',
    'Amazon Bedrock',
    'Qwen3 235B',
    'Voxtral speech to text',
    'Firestore',
    'Docker',
    'AWS ECS',
    'GitHub Actions',
  ],
  speechModel: {
    record: 'https://shoppilotng.com/record',
    story:
      'Ready-made speech to text struggled with how traders really talk. So I built the data myself: a mobile recording page that works on a weak network, a consent flow that follows the Nigeria Data Protection Act, and 578 trader sentences in Yoruba, Hausa and Pidgin, checked with native speakers. Then I fine-tuned Meta\'s Omnilingual ASR model on it in PyTorch, on a free Kaggle GPU.',
    results: [
      { value: '26.5% → 13.6%', label: 'word error rate on real WhatsApp voice notes' },
      { value: '1,800+', label: 'consented recordings collected' },
      { value: '80+', label: 'speakers of Yoruba, Hausa and Pidgin' },
      { value: '~2 s', label: 'to transcribe a voice note' },
    ],
    perLanguage: [
      { lang: 'Hausa', wer: '4.5%' },
      { lang: 'Pidgin', wer: '7.0%' },
      { lang: 'Yoruba', wer: '24.2%' },
    ],
    stack: ['PyTorch', 'Meta Omnilingual ASR', 'Kaggle T4 GPU', 'AWS S3', 'AWS Lambda', 'IndexedDB offline queue'],
  },
}

export type Project = {
  name: string
  kind: string
  summary: string
  highlight?: string
  stack: string[]
  live?: string
  code?: string
  accent: 'red' | 'green' | 'ink'
}

export const featuredProjects: Project[] = [
  {
    name: 'VeriRx',
    kind: 'Blockchain · Health',
    summary:
      'Fake drugs kill people in Nigeria. VeriRx lets manufacturers record each drug batch on Solana, and anyone can check if a batch is genuine using only its batch ID.',
    highlight: 'Won the $1,000 MLH x Solana microgrant, Nov 2026',
    stack: ['Solana', 'Memo program', 'Wallet Adapter', 'TanStack Start', 'Firestore'],
    live: 'https://verirx.netlify.app/',
    code: 'https://github.com/mudimurtala/verirx',
    accent: 'green',
  },
  {
    name: 'SpareIQ',
    kind: 'AI · Marketplace',
    summary:
      'An AI spare parts finder for the Nigerian auto market. A mechanic can describe a part in Pidgin and still find it, while shop owners manage stock from their own dashboard.',
    highlight: 'AI Finder that understands Nigerian Pidgin',
    stack: ['React', 'TypeScript', 'Firebase', 'Cloudinary', 'OpenRouter'],
    live: 'https://spareiq.netlify.app/',
    code: 'https://github.com/mudimurtala/spareiq',
    accent: 'red',
  },
]

export const moreProjects: Project[] = [
  {
    name: 'InnoHealth Technologies',
    kind: 'Health tech · CTO',
    summary:
      'As CTO, I lead the technology for a maternal and child health startup in Northern Nigeria: consultation requests, doctor onboarding and the web presence.',
    stack: ['React', 'TypeScript', 'Netlify', 'Zoho'],
    live: 'https://innohealthafrica.org/',
    accent: 'ink',
  },
  {
    name: 'Voicee',
    kind: 'Web app',
    summary: 'Record a voice note in your browser, upload it, and share it with anyone using a link.',
    stack: ['React', 'Cloudinary', 'Firestore'],
    live: 'https://voiceesound.netlify.app/',
    accent: 'ink',
  },
  {
    name: 'Writerpreneur Academy',
    kind: 'Client work',
    summary:
      'A landing page that turns social traffic into a WhatsApp community, with an admin dashboard so the client edits the group link himself.',
    stack: ['React', 'TanStack Start', 'Firebase'],
    live: 'https://writerpreneur-academy.netlify.app/',
    code: 'https://github.com/mudimurtala/writerpreneur-academy',
    accent: 'ink',
  },
  {
    name: 'Afeez Amusa Onireke',
    kind: 'Client work',
    summary:
      'A multi page personal brand site for a writer, consultant and educator, with books, courses, media, a blog and working forms.',
    stack: ['React', 'Tailwind', 'Netlify Forms'],
    live: 'https://afeezamusaonireke.netlify.app/',
    accent: 'ink',
  },
  {
    name: 'Care Aid And Peace Foundation',
    kind: 'NGO · Pro bono',
    summary:
      'Built and maintained the website for an NGO in Katsina State, turning programme priorities into site updates for funders and the community.',
    stack: ['React', 'TypeScript', 'Framer Motion'],
    accent: 'ink',
  },
]

export const skills = [
  {
    group: 'AI and ML',
    items: [
      'PyTorch fine-tuning',
      'Speech recognition (ASR)',
      'Meta Omnilingual ASR',
      'Whisper',
      'Voxtral',
      'WER evaluation',
      'Speech dataset design',
      'Amazon Bedrock',
      'OpenRouter',
      'Ollama',
      'Prompt design',
    ],
  },
  {
    group: 'Frontend',
    items: ['React', 'TypeScript', 'Next.js', 'TanStack Start', 'Vite', 'Tailwind CSS', 'Mobile first UI'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs', 'Webhooks', 'Firebase', 'PostgreSQL', 'Python', 'Go'],
  },
  {
    group: 'Cloud and DevOps',
    items: ['AWS ECS and ECR', 'AWS S3 and Lambda', 'Docker', 'GitHub Actions', 'Netlify', 'Render', 'Cloudinary'],
  },
  {
    group: 'Web3',
    items: ['Solana', '@solana/kit', 'Wallet Adapter', 'SPL tokens'],
  },
]

export const recognition = [
  { title: 'iDICE Founders Lab Base Grant', detail: '$4,000 for ShopPilot, one of 50 startups selected nationwide', year: '2026' },
  { title: 'MLH x Solana Microgrant', detail: '$1,000 for VeriRx', year: '2026' },
  { title: 'AWS Activate', detail: '$10,000 in credits for ShopPilot', year: '2026' },
  { title: 'iDICE Startup Bridge Founders Lab', detail: 'Cohort 2, with ShopPilot', year: '2026' },
  { title: 'Mastercard Foundation programmes', detail: 'Associate Program and Baobab mentorship', year: '2026' },
  { title: 'Learn2Earn NG', detail: 'AI Native Full Stack Fellowship', year: '2026' },
  { title: '100 Days of Solana', detail: 'Major League Hacking', year: '2026' },
  { title: 'ALX Software Engineering', detail: 'Graduated with a 4.0 GPA', year: '2024' },
  { title: 'Toastmasters', detail: 'Public speaking, Commercial Hub club', year: 'Ongoing' },
]

export const greetings = [
  { word: 'Ẹ n lẹ', lang: 'Yoruba' },
  { word: 'Sannu', lang: 'Hausa' },
  { word: 'How far', lang: 'Pidgin' },
  { word: 'Ndewo', lang: 'Igbo' },
  { word: 'Hello', lang: 'English' },
]
