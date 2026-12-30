import { BRAND_STORY_CONTENT } from './brandStory'
import { FEATURED_COLLECTIONS_CONTENT, BRAND } from '../constants/siteContent'

export const ABOUT_HERO = {
  eyebrow: `About ${BRAND.name} / ${BRAND.tagline}`,
  titleLead: 'DESIGNED FOR',
  titleAccent: 'EVERYDAY MOVEMENT.',
  intro:
    'VELORA is an international modern streetwear label created for men and women who value clean silhouettes, everyday comfort, and thoughtful design without luxury markups.',
  metaLabel: 'MEN & WOMEN / INTERNATIONAL',
}

export const ABOUT_VISION_MISSION = [
  {
    id: 'vision',
    index: '01',
    label: 'OUR VISION',
    heading: 'MAKE GREAT STYLE FEEL EFFORTLESS EVERYWHERE.',
    copy: 'We envision wardrobes built around fewer, sharper essentials—versatile pieces that pair naturally across seasons and adapt seamlessly to everyday life across international cities.',
  },
  {
    id: 'mission',
    index: '02',
    label: 'OUR MISSION',
    heading: 'ELEVATE DAILY STAPLES THROUGH MODERN DESIGN.',
    copy: BRAND_STORY_CONTENT.description,
  },
]

export const ABOUT_PHILOSOPHY = {
  eyebrow: 'Philosophy & Core Values',
  heading: 'BUILT AROUND HOW YOU ACTUALLY DRESS.',
  quote:
    'Style does not need excess noise to stand out—proportion, texture, and confidence carry the look.',
  values: [
    {
      index: '01',
      title: 'Modern Streetwear Proportion',
      description:
        'Relaxed shoulders, clean straight legs, and balanced cropped cuts create an intentional silhouette that layers effortlessly.',
    },
    {
      index: '02',
      title: 'Everyday Comfort First',
      description:
        'From substantial cotton jersey tees to structured fleece and denim, every piece is designed to feel wearable all day.',
    },
    {
      index: '03',
      title: 'Versatile Men & Women Edits',
      description:
        'Cohesive monochrome and warm-ivory palettes make mixing, matching, and building a daily uniform straightforward.',
    },
    {
      index: '04',
      title: 'Accessible Quality',
      description:
        'Thoughtful fabric weight, clean stitching details, and refined matte finishes made accessible for everyday rotation.',
    },
  ],
}

export const ABOUT_EDITORIAL = {
  eyebrow: 'Editorial Perspective',
  heading: 'THE VELORA VISUAL LANGUAGE.',
  subtitle:
    'Architectural framing, grounded neutral tones, and crisp contrast—streetwear essentials photographed as they are meant to be worn.',
  mainAlt: BRAND_STORY_CONTENT.imageAlt,
  mainCaption: '01 / Shared Silhouettes in Charcoal & Warm Ivory',
  menAlt: FEATURED_COLLECTIONS_CONTENT.collections[0].imageAlt,
  menCaption: "02 / Men's Collection — Structured Layers & Relaxed Denim",
  womenAlt: FEATURED_COLLECTIONS_CONTENT.collections[1].imageAlt,
  womenCaption: "03 / Women's Collection — Effortless Everyday Fluidity",
}

export const ABOUT_POSITIONING = {
  eyebrow: 'Affordable Premium',
  headingLead: 'ELEVATED QUALITY.',
  headingAccent: 'HONEST VALUE.',
  copy: 'True modern essentials sit in the balance between considered design and fair everyday pricing. By focusing directly on refined silhouettes, dependable fabrics, and timeless essentials instead of inflated seasonal hype, VELORA delivers a premium wardrobe feel that stays approachable.',
  pillars: [
    {
      label: 'FOCUS ON ESSENTIALS',
      title: 'Timeless Core Wardrobe',
      text: 'Tees, overshirts, denim, hoodies, and dresses designed for repeated wear rather than fleeting novelty.',
    },
    {
      label: 'CONSIDERED MATERIALS',
      title: 'Substantial Hand-Feel',
      text: 'Prioritizing heavyweight cotton jerseys, compact poplin, fleece, and structured denim built for clean drape.',
    },
    {
      label: 'APPROACHABLE PRICING',
      title: 'Fair Everyday Access',
      text: 'Accessible USD pricing across our core line so elevated streetwear fits into everyday budgets.',
    },
  ],
}

export const ABOUT_CTA = {
  eyebrow: 'Explore VELORA',
  heading: 'READY TO FIND YOUR EVERYDAY ESSENTIALS?',
  copy: 'Browse our curated Men’s and Women’s collections or explore our newest arrivals.',
  primaryLabel: 'SHOP NOW',
  secondaryLabel: 'SHOP WOMEN',
  tertiaryLabel: 'NEW ARRIVALS',
}
