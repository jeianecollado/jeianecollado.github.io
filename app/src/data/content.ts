/**
 * Single source of truth for every piece of copy on the site.
 * Editing this file is all that is needed to keep the portfolio current.
 */

export interface Profile {
  name: string
  firstName: string
  lastName: string
  badge: string
  headline: [string, string]
  intro: string
  roles: string[]
  portrait: string
  hero: string
  email: string
  phone: string
  location: string
}

export interface Capability {
  title: string
  body: string
  icon: string
  /** Which mini visual renders in the card footer. */
  widget: 'regions' | 'meter' | 'bars' | 'stack'
  widgetLabel?: string
  widgetValue?: string
}

export interface Certificate {
  title: string
  issuer: string
  image: string
  skills: string[]
}

export interface Record {
  id: string
  stage: string
  school: string
  period: string
  note: string
  tags: [string, string]
}

export type ProjectTag = 'Onboarding' | 'Services' | 'Profile' | 'Booking'

export interface Shot {
  src: string
  title: string
  caption: string
  tag: ProjectTag
}

export interface Step {
  index: string
  title: string
  body: string
  pill?: string
}

export interface ContactChannel {
  label: string
  value: string
  href?: string
  icon: string
}

export interface SocialLink {
  label: string
  href: string
  icon: string
}

export const profile: Profile = {
  name: 'Jeiane Collado',
  firstName: 'Jeiane',
  lastName: 'Collado',
  badge: 'Open to internships & freelance',
  headline: ['Building software', 'with intent.'],
  intro:
    'Information Systems student at Caraga State University. I design and build clean, human-centred interfaces — and I study the systems and the numbers that make them worth building.',
  roles: [
    'Information Systems Student',
    'Financial Enthusiast',
    'Front-End Developer',
    'Lifelong Learner',
  ],
  portrait: './img/jei.jpg',
  hero: './img/profile.jpg',
  email: 'jeianezach@gmail.com',
  phone: '+63 951 880 6696',
  location: 'P-3C Ampayon, Butuan City, 8600',
}

export const navItems: { id: string; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

/** The file tree and source shown in the hero's editor mock. */
export const editor = {
  path: 'jeiane-collado/profile.ts',
  tree: [
    { kind: 'folder', name: 'src', depth: 0 },
    { kind: 'folder', name: 'data', depth: 1 },
    { kind: 'file', name: 'profile.ts', depth: 2, active: true },
    { kind: 'file', name: 'skills.ts', depth: 2 },
    { kind: 'folder', name: 'lib', depth: 1 },
    { kind: 'file', name: 'education.ts', depth: 2 },
  ] as { kind: 'folder' | 'file'; name: string; depth: number; active?: boolean }[],
  code: [
    "// Caraga State University — BS Information Systems",
    "import { Discipline } from '@jeiane/values';",
    "import { Curiosity } from '@jeiane/values';",
    '',
    'export default function build() {',
    "  const focus = ['interfaces', 'systems', 'finance'];",
    '',
    '  return Discipline.apply({',
    "    honors: 'consistent',",
    "    shipping: 'considered, not rushed',",
    '    learning: Curiosity.daily(),',
    '  });',
    '}',
  ],
}

export const capabilities: Capability[] = [
  {
    title: 'Interface Design',
    body: 'Layout, type and motion arranged so the next step is always the obvious one.',
    icon: 'eye',
    widget: 'regions',
    widgetLabel: 'Considered',
  },
  {
    title: 'Front-End Build',
    body: 'Semantic HTML, responsive CSS and JavaScript that stays readable six months later.',
    icon: 'code',
    widget: 'meter',
    widgetLabel: 'CORE STACK',
    widgetValue: 'HTML · CSS · JS',
  },
  {
    title: 'Information Systems',
    body: 'How data, process and people actually fit together inside a working business.',
    icon: 'layers',
    widget: 'bars',
  },
]

export const certificates: Certificate[] = [
  {
    title: 'HTML Certificate',
    issuer: 'SoloLearn',
    image: './img/html.jpg',
    skills: ['Semantic markup', 'Forms', 'Accessibility basics'],
  },
  {
    title: 'CSS Certificate',
    issuer: 'SoloLearn',
    image: './img/css.jpg',
    skills: ['Flexbox & Grid', 'Responsive design', 'Transitions'],
  },
  {
    title: 'JavaScript Certificate',
    issuer: 'SoloLearn',
    image: './img/js.jpg',
    skills: ['DOM scripting', 'Functions & scope', 'Events'],
  },
]

export const honorStat = {
  label: 'ACADEMIC RECORD',
  value: 12,
  suffix: '+',
  unit: 'years',
  caption: 'Consistent honors, elementary through senior high',
}

/** Lines for the terminal mock in the skills section. */
export const terminal = {
  title: 'zsh — jeiane@caraga',
  lines: [
    { kind: 'prompt', text: 'whoami' },
    { kind: 'out', text: 'jeiane collado — information systems student' },
    { kind: 'prompt', text: 'cat skills.txt --with-levels' },
  ] as { kind: 'prompt' | 'out' | 'ok' | 'warn'; text: string }[],
  done: '3 certificates verified · 11 screens shipped',
}

export const skills: { name: string; level: number; blurb: string }[] = [
  { name: 'HTML', level: 100, blurb: 'Semantic, accessible structure by default.' },
  { name: 'CSS', level: 90, blurb: 'Layout, motion and responsive systems.' },
  { name: 'WordPress / CMS', level: 90, blurb: 'Themes, content models, client hand-off.' },
  { name: 'PHP', level: 80, blurb: 'Server-side logic and form handling.' },
  { name: 'JavaScript', level: 75, blurb: 'Interaction, state and the DOM.' },
  { name: 'Photoshop', level: 55, blurb: 'Asset prep, retouching and mockups.' },
]

export const records: Record[] = [
  {
    id: 'EDU_2022',
    stage: 'College',
    school: 'Caraga State University',
    period: '2022 — Present',
    note: 'Bachelor of Science in Information Systems. Currently enrolled, building the technical and business half of the degree in parallel.',
    tags: ['CURRENT', 'BS IS'],
  },
  {
    id: 'EDU_2020',
    stage: 'Senior High School',
    school: 'Agusan National High School',
    period: '2020 — 2022',
    note: 'Graduated With High Honors. Two years that set the working habits everything since has been built on.',
    tags: ['HIGH HONORS', 'SHS'],
  },
  {
    id: 'EDU_2016',
    stage: 'Junior High School',
    school: 'Agusan National High School',
    period: '2016 — 2020',
    note: 'Consistent Honor Student across all four year levels, with no gap years.',
    tags: ['HONOR ROLL', 'JHS'],
  },
  {
    id: 'EDU_2010',
    stage: 'Elementary',
    school: 'Ampayon Central Elementary School',
    period: '2010 — 2016',
    note: 'Consistent With High Honors and First Honorable Mention. Where the record starts.',
    tags: ['HIGH HONORS', 'FIRST HON.'],
  },
]

export const project = {
  name: 'Pet Care',
  eyebrow: 'CASE_STUDY_01',
  role: 'UI design & front-end build',
  summary:
    'A mobile booking app for a local pet-care service — grooming, dog walking and vacation treatment. I designed the full flow and built the screens out: account onboarding, service browsing, pet profiles and appointment scheduling.',
  stack: ['Mobile UI', 'Prototyping', 'Forms & validation', 'Design system'],
  steps: [
    {
      index: '01',
      title: 'Onboarding',
      body: 'Three screens, two fields each. Log in, create an account, recover one — with a single forgiving path back in.',
      pill: '3 screens',
    },
    {
      index: '02',
      title: 'Services & profiles',
      body: 'Grooming, vacation treatment and dog walking as scannable cards, then a pet profile that leads with personality.',
      pill: '5 screens',
    },
    {
      index: '03',
      title: 'Booking',
      body: 'Progressive disclosure keeps the form short, and native pickers replace fragile custom inputs.',
      pill: '3 screens',
    },
  ] as Step[],
  shots: [
    {
      src: './img/P1.png',
      title: 'Log in',
      caption: 'A calm entry point with generous tap targets.',
      tag: 'Onboarding',
    },
    {
      src: './img/P2.png',
      title: 'Create account',
      caption: 'Two fields, one decision — nothing else.',
      tag: 'Onboarding',
    },
    {
      src: './img/P3.png',
      title: 'Recover account',
      caption: 'A single, forgiving path back in.',
      tag: 'Onboarding',
    },
    {
      src: './img/P4.png',
      title: 'Our services',
      caption: 'Where pets feel loved, even when you are away.',
      tag: 'Services',
    },
    {
      src: './img/P5.png',
      title: 'Service cards',
      caption: 'Colour marks the highlighted offer.',
      tag: 'Services',
    },
    {
      src: './img/P6.png',
      title: 'Browsing services',
      caption: 'Grooming, vacation treatment and dog walking.',
      tag: 'Services',
    },
    {
      src: './img/P7.png',
      title: 'Pet profile',
      caption: 'Age, breed and location at a glance.',
      tag: 'Profile',
    },
    {
      src: './img/P8.png',
      title: 'About the pet',
      caption: 'Personality first, owner details second.',
      tag: 'Profile',
    },
    {
      src: './img/P10.png',
      title: 'Schedule an appointment',
      caption: 'Progressive disclosure keeps the form short.',
      tag: 'Booking',
    },
    {
      src: './img/P11.png',
      title: 'Time picker',
      caption: 'Native pickers instead of fragile custom input.',
      tag: 'Booking',
    },
    {
      src: './img/P12.png',
      title: 'Appointment type',
      caption: 'One clear choice before confirming.',
      tag: 'Booking',
    },
  ] as Shot[],
}

export const projectTags: ProjectTag[] = ['Onboarding', 'Services', 'Profile', 'Booking']

/** Marks for the "works with" row. Rendered as wordmarks, not logo files. */
export const tech: string[] = [
  'HTML',
  'CSS',
  'JavaScript',
  'PHP',
  'WordPress',
  'Photoshop',
  'React',
  'Git',
]

export const quickFacts: { label: string; value: string }[] = [
  { label: 'Birthday', value: '15 December 2003' },
  { label: 'Age', value: '21' },
  { label: 'Degree', value: 'BS Information Systems' },
  { label: 'Based in', value: 'Butuan City, 8600' },
]

export const contactChannels: ContactChannel[] = [
  {
    label: 'Email',
    value: 'jeianezach@gmail.com',
    href: 'mailto:jeianezach@gmail.com',
    icon: 'mail',
  },
  { label: 'Phone', value: '+63 951 880 6696', href: 'tel:+639518806696', icon: 'phone' },
  { label: 'Location', value: 'P-3C Ampayon, Butuan City', icon: 'pin' },
]

export const socials: SocialLink[] = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/jeiane.collado.2024',
    icon: 'facebook',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/jeianezachcollado/?hl=en',
    icon: 'instagram',
  },
]
