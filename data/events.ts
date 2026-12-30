// Календарь событий. Каждый факт взят с официальной страницы организатора
// (проверено 30.12.2026). IPAS не организует эти события — везде указан организатор.
// Прошедшие события скрываются автоматически по дате окончания.
import type { IpasEvent } from '../lib/types';

export interface CalendarEvent extends IpasEvent {
  kind: 'congress' | 'conference' | 'session';
  organiser: string;
  time_label?: string;
  link_label?: string;       // подпись основной ссылки
  note?: string;             // состояние регистрации
  featured?: boolean;        // кандидат в крупное объявление на главной
}

const IPI = 'International Psychotherapy Institute (IPI)';
const SITE = 'https://theipi.org';
const WEEKENDS = `${SITE}/ipi-2026-2027-weekend-conferences/`;
const ONLINE = 'Online (Zoom)';

function speakerSeries(
  id: string, date: string, session: number, title: string,
  speaker: string, page: string, register: string,
): CalendarEvent {
  return {
    id, kind: 'session', starts_at: date, title, organiser: IPI, source: 'ipi',
    location: ONLINE, time_label: '9:00–11:00 a.m. US Eastern',
    description: `Master Speaker Series, session ${session}, with ${speaker}.`,
    source_url: `${SITE}/event/${page}/`,
    register_url: `${SITE}/register/2026-2027-master-speaker-series/${register}/`,
  };
}

function coupleSeminar(
  id: string, date: string, title: string, speaker: string,
  page: string, register: string,
): CalendarEvent {
  return {
    id, kind: 'session', starts_at: date, title, organiser: IPI, source: 'ipi',
    location: ONLINE, time_label: '9:45–11:45 a.m. US Eastern',
    description: `Foundations of Psychoanalytic Couple Therapy seminar, with ${speaker}.`,
    source_url: `${SITE}/event/${page}/`,
    register_url: `${SITE}/register/2026-2027-foundations-of-psychoanalytic-couple-therapy/${register}/`,
  };
}

const LIST: CalendarEvent[] = [
  {
    id: 'wadp-vienna-2027',
    kind: 'congress',
    featured: true,
    title: '21st World Congress of the WADP — Vienna 2027',
    starts_at: '2027-03-22',
    ends_at: '2027-03-26',
    location: 'University of Vienna, Austria',
    organiser: 'World Association for Dynamic Psychiatry (WADP)',
    description:
      'Identity: Person, Group, Society — Implications for Psychotherapy and Psychiatry. Held in conjunction with the XXXIVth International Symposium of the German Academy for Psychoanalysis (DAP).',
    source_url: 'https://wadpinternational.com/home/congress-2027-vienna/',
    register_url: 'https://wadpinternational.com/home/congress-2027-vienna/registration/',
  },
  {
    id: 'wfp-bali-2027',
    kind: 'congress',
    featured: true,
    title: 'WFP Regional Meeting — Bali 2027 (with 6th ICOSPI and 8th BATIK)',
    starts_at: '2027-07-15',
    ends_at: '2027-07-17',
    location: 'Bali Nusa Dua Convention Center, Indonesia',
    organiser: 'ICOSPI, BATIK and the World Federation for Psychotherapy (WFP)',
    description:
      'Reimagining Global Mental Health: Integrating Culture, Spirituality, and Psychotherapy. Abstract submission deadline: 31 March 2027.',
    source_url: 'https://balicongress2027-batikicospiwfp.com/',
    link_label: 'Registration info',
    note: 'Registration is not open yet',
    register_url: 'https://balicongress2027-batikicospiwfp.com/registration',
  },
  {
    id: 'ipi-weekend-2027-02',
    kind: 'conference',
    title: 'IPI Weekend Conference with Claudio L. Eizirik, MD, PhD',
    starts_at: '2027-02-26',
    ends_at: '2027-02-28',
    location: 'Online',
    organiser: IPI,
    source: 'ipi',
    description: 'Psychodynamic weekend conference. The theme is to be announced.',
    source_url: `${WEEKENDS}#claudio`,
  },
  {
    id: 'ipi-weekend-2027-04',
    kind: 'conference',
    title: 'IPI Weekend Conference with Jan Abram, PhD',
    starts_at: '2027-04-23',
    ends_at: '2027-04-25',
    location: 'Hybrid — venue to be announced',
    organiser: IPI,
    source: 'ipi',
    description: 'Psychodynamic weekend conference. The theme is to be announced.',
    source_url: `${WEEKENDS}#jan`,
  },
  coupleSeminar('ipi-8312', '2027-01-13', 'Notes on the Healing Couple', 'Jim Poulton, PhD',
    'notes-on-the-healing-couple',
    'notes-on-the-healing-couple-with-jim-poulton-phd'),
  speakerSeries('ipi-8385', '2027-01-15', 5,
    'Who Are We and When Are We? The Ontological Dimension of Psychotherapy', 'Michael Stadter',
    'who-are-we-and-when-are-we-the-ontological-dimension-of-psychotherapy',
    'january-15-2027-michael-stadter-who-are-we-and-when-are-we-the-ontological-dimension-of-psychotherapy'),
  {
    id: 'ipi-9501',
    kind: 'session',
    title: 'Culture, Technology, and Human Relationships: A Psychoanalytic and Psychodynamic Perspective',
    starts_at: '2027-01-22',
    location: ONLINE,
    time_label: '8:50 a.m. – 12:35 p.m. US Eastern',
    organiser: IPI,
    source: 'ipi',
    description: 'Introductory session of the Combined Child Analytic and Child Psychotherapy Program.',
    source_url: `${SITE}/event/child-program-introductory-session/`,
  },
  coupleSeminar('ipi-8315', '2027-01-27',
    'Consensual non-monogamy in the psychoanalytic consulting room', 'Leslie Malchy, PhD candidate',
    'consensual-non-monogamy-in-the-psychoanalytic-consulting-room',
    'consensual-non-monogamy-in-the-psychoanalytic-consulting-room-with-leslie-malchy-phd'),
  coupleSeminar('ipi-8318', '2027-02-10',
    'Paranoid-schizoid and depressive positions in couple relations, and coexisting diverse internal couple object relations',
    'Aleksandra Novakovic',
    'paranoid-schizoid-and-depressive-positions-in-couple-relations-and-coexisting-diverse-internal-couple-object-relations',
    'paranoid-schizoid-and-depressive-positions-in-couple-relations-and-coexisting-diverse-internal-couple-object-relations-with-aleksandra-novakovic'),
  speakerSeries('ipi-8389', '2027-02-12', 6, 'The Touch of the Voice', 'Jeanne Magagna',
    'the-touch-of-the-voice',
    'february-12-2027-jeanne-magagna-the-touch-of-the-voice'),
  coupleSeminar('ipi-8321', '2027-02-17',
    'An attachment perspective on violence in couple relationships', 'Chris Clulow',
    'an-attachment-perspective-on-violence-in-couple-relationships',
    'an-attachment-perspective-on-violence-in-couple-relationships-with-chris-clulow'),
  coupleSeminar('ipi-8324', '2027-03-03',
    'What we refuse to know: shame and homophobia in all sexualities', 'Leezah Hertzmann',
    'what-we-refuse-to-know-shame-and-homophobia-in-all-sexualities',
    'what-we-refuse-to-know-shame-and-homophobia-in-all-sexualities-with-leezah-hertzmann'),
  speakerSeries('ipi-8393', '2027-03-05', 7,
    'The Elasticity of Time in Psychoanalysis: Negotiating Different Temporalities in the Session',
    'Catalina Bronstein',
    'the-elasticity-of-time-in-psychoanalysis-negotiating-different-temporalities-in-the-session',
    'march-5-2027-catalina-bronstein-the-elasticity-of-time-in-psychoanalysis-negotiating-different-temporalities-in-the-session'),
  coupleSeminar('ipi-8328', '2027-04-07', 'Case Presentation, with Jill Scharff, discussant', 'Tammy Katz',
    'case-presentation-with-jill-scharff-discussant',
    'case-presentation-with-jill-scharff-discussant-with-tammy-katz'),
  speakerSeries('ipi-8397', '2027-04-09', 8,
    'When the Body Speaks the Loudest: Somatic Expressions of Unrepresented States', 'Janine Wanlass',
    'when-the-body-speaks-the-loudest-somatic-expressions-of-unrepresented-states',
    'april-9-2027-janine-wanlass-when-the-body-speaks-the-loudest-somatic-expressions-of-unrepresented-states'),
  coupleSeminar('ipi-8331', '2027-04-14', 'Case Presentation, with Elizabeth Palacios, discussant',
    'Yardena Kaldes',
    'case-presentation-with-elizabeth-palacios-discussant',
    'case-presentation-with-elizabeth-palacios-discussant-with-yardena-kaldes-discussant'),
  coupleSeminar('ipi-8334', '2027-05-05', 'Individual psychoanalysis following couple treatment',
    'Olga Khokhlova',
    'individual-psychoanalysis-following-couple-treatment',
    'individual-psychoanalysis-following-couple-treatment-with-olga-khokhlova'),
  speakerSeries('ipi-8401', '2027-05-07', 9, 'Analysis of a Gender Diverse Patient', 'Karen Sherwood',
    'analysis-of-a-gender-diverse-patient',
    'may-7-2027-karen-sherwood-analysis-of-a-gender-diverse-patient'),
];

export const EVENTS: CalendarEvent[] = [...LIST].sort((a, b) =>
  a.starts_at.localeCompare(b.starts_at));
