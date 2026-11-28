import Link from "next/link";
import { Search, SlidersHorizontal } from "lucide-react";
import { AppShell, Screen } from "../../components/app-shell";
import { PageHeader } from "../../components/features";
import { StateView } from "../../components/state-view";
import { CircleCard, Chip } from "../../components/ui";
import { openCircles } from "../../lib/mock";

export default function ExplorePage() { return <AppShell><Screen><StateView emptyTitle="No open circles" emptyDescription="There are no circles accepting members right now. Come back soon or create one for your group."><PageHeader eyebrow="Find your people" title="Explore circles" description="Join an open group with a schedule that fits your life." /><div className="search-row"><label className="search-field"><Search size={17} /><input placeholder="Search circles" /></label><button className="button button-secondary" aria-label="Filter circles"><SlidersHorizontal size={17} /></button></div><div className="chip-row"><Chip tone="gold">Weekly savers</Chip><Chip>Monthly rent club</Chip><Chip>Office circle</Chip><Chip>Family fund</Chip></div><div className="circle-list-grid">{openCircles.map((circle) => <CircleCard circle={circle} href={`/join/${circle.address}`} key={circle.address} />)}</div><div className="explore-note card"><strong>Want to start your own?</strong><span>Choose the amount, schedule, and number of people.</span><Link href="/app/create">Create a circle</Link></div></StateView></Screen></AppShell>; }
