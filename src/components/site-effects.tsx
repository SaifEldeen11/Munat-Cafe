"use client";

import { Moon, Sun } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

const themeStorageKey = "munat-theme";

export function ThemeToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const savedTheme = window.localStorage.getItem(themeStorageKey);
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const nextIsDark = savedTheme ? savedTheme === "dark" : prefersDark;

        document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
        queueMicrotask(() => setIsDark(nextIsDark));
    }, []);

    function toggleTheme() {
        const nextIsDark = !isDark;
        document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
        window.localStorage.setItem(themeStorageKey, nextIsDark ? "dark" : "light");
        setIsDark(nextIsDark);
    }

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="theme-toggle"
        >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span className="sr-only">{isDark ? "Light mode" : "Dark mode"}</span>
        </button>
    );
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}