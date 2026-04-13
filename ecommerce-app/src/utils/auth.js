export const students = [
  {
    uid: "108691",
    password: "123456",
    name: "Dharmi Patel",
    email: "dharmi.patel.cg@gmail.com",
    mobile: "9999999991",
    enrollmentNo: "108691",
    branch: "B.Tech CSE",
    gender: "Female",
    alternatePhone: "—",
    course: "B.Tech",
    semester: "2",
    alternateEmail: "dharmip362@gmail.com",
    guardian: "—",
    image: "https://avatars.githubusercontent.com/u/226024353?s=400&u=bfbea7413ba384bd76f8f8b144ddbdb864a9867c&v=4",


    // CONTACT & LINKS
    universityEmail: "pdharmi362@gmail.com",
    address: "—",
    resume: "—",
    parentMobile: "—",
    currentEmail: "dharmip362@gmail.com",
    portfolio: "—",
    github: "https://github.com/Dharmi-456-design",
    linkedin: "https://www.linkedin.com/in/dharmi-patel-0b899b389/",
    twitter: "—",
    youtube: "—",

    // ACADEMICS
    dob: "—",
    admissionYear: "2024",
    currentYear: "2024",
    section: "A",
    universityUid: "108691",

    attendance: {
      semester: "Semester 2",
      present: 122,
      total: 130,
      bonus: 8,
      percentLabel: 93,
      startDate: "29/01/2026",
      endDate: "30/06/2026",
    },

    subjects: [
      "SU11 - GIT & GITHUB",
      "SU12 - C Language",
      "SU13 - HTML/CSS/JS",
      "SU14 - UI/UX FIGMA",
      "SU15 - MATHS",
      "SU16 - JavaScript",
      "SU0201 - ReactJS",
      "SU0202 - NodeJS",
      "SU0203 - NoSQL Database(MongoDB)",
      "SU0204 - OOPS(C++)",
      "SU0205 - Maths 2",
      "SU0206 - EVS"
    ],

    mentors: [
      {
        name: "Ankita",
        batch: "SUxCG 714",
      },
    ],

    assignments: {
      pending: [],
      completed: [],
      evaluated: [],
    },
    events: {
      ongoing: [],
      upcoming: [],
      past: [
        {
          name: "Diwali Vacation",
          date: "18/10/2025 — 26/10/2025",
        },
      ],
    },
  },
];
export const loginDetails = (uid, password) => {
  const student = students.find(
    (s) => s.uid === uid && s.password === password,
  );

  if (!student) return false;

  localStorage.setItem("user", JSON.stringify(student));

  return true;
};
