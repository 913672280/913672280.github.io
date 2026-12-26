"use client";

import { Moon, Sun } from "lucide-react";
import PillNav from "@/components/navigation/pill-nav";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";

import { navigation as NAV_ITEMS } from "@/lib/site-content";

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function NavThemeToggle(): ReactNode {
  const mounted = useIsMounted();
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const next = isDark ? "light" : "dark";

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const supportsViewTransitions =
      typeof document !== "undefined" &&
      typeof document.startViewTransition === "function";

    if (!supportsViewTransitions || prefersReducedMotion) {
      setTheme(next);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    const root = document.documentElement;
    root.style.setProperty("--theme-cx", `${cx}px`);
    root.style.setProperty("--theme-cy", `${cy}px`);
    root.style.setProperty("--theme-r", `${radius}px`);
    root.dataset.themeAnim = "1";

    const transition = document.startViewTransition(() => {
      setTheme(next);
    });

    transition.finished.finally(() => {
      delete root.dataset.themeAnim;
    });
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted ? (isDark ? "切换浅色主题" : "切换深色主题") : "切换主题"
      }
      aria-pressed={mounted ? isDark : undefined}
      className="focus-visible:outline-ring bg-background ring-foreground/8 relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full ring-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid"
    >
      <span aria-hidden="true" className="relative h-4 w-4">
        <Sun
          className={`text-foreground absolute inset-0 h-4 w-4 transition-all duration-300 ${
            mounted && isDark
              ? "scale-100 rotate-0 opacity-100"
              : "scale-0 -rotate-90 opacity-0"
          }`}
        />
        <Moon
          className={`text-foreground absolute inset-0 h-4 w-4 transition-all duration-300 ${
            mounted && !isDark
              ? "scale-100 rotate-0 opacity-100"
              : "scale-0 rotate-90 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}

const mobileQuery = "(max-width: 640px)";
const subscribeMobile = (notify: () => void) => {
  const media = window.matchMedia(mobileQuery);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const mobileSnapshot = () => window.matchMedia(mobileQuery).matches;

export function Nav(): ReactNode {
  const mobile = useSyncExternalStore(
    subscribeMobile,
    mobileSnapshot,
    () => false
  );
  const pathname = usePathname();
  const mounted = useIsMounted();
  const { resolvedTheme } = useTheme();
  const activeHref =
    NAV_ITEMS.find((item) =>
      item.href === "/"
        ? pathname === "/"
        : pathname === item.href || pathname.startsWith(item.href + "/")
    )?.href ?? "";
  return (
    <header className="fixed top-6 left-1/2 z-50 flex w-[min(27rem,calc(100%-2rem))] -translate-x-1/2 items-start gap-2">
      <PillNav
        collapse={mobile ? "always" : "never"}
        items={[...NAV_ITEMS]}
        activeHref={activeHref}
        linkComponent={Link}
        theme={mounted && resolvedTheme === "dark" ? "dark" : "light"}
        layout="joined"
        surface="solid"
        hoverEffect="fill"
        indicator="dot"
        intro={false}
        ariaLabel="主导航"
        className="min-w-0 flex-1"
      />
      <div className="bg-background border-foreground/8 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-sm">
        <NavThemeToggle />
      </div>
    </header>
  );
}
