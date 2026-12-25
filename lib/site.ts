export const site = {
  name: "Northeast Mississippi Lawn Care Services",
  shortName: "Northeast MS Lawn Care",
  slogan: "Our Lawn Is Your Lawn",
  serviceArea: "North Mississippi and Southwest Tennessee",
  // Replace these placeholders with the real phone number and email.
  phoneDisplay: "[PHONE NUMBER]",
  phoneTel: "[PHONE NUMBER]",
  email: "[EMAIL ADDRESS]",
} as const;

export const services = [
  {
    id: "residential",
    title: "Residential Lawn Maintenance",
    description:
      "Regular mowing, edging, and cleanup that keeps your home looking sharp week after week.",
  },
  {
    id: "commercial",
    title: "Commercial Lawn Maintenance",
    description:
      "Reliable grounds care for offices, rentals, and storefronts that need a clean, professional first impression.",
  },
  {
    id: "landscape",
    title: "Landscape Design",
    description:
      "Thoughtful planting and layout plans that fit your property, your budget, and the way you use your outdoor space.",
  },
] as const;
