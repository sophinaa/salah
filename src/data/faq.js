import { REVIEW } from './review.js';

/** Frequently asked questions. Answers are written to be cautious and general. */
export const FAQ = [
  {
    id: 'more-correct',
    q: 'Is one madhhab more correct than the others?',
    a: [
      'This guide does not rank the schools. All four are long-established, recognised schools of Sunni Islam, and their scholars studied, cited and respected one another for centuries.',
      'Their differences come from legitimate scholarly interpretation — for example, different narrations reaching scholars in different cities, different methods of weighing evidence, and different readings of the Arabic.',
    ],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'must-follow',
    q: 'Do I have to follow a madhhab?',
    a: [
      'Most people do not have the training to derive rulings directly from the sources, so they follow qualified scholarship. Following one of the established schools is the most common and structured way of doing this.',
      'Scholars have discussed this question in detail. A trusted local teacher can explain it in a way that fits your situation.',
    ],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'which',
    q: 'How do I know which madhhab to follow?',
    a: [
      'People commonly follow the madhhab taught by their family, their local mosque or a trusted teacher. Learning within a community makes it much easier to ask questions and practise consistently.',
      'You do not need to choose based on which practice appears easiest. If you are unsure, ask your local imam.',
    ],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'hands-valid',
    q: 'Is my prayer valid if I raise my hands differently?',
    a: [
      'The differences between the schools over raising the hands generally concern sunnah acts rather than the essentials of the prayer, so they do not usually affect validity.',
      'If you have a specific concern about your own prayer, ask a qualified teacher.',
    ],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'behind-imam',
    q: 'Can I pray behind an imam from another madhhab?',
    a: [
      'Muslims following different schools have prayed together in congregation throughout history, and scholars across the schools have generally permitted this.',
      'The manuals discuss some technical details. In practice, follow the imam’s movements, and ask a teacher if you have a particular question.',
    ],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'hands-sides',
    q: 'Why do some people place their hands by their sides?',
    a: [
      'Leaving the hands by the sides while standing (sadl) is the well-known practice in the Maliki school, which gives weight to the established practice of the people of Madinah. Folding the hands is also recognised within the school.',
    ],
    links: [{ label: 'Compare hand positions', href: '#/compare?topic=hands' }],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'ameen-aloud',
    q: 'Why do some people say Ameen aloud?',
    a: [
      'In the Shafi‘i and Hanbali schools, Ameen is said aloud in prayers where the imam recites aloud, based on narrations those schools rely on. Hanafis and Malikis generally say it quietly, based on their own reading of the evidence.',
    ],
    links: [{ label: 'Compare saying Ameen', href: '#/compare?topic=ameen' }],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'qunut-fajr',
    q: 'Why is qunut recited in some Fajr prayers?',
    a: [
      'The Maliki and Shafi‘i schools regard qunut in Fajr as recommended — Malikis commonly before ruku‘ and Shafi‘is after rising from ruku‘ in the second rak‘ah. The Hanafi and Hanbali schools do not perform it regularly in Fajr; Hanbalis recite it at times of communal calamity.',
    ],
    links: [{ label: 'Compare qunut in Fajr', href: '#/compare?topic=qunut' }],
    reviewStatus: REVIEW.AWAITING,
  },
  {
    id: 'change',
    q: 'Can I change the madhhab selected in the guide?',
    a: [
      'Yes. Use the madhhab button in the header or the navigation menu at any time. Your choice is saved only on this device.',
      'The guide is designed to help you practise one school consistently, so it is best to settle on the school you are being taught rather than switching between them for individual rulings.',
    ],
    reviewStatus: REVIEW.AWAITING,
  },
];
