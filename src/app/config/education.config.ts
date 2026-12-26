import { Education } from '../models/education.model';
export const EDUCATION: readonly Education[] = [
  {
    title: 'Graduate Diploma in Computer Science',
    institution:
      'Arab Academy for Science, Technology & Maritime Transport (AASTMT), Smart Village',
    period: 'Sep 2026 – 2028 (expected)',
    detail:
      'In progress. The program covers algorithms, operating systems, networks, databases, and software engineering.',
  },
  {
    title: 'Full-Stack Web Development Using MEARN',
    institution: 'Information Technology Institute (ITI)',
    period: 'Aug – Dec 2021',
    detail: 'Intensive code camp, with an e-commerce website as the graduation project.',
    certificateUrl: '/certificates/iti-mearn.jpg',
  },
  {
    title: 'BEng, Metallurgical and Materials Engineering',
    institution: 'Suez University',
    period: '2015 – 2020',
    detail: 'Faculty of Petroleum and Mining Engineering.',
  },
];
