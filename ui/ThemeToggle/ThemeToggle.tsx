import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useTranslation } from "next-i18next/pages";
import { cn } from "@utils/cn";

export const ThemeToggle = ({ className }: { className?: string }) => {
  const { t } = useTranslation("common");
  const { resolvedTheme, setTheme } = useTheme();
  // The theme is known only on the client; render a neutral button until then.
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const isLight = mounted && resolvedTheme === "light";

  return (
    <button
      type="button"
      onClick={() => setTheme(isLight ? "dark" : "light")}
      aria-label={isLight ? t("nav.themeDark") : t("nav.themeLight")}
      className={cn(
        "grid h-[38px] w-[38px] place-items-center rounded-xl border border-line-2 bg-ink/[0.04] text-ink transition-colors hover:bg-ink/[0.08]",
        className,
      )}>
      {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
    </button>
  );
};
ThemeToggle.displayName = "ThemeToggle";
