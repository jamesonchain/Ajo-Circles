export type CircleStatus = "active" | "forming" | "completed" | "cancelled";
export type CircleTint = "sand" | "peach" | "sky" | "lilac" | "mint" | "rose";

export type MockMember = { name: string; address: string; turn: number; paid: boolean; covered?: boolean; deposit: number };
export type MockCircle = { address: string; name: string; tint: CircleTint; status: CircleStatus; contribution: number; period: string; members: number; maxMembers: number; round: number; rounds: number; pot: number; target: number; next: string; recipient: string; membersList: MockMember[] };

export const mockWallet = { address: "7d3F...Jzdz", balance: 184.5, sol: 0.42, score: 82 };

export const mockCircles: MockCircle[] = [
  { address: "ajo-sunday-market", name: "Sunday Market Circle", tint: "sand", status: "active", contribution: 10, period: "Every week", members: 5, maxMembers: 5, round: 3, rounds: 5, pot: 40, target: 50, next: "Due in 2 days", recipient: "Chioma", membersList: [{ name: "Ada", address: "7d3...Jzdz", turn: 1, paid: true, deposit: 40 }, { name: "Tunde", address: "H2k...sP4a", turn: 2, paid: true, deposit: 30 }, { name: "Chioma", address: "9pQ...K2wd", turn: 3, paid: false, deposit: 20 }, { name: "Musa", address: "3aM...0xQe", turn: 4, paid: true, deposit: 10 }, { name: "Zainab", address: "B7c...mN8p", turn: 5, paid: true, deposit: 10 }] },
  { address: "ajo-rent-club", name: "Rent Club", tint: "sky", status: "active", contribution: 25, period: "Every month", members: 4, maxMembers: 6, round: 1, rounds: 6, pot: 75, target: 150, next: "Due tomorrow", recipient: "You", membersList: [{ name: "You", address: "7d3...Jzdz", turn: 1, paid: false, deposit: 125 }, { name: "Kemi", address: "F1a...tT3s", turn: 2, paid: true, deposit: 100 }, { name: "Ola", address: "8jK...qL9m", turn: 3, paid: true, deposit: 75 }, { name: "Open turn", address: "", turn: 4, paid: false, deposit: 50 }] },
  { address: "ajo-office-savers", name: "Office Savers", tint: "mint", status: "completed", contribution: 15, period: "Every week", members: 5, maxMembers: 5, round: 5, rounds: 5, pot: 0, target: 75, next: "Completed", recipient: "Ada", membersList: [{ name: "Ada", address: "7d3...Jzdz", turn: 1, paid: true, deposit: 40 }, { name: "David", address: "2Qx...wY8k", turn: 2, paid: true, deposit: 30 }, { name: "Lola", address: "6cP...aB5e", turn: 3, paid: true, deposit: 20 }] },
  { address: "ajo-family-fund", name: "Family Fund", tint: "peach", status: "forming", contribution: 8, period: "Every week", members: 2, maxMembers: 5, round: 0, rounds: 5, pot: 0, target: 40, next: "Waiting for members", recipient: "Open", membersList: [{ name: "You", address: "7d3...Jzdz", turn: 1, paid: false, deposit: 32 }, { name: "Amina", address: "5Lt...vQ2s", turn: 2, paid: false, deposit: 24 }] },
];

export const openCircles = [
  { ...mockCircles[3], name: "Family Fund" },
  { address: "ajo-weekly-chama", name: "Weekly Chama", tint: "lilac" as CircleTint, status: "forming" as CircleStatus, contribution: 12, period: "Every week", members: 3, maxMembers: 6, round: 0, rounds: 6, pot: 0, target: 72, next: "3 spots open", recipient: "Open", membersList: [] },
  { address: "ajo-new-neighbours", name: "New Neighbours", tint: "rose" as CircleTint, status: "forming" as CircleStatus, contribution: 20, period: "Every month", members: 4, maxMembers: 5, round: 0, rounds: 5, pot: 0, target: 100, next: "1 spot open", recipient: "Open", membersList: [] },
];

export const recentActivity = [
  { kind: "Payment", title: "You paid round 3", circle: "Sunday Market Circle", time: "Today, 9:42 AM", amount: "−10.00 USDC", tone: "success" },
  { kind: "Payout", title: "Payout received", circle: "Rent Club", time: "Yesterday", amount: "+75.00 USDC", tone: "gold" },
  { kind: "Join", title: "Tunde joined", circle: "Sunday Market Circle", time: "Mon, 4:16 PM", amount: "", tone: "info" },
  { kind: "Deposit", title: "Deposit returned", circle: "Office Savers", time: "20 May", amount: "+40.00 USDC", tone: "success" },
  { kind: "Covered", title: "Payment covered from deposit", circle: "Sunday Market Circle", time: "18 May", amount: "10.00 USDC", tone: "warning" },
];

export const scoreHistory = [
  { label: "Office Savers completed", date: "20 May 2026", value: "+18" },
  { label: "Paid on time, Sunday Market", date: "Every week", value: "+6" },
  { label: "Joined Rent Club", date: "02 Apr 2026", value: "+8" },
];
