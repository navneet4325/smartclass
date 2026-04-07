const today = new Date();

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });
}

export const studentDashboard = {
  greeting: {
    name: "Navneet",
    subtitle: "You are on a 7-day attendance streak. Keep the momentum going."
  },
  todayClasses: [
    { subject: "DSA Lab", time: "09:30 AM", room: "Innovation Lab 2", status: "Live in 18 min" },
    { subject: "Cloud Computing", time: "11:00 AM", room: "Block B • 405", status: "On track" },
    { subject: "Operating Systems", time: "02:00 PM", room: "Block A • 201", status: "Prepare notes" }
  ],
  overallAttendance: 92,
  heatmap: Array.from({ length: 35 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (34 - index));

    const values = [28, 54, 82, 95, 73, 88, 60];
    const value = values[index % values.length];

    return {
      day: date.toISOString(),
      label: formatDate(date),
      value
    };
  }),
  subjectAttendance: [
    { subject: "Data Structures", teacher: "A. Singh", attendance: 96, attended: 24, total: 25, insight: "Excellent consistency" },
    { subject: "Cloud Computing", teacher: "R. Patel", attendance: 88, attended: 22, total: 25, insight: "One absence left before alert" },
    { subject: "Operating Systems", teacher: "M. Thomas", attendance: 91, attended: 21, total: 23, insight: "Strong recovery after last week" },
    { subject: "Discrete Math", teacher: "S. Rao", attendance: 93, attended: 27, total: 29, insight: "Top 10% of the cohort" }
  ],
  recentLog: [
    { subject: "AI Foundations", date: "Apr 6", entry: "09:01 AM", exit: "09:57 AM", status: "present" },
    { subject: "Cloud Computing", date: "Apr 6", entry: "11:03 AM", exit: "11:58 AM", status: "late" },
    { subject: "DSA Lab", date: "Apr 5", entry: "02:00 PM", exit: "03:28 PM", status: "present" },
    { subject: "Discrete Math", date: "Apr 4", entry: "10:00 AM", exit: "10:51 AM", status: "present" }
  ],
  upcomingClasses: [
    { subject: "DSA Lab", time: "09:30 AM", faculty: "Prof. A. Singh", room: "Innovation Lab 2" },
    { subject: "Cloud Computing", time: "11:00 AM", faculty: "Prof. R. Patel", room: "Block B • 405" },
    { subject: "Operating Systems", time: "02:00 PM", faculty: "Prof. M. Thomas", room: "Block A • 201" }
  ],
  insight: {
    title: "You are doing great in DSA",
    description: "Your attendance and lab punctuality in Data Structures are both above class average. Keep leading that rhythm into Cloud Computing."
  },
  weeklyTrend: [
    { name: "Mon", attendance: 96 },
    { name: "Tue", attendance: 91 },
    { name: "Wed", attendance: 94 },
    { name: "Thu", attendance: 88 },
    { name: "Fri", attendance: 97 },
    { name: "Sat", attendance: 90 }
  ]
};

export const facultyDashboard = {
  liveMetrics: [
    { title: "Live Classes", value: "4", helper: "2 rooms scanning now", delta: "+1 vs yesterday", tone: "primary" },
    { title: "Present Students", value: "318", helper: "Across active sessions", delta: "92% today", tone: "success" },
    { title: "Late Arrivals", value: "14", helper: "Auto flagged by scan", delta: "-5 vs average", tone: "warning" },
    { title: "Manual Corrections", value: "6", helper: "Needs review", delta: "2 pending", tone: "accent" }
  ],
  classes: [
    { id: "CLS-401", name: "Cloud Computing", room: "Block B • 405", time: "11:00 AM", attendanceRate: 94, present: 47, total: 50, status: "Live" },
    { id: "CLS-219", name: "Operating Systems", room: "Block A • 201", time: "02:00 PM", attendanceRate: 89, present: 40, total: 45, status: "Starts soon" },
    { id: "CLS-327", name: "Database Systems", room: "Lab 3", time: "03:30 PM", attendanceRate: 86, present: 31, total: 36, status: "Ready" }
  ],
  students: [
    { id: "ST-101", name: "Aarav Mehta", rollNo: "23CSE001", program: "CSE-A", status: "present", attendance: 95, lastSeen: "09:02 AM" },
    { id: "ST-102", name: "Diya Kapoor", rollNo: "23CSE014", program: "CSE-A", status: "late", attendance: 83, lastSeen: "09:11 AM" },
    { id: "ST-103", name: "Ishaan Verma", rollNo: "23CSE019", program: "CSE-A", status: "absent", attendance: 71, lastSeen: "Not detected" },
    { id: "ST-104", name: "Meera Joshi", rollNo: "23CSE022", program: "CSE-A", status: "present", attendance: 92, lastSeen: "09:00 AM" },
    { id: "ST-105", name: "Rohan Nair", rollNo: "23CSE027", program: "CSE-A", status: "present", attendance: 88, lastSeen: "09:04 AM" },
    { id: "ST-106", name: "Tara Bhatt", rollNo: "23CSE031", program: "CSE-A", status: "late", attendance: 79, lastSeen: "09:13 AM" }
  ],
  seatingChart: {
    cols: 6,
    seats: [
      { seat: "A1", name: "Aarav", status: "present" },
      { seat: "A2", name: "Diya", status: "late" },
      { seat: "A3", name: "Ishaan", status: "absent" },
      { seat: "A4", name: "Meera", status: "present" },
      { seat: "A5", name: "Rohan", status: "present" },
      { seat: "A6", name: "Tara", status: "late" },
      { seat: "B1", name: "Yash", status: "present" },
      { seat: "B2", name: "Sana", status: "present" },
      { seat: "B3", name: "Kabir", status: "present" },
      { seat: "B4", name: "Nisha", status: "present" },
      { seat: "B5", name: "Om", status: "late" },
      { seat: "B6", name: "Priya", status: "present" }
    ]
  },
  lowAttendanceAlerts: [
    { name: "Ishaan Verma", subject: "Operating Systems", attendance: 71, risk: "Critical" },
    { name: "Tara Bhatt", subject: "Cloud Computing", attendance: 79, risk: "Watchlist" },
    { name: "Naman Shah", subject: "Database Systems", attendance: 76, risk: "Watchlist" }
  ],
  dailyTrend: [
    { name: "Mon", present: 88, late: 8, absent: 4 },
    { name: "Tue", present: 90, late: 6, absent: 4 },
    { name: "Wed", present: 87, late: 9, absent: 4 },
    { name: "Thu", present: 92, late: 5, absent: 3 },
    { name: "Fri", present: 94, late: 4, absent: 2 }
  ],
  weeklyTrend: [
    { name: "Week 1", attendance: 86 },
    { name: "Week 2", attendance: 88 },
    { name: "Week 3", attendance: 90 },
    { name: "Week 4", attendance: 92 },
    { name: "Week 5", attendance: 91 }
  ]
};

export const adminDashboard = {
  metrics: [
    { title: "Total Students", value: "2,480", helper: "Across 12 departments", delta: "+124 this term", tone: "primary" },
    { title: "Faculty", value: "184", helper: "Active classroom staff", delta: "+8 hires", tone: "accent" },
    { title: "Avg Attendance", value: "89.6%", helper: "Campus-wide rolling average", delta: "+2.4%", tone: "success" },
    { title: "Today's Present %", value: "91.8%", helper: "Live attendance sync", delta: "Peak at 10:15 AM", tone: "warning" }
  ],
  lineTrend: [
    { name: "Mon", attendance: 87, punctuality: 81 },
    { name: "Tue", attendance: 88, punctuality: 84 },
    { name: "Wed", attendance: 90, punctuality: 85 },
    { name: "Thu", attendance: 92, punctuality: 88 },
    { name: "Fri", attendance: 91, punctuality: 87 },
    { name: "Sat", attendance: 89, punctuality: 82 }
  ],
  barTrend: [
    { name: "CSE", attendance: 93 },
    { name: "ECE", attendance: 88 },
    { name: "ME", attendance: 84 },
    { name: "Civil", attendance: 81 },
    { name: "MBA", attendance: 91 }
  ],
  pieTrend: [
    { name: "Present", value: 78 },
    { name: "Late", value: 12 },
    { name: "Absent", value: 10 }
  ],
  areaTrend: [
    { name: "Jan", scanned: 890, manual: 60 },
    { name: "Feb", scanned: 930, manual: 52 },
    { name: "Mar", scanned: 970, manual: 48 },
    { name: "Apr", scanned: 1020, manual: 44 },
    { name: "May", scanned: 1080, manual: 40 }
  ],
  users: [
    { id: "USR-1", name: "Aarav Mehta", role: "Student", department: "CSE", status: "Active", lastActive: "2 min ago" },
    { id: "USR-2", name: "Diya Kapoor", role: "Student", department: "CSE", status: "Active", lastActive: "5 min ago" },
    { id: "USR-3", name: "Prof. R. Patel", role: "Faculty", department: "CSE", status: "Active", lastActive: "Live class" },
    { id: "USR-4", name: "Prof. M. Thomas", role: "Faculty", department: "IT", status: "Idle", lastActive: "34 min ago" },
    { id: "USR-5", name: "Nisha Jain", role: "Student", department: "ECE", status: "Flagged", lastActive: "1 hour ago" },
    { id: "USR-6", name: "Dean Operations", role: "Admin", department: "HQ", status: "Active", lastActive: "Now" }
  ],
  schedules: [
    { name: "AI Foundations", room: "Seminar Hall 1", slot: "09:00 - 10:00", faculty: "Prof. Anika Sharma", status: "On time" },
    { name: "Cloud Computing", room: "Block B • 405", slot: "11:00 - 12:00", faculty: "Prof. R. Patel", status: "Live" },
    { name: "Embedded Systems", room: "ECE Lab", slot: "01:00 - 02:30", faculty: "Prof. V. Iyer", status: "Scheduled" }
  ],
  reports: [
    { title: "Attendance Summary", description: "Campus-wide attendance trends for the current week." },
    { title: "Faculty Performance", description: "Manual override rate, scan adoption, and punctuality impact." },
    { title: "Defaulter Rollup", description: "Students below minimum attendance threshold by department." }
  ],
  defaulters: [
    { name: "Ishaan Verma", department: "CSE", attendance: 71, recommendation: "Counsel + parent note" },
    { name: "Nisha Jain", department: "ECE", attendance: 69, recommendation: "Immediate faculty intervention" },
    { name: "Ritik Yadav", department: "ME", attendance: 74, recommendation: "Monitor over next 2 weeks" }
  ],
  insights: [
    "Cloud-based face scan adoption is now responsible for 94% of attendance captures.",
    "Civil Engineering shows the highest week-over-week improvement at +5.1%.",
    "Late arrivals are clustering in the 11:00 AM slot, especially in Block B."
  ]
};

export const classesPageData = {
  focusCards: [
    { title: "Today's Sessions", value: "12", description: "6 smart rooms running face scan today." },
    { title: "Lab Utilization", value: "84%", description: "Peak demand between 11 AM and 2 PM." },
    { title: "Average Fill Rate", value: "91%", description: "Strong seat occupancy across classrooms." }
  ],
  classes: [
    { code: "CSE-401", name: "Cloud Computing", room: "Block B • 405", time: "11:00 AM", faculty: "Prof. R. Patel", attendance: 94, status: "Live" },
    { code: "CSE-327", name: "Database Systems", room: "Lab 3", time: "03:30 PM", faculty: "Prof. Kavya Menon", attendance: 86, status: "Ready" },
    { code: "IT-215", name: "Operating Systems", room: "Block A • 201", time: "02:00 PM", faculty: "Prof. M. Thomas", attendance: 89, status: "Upcoming" }
  ]
};

export const studentsPageData = [
  { id: "ST-101", name: "Aarav Mehta", rollNo: "23CSE001", department: "CSE", year: "3rd Year", status: "present", attendance: 95, advisor: "A. Singh" },
  { id: "ST-102", name: "Diya Kapoor", rollNo: "23CSE014", department: "CSE", year: "3rd Year", status: "late", attendance: 83, advisor: "A. Singh" },
  { id: "ST-103", name: "Ishaan Verma", rollNo: "23CSE019", department: "CSE", year: "3rd Year", status: "absent", attendance: 71, advisor: "M. Thomas" },
  { id: "ST-104", name: "Meera Joshi", rollNo: "23CSE022", department: "CSE", year: "3rd Year", status: "present", attendance: 92, advisor: "R. Patel" },
  { id: "ST-105", name: "Rohan Nair", rollNo: "23CSE027", department: "CSE", year: "3rd Year", status: "present", attendance: 88, advisor: "K. Menon" },
  { id: "ST-106", name: "Tara Bhatt", rollNo: "23CSE031", department: "CSE", year: "3rd Year", status: "late", attendance: 79, advisor: "M. Thomas" },
  { id: "ST-107", name: "Nisha Jain", rollNo: "23ECE012", department: "ECE", year: "2nd Year", status: "absent", attendance: 69, advisor: "V. Iyer" },
  { id: "ST-108", name: "Kabir Shah", rollNo: "23IT011", department: "IT", year: "3rd Year", status: "present", attendance: 91, advisor: "R. Patel" }
];

export const reportsPageData = {
  summary: [
    { title: "Weekly Summary", value: "89.6%", description: "Overall attendance score this week." },
    { title: "Defaulters", value: "47", description: "Students below institutional threshold." },
    { title: "Scan Accuracy", value: "97.8%", description: "Face detection confidence across rooms." }
  ],
  reports: [
    { title: "Department Heat Report", period: "Apr 1 - Apr 7", status: "Ready" },
    { title: "Monthly Compliance Pack", period: "March 2026", status: "Generating" },
    { title: "Low Attendance Escalation", period: "Q2 Snapshot", status: "Ready" }
  ]
};

export const profileData = {
  student: {
    name: "Navneet Srivastav",
    role: "Student",
    department: "Computer Science",
    email: "navneet@student.smartclass.ai",
    stats: [
      { label: "Attendance Score", value: "92%" },
      { label: "On-time Rate", value: "96%" },
      { label: "Classes Today", value: "3" }
    ],
    achievements: ["7-day perfect streak", "Top 10% in DSA attendance", "Zero manual corrections this month"]
  },
  faculty: {
    name: "Prof. R. Patel",
    role: "Faculty",
    department: "Computer Science",
    email: "rpatel@smartclass.ai",
    stats: [
      { label: "Classes Managed", value: "42" },
      { label: "Avg Attendance", value: "91%" },
      { label: "Scan Adoption", value: "95%" }
    ],
    achievements: ["Fastest mark-attendance workflow", "Highest lab punctuality", "Low manual override rate"]
  },
  admin: {
    name: "Campus Admin",
    role: "Administrator",
    department: "Operations",
    email: "admin@smartclass.ai",
    stats: [
      { label: "Institutions", value: "1" },
      { label: "Active Rooms", value: "28" },
      { label: "Reports Sent", value: "14" }
    ],
    achievements: ["94% automated capture", "2.4% avg uplift", "Low attendance alerts optimized"]
  }
};

