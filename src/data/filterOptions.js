/**
 * Filter and form taxonomy options (no mock listings).
 * When your database grows, you can optionally fetch dynamic options from
 * `GET /api/v1/tuitions/meta`.
 */
export const SUBJECT_OPTIONS = [
  'All Subjects',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Computer Science',
  'English',
  'Science',
  'Economics',
];

export const CLASS_OPTIONS = [
  'All Classes',
  'Class 1–5 / 6–8',
  'Class 9–10',
  'Intermediate (11–12)',
  'B.Tech / UG',
];

export const LOCATION_OPTIONS = [
  'All Locations',
  'Hyderabad',
  'Bengaluru',
  'Pune',
  'Mumbai',
  'Delhi',
  'Chennai',
  'Online',
];

export const MODE_OPTIONS = ['All Modes', 'Online', 'Offline', 'Both'];
export const STATUS_OPTIONS = ['All Status', 'Active', 'Filled'];

export const CLASS_MULTI_SELECT = [
  'Classes 1–5',
  'Classes 6–8',
  'Classes 9–10',
  'Intermediate (11–12)',
  'B.Tech / Engineering',
  'UG / Degree',
  'Competitive Exams (JEE / NEET)',
];
