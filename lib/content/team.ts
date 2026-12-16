export type TeamMember = {
  name: string;
  designation: string;
  bio: string;
  expertise: string[];
  certifications?: string[]; // verified only
  linkedin?: string;
  photo?: string; // path under /public/images/team
};

/**
 * Empty on purpose. Add ONLY real people who have agreed to be listed.
 * The homepage team section and /team page populate automatically.
 */
export const team: TeamMember[] = [];

export type Testimonial = { name: string; role: string; quote: string };

/** Empty on purpose. Add only genuine feedback with written permission. */
export const testimonials: Testimonial[] = [];
