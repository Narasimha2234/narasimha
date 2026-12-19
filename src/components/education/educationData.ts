export const education = {
  degree: 'Bachelor of Technology',
  field: 'Electrical and Electronics Engineering',
  school: 'DNR College of Engineering and Technology',
  location: 'Bhimavaram, Andhra Pradesh',
  from: '2020',
  to: '2023',
  score: '7.6 / 10',
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  /** Only set when a real certificate URL exists. */
  url?: string;
};

/** Add an entry and the index grows; nothing else needs to change. */
export const certifications: Certification[] = [
  { name: 'Java Fullstack Course', issuer: 'JSpiders', date: '2024' },
  { name: 'Web Development using VS Code', issuer: 'JSpiders', date: '2024' },
  { name: 'Microsoft Java Concepts', issuer: 'Infosys Springboard', date: '2024' },
];
