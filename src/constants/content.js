/**
 * content.js — Original website content, extracted verbatim.
 *
 * Rules:
 *  - Do NOT rewrite, shorten, or paraphrase any string.
 *  - Do NOT add content that is not on the original website.
 *  - Spelling quirks in the original ("Guaranted", "Momento") are preserved
 *    intentionally — these are the client's words.
 *  - Hindi text is preserved exactly.
 */

// ─── Site Meta ────────────────────────────────────────────────────────────
export const META = {
  pageTitle:   'Meri Kitab Meri Kahani',
  season:      'Season - 12',
  hostMobileSeason: 'Season - 11',
  eventName:   'मेरी किताब मेरी कहानी',
  tagline:     'The Magic Of Writing',
  subTagline:  '21 दिन 21 लेखक — एक रोचक किताबी मेला',
  organiser:   'Adhyyan Books',
  host:        'Ms. Shalini Soni',
  hostTitle:   'Award-Winning Host',
  slotsLeft:   '11',
  price:       'Rs. 12500/- +GST Only',
  priceAlt:    'Rs. 12500/- Only',          // shown in the second pricing block
  totalValue:  'Rs 30,000',                 // crossed-out original value shown
}

// ─── Hero / Opening Section ───────────────────────────────────────────────
export const HERO = {
  headline:    'Are You An Aspiring Author?',
  subheadline: "Build Your Author Brand & Promote Your Book With One Of India's Favourite Author Event",
  eventIntro:  'मेरी किताब मेरी कहानी - The Magic Of Writing',
  description: 'Join an elite group of authors in an exciting, prestigious event that showcases your work and boosts your visibility.',
  sectionCta:  'Event Highlights & Benefits',
}

// ─── Urgency / Scarcity Strips ────────────────────────────────────────────
export const URGENCY = {
  slotsMessage: 'Only 11 Slots Left...',
  midPageCta1:  'WE ONLY HAVE 11 SLOTS REMAINING',
  midPageCta2:  'BOOK YOUR SLOT NOW!',
}

// ─── Benefits (7 participation benefits) ─────────────────────────────────
export const BENEFITS = [
  {
    id:          'benefit-1',
    label:       'PARTICIPATION BENEFIT #1',
    title:       'PERSONAL AUTHOR INTERVIEW',
    description: 'Engage in a one-on-one interview to share your story and insights with our audience.',
    value:       '(Total Value: Rs 5,000)',
    summaryValue: '(Rs.10,000 Value)',   // value shown in the final summary stack
  },
  {
    id:          'benefit-2',
    label:       'PARTICIPATION BENEFIT #2',
    title:       'GUARANTEED 10K+ VIEWS',
    description: 'Ensure your content gets the attention it deserves with a guaranteed 10k+ views.',
    value:       '(Total Value: Rs 5,000)',
    summaryValue: '(Rs.2,500 Value)',
  },
  {
    id:          'benefit-3',
    label:       'PARTICIPATION BENEFIT #3',
    title:       'EVENT PROMOTION ON OUR SOCIAL MEDIA',
    description: 'Your participation will be highlighted across our social media platforms, increasing your reach and visibility.',
    value:       '(Total Value: Rs 1500)',
    summaryValue: '(Rs.1,500 Value)',
  },
  {
    id:          'benefit-4',
    label:       'PARTICIPATION BENEFIT #4',
    title:       'YOUR INTERVIEW WILL BE CONDUCTED & MANAGED BY AN AWARD WINNING HOST',
    description: 'Experience a professional and engaging interview led by our distinguished host.',
    value:       null,                   // no individual value shown for this benefit
    summaryValue: '(Rs.5,000 Value)',
    hostedBy:    'Ms. Shalini Soni',
  },
  {
    id:          'benefit-5',
    label:       'PARTICIPATION BENEFIT #5',
    title:       'PROMOTION OF YOUR BOOK',
    description: 'Boost your book sales with direct promotion of your Amazon link to a targeted audience.',
    value:       '(Total Value: Rs 1500)',
    summaryValue: '(Value: Rs. 2,500)',
  },
  {
    id:          'benefit-6',
    label:       'PARTICIPATION BENEFIT #6',
    title:       'CERTIFICATE OF PARTICIPATION',
    description: 'Receive a certificate recognizing your valuable participation in this prestigious event.',
    value:       '(Total Value: Rs 1500)',
    summaryValue: '(Value: Rs. 3,500)',
  },
  {
    id:          'benefit-7',
    label:       'PARTICIPATION BENEFIT #7',
    title:       'MOMENTO OF PARTICIPATION',
    description: 'Take home a special memento to remember your participation and contribution.',
    value:       '(Total Value: Rs 1500)',
    summaryValue: '(Value: Rs 5,000)',
  },
]

// ─── How to Apply ─────────────────────────────────────────────────────────
export const HOW_TO_APPLY = {
  eyebrow:  'Invitation for Aspiring Authors',
  heading:  'How to Apply?',
  steps: [
    {
      step:  'Step 1:',
      text:  'Click the "Yes! I Want to Participate" Button at the bottom of the page.',
    },
    {
      step:  'Step 2:',
      text:  'Fill out the application form with your details.',
    },
    {
      step:  'Step 3:',
      text:  'Pay The Participation Fees',
    },
  ],
}

// ─── Previous Seasons Section ──────────────────────────────────────────────
export const PREVIOUS_SEASONS = {
  heading: 'Highlighting Our Previous Seasons',
  /**
   * Trailer order verified on the original page.
   * Labels identify the unlabeled players for assistive technology.
   */
  seasons: [
    { label: 'Season 1',  videoKey: 'season1Trailer' },
    { label: 'Season 2',  videoKey: 'season2Trailer' },
    { label: 'Season 3',  videoKey: 'season3Trailer' },
    { label: 'Season 4',  videoKey: 'season4Trailer' },
    { label: 'Season 5',  videoKey: 'season5Trailer' },
    { label: 'Season 11', videoKey: 'season11Trailer', previewAt: 7 },
  ],
}

// ─── Summary / Value Stack (bottom section) ───────────────────────────────
export const SUMMARY = {
  scrollHook:   'Did You Scroll All The Way Down',
  heading:      "HERE'S EVERYTHING YOU GET TODAY",
  subheading:   'When You Participate in this Incredible Event Right Now!',

  /**
   * Benefits list as displayed in the final summary section.
   * Text and values are exactly as on the original page.
   */
  benefitLines: [
    'BENEFIT #1: Personal Author Interview (Rs.10,000 Value)',
    'BENEFIT #2: Guaranted 10k+ Views (Rs.2,500 Value)',
    'BENEFIT #3 : Event Promotion on our social media (Rs.1,500 Value)',
    'BENEFIT #4: An Award Winning Host who will Manage the Event (Rs.5,000 Value)',
    'BENEFIT #5: Promotion of the Amazon Link of your Book during the Event (Value: Rs. 2,500)',
    'BENEFIT #6 : Certificate of Participation (Value: Rs. 3,500)',
    'BENEFIT #7 : Momento of Participation (Value: Rs 5,000)',
  ],

  totalValueLabel:   'Total Value:',
  totalValueCrossed: 'Rs 30,000',    // shown with strikethrough on the page
  slotsUrgency:      'ONLY 11 SLOTS REMAINING NOW!',
  price:             'Rs. 12500/- +GST Only',
  mobilePrice:       'Rs. 12500/- Only',
  ctaButton:         'YES! I WANT TO PARTICIPATE',
  urgencyNote:       'Slots Filling Up Fast...',

  countdownLabel: 'Enrollment Ends in...',
  // Countdown units as labelled on the original page
  countdownUnits: ['DAYS', 'HOURS', 'MINUTES', 'SECONDS'],
}

// ─── Registration Form ────────────────────────────────────────────────────
export const FORM = {
  heading:    'Fill in your details below & become a part of',
  subheading: '"Meri Kitab Meri Kahani" - Season 12',
  fields: [
    { name: 'first_name',              type: 'text',  placeholder: 'First name',                   required: true  },
    { name: 'email',                   type: 'email', placeholder: 'Email',                        required: true  },
    { name: 'phone_number',            type: 'tel',   placeholder: 'Phone number',                 required: true  },
    { name: 'are_you_a_published_author', type: 'text', placeholder: 'Are You a Published Author?', required: true  },
  ],
  submitButton: 'YES! TAKE ME IN!',
  /**
   * Phone field includes an international country-code selector.
   * Default country is India (+91).
   */
  phoneDefaultCountry: 'IN',
}

// ─── CTA Buttons (all occurrences on the page) ────────────────────────────
export const CTAS = {
  primary:   'YES! I WANT TO PARTICIPATE',   // appears twice as submit buttons
  secondary: 'YES! TAKE ME IN!',             // in the registration form
}
