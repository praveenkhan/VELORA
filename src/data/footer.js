export const FOOTER_BRAND = {
  name: 'VELORA',
  tagline: 'Everyday Style. Elevated.',
  description: 'Modern essentials designed for everyday confidence.',
}

export const FOOTER_COLUMNS = [
  {
    id: 'shop',
    heading: 'SHOP',
    links: [
      {
        id: 'footer-men',
        label: 'Men',
        href: '#men',
        targetId: 'men',
        navId: 'men',
      },
      {
        id: 'footer-women',
        label: 'Women',
        href: '#women',
        targetId: 'women',
        navId: 'women',
      },
      {
        id: 'footer-new-arrivals',
        label: 'New Arrivals',
        href: '#new-arrivals',
        targetId: 'new-arrivals',
        navId: 'new-arrivals',
      },
      {
        id: 'footer-best-sellers',
        label: 'Best Sellers',
        href: '#best-sellers',
        targetId: 'best-sellers',
      },
    ],
  },
  {
    id: 'help',
    heading: 'HELP',
    links: [
      {
        id: 'footer-contact',
        label: 'Contact Us',
        href: '/contact',
        targetId: 'contact',
      },
      { id: 'footer-faqs', label: 'FAQs', href: '#faqs' },
      {
        id: 'footer-shipping',
        label: 'Shipping & Returns',
        href: '#shipping-returns',
      },
      { id: 'footer-size-guide', label: 'Size Guide', href: '#size-guide' },
    ],
  },
  {
    id: 'about',
    heading: 'ABOUT',
    links: [
      {
        id: 'footer-our-story',
        label: 'Our Story',
        href: '/about',
        targetId: 'about',
      },
      {
        id: 'footer-privacy',
        label: 'Privacy Policy',
        href: '#privacy-policy',
      },
      {
        id: 'footer-terms',
        label: 'Terms & Conditions',
        href: '#terms-and-conditions',
      },
    ],
  },
]

export const FOOTER_SOCIAL = {
  heading: 'SOCIAL',
  links: [
    { id: 'instagram', label: 'Instagram', href: '#instagram' },
    { id: 'facebook', label: 'Facebook', href: '#facebook' },
    { id: 'pinterest', label: 'Pinterest', href: '#pinterest' },
  ],
}

export const FOOTER_BOTTOM = {
  copyright: 'Copyright © 2026 VELORA. All rights reserved.',
  countries: [
    { value: 'US', label: 'US' },
    { value: 'UK', label: 'UK' },
    { value: 'Europe', label: 'Europe' },
  ],
  currencies: [
    { value: 'USD', label: 'USD' },
    { value: 'GBP', label: 'GBP' },
    { value: 'EUR', label: 'EUR' },
  ],
}
