import Link from "next/link";
import { ArrowRight, ShieldCheck, Users } from "lucide-react";
import { PublicShell } from "../../components/app-shell";
import { StateView } from "../../components/state-view";
import { Avatar, Button, Chip, Money } from "../../components/ui";
import { mockCircles } from "../../lib/mock";

export default async function JoinCirclePage({
  params,
}: {
  params: Promise<{ circleAddress: string }>;
}) {
  const { circleAddress } = await params;
  const circle = mockCircles.find((item) => item.address === circleAddress) ?? mockCircles[3];
  return <PublicShell><StateView emptyTitle="Invite not found" emptyDescription="Ask the circle creator for a fresh invite link."><div className={`invite-preview tint-${circle.tint}`}><div className="invite-mark"><Avatar name={circle.name} size="lg" /></div><Chip tone="gold">You are invited</Chip><h1>{circle.name}</h1><p>Save with a small group, one turn at a time.</p><div className="invite-facts"><div><strong><Money amount={circle.contribution} /></strong><span>per round</span></div><div><strong>{circle.members}/{circle.maxMembers}</strong><span>members joined</span></div><div><strong>{circle.period.replace("Every ", "")}</strong><span>schedule</span></div></div><div className="invite-note"><ShieldCheck size={19} /><span>Your safety deposit helps cover missed payments. Unused funds can come back after the circle completes.</span></div><Link className="button button-primary button-block" href={`/app/circles/${circle.address}`}>Connect wallet to join <ArrowRight size={17} /></Link><Link className="invite-secondary" href="/learn"><Users size={16} /> Learn how circles work</Link></div></StateView></PublicShell>;
}
