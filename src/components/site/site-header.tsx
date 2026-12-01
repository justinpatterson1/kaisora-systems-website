import Link from "next/link";

import { NAV_ITEMS, START_PROJECT_HREF } from "@/lib/content/nav";

import { MobileNav } from "./mobile-nav";
import { Wordmark } from "./wordmark";

/**
 * The one header, on every page: wordmark, section links, primary action.
 * Below 980px the inline links give way to a menu button beside the action.
 */
export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap site-header-inner">
        <Wordmark />
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header-actions">
          <Link href={START_PROJECT_HREF} className="btn btn-primary btn-sm">
            Start a project
          </Link>
          <MobileNav items={NAV_ITEMS} />
        </div>
      </div>
    </header>
  );
}
