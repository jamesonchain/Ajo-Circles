import Link from "next/link";
import { PublicShell } from "../../components/app-shell";
import { Avatar, ProgressRing } from "../../components/ui";
import { mockWallet, scoreHistory } from "../../lib/mock";

export default async function PublicScorePage({ params }: { params: Promise<{ address: string }> }) { const { address } = await params; return <PublicShell><div className="public-score-page"><span className="eyebrow">Public Ajo Score</span><div className="public-score-header"><Avatar address={address} name="Ada Peters" size="lg" /><div><h1>Ada Peters</h1><p>{address}</p></div></div><div className="score-hero card"><div><ProgressRing value={mockWallet.score} label="82" caption="Good rhythm" /><p>Consistency built over 3 completed circles.</p></div></div><div className="card detail-card"><h2>Recent history</h2>{scoreHistory.map((item) => <div className="score-history-row" key={item.label}><div><strong>{item.label}</strong><small>{item.date}</small></div><span>{item.value}</span></div>)}</div><Link className="text-link" href="/">Learn about Ajo Circles →</Link></div></PublicShell>; }
