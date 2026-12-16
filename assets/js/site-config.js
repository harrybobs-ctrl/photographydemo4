/* =====================================================================
   CENTRAL CLIENT CONFIGURATION
   ---------------------------------------------------------------------
   Every customer who should get a demo is one entry in `clients`.
   The key (e.g. "sree-murugan-studio") is the customer's demo id.

   Demo links (replace USERNAME / REPOSITORY-NAME):
     https://USERNAME.github.io/REPOSITORY-NAME/?c=sree-murugan-studio
     https://USERNAME.github.io/REPOSITORY-NAME/demo/sree-murugan-studio/

   Any field left out of a client falls back to the same field in
   `defaults`, so a new client only needs the details that differ.
   ===================================================================== */
window.SITE_CONFIG = {
  /* Client shown when no ?c= id is given, or the id is unknown. */
  defaultClient: "demo",

  /* Public address of the site, used for canonical / Open Graph URLs. */
  siteUrl: "https://USERNAME.github.io/REPOSITORY-NAME/",

  /* Shared fallback values for every client. */
  defaults: {
    businessName: "Your Studio Name",
    tagline: "Wedding Photography & Cinematography",
    photographerName: "Lead Photographer",
    phone: "+91 90000 00000",
    whatsapp: "+91 90000 00000",
    email: "hello@example.com",
    address: "Studio Address, Main Road",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600001",
    areasServed: ["Chennai", "Kanchipuram", "Chengalpattu", "Tiruvallur", "Pondicherry"],
    googleMapsUrl: "https://www.google.com/maps",
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    pinterest: "https://www.pinterest.com/",
    establishedYear: 2005,
    yearsOfLegacy: 20,
    logo: "",                       /* optional: path or URL to a logo image */
    shareImage: "https://images.pexels.com/photos/19613670/pexels-photo-19613670.jpeg?auto=compress&cs=tinysrgb&w=1200",
    whatsappMessage: "Hi, I would like to book a shoot. Please share the details.",
    /* Previous live streams: YouTube watch/live links. Leave empty to link to the channel. */
    liveStreams: [],
    /* Live stream access codes for upcoming events: { code: "RAHUL-PRIYA", url: "https://youtube.com/live/..." } */
    liveAccess: []
  },

  clients: {
    "demo": {
      businessName: "Sree Murugan Digital Studio",
      tagline: "Timeless Wedding Stories",
      photographerName: "R. Senthil Kumar",
      phone: "+91 90000 11111",
      whatsapp: "+91 90000 11111",
      email: "studio@example.com",
      address: "No. 12, Arcot Road, Vadapalani",
      city: "Chennai",
      pincode: "600026",
      areasServed: ["Chennai", "Kanchipuram", "Chengalpattu", "Tiruvallur", "Mahabalipuram"]
    },

    "sree-murugan-studio": {
      businessName: "Sree Murugan Digital Studio",
      tagline: "Timeless Wedding Stories",
      photographerName: "R. Senthil Kumar",
      phone: "+91 90000 11111",
      whatsapp: "+91 90000 11111",
      email: "studio@example.com",
      address: "No. 12, Arcot Road, Vadapalani",
      city: "Chennai",
      pincode: "600026",
      areasServed: ["Chennai", "Kanchipuram", "Chengalpattu", "Tiruvallur", "Mahabalipuram"]
    },

    "kovai-frames": {
      businessName: "Kovai Frames Photography",
      tagline: "Candid Weddings, Cinematic Films",
      photographerName: "Arun Prakash",
      phone: "+91 90000 22222",
      whatsapp: "+91 90000 22222",
      email: "hello@example.com",
      address: "45, DB Road, RS Puram",
      city: "Coimbatore",
      pincode: "641002",
      areasServed: ["Coimbatore", "Tiruppur", "Pollachi", "Erode", "Ooty"],
      establishedYear: 2011,
      yearsOfLegacy: 14
    },

    "madurai-moments": {
      businessName: "Madurai Moments Studio",
      tagline: "Tradition Captured Beautifully",
      photographerName: "K. Meenakshi Sundaram",
      phone: "+91 90000 33333",
      whatsapp: "+91 90000 33333",
      email: "contact@example.com",
      address: "8, West Masi Street",
      city: "Madurai",
      pincode: "625001",
      areasServed: ["Madurai", "Dindigul", "Virudhunagar", "Sivaganga", "Theni"],
      establishedYear: 1998,
      yearsOfLegacy: 27
    }
  }
};
