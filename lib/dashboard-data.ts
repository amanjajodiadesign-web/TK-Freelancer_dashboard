// Dashboard dummy data

export const kpiData = [
  {
    label: "Total Employees",
    value: "248",
    change: "+12",
    changeType: "positive" as const,
    subtext: "vs last month",
  },
  {
    label: "Active Projects",
    value: "37",
    change: "+4",
    changeType: "positive" as const,
    subtext: "this quarter",
  },
  {
    label: "Tasks Completed",
    value: "1,284",
    change: "+8.2%",
    changeType: "positive" as const,
    subtext: "this week",
  },
  {
    label: "Pending Approvals",
    value: "23",
    change: "-5",
    changeType: "negative" as const,
    subtext: "vs last week",
  },
  {
    label: "Overworked",
    value: "9",
    change: "+2",
    changeType: "warning" as const,
    subtext: "needs attention",
  },
  {
    label: "Productivity Score",
    value: "87%",
    change: "+3.1%",
    changeType: "positive" as const,
    subtext: "team average",
  },
];

export const teamProductivityData = [
  { week: "W1", actual: 72, target: 80 },
  { week: "W2", actual: 78, target: 80 },
  { week: "W3", actual: 75, target: 80 },
  { week: "W4", actual: 82, target: 80 },
  { week: "W5", actual: 80, target: 80 },
  { week: "W6", actual: 88, target: 80 },
  { week: "W7", actual: 90, target: 80 },
  { week: "W8", actual: 85, target: 80 },
];

export const weeklyTaskData = [
  { day: "Mon", actual: 45, target: 50 },
  { day: "Tue", actual: 52, target: 55 },
  { day: "Wed", actual: 48, target: 52 },
  { day: "Thur", actual: 58, target: 55 },
  { day: "Fri", actual: 65, target: 70 },
  { day: "Sat", actual: 25, target: 30 },
  { day: "Sun", actual: 18, target: 22 },
];

export const workloadDistributionData = [
  { name: "Balanced", value: 142, color: "#22c55e" },
  { name: "Busy", value: 97, color: "#eab308" },
  { name: "Overloaded", value: 9, color: "#ef4444" },
];

export const employeeWorkloadData = [
  {
    name: "Sarah Chen",
    role: "Senior Designer",
    assigned: 18,
    completed: 16,
    productivity: 94,
    workload: "Balanced" as const,
    availability: "Available" as const,
  },
  {
    name: "Marcus Webb",
    role: "Frontend Engineer",
    assigned: 24,
    completed: 19,
    productivity: 88,
    workload: "Busy" as const,
    availability: "Available" as const,
  },
  {
    name: "Priya Patel",
    role: "Product Manager",
    assigned: 31,
    completed: 22,
    productivity: 78,
    workload: "Overloaded" as const,
    availability: "off today" as const,
  },
  {
    name: "Diego Alvarez",
    role: "Backend Engineer",
    assigned: 16,
    completed: 15,
    productivity: 94,
    workload: "Balanced" as const,
    availability: "Available" as const,
  },
  {
    name: "Anna Müller",
    role: "Content Strategist",
    assigned: 22,
    completed: 17,
    productivity: 92,
    workload: "Busy" as const,
    availability: "Available" as const,
  },
  {
    name: "Kenji Tanaka",
    role: "QA Engineer",
    assigned: 28,
    completed: 20,
    productivity: 79,
    workload: "Overloaded" as const,
    availability: "off today" as const,
  },
  {
    name: "Olivia Brooks",
    role: "UX Researcher",
    assigned: 12,
    completed: 11,
    productivity: 96,
    workload: "Balanced" as const,
    availability: "Available" as const,
  },
  {
    name: "Rafael Costa",
    role: "DevOps Engineer",
    assigned: 20,
    completed: 17,
    productivity: 85,
    workload: "Busy" as const,
    availability: "Available" as const,
  },
];

export const projectHealthData = [
  {
    name: "Project Alpha",
    members: 8,
    dueDate: "May 30",
    progress: 62,
    status: "AT RISK" as const,
  },
  {
    name: "Atlas Redesign",
    members: 5,
    dueDate: "Jun 12",
    progress: 84,
    status: "HEALTHY" as const,
  },
  {
    name: "Mobile v3",
    members: 12,
    dueDate: "Jun 28",
    progress: 71,
    status: "HEALTHY" as const,
  },
  {
    name: "Data Pipeline",
    members: 4,
    dueDate: "Jul 5",
    progress: 45,
    status: "DELAYED" as const,
  },
];

export const quickApprovalsData = [
  {
    id: 1,
    name: "Sarah Chen",
    type: "LEAVE" as const,
    description: "PTO · May 28 – Jun 02",
    value: "5 days",
    avatar: "SC",
  },
  {
    id: 2,
    name: "Lena Park (Freelance)",
    type: "INVOICE" as const,
    description: "Branding · INV-241",
    value: "₹40,000",
    avatar: "LP",
  },
  {
    id: 3,
    name: "Marcus Webb",
    type: "TIMESHEET" as const,
    description: "Week 21 · 42h logged",
    value: "42h",
    avatar: "MW",
  },
  {
    id: 4,
    name: "Tom Reyes (Freelance)",
    type: "INVOICE" as const,
    description: "API integration · INV-242",
    value: "₹35,000",
    avatar: "TR",
  },
  {
    id: 5,
    name: "Diego Alvarez",
    type: "LEAVE" as const,
    description: "Sick leave · May 26",
    value: "1 days",
    avatar: "DA",
  },
];

export const smartInsightsData = [
  {
    id: 1,
    type: "warning" as const,
    message: "3 employees are overloaded this week.",
    action: "Review workload →",
  },
  {
    id: 2,
    type: "alert" as const,
    message: "Project Alpha may miss its May 30 deadline.",
    action: "Open project →",
  },
  {
    id: 3,
    type: "success" as const,
    message: "Marketing team productivity increased by 12%.",
    action: "View report →",
  },
  {
    id: 4,
    type: "warning" as const,
    message: "5 freelancer invoices awaiting approval over 3 days.",
    action: "Approve now →",
  },
];

export const sidebarNavItems = [
  { label: "Overview", icon: "LayoutGrid", active: true },
  { label: "Team", icon: "Users" },
  { label: "Projects", icon: "FolderKanban" },
  { label: "Tasks", icon: "CheckSquare" },
  { label: "Approvals", icon: "ClipboardList" },
  { label: "Reports", icon: "BarChart3" },
];

export const sidebarBottomItems = [
  { label: "Support", icon: "LifeBuoy" },
  { label: "Settings", icon: "Settings" },
];
