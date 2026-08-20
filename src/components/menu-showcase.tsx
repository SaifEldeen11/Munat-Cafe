"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Coffee, CupSoda, Dessert, Snowflake } from "lucide-react";

export interface MenuItem {
    name: string;
    price: string;
    note?: string;
}

export interface MenuSection {
    id: string;
    title: string;
    description: string;
    items: MenuItem[];
}

interface MenuShowcaseProps {
    sections: MenuSection[];
}

const sectionIcons = {
    hot: Coffee,
    cold: Snowflake,
    mojitos: CupSoda,
    dessert: Dessert,
} as const;

export function MenuShowcase({ sections }: MenuShowcaseProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const selectedSection = sections[selectedIndex];

    return (
        <div className="grid min-w-0 gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="min-w-0 rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-3 shadow-[0_18px_60px_rgba(74,52,33,0.08)]">
                <div className="mb-4 rounded-[1.5rem] bg-[var(--surface-strong)] px-4 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                        Menu Guide
                    </p>
                    <p className="mt-2 max-w-[18rem] text-sm leading-6 text-[var(--muted)]">
                        Browse the menu by category, then head in for the full quiet, sunlit
                        experience.
                    </p>
                </div>

                <div role="tablist" aria-label="Menu categories" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
                    {sections.map((section, index) => {
                        const Icon = sectionIcons[section.id as keyof typeof sectionIcons] ?? Coffee;
                        const isActive = selectedIndex === index;

                        return (
                            <button
                                key={section.id}
                                type="button"
                                onClick={() => setSelectedIndex(index)}
                                role="tab"
                                aria-selected={isActive}
                                aria-controls={`${section.id}-menu-panel`}
                                id={`${section.id}-menu-tab`}
                                className="relative min-w-fit overflow-hidden rounded-[1.35rem] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                            >
                                <AnimatePresence initial={false}>
                                    {isActive ? (
                                        <motion.span
                                            layoutId="active-menu-section"
                                            className="absolute inset-0 rounded-[1.35rem] bg-[var(--surface-strong)]"
                                            transition={{ type: "spring", stiffness: 340, damping: 28 }}
                                        />
                                    ) : null}
                                </AnimatePresence>

                                <span className="relative z-10 flex items-center gap-3 px-4 py-3.5">
                                    <span
                                        className={`flex h-10 w-10 items-center justify-center rounded-full border ${isActive
                                            ? "border-[var(--accent)] bg-white text-[var(--accent)]"
                                            : "border-[var(--line)] bg-white/70 text-[var(--muted)]"
                                            }`}
                                    >
                                        <Icon className="h-4 w-4" />
                                    </span>
                                    <span>
                                        <span className="block text-sm font-semibold text-[var(--foreground)]">
                                            {section.title}
                                        </span>
                                        <span className="block text-xs text-[var(--muted)]">
                                            {section.items.length} items
                                        </span>
                                    </span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            </aside>

            <div className="min-w-0 rounded-[2rem] border border-[var(--line)] bg-[var(--card)] p-6 shadow-[0_18px_60px_rgba(74,52,33,0.08)] sm:p-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={selectedSection.id}
                        role="tabpanel"
                        id={`${selectedSection.id}-menu-panel`}
                        aria-labelledby={`${selectedSection.id}-menu-tab`}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                    >
                        <div className="flex flex-col gap-3 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">
                                    Selected Category
                                </p>
                                <h3 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                                    {selectedSection.title}
                                </h3>
                            </div>
                            <p className="max-w-xl text-sm leading-6 text-[var(--muted)]">
                                {selectedSection.description}
                            </p>
                        </div>

                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            {selectedSection.items.map((item, index) => (
                                <motion.article
                                    key={`${selectedSection.id}-${item.name}`}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.03, duration: 0.24 }}
                                    className="rounded-[1.5rem] border border-[var(--line)] bg-white/80 p-4"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="min-w-0">
                                            <h4 className="text-base font-semibold text-[var(--foreground)]">
                                                {item.name}
                                            </h4>
                                            {item.note && (
                                                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                                                    {item.note}
                                                </p>
                                            )}
                                        </div>
                                        <span className="shrink-0 rounded-full bg-[var(--surface-strong)] px-3 py-1 text-sm font-semibold text-[var(--accent)]">
                                            {item.price}
                                        </span>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
