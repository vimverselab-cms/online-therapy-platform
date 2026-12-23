/* config.js: the only file you need to edit for business settings. Fees are indicative samples. */
'use strict';
const CONFIG = {
  brandName: "Nirob Ghor",
  tagline: "Careful, confidential counselling",
  refPrefix: "TH",
  whatsappNumber: "8801817807594",        // international format, no + or spaces
  whatsappHello: "Assalamu alaikum, I would like to know about booking a session",
  currency: "৳",
  contact: { phone: "01817807594", email: "care@nirobghor.example", address: "House 31, Road 9A, Dhanmondi, Dhaka 1209", hours: "Every day, 10:00–21:00" },
  emergency: { number: "999", label: "National Emergency Service (Bangladesh)", verified: true },
  /* Phone lines on crisis.html. Call each number yourself before you publish, then update helplinesChecked.
     verified: true shows a call link. verified: false shows the text with a warning and no call link. "source" is where you checked it. */
  helplinesChecked: "23 December 2026",
  helplines: [
    { name: "Kaan Pete Roi", about: "Emotional support and suicide prevention. Trained volunteers listen.", number: "09612-119911", hours: "Every day, 15:00–03:00", verified: true, source: "https://kaanpeteroi.org/helpline-service/", sourceName: "Kaan Pete Roi" },
    { name: "Child Helpline", about: "For anyone under 18, or an adult who is worried about a child.", number: "1098", hours: "24 hours, every day", verified: true, source: "https://childhelplineinternational.org/bangladesh-bangladesh-child-helpline-1098/", sourceName: "Child Helpline International" },
    { name: "Violence against women and children", about: "National helpline of the Ministry of Women and Children Affairs.", number: "109", hours: "Check when you call", verified: true, source: "https://nimh.gov.bd/index_en.php", sourceName: "National Institute of Mental Health" },
    { name: "Shasthyo Batayon", about: "Government health advice line. Not a crisis line. It was paused in November 2026 and reopened in December.", number: "16263", hours: "Check when you call", verified: true, source: "https://thefinancialexpress.com.bd/health/bangladesh-health-hotline-back-in-service-after-month-long-suspension", sourceName: "The Financial Express" }
  ],
  healthPortal: { name: "Directorate General of Health Services", url: "https://dghs.gov.bd/" },
  sessions: { introMinutes: 15, individualMinutes: 50, couplesMinutes: 75, cancellationHours: 24, platform: "Google Meet or phone call" },
  fees: { intro: 0, individual: 2500, couples: 3800 },   // individual is the guide price. Each therapist's own fee is in data.js
  booking: { leadDays: 1, daysAhead: 14 },               // the first bookable day and how many days are shown
  matching: { minScore: 2, maxResults: 3, showReason: true },   // fewer full matches than minScore shows "Closest matches"
  storageKeys: { match: "th.match.v1", draft: "th.draft.v1", shortlist: "th.shortlist.v1", recent: "th.recent.v1", profile: "th.profile.v1", history: "th.history.v1", tip: "th.tip.v1", theme: "th.theme.v1" }
};
