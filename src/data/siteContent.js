/**
 * Static editorial copy and platform capability labels (zero fabricated metrics or testimonials).
 */
export const HERO_HIGHLIGHTS = [
  { title: 'Online & Offline', subtitle: 'Home, remote, or hybrid sessions' },
  { title: 'Privacy-First Gate', subtitle: 'Contact info locked until sign-in' },
  { title: 'Maps Integration', subtitle: 'Check offline travel before applying' },
  { title: 'WhatsApp Handoff', subtitle: 'Direct coordinator messaging' },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Browse structured tuition briefs',
    description:
      'Filter listings by subject, class level, city locality, teaching mode, and live status—without messy forwarded chat posts.',
    audience: 'Discovery',
  },
  {
    step: '02',
    title: 'Create your tutor profile once',
    description:
      'Add your qualifications, subjects, preferred teaching mode, and expected fee so coordinators can match you accurately.',
    audience: 'One-time setup',
  },
  {
    step: '03',
    title: 'Unlock details & connect directly',
    description:
      'Signed-in tutors access full schedules, exact map locations for offline classes, and direct WhatsApp links to coordinate a trial session.',
    audience: 'Direct handoff',
  },
];

export const TUTOR_BENEFITS = [
  {
    title: 'Clean, structured tuition cards',
    description:
      'Every listing displays subject, class, syllabus, fee range, schedule, and Active or Filled status clearly upfront.',
  },
  {
    title: 'Direct WhatsApp & Maps access',
    description:
      'Open offline localities straight on Google Maps and message coordinators via pre-filled WhatsApp links.',
  },
  {
    title: 'Flexibility across teaching modes',
    description:
      'Pick pure online sessions, nearby home tuitions, or hybrid teaching schedules that fit your availability.',
  },
  {
    title: 'Clear fee expectations upfront',
    description:
      'Review the expected budget or hourly rate ahead of time before reaching out.',
  },
];

export const STUDENT_BENEFITS = [
  {
    title: 'Matched by academic level & syllabus',
    description:
      'Connect with educators aligned to CBSE, ICSE, IB, State Intermediate, JEE/NEET, or B.Tech coursework.',
  },
  {
    title: 'Protected contact privacy',
    description:
      'Family phone numbers, addresses, and meeting links stay gated behind tutor sign-in.',
  },
  {
    title: 'Clear weekly accountability',
    description:
      'Each tuition brief defines learning goals, weekly cadence, and timings before the first session.',
  },
  {
    title: 'Direct coordinator support',
    description:
      'Update a requirement or mark a filled position cleanly through the coordinator desk.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Why are contact details and WhatsApp links hidden on tuition pages?',
    a: 'To protect student and family privacy, LearnGrid shows the academic overview publicly while gating phone numbers, exact addresses, and joining links behind tutor authentication.',
  },
  {
    q: 'How do I connect my own database and backend API?',
    a: 'Set VITE_API_BASE_URL in your .env file (for example, http://localhost:3000/api/v1) and implement the documented REST endpoints in your NestJS + MongoDB backend. All data calls flow cleanly through src/services/.',
  },
  {
    q: 'Can tutors teach both online and offline tuitions?',
    a: 'Yes. During registration tutors can choose Online, Offline, or Both, and filter active tuitions by teaching mode and locality.',
  },
  {
    q: 'How do offline tuition locations work?',
    a: 'Offline and hybrid listings display the locality and city publicly along with a "View Location on Google Maps" button. Exact street details appear only to authorized signed-in tutors.',
  },
  {
    q: 'What happens when a tuition requirement is filled?',
    a: 'Listings display a Filled badge so tutors immediately know whether to focus on Active opportunities. You can filter the directory to show only Active tuitions.',
  },
];

export const PLATFORM_VALUES = [
  {
    number: '01',
    title: 'Clarity over clutter',
    description:
      'We replace chaotic tuition chat forwards with clean, searchable briefs using consistent academic fields.',
  },
  {
    number: '02',
    title: 'Privacy by architecture',
    description:
      'Public visitors explore requirements freely while sensitive contact details remain separated for authorized educators.',
  },
  {
    number: '03',
    title: 'Built for real educators',
    description:
      'Whether you teach evenings alongside university or full-time for board exams, LearnGrid keeps scheduling straightforward.',
  },
];
