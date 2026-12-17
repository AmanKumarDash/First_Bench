export const trackCategories = [
  'All tracks',
  'School learning',
  'Exam preparation',
  'Skills & interests',
];

export const learningTracks = [
  {
    name: 'Bright Beginnings',
    category: 'School learning',
    stage: 'Proposed • Nursery to Class 4',
    label: 'EARLY SCHOOL YEARS',
    description: 'A gentle place to build learning habits, revisit core ideas and make room for questions.',
    focus: ['Reading and number foundations', 'Learner-paced practice', 'Confidence to ask'],
  },
  {
    name: 'Curiosity Crew',
    category: 'School learning',
    stage: 'Proposed • Class 5 to 7',
    label: 'FOUNDATIONS & EXPLORATION',
    description: 'Subject support for learners exploring new topics and developing steady study routines.',
    focus: ['Core concept practice', 'Subject exploration', 'Helpful study habits'],
  },
  {
    name: 'Concept Compass',
    category: 'School learning',
    stage: 'Proposed • Class 8 to 10',
    label: 'SUBJECT SUPPORT',
    description: 'Focused time to unpack school topics, practise problem-solving and plan revision.',
    focus: ['Topic-by-topic clarity', 'Guided practice', 'Revision planning'],
  },
  {
    name: 'Next Chapter',
    category: 'School learning',
    stage: 'Proposed • Class 11 to 12',
    label: 'SENIOR SCHOOL STUDY',
    description: 'A learning plan shaped around chosen subjects, school goals and the learner’s next steps.',
    focus: ['Subject-focused practice', 'Independent study routines', 'Goals to discuss'],
  },
  {
    name: 'Exam Elevate',
    category: 'Exam preparation',
    stage: 'Proposed • Exam-focused',
    label: 'EXAM-SEASON SUPPORT',
    description: 'A preparation outline for reviewing topics, practising questions and organising revision.',
    focus: ['Topic review', 'Practice planning', 'Exam goals to confirm'],
  },
  {
    name: 'Creative Spark',
    category: 'Skills & interests',
    stage: 'Proposed • Skills & interests',
    label: 'BEYOND THE CLASSROOM',
    description: 'A place to explore a personal interest or practical skill, subject to educator availability.',
    focus: ['Learner interests', 'Skill exploration', 'Availability to confirm'],
  },
];

export const learningTrackNames = learningTracks.map((track) => track.name);
