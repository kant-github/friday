"use client";

import { nav_trigger_selector } from "./header/nav_trigger";
import { StickyBar } from "./header/sticky_bar";
import { TopNav } from "./header/top_nav";
import { useScrolledPast } from "./header/use_scrolled_past";

export function SiteHeader() {
    const scrolled_past = useScrolledPast(nav_trigger_selector);
    return (
        <header>
            <TopNav />
            <StickyBar visible={scrolled_past} />
        </header>
    );
}
