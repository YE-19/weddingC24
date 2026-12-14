/**
 * =========================================================================
 * ENGAGEMENT INVITATION CONFIGURATION (Saad & Shrouq)
 * =========================================================================
 */

export const INVITATION_DATA = {
  // =========================================================================
  // 📸 IMAGES
  // =========================================================================
  images: {
    // Couple photo (single photo: pic1)
    couple: "/pic1.jpg",
    gallery1: "/pic1.jpg",

    // Decorative assets
    children: "/children.png",
    envelope: "/envelope.png",
    curtain: "/curtain.png",
    bouquet: "/bouquet.png",
    dove: "/dove.png",
  },

  // Envelope cover header
  envelopeHeader: "You are cordially invited to the engagement of",

  // Names on the envelope cover
  scriptNames: "Saad & Shrouq",

  // Invitation header
  headerTitle: "Engagement Celebration",

  // Groom-to-Be
  groom: {
    name: "Saad",
    subtitle: "Groom-to-Be"
  },

  // Bride-to-Be
  bride: {
    name: "Shrouq",
    subtitle: "Bride-to-Be"
  },

  // Welcome message
  welcomeMessage: "With joyful hearts, we invite you to celebrate our engagement and share this unforgettable evening with us.",

  // Photo Gallery (Single photo: pic1)
  gallery: {
    title: "Our Moment",
    photos: [
      { id: 1, src: "/pic1.jpg", fallback: "/images/pic1.jpg", alt: "Saad & Shrouq" }
    ],
    photoMainPortrait: "/pic1.jpg",
  },

  // Date & Time (Countdown target: December 19, 2026 at 7:00 PM)
  schedule: {
    heading: "The engagement celebration begins at:",
    timeDisplay: "7:00 PM",
    dateDayName: "Saturday",
    dateDayNumber: "19",
    dateMonthYear: "December 2026",
    targetDateTime: "2026-12-19T19:00:00"
  },

  // Venue & Map (St. Tropez)
  location: {
    title: "Venue & Location",
    venueName: "St. Tropez",
    address: "",
    mapUrl: "https://www.google.com/maps/search/St.tropez/@31.224700927734375,29.952600479125977,17z?hl=en",
    googleMapsUrl: "https://www.google.com/maps/search/St.tropez/@31.224700927734375,29.952600479125977,17z?hl=en",
    mapEmbedIframe: "https://maps.google.com/maps?q=31.224700927734375,29.952600479125977&hl=en&z=17&output=embed",
    openMapText: "Open in Google Maps"
  },

  // RSVP & Wishes
  rsvp: {
    title: "RSVP",
    subtitle: "Kindly confirm your attendance and leave a warm wish",
    namePlaceholder: "Full Name",
    messagePlaceholder: "Write a lovely engagement wish for Saad & Shrouq...",
    submitText: "Confirm Attendance",
    submittingText: "Sending...",
    attendText: "✓ Joyfully Accepts",
    notAttendText: "✕ Regretfully Declines",
    successHeading: "Thank You!",
    successMessage: "Your response has been saved with love for Saad & Shrouq ❤️",
    resetText: "Send Another Response",
    errorMessage: "Unable to submit your RSVP. Please check your internet connection or database settings."
  },

  // Background Music
  audioTrack: "/song.mp3",

  // Brand Watermark
  watermark: {
    logo: "/Mlogo.jpg",
    url: "https://www.tiktok.com/@moment_makerr?_r=1&_t=ZS-9C97jr8qHmn",
    alt: "Moment Maker"
  }
};
