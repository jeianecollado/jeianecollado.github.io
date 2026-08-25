/**
 * Single source of truth for every piece of copy on the site.
 * Editing this file is all that is needed to keep the portfolio current.
 */

export interface Profile {
  name: string
  shortName: string
  tagline: string
  roles: string[]
  intro: string
  bio: string[]
  portrait: string
  hero: string
}

export interface Fact {
  label: string
  value: string
  icon: string
}

export interface Skill {
  name: string
  level: number
  blurb: string
}

export interface TimelineEntry {
  stage: string
  school: string
  period: string
  highlights: string[]
  current?: boolean
}

export interface Certificate {
  title: string
  issuer: string
  image: string
  accent: string
  skills: string[]
}

export type ProjectTag = 'Onboarding' | 'Services' | 'Profile' | 'Booking'

export interface Shot {
  src: string
  title: string
  caption: string
  tag: ProjectTag
}

export interface Project {
  name: string
  role: string
  summary: string
  stack: string[]
  shots: Shot[]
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
  shortName: 'Jeiane',
  tagline: 'Pure grind, discipline & hard work.',
  roles: [
    'Information Systems Student',
    'Financial Enthusiast',
    'Front-End Developer',
    'Lifelong Learner',
  ],
  intro:
    'I design and build clean, human-centred interfaces — and I study the systems and the numbers that make them worth building.',
  bio: [
    'I am a Bachelor of Science in Information Systems student at Caraga State University, based in Butuan City, Philippines. My work sits where business systems, finance and interface design overlap.',
    'I have carried honors from elementary through senior high, and I bring the same consistency to everything I build: readable code, considered layouts, and interfaces that respect the person on the other side of the screen.',
    'Right now I am deepening my front-end craft — HTML, CSS and JavaScript first, then the tooling around them — while keeping an eye on how good software actually earns its keep.',
  ],
  portrait: './img/jei.jpg',
  hero: './img/profile.jpg',
}

export const quickFacts: Fact[] = [
  { label: 'Birthday', value: '15 December 2003', icon: 'cake' },
  { label: 'Age', value: '21', icon: 'spark' },
  { label: 'Degree', value: 'BS Information Systems', icon: 'cap' },
  { label: 'City', value: 'Butuan City, 8600', icon: 'pin' },
  { label: 'Address', value: 'P-3C Ampayon', icon: 'home' },
  { label: 'Email', value: 'jeianezach@gmail.com', icon: 'mail' },
]

export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 11, suffix: '', label: 'Interface screens shipped' },
  { value: 3, suffix: '', label: 'Certifications earned' },
  { value: 12, suffix: '+', label: 'Years of academic honors' },
  { value: 6, suffix: '', label: 'Core tools in daily use' },
]

export const skills: Skill[] = [
  { name: 'HTML', level: 100, blurb: 'Semantic, accessible structure by default.' },
  { name: 'CSS', level: 90, blurb: 'Layout, motion and responsive systems.' },
  { name: 'WordPress / CMS', level: 90, blurb: 'Themes, content models, client hand-off.' },
  { name: 'PHP', level: 80, blurb: 'Server-side logic and form handling.' },
  { name: 'JavaScript', level: 75, blurb: 'Interaction, state and the DOM.' },
  { name: 'Photoshop', level: 55, blurb: 'Asset prep, retouching and mockups.' },
]

export const interests: { title: string; body: string; icon: string; color: string }[] = [
  {
    title: 'Interface Design',
    body: 'How layout, type and motion quietly guide attention.',
    icon: 'eye',
    color: '#ffbb2c',
  },
  {
    title: 'Continuous Learning',
    body: 'A course, a doc, or a small build — every single week.',
    icon: 'infinity',
    color: '#5578ff',
  },
  {
    title: 'Information Systems',
    body: 'How data, process and people actually fit together.',
    icon: 'cap',
    color: '#e80368',
  },
  {
    title: 'Finance & Markets',
    body: 'Reading the numbers behind the products we build.',
    icon: 'chart',
    color: '#47c2ff',
  },
]

export const education: TimelineEntry[] = [
  {
    stage: 'College',
    school: 'Caraga State University',
    period: '2022 — Present',
    highlights: ['Bachelor of Science in Information Systems'],
    current: true,
  },
  {
    stage: 'Senior High School',
    school: 'Agusan National High School',
    period: '2020 — 2022',
    highlights: ['Graduated With High Honors'],
  },
  {
    stage: 'Junior High School',
    school: 'Agusan National High School',
    period: '2016 — 2020',
    highlights: ['Consistent Honor Student'],
  },
  {
    stage: 'Elementary',
    school: 'Ampayon Central Elementary School',
    period: '2010 — 2016',
    highlights: ['Consistent With High Honors', 'First Honorable Mention'],
  },
]

export const certificates: Certificate[] = [
  {
    title: 'HTML Certificate',
    issuer: 'SoloLearn',
    image: './img/html.jpg',
    accent: '#ff7a45',
    skills: ['Semantic markup', 'Forms', 'Accessibility basics'],
  },
  {
    title: 'CSS Certificate',
    issuer: 'SoloLearn',
    image: './img/css.jpg',
    accent: '#47a3ff',
    skills: ['Flexbox & Grid', 'Responsive design', 'Transitions'],
  },
  {
    title: 'JavaScript Certificate',
    issuer: 'SoloLearn',
    image: './img/js.jpg',
    accent: '#f5d144',
    skills: ['DOM scripting', 'Functions & scope', 'Events'],
  },
]

export const projectTags: ProjectTag[] = ['Onboarding', 'Services', 'Profile', 'Booking']

export const project: Project = {
  name: 'Pet Care',
  role: 'UI design & front-end build',
  summary:
    'A mobile booking app for a local pet-care service: grooming, dog walking and vacation treatment. I designed the full flow — account onboarding, service browsing, pet profiles and appointment scheduling — and built the screens out.',
  stack: ['Mobile UI', 'Prototyping', 'Forms & validation', 'Design system'],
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
  ],
}

export const contactChannels: ContactChannel[] = [
  {
    label: 'Email',
    value: 'jeianezach@gmail.com',
    href: 'mailto:jeianezach@gmail.com',
    icon: 'mail',
  },
  { label: 'Phone', value: '+63 951 880 6696', href: 'tel:+639518806696', icon: 'phone' },
  { label: 'Location', value: 'P-3C Ampayon, Butuan City', icon: 'pin' },
  { label: 'Availability', value: 'Open to internships & freelance', icon: 'spark' },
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

export const navItems: { id: string; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]
