/**
 * Single source of truth for the copy on the site.
 * Portfolio pieces (collections, captions, case studies) live in portfolio.ts;
 * the media file list itself is generated into media.ts.
 */

export interface Profile {
  name: string
  firstName: string
  lastName: string
  title: string
  badge: string
  headline: [string, string]
  intro: string
  roles: string[]
  portrait: string
  hero: string
  email: string
  phone: string
  location: string
  cv: string
  cvImage: string
}

export interface Capability {
  title: string
  body: string
  icon: string
  /** Which mini visual renders in the card footer. */
  widget: 'regions' | 'meter' | 'bars' | 'stack'
  regions?: string[]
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
  kind: 'work' | 'edu'
  stage: string
  school: string
  period: string
  note: string
  bullets?: string[]
  tags: [string, string]
}

export type ProjectTag = 'Onboarding' | 'Services' | 'Profile' | 'Booking'

export interface Shot {
  src: string
  title: string
  caption: string
  tag: ProjectTag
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

const BIRTHDAY = new Date(2003, 11, 15)

/** Age today, so the site never goes stale on a birthday. */
function ageOn(today: Date) {
  let age = today.getFullYear() - BIRTHDAY.getFullYear()
  const hadBirthday =
    today.getMonth() > BIRTHDAY.getMonth() ||
    (today.getMonth() === BIRTHDAY.getMonth() && today.getDate() >= BIRTHDAY.getDate())
  if (!hadBirthday) age -= 1
  return age
}

export const profile: Profile = {
  name: 'Jeiane Collado',
  firstName: 'Jeiane',
  lastName: 'Collado',
  title: 'Digital Operations & Marketing Specialist',
  badge: 'Open to remote roles & freelance clients',
  headline: ['Systems that run.', 'Content that sells.'],
  intro:
    'Digital Operations & Marketing Specialist. I run GoHighLevel CRMs, build the automations behind them, and make the graphics, videos, emails and social content that fill the pipeline.',
  roles: [
    'GoHighLevel Specialist',
    'Workflow Automation',
    'Social Media Manager',
    'Graphic Designer',
    'Video Editor',
    'Email Marketer',
    'Bookkeeper',
  ],
  portrait: './img/jei.jpg',
  hero: './img/profile.jpg',
  email: 'jeianezach@gmail.com',
  phone: '+63 951 880 6696',
  location: 'P-3C Liboon Subd., Brgy. Ampayon, Butuan City',
  cv: './files/Jeiane-Collado-CV.png',
  cvImage: './work/resume/jeiane-collado-cv.webp',
}

export const navItems: { id: string; label: string }[] = [
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Toolkit' },
  { id: 'work', label: 'Portfolio' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

/** The file tree and source shown in the hero's editor mock. */
export const editor = {
  path: 'ghl/workflows/lead-nurture.ts',
  tree: [
    { kind: 'folder', name: 'workflows', depth: 0 },
    { kind: 'file', name: 'lead-nurture.ts', depth: 1, active: true },
    { kind: 'file', name: 'voice-ai-intake.ts', depth: 1 },
    { kind: 'file', name: 'ghl-to-prospyr.ts', depth: 1 },
    { kind: 'folder', name: 'content', depth: 0 },
    { kind: 'file', name: '30-day-plan.xlsx', depth: 1 },
  ] as { kind: 'folder' | 'file'; name: string; depth: number; active?: boolean }[],
  code: [
    '// GoHighLevel — new lead, nurtured to a booked call',
    "import { workflow, sms, email, wait } from '@ghl/automations';",
    '',
    'export default workflow({',
    "  trigger: 'form_submitted',",
    '  steps: [',
    "    sms('Thanks {{contact.first_name}}, got your request!'),",
    "    wait('1 day'),",
    "    email('booking-reminder'),",
    "    branch({ booked: 'pipeline:won', else: 'follow-up' }),",
    '  ],',
    '});',
  ],
}

export const capabilities: Capability[] = [
  {
    title: 'CRM & Automation',
    body: 'GoHighLevel pipelines, forms, calendars and workflows, plus n8n and Voice AI builds that keep leads moving without anyone chasing them.',
    icon: 'workflow',
    widget: 'regions',
    regions: ['GHL', 'N8N', 'AI'],
    widgetLabel: 'Automated',
  },
  {
    title: 'Design & Video',
    body: 'Scroll-stopping social graphics, flyers, carousels, thumbnails, reels and short-form edits, built to each brand’s kit.',
    icon: 'pen',
    widget: 'meter',
    widgetLabel: 'CREATIVE STACK',
    widgetValue: 'Canva · CapCut · Premiere',
  },
  {
    title: 'Social & Email Marketing',
    body: 'Content calendars, scheduled posts and stories, and email campaigns from one-off newsletters to reactivation sequences.',
    icon: 'megaphone',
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

/** The stat card beside the certificates: taken from the Big Five report in the portfolio. */
export const honorStat = {
  label: 'WORK ETHIC',
  value: 90,
  suffix: '',
  unit: 'percentile',
  caption: 'Conscientiousness on the Big Five personality test: disciplined, organised, detail-first.',
}

/** Lines for the terminal mock in the skills section. */
export const terminal = {
  title: 'zsh — jeiane@butuan',
  lines: [
    { kind: 'prompt', text: 'whoami' },
    { kind: 'out', text: 'jeiane collado — digital operations & marketing specialist' },
    { kind: 'prompt', text: 'cat toolkit.txt --with-levels' },
  ] as { kind: 'prompt' | 'out' | 'ok' | 'warn'; text: string }[],
  done: '100+ pieces in the portfolio below · 60 WPM at 100% accuracy',
}

export const skills: { name: string; level: number; blurb: string }[] = [
  { name: 'GoHighLevel', level: 92, blurb: 'CRM, pipelines, forms, calendars, workflows and email builder.' },
  { name: 'Canva / Design', level: 92, blurb: 'Social graphics, flyers, carousels and brand kits.' },
  { name: 'Social Media', level: 88, blurb: 'Calendars, scheduling, stories and community.' },
  { name: 'Email Marketing', level: 86, blurb: 'Newsletters, events, nurture and reactivation.' },
  { name: 'Automation', level: 84, blurb: 'GHL workflows, n8n, webhooks and Voice AI.' },
  { name: 'Video Editing', level: 82, blurb: 'CapCut and Premiere Pro short-form edits and ads.' },
  { name: 'Bookkeeping', level: 80, blurb: 'Organised records and accurate transaction logs.' },
  { name: 'Web Building', level: 80, blurb: 'Landing pages, funnels, WordPress, HTML and CSS.' },
]

export const records: Record[] = [
  {
    id: 'EXP_2024',
    kind: 'work',
    stage: 'GHL · Design · Social · Email · Automation',
    school: 'Digital Operations & Marketing Specialist',
    period: '2024 — 2026',
    note: 'GoHighLevel Specialist, Bookkeeper, Graphic Designer, Social Media Manager, Email Marketer, Website Builder and Workflow Automation for remote clients.',
    bullets: [
      'Managed GoHighLevel CRMs: contacts, pipelines, forms, calendars and customer processes.',
      'Built automated workflows for lead nurturing, appointment reminders and SMS / email follow-ups.',
      'Ran social accounts end to end: content calendars, posts, stories and campaign support.',
      'Wrote and built email campaigns, sequences, promotions and automated follow-ups.',
      'Designed websites, landing pages and sales funnels for branding and lead generation.',
      'Created marketing graphics and branded content, and kept financial records organised.',
    ],
    tags: ['REMOTE', 'MULTI-CLIENT'],
  },
  {
    id: 'EDU_2022',
    kind: 'edu',
    stage: 'College',
    school: 'Caraga State University',
    period: '2022 — 2026',
    note: 'Bachelor of Science in Information Systems, Ampayon, Butuan City. Academic Achiever every year from 2022 to 2026.',
    tags: ['ACADEMIC ACHIEVER', 'BS IS'],
  },
  {
    id: 'EDU_2020',
    kind: 'edu',
    stage: 'Senior High School',
    school: 'Agusan National High School',
    period: '2020 — 2022',
    note: 'Graduated With High Honors. Two years that set the working habits everything since has been built on.',
    tags: ['HIGH HONORS', 'SHS'],
  },
  {
    id: 'EDU_2016',
    kind: 'edu',
    stage: 'Junior High School',
    school: 'Agusan National High School',
    period: '2016 — 2020',
    note: 'Consistent Honor Student across all four year levels, with no gap years.',
    tags: ['HONOR ROLL', 'JHS'],
  },
  {
    id: 'EDU_2010',
    kind: 'edu',
    stage: 'Elementary',
    school: 'Ampayon Central Elementary School',
    period: '2010 — 2016',
    note: 'Consistent With High Honors and First Honorable Mention. Where the record starts.',
    tags: ['HIGH HONORS', 'FIRST HON.'],
  },
]

/** The Pet Care mobile app, kept as the UI-design entry in the portfolio. */
export const petCareShots: Shot[] = [
  { src: './img/P1.png', title: 'Log in', caption: 'A calm entry point with generous tap targets.', tag: 'Onboarding' },
  { src: './img/P2.png', title: 'Create account', caption: 'Two fields, one decision — nothing else.', tag: 'Onboarding' },
  { src: './img/P3.png', title: 'Recover account', caption: 'A single, forgiving path back in.', tag: 'Onboarding' },
  { src: './img/P4.png', title: 'Our services', caption: 'Where pets feel loved, even when you are away.', tag: 'Services' },
  { src: './img/P5.png', title: 'Service cards', caption: 'Colour marks the highlighted offer.', tag: 'Services' },
  { src: './img/P6.png', title: 'Browsing services', caption: 'Grooming, vacation treatment and dog walking.', tag: 'Services' },
  { src: './img/P7.png', title: 'Pet profile', caption: 'Age, breed and location at a glance.', tag: 'Profile' },
  { src: './img/P8.png', title: 'About the pet', caption: 'Personality first, owner details second.', tag: 'Profile' },
  { src: './img/P10.png', title: 'Schedule an appointment', caption: 'Progressive disclosure keeps the form short.', tag: 'Booking' },
  { src: './img/P11.png', title: 'Time picker', caption: 'Native pickers instead of fragile custom input.', tag: 'Booking' },
  { src: './img/P12.png', title: 'Appointment type', caption: 'One clear choice before confirming.', tag: 'Booking' },
]

/** Marks for the "works with" row. Rendered as wordmarks, not logo files. */
export const tech: string[] = [
  'GoHighLevel',
  'n8n',
  'Funnelytics',
  'Canva',
  'CapCut',
  'Premiere Pro',
  'Photoshop',
  'Google Workspace',
  'ChatGPT',
  'Meta Ads Library',
  'WordPress',
  'HTML / CSS',
]

export const quickFacts: { label: string; value: string }[] = [
  { label: 'Birthday', value: '15 December 2003' },
  { label: 'Age', value: String(ageOn(new Date())) },
  { label: 'Degree', value: 'BS Information Systems' },
  { label: 'Based in', value: 'Butuan City, PH' },
]

/** Big Five personality report, from the portfolio. Percentiles. */
export const personality: { trait: string; value: number; note: string }[] = [
  { trait: 'Conscientiousness', value: 90, note: 'Disciplined, organised, strong sense of duty' },
  { trait: 'Extraversion', value: 65, note: 'Friendly, assertive, likes working with others' },
  { trait: 'Agreeableness', value: 46, note: 'Balanced between co-operation and candour' },
  { trait: 'Openness', value: 30, note: 'Practical, down-to-earth problem-solving' },
  { trait: 'Natural reactions', value: 10, note: 'Low: calm, relaxed and resilient under stress' },
]

/** Remote work setup, from the "Computer Details" folder. */
export const setup: { label: string; value: string; detail: string }[] = [
  { label: 'Internet', value: '287 / 297 Mbps', detail: 'Down / up on fibre, 10 ms ping (Speedtest, Jan 2026)' },
  { label: 'Typing', value: '60 WPM', detail: '100% accuracy on a timed typing test' },
  { label: 'Workstation', value: 'Ryzen 5 · 16 GB', detail: 'AMD Ryzen 5 3400G, 16 GB RAM, Windows 11 Pro' },
]

export const contactChannels: ContactChannel[] = [
  {
    label: 'Email',
    value: 'jeianezach@gmail.com',
    href: 'mailto:jeianezach@gmail.com',
    icon: 'mail',
  },
  { label: 'Phone', value: '+63 951 880 6696', href: 'tel:+639518806696', icon: 'phone' },
  { label: 'Location', value: 'Ampayon, Butuan City, PH', icon: 'pin' },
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
