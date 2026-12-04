/* ============================================================================
 * English dictionary. Mirrors the Hebrew key structure exactly.
 * Offers structure (4 Dec 2026). Written in English, not translated.
 * No long dashes. No exclamation marks. No event photography.
 * ========================================================================== */

import type { Dictionary } from "./he";

export const en: Dictionary = {
  meta: {
    siteName: "David Morgenstern",
    title: "David Morgenstern | I make people photogenic and businesses in demand",
    description:
      "Personal portraits for people who don't like being photographed, couple and family sessions, and marketing for businesses. Jerusalem. Book directly online.",
  },
  seo: {
    galleriesTitle: "Photography Portfolio | David Morgenstern",
    galleriesDescription:
      "Portraits, families and work for businesses. People who didn't like being photographed, and came out looking good.",
    aboutTitle: "About David Morgenstern | Photography, Marketing and Advertising",
    aboutDescription:
      "David Morgenstern photographs people who don't like being photographed, and writes for businesses that want to be chosen.",
    contactTitle: "Book or Contact | David Morgenstern",
    contactDescription:
      "Pick a session, give 2 or 3 dates that work, and David gets back to you to confirm. You can also tell him about a business or a talk.",
    clientAreaTitle: "Client Area | David Morgenstern",
    sessionsTitle: "Personal, Couple and Family Sessions | David Morgenstern",
    sessionsDescription:
      "A personal session for people who don't like being photographed, from ₪2,400. See the photos on a screen while you shoot, and choose together. Couples and families, ₪4,000.",
    businessTitle: "Marketing and Advertising for Businesses | David Morgenstern",
    businessDescription:
      "Photos and words for freelancers, marketing and AI projects for businesses, and a talk for companies and communities on looking good in every photo.",
  },
  nav: {
    sessions: "Sessions",
    business: "Business",
    galleries: "Work",
    about: "About",
    clientArea: "Client Area",
    contact: "Contact",
    bookNow: "Book",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    eyebrow: "David Morgenstern · Photography, marketing and advertising",
    title: "I make people photogenic and businesses in demand.",
    subtitle: "Because everyone deserves to like what they see.",
    ctaPrimary: "What you can book",
    ctaSecondary: "For businesses",
    imageAlt: "Woman's portrait in soft light, photographed by David Morgenstern",
  },
  offers: {
    eyebrow: "What you can book",
    title: "Choose, book, show up.",
    note: "Prices include VAT.",
    items: [
      {
        slug: "photogenic",
        name: "Photogenic",
        tagline: "A personal session for people who don't like being photographed.",
        price: "₪2,400",
        includes: [
          "90 minutes on a weekday morning, at one regular spot in Jerusalem",
          "See the photos on a screen while we shoot",
          "Choose 12 together, edited and yours within a week",
          "Your photogenic guide: what works for you in photos, for life",
        ],
        cta: "Book",
      },
      {
        slug: "photogenic-plus",
        name: "Photogenic & In Demand",
        tagline: "For freelancers and professionals: the photos, and the words.",
        price: "₪3,900",
        includes: [
          "Everything in Photogenic",
          "A 20 minute conversation during the session about what you do and for whom",
          "An About text for your website and Google, plus a short line for WhatsApp and your profiles. I write them",
          "One round of edits. Everything delivered within 10 days",
        ],
        cta: "Book",
      },
      {
        slug: "family",
        name: "Couple or family",
        tagline: "The two of you, or parents and kids.",
        price: "₪4,000",
        includes: [
          "Up to 2 hours, at a place we choose together",
          "Up to 8 people",
          "Edited gallery within 10 days",
          "Only 2 dates a month",
        ],
        cta: "Book",
      },
    ],
  },
  home: {
    galleriesEyebrow: "Selected work",
    galleriesTitle: "People who didn't like being photographed",
    galleriesSubtitle: "Portraits, families and work for businesses.",
    galleriesCta: "See all work",
    howItWorks: {
      eyebrow: "How it works",
      title: "Three steps.",
      steps: [
        {
          title: "Choose and book",
          text: "Pick a session and give me 2 or 3 dates that work for you. I'll get back to you to confirm.",
        },
        {
          title: "Get photographed",
          text: "I'll guide you. You'll see yourself on the screen while we shoot.",
        },
        {
          title: "Receive",
          text: "The photos we chose together, edited, by the date in your booking.",
        },
      ],
    },
    corporate: {
      eyebrow: "For businesses",
      title: "A good business shouldn't stay a secret.",
      subtitle:
        "Before I picked up a camera, I worked in advertising. Today I help good businesses get noticed, earn trust and get chosen by more people.",
      services: [
        {
          title: "Make people stop.",
          text: "Photos, ads and content people want to look at.",
        },
        {
          title: "Make people want it.",
          text: "Messages that connect and get people to reach out.",
        },
        {
          title: "Make things work.",
          text: "AI systems and automations that save time and never miss an inquiry.",
        },
      ],
      ctaGallery: "What I do for businesses",
      ctaTalk: "Talk about your business",
      waMessage: "Hi David, I have a business and I'd like to talk.",
    },
    wall: {
      eyebrow: "Messages I've received",
      title: "This part isn't written by me.",
      subtitle:
        "A few notes from people I've photographed. Messages written in Hebrew are translated.",
      items: [
        {
          quote:
            "You managed to bridge a sensitivity we had with the girls, and with real skill you led us to the photo of the family hug. You didn't pounce, and you didn't panic, and you got it.",
          who: "A father",
          context: "after a family session",
        },
        {
          quote:
            "Your gentleness and consideration in the craft of photography cannot be priced in money.",
          who: "Azriel",
          context: "",
        },
        {
          quote:
            "Thank you for the special investment and the patience with a smile. For the professionalism and thoroughness down to the last detail.",
          who: "Shani",
          context: "",
        },
        {
          quote:
            "A lovely, thoughtful album, beautiful photos taken with a master's hand and the utmost attention. I appreciate the personal attitude and the patience with the delays on our side.",
          who: "Yehudit",
          context: "",
        },
      ],
    },
    aboutTeaser: {
      eyebrow: "Nice to meet you",
      title: "I'm David. I like people, and I like things to work.",
      text: "That's what I enjoy about photography: noticing what works for the person in front of me, knowing when to step in and when to step back, and making the small choices that shape the whole picture. I also love ideas, content and technology. But I always come back to a simple question: what works here, for these people?",
      cta: "A little more about me",
      imageAlt: "David Morgenstern, no camera in hand",
    },
    cta: {
      title: "Everyone deserves to look at a photo of themselves and feel good.",
      subtitle: "Pick a session, give me dates that work for you, and I'll get back to you.",
      primary: "Book",
      secondary: "Ask on WhatsApp",
    },
  },
  sessionsPage: {
    eyebrow: "Sessions",
    title: "You don't need to know how to pose.",
    titleLine2: "I need to know how to photograph you.",
    subtitle:
      "Not sure what to do with your hands? Don't like your smile? Always look strange in photos? That's what I'm here for.",
    divider: "Feeling good makes good photos.",
    guaranteeTitle: "And if you don't like how you look?",
    guaranteeText:
      "In a personal session, we shoot again, once, at no charge, within 14 days of receiving your photos.",
    faqTitle: "Questions",
  },
  businessPage: {
    eyebrow: "Marketing and advertising for businesses",
    title: "A good business shouldn't stay a secret.",
    subtitle:
      "I help good businesses get more attention, earn more trust and get chosen by more people.",
    soloTitle: "When the business is you",
    soloText:
      "Therapists, lawyers, consultants, coaches. Before people contact you, they want to see who they'll meet and understand what you do. One session gives you both.",
    projectsTitle: "Projects for businesses",
    projectsText: "I work with a few businesses at a time, on what moves their numbers.",
    projects: [
      {
        title: "Ads, emails and landing pages",
        text: "In the language your customers actually speak.",
      },
      {
        title: "Messaging for your sales team",
        text: "What to say, how to handle objections, and what to send after a call.",
      },
      {
        title: "AI systems that do part of the work",
        text: "For example, every inquiry on this website reaches me within seconds, with a reply already drafted. I built it for myself, and I build them for businesses.",
      },
    ],
    projectsCta: "Tell me about your business",
    groupsTitle: "For companies and communities",
    groupsText:
      "Photogenic in an Hour: a practical talk on looking good in every photo, from Zoom calls to profile pictures. Personal sessions for participants can be added.",
    groupsCta: "Ask about a talk",
  },
  galleries: {
    title: "See it in the pictures",
    subtitle:
      "Pick the type of photography you are interested in. There is plenty I could explain, but this is a better place to look at pictures.",
    viewFullGallery: "Open gallery",
    backToGalleries: "Back to all work",
    closePreview: "Close preview",
    prevImage: "Previous image",
    nextImage: "Next image",
    cta: {
      title: "Need photography like this?",
      subtitle: "Tell me the date, location and what matters to you. We'll see if it fits.",
      primary: "Share the details",
    },
    categories: {
      events: {
        title: "Events",
        metaTitle: "Event and Bar Mitzvah Photography | David Morgenstern",
        tagline: "Bar and Bat Mitzvahs | Brit ceremonies | Birthdays | Company events",
        description:
          "Bar and Bat Mitzvahs, brit ceremonies, birthdays and company events. Lots of people, lots happening at once. Knowing what to watch for matters.",
        intro:
          "At an event, people move, talk, celebrate and catch up. I can't be everywhere at once, so I find out in advance who matters and what you'd like to see in the pictures afterwards. Then I can focus on the work.",
        cta: "Ask about event photography",
      },
      family: {
        title: "Family & children",
        metaTitle: "Family and Children's Photography | David Morgenstern",
        tagline: "Family and children",
        description:
          "The photo where everyone looks at the camera, and the moments after they stop trying.",
        intro:
          "We all know how hard it can be to get everyone into one picture. I make sure we get that important family photo first, then we can move around, try different arrangements and let everyone loosen up. Nobody has to stand like a statue to look good.",
        cta: "Ask about family photos",
      },
      portraits: {
        title: "Portraits",
        metaTitle: "Portrait Photography | David Morgenstern",
        tagline: "Portraits and personal branding",
        description:
          "Being in front of a camera is not a test. I'll take care of direction, lighting and the photograph. You don't have to arrive knowing how to pose.",
        intro:
          "There are no unphotogenic people. Sometimes people simply haven't found a way they like seeing themselves in photos. That's where I come in: guiding, trying different light and angles, and making small changes until the pictures feel right.",
        cta: "Ask about a portrait",
      },
      business: {
        title: "Business photography",
        metaTitle: "Business Portraits and Event Photography | David Morgenstern",
        tagline: "Business portraits | Company events | Marketing images",
        description:
          "Professional portraits, company events and marketing images, made with their audience in mind.",
        intro:
          "I start with how the images will be used. Who will see them? Where will they appear? What should people understand? Once we know that, we can plan how to photograph the people, the space and the work happening there.",
        cta: "Ask about business photography",
      },
    },
  },
  about: {
    eyebrow: "Nice to meet you",
    title: "I'm David Morgenstern.",
    imageAlt: "David Morgenstern",
    paragraphs: [
      "I've been photographing people for years, and I still think carefully before every job about how to make the best photos I can. I like coming prepared: knowing who's involved, what matters to them, what the place is like and how to work with the light.",
      "Then I meet the actual people. Some are relaxed. Others are halfway through a stressful day and not exactly ready for pictures. I try to notice that quickly, adjust the pace and help. Sometimes a little direction is enough. Sometimes you have to help a happy moment happen before you can photograph it.",
      "I especially enjoy family photos and portraits, where you can see how much people's comfort changes the picture. I often say that feeling good leads to better photos. At events, there's also the responsibility to pay attention to what's happening and make room for the people and moments that matter.",
      "You can't know everything about the day in advance. I make plans, but I don't get attached to them. If we need to change location, shorten the walk or focus on the essential shots first, that's what I'll do. The point isn't to impress you with photography talk. It's to give you pictures you'll love.",
      "I also work with ideas, content and technology, and I enjoy finding better, simpler ways to get things done. Photography is one of the places those interests come together. It's also what you can book me for here.",
    ],
    values: [
      {
        title: "People, not poses",
        text: "I adapt my guidance to who's in front of me instead of expecting everyone to feel the same way about being photographed.",
      },
      {
        title: "A plan that leaves room for real life",
        text: "Prepare in advance, decide in the moment, and adjust when time, place or people surprise us.",
      },
      {
        title: "The important photos come first",
        text: "I focus on what you've booked the shoot to achieve. Once that's covered, we can try the extra ideas.",
      },
    ],
    ctaPrimary: "See the work",
    ctaSecondary: "Talk about a shoot",
  },
  contact: {
    title: "What would you like to book?",
    subtitle:
      "Pick a session and give me 2 or 3 dates that work for you, at least three weeks from today. Your details come straight to me, and I'll get back to you to confirm the date and payment.",
    form: {
      name: "Name",
      namePlaceholder: "What should I call you?",
      phone: "Phone",
      phonePlaceholder: "Best number to reach you",
      eventType: "What are you booking?",
      eventDate: "Your preferred date",
      message: "1 or 2 more dates, and anything important (optional)",
      messagePlaceholder: "Other dates, who's coming, tell me about your business...",
      submit: "Send",
      sending: "Sending...",
      note: "No payment yet. You pay once I've confirmed the date.",
      phoneInvalid: "Looks like the phone number is missing a digit.",
      sentTitle: "Got it, thank you.",
      sentText: "Your details are with me and I'll get back to you to confirm the date. Want to add something? You can continue on WhatsApp.",
      continueWhatsapp: "Continue on WhatsApp",
      fallbackTitle: "One more small step",
      fallbackText: "Tap the button to send me your details on WhatsApp, or just call.",
      sendWhatsapp: "Send on WhatsApp",
      callLabel: "Call:",
      eventTypes: [
        "Photogenic · ₪2,400",
        "Photogenic & In Demand · ₪3,900",
        "Couple or family · ₪4,000",
        "A business project",
        "A talk for a company or community",
        "Something else",
      ],
    },
    direct: {
      title: "Prefer to message me directly?",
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
    services: "Photogenic | Photogenic & In Demand | Couples & families | Business",
    navTitle: "Navigation",
    contactTitle: "Contact",
    rights: "All rights reserved",
  },
  chat: {
    fabLabel: "Open chat with David's assistant",
    closeLabel: "Close chat",
    title: "David's Assistant",
    online: "Answers here, David gets back to you",
    inputPlaceholder: "Type a message",
    sendLabel: "Send",
    welcome:
      "Hi, I'm David's assistant on the site. Ask me about sessions, prices or how to book. And if you type a phone number here, I'll pass it on to David.",
    quickReplies: [
      { label: "Personal session", intent: "portraits" },
      { label: "Couple or family", intent: "family" },
      { label: "How much does it cost?", intent: "pricing" },
      { label: "How do I book?", intent: "booking" },
    ],
    sendNumber: "Send my number to David",
    numberSent: "David has your number. He'll get back to you soon.",
    numberFailed: "I couldn't pass on the number. You can message David on WhatsApp or call him.",
  },
  faq: {
    title: "Questions people ask me",
    items: [
      {
        q: "We're really not photogenic.",
        a: "That's why you need me, not a filter. I'll guide you from the first minute.",
      },
      {
        q: "We don't know how to pose.",
        a: "That's my job, not yours. I'll tell you how to stand, where to look and what to do with your hands.",
      },
      {
        q: "I don't like my smile.",
        a: "Tell me as much as you can: how you feel and what bothers you. I have a lot of experience and techniques that bring out your strengths more than the parts you like less. It's teamwork, and the most important part is that we talk. I'm here to understand what's hard for you and find the way to show you at your best.",
      },
      {
        q: "Our kids won't cooperate.",
        a: "Kids are adults in small packages. They need to arrive ready: well rested, well fed, and told what's going to happen. And you, go with the flow. Sometimes they still won't cooperate, and that's fine, they're kids. We'll find a way to get them on board. And if we can't, we'll try another day. I'm with you.",
      },
      {
        q: "How many photos do we get?",
        a: "I filter the photos so you don't have to. In a personal session we choose 12 together on the screen at the end. For couples and families you get an edited gallery of only the ones worth keeping.",
      },
      {
        q: "How do we pay?",
        a: "Send a request with your dates. Once I confirm the date, you pay the full amount through a payment link, and the session is yours. A tax invoice comes with every booking.",
      },
      {
        q: "Where do you shoot?",
        a: "Personal sessions: at a regular spot in Jerusalem where I know every corner and every kind of light. Couples and families: in Jerusalem or anywhere in Israel, same price.",
      },
      {
        q: "What if it rains?",
        a: "Rain, illness, or a day the kids just aren't with us: we pick a new date, once, at no extra charge.",
      },
      {
        q: "Can I buy it as a gift?",
        a: "Yes. Message me on WhatsApp with who it's for, and we'll set it up together.",
      },
    ],
  },
  common: {
    loading: "Loading",
  },
};
