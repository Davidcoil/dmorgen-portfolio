/* ============================================================================
 * English dictionary. Mirrors he.ts key for key (the Dictionary type enforces it).
 * Copy: DMORGEN_CREATIVE_PLAYBOOK_V3.md, verbatim. Small interface labels are ours.
 * Client messages were written in Hebrew; the page says they are translations.
 * ========================================================================== */

import type { Dictionary } from "./he";

export const en: Dictionary = {
  meta: {
    siteName: "David Morgenstern",
    title: "David Morgenstern | Portrait, Family, Event & Branding Photography",
    description:
      "David Morgenstern photographs people, families, events and businesses. Explore selected work, photography options and booking details.",
  },
  seo: {
    galleriesTitle: "Photography Portfolio | David Morgenstern",
    galleriesDescription:
      "Selected work by David Morgenstern: personal portraits, families, events, branding and business photography.",
    aboutTitle: "About David Morgenstern | Photography & People",
    aboutDescription:
      "David Morgenstern was interested in people long before he was interested in cameras. A little about him, and what people he has photographed wrote.",
    contactTitle: "Book a Shoot | David Morgenstern",
    contactDescription:
      "Choose a kind of shoot, add a date and place if you have them, and your request goes straight to David. You can also just ask.",
    clientAreaTitle: "Client Area | David Morgenstern",
  },
  nav: {
    label: "Main navigation",
    skip: "Skip to content",
    menu: "Menu",
    shoots: "Photography",
    galleries: "Portfolio",
    about: "About",
    book: "Book a shoot",
    clientArea: "Client area",
    contact: "Contact",
  },
  hero: {
    title: "I make people photogenic.",
    lead: "I love looking at people, getting an idea and turning it into a photograph. See for yourself.",
    book: "Book a shoot",
    work: "Explore the work",
    direct: ["Where to stand", "how to move", "whose eyes to look into"],
  },
  work: {
    idea: "I've got an idea.",
    come: "Come over here for a second.",
    all: "View portfolio",
    credit: "All photographs on this site: David Morgenstern",
  },
  shoots: {
    title: "What would you love to photograph?",
    more: "Explore",
    items: [
      {
        slug: "personal",
        kind: "Personal portraits",
        title: "Photos of you, for you.",
        line: "No special occasion required.",
        want: "personal portraits",
      },
      {
        slug: "family",
        kind: "Family",
        title: "Everyone together in one great photograph.",
        line: "And plenty of what happens when you're together.",
        want: "family portraits",
      },
      {
        slug: "branding",
        kind: "Personal branding",
        title: "Meet me.",
        line: "Portraits for people who want to be seen and known for what they do.",
        want: "personal branding photography",
      },
      {
        slug: "events",
        kind: "Events",
        title: "All your people in one place.",
        line: "Some days deserve a really good photographer.",
        want: "event photography",
      },
      {
        slug: "business",
        kind: "Business photography",
        title: "Your business, in pictures.",
        line: "Your people, your work and what you want customers to see.",
        want: "business photography",
      },
    ],
  },
  aboutShort: {
    title: "I really enjoy directing people in a photograph.",
    paragraphs: [
      "Where to stand, how to move, whose eyes to look into. I see what works, give direction and adjust as we go. Sometimes I have an idea before I've even taken out my camera. Sometimes someone does something so lovely that the last thing I want is to interrupt.",
      "That's a big part of what makes photography fun for me.",
    ],
    more: "About me",
    imageAlt: "David Morgenstern laughing while taking a photograph, outdoors, trees behind him",
  },
  voices: {
    title: "I didn't write this part.",
    more: "More messages",
    translated: "Translated from Hebrew",
    items: [
      {
        quote:
          "Four Bar Mitzvahs in our family. Besides a photographer of the highest level, we got to know an amazing person. Everyone who sees the albums is moved by their beauty and asks who the photographer is.",
        who: "The S. family, Netanya",
      },
      {
        quote:
          "We've done several events and never met a photographer like you. The album is perfect, everything stylish and at a high level. We can't stop leafing through it.",
        who: "Tzipi, after a Bar Mitzvah",
      },
      {
        quote: "Your gentleness and consideration in the craft of photography cannot be priced in money.",
        who: "Azriel",
      },
      {
        quote: "The album is amazing. You are very talented. You'll be the photographer for all our family events.",
        who: "Ofra",
      },
      {
        quote:
          "A lovely, thoughtful album, beautiful photos taken with a master's hand and the utmost attention. I appreciate the personal attitude and the patience with the delays on our side.",
        who: "Yehudit",
      },
      {
        quote:
          "Thank you for the special investment and the patience with a smile. For the professionalism and thoroughness down to the last detail.",
        who: "Shani",
      },
      {
        quote:
          "The pictures are stunning! I don't know how I will be able to choose photos for an album, they are all so good.",
        who: "Shani, in the original English",
      },
      {
        quote: "The album is insane. Service and reliability above and beyond.",
        who: "P., 2023",
      },
    ],
  },
  closing: {
    title: "Let's make some photographs.",
    text: "Choose the kind of shoot you're after. You'll see the important details before booking.",
    book: "Choose a shoot",
    ask: "I have a question",
    whatsapp: "Hi David, I have a question about a shoot.",
  },
  booking: {
    who: "David Morgenstern",
    close: "Close this window",
    back: "Back",
    next: "Next",
    toMessage: "See the message",
    send: "Send",
    sending: "Sending",
    done: "Done",
    optional: "optional",
    pickTitle: "Choose a shoot",
    pickHint: "This is a request, with nothing to pay. You'll see the details and the price before booking.",
    pickError: "Choose one of the options.",
    swap: "Change shoot",
    whenTitle: "Date and location",
    whenHint: "Not settled yet? Skip this and carry on.",
    date: "Date",
    place: "Location",
    note: "Who is being photographed, and what would you like?",
    contactTitle: "Your details",
    contactHint: "So I can get back to you.",
    name: "Name",
    phone: "Phone",
    nameError: "Your name is missing.",
    phoneError: "The phone number doesn't look complete. Please check it.",
    messageTitle: "This is how your message to me will look",
    messageHint: "You can change any word before sending.",
    messageLabel: "Your message to David",
    sameOnWhatsapp: "Send the same text on WhatsApp",
    privacyNote: "The message reaches only me.",
    privacy: "Privacy policy",
    msgHello: "Hi David, this is {text}.",
    msgWant: "I'd like to hear more about {text}.",
    msgDate: "Date: {text}",
    msgPlace: "Location: {text}",
    msgPhone: "My phone: {text}",
    sentTitle: "We've received your request.",
    sentText:
      "I'll get back to you with the details and the price. Until then nothing is booked and there's nothing to pay.",
    continueWhatsapp: "Continue on WhatsApp",
    fallbackTitle: "One more small step",
    fallbackText: "The message didn't reach me from the site. Tap to send it to me on WhatsApp, or just call.",
    sendWhatsapp: "Send on WhatsApp",
    callLabel: "Call:",
  },
  galleries: {
    title: "See it in the pictures",
    subtitle:
      "Pick the type of photography you are interested in. There is plenty I could explain, but this is a better place to look at pictures.",
    backToGalleries: "Back to all work",
    closePreview: "Close preview",
    prevImage: "Previous image",
    nextImage: "Next image",
    categories: {
      portraits: {
        title: "Personal portraits",
        metaTitle: "Personal Portrait Photography | David Morgenstern",
        description: "Photos of you, for you. No special occasion required.",
        headline: "Get some photographs of yourself.",
        lead: "",
        paragraphs: [
          "No need to wait for a birthday, a new job or a special occasion. Sometimes you just want really good photographs of yourself.",
          "I like to get to know a little about the person in front of me: what suits them, what they're interested in and what kinds of photographs they love. Then I take the lead. I'll direct the shoot, change ideas when I see something interesting and work towards the photographs we've come to make, within the scope we've agreed on.",
        ],
        book: "personal",
        cta: "Choose a date",
        sections: [
          {
            id: "ideas",
            title: "What would you love to see in your photographs?",
            paragraphs: [
              "Something elegant, perhaps. Colour, movement or a black-and-white portrait. Maybe you haven't decided yet. We can work it out together.",
            ],
            book: "",
            cta: "",
          },
          {
            id: "included",
            title: "What's included",
            paragraphs: [
              "A personal photography session with direction throughout, followed by digital delivery of the selected, edited images. I don't work to a limit on the number of photographs I take. The images you receive are selected and edited from the shoot.",
            ],
            book: "personal",
            cta: "Choose a date",
          },
        ],
      },
      family: {
        title: "Family",
        metaTitle: "Family Photography | David Morgenstern",
        description: "Everyone together in one great photograph. And plenty of what happens when you're together.",
        headline: "Look at the lovely people you have around you.",
        lead: "",
        paragraphs: [
          "There's the photograph everyone wants on the wall. And then there are the photographs of laughter, movement and the relationships between you, the ones you might not even have known you wanted.",
          "I love making both. I know how to arrange large families, lead a shoot and move between a carefully composed photograph and something more spontaneous. Every family brings something different, and that's what makes it interesting.",
        ],
        book: "family",
        cta: "Book family portraits",
        sections: [
          {
            id: "bring",
            title: "Bring your people.",
            paragraphs: [
              "We'll choose the shoot to suit your group and location. You'll see the practical details, price and what you receive before booking.",
            ],
            book: "family",
            cta: "Book family portraits",
          },
        ],
      },
      events: {
        title: "Events",
        metaTitle: "Event Photography | David Morgenstern",
        description: "All your people in one place. Some days deserve a really good photographer.",
        headline: "This day. These people.",
        lead: "",
        paragraphs: [
          "Some days bring the people who matter most to you into one place. I want you to enjoy them, and to have wonderful photographs of them and everything that happened between you.",
          "I love the combination: portraits I can direct and create, and photographs of moments that unfold on their own. Either way, I want to know who your people are and what's important to you in the photographs.",
        ],
        book: "events",
        cta: "Check your date",
        sections: [],
      },
      business: {
        title: "Branding & business",
        metaTitle: "Personal Branding Photography | David Morgenstern",
        description:
          "Portraits for people who want to be seen and known for what they do. And for businesses: your people, your work and what you want customers to see.",
        headline: "Give people a face to recognise.",
        lead: "You have something worth being known for. Now let's photograph it.",
        paragraphs: [
          "I love photographing people who do interesting things: people with a profession, a business, an idea and a personality. Before we shoot, I want to know where the images will appear, who will see them and what you want them to discover about you.",
          "Then we can create portraits that give people a sense of who they're dealing with.",
        ],
        book: "branding",
        cta: "Book personal branding photography",
        sections: [
          {
            id: "business",
            title: "What would you like people to see in your business?",
            paragraphs: [
              "The people behind it? The work? The product? The place where it all happens?",
              "I want to know what the photographs are for, so we make images you actually want to use. Portraits, team photographs, conference and event coverage, and imagery for your content, depending on the project.",
            ],
            book: "business",
            cta: "Request a quote",
          },
        ],
      },
    },
  },
  about: {
    title: "Before I was interested in cameras, I was interested in people.",
    imageAlt: "David Morgenstern, smiling, in round glasses",
    paragraphs: [
      "As a teenager I read books about body language. I could spend a long time observing people, trying to understand what they felt, what made them laugh and how they reacted to one another. That interested me long before I knew what to do with a professional camera.",
      "When I started working in photography, I found an excellent use for it. Suddenly I could create something with people, give them direction, see what happened when I changed a small thing and photograph the result.",
      "I've been photographing people for years, and that's still the part that excites me. Meeting different people and discovering what we can make together. I also love design, ideas, technology and the clever things we can do with it. Curiosity is probably my most consistent hobby.",
      "And one of my favourite compliments is when people who work in photography and design themselves choose to have me photograph them.",
    ],
    work: "Explore the work",
    book: "Book a shoot",
  },
  contact: {
    title: "What would you love to photograph?",
    subtitle: "Choose a kind of shoot, and your request comes straight to me.",
    direct: {
      title: "I have a question",
      phoneLabel: "Phone",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      whatsappValue: "Open WhatsApp chat",
    },
  },
  clientGallery: {
    eyebrow: "Client area",
    title: "Your photos",
    subtitle: "Open your private gallery here and follow the instructions there.",
    openInNewTab: "Open client area",
    newSiteNote: "This opens a separate website.",
  },
  footer: {
    rights: "All rights reserved",
    place: ". Based in Israel",
    privacy: "Privacy policy",
    whatsapp: "WhatsApp",
  },
  chat: {
    fabLabel: "Open chat with David's assistant",
    closeLabel: "Close chat",
    title: "David's Assistant",
    online: "Answers here, David gets back to you",
    inputPlaceholder: "Type a message",
    sendLabel: "Send",
    welcome:
      "Hi, I'm David's assistant on the site. Ask me about the kinds of shoots and how to book. And if you type a phone number here, I'll pass it on to David.",
    quickReplies: [
      { label: "Personal portraits", intent: "portraits" },
      { label: "Family", intent: "family" },
      { label: "An event", intent: "events" },
      { label: "How do I book?", intent: "booking" },
    ],
    sendNumber: "Send my number to David",
    numberSent: "David has your number. He'll get back to you soon.",
    numberFailed: "I couldn't pass on the number. You can message David on WhatsApp or call him.",
  },
  faq: {
    title: "Questions",
    items: [
      { q: "Do I need to know how to pose?", a: "No. I'll give you direction throughout the shoot." },
      {
        q: "How many photographs will I receive?",
        a: "I don't work to a fixed shot count. After the shoot, suitable images are selected and edited for delivery. Your offer explains what's included.",
      },
      {
        q: "Who will photograph me?",
        a: "Your photographer is identified before booking. When you book a shoot with David, David is your photographer unless explicitly agreed otherwise.",
      },
      {
        q: "Where does the shoot take place?",
        a: "It depends on the shoot and the offer. You'll be able to see or agree on location options before payment.",
      },
      {
        q: "What should I wear?",
        a: "You can share photographs or ideas beforehand and make a choice that suits the shoot.",
      },
      { q: "When will I get my photographs?", a: "Delivery timing is stated in your booking details." },
      {
        q: "Can I reschedule or cancel?",
        a: "Rescheduling and cancellation terms are shown before payment and in your booking confirmation.",
      },
    ],
  },
};
