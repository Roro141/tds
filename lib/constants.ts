// ============================================
// NAVIGATION LINKS
// Edit the labels and paths for your nav menu
// ============================================
export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Team", href: "/team" },
  { label: "Membership", href: "/membership" },
  { label: "Events", href: "/events" },
  { label: "Competition", href: "/competition" },
  { label: "Sponsorship", href: "/sponsorship" },
  { label: "Contact", href: "/contact" },
] as const;

// ============================================
// EXTERNAL LINKS - EDIT THESE
// Update with your actual links
// ============================================
export const EXTERNAL_LINKS = {
  instagram: "https://www.instagram.com/tds_utd/",
  form: "https://docs.google.com/forms/d/e/1FAIpQLSdezvNFJsYtJ7CSxL8UD85nNGayx4Xe2guu7Y7M5XQvpH7tnQ/viewform",
  groupme: "https://groupme.com/join_group/98620937/pgcSod3M",
  email: "tds.utdallas@gmail.com",
} as const;

// ============================================
// SITE INFO - EDIT THESE
// ============================================
export const SITE_CONFIG = {
  name: "The Dialogue Society",
  tagline: "UT Dallas",
  description: "Fostering civil discourse and intellectual curiosity at the University of Texas at Dallas",
} as const;

// ============================================
// SPONSORSHIP TIERS - EDIT THESE
// ============================================
export const SPONSORSHIP_TIERS = [
  {
    name: "Supporter",
    price: "$250",
    benefits: [
      "Logo on website",
      "Social media recognition",
      "Mention at one event",
    ],
  },
  {
    name: "Partner",
    price: "$500",
    benefits: [
      "All Supporter benefits",
      "Logo on event materials",
      "Dedicated social media post",
      "Speaking opportunity at one event",
    ],
  },
  {
    name: "Patron",
    price: "$1,000+",
    benefits: [
      "All Partner benefits",
      "Premium logo placement",
      "Naming rights for one event",
      "Direct access to membership network",
      "Custom collaboration opportunities",
    ],
  },
] as const;

// ============================================
// CORE VALUES - EDIT THESE
// These appear on the About page
// ============================================
export const CORE_VALUES = [
  {
    title: "Open Dialogue",
    description: "We believe that meaningful conversation begins with a willingness to listen. Our discussions embrace diverse perspectives, creating space for every voice to be heard.",
  },
  {
    title: "Intellectual Curiosity",
    description: "We cultivate a spirit of genuine inquiry, encouraging our members to question assumptions and explore new ideas across all disciplines.",
  },
  {
    title: "Civil Discourse",
    description: "Respectful disagreement lies at the heart of productive dialogue. We foster an environment where differing viewpoints can coexist.",
  },
  {
    title: "Community Building",
    description: "Beyond discussion, we are committed to building lasting connections. Our society creates opportunities for meaningful relationships.",
  },
  {
    title: "Academic Excellence",
    description: "Rooted in the academic tradition, we approach every topic with rigor and integrity, valuing evidence-based reasoning.",
  },
  {
    title: "Inclusive Engagement",
    description: "True dialogue requires participation from all corners of our community. We ensure our spaces are welcoming to all backgrounds.",
  },
] as const;

// ============================================
// TEAM MEMBERS - EDIT THESE
// Add your actual team member info
// For images: add photos to /public/images/ and use path like "/images/john.jpg"
// ============================================
export const TEAM_MEMBERS = [
  {
    name: "Member Name",        // <- Change this
    role: "President",          // <- Change this
    image: "",                  // <- Add image path like "/images/president.jpg"
  },
  {
    name: "Member Name",
    role: "Vice President",
    image: "",
  },
  {
    name: "Member Name",
    role: "Director of Events",
    image: "",
  },
  {
    name: "Member Name",
    role: "Director of Marketing",
    image: "",
  },
  {
    name: "Member Name",
    role: "Director of Outreach",
    image: "",
  },
  {
    name: "Member Name",
    role: "Director of Finance",
    image: "",
  },
] as const;

// ============================================
// CAROUSEL IMAGES - EDIT THESE
// Add your event/team photos for the About page carousel
// Place images in /public/images/ folder
// ============================================
export const CAROUSEL_IMAGES = [
  { src: "/images/hero.png", alt: "Dialogue Society team" },        // <- Using hero image as default
  { src: "", alt: "Event photo 2" },   // <- Add your image paths
  { src: "", alt: "Event photo 3" },
  { src: "", alt: "Event photo 4" },
] as const;
