export interface GoogleReview {
  id: string;
  reviewerName: string;
  initials: string;
  rating: number;
  source: string;
  quote: string;
}

export const SERVICE_OPTIONS = [
  'Social Media Marketing',
  'Performance Marketing',
  'Search Engine Optimisation',
  'Website Development',
  'Branding & Creative Design',
  'Complete Marketing Services',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const SERVICE_BUDGET_OPTIONS: Record<ServiceOption, readonly string[]> = {
  'Performance Marketing': [
    '₹30,000 – ₹50,000',
    '₹50,000 – ₹75,000',
    '₹75,000+',
  ],
  'Social Media Marketing': [
    '₹50,000 – ₹80,000',
    '₹80,000 – ₹1,00,000',
    '₹1,00,000+',
  ],
  'Search Engine Optimisation': [
    '₹30,000 – ₹50,000',
    '₹50,000 – ₹75,000',
    '₹75,000+',
  ],
  'Website Development': [
    '₹15,000 – ₹30,000',
    '₹30,000 – ₹50,000',
    '₹50,000+',
  ],
  'Branding & Creative Design': [
    '₹30,000 – ₹50,000',
    '₹50,000 – ₹75,000',
    '₹75,000+',
  ],
  'Complete Marketing Services': [
    '₹1,00,000 – ₹1,50,000',
    '₹1,50,000 – ₹2,00,000',
    '₹2,00,000+',
  ],
};

export const TRUST_INDICATORS = [
  {
    value: '100',
    suffix: '+',
    label: 'Businesses Grown',
  },
  {
    value: '20',
    suffix: '+',
    label: 'In-house Specialists',
  },
  {
    value: '4.4',
    suffix: '★',
    label: 'Google Rating',
  },
] as const;

/**
 * Authentic verbatim client reviews sourced from Creative Monk's verified Google Business Profile.
 */
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'ashpreet-k',
    reviewerName: 'Ashpreet K.',
    initials: 'AK',
    rating: 5,
    source: 'Google Review',
    quote:
      "Creative Monk is an exceptional digital agency! Their team is highly skilled and dedicated to delivering top-notch results. From website design to digital marketing, they go above and beyond to meet their clients' needs. I highly recommend Creative Monk for anyone looking for professional and creative digital solutions.",
  },
  {
    id: 'kanika-s',
    reviewerName: 'Kanika S.',
    initials: 'KS',
    rating: 5,
    source: 'Google Review',
    quote:
      'Creative Monk is the go-to team for digital marketing! Their strategies are result-driven and tailored to your business goals. Truly the best digital marketing company in Zirakpur, delivering great ROI and consistent growth. Highly recommend Creative Monk for any digital success!',
  },
  {
    id: 'simranjit-s',
    reviewerName: 'Simranjit S.',
    initials: 'SS',
    rating: 5,
    source: 'Google Review',
    quote:
      'Thank you Creative Monk and team especially Sahil. I must commend the entire team for their exceptional work in meeting the project deadline. Despite the challenges and tight schedule, they managed to deliver outstanding results within the specified timeframe. This level of commitment and efficiency is truly commendable.',
  },
  {
    id: 'sachin-d',
    reviewerName: 'Sachin D.',
    initials: 'SD',
    rating: 5,
    source: 'Google Review',
    quote:
      'I had a wonderful experience working with Creative Monk - best digital marketing agency in Zirakpur. Their team provided exceptional service and delivered creative solutions that exceeded my expectations. I highly recommend Creative Monk to anyone looking for top-notch marketing and design services.',
  },
  {
    id: 'sahil-s',
    reviewerName: 'Sahil S.',
    initials: 'SS',
    rating: 5,
    source: 'Google Review',
    quote:
      "It's been a pleasure working with Creative Monk. Hands-on, focused, prompt team always ready to support you. The efforts put in to understand the client's business and suggesting tailor made solutions are probably the key to the unparalleled services provided by CM. Highly recommended!",
  },
  {
    id: 'rebecca-w',
    reviewerName: 'Rebecca W.',
    initials: 'RW',
    rating: 5,
    source: 'Google Review',
    quote:
      'I was stuck on how to fix a recurring payment and was tearing my hair out. Creative Monk (Sahil) saw my frustration and set up a time to take me through what I had done wrong and had the issue fixed in a matter of minutes! I would highly recommend Creative Monk!',
  },
];

export const CONTACT_INFO = {
  websiteUrl: 'https://thecreativemonk.in/',
  email: 'info@thecreativemonk.in',
  phoneDisplay: '+91 94634 45566',
  phoneHref: 'tel:+919463445566',
  googleProfileUrl: 'https://share.google/zLEiPCeADp2MP9FlV',
  googleReviewUrl: 'https://g.page/r/CQIi_whnhyCcEAE/review',
  address: 'Office 11-12, 9th Floor, Sushma Infinium, Zirakpur, Punjab 140603',
  location: 'Chandigarh, India',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/thecreativemonk/' },
    { label: 'Facebook', href: 'https://www.facebook.com/thecreativemonk/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@thecreativemonk' },
    { label: 'Google Reviews', href: 'https://share.google/zLEiPCeADp2MP9FlV' },
  ],
} as const;
