// SCALESY — Privacy Policy and Terms.
//
// Deliberately NOT in the content sheet: these are legal notices, not marketing
// copy, and they must not be editable by anyone editing headlines. They also
// have to stay factually true about what the site actually does — every claim
// below is checkable against the code:
//
//   - the booking form posts to Google Forms      → src/data/bookingForm.ts
//   - attribution fields are sent with it         → attribution() in the same file
//   - GA4 loads only when VITE_GA_ID is set       → index.html
//   - theme choice is stored locally              → index.html + ThemeProvider
//   - the CTA dismissal is per-session            → src/components/StickyCTA.tsx
//
// If any of those change, change the matching clause here in the same commit.
import { contact } from './contact';

export interface LegalSection {
  heading: string;
  /** Each string is one paragraph. */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  list?: string[];
}

export interface LegalDocument {
  title: string;
  lead: string;
  updated: string;
  sections: LegalSection[];
}

/** Shown as "Last updated". Bump by hand when a clause materially changes. */
const UPDATED = '7 September 2026';

export const privacy: LegalDocument = {
  title: 'Privacy Policy',
  lead: `How Scalesy handles the information you share with us, and what you can ask us to do with it.`,
  updated: UPDATED,
  sections: [
    {
      heading: 'Who we are',
      body: [
        `Scalesy is an ${contact.descriptor.toLowerCase()} based in ${contact.location}. For anything in this policy, including a request to see or delete your data, write to ${contact.email}.`,
      ],
    },
    {
      heading: 'What we collect',
      body: [
        `We collect only what you choose to send us, plus a small amount of information about how the site is used.`,
      ],
      list: [
        `Details you type into the booking form: your name, email address, phone number, the service you are interested in, and your message.`,
        `How you reached us: the campaign tags in the link you followed (UTM parameters), the site that referred you if there was one, and the page you submitted the form from. We use this to understand which channels bring genuine enquiries.`,
        `Anonymous usage data, if analytics is enabled: pages viewed, approximate location by country or city, device and browser type, and which buttons are clicked. This is not linked to your name or email.`,
      ],
    },
    {
      heading: 'What we do not collect',
      body: [
        `We do not ask for or store payment details on this website. We do not sell, rent, or trade your information to anyone. We do not buy contact lists, and we do not add you to a mailing list from a form submission — there is no newsletter on this site.`,
      ],
    },
    {
      heading: 'How we use it',
      body: [
        `Enquiry details are used to reply to you, arrange a call, and prepare a proposal. If you become a client, they become part of our normal working records. If you do not, we keep the enquiry only as long as it is useful for follow-up.`,
        `Usage data is used in aggregate to see which pages and channels work, so we can improve the site. It is never used to identify you personally.`,
      ],
    },
    {
      heading: 'Who else sees it',
      body: [`Three services process data on our behalf. We do not share it with anyone else.`],
      list: [
        `Google Forms and Google Sheets — the booking form submits to a Google Form, and the responses are stored in a private Google Sheet only we can open.`,
        `Google Analytics — if enabled, it records anonymous usage data using cookies. You can opt out with Google's browser add-on, or by using any tracker blocker.`,
        `GitHub Pages — hosts the site, and like any web host keeps standard server logs.`,
      ],
    },
    {
      heading: 'What is stored on your device',
      body: [
        `The site stores two small preferences in your own browser. Neither is sent to us or to anyone else, and neither identifies you.`,
      ],
      list: [
        `Your light or dark theme choice, so the site opens the way you left it.`,
        `Whether you dismissed the bottom call-to-action bar, which is forgotten when you close the tab.`,
        `If analytics is enabled, Google Analytics also sets its own cookies to tell repeat visits apart.`,
      ],
    },
    {
      heading: 'Your rights',
      body: [
        `Under India's Digital Personal Data Protection Act, 2023, you can ask us what personal data of yours we hold, ask us to correct it if it is wrong, ask us to delete it, and withdraw consent you have previously given.`,
        `Email ${contact.email} and we will action it within 30 days. There is no charge, and you do not have to give a reason.`,
      ],
    },
    {
      heading: 'Children',
      body: [
        `This site is for businesses, and is not directed at anyone under 18. We do not knowingly collect information from children. If you believe a child has sent us details, email us and we will delete them.`,
      ],
    },
    {
      heading: 'Changes to this policy',
      body: [
        `If we change what we collect or who processes it, we will update this page and the date above. Material changes will be described here rather than made quietly.`,
      ],
    },
  ],
};

export const terms: LegalDocument = {
  title: 'Terms of Use',
  lead: `The terms on which this website is provided. These cover the site itself — client work is governed by a separate written agreement.`,
  updated: UPDATED,
  sections: [
    {
      heading: 'Using this site',
      body: [
        `You are welcome to read, share and link to anything published here. You may not copy the site's text, design, or case study material to present as your own, or scrape it to train a model or build a competing service.`,
      ],
    },
    {
      heading: 'Results shown on this site',
      body: [
        `The figures in our case studies are real outcomes from real engagements, and are stated as they were recorded. They are not a prediction and not a promise.`,
        `Marketing results depend on your product, your market, your pricing, your budget, and how quickly you can act on what the work produces. Another business running the same campaign will not necessarily see the same numbers. Nothing on this site is a guarantee of any particular result, and no result described here should be read as one.`,
      ],
    },
    {
      heading: 'Enquiries are not an engagement',
      body: [
        `Submitting the booking form, or having a strategy call with us, does not create a contract or a client relationship. Work begins only when both sides have agreed scope, fees and timelines in writing.`,
      ],
    },
    {
      heading: 'Content and advice',
      body: [
        `Articles and guidance published here are general commentary, not advice tailored to your business. We keep them accurate, but we cannot promise they are complete or current, and we are not liable for decisions made on the strength of them alone.`,
      ],
    },
    {
      heading: 'Other people’s sites',
      body: [
        `Where we link out — to a client, a platform, or a source — we do not control what is on the other end and are not responsible for it.`,
      ],
    },
    {
      heading: 'Availability',
      body: [
        `We aim to keep the site up and correct, but it is provided as-is. We do not promise uninterrupted access, and we may change or remove any part of it without notice.`,
      ],
    },
    {
      heading: 'Trade marks',
      body: [
        `"Scalesy", the Scalesy mark, and the site's design are ours. Client and brand names appear as attribution for work we did, and remain the property of their owners.`,
      ],
    },
    {
      heading: 'Governing law',
      body: [
        `These terms are governed by the laws of India, and the courts at Chennai, Tamil Nadu have exclusive jurisdiction over any dispute arising from them.`,
      ],
    },
    {
      heading: 'Contact',
      body: [`Questions about these terms: ${contact.email}.`],
    },
  ],
};
