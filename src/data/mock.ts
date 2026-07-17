export const employeeData = {
  id: "E-1042",
  name: "Sarah Jenkins",
  role: "Store Associate",
  storeId: "S-001",
  storeName: "Bluestone - Linking Road",
  avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  performance: {
    targetAchieved: 82,
    callsMade: 24,
    salesClosed: 5
  }
};

export const todayProgress = {
  completedTasks: 12,
  totalTasks: 18,
  percentage: 66,
  date: new Date().toISOString()
};

export const announcementData = {
  id: "A-2024-07-17",
  title: "Today's Announcement",
  category: "Store Operations",
  priority: "MEDIUM",
  duration: "2 min 35 sec",
  publishedAt: "9:00 AM Today",
  transcript: "\"Good morning team. Today we're launching our new diamond collection across all showrooms. The collection features contemporary designs targeting the 25-35 age group. Please focus on upselling matching earrings and pendants with every engagement ring inquiry...\"",
  highlights: [
    "New diamond collection launches today",
    "Focus on upselling matching earrings",
    "Updated exchange policy"
  ],
  audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // Mock audio URL
};

export const tasksData = [
  {
    id: "T-101",
    type: "FOLLOW_UP",
    title: "Call Priya Sharma",
    description: "Follow up on Diamond Solitaire Ring inquiry",
    priority: "HIGH",
    status: "PENDING",
    time: "10:30 AM",
    customerId: "C-001"
  },
  {
    id: "T-102",
    type: "STOCK_CHECK",
    title: "Stock Transfer Request",
    description: "Check availability for SKU DSR-2024-001",
    priority: "MEDIUM",
    status: "PENDING",
    time: "11:00 AM"
  },
  {
    id: "T-103",
    type: "COMPLAINT",
    title: "Resolve Complaint #8492",
    description: "Chain clasp issue - repair status update",
    priority: "HIGH",
    status: "PENDING",
    time: "1:15 PM"
  },
  {
    id: "T-104",
    type: "CUSTOMER_GREETING",
    title: "Birthday Greeting - Amit Patel",
    description: "Wish Amit Patel on his birthday today",
    priority: "LOW",
    status: "COMPLETED",
    time: "9:30 AM"
  }
];

export const customersData = [
  {
    id: "C-001",
    name: "Priya Sharma",
    phone: "+91 98765 43210",
    email: "priya.sharma@example.com",
    lastVisit: "2 days ago",
    interestedIn: ["Solitaire Rings", "Platinum Bands"],
    status: "HOT_LEAD",
    history: [
      { date: "15 Jul 2026", type: "Store Visit", notes: "Tried on 3 solitaire rings. Preferred the 1ct princess cut." },
      { date: "10 Jul 2026", type: "Phone Call", notes: "Inquired about pricing and certification." }
    ]
  },
  {
    id: "C-002",
    name: "Rahul Verma",
    phone: "+91 99887 76655",
    email: "rahul.v@example.com",
    lastVisit: "1 week ago",
    interestedIn: ["Gold Chains", "Bracelets"],
    status: "COLD",
    history: [
      { date: "10 Jul 2026", type: "Store Visit", notes: "Purchased a 22k gold chain." }
    ]
  }
];

export const stockData = [
  {
    sku: "DSR-2024-001",
    name: "Diamond Solitaire Ring",
    variant: "18K White Gold, Size 14",
    image: "/placeholder-ring.png",
    availability: "OUT_OF_STOCK",
    nearbyStores: [
      { id: "S-002", name: "Bluestone - Linking Road", distance: "2.3 km", stock: 3, estArrival: "Tomorrow 11:30 AM" },
      { id: "S-003", name: "Bluestone - Andheri West", distance: "4.1 km", stock: 1, estArrival: "Tomorrow 11:30 AM" },
      { id: "S-004", name: "Bluestone - Bandra", distance: "6.8 km", stock: 5, estArrival: "Tomorrow 11:30 AM" }
    ]
  },
  {
    sku: "GC-2024-042",
    name: "22k Gold Chain",
    variant: "22K Yellow Gold, 18 inch",
    image: "/placeholder-chain.png",
    availability: "IN_STOCK",
    quantity: 10,
    nearbyStores: []
  }
];

export const complaintsData = [
  {
    id: "COMP-8492",
    customerId: "C-003",
    customerName: "Neha Gupta",
    issue: "Chain clasp is loose",
    status: "IN_PROGRESS",
    dateLogged: "14 Jul 2026",
    timeline: [
      { date: "14 Jul 2026", action: "Complaint Registered", details: "Customer reported loose clasp on gold chain purchased last month." },
      { date: "15 Jul 2026", action: "Sent to Workshop", details: "Item sent to central workshop for repair." },
      { date: "17 Jul 2026", action: "Repair Completed", details: "Workshop has fixed the clasp and shipped back to store." }
    ]
  }
];
