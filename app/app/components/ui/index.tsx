"use client";

import Link from "next/link";
import { Check, ChevronRight, CircleAlert, Copy, Plus, Share2, ShieldCheck, X } from "lucide-react";
import type { MockCircle, MockMember, CircleTint } from "../../lib/mock";

const tintClass: Record<CircleTint, string> = { sand: "tint-sand", peach: "tint-peach", sky: "tint-sky", lilac: "tint-lilac", mint: "tint-mint", rose: "tint-rose" };

export function Button({ children, variant = "primary", className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "quiet" }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{children}</button>;
}

export function Chip({ children, tone = "neutral" }: { children: React.ReactNode; tone?: "neutral" | "success" | "warning" | "danger" | "info" | "gold" }) { return <span className={`chip chip-${tone}`}>{children}</span>; }

export function Avatar({ address, name, size = "md" }: { address?: string; name?: string; size?: "sm" | "md" | "lg" }) {
  const label = name?.trim() || address || "A";
  const initials = name ? name.split(" ").map((part) => part[0]).slice(0, 2).join("") : label.replace(/[^a-z0-9]/gi, "").slice(0, 2);
  return <span className={`avatar-ui avatar-${size}`} title={address}>{initials.toUpperCase()}</span>;
}

export function Money({ amount, sign = "", suffix = " USDC", size = "md" }: { amount: number | string; sign?: string; suffix?: string; size?: "sm" | "md" | "lg" | "xl" }) { return <span className={`money money-${size}`}>{sign}{typeof amount === "number" ? amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : amount}{suffix}</span>; }

export function ProgressRing({ value, label, caption }: { value: number; label: string; caption: string }) { const radius = 38; const circumference = 2 * Math.PI * radius; return <div className="progress-ring"><svg viewBox="0 0 100 100" aria-label={`${label}, ${caption}`} role="img"><circle className="ring-base" cx="50" cy="50" r={radius} /><circle className="ring-value" cx="50" cy="50" r={radius} strokeDasharray={circumference} strokeDashoffset={circumference * (1 - value / 100)} /></svg><div><strong>{label}</strong><small>{caption}</small></div></div>; }

export function PotMeter({ circle }: { circle: MockCircle }) { const value = Math.min(100, Math.round((circle.pot / circle.target) * 100)); return <div className="pot-meter"><div className="pot-meter-head"><span>Pot this round</span><strong><Money amount={circle.pot} /></strong></div><div className="meter-track"><span style={{ width: `${value}%` }} /></div><div className="pot-meter-foot"><span>{value}% funded</span><span>For {circle.recipient}</span></div></div>; }

export function RoundTimeline({ circle }: { circle: MockCircle }) { return <div className="round-timeline" aria-label="Circle rounds">{Array.from({ length: circle.rounds }, (_, index) => <div className={`round-step ${index + 1 === circle.round ? "current" : index + 1 < circle.round ? "done" : ""}`} key={index}><span>{index + 1 < circle.round ? <Check size={13} /> : index + 1}</span><small>{index + 1 === circle.round ? "Now" : `Turn ${index + 1}`}</small></div>)}</div>; }

export function MemberRow({ member }: { member: MockMember }) { return <div className="member-row-ui"><div className="member-person">{member.address ? <Avatar address={member.address} name={member.name} size="sm" /> : <span className="avatar-ui avatar-sm avatar-open"><Plus size={15} /></span>}<div><strong>{member.name}</strong><small>{member.address || "Open spot"}</small></div></div><div className="member-turn">Turn {member.turn}</div><Chip tone={member.covered ? "warning" : member.paid ? "success" : "neutral"}>{member.covered ? "Covered" : member.paid ? "Paid" : "Due"}</Chip></div>; }

export function CircleCard({ circle, href = `/app/circles/${circle.address}` }: { circle: MockCircle; href?: string }) { return <Link className={`circle-card ${tintClass[circle.tint]}`} href={href}><div className="circle-card-top"><span className="circle-badge"><Avatar name={circle.name} size="sm" /></span><Chip tone={circle.status === "active" ? "success" : circle.status === "completed" ? "neutral" : "gold"}>{circle.status === "active" ? "Active" : circle.status === "forming" ? "Forming" : "Complete"}</Chip></div><h3>{circle.name}</h3><div className="circle-card-value"><Money amount={circle.contribution} /><span>{circle.period}</span></div><div className="circle-card-foot"><span>{circle.members}/{circle.maxMembers} members</span><span>{circle.next}</span><ChevronRight size={16} /></div></Link>; }

export function StatCard({ label, value, note, tint = "" }: { label: string; value: React.ReactNode; note?: string; tint?: string }) { return <div className={`card stat-card ${tint}`}><span>{label}</span><strong>{value}</strong>{note && <small>{note}</small>}</div>; }

export function EmptyState({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) { return <div className="card state-panel"><div><div className="state-icon"><ShieldCheck size={22} /></div><h3>{title}</h3><p>{description}</p>{action && <div className="state-action">{action}</div>}</div></div>; }

export function Skeleton({ width = "100%", height = 18 }: { width?: string; height?: number }) { return <span className="skeleton" style={{ width, height, display: "block" }} aria-hidden="true" />; }

export function Stepper({ current, labels }: { current: number; labels: string[] }) { return <div className="stepper">{labels.map((label, index) => <div className={`stepper-item ${index + 1 === current ? "current" : index + 1 < current ? "done" : ""}`} key={label}><span>{index + 1 < current ? <Check size={13} /> : index + 1}</span><small>{label}</small></div>)}</div>; }

export function SegmentedControl({ options, active }: { options: string[]; active: string }) { return <div className="segmented">{options.map((option) => <button className={option === active ? "active" : ""} key={option}>{option}</button>)}</div>; }

export function BottomSheet({ title, children, closeHref = "?" }: { title: string; children: React.ReactNode; closeHref?: string }) { return <div className="sheet-backdrop"><section className="bottom-sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title"><div className="sheet-handle" /><div className="sheet-head"><h2 id="sheet-title">{title}</h2><Link href={closeHref} aria-label="Close"><X size={19} /></Link></div>{children}</section></div>; }

export function Modal({ title, children }: { title: string; children: React.ReactNode }) { return <div className="modal-backdrop"><section className="modal card" role="dialog" aria-modal="true"><div className="sheet-head"><h2>{title}</h2><X size={19} /></div>{children}</section></div>; }

export function Toast({ children, tone = "success" }: { children: React.ReactNode; tone?: "success" | "error" | "info" }) { return <div className={`toast-ui toast-${tone}`} role="status">{tone === "success" ? <Check size={16} /> : <CircleAlert size={16} />}{children}</div>; }

export function ShareCard({ circle }: { circle: MockCircle }) { return <div className={`share-card ${tintClass[circle.tint]}`}><span className="eyebrow">Ajo Circle invite</span><h3>{circle.name}</h3><p><Money amount={circle.contribution} /> · {circle.period.toLowerCase()}</p><div><Avatar name={circle.name} /> <span>{circle.members} of {circle.maxMembers} members joined</span></div><button className="button button-secondary"><Share2 size={16} /> Share invite</button></div>; }

export function CopyButton({ label = "Copy link" }: { label?: string }) { return <Button variant="secondary"><Copy size={16} />{label}</Button>; }
