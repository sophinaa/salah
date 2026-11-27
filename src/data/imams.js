/**
 * The four Imams: lives and legal methodology.
 *
 * SOURCE: Muhammad Abu Zahra, The Four Imams (see SOURCES['abu-zahra']).
 * Every item here was checked against that book. Nothing comes from anywhere else.
 *
 * Each item is one of two kinds:
 *  - kind 'quote': the book's own words, copied exactly (the translation by Aisha Bewley).
 *  - kind 'summary': our own plain-English summary of what the book says in that section.
 *    It is not the book's wording.
 *
 * `ref` locates the passage:
 *  - part: which of the book's four parts
 *  - section: the section heading, as printed in the book
 *  - from: the page that section starts on, taken from the book's table of contents.
 *    The copy we read does not show page numbers inside the text. So we give the
 *    section's first page, not the exact page of each sentence.
 *  - copy: the page number in the PDF copy that was read. This is for reviewers only
 *    and is not shown on the site.
 *
 * These profiles were checked against the source. They are NOT yet approved by a
 * scholar, so reviewStatus stays AWAITING until a qualified reviewer signs off.
 */
import { REVIEW, SOURCE_STATUS } from './review.js';

const MALIK = 'Malik ibn Anas';
const HANIFA = 'Abu Hanifa';
const SHAFII = 'Imam ash-Shafi‘i';
const AHMAD = 'Ahmad ibn Hanbal';
const FOREWORD = 'Foreword';

export const IMAMS = {
  maliki: {
    name: 'Imam Malik ibn Anas',
    dates: '93–179 AH / 712–795 CE',
    datesRef: { part: MALIK, section: 'The Life of Malik ibn Anas', from: 1, copy: 13 },
    place: 'Madinah',
    life: [
      {
        heading: 'His life in Madinah',
        items: [
          { kind: 'quote', text: 'He was born and lived his whole life in Madina and saw the traces of the Companions and Followers and the grave of the Prophet, may Allah bless him and grant him peace, and all the great places there.', ref: { part: MALIK, section: 'Malik’s birth and lineage', from: 1, copy: 13 } },
          { kind: 'summary', text: 'Scholars give different years for his birth, from 90 to 98 AH. The book says 93 AH is the most widely accepted, and reports that Malik himself said he was born in 93.', ref: { part: MALIK, section: 'Malik’s birth and lineage', from: 1, copy: 13 } },
        ],
      },
      {
        heading: 'Inheriting the scholarship of Madinah',
        items: [
          { kind: 'quote', text: 'Such was Madina in the time when Malik was growing up: it was the cradle of the Sunna and the home of fatwa.', ref: { part: MALIK, section: 'Malik’s youth and studies', from: 3, copy: 16 } },
          { kind: 'summary', text: 'He memorised the Qur’an young, then turned to hadith. On his mother’s advice he first studied with Rabi‘a. He spent about seven years with Ibn Hurmuz, and also learned from Nafi‘, the client of Ibn ‘Umar, and from Ibn Shihab az-Zuhri.', ref: { part: MALIK, section: 'Malik’s youth and studies', from: 3, copy: 16 } },
          { kind: 'quote', text: 'He confined himself to two areas of knowledge: hadith and fiqh.', ref: { part: MALIK, section: 'Malik’s youth and studies', from: 3, copy: 17 } },
        ],
      },
      {
        heading: 'The Muwatta’ and his teaching',
        items: [
          { kind: 'quote', text: 'It is considered to be both the first book written on hadith and the first on fiqh.', ref: { part: MALIK, section: 'The Muwatta’', from: 70, copy: 74 } },
          { kind: 'summary', text: 'The book quotes Ibn Hajar’s description of the Muwatta’: Malik brought together strong hadiths of the people of the Hijaz, statements of the Companions, and the fatwas of the Followers (Tabi‘un) and those after them.', ref: { part: MALIK, section: 'The Muwatta’', from: 70, copy: 75 } },
          { kind: 'summary', text: 'Malik only left Madinah to perform Hajj, and is not known to have left the Hijaz. He taught for about sixty years. Students came to him from Khorasan, Iraq and Syria, though most were from Madinah, Egypt and North Africa.', ref: { part: MALIK, section: 'Some of Malik’s Students', from: 82, copy: 85 } },
        ],
      },
      {
        heading: 'How the Maliki school developed',
        items: [
          { kind: 'summary', text: 'The book says Malik’s fiqh was passed on in two ways: through his books, above all the Muwatta’, and through his students. ‘Abdullah ibn Wahb spread it in Egypt and the Maghrib. ‘Abdu’r-Rahman ibn al-Qasim was the source Sahnun relied on when he recorded Malik’s teaching in the Mudawwana.', ref: { part: MALIK, section: 'Some of Malik’s Students', from: 82, copy: 85 } },
        ],
      },
    ],
    method: {
      intro: { kind: 'quote', text: 'Malik did not record the fundamental principles on which he based his school…', ref: { part: MALIK, section: 'The Fundamental Principles of Malik’s Fiqh', from: 88, copy: 90 } },
      items: [
        { kind: 'summary', text: 'Later scholars of his school worked out his principles from his rulings. The book says the most precise list is al-Qarafi’s: the Qur’an, the Sunna, the consensus of the people of Madinah, analogy, the statement of a Companion, public interest (masalih mursala), custom (‘urf) and common usage (‘adat), blocking the means (sadd adh-dhara’i‘), presumption of continuity (istishab), and discretion (istihsan).', ref: { part: MALIK, section: 'The Fundamental Principles of Malik’s Fiqh', from: 88, copy: 91 } },
        { kind: 'quote', text: 'Malik, may Allah be pleased with him, considered the practice of the people of Madina to be a legal source on which he relied in his fatwas.', ref: { part: MALIK, section: 'The Practice of the People of Madina', from: 101, copy: 102 } },
        { kind: 'summary', text: 'The book stresses that Malik did not invent this method. Followers (Tabi‘un) and scholars before him used it, and it became linked to his name because of how many fatwas he gave. In the book’s words, “in that respect he was a follower, not an originator.”', ref: { part: MALIK, section: 'The Practice of the People of Madina', from: 101, copy: 103 } },
        { kind: 'summary', text: 'In its conclusion, the book describes his principles as flexible, as aimed at bringing about the greatest benefit, and as closely connected to one another.', ref: { part: MALIK, section: 'Conclusion', from: 110, copy: 110 } },
      ],
    },
  },

  hanafi: {
    name: 'Imam Abu Hanifa, an-Nu‘man ibn Thabit',
    dates: '80–150 AH',
    datesRef: { part: HANIFA, section: 'His birth and lineage', from: 123, copy: 117 },
    place: 'Kufa, Iraq',
    life: [
      {
        heading: 'His life in Kufa',
        items: [
          { kind: 'quote', text: 'According to most sources, Abu Hanifa was born in Kufa in 80 AH.', ref: { part: HANIFA, section: 'His birth and lineage', from: 123, copy: 117 } },
          { kind: 'summary', text: 'The book says it is agreed that he died in 150 AH, and that reliable sources state that he was Persian.', ref: { part: HANIFA, section: 'His birth and lineage', from: 123, copy: 117 } },
        ],
      },
      {
        heading: 'His intellectual environment',
        items: [
          { kind: 'summary', text: 'The book describes three fields of learning in his time: debates about doctrine among the sects (kalam), the study of hadith, and fiqh. One report has him weighing every science before choosing fiqh. Another says he debated in kalam for years, travelling to Basra many times, before turning fully to fiqh.', ref: { part: HANIFA, section: 'His involvement in learning', from: 128, copy: 122 } },
          { kind: 'summary', text: 'He studied fiqh with Hammad ibn Abi Sulayman and stayed with him, by his own account, for eighteen years. He only began teaching on his own after Hammad died in 120 AH, when he took over Hammad’s circle in his forties.', ref: { part: HANIFA, section: 'His involvement in learning', from: 128, copy: 125 } },
        ],
      },
      {
        heading: 'His integrity under pressure',
        items: [
          { kind: 'summary', text: 'The book reports that the Umayyad governor Ibn Hubayra offered him an official post. He refused and was imprisoned and flogged for it.', ref: { part: HANIFA, section: 'His position in respect of the revolutionary movements of his time', from: 137, copy: 132 } },
          { kind: 'summary', text: 'Later the Abbasid khalif al-Mansur wanted to make him a judge (qadi), and he refused again.', ref: { part: HANIFA, section: 'His relations with the Abbasids', from: 138, copy: 137 } },
        ],
      },
      {
        heading: 'His students and the spread of the school',
        items: [
          { kind: 'summary', text: 'Abu Yusuf (133–182 AH) served as qadi under three khalifs. The book says that through this appointment “the Hanafi school was put on a firm footing”, because his reasoning was tested on everyday cases.', ref: { part: HANIFA, section: 'Abu Yusuf', from: 232, copy: 214 } },
          { kind: 'summary', text: 'Muhammad ibn al-Hasan ash-Shaybani (132–189 AH) was about eighteen when Abu Hanifa died. He also studied with Malik for three years, and compiled a fuller record of the fiqh of Iraq than Abu Yusuf.', ref: { part: HANIFA, section: 'Muhammad ash-Shaybani', from: 235, copy: 216 } },
          { kind: 'summary', text: 'The book explains that the Hanafi school combines Abu Hanifa’s positions with those of his students, who were independent scholars (mujtahids) in their own right. After his death, Abu Yusuf and ash-Shaybani took it from Kufa to Baghdad.', ref: { part: HANIFA, section: 'Concluding Note', from: 254, copy: 235 } },
          { kind: 'quote', text: 'His school, through its historical association with the Abbasid and Ottoman khalifates and Moghul rule in India, is the most widespread of all the schools of fiqh.', ref: { part: FOREWORD, section: 'Foreword (by the publisher)', from: 'i', copy: 3 } },
        ],
      },
    ],
    method: {
      intro: { kind: 'quote', text: 'When I do not find the ruling in the Book of Allah or the Sunna of the Messenger of Allah I can then take the statement of his Companions if I wish and leave those of other people.', note: 'Abu Hanifa’s own words, as the book quotes them from The History of Baghdad.', ref: { part: HANIFA, section: 'Abu Hanifa and legal evidence', from: 242, copy: 224 } },
      items: [
        { kind: 'quote', text: 'the order of legal evidence used by Abu Hanifa was the Book, then the Sunna, then the statements of the Companions, then consensus, then analogy, then istihsan and lastly custom.', ref: { part: HANIFA, section: 'Abu Hanifa and legal evidence', from: 242, copy: 224 } },
        { kind: 'summary', text: 'Abu Hanifa did not leave a detailed written method. Later Hanafi scholars, such as al-Bazdawi, worked out the school’s principles from his statements and rulings.', ref: { part: HANIFA, section: 'The fundamental principles on which Abu Hanifa based his fiqh', from: 241, copy: 223 } },
        { kind: 'summary', text: 'He used analogy (qiyas) a great deal. The book says one reason is that fewer hadiths were found in Iraq. He also reasoned about cases that had not yet happened, so that answers would be ready. But for rulings on acts of worship, he did not look for underlying reasons, because analogy was of no use there.', ref: { part: HANIFA, section: 'Analogy', from: 250, copy: 231 } },
        { kind: 'summary', text: 'Where strict analogy would lead to an unsuitable result, he used discretion (istihsan). Where there was no text, analogy or istihsan, he looked to the custom of the Muslims.', ref: { part: HANIFA, section: 'Istihsan (Discretion)', from: 252, copy: 232 } },
      ],
    },
  },

  shafii: {
    name: 'Imam Muhammad ibn Idris ash-Shafi‘i',
    dates: '150–204 AH / 767–820 CE',
    datesRef: { part: SHAFII, section: 'Imam ash-Shafi‘i (150/767 – 204/820)', from: 257, copy: 236 },
    place: 'Makkah, Madinah, Baghdad and Egypt',
    life: [
      {
        heading: 'His early life',
        items: [
          { kind: 'quote', text: 'I was born in Ghazza in 150 and taken to Makka when I was two.', note: 'Ash-Shafi‘i’s words, as reported by Yaqut. The book adds that another report says he was ten when he arrived in Makka.', ref: { part: SHAFII, section: 'Birth, Lineage and Life History', from: 261, copy: 238 } },
          { kind: 'summary', text: 'He was from Quraysh but grew up a poor orphan. As a boy he memorised the Qur’an, then hadith, and worked to master clear, eloquent Arabic.', ref: { part: SHAFII, section: 'Birth, Lineage and Life History', from: 261, copy: 239 } },
        ],
      },
      {
        heading: 'His teachers and travels',
        items: [
          { kind: 'summary', text: 'In Makkah, Muslim ibn Khalid az-Zanji gave him permission to give fatwa. He then read and memorised Malik’s Muwatta’ before travelling to Madinah to study with Malik. He stayed with Malik until Malik died in 179 AH.', ref: { part: SHAFII, section: 'His quest for knowledge', from: 263, copy: 239 } },
          { kind: 'summary', text: 'In 184 AH he was brought to Baghdad to stand trial on a false political accusation, and was saved. He then studied with Muhammad ibn al-Hasan ash-Shaybani, the leading bearer of the fiqh of Iraq.', ref: { part: SHAFII, section: 'His trial', from: 265, copy: 241 } },
          { kind: 'quote', text: 'thus combining the fiqh of the Hijaz with the fiqh of Iraq.', ref: { part: SHAFII, section: 'His trial', from: 265, copy: 243 } },
          { kind: 'summary', text: 'He taught in Makkah for about nine years, returned to Baghdad in 195 AH, and moved to Egypt in 199 AH. He died in Fustat at the end of Rajab 204 AH, aged 54. The book notes that when his views came to differ from Malik’s, he did not criticise Malik or call his opinions wrong.', ref: { part: SHAFII, section: 'His trial', from: 265, copy: 243 } },
        ],
      },
      {
        heading: 'His earlier and later positions',
        items: [
          { kind: 'summary', text: 'The book divides his work into three stages: Makkah, Baghdad on his second visit, and Egypt. In Egypt he reviewed all his earlier opinions and rewrote his Risala.', ref: { part: SHAFII, section: 'The fiqh of ash-Shafi‘i', from: 339, copy: 306 } },
          { kind: 'quote', text: 'He studied his opinions on secondary rulings and jettisoned some of them for new positions, replacing the old position with the new position to which he had been guided.', ref: { part: SHAFII, section: 'The fiqh of ash-Shafi‘i', from: 339, copy: 308 } },
        ],
      },
      {
        heading: 'His students and the spread of the school',
        items: [
          { kind: 'summary', text: 'He had students at every stage. In Egypt, al-Buwayti took over his teaching circle. Al-Muzani wrote summaries of his school, including the Mukhtasar. Ar-Rabi‘ ibn Sulayman al-Muradi passed on all of his books.', ref: { part: SHAFII, section: 'Ash-Shafi‘i’s students', from: 342, copy: 309 } },
        ],
      },
    ],
    method: {
      intro: { kind: 'quote', text: 'His fiqh unites the people of opinion (ra’y) and the people of hadith in a balanced manner.', ref: { part: SHAFII, section: 'Preface', from: 259, copy: 236 } },
      items: [
        { kind: 'summary', text: 'The book says that on his second visit to Baghdad he first wrote down his Risala, which set out the basis of the principles of fiqh (usul al-fiqh). It says he “transformed fiqh into a total science”, deriving general rules rather than collecting individual fatwas.', ref: { part: SHAFII, section: 'His trial', from: 265, copy: 244 } },
        { kind: 'summary', text: 'He ranked the evidence in five levels: first, the Book and the firm Sunna together; second, consensus; third, a Companion’s statement that no other Companion opposed; fourth, choosing among differing Companion views the one closest to the Book and Sunna; fifth, analogy based on these.', ref: { part: SHAFII, section: 'The evidence for judgements according to ash-Shafi‘i', from: 362, copy: 327 } },
        { kind: 'quote', text: 'Ash-Shafi‘i was the first to formulate the rules of analogy and explain its basis.', ref: { part: SHAFII, section: 'Analogy', from: 377, copy: 340 } },
        { kind: 'summary', text: 'He rejected discretion (istihsan) that does not rest on a text, consensus or analogy. The book quotes his words: “There is no fatwa by istihsan since istihsan is not mandatory nor does it fall into one of these categories.”', ref: { part: SHAFII, section: 'The invalidation of istihsan', from: 378, copy: 341 } },
      ],
    },
  },

  hanbali: {
    name: 'Imam Ahmad ibn Hanbal',
    dates: '164–241 AH / 780–855 CE',
    datesRef: { part: AHMAD, section: 'Birth and lineage', from: 391, copy: 350 },
    place: 'Baghdad',
    life: [
      {
        heading: 'His life and dedication to hadith',
        items: [
          { kind: 'summary', text: 'He was born in Baghdad in Rabi‘ al-Awwal 164 AH and died there on 12 Rabi‘ al-Awwal 241 AH. The book records that no fewer than 300,000 people attended his funeral.', ref: { part: AHMAD, section: 'Birth and lineage', from: 391, copy: 350 } },
          { kind: 'summary', text: 'The first hadiths he wrote down were from Qadi Abu Yusuf, but he soon devoted himself to the hadith scholars. He began studying hadith in 179 AH and travelled to Iraq, Syria and the Hijaz to collect it.', ref: { part: AHMAD, section: 'Upbringing and education', from: 393, copy: 352 } },
          { kind: 'quote', text: 'He may have been the first muhaddith to collect the hadiths of every region of the Muslim world and record them.', ref: { part: AHMAD, section: 'Upbringing and education', from: 393, copy: 353 } },
          { kind: 'summary', text: 'He met ash-Shafi‘i in Makkah and studied with him. The book says “Ahmad listened to him for his fiqh, not his transmission of hadiths”.', ref: { part: AHMAD, section: 'Imam Ahmad’s shaykhs', from: 431, copy: 386 } },
        ],
      },
      {
        heading: 'The Musnad',
        items: [
          { kind: 'quote', text: 'I created this book as a model for people to consult when they disagree about a sunna from the Messenger of Allah, may Allah bless him and grant him peace.', note: 'Imam Ahmad’s answer to his son ‘Abdullah, as the book quotes it.', ref: { part: AHMAD, section: 'The Musnad', from: 460, copy: 410 } },
        ],
      },
      {
        heading: 'His integrity and his ordeal',
        items: [
          { kind: 'summary', text: 'During the Inquisition (Mihna), the authorities tried to force scholars to declare that the Qur’an was created. Imam Ahmad refused. Under al-Mu‘tasim he was flogged repeatedly during about twenty-eight months of imprisonment. Under al-Wathiq he was forbidden to meet people.', ref: { part: AHMAD, section: 'The Inquisition (Mihna): its causes and stages', from: 407, copy: 365 } },
          { kind: 'summary', text: 'The book describes him as avoiding the khalifs completely, “refusing to take money or appointments from them in any manner whatsoever.”', ref: { part: AHMAD, section: 'Ahmad’s refusal of appointments and stipends from the khalifs', from: 420, copy: 376 } },
        ],
      },
      {
        heading: 'His students and the later Hanbali school',
        items: [
          { kind: 'summary', text: 'Imam Ahmad wrote no book of fiqh and disliked his opinions being written down. The book quotes him saying: “Do not write down my opinion. I might say something today and retract it tomorrow.” His fiqh therefore reached later generations through his students.', ref: { part: AHMAD, section: 'The transmission of Ahmad’s fiqh', from: 462, copy: 411 } },
          { kind: 'summary', text: 'Abu Bakr al-Khallal travelled widely to gather Ahmad’s rulings from his students and family. He taught them at the Mahdi Mosque in Baghdad, which the book calls the circle from which the Hanbali school spread.', ref: { part: AHMAD, section: 'Abu Bakr al-Khallal', from: 469, copy: 417 } },
        ],
      },
    ],
    method: {
      intro: { kind: 'quote', text: 'All of them are derived from the Sunna.', note: 'Said of the principles the Hanbalis attribute to Imam Ahmad.', ref: { part: AHMAD, section: 'Conclusion', from: 500, copy: 445 } },
      items: [
        { kind: 'summary', text: 'The book gives Ibn al-Qayyim’s five bases of his fatwas. First, firm texts, which he put even before Companions’ fatwas. Second, Companions’ fatwas that no one opposed. Third, where Companions differed, the view closest to the Book and Sunna. Fourth, mursal and weak (but not false) hadiths when nothing better existed, which he preferred to analogy. Fifth, analogy, as a last resort.', ref: { part: AHMAD, section: 'The foundations of deduction in Hanbali fiqh', from: 471, copy: 420 } },
        { kind: 'summary', text: 'The book adds that he also gave rulings by presumption of continuity (istishab), public interest (masalih) and judgement of the means (adh-dhara’i‘). It explains each as following the practice of the Companions.', ref: { part: AHMAD, section: 'Conclusion', from: 500, copy: 445 } },
      ],
    },
  },
};

/** Passages used once on the madhhabs page, outside any one Imam. */
export const BOOK_CONTEXT = [
  {
    kind: 'quote',
    text: 'It prescribes the prayer but does not give details of its pillars and times. The Prophet expounded them by action and said, “Pray as you saw me pray.”',
    note: '“It” is the Qur’an. The book is explaining how the Sunna gives the details of acts the Qur’an commands.',
    ref: { part: MALIK, section: 'The Sunna', from: 91, copy: 93 },
  },
  {
    kind: 'quote',
    text: 'adherents of all four schools frequently pray together in a single mosque.',
    ref: { part: FOREWORD, section: 'Foreword (by the publisher)', from: 'ii', copy: 4 },
  },
];

/** Our own sentence, not the book's. Shown labelled as our summary. */
export const IMAMS_MESSAGE =
  'The four Imams sought to follow the Qur’an and the Sunnah. Their differences developed through sincere scholarship, different evidence, different legal principles and different understandings of how evidence should be applied.';

export const IMAMS_STATUS = { sourceStatus: SOURCE_STATUS.CHECKED, source: 'abu-zahra', checkedOn: '2026-11-27', reviewStatus: REVIEW.AWAITING };
