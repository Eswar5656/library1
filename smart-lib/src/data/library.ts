export type Book = {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
  cover: string;
  rating: number;
  floor: number;
  block: string;
  row: number;
  shelf: number;
  quantity: number;
  available: number;
};

const covers = [
  "from-violet-500 to-fuchsia-500",
  "from-cyan-500 to-blue-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
  "from-indigo-500 to-purple-600",
];

export const books: Book[] = [
  { id: "BK-1001", title: "Atomic Habits", author: "James Clear", isbn: "978-0735211292", category: "Self-Help", cover: covers[0], rating: 4.8, floor: 1, block: "A", row: 3, shelf: 2, quantity: 6, available: 4 },
  { id: "BK-1002", title: "Deep Work", author: "Cal Newport", isbn: "978-1455586691", category: "Productivity", cover: covers[1], rating: 4.7, floor: 1, block: "A", row: 3, shelf: 4, quantity: 4, available: 1 },
  { id: "BK-1003", title: "Clean Code", author: "Robert C. Martin", isbn: "978-0132350884", category: "Technology", cover: covers[2], rating: 4.6, floor: 2, block: "C", row: 1, shelf: 3, quantity: 8, available: 5 },
  { id: "BK-1004", title: "The Pragmatic Programmer", author: "David Thomas", isbn: "978-0135957059", category: "Technology", cover: covers[3], rating: 4.7, floor: 2, block: "C", row: 1, shelf: 4, quantity: 5, available: 2 },
  { id: "BK-1005", title: "Sapiens", author: "Yuval Noah Harari", isbn: "978-0062316097", category: "History", cover: covers[4], rating: 4.6, floor: 1, block: "B", row: 2, shelf: 1, quantity: 7, available: 0 },
  { id: "BK-1006", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", isbn: "978-0374533557", category: "Psychology", cover: covers[5], rating: 4.5, floor: 2, block: "D", row: 4, shelf: 2, quantity: 6, available: 3 },
  { id: "BK-1007", title: "The Lean Startup", author: "Eric Ries", isbn: "978-0307887894", category: "Business", cover: covers[0], rating: 4.4, floor: 1, block: "B", row: 2, shelf: 3, quantity: 5, available: 2 },
  { id: "BK-1008", title: "Designing Data-Intensive Apps", author: "Martin Kleppmann", isbn: "978-1449373320", category: "Technology", cover: covers[1], rating: 4.9, floor: 2, block: "C", row: 2, shelf: 1, quantity: 4, available: 1 },
  { id: "BK-1009", title: "Educated", author: "Tara Westover", isbn: "978-0399590504", category: "Memoir", cover: covers[2], rating: 4.7, floor: 1, block: "B", row: 1, shelf: 2, quantity: 6, available: 4 },
  { id: "BK-1010", title: "Project Hail Mary", author: "Andy Weir", isbn: "978-0593135204", category: "Fiction", cover: covers[3], rating: 4.8, floor: 1, block: "A", row: 1, shelf: 1, quantity: 8, available: 6 },
  { id: "BK-1011", title: "The Midnight Library", author: "Matt Haig", isbn: "978-0525559474", category: "Fiction", cover: covers[4], rating: 4.3, floor: 1, block: "A", row: 1, shelf: 3, quantity: 5, available: 2 },
  { id: "BK-1012", title: "Designing Your Life", author: "Bill Burnett", isbn: "978-1101875322", category: "Self-Help", cover: covers[5], rating: 4.4, floor: 1, block: "A", row: 4, shelf: 1, quantity: 4, available: 3 },
];

export const categories = Array.from(new Set(books.map((b) => b.category)));

export type Activity = {
  id: string;
  user: string;
  action: string;
  book: string;
  time: string;
};

export const recentActivities: Activity[] = [
  { id: "1", user: "Anika S.", action: "Issued", book: "Atomic Habits", time: "2 min ago" },
  { id: "2", user: "Rohit K.", action: "Returned", book: "Deep Work", time: "12 min ago" },
  { id: "3", user: "Mira J.", action: "Reserved", book: "Sapiens", time: "27 min ago" },
  { id: "4", user: "Vikram P.", action: "Issued", book: "Clean Code", time: "1 hr ago" },
  { id: "5", user: "Sneha R.", action: "Paid fine", book: "₹40 overdue", time: "2 hr ago" },
];

export const issueRecords = [
  { id: "ISS-501", user: "Anika S.", book: "Atomic Habits", issued: "2026-05-10", due: "2026-05-24", status: "Active" as const },
  { id: "ISS-502", user: "Rohit K.", book: "Deep Work", issued: "2026-05-03", due: "2026-05-17", status: "Overdue" as const },
  { id: "ISS-503", user: "Vikram P.", book: "Clean Code", issued: "2026-05-12", due: "2026-05-26", status: "Active" as const },
  { id: "ISS-504", user: "Mira J.", book: "The Lean Startup", issued: "2026-04-20", due: "2026-05-04", status: "Returned" as const },
  { id: "ISS-505", user: "Sneha R.", book: "Educated", issued: "2026-05-14", due: "2026-05-28", status: "Active" as const },
];

export const monthlyStats = [
  { month: "Dec", issued: 120, returned: 110 },
  { month: "Jan", issued: 165, returned: 140 },
  { month: "Feb", issued: 180, returned: 170 },
  { month: "Mar", issued: 220, returned: 200 },
  { month: "Apr", issued: 260, returned: 240 },
  { month: "May", issued: 305, returned: 285 },
];

export const categoryStats = categories.map((c, i) => ({
  name: c,
  value: books.filter((b) => b.category === c).reduce((s, b) => s + b.quantity, 0),
  fill: `var(--chart-${(i % 5) + 1})`,
}));

export const notifications = [
  { id: "n1", title: "Book due tomorrow", body: "Return \"Deep Work\" by May 18 to avoid a fine.", time: "1h", type: "warning" as const },
  { id: "n2", title: "Reservation ready", body: "\"Sapiens\" is now available for pickup at Floor 1, Block B.", time: "3h", type: "success" as const },
  { id: "n3", title: "New arrivals", body: "12 new technology titles added to Block C.", time: "1d", type: "info" as const },
  { id: "n4", title: "Fine paid", body: "Your ₹40 fine for \"The Lean Startup\" is cleared.", time: "2d", type: "success" as const },
];