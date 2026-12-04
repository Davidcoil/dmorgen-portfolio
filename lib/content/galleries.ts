/* ============================================================================
 * תוכן הגלריות, מקור יחיד לתמונות.
 *
 * - לכל תמונה alt בעברית ובאנגלית: תיאור פשוט של מה שרואים, בלי סיסמאות שיווק.
 * - כותרות הקטגוריות והטקסטים חיים במילונים (lib/i18n).
 * - כל התמונות הן עבודות אמיתיות של דוד מורגנשטרן.
 * - "events" נשאר כעמוד (קישורים ישנים לא נשברים), אבל לא מופיע ברשימות:
 *   דוד כבר לא מצלם אירועים. gallerySlugs = מה שמוצג ומקושר.
 * ========================================================================== */

export type GalleryCategorySlug = "events" | "family" | "portraits" | "business";

export interface GalleryImage {
  src: string;
  alt: { he: string; en: string };
  orientation: "landscape" | "portrait";
}

/** הקטגוריות שמוצגות באתר, במפת האתר ובנתונים המובנים. */
export const gallerySlugs: GalleryCategorySlug[] = ["portraits", "family", "business"];

const img = (
  src: string,
  orientation: GalleryImage["orientation"],
  he: string,
  en: string
): GalleryImage => ({ src, orientation, alt: { he, en } });

export const galleryImages: Record<GalleryCategorySlug, GalleryImage[]> = {
  events: [
    img(
      "/images/galleries/events/real-1.jpg",
      "landscape",
      "חתן בר מצווה קופץ מול חומות העיר העתיקה בירושלים.",
      "A bar mitzvah boy jumping in front of the Old City walls in Jerusalem."
    ),
    img(
      "/images/galleries/events/real-2.jpg",
      "landscape",
      "משפחה צוחקת יחד עם חתן בר המצווה.",
      "A family laughing together with the bar mitzvah boy."
    ),
    img(
      "/images/galleries/events/barmitzva-party-5.jpg",
      "landscape",
      "גברים רוקדים עם ילדים על הכתפיים.",
      "Men dancing with children on their shoulders."
    ),
    img(
      "/images/galleries/events/barmitzva-party-1.jpg",
      "portrait",
      "אבא מרים את בתו באוויר, ושניהם צוחקים.",
      "A father lifting his daughter into the air, both laughing."
    ),
    img(
      "/images/galleries/events/barmitzva-party-2.jpg",
      "landscape",
      "חתן בר המצווה על הכתפיים, באמצע הריקודים.",
      "The bar mitzvah boy on someone's shoulders, in the middle of the dancing."
    ),
    img(
      "/images/galleries/events/barmitzva-party-3.jpg",
      "landscape",
      "חתן בר המצווה מטפס על המחיצה, והקהל מריע.",
      "The bar mitzvah boy climbing the partition while the crowd cheers."
    ),
    img(
      "/images/galleries/events/barmitzva-party-4.jpg",
      "landscape",
      "נשים רוקדות במעגל.",
      "Women dancing in a circle."
    ),
  ],
  // נפתח במשפחה, לא בנער לבד
  family: [
    img(
      "/images/galleries/family/family-running-grass.jpg",
      "landscape",
      "אבא, אמא ובן רצים יד ביד אל המצלמה וצוחקים.",
      "A father, mother and son running hand in hand toward the camera, laughing."
    ),
    img(
      "/images/galleries/family/family-stone-house.jpg",
      "landscape",
      "משפחה גדולה ליד בית אבן ישן בירושלים.",
      "A large family beside an old stone house in Jerusalem."
    ),
    img(
      "/images/galleries/family/brothers-pyramid-studio.jpg",
      "portrait",
      "אחים בפירמידה אנושית בסטודיו, צוחקים.",
      "Brothers in a human pyramid in the studio, laughing."
    ),
    img(
      "/images/galleries/family/mother-daughters-barmitzva.jpg",
      "landscape",
      "אמא והבנות צוחקות עם חתן בר המצווה.",
      "A mother and her daughters laughing with the bar mitzvah boy."
    ),
    img(
      "/images/galleries/family/kids-bougainvillea-walk.jpg",
      "portrait",
      "ילדים הולכים וצוחקים מתחת לבוגונביליה.",
      "Children walking and laughing under a bougainvillea."
    ),
    img(
      "/images/galleries/family/family-studio-embrace.jpg",
      "portrait",
      "משפחה מחובקת ומחייכת בסטודיו.",
      "A family hugging and smiling in the studio."
    ),
    img(
      "/images/galleries/family/family-whites-lineup.jpg",
      "landscape",
      "משפחה בבגדים לבנים עומדת בשורה מול הנוף בירושלים.",
      "A family dressed in white standing in a row against the view in Jerusalem."
    ),
    img(
      "/images/galleries/family/tower-of-david-hug.jpg",
      "portrait",
      "הורים מחבקים את בנם ליד מגדל דוד.",
      "Parents hugging their son by the Tower of David."
    ),
    img(
      "/images/galleries/family/barmitzva-boy-jerusalem.jpg",
      "landscape",
      "נער בחליפה כחולה מחייך מול חומות העיר העתיקה בירושלים.",
      "A boy in a blue suit smiling in front of the Old City walls in Jerusalem."
    ),
    img(
      "/images/galleries/family/family-walls-sunset.jpg",
      "landscape",
      "משפחה גדולה מול חומות העיר העתיקה בשקיעה.",
      "A large family in front of the Old City walls at sunset."
    ),
  ],
  portraits: [
    img(
      "/images/galleries/portraits/boy-studio-vest.jpg",
      "portrait",
      "נער בווסט ועניבה מחייך, בסטודיו.",
      "A teenage boy in a vest and tie smiling, in the studio."
    ),
    img(
      "/images/galleries/portraits/boy-studio-bw.jpg",
      "portrait",
      "פורטרט בשחור לבן של נער בסטודיו.",
      "A black and white studio portrait of a teenage boy."
    ),
    img(
      "/images/galleries/portraits/boy-vest-garden.jpg",
      "portrait",
      "נער בווסט בגינה.",
      "A teenage boy in a vest, in a garden."
    ),
    img(
      "/images/galleries/portraits/real-1.jpg",
      "portrait",
      "נער בחליפה כחולה מחייך, באור טבעי.",
      "A teenage boy in a blue suit smiling, in natural light."
    ),
    img(
      "/images/galleries/portraits/real-3.jpg",
      "portrait",
      "פורטרט עם חיוך טבעי.",
      "A portrait with a natural smile."
    ),
    img(
      "/images/galleries/portraits/real-5.jpg",
      "portrait",
      "ילדה קטנה בשמלה שחורה.",
      "A little girl in a black dress."
    ),
  ],
  business: [
    img(
      "/images/galleries/business/headshot-turtleneck-dark.jpg",
      "portrait",
      "גבר בגולף לבן על רקע כהה, באור צד.",
      "A man in a white turtleneck against a dark background, in side light."
    ),
    img(
      "/images/galleries/business/headshot-suit-maroon-tie.jpg",
      "portrait",
      "גבר בחליפה ועניבה בורדו.",
      "A man in a suit and a maroon tie."
    ),
    img(
      "/images/galleries/business/headshot-doctor-woman.jpg",
      "portrait",
      "רופאה בחלוק לבן על רקע בהיר.",
      "A doctor in a white coat against a light background."
    ),
    img(
      "/images/galleries/business/headshot-blue-shirt.jpg",
      "portrait",
      "גבר בחולצה תכולה, במשרד.",
      "A man in a light blue shirt, in an office."
    ),
    img(
      "/images/galleries/business/headshot-dentist-woman.jpg",
      "portrait",
      "אישה מחייכת בפורטרט מקצועי.",
      "A woman smiling in a professional portrait."
    ),
    img(
      "/images/galleries/business/headshot-laptop-tech.jpg",
      "portrait",
      "גבר בגולף לבן יושב בכורסה עם מחשב נייד.",
      "A man in a white turtleneck sitting in an armchair with a laptop."
    ),
  ],
};

export function getCategoryImages(slug: GalleryCategorySlug): GalleryImage[] {
  return galleryImages[slug] ?? [];
}
