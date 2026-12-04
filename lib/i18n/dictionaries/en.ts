/* ============================================================================
 * English dictionary. Mirrors he.ts key for key (the Dictionary type enforces it).
 * Natural English, not a literal translation. No em or en dashes, no exclamation marks.
 * ========================================================================== */

import type { Dictionary } from "./he";

export const en: Dictionary = {
  meta: {
    siteName: "David Morgenstern",
    title: "David Morgenstern | I make people photogenic and businesses in demand",
    description:
      "Portrait photography in Jerusalem for people who don't like being photographed, couple and family sessions, and words and systems for businesses.",
  },
  seo: {
    galleriesTitle: "Photography Portfolio | David Morgenstern",
    galleriesDescription:
      "Portraits, families and work for businesses. People who didn't like being photographed, and came out looking good.",
    aboutTitle: "About David Morgenstern | Photography and Marketing",
    aboutDescription:
      "David Morgenstern photographs people who don't like being photographed, and writes for businesses that want to be chosen.",
    contactTitle: "Book or Contact | David Morgenstern",
    contactDescription:
      "Pick a session and two or three dates, and David gets back to you to confirm. Nothing to pay until the date is confirmed. You can also tell him about your business.",
    clientAreaTitle: "Client Area | David Morgenstern",
    sessionsTitle: "Personal Portrait, Couple and Family Sessions | David Morgenstern",
    sessionsDescription:
      "A personal portrait session in Jerusalem for people who don't like being photographed, ₪2,400 incl. VAT. Portrait and words for freelancers, ₪3,900. Couple or family, ₪4,000.",
    businessTitle: "Words and Systems for Businesses | David Morgenstern",
    businessDescription:
      "Ads, emails and landing pages in your customers' own words, messaging for sales teams, and AI systems that take over part of the work.",
  },
  nav: {
    tagline: "Photography & marketing",
    label: "Main navigation",
    skip: "Skip to content",
    sessions: "Sessions",
    business: "Business",
    galleries: "Work",
    about: "About",
    clientArea: "Client area",
    contact: "Contact",
    bookNow: "Book",
  },
  hero: {
    title: "I make people photogenic and businesses in demand.",
    titleBefore: "I make people",
    titleEm: "photogenic",
    titleAfter: "and businesses in demand.",
    imageAlt: "A woman with a fringe and a white coat looking straight at the camera, light background",
    caption: "A woman in a white coat, on a light background.",
    me: "I'm David Morgenstern. In Jerusalem I photograph people who don't like being photographed, and I help businesses with words and systems.",
    meAlt: "David Morgenstern, smiling, in round glasses",
    doorsLabel: "Where to next",
    doorPortrait: "Portrait",
    doorWords: "Portrait and words",
    doorBusiness: "For businesses",
  },
  objection: {
    intro: "What people tell me before we start:",
    saidBefore: "“I’m",
    saidNo: "not",
    saidAfter: "photogenic.”",
    who: "And what I tell them:",
    answer:
      "Tell me as much as you can, how you feel and what bothers you. I have a lot of experience and techniques that bring out your strengths more than the parts you like less. It's teamwork, and the most important part is that we talk. I'm here to understand what's hard for you and find the way to show you at your best.",
    feel: "Feeling good makes good photos.",
  },
  offers: {
    vat: "incl. VAT",
    items: [
      {
        slug: "photogenic",
        name: "Personal portrait",
        msgName: "a personal portrait",
        price: "₪2,400",
        summary: "About 90 minutes on a weekday morning in Jerusalem. 12 edited photos within a week.",
        length: "About 90 minutes, in the morning, Sunday to Thursday.",
        where: "A quiet, shaded spot outdoors in Jerusalem. I send the exact place once we've booked.",
        gets: "12 photos we choose together at the end of the session, edited within a week.",
        cta: "Choose dates for a personal portrait",
      },
      {
        slug: "photogenic-plus",
        name: "Portrait and words",
        msgName: "portrait and words",
        price: "₪3,900",
        summary: "The morning, plus a 20 minute call beforehand. An About text and a profile line, within 10 days.",
        length: "A 20 minute phone call beforehand, then the same morning, Sunday to Thursday.",
        where: "The same quiet spot in Jerusalem.",
        gets: "12 edited photos, an About text for your website or Google, and a short line for WhatsApp and your profiles. One round of edits. Everything within 10 days.",
        cta: "Choose dates for portrait and words",
      },
      {
        slug: "family",
        name: "Couple or family",
        msgName: "a couple or family session",
        price: "₪4,000",
        summary: "Up to 8 people, up to two hours, anywhere in Israel. Two dates a month.",
        length: "Up to two hours. Two dates a month, Sunday to Friday.",
        where: "A place we choose together, anywhere in Israel, same price.",
        gets: "An edited gallery within 10 days.",
        cta: "Choose dates for a family session",
      },
    ],
    portrait: {
      title: "Personal portrait: one morning, just for you.",
      lead: "If you don't like being photographed, this session was made for you. You don't need to know how to stand or what to do with your hands. That's my job.",
      stepsLabel: "How the morning goes",
      steps: [
        { title: "The place", text: "A quiet, shaded spot outdoors in Jerusalem that I know well." },
        { title: "The time", text: "About ninety minutes, on a weekday morning." },
        {
          title: "Along the way",
          text: "I guide you the whole time: how to stand, where to look, what to do with your hands. Want to see how it's going? We look at the camera screen together.",
        },
        {
          title: "At the end",
          text: "We look at the photos together. If you don't like what you see yet, we keep shooting right there, for up to another half hour.",
        },
      ],
      photo1Alt: "A man in round glasses and a white turtleneck, soft side light on a dark background",
      photo1Caption: "A man in a white turtleneck, in side light.",
      photo2Alt: "A woman resting her head on her hands and looking to the side, grey blue background",
      photo2Caption: "A woman in a dark top, on a blue background.",
    },
    pairLabel: "Two more ways to work together",
    words: {
      text: "For freelancers and professionals. Everything in the portrait morning, plus one thing: before the session we talk on the phone for twenty minutes about what you do and who it's for. Then I write.",
      photoAlt: "A man with a kippah and round glasses in a light blue shirt, in an office",
      photoCaption: "A man in a light blue shirt, in an office.",
    },
    family: {
      text: "Parents and children, up to eight people, or just the two of you. In a place we choose together, anywhere in Israel for the same price. I open only two dates a month.",
      photoAlt: "A woman, a man and a boy hugging and smiling, with the Old City wall and the Tower of David behind them",
      photoCaption: "A family hug, in front of the Tower of David.",
    },
    compare: {
      title: "The three options, side by side",
      rowPrice: "Price",
      rowLength: "How long",
      rowWhere: "Where",
      rowGets: "What you get",
      payment: "For every session you pay only after I confirm the date, through a link for the full amount. Nothing before that.",
      terms: "You can move the date once at no cost, up to 7 days before. Cancellation follows Israeli consumer protection law.",
    },
  },
  business: {
    title: "For businesses: words your customers have already said, and systems that take over part of the work.",
    pov: "Usually the sentence that will sell you has already been said. A customer said it on the phone, in a message, after buying. I find it and put it where the next customer will read it.",
    does: [
      "Ads, emails and landing pages, in your customers' own language.",
      "Messaging for sales teams.",
      "AI systems that take over part of the work.",
    ],
    startTitle: "How we start",
    start: [
      "Send me a few words about the business and what isn't working yet.",
      "We start with a conversation, short and focused.",
      "If there's something to do, I tell you what I'd do and what it would cost, and we decide together.",
    ],
    cta: "Tell me about the business",
    soloTitle: "When the business is you",
    soloText:
      "Therapists, lawyers, consultants, coaches. Before people contact you, they want to see who they're meeting and understand what you do. Portrait and words gives you both.",
    soloLink: "Details on portrait and words",
    demo: {
      title: "How this website works",
      replay: "Replay the demo",
      steps: [
        { label: "Step one", title: "An enquiry is sent from the site" },
        { label: "Step two", title: "It reaches me within seconds" },
        { label: "Step three", title: "A draft reply is already waiting" },
        { label: "Step four", title: "I read it, fix what's needed, and send it myself" },
      ],
      nameLabel: "Name",
      name: "Meir",
      bizLabel: "Business",
      biz: "Accounting office",
      problemLabel: "What isn't working",
      problem: "“People ask how much it costs, and never come back”",
      draftLabel: "Draft, not sent yet",
      draft:
        "Hi Meir, thanks for writing. When people ask for a price and don't come back, they're usually missing something before the price. Could we have a short call this week? Let me know which day works. David",
      caption: "The enquiry here is an example, the name and business are made up. The route is real: every enquiry from this site goes through it.",
    },
  },
  voices: {
    title: "This part I didn't write.",
    items: [
      {
        quote:
          "You managed to bridge a sensitivity we had with the girls, and with real skill you led us to the family hug photo. You didn't push and you didn't panic, and you did it.",
        who: "A father, after a family session",
      },
      { quote: "Your gentleness and care in photography can't be priced in money.", who: "Azriel" },
      {
        quote: "Thank you for the special effort and the patience with the smile. For the professionalism and thoroughness down to the last detail.",
        who: "Shani",
      },
      {
        quote:
          "A lovely, thoughtful album, beautiful photos taken by a master's hand and with great attention. I appreciate the personal care and the patience with the delays on our side.",
        who: "Yehudit",
      },
    ],
  },
  aboutShort: {
    title: "I make plans, but I don't fall in love with them.",
    paragraphs: [
      "I like coming prepared. Knowing who the people are and what matters to them.",
      "Some people arrive relaxed, and some are in the middle of a busy day and not exactly free to be photographed right now. I try to notice that quickly, adjust the pace and help.",
      "The job isn't to impress you with talk about photography. It's to bring you photos you'll love.",
    ],
    more: "A little more about me",
    imageAlt: "David Morgenstern smiling and taking a photo, outdoors, trees behind him",
    caption: "David, with the camera.",
  },
  sessionsPage: {
    title: "You don't need to know how to be photographed.",
    titleLine2: "I need to know how to photograph you.",
    subtitle:
      "Not sure what to do with your hands? Don't like your smile? Always come out looking odd in photos? That's what I'm here for.",
    faqTitle: "Questions people ask me",
  },
  booking: {
    who: "David Morgenstern",
    titlePortrait: "Save a morning",
    titleFamily: "Choose a date",
    titleBusiness: "Tell me about the business",
    close: "Close this window",
    back: "Back",
    next: "Next",
    toMessage: "See the message",
    send: "Send",
    sending: "Sending",
    done: "Done",
    pickTitle: "What are we photographing?",
    pickHint: "Prices include VAT. Nothing to pay now.",
    pickError: "Choose one of the three options.",
    datesTitle: "Which dates work for you?",
    swap: "Change session",
    datesHintPortrait:
      "Pick 2 or 3 mornings, at least three weeks from today, Sunday to Thursday. I'll come back to you with one of them.",
    datesHintFamily:
      "Pick 2 or 3 dates, at least three weeks from today, Sunday to Friday. There are only two dates a month, so a few options help me find one.",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
    moreDates: "More dates",
    pickedNone: "No date chosen yet.",
    pickedOne: "Chosen: {dates}. At least one more.",
    pickedMany: "Chosen: {dates}.",
    datesError: "I need at least two dates, so I have something to choose from.",
    familyField: "How many of you, and where were you thinking?",
    optional: "optional",
    bizHint: "A few sentences are enough. We'll fill in the rest on a call.",
    bizName: "The business, and what it does",
    bizProblem: "What isn't working yet?",
    bizError: "A few words in both fields will help me come prepared.",
    contactTitle: "How do I reach you?",
    contactHint: "I get back to you myself.",
    name: "Name",
    phone: "Phone",
    email: "Email",
    nameError: "Your name is missing.",
    phoneError: "The phone number doesn't look complete. Please check it.",
    messageTitle: "This is how your message to me will look",
    messageHint: "You can change any word before sending.",
    messageLabel: "Your message to David",
    sameOnWhatsapp: "Send the same text on WhatsApp",
    privacyNote: "The message reaches only me.",
    privacy: "Privacy policy",
    msgHello: "Hi David, this is {name}.",
    msgWant: "I'd like to book {offer}.",
    msgDates: "Dates that work for me: {dates}.",
    msgFamily: "How many of us and where: {text}",
    msgPhone: "My phone: {phone}",
    msgBiz: "The business: {text}",
    msgProblem: "What isn't working yet: {text}",
    msgEmail: "Email: {text}",
    bizType: "Business enquiry",
    sentTitle: "Your message is with me.",
    sentWhat: "{offer}, on one of these dates: {dates}.",
    sentWhatBiz: "The enquiry reached me just now, together with a draft reply the system prepared.",
    sentNextLabel: "What happens now:",
    sentSteps: [
      "I go over the dates you chose and settle one of them with you, by phone or WhatsApp.",
      "Once the date is set, you get a link for the full payment. Nothing to pay before that.",
    ],
    sentStepPortrait: "Once we've booked, I send you the exact place.",
    sentStepFamily: "We choose the place together, anywhere in Israel.",
    sentStepsBiz: [
      "I read what you wrote, fix the draft where needed, and get back to you myself.",
      "We set up a first conversation.",
      "If there's something to do, I tell you what I'd do and what it would cost.",
    ],
    continueWhatsapp: "Continue on WhatsApp",
    fallbackTitle: "One more small step",
    fallbackText: "The message didn't reach me from the site. Tap to send it to me on WhatsApp, or just call.",
    sendWhatsapp: "Send on WhatsApp",
    callLabel: "Call:",
    barText: "A portrait morning in Jerusalem",
    barCta: "Save a morning",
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
      "Pick a session and two or three dates, at least three weeks from today. Your details come straight to me, and I get back to you to confirm the date. Nothing to pay until it's confirmed.",
    open: "Choose a session and dates",
    direct: {
      title: "Prefer to message me directly?",
      phoneLabel: "Phone",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      whatsappValue: "Open WhatsApp chat",
      whatsappMessage: "Hi David, I have a question before I book.",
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
    line: "Portraits, words and systems for businesses. Jerusalem.",
    rights: "All rights reserved",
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
      "Hi, I'm David's assistant on the site. Ask me about sessions, prices or how to book. And if you type a phone number here, I'll pass it on to David.",
    quickReplies: [
      { label: "Personal portrait", intent: "portraits" },
      { label: "Couple or family", intent: "family" },
      { label: "How much does it cost?", intent: "pricing" },
      { label: "How do I book?", intent: "booking" },
    ],
    sendNumber: "Send my number to David",
    numberSent: "David has your number. He'll get back to you soon.",
    numberFailed: "I couldn't pass on the number. You can message David on WhatsApp or call him.",
  },
  faq: {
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
        q: "What if we don't like our smile?",
        a: "Tell me as much as you can, how you feel and what bothers you. I have a lot of experience and techniques that bring out your strengths more than the parts you like less. It's teamwork, and the most important part is that we talk. I'm here to understand what's hard for you and find the way to show you at your best.",
      },
      {
        q: "Our kids won't cooperate.",
        a: "Kids are adults in small packages. They need to arrive ready: well rested, well fed, and told what's going to happen. And you, go with the flow. Sometimes they still won't cooperate, and that's fine, they're kids. We'll find a way to get them on board. And if we can't, we'll try another day. I'm with you.",
      },
      {
        q: "How many photos do we get?",
        a: "I filter the photos so you don't have to. In a personal portrait we choose 12 together at the end of the session. For couples and families you get an edited gallery of only the ones worth keeping.",
      },
      {
        q: "How do we pay?",
        a: "Send a request with your dates. Once I confirm the date, you pay the full amount through a payment link. Nothing before that. A tax invoice comes with every booking.",
      },
      {
        q: "Where do you shoot?",
        a: "Personal portraits: a quiet, shaded spot outdoors in Jerusalem. I send the exact place once we've booked. Couples and families: a place we choose together, anywhere in Israel, same price.",
      },
      {
        q: "Can we move the date?",
        a: "You can move the date once at no cost, up to 7 days before. Cancellation follows Israeli consumer protection law.",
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
};
