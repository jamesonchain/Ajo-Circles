import { AppShell, Screen } from "../../components/app-shell";
import { ActivityList, PageHeader } from "../../components/features";
import { StateView } from "../../components/state-view";

export default function ActivityPage() { return <AppShell><Screen><StateView emptyTitle="No activity yet" emptyDescription="Your payments, joins, payouts, and reminders will appear here."><PageHeader eyebrow="Your timeline" title="Activity" description="A simple history of what happened in your circles." /><div className="activity-date">Today</div><div className="card activity-card"><ActivityList /></div><div className="activity-date">Earlier</div><div className="card activity-card"><ActivityList limit={3} /></div></StateView></Screen></AppShell>; }
