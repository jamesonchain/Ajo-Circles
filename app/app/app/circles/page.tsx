import Link from "next/link";
import { Plus } from "lucide-react";
import { AppShell, Screen } from "../../components/app-shell";
import { PageHeader } from "../../components/features";
import { StateView } from "../../components/state-view";
import { CircleCard, SegmentedControl } from "../../components/ui";
import { mockCircles } from "../../lib/mock";

export default function CirclesPage() { return <AppShell><Screen><StateView emptyTitle="No circles yet" emptyDescription="Create your first circle or explore open circles to join a group." action={<Link className="button button-primary" href="/app/create"><Plus size={16} /> Create a circle</Link>}><PageHeader eyebrow="Your saving groups" title="My circles" description="See every group, payment, and turn in one place." action={<Link className="button button-primary" href="/app/create"><Plus size={16} /> Create</Link>} /><SegmentedControl options={["Active", "Forming", "Completed"]} active="Active" /><div className="circle-list-grid">{mockCircles.map((circle) => <CircleCard circle={circle} key={circle.address} />)}</div></StateView></Screen></AppShell>; }
