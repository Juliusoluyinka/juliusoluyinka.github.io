/*
  Portfolio projects.
  - Screenshots live in assets/images/projects/<slug>.jpg (1200x900, top of the homepage).
    Missing images show a styled placeholder automatically.
  - featured: true  -> shown as a large row in "Featured projects" (in the order listed here).
    Everything else -> shown in the compact "More projects" grid.
  - bullets / chips / planned are optional. Only list work you actually completed.
  - hidden: true keeps a project off the page (e.g. while the site is offline).
*/
window.PROJECTS = [
  {
    slug: "rhythm-and-grace", name: "Rhythm & Grace Magazine", url: "https://www.rhythmandgracemag.com/magazine",
    category: "Digital magazine · Publishing", featured: true,
    desc: "Ongoing support for a digital magazine brand: its website, online store, product presentation and reader experience.",
    bullets: [
      "Wix Stores setup with Printful print-on-demand merch (one sweatshirt, three T-shirts)",
      "SEO optimization, plus a returns & exchanges page for apparel",
      "Ongoing management and layout fixes after donation page and Instagram feed changes"
    ],
    planned: "Next up (not live yet): advertising submissions with payments, file uploads for ad materials and automated subscriber emails.",
    chips: ["Wix", "Wix Stores", "Printful", "SEO", "Maintenance"]
  },
  { slug: "casa-de-surfo", name: "Casa de Surfo", url: "https://www.casadesurfo.com", category: "Vacation rental · Hospitality", featured: true,
    desc: "A beachfront villa presented for guests: the property, the experience and a clear path to book a getaway." },
  { slug: "cpm-travel-marketing", name: "CPM Travel Marketing", url: "https://cpmtravelmarketing.com", category: "Travel marketing", featured: true,
    desc: "Curated luxury hotels and travel experiences, presented through clear messaging and organized content." },
  { slug: "mikaela-reuben", name: "Mikaela Reuben", url: "https://mikaelareuben.com", category: "Personal brand · Food & wellness", featured: true,
    desc: "A recognizable personal brand for a nutritional chef, with her cookbook, services and press presented clearly." },
  { slug: "the-right-move-nd", name: "The Right Move ND", url: "https://therightmovend.com", category: "Real estate", featured: true,
    desc: "A professional online presence for a real estate agent, with property search and easy consultation booking." },

  { slug: "seven-grams-caffe", name: "Seven Grams Caffè", url: "https://sevengramscaffe.com", category: "Food & beverage",
    desc: "A café brand brought to life through an engaging visual experience." },
  { slug: "soul33", name: "Soul33", url: "https://soul33.com", category: "Lifestyle brand",
    desc: "A cohesive brand experience organized around the business's identity." },
  { slug: "kerry-lyn", name: "Kerry-Lyn", url: "https://kerry-lyn.com", category: "Personal brand",
    desc: "A cohesive digital presence with a clear visual identity." },
  { slug: "your-nola-san-diego", name: "Your Nola San Diego", url: "https://yournolasandiego.com", category: "Wellness & hospitality",
    desc: "A location-led brand that makes services easy to explore." },
  { slug: "mindshift-with-ashley", name: "Mindshift with Ashley", url: "https://mindshiftwithashley.com", category: "Coaching",
    desc: "Clear messaging and a user-friendly experience for a coaching brand." },
  { slug: "natural-wellness-society", name: "Natural Wellness Society", url: "https://naturalwellnesssociety.com", category: "Wellness",
    desc: "Wellness services delivered through a clear, approachable experience." },
  { slug: "homesitter", name: "Homesitter", url: "https://homesitter.be", category: "Home services",
    desc: "A home service laid out so visitors quickly understand the offer." },
  { slug: "city-of-refuge-for-everyone", name: "City of Refuge for Everyone", url: "https://cityofrefugeforeveryone.org", category: "Nonprofit",
    desc: "An organization's mission made accessible to visitors and supporters." },
  { slug: "cyndi-limbaugh-torres", name: "Cyndi Limbaugh Torres", url: "https://cyndilimbaughtorres.com", category: "Personal brand",
    desc: "A songwriter's professional identity presented through a clear structure." },

  // Hidden: heyboss.live wasn't resolving on 2026-11-16. Remove hidden: true once it's back.
  { slug: "heyboss", name: "HeyBoss", url: "https://heyboss.live", category: "Digital services", hidden: true,
    desc: "A professional business presence with clear service discovery." },
  // Hidden: on 2026-11-16 the domain showed Wix's "This domain isn't connected to a site" page.
  { slug: "scissortail-pest-services", name: "Scissortail Pest Services", url: "https://scissortailpestservices.com", category: "Home services", hidden: true,
    desc: "Services explained clearly, with straightforward ways to get in touch." }
];
