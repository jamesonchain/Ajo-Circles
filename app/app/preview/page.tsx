import Link from "next/link";
import { AppShell, Screen } from "../components/app-shell";

export default function PreviewPage() {
  return <AppShell><Screen><div className="page-heading"><div><span className="eyebrow">Preview shell</span><h1>Save together.</h1><p>A calmer way to keep your circle moving, one turn at a time.</p></div><Link className="button button-primary" href="/app">Open home</Link></div><div className="card state-panel"><div><div className="state-icon">✦</div><h2>Your circle starts here</h2><p>Create a circle, invite your people, and keep every payment visible.</p></div></div></Screen></AppShell>;
}
