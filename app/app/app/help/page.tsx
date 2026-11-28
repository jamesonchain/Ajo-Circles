import Link from "next/link";
import { ChevronRight, Search, ShieldCheck } from "lucide-react";
import { AppShell, Screen } from "../../components/app-shell";
import { PageHeader } from "../../components/features";
import { StateView } from "../../components/state-view";

export default function HelpPage() { return <AppShell><Screen><StateView emptyTitle="Help is taking a break" emptyDescription="Try again in a moment."><PageHeader eyebrow="Need a hand?" title="Help center" description="Simple answers for every part of your circle." /><label className="search-field full"><Search size={17} /><input placeholder="Search help" /></label><div className="help-grid">{["How the safety deposit works", "What if someone does not pay?", "How do I join by invite?", "What is devnet?", "Who holds the money?", "Is Ajo audited?"].map((title) => <Link className="help-row card" href="/learn" key={title}><ShieldCheck size={17} /><span>{title}</span><ChevronRight size={17} /></Link>)}</div></StateView></Screen></AppShell>; }
