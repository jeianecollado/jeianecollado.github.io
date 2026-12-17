/**
 * The portfolio: every piece from the Google Drive portfolio, grouped into
 * collections by client or project. Media paths come from media.ts (generated);
 * this file only adds the words.
 */
import type { MediaAsset } from './media'
import { files, media } from './media'
import { petCareShots } from './content'

export type Category =
  | 'design'
  | 'social'
  | 'video'
  | 'email'
  | 'automation'
  | 'strategy'
  | 'ui'

export const categories: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'design', label: 'Graphic design' },
  { id: 'social', label: 'Social media' },
  { id: 'video', label: 'Video editing' },
  { id: 'email', label: 'Email marketing' },
  { id: 'automation', label: 'CRM & automation' },
  { id: 'strategy', label: 'Strategy & research' },
  { id: 'ui', label: 'UI design' },
]

export interface WorkItem {
  type: 'image' | 'video'
  src: string
  thumb: string
  poster?: string
  w?: number
  h?: number
  dur?: number
  title: string
  caption: string
}

export interface Download {
  label: string
  href: string
  meta: string
}

export interface SheetPreview {
  title: string
  columns: string[]
  rows: string[][]
  note?: string
}

export interface Collection {
  id: string
  category: Category
  title: string
  client: string
  summary: string
  tools: string[]
  /** Tile shape in the grid. Items are cropped to fit; the lightbox shows them whole. */
  aspect: '1 / 1' | '4 / 5' | '9 / 16' | '16 / 10'
  items: WorkItem[]
  highlights?: string[]
  downloads?: Download[]
  sheet?: SheetPreview
}

type Captions = { [fileName: string]: [title: string, caption?: string] }

/**
 * Picks media from one generated folder, in the order given, and attaches titles.
 * Files not named in `order` are appended, so nothing in the folder is ever dropped.
 */
function pick(key: keyof typeof media, captions: Captions, fallback: string, order?: string[]) {
  const list = media[key] as MediaAsset[]
  const named = order
    ? order.map((name) => {
        const found = list.find((asset) => asset.name === name)
        if (!found) throw new Error(`media "${key}" has no file named "${name}"`)
        return found
      })
    : []
  const rest = list.filter((asset) => !named.includes(asset))

  return [...named, ...rest].map((asset, index): WorkItem => {
    const [title, caption] = captions[asset.name] ?? [`${fallback} ${index + 1}`]
    return {
      type: asset.type,
      src: asset.src,
      thumb: asset.thumb,
      poster: asset.poster,
      w: asset.w,
      h: asset.h,
      dur: asset.dur,
      title,
      caption: caption ?? '',
    }
  })
}

function kb(bytes: number) {
  return bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`
}

function download(key: keyof typeof files, name: string, label: string, kind: string): Download {
  const file = files[key].find((entry) => entry.name === name)
  if (!file) throw new Error(`files "${key}" has no "${name}"`)
  return { label, href: file.src, meta: `${kind} · ${kb(file.size)}` }
}

/* ------------------------------------------------------------------ */
/* Featured case study                                                 */
/* ------------------------------------------------------------------ */

const piedmontItems = [
  ...pick(
    'social/platform',
    {
      '0.png': ['Social media audit', 'Audit insights and a recommended posting plan: “Turn followers into paying guests.”'],
      'Pied Flyers.png': ['“Something really cool” teaser', 'Flyer teasing a new deli launch, built from the client’s own food photography.'],
      'Buff_Dillard.jpg': ['Live music: Buff Dillard', 'Friday live-evening poster for the speakeasy, 4:5 feed format.'],
      'Buff_Dillard.jpeg': ['Live music: event details', 'Square version with date, time and location for the event listing.'],
      '1.jpg': ['Good food, real people', 'Feed post pairing a candid guest photo with the deli’s tagline.'],
      'people.png': ['Community night', 'Event photo prepared for a Saturday-morning recap.'],
      'sandwich_layout.png': ['Sandwich launch teaser', '“Something really cool is coming to the deli starting Monday…”'],
      'Pied Post.mp4': ['Animated feed post', 'Short motion version of the food feature for Reels and Facebook.'],
    },
    'Piedmont post',
    ['0.png', 'Pied Flyers.png', 'Buff_Dillard.jpg', 'Buff_Dillard.jpeg', '1.jpg', 'sandwich_layout.png', 'people.png', 'Pied Post.mp4'],
  ).filter((item) => !item.src.includes('video-1')),
  ...pick(
    'social/stories',
    {
      '01.png': ['Tonight’s password: Bathtub Gin', 'Nightly speakeasy Story, scheduled Wednesday to Saturday.'],
      '02.jpeg': ['Tonight’s password: Bee’s Knees', 'Same template, new password: quick to produce, easy to recognise.'],
      '03.jpeg': ['Tonight’s password: Bee’s Knees', 'Scheduled Story variant.'],
      '04.jpeg': ['Tonight’s password: Cat’s Pajamas', 'Scheduled Story variant.'],
      '05.jpeg': ['Tonight’s password: Hush Money', 'Scheduled Story variant.'],
      '06.jpeg': ['Tonight’s password: Last Call', 'Scheduled Story variant.'],
      '07.jpeg': ['Tonight’s password: Ankle Deep', 'Scheduled Story variant.'],
    },
    'Speakeasy Story',
    ['01.png', '02.jpeg', '04.jpeg', '05.jpeg', '07.jpeg', '06.jpeg', '03.jpeg'],
  ),
]

export const featured = {
  eyebrow: 'FEATURED_CASE',
  name: 'Piedmont Deli & Speakeasy',
  role: 'social media management, end to end',
  summary:
    'A deli by day and a speakeasy by night in Gastonia, North Carolina. I audited their Instagram and Facebook, wrote a 30-day strategy around their Friday live-music nights, then designed, scheduled and reported on the content.',
  // Flyer, speakeasy Story, live-music poster: all portrait, so they suit the phone frames.
  fan: [1, 8, 2].map((i) => piedmontItems[i]).filter(Boolean),
  items: piedmontItems,
  steps: [
    {
      index: '01',
      title: 'Audit',
      body: 'Reviewed the existing accounts and turned it into a one-page plan: what to post, what each post should drive, and how to measure it.',
      pill: '1 report',
    },
    {
      index: '02',
      title: '30-day strategy',
      body: 'Three content pillars (food, community, events), a Friday live-evening and Saturday-recap rhythm, approval workflow and a weekly KPI tracker.',
      pill: '30 days',
    },
    {
      index: '03',
      title: 'Create & schedule',
      body: 'Event posters, food features, Reels and a nightly “tonight’s password” Story series for the speakeasy, all queued ahead of time.',
      pill: `${piedmontItems.length} assets`,
    },
  ],
  download: download('smm-strategy', 'A_30Day_SocialMedia_Strategy_Piedmont.xlsx', 'Download the 30-day strategy', 'XLSX'),
}

/* ------------------------------------------------------------------ */
/* Collections                                                         */
/* ------------------------------------------------------------------ */

export const collections: Collection[] = [
  /* ---------- Graphic design ---------- */
  {
    id: 'noon-shop',
    category: 'design',
    title: 'Noon Shop Eyewear',
    client: 'E-commerce · Eyewear',
    summary:
      'A product and lifestyle social set for an eyewear brand: frame details, model shots and collection launches in one consistent visual language.',
    tools: ['Canva', 'Photoshop'],
    aspect: '1 / 1',
    items: pick(
      'graphics/brand',
      {
        'GRAPHIC 1.png': ['Discover your ideal eyewear', 'Hero campaign graphic with model photography.'],
        'GRAPHIC 2.png': ['Find your perfect frames', 'Lifestyle post with layered portraits.'],
        'GRAPHIC 3.png': ['Dormann collection', 'Product-led layout: titanium temples, TR90 frames.'],
        'GRAPHIC 4.png': ['Steel Brown: anatomy of a frame', 'Callouts for frame, nose pads and hinges.'],
        'GRAPHIC 5.png': ['Elegant eyewear', 'Retro portrait with brand story copy.'],
        'GRAPHIC 6.png': ['Dormann lookbook', 'Editorial full-bleed fashion post.'],
        'GRAPHIC 7.png': ['Premium eyewear', 'Clean sunglasses product shot with a shop CTA.'],
        'GRAPHIC 8.png': ['Dormann frames flat-lay', 'Minimal product arrangement.'],
      },
      'Noon Shop',
      ['GRAPHIC 1.png', 'GRAPHIC 2.png', 'GRAPHIC 4.png', 'GRAPHIC 5.png', 'GRAPHIC 7.png', 'GRAPHIC 3.png', 'GRAPHIC 6.png', 'GRAPHIC 8.png'],
    ).filter((item) => /graphic-\d/.test(item.src)),
  },
  {
    id: 'brand-creatives',
    category: 'design',
    title: 'Brand & ad creatives',
    client: 'Multiple clients',
    summary:
      'Social ads, flyers, quote cards and YouTube thumbnails for service businesses, agencies, real estate and education, including an animated ad.',
    tools: ['Canva', 'Photoshop', 'CapCut'],
    aspect: '1 / 1',
    items: pick(
      'graphics/brand',
      {
        'B1 BAD CREDIT FINANCING (2).png': ['Bad credit car financing', 'Ad for an auto dealer: “No down payment required.”'],
        'B1 BAD CREDIT FINANCING (1).mp4': ['Bad credit specialist (animated)', 'Motion version of the same ad for Reels and Stories.'],
        'GMAK SERVICES.jpg': ['GMAK Services', 'All-in-one hot water and heating: services overview.'],
        'GMAK.jpg': ['GMAK: serving NYC', 'Expert boiler care for high-rise and multi-family homes.'],
        'GMAK 2.jpg': ['GMAK: routine maintenance', 'Seasonal boiler maintenance reminder.'],
        'FLYER REAL ESTATE.jpg': ['Allure Realty listing flyer', 'Print flyer: modern home for sale with features and pricing.'],
        'digital arts web.png': ['Digital Arts Web', 'Creative agency awareness ad.'],
        'Speed Pro.png': ['SpeedPro', '“Just a call away”: vehicle wrap promo.'],
        'Quotes.png': ['Liberty Center Learning', 'Education quote card with an apply CTA.'],
        'Next Level.png': ['Next Level: Alex Hormozi quote', 'Branded quote card series.'],
        'Next Level II.png': ['Next Level: Gary Vaynerchuk quote', 'Branded quote card series.'],
        'Sell Faster.png': ['Sell faster: cash offer', 'Real estate investor lead ad.'],
        'W2.jpg': ['Front page placement', 'YouTube thumbnail for a local SEO offer.'],
        'YouTube Thumbnail #1.png': ['One week of content in 30 minutes', 'YouTube thumbnail.'],
      },
      'Creative',
      [
        'B1 BAD CREDIT FINANCING (2).png',
        'B1 BAD CREDIT FINANCING (1).mp4',
        'GMAK SERVICES.jpg',
        'GMAK.jpg',
        'GMAK 2.jpg',
        'FLYER REAL ESTATE.jpg',
        'digital arts web.png',
        'Speed Pro.png',
        'Quotes.png',
        'Next Level.png',
        'Next Level II.png',
        'Sell Faster.png',
        'W2.jpg',
        'YouTube Thumbnail #1.png',
      ],
    ).filter((item) => !/graphic-\d/.test(item.src)),
  },
  {
    id: 'kw-chattanooga',
    category: 'design',
    title: 'Keller Williams Greater Chattanooga',
    client: 'Real estate · 4 agents',
    summary:
      'Just Listed, Just Sold, Open House and brand-quote templates for a real estate team, adapted per agent while keeping one recognisable system.',
    tools: ['Canva'],
    aspect: '1 / 1',
    items: pick(
      'graphics/kw-chattanooga',
      {
        '1.png': ['Just Listed: 7412 Twin Brook Dr', 'Listing post for Drea Irvin.'],
        '2.png': ['Just Listed: Michelle Davis', 'Same listing, adapted to a second agent.'],
        '3.png': ['Just Listed: Nikki Mincey', 'Same listing, third agent variant.'],
        '4.png': ['Just Sold: 2615 Dodson Ave', 'Sold announcement for Nikki Mincey.'],
        '5.png': ['Just Sold: Drea Irvin', 'Sold announcement.'],
        '6.png': ['Just Sold: Michelle Davis', 'Sold announcement.'],
        '7 (1).png': ['Build wealth, brick by brick', 'Quote post for the Tenesha Irvin Team.'],
        '8 (1).png': ['Dare to dream: Drea Irvin', 'Brand quote template.'],
        '9 (1).png': ['Dare to dream: Nikki Mincey', 'Brand quote template.'],
        '10.png': ['Dare to dream: Michelle Davis', 'Brand quote template.'],
        '11.png': ['Just Sold: 3814 Mark Twain Cir', 'Sold post for Drea Irvin.'],
        '12.png': ['Just Sold: Nikki Mincey', 'Sold post variant.'],
        '13.png': ['Just Sold: Michelle Davis', 'Sold post variant.'],
        'Untitled (1080 × 1080 px) (1).png': ['Open House', 'Open house announcement for the Tenesha Irvin Team.'],
        'Untitled (1080 × 1080 px) (2).png': ['Just Listed: 8326 Oak Dr', 'Rental listing for the Tenesha Irvin Team.'],
      },
      'Listing',
      ['1.png', '4.png', 'Untitled (1080 × 1080 px) (1).png', '11.png', '10.png', '7 (1).png', '2.png', '3.png', '5.png', '6.png', '12.png', '13.png', '8 (1).png', '9 (1).png', 'Untitled (1080 × 1080 px) (2).png'],
    ),
  },
  {
    id: 'realty-kings',
    category: 'design',
    title: 'Realty Kings Properties',
    client: 'Real estate · Houston, TX',
    summary:
      'Just Sold celebrations, client testimonials and a short promo video for a Houston brokerage.',
    tools: ['Canva', 'CapCut'],
    aspect: '1 / 1',
    items: pick(
      'graphics/realty-kings',
      {
        'Real Estate Var 1.png': ['Just Sold: Cypress, TX', 'Script-type sold announcement.'],
        'Real Estate Var 2.png': ['Just Listed → Sold!', 'Bold sold post with an “interested in selling?” hook.'],
        'Social media Post.png': ['Client testimonial', 'Five-star review from the Acuna family.'],
        'Social media post (1).png': ['Client testimonial (alt)', 'Lighter variant of the same review.'],
        'REALTY KINGS PROPERTIES.mp4': ['Why sellers choose Realty Kings', 'Vertical promo video for Reels and Stories.'],
      },
      'Realty Kings',
      ['REALTY KINGS PROPERTIES.mp4', 'Real Estate Var 1.png', 'Real Estate Var 2.png', 'Social media Post.png', 'Social media post (1).png'],
    ),
  },
  {
    id: 'sydney-power',
    category: 'design',
    title: 'Sydney Power Group',
    client: 'Electrical contractor · Australia',
    summary:
      'An educational and trust-building series for a Level 2 electrician: FAQs, testimonials and an emergency-service offer.',
    tools: ['Canva'],
    aspect: '1 / 1',
    items: pick(
      'graphics/sydney-power',
      {
        '1 (1).png': ['We’re a full-service electrician', 'Brand introduction post.'],
        '2 (1).png': ['Customer review', 'Testimonial card with a five-star rating.'],
        '3 (1).png': ['Emergency electrician?', 'Service offer: same-day, licensed, 20% off.'],
        '4 (1).png': ['What is a Level 2 electrician?', 'Educational post.'],
        '5 (1).png': ['Do certain jobs need Level 2?', 'Educational post.'],
        '6 (1).png': ['Do you know?', 'Educational post on Level 2 certification.'],
      },
      'Sydney Power',
      ['1 (1).png', '3 (1).png', '2 (1).png', '4 (1).png', '5 (1).png', '6 (1).png'],
    ),
  },

  /* ---------- Social media ---------- */
  {
    id: 'piedmont',
    category: 'social',
    title: 'Piedmont Deli & Speakeasy',
    client: 'Hospitality · Gastonia, NC',
    summary:
      'Feed posts, event posters, Reels and a scheduled nightly Story series for a deli-by-day, speakeasy-by-night venue. Strategy and calendars are under Strategy & research.',
    tools: ['Canva', 'Meta Business Suite', 'CapCut'],
    aspect: '4 / 5',
    items: piedmontItems,
  },
  {
    id: 'carousel',
    category: 'social',
    title: '“Freedom Flywheels” carousel',
    client: 'LinkedIn / Instagram · Founder brand',
    summary:
      'A 10-slide story carousel for a founder: hook, problem, turning point, framework and a comment-to-get-the-templates CTA.',
    tools: ['Canva'],
    aspect: '4 / 5',
    items: pick(
      'carousel',
      {
        '1.png': ['Slide 1: the hook', '“Most founders think hard work solves all problems. They’re wrong.”'],
        '2.png': ['Slide 2: the backstory', 'Stuck being the “hardest worker in the room”.'],
        '3.png': ['Slide 3: the number', 'Measuring profit against hours: $23 an hour.'],
        '4.png': ['Slide 4: the turn', '“So I stopped hustling and started building systems.”'],
        '5.png': ['Slide 5: the questions', 'Three leverage-producing questions.'],
        '6.png': ['Slide 6: the framework', 'Validate → systemise → document → delegate.'],
        '7.png': ['Slide 7: the title card', 'Freedom Flywheels: key to unlocking founder freedom.'],
        '8.png': ['Slide 8: the payoff', '100 days a year travelling, business still running.'],
        '9.png': ['Slide 9: the promise', 'You don’t have to choose between growth and freedom.'],
        '10.png': ['Slide 10: the CTA', 'Comment “SYSTEM” for the templates.'],
      },
      'Slide',
      ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png', '7.png', '8.png', '9.png', '10.png'],
    ),
  },
  {
    id: 'talking-head',
    category: 'social',
    title: 'Agency talking-head Reel',
    client: 'Marketing agency',
    summary: 'Captioned short-form edit with kinetic subtitles for an agency’s organic content.',
    tools: ['CapCut'],
    aspect: '9 / 16',
    items: pick('social/platform', { 'video_1.mov': ['“Hey, if you’re an agency…”', 'Vertical talking-head edit with animated captions.'] }, 'Reel').filter((item) =>
      item.src.includes('video-1'),
    ),
  },

  /* ---------- Video ---------- */
  {
    id: 'rb5-fitness',
    category: 'video',
    title: 'RB5 Personal Training',
    client: 'Fitness coaching',
    summary:
      'Short-form edits for a personal training gym: exercise tutorials, brand pieces, coaching promos and client testimonials.',
    tools: ['Premiere Pro', 'CapCut'],
    aspect: '9 / 16',
    items: pick(
      'video/fitness',
      {
        'BACK SQUAT.mp4': ['The Back Squat', 'Exercise tutorial with on-screen titles.'],
        'Thrusters.mp4': ['Thrusters', '“Hi, I’m Tom with RB5”: coach-led tutorial.'],
        'Revised Gym Coaching.mp4': ['Gym coaching promo', 'Cinematic walkthrough of the gym floor.'],
        'Brandings.mp4': ['Brand film', 'Moody black-and-white brand edit.'],
        'Adding value.mp4': ['Adding value', 'Brand-voice edit.'],
        'Testimonials.mp4': ['Client testimonials', 'Members on their results.'],
      },
      'RB5',
      ['BACK SQUAT.mp4', 'Thrusters.mp4', 'Revised Gym Coaching.mp4', 'Brandings.mp4', 'Adding value.mp4', 'Testimonials.mp4'],
    ),
  },
  {
    id: 'rb5-reels',
    category: 'video',
    title: 'Reels',
    client: 'RB5 Personal Training',
    summary: 'Longer-form Reels: a promotional piece, a motivational edit and a testimonial cut.',
    tools: ['Premiere Pro', 'CapCut'],
    aspect: '9 / 16',
    items: pick(
      'video/reels',
      {
        'Promotional.mp4': ['Promotional Reel', 'Brand promo built around the RB5 identity.'],
        'Motivational.mp4': ['Motivational Reel', 'Voice-over driven motivation edit.'],
        'Testimonials.mp4': ['Testimonials Reel', 'Client stories cut for social.'],
        '1101.mp4': ['Long-form Reel', 'Extended 90-second edit.'],
      },
      'Reel',
      ['Promotional.mp4', 'Motivational.mp4', 'Testimonials.mp4', '1101.mp4'],
    ),
  },
  {
    id: 'shorts',
    category: 'video',
    title: 'Highlight shorts',
    client: 'Creators & podcasts',
    summary:
      'Premiere Pro edits that cut long-form footage into shorts with kinetic captions, b-roll and pacing built for retention.',
    tools: ['Premiere Pro'],
    aspect: '9 / 16',
    items: pick(
      'video/shorts',
      {
        'Top.mp4': ['Barbershop feature', '“Just got done shooting with Fadesss Barbershop.”'],
        'Motivation 2,0.mp4': ['Motivation 2.0', '“I got a very active imagination…”'],
        'Relationship Advice.mp4': ['Relationship advice', 'Podcast clip with illustrated b-roll.'],
        'jordan 12-5-24.mp4': ['To accomplish…', 'Motivational short with kinetic type.'],
        'Jordan scrolling.mp4': ['Stop scrolling', 'Story-driven short with framed b-roll.'],
      },
      'Short',
      ['Top.mp4', 'Motivation 2,0.mp4', 'Relationship Advice.mp4', 'jordan 12-5-24.mp4', 'Jordan scrolling.mp4'],
    ),
  },
  {
    id: 'video-ads',
    category: 'video',
    title: 'Mobility Connect video ads',
    client: 'E-commerce · Mobility scooters',
    summary: 'Square product ads for paid social, each built around one scooter model and its key benefit.',
    tools: ['CapCut', 'Canva'],
    aspect: '1 / 1',
    items: pick(
      'video/ads',
      {
        '0830 (1).mp4': ['Mobility Connect launch', '“Mobility Connect are proud to introduce…”'],
        '0918(2).mp4': ['Drive Medical auto-folding scooter', 'Feature-led product ad.'],
        'savy 8(2)(1).mp4': ['The Savvy 8', 'Seasonal product ad.'],
      },
      'Ad',
      ['0830 (1).mp4', '0918(2).mp4', 'savy 8(2)(1).mp4'],
    ),
  },

  /* ---------- Email ---------- */
  {
    id: 'gateway-chiro',
    category: 'email',
    title: 'Gateway Family Chiropractic',
    client: 'GoHighLevel email builder · Healthcare',
    summary:
      'Patient reactivation and long-term nurture campaigns built in GoHighLevel, with merge fields, practice-transfer messaging and booking CTAs.',
    tools: ['GoHighLevel'],
    aspect: '4 / 5',
    items: pick(
      'email',
      {
        'EMAIL 13.pdf': ['Reactivation: Dr. Kolowski', 'Introduces the new team to a transferred patient list.'],
        'EMAIL 14.pdf': ['Reactivation: Dr. Shane', 'Practice-move announcement with a booking CTA.'],
        'EMAIL 15.pdf': ['Reactivation: Dr. Keeney', 'Transfer letter from the previous doctor.'],
        'EMAIL 11.pdf': ['Long-term: lost leads', 'Check-in for patients who have not visited in a while.'],
        'EMAIL 12.pdf': ['Long-term: general nurture', 'Educational email on the benefits of chiropractic care.'],
      },
      'Email',
      ['EMAIL 13.pdf', 'EMAIL 14.pdf', 'EMAIL 15.pdf', 'EMAIL 11.pdf', 'EMAIL 12.pdf'],
    ).filter((item) => /email-1[1-5]/.test(item.src)),
  },
  {
    id: 'vastus-wealth',
    category: 'email',
    title: 'Vastus Wealth events',
    client: 'Financial planning · Singapore',
    summary:
      'Event invitation emails for webinars, networking afternoons and family-planning seminars: speaker bios, agendas and RSVP CTAs.',
    tools: ['Email builder', 'Canva'],
    aspect: '4 / 5',
    items: pick(
      'email',
      {
        'EMAIL 06.pdf': ['Live life with no regrets', 'Webinar invite with guest speaker profile.'],
        'EMAIL 07.pdf': ['Networking afternoon', 'Business-leaders event with fee, flow and RSVP.'],
        'EMAIL 08.pdf': ['Crafting your retirement story', 'Retirement-planning seminar invite.'],
        'EMAIL 09.pdf': ['Family Matters', 'Two family-themed events with speaker bios.'],
        'EMAIL 10.pdf': ['Webinar + seminar bundle', 'Combined invite with tick-to-attend RSVP.'],
      },
      'Email',
      ['EMAIL 06.pdf', 'EMAIL 07.pdf', 'EMAIL 09.pdf', 'EMAIL 08.pdf', 'EMAIL 10.pdf'],
    ).filter((item) => /email-(0[6-9]|10)/.test(item.src)),
  },
  {
    id: 'mentor',
    category: 'email',
    title: 'A Mentor For Me',
    client: 'Mentorship non-profit',
    summary:
      'Newsletter series introducing featured mentors, a mentorship orientation and a new video release, written in the founder’s voice.',
    tools: ['Constant Contact', 'Canva'],
    aspect: '4 / 5',
    items: pick(
      'email',
      {
        'EMAIL 01.pdf': ['Meet your mentor: Chris Craft', 'Featured-mentor newsletter.'],
        'EMAIL 02.pdf': ['New video: The Greatest Threat to the Church', 'YouTube release announcement.'],
        'EMAIL 03.pdf': ['Meet your mentor: Michael Connaughton', 'Featured-mentor newsletter.'],
        'EMAIL 04.pdf': ['Meet your mentor: Jeeva Sam', 'Featured-mentor newsletter.'],
        'EMAIL 05.pdf': ['Fast Forward mentorship orientation', 'Training and orientation invite.'],
      },
      'Email',
      ['EMAIL 01.pdf', 'EMAIL 04.pdf', 'EMAIL 03.pdf', 'EMAIL 05.pdf', 'EMAIL 02.pdf'],
    ).filter((item) => /email-0[1-5]/.test(item.src)),
  },

  /* ---------- Automation ---------- */
  {
    id: 'voice-ai',
    category: 'automation',
    title: '“Harper” Voice AI receptionist',
    client: 'Property management · GoHighLevel',
    summary:
      'An AI phone agent and the workflows behind it: it answers, recognises repeat callers, qualifies them, routes them to the right person and books the appointment.',
    tools: ['GoHighLevel Voice AI', 'GHL Workflows', 'OpenAI'],
    aspect: '16 / 10',
    highlights: [
      'Capture → Qualify → Route → Book',
      'Recognises returning callers from the CRM before saying a word',
      'Routes tenants, buyers, sellers, HOA and student-housing calls',
      'GPT-powered transcript tagging, opportunities and SMS follow-up',
    ],
    items: pick(
      'automation/voice-ai',
      {
        'real_estate.pdf': ['Harper: intake workflow', 'Waits for the transcript, classifies the caller type with GPT, then branches per caller.'],
        'SYNCivate AI.pdf': ['Harper: outbound call workflow', 'Form submission triggers an outbound Voice AI call and updates the opportunity.'],
        'real_estate2.pdf': ['Harper: tenant follow-up', 'SMS-consent branch with timed follow-ups.'],
      },
      'Workflow',
      ['real_estate.pdf', 'SYNCivate AI.pdf', 'real_estate2.pdf'],
    ),
    downloads: [download('automation/voice-ai', 'harper-voice-ai-prompt.txt', 'Read the agent prompt', 'TXT')],
  },
  {
    id: 'n8n',
    category: 'automation',
    title: 'GHL ↔ Prospyr appointment sync',
    client: 'n8n · Webhooks',
    summary:
      'Two-way sync between GoHighLevel and Prospyr: booked appointments and status changes in one system update the other automatically, across multiple locations.',
    tools: ['n8n', 'GoHighLevel', 'Prospyr', 'Webhooks'],
    aspect: '16 / 10',
    items: pick(
      'automation/n8n',
      {
        '1 (2).png': ['n8n: GHL → Prospyr', 'Per-location branches mapping appointments into Prospyr booking calendars.'],
        '2 (2).png': ['n8n: Prospyr → GHL', 'Webhook catches a status change and sends it to GHL.'],
        '3 (2).png': ['GHL trigger workflow', 'Appointment status trigger → custom code → webhook.'],
        '4 (2).png': ['Published workflows', 'One GHL workflow per location, all live.'],
        '5 (2).png': ['Prospyr automation', 'Appointment-updated trigger posting to the webhook.'],
        '6 (2).png': ['Prospyr → GHL builder', 'Status branches in the GHL workflow builder.'],
      },
      'Step',
    ),
  },
  {
    id: 'funnelytics',
    category: 'automation',
    title: 'Funnel mapping & analytics',
    client: 'Funnelytics',
    summary:
      'Mapped ad-to-purchase funnels to find where leads drop off: end-to-end sales process, journey analysis, traffic sources and page performance.',
    tools: ['Funnelytics'],
    aspect: '16 / 10',
    items: pick(
      'automation/funnelytics',
      {
        'Screenshot_1.png': ['End-to-end sales process', 'Full journey from traffic to onboarding.'],
        'Screenshot_2.png': ['Facebook ad funnel', 'Ad → webinar → application → call, with conversion rates.'],
        'Screenshot_3.png': ['Linear ad funnel', 'Step-by-step drop-off from ad click to booking.'],
        'Screenshot_4.png': ['Application funnel', 'Branching paths with booked and unbooked outcomes.'],
        'Screenshot_5.png': ['Lead funnel blueprint', 'Price point, ease to build and best uses.'],
        'Screenshot_6.png': ['Journey analysis', 'Paid sources → traffic → booked calls → purchase.'],
        'Screenshot_7.png': ['Traffic source analysis', 'Social, search, ads and direct compared.'],
        'Screenshot_8.png': ['Page analysis', 'Which pages convert and which leak.'],
      },
      'Map',
    ),
  },

  /* ---------- Strategy & research ---------- */
  {
    id: 'product-research',
    category: 'strategy',
    title: 'US health gadgets: Meta Ads product research',
    client: 'E-commerce research · USA market',
    summary:
      'Shortlisted winning health products by digging through the Meta Ads Library: ad longevity, creative angles, verified US pricing and shipping weight, with every claim sourced.',
    tools: ['Meta Ads Library', 'Excel', 'Google Sheets'],
    aspect: '16 / 10',
    items: [],
    highlights: [
      '5 tabs: comparison, product profiles, ad evidence, sources, verification',
      'Live US ads checked and screenshotted on 15–16 Dec 2026',
      'Limits disclosed: no invented sales or ROAS figures',
    ],
    sheet: {
      title: 'Product comparison',
      columns: ['#', 'Product', 'Niche', 'Price', 'Weight', 'Longest ad', 'Assessment'],
      rows: [
        ['1', 'Hume Band 2.0', 'Health monitoring', '$249', '8.6 g', '176 days', 'High potential'],
        ['2', 'Theragun Mini Plus', 'Muscle recovery', '$219.99', '886 g', '110 days', 'High potential'],
        ['3', 'Pulsetto FIT X (Gen 3)', 'Stress & sleep', '$259', '428 g', '2 days', 'Preliminary'],
      ],
      note: 'Ad counts are sampled creatives, not totals. Potential ratings are researcher judgements.',
    },
    downloads: [
      download('research', 'USA_Health_Gadgets_Meta_Ads_Product_Research_Final.xlsx', 'Download the workbook', 'XLSX'),
    ],
  },
  {
    id: 'piedmont-strategy',
    category: 'strategy',
    title: 'Piedmont: 30-day social media strategy',
    client: 'Instagram & Facebook · Oct 28 – Nov 26, 2026',
    summary:
      'A full month planned day by day: pillars, cadence, approval workflow, pre-publish checks and a weekly KPI tracker, built around the venue’s Friday live-music nights.',
    tools: ['Excel', 'Meta Business Suite'],
    aspect: '16 / 10',
    items: [],
    highlights: [
      'Pillars: food & deli, community & engagement, experiences & events',
      'Every Friday a live evening, every Saturday morning a recap',
      'Stories 4–6 days a week; speakeasy featured in Stories',
    ],
    sheet: {
      title: 'Week one of the calendar',
      columns: ['Date', 'Channel', 'Post', 'Goal'],
      rows: [
        ['Wed, Oct 28', 'IG + FB Stories', 'Live music reminder', 'Awareness for the weekend lineup'],
        ['Thu, Oct 29', 'IG + FB Reel', 'Meet the artists', 'Event awareness and shares'],
        ['Fri, Oct 30', 'Feed + Stories', 'Friday live evening', 'Attendance and real-time engagement'],
        ['Sat, Oct 31', 'Feed + Stories', 'Saturday morning recap', 'Extend reach, thank guests'],
        ['Sun, Nov 1', 'IG + FB Feed', 'Weekend recap', 'Community connection'],
        ['Mon, Nov 2', 'IG + FB Stories', 'Monday food question', 'Learn audience preferences'],
        ['Tue, Nov 3', 'IG + FB Feed', 'Let’s talk sandwiches', 'Comments and food engagement'],
      ],
    },
    downloads: [
      download('smm-strategy', 'A_30Day_SocialMedia_Strategy_Piedmont.xlsx', '30-day strategy', 'XLSX'),
      download('smm-strategy', 'Content_Calendar.xlsx', 'Piedmont weekly calendar', 'XLSX'),
    ],
  },
  {
    id: 'calendars',
    category: 'strategy',
    title: 'Multi-client content calendars',
    client: 'Marketing operations',
    summary:
      'How a week runs across several client accounts: a working rhythm from planning to reporting, and a sample calendar with ready-to-publish copy for three industries.',
    tools: ['Excel', 'GoHighLevel', 'Canva'],
    aspect: '16 / 10',
    items: [],
    sheet: {
      title: 'Weekly operating rhythm',
      columns: ['Day', 'Focus', 'Deliverables'],
      rows: [
        ['Monday', 'Planning & social media', 'Content calendar, ideas, draft captions with hooks and CTAs'],
        ['Tuesday', 'Production & coordination', 'Scheduled posts, creative briefs, asset and approval tracker'],
        ['Wednesday', 'Email marketing & GHL', 'Campaign build, subject-line options, segments, test email'],
        ['Thursday', 'Approvals & optimisation', 'Approved, scheduled content and optimisation notes'],
        ['Friday', 'Reporting & next week', 'Performance summary per client and next-week needs'],
      ],
    },
    downloads: [
      download('smm-strategy', 'FullWeek_Social_Media_Content_Calendar.xlsx', 'Weekly operating calendar', 'XLSX'),
      download('smm-strategy', 'Social_Media_Content_Calendar_For_A_Week.xlsx', 'Sample posts & emails, 3 clients', 'XLSX'),
    ],
  },

  /* ---------- UI ---------- */
  {
    id: 'pet-care',
    category: 'ui',
    title: 'Pet Care mobile app',
    client: 'UI design & front-end build',
    summary:
      'A booking app for a local pet-care service: onboarding, services, pet profiles and appointment scheduling, designed screen by screen.',
    tools: ['Figma', 'HTML', 'CSS'],
    aspect: '9 / 16',
    items: petCareShots.map((shot) => ({
      type: 'image' as const,
      src: shot.src,
      thumb: shot.src,
      title: shot.title,
      caption: `${shot.tag}: ${shot.caption}`,
    })),
  },
]

/** Extra evidence shown in the About section. */
export const personalityReport = pick('personality', { 'DISC Test': ['Big Five personality report', 'Full report with percentiles and descriptions.'] }, 'Report')
export const setupShots = pick(
  'setup',
  {
    'Keyboard_TypingSpeed.png': ['Typing test', '60 WPM at 100% accuracy.'],
    'Internet_SpeedTestResult.net_result_18732020091': ['Internet speed test', '287.68 Mbps down, 296.82 Mbps up, 10 ms ping.'],
  },
  'Setup',
)

export const totals = (() => {
  const all = collections.flatMap((c) => c.items)
  const unique = new Set(all.map((item) => item.src))
  return {
    pieces: unique.size,
    videos: all.filter((item) => item.type === 'video').length,
    clients: collections.length,
  }
})()
