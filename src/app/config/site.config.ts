import { SocialLink } from '../models/social-link.model';

export const SITE_CONFIG = {
  name: 'Abdelmomen Nasreldin',
  title: 'Frontend Software Engineer | TypeScript & Angular',
  headline: 'Clear interfaces for customer journeys and real business workflows.',
  description:
    'Frontend engineer at Vodafone Egypt with almost five years in frontend, specializing in Angular and TypeScript. I work with product, backend, and design teams, and independently build business software from workflow to release.',
  email: 'abdelmomen.nasr@gmail.com',
  resumeUrl: 'https://drive.google.com/file/d/1kBlHWypnZCXM0XTXVvSGRLDNWaxR78Wy/view?usp=sharing',
  siteUrl: 'https://abdelmomen.dev',
  socialImageUrl: 'https://abdelmomen.dev/assets/social-preview.png',
} as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: 'GitHub',
    url: 'https://github.com/Abdelmomen-Nasreldin',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/abdelmomen-nasreldin/',
    icon: 'linkedin',
  },
  {
    label: 'LeetCode',
    url: 'https://leetcode.com/u/Abdelmomen-Nasreldin/',
    icon: 'leetcode',
  },
] as const;
