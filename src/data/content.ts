/**
 * ALL TEXT THAT CHANGES LIVES HERE.
 * Class times, phone numbers, recommendations: edit this file only.
 */

export const contact = {
  whatsapp: "94777198096",
  phones: [
    { label: "077 719 8096", tel: "+94777198096" },
    { label: "075 909 8096", tel: "+94759098096" },
  ],
  facebook: "https://www.facebook.com/samithalakkhana.fernando",
  maxicon: "https://www.facebook.com/maxiconins",
  map: "https://www.google.com/maps/search/?api=1&query=Maxicon+Institute+Kiribathgoda+Sri+Lanka",
};

export const wa = (text: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export type Medium = "Sinhala" | "English";
export type ClassSlot = {
  grade: number;
  medium: Medium;
  day: string;
  time: string;
};

export const timetableYear = 2027;
export const grades = [6, 7, 8, 9, 10, 11];

/** From the 2027 flyers. Add grades 6 to 9 here when their times are set. */
export const classes: ClassSlot[] = [
  { grade: 10, medium: "Sinhala", day: "Tuesday", time: "3.30 – 5.30 pm" },
  { grade: 11, medium: "Sinhala", day: "Tuesday", time: "5.30 – 7.45 pm" },
  { grade: 11, medium: "English", day: "Thursday", time: "3.30 – 5.30 pm" },
  { grade: 10, medium: "English", day: "Thursday", time: "5.30 – 7.45 pm" },
];

export const qualifications: { title: string; from?: string }[] = [
  { title: "BBA (Special)", from: "University of Colombo" },
  { title: "Diploma in Statistics", from: "IASSL" },
  { title: "Certified Olympiad Lecturer" },
  { title: "AAT Past Finalist" },
  { title: "Diploma in English" },
];

export const seminars = [
  { photo: "final-2025", title: "O/L Final Seminar", meta: "The Last Game paper", alt: "Samitha walking through a full lecture hall in a blue polo, holding the Last Game seminar paper" },
  { photo: "final-2024-si", title: "Final Seminar 2024", meta: "Sinhala medium", alt: "Samitha speaking into a microphone among rows of students" },
  { photo: "final-2024-en", title: "Final Seminar 2024", meta: "English medium", alt: "Samitha in a black shirt walking between desks of students" },
  { photo: "champions", title: "Champions League 2024", meta: "Special paper series, awards ceremony", alt: "A student receives an award on stage at the Champions League 2024 ceremony" },
  { photo: "last-day-2025", title: "Last Day", meta: "2025 O/L batch", alt: "Samitha speaking into a microphone as streamers are held up around him" },
  { photo: "last-day-batch", title: "Last Day", meta: "The whole class, one frame", alt: "A large group of students posing together in a classroom" },
] as const;

export type Recommendation = {
  name: string;
  batch: string;
  text: string;
};

/**
 * Real words from real past students only.
 * Paste each one here as it arrives on WhatsApp, and it shows on the page:
 *   { name: "Full name", batch: "2025 O/L", text: "What they wrote" },
 */
export const recommendations: Recommendation[] = [];
