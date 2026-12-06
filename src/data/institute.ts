export const institute = {
  name: "Vidya Bharti Coaching Classes",
  tagline: "Your path to top ranks",
  short: "Vidya Bharti",
  city: "Gorakhpur",
  address: "1st Floor, Shanti Bhawan, Betiahata Chowk, Near Ram Janki Mandir, Gorakhpur, U.P. 273001",
  phone: "+91 94152 60781",
  altPhone: "+91 70075 31842",
  email: "office@vidyabharticlasses.in",
  hours: "Mon–Sat · 7:00 AM – 8:00 PM",
  mapQuery: "Betiahata Chowk, Gorakhpur, Uttar Pradesh 273001",
  founded: 2015,
  totalStudents: 150,
  facultyCount: 3,
  batchCount: 4,
  stats: [
    { value: "11 yrs", label: "Teaching in Gorakhpur" },
    { value: "150", label: "Students on roll" },
    { value: "94%", label: "Board first-division result" },
    { value: "4", label: "Batches, Class 9 to 12" },
  ],
  facilities: [
    {
      title: "Smart classrooms",
      text: "Four classrooms with projector-based teaching for diagrams, graphs and NCERT figures — the kind of thing a blackboard cannot do fairly.",
    },
    {
      title: "Daily doubt session",
      text: "The last 30 minutes of every class is doubt time, and no student leaves with an unanswered question written in their register.",
    },
    {
      title: "Weekly tests & report",
      text: "A 40-mark test every Wednesday, checked by Thursday, with the marks shared with parents on WhatsApp.",
    },
    {
      title: "Library & test papers",
      text: "Ten years of board papers, JEE/NEET foundation sheets and reference books available to read in the institute itself.",
    },
  ],
};

export type Batch = {
  id: string;
  name: string;
  target: string;
  classes: string;
  timing: string;
  duration: string;
  seats: number;
  filled: number;
  fee: number;
  feeRange: string;
  installments: string;
  subjects: string[];
  highlight?: boolean;
};

export const batches: Batch[] = [
  {
    id: "aadhar-foundation",
    name: "Aadhar — Class 9 & 10 Foundation",
    target: "Boards + NTSE basics",
    classes: "Class 9 & 10",
    timing: "Mon–Sat · 4:00 PM – 6:00 PM",
    duration: "1 year",
    seats: 45,
    filled: 41,
    fee: 14000,
    feeRange: "₹12,000 – ₹14,000 per year",
    installments: "2 instalments",
    subjects: ["Science", "Maths", "English", "Mental Ability"],
  },
  {
    id: "vigyan-science",
    name: "Vigyan — Class 11 & 12 Science",
    target: "CBSE & UP Board (PCM / PCB)",
    classes: "Class 11 & 12",
    timing: "Mon–Sat · 7:00 AM – 9:30 AM",
    duration: "1 year (renewable)",
    seats: 50,
    filled: 46,
    fee: 20000,
    feeRange: "₹18,000 – ₹20,000 per year",
    installments: "3 instalments",
    subjects: ["Physics", "Chemistry", "Maths / Biology"],
    highlight: true,
  },
  {
    id: "lakshya-jee-neet",
    name: "Lakshya — JEE / NEET Foundation",
    target: "JEE Main & NEET UG",
    classes: "Class 11 & 12",
    timing: "Mon–Sat · 6:00 PM – 8:00 PM",
    duration: "2 years",
    seats: 40,
    filled: 34,
    fee: 26000,
    feeRange: "₹24,000 – ₹26,000 per year",
    installments: "3 instalments",
    subjects: ["Physics", "Chemistry", "Maths", "Biology", "Sunday test series"],
  },
  {
    id: "vanijya-commerce",
    name: "Vanijya — Class 11 & 12 Commerce",
    target: "CBSE & UP Board Commerce",
    classes: "Class 11 & 12",
    timing: "Mon–Sat · 2:00 PM – 4:00 PM",
    duration: "1 year (renewable)",
    seats: 35,
    filled: 29,
    fee: 16000,
    feeRange: "₹14,000 – ₹16,000 per year",
    installments: "2 instalments",
    subjects: ["Accountancy", "Business Studies", "Economics"],
  },
];

export const faculty = [
  {
    name: "Ramashankar Tripathi",
    role: "Director · Physics & Mathematics (Class 11–12, JEE)",
    qual: "M.Sc. Physics, DDU Gorakhpur University",
    exp: "18 years",
    note: "Started Vidya Bharti in 2015 with one rented room in Betiahata. Still takes the 7 AM Vigyan physics class himself.",
  },
  {
    name: "Anjali Verma",
    role: "Chemistry & Biology (Class 11–12, NEET Foundation)",
    qual: "M.Sc. Chemistry, B.Ed., University of Lucknow",
    exp: "12 years",
    note: "Runs NCERT line-by-line biology revision and the one-page organic reaction charts students photocopy every February.",
  },
  {
    name: "Devendra Nath Shukla",
    role: "Commerce (Accountancy, Economics) & Class 9–10 Maths",
    qual: "M.Com., DDU Gorakhpur University",
    exp: "9 years",
    note: "Handles the Vanijya batch end to end, plus the Saturday balance-sheet practice sitting for Class 12.",
  },
];

export const toppers = [
  {
    name: "Ayush Pandey",
    year: 2025,
    exam: "JEE Main",
    result: "98.6 percentile · NIT Jamshedpur (Civil)",
    batch: "Lakshya",
    quote:
      "Tripathi sir made me redo rotational motion four times. In the paper it took me six minutes.",
  },
  {
    name: "Sneha Nishad",
    year: 2025,
    exam: "NEET UG",
    result: "648/720 · BRD Medical College, Gorakhpur",
    batch: "Lakshya",
    quote: "Anjali ma'am's NCERT revision rounds before June were the whole game for me.",
  },
  {
    name: "Shivam Yadav",
    year: 2025,
    exam: "CBSE Class 12 (Science)",
    result: "94.4% · School topper",
    batch: "Vigyan",
    quote: "Weekly tests meant the board exam felt like the fifteenth test, not the first.",
  },
  {
    name: "Anushka Jaiswal",
    year: 2024,
    exam: "CBSE Class 12 (Commerce)",
    result: "96.2% · 100 in Accountancy",
    batch: "Vanijya",
    quote: "Shukla sir's Saturday balance-sheet sittings are the reason I did not lose a single mark.",
  },
  {
    name: "Md. Arman Ali",
    year: 2024,
    exam: "UP Board Class 10",
    result: "91.6% · District top 20",
    batch: "Aadhar",
    quote: "I joined in Class 9 weak in maths. Doubt hour every single day fixed it.",
  },
  {
    name: "Priya Tripathi",
    year: 2023,
    exam: "NEET UG",
    result: "601/720 · Govt. medical seat, U.P.",
    batch: "Lakshya",
    quote: "Small batch meant ma'am knew exactly which chapter I was avoiding.",
  },
];

export const resultSummary = [
  { year: 2025, jeeNeet: 14, boardTop: 22, boards: "94% above first division" },
  { year: 2024, jeeNeet: 11, boardTop: 19, boards: "92% above first division" },
  { year: 2023, jeeNeet: 9, boardTop: 16, boards: "90% above first division" },
];

export const testimonials = [
  {
    name: "Sushma Gupta",
    role: "Parent · Class 10, Aadhar batch",
    text: "Fee receipt aur test report dono WhatsApp par mil jaate hain. Pehle guess karna padta tha ki beta padh raha hai ya nahi.",
  },
  {
    name: "Ram Naresh Patel",
    role: "Parent · Vigyan batch",
    text: "Attendance ka message us din hi aata hai. Chhoti baat hai, par bharosa isi se banta hai.",
  },
];

/* ---------------- Dashboard data ---------------- */

export type FeeStatus = "paid" | "due" | "overdue";

export type Student = {
  id: string;
  roll: string;
  name: string;
  batch: string;
  classLabel: string;
  guardian: string;
  phone: string;
  joined: string;
  totalFee: number;
  paid: number;
  status: FeeStatus;
  dueDate: string;
  attendance: number;
  lastTest: number;
};

export const students: Student[] = [
  { id: "1", roll: "VB-2601", name: "Ayush Pandey", batch: "Lakshya", classLabel: "Class 12", guardian: "Ram Kumar Pandey", phone: "94152 33128", joined: "12 Apr 2025", totalFee: 26000, paid: 26000, status: "paid", dueDate: "—", attendance: 96, lastTest: 82 },
  { id: "2", roll: "VB-2602", name: "Sneha Nishad", batch: "Lakshya", classLabel: "Class 12", guardian: "Vinod Nishad", phone: "88109 44271", joined: "18 Apr 2025", totalFee: 26000, paid: 17000, status: "due", dueDate: "20 Aug 2026", attendance: 92, lastTest: 88 },
  { id: "3", roll: "VB-2603", name: "Shivam Yadav", batch: "Vigyan", classLabel: "Class 12", guardian: "Sheshnath Yadav", phone: "70075 19923", joined: "02 May 2025", totalFee: 20000, paid: 13000, status: "due", dueDate: "25 Aug 2026", attendance: 89, lastTest: 74 },
  { id: "4", roll: "VB-2604", name: "Md. Arman Ali", batch: "Aadhar", classLabel: "Class 10", guardian: "Sarfaraz Ali", phone: "93357 61204", joined: "07 Apr 2025", totalFee: 14000, paid: 14000, status: "paid", dueDate: "—", attendance: 98, lastTest: 91 },
  { id: "5", roll: "VB-2605", name: "Anushka Jaiswal", batch: "Vanijya", classLabel: "Class 12", guardian: "Dinesh Jaiswal", phone: "96280 77415", joined: "21 Apr 2025", totalFee: 16000, paid: 8000, status: "overdue", dueDate: "05 Aug 2026", attendance: 71, lastTest: 58 },
  { id: "6", roll: "VB-2606", name: "Aditi Chaurasia", batch: "Vanijya", classLabel: "Class 11", guardian: "Ram Lal Chaurasia", phone: "89578 30046", joined: "14 Apr 2026", totalFee: 16000, paid: 16000, status: "paid", dueDate: "—", attendance: 84, lastTest: 77 },
  { id: "7", roll: "VB-2607", name: "Prakhar Dubey", batch: "Vigyan", classLabel: "Class 11", guardian: "Manoj Dubey", phone: "94534 20817", joined: "09 Apr 2026", totalFee: 20000, paid: 8000, status: "due", dueDate: "30 Aug 2026", attendance: 87, lastTest: 69 },
  { id: "8", roll: "VB-2608", name: "Nandini Kushwaha", batch: "Lakshya", classLabel: "Class 11", guardian: "Devendra Kushwaha", phone: "70527 11390", joined: "11 Apr 2026", totalFee: 26000, paid: 26000, status: "paid", dueDate: "—", attendance: 94, lastTest: 85 },
  { id: "9", roll: "VB-2609", name: "Saurabh Nishad", batch: "Vigyan", classLabel: "Class 12", guardian: "Kailash Nishad", phone: "82993 55471", joined: "28 Apr 2026", totalFee: 20000, paid: 6000, status: "overdue", dueDate: "10 Jul 2026", attendance: 63, lastTest: 52 },
  { id: "10", roll: "VB-2610", name: "Ayushi Pal", batch: "Aadhar", classLabel: "Class 9", guardian: "Rakesh Pal", phone: "91490 62238", joined: "05 Apr 2026", totalFee: 14000, paid: 7000, status: "due", dueDate: "22 Aug 2026", attendance: 90, lastTest: 80 },
  { id: "11", roll: "VB-2611", name: "Rohit Srivastava", batch: "Vanijya", classLabel: "Class 12", guardian: "Alok Srivastava", phone: "99358 71062", joined: "16 Apr 2026", totalFee: 16000, paid: 16000, status: "paid", dueDate: "—", attendance: 88, lastTest: 73 },
  { id: "12", roll: "VB-2612", name: "Km. Sadhna Yadav", batch: "Vanijya", classLabel: "Class 11", guardian: "Jagdish Yadav", phone: "70601 28854", joined: "20 Mar 2026", totalFee: 16000, paid: 7000, status: "due", dueDate: "28 Aug 2026", attendance: 79, lastTest: 66 },
  { id: "13", roll: "VB-2613", name: "Vivek Chaurasia", batch: "Lakshya", classLabel: "Class 11", guardian: "Om Prakash Chaurasia", phone: "94154 90037", joined: "10 Apr 2026", totalFee: 26000, paid: 26000, status: "paid", dueDate: "—", attendance: 93, lastTest: 78 },
  { id: "14", roll: "VB-2614", name: "Iqra Jahan", batch: "Vigyan", classLabel: "Class 12", guardian: "Nasir Ahmad", phone: "88406 33192", joined: "13 Apr 2025", totalFee: 20000, paid: 10000, status: "due", dueDate: "18 Aug 2026", attendance: 91, lastTest: 83 },
  { id: "15", roll: "VB-2615", name: "Deepak Maurya", batch: "Aadhar", classLabel: "Class 10", guardian: "Shiv Kumar Maurya", phone: "93069 44520", joined: "06 Apr 2026", totalFee: 14000, paid: 3500, status: "overdue", dueDate: "01 Aug 2026", attendance: 68, lastTest: 49 },
  { id: "16", roll: "VB-2616", name: "Tanya Agrahari", batch: "Aadhar", classLabel: "Class 9", guardian: "Sanjay Agrahari", phone: "70172 60813", joined: "23 Apr 2026", totalFee: 14000, paid: 7000, status: "due", dueDate: "26 Aug 2026", attendance: 86, lastTest: 71 },
];

export const attendanceDays = ["Mon 10", "Tue 11", "Wed 12", "Thu 13", "Fri 14", "Sat 15"];

export const attendanceRegister: {
  batch: string;
  time: string;
  marks: ("P" | "A" | "L")[];
  strength: number;
  attendancePct: number;
}[] = [
  { batch: "Vigyan (Class 11–12 Science)", time: "7:00 AM", strength: 46, attendancePct: 91, marks: ["P", "P", "P", "A", "P", "P"] },
  { batch: "Vanijya (Commerce)", time: "2:00 PM", strength: 29, attendancePct: 87, marks: ["P", "P", "L", "P", "P", "P"] },
  { batch: "Aadhar (Class 9–10)", time: "4:00 PM", strength: 41, attendancePct: 89, marks: ["L", "P", "P", "P", "P", "P"] },
  { batch: "Lakshya (JEE / NEET)", time: "6:00 PM", strength: 34, attendancePct: 93, marks: ["P", "P", "P", "P", "A", "P"] },
];

export const monthlyCollection = {
  month: "August 2026",
  collected: 184500,
  target: 240000,
  upcomingDue: 6,
};

export const enquiries = [
  { name: "Suraj Bind", phone: "94157 20388", interest: "Lakshya (JEE/NEET)", source: "Walk-in", when: "Today, 11:20 AM", status: "Follow-up" },
  { name: "Kavita Singh (parent)", phone: "89601 74412", interest: "Aadhar (Class 9)", source: "WhatsApp", when: "Today, 9:05 AM", status: "New" },
  { name: "Abhinav Pandey", phone: "70603 51190", interest: "Vigyan (Class 11 PCM)", source: "Referral", when: "Yesterday", status: "Admitted" },
  { name: "Rehana Khatoon", phone: "93368 22107", interest: "Vanijya (Commerce)", source: "Instagram", when: "Yesterday", status: "New" },
];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
