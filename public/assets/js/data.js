/* data.js: therapists, concerns, matching questions and session types. All people here are sample data.
   "photo" is a Pexels photo number (see CREDITS.md). Availability is a weekly pattern, "Day HH:MM" in Dhaka time. */
'use strict';
/* General information only. Do not add symptoms, scores or treatment claims here. */
const CONCERNS = [
  { id: "worry", label: "Worry and tension", blurb: "Thoughts that keep circling, or a body that will not settle. Many people bring this to a first session without knowing where it started.", therapistFocus: ["worry"], note: "general information only" },
  { id: "low", label: "Feeling low", blurb: "Days that feel flat or heavy, or losing interest in things you used to enjoy. You do not need a name for it to talk about it.", therapistFocus: ["low"], note: "general information only" },
  { id: "relationships", label: "Relationships", blurb: "Repeated arguments, distance, a separation, or pressure around marriage. You can come alone or with your partner.", therapistFocus: ["relationships"], note: "general information only" },
  { id: "grief", label: "Grief and loss", blurb: "The death of someone close, or another loss that changed your life. There is no right timetable.", therapistFocus: ["grief"], note: "general information only" },
  { id: "study", label: "Study and exams", blurb: "Admission tests, results, family expectations, or being far from home in a hostel.", therapistFocus: ["study"], note: "general information only" },
  { id: "work", label: "Work and burnout", blurb: "Long hours, a difficult manager, or not being able to switch off after you get home.", therapistFocus: ["work"], note: "general information only" },
  { id: "parenting", label: "Parenting and family", blurb: "A child who has gone quiet, a teenager who is angry, or a full house with no space to think.", therapistFocus: ["parenting"], note: "general information only" },
  { id: "sleep", label: "Sleep and rest", blurb: "Lying awake, waking early, or never feeling rested. A doctor should look at this too if it goes on.", therapistFocus: ["sleep"], note: "general information only" }
];
const THERAPISTS = [
  { id: "nusrat", name: "Nusrat Farhana", initials: "NF", photo: "8068120", title: "Counselling psychologist", languages: ["Bangla", "English"], formats: ["online", "inperson"], focus: ["worry", "sleep", "work"], fee: 2500, feeBand: "mid", years: 9, couples: false, intro: true,
    availability: ["Sat 18:00", "Mon 19:00", "Wed 19:00", "Thu 11:00"],
    line: "Unhurried, practical, and happy to sit with a silence.",
    bio: ["Nusrat works mostly with adults who are managing a lot and telling everyone they are fine. She starts with an ordinary week in your life and looks for the point where it gets hard.", "Sessions are a conversation. If something to try between sessions would help, you agree on it together."],
    approach: ["Looks at everyday routines before big explanations", "Agrees on a small focus for each session", "Checks every fourth session whether this is still useful to you"] },
  { id: "imtiaz", name: "Imtiaz Kabir", initials: "IK", photo: "39205215", title: "Counsellor, adults and working life", languages: ["Bangla", "English"], formats: ["online"], focus: ["work", "worry", "low"], fee: 2800, feeBand: "mid", years: 7, couples: false, intro: true,
    availability: ["Sun 20:00", "Tue 20:00", "Thu 20:00", "Fri 16:00"],
    line: "Evening sessions for people who finish work late.",
    bio: ["Imtiaz spent several years in an office job before he trained as a counsellor. Many of the people he sees work in banks, software and garments, and book after dinner.", "He is direct and will say when he thinks a doctor or a different kind of support would suit you better."],
    approach: ["Plain questions and plain answers", "Short written summary if you want one", "Online only, with your camera on or off"] },
  { id: "shirin", name: "Shirin Akhter", initials: "SA", photo: "14661639", title: "Couples and family counsellor", languages: ["Bangla", "English"], formats: ["online", "inperson"], focus: ["relationships", "parenting", "grief"], fee: 3200, feeBand: "high", years: 12, couples: true, intro: true,
    availability: ["Sat 11:00", "Mon 11:00", "Wed 15:00", "Fri 17:00"],
    line: "Keeps the room fair when two people disagree.",
    bio: ["Shirin sees couples, parents and in-laws, together or one at a time. Her first job in a couples session is to make sure both people get to finish a sentence.", "She does not decide who is right, and she does not push anyone to stay or to leave."],
    approach: ["Equal time for each person", "Ground rules agreed at the start", "Individual sessions when one person wants to come alone"] },
  { id: "rafiqul", name: "Rafiqul Hasan", initials: "RH", photo: "40663010", title: "Senior counsellor", languages: ["Bangla"], formats: ["online", "inperson"], focus: ["grief", "low", "relationships"], fee: 3000, feeBand: "high", years: 18, couples: true, intro: false,
    availability: ["Sun 10:00", "Tue 11:00", "Thu 17:00"],
    line: "A steady listener, and in no rush.",
    bio: ["Rafiqul has worked with bereaved families and with older adults for much of his career. He sees people entirely in Bangla.", "Some come for four sessions and some for a year. He will ask what you want from the time, and ask again later."],
    approach: ["Sessions entirely in Bangla", "Room for faith, family and custom if they matter to you", "Welcomes a family member at the start if you want one there"] },
  { id: "tasnim", name: "Tasnim Ara", initials: "TA", photo: "6392977", title: "Counsellor, students and young adults", languages: ["Bangla", "English"], formats: ["online"], focus: ["study", "worry", "sleep"], fee: 1800, feeBand: "low", years: 3, couples: false, intro: true,
    availability: ["Sat 15:00", "Sun 18:00", "Tue 18:00", "Fri 11:00"],
    line: "Friendly, structured and easy to talk to.",
    bio: ["Tasnim works with university students and people in their first jobs. She also sees teenagers aged 13 to 17 when a parent or guardian agrees.", "She works under regular supervision, which means a senior colleague reviews how she works without knowing your name."],
    approach: ["A clear plan for the first three sessions", "Phone sessions for students who share a room", "A parent joins only for the parts you agree on"] },
  { id: "mehjabin", name: "Mehjabin Chowdhury", initials: "MC", photo: "8154931", title: "Child and family counsellor", languages: ["Bangla", "English"], formats: ["online", "inperson"], focus: ["parenting", "study", "relationships"], fee: 2600, feeBand: "mid", years: 10, couples: true, intro: true,
    availability: ["Sat 10:00", "Mon 16:00", "Wed 10:00", "Fri 15:00"],
    line: "Works with parents as much as with teenagers.",
    bio: ["Mehjabin sees parents, teenagers and couples who are raising children together. With a teenager, the first meeting usually includes a parent and then gives the young person time alone.", "She explains at the start what stays private and what she would need to share for safety."],
    approach: ["Separate time for the teenager and the parent", "Clear privacy rules from the first meeting", "Can suggest questions to take to a school, if you ask"] },
  { id: "arman", name: "Arman Siddique", initials: "AS", photo: "16170677", title: "Counsellor, young adults", languages: ["Bangla", "English"], formats: ["online", "inperson"], focus: ["study", "work", "low"], fee: 2000, feeBand: "low", years: 4, couples: false, intro: true,
    availability: ["Sun 12:00", "Mon 18:00", "Wed 18:00", "Sat 13:00"],
    line: "Good for a first try if you are unsure about counselling.",
    bio: ["Arman sees many people who have never spoken to a counsellor before, especially men who were told to handle things alone.", "He keeps the first session light on history and spends the time on what is happening now."],
    approach: ["Starts with the present", "Walk-and-talk sessions in Dhanmondi on request", "Says plainly what counselling can and cannot do"] },
  { id: "lopa", name: "Lopa Barua", initials: "LB", photo: "7580948", title: "Counselling psychologist", languages: ["Bangla", "Chittagonian"], formats: ["online"], focus: ["low", "grief", "parenting"], fee: 2200, feeBand: "mid", years: 14, couples: false, intro: true,
    availability: ["Sun 11:00", "Tue 14:00", "Thu 14:00"],
    line: "Speaks Chittagonian, so you can use the words you use at home.",
    bio: ["Lopa sees people online from Chattogram, Cox's Bazar and abroad. Many are mothers who book while children are at school.", "She asks about sleep, food and who is around to help, because those often come before anything else."],
    approach: ["Daytime sessions", "Begins with what support you already have", "Phone call if video is difficult"] }
];
/* fee: null means the therapist's own fee. */
const SESSION_TYPES = [
  { id: "intro", name: "Intro call", minutes: CONFIG.sessions.introMinutes, price: CONFIG.fees.intro, forWhom: "A short call to ask questions and see how it feels to talk to this person. It is not a counselling session.", includes: ["Phone or video", "No payment details needed", "No duty to book afterwards"] },
  { id: "individual", name: "Individual", minutes: CONFIG.sessions.individualMinutes, price: null, forWhom: "One person and one therapist. Teenagers aged 13 to 17 can book through a parent or guardian.", includes: ["The full " + CONFIG.sessions.individualMinutes + " minutes", "Online or in Dhanmondi", "Free change of slot with " + CONFIG.sessions.cancellationHours + " hours' notice"] },
  { id: "couples", name: "Couples", minutes: CONFIG.sessions.couplesMinutes, price: CONFIG.fees.couples, forWhom: "Two people together. Offered by therapists who work with couples.", includes: ["The full " + CONFIG.sessions.couplesMinutes + " minutes", "One fee for both people", "Join from two places if you need to"] }
];
/* Exactly six questions. "weights" says which therapist attribute an answer looks for and how much it counts.
   An option without weights means "no preference". Answers are stored as option IDs only. */
const QUESTIONS = [
  { id: "concern", label: "What would you like to talk about first?", helper: "Pick the closest one. You can change direction at any time.", options: CONCERNS.map((c) => ({ id: c.id, label: c.label, weights: { focus: { [c.id]: 4 } } })) },
  { id: "language", label: "Which language feels easiest?", helper: "Many people mix both. Choose the one you think in.", options: [{ id: "bangla", label: "Bangla", weights: { language: { Bangla: 3 } } }, { id: "english", label: "English", weights: { language: { English: 3 } } }, { id: "either", label: "Either is fine" }] },
  { id: "format", label: "Online or in person?", helper: "Online means video or a phone call. In person means our rooms in Dhanmondi.", options: [{ id: "online", label: "Online", weights: { format: { online: 3 } } }, { id: "inperson", label: "In person in Dhaka", weights: { format: { inperson: 3 } } }, { id: "either", label: "Either is fine" }] },
  { id: "fee", label: "What fee is comfortable for one session?", helper: "This is for one individual session.", options: [{ id: "low", label: "Up to ৳2,000", weights: { feeBand: { low: 2 } } }, { id: "mid", label: "Up to ৳2,800", weights: { feeBand: { low: 2, mid: 2 } } }, { id: "any", label: "I can be flexible" }] },
  { id: "time", label: "When could you usually talk?", helper: "Choose a time when you can be somewhere private.", options: [{ id: "morning", label: "Before noon", weights: { time: { morning: 2 } } }, { id: "afternoon", label: "Noon to 17:00", weights: { time: { afternoon: 2 } } }, { id: "evening", label: "After 17:00", weights: { time: { evening: 2 } } }, { id: "weekend", label: "Friday or Saturday", weights: { time: { weekend: 2 } } }, { id: "any", label: "Any time" }] },
  { id: "intro", label: "Would you like a free intro call first?", helper: "It lasts " + CONFIG.sessions.introMinutes + " minutes, and you can still say no afterwards.", options: [{ id: "yes", label: "Yes, a call first", weights: { intro: { yes: 1 } } }, { id: "no", label: "No, book a session" }] }
];
const FEE_BANDS = [["low", "Up to ৳2,000"], ["mid", "৳2,001 to ৳2,800"], ["high", "Above ৳2,800"]];
