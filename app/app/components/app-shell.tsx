"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Activity, Compass, Home, Plus, Settings2, WalletCards } from "lucide-react";

const nav = [
  { href: "/app", label: "Home", icon: Home },
  { href: "/app/circles", label: "Circles", icon: WalletCards },
  { href: "/app/activity", label: "Activity", icon: Activity },
  { href: "/app/settings", label: "Profile", icon: Settings2 },
];

function isActive(pathname: string, href: string) {
  return href === "/app" ? pathname === href : pathname.startsWith(href);
}

export function AppShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const disconnected = searchParams.get("wallet") === "disconnected";
  return <div className="app-shell">
    <header className="shell-topbar">
      <Link className="shell-brand" href="/"><span className="brand-mark" aria-hidden="true" /><span>Ajo</span></Link>
      <div className="shell-actions"><span className="network-chip">Devnet</span><Link className="wallet-chip" href="/app/settings?sheet=account" aria-label="Open wallet account sheet"><span aria-hidden="true">{disconnected ? "○" : "●"}</span>{disconnected ? "Connect wallet" : "7d3...Jzdz"}</Link></div>
    </header>
    <div className="shell-layout">
      <aside className="shell-sidebar" aria-label="Primary navigation"><span className="eyebrow">Your space</span>{nav.map(({ href, label, icon: Icon }) => <Link className={isActive(pathname, href) ? "active" : ""} href={href} key={href}><Icon size={18} /> {label}</Link>)}<Link className={isActive(pathname, "/app/explore") ? "active" : ""} href="/app/explore"><Compass size={18} /> Explore</Link></aside>
      <main className="shell-main">{children}</main>
    </div>
    <nav className="shell-tabs" aria-label="Mobile navigation">
      <Link className={`shell-tab ${isActive(pathname, "/app") ? "active" : ""}`} href="/app"><Home size={19} /><span>Home</span></Link>
      <Link className={`shell-tab ${isActive(pathname, "/app/circles") ? "active" : ""}`} href="/app/circles"><WalletCards size={19} /><span>Circles</span></Link>
      <Link className="shell-tab create" href="/app/create" aria-label="Create a circle"><Plus size={24} /></Link>
      <Link className={`shell-tab ${isActive(pathname, "/app/activity") ? "active" : ""}`} href="/app/activity"><Activity size={19} /><span>Activity</span></Link>
      <Link className={`shell-tab ${isActive(pathname, "/app/settings") ? "active" : ""}`} href="/app/settings"><Settings2 size={19} /><span>Profile</span></Link>
    </nav>
  </div>;
}

export function Screen({ children }: Readonly<{ children: React.ReactNode }>) { return <div className="shell-content">{children}</div>; }

export function PublicShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="public-shell"><header className="shell-topbar"><Link className="shell-brand" href="/"><span className="brand-mark" aria-hidden="true" /><span>Ajo</span></Link><div className="shell-actions"><Link className="button button-secondary" href="/learn">How it works</Link><Link className="button button-primary" href="/app">Open the app</Link></div></header><main className="public-main">{children}</main><footer className="public-footer"><span>© Ajo Circles</span><span>Save together, transparently.</span><span><Link href="/terms">Terms</Link> · <Link href="/risk">Risk</Link></span></footer></div>;
}
