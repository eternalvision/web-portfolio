import { useSyncExternalStore } from "react";
import Script from "next/script";
import { useTheme } from "next-themes";
import { cn } from "@utils/cn";

const WIDGET_SCRIPT = "https://spotify-widget.eternalvision.cc/widget.js";

const subscribeNever = () => () => undefined;

// The live em-spotify-widget: the script registers <spotify-widget>, which reads its API
// from the script's origin and updates the track and the progress by itself.
export const SpotifyWidget = ({ className }: { className?: string }) => {
  const { resolvedTheme } = useTheme();
  // The theme is known only in the browser; the server renders the dark card.
  const mounted = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const theme = mounted && resolvedTheme === "light" ? "light" : "dark";

  return (
    <div className={cn("block", className)}>
      {/* A new element per theme: the widget reads its attributes when it is created. */}
      <spotify-widget
        key={theme}
        theme={theme}
        layout="horizontal"
        cover-colors="true"
        cover-blur="true"
        cover-bleed="true"
        width="384"
      />
      <Script src={WIDGET_SCRIPT} strategy="lazyOnload" />
    </div>
  );
};
SpotifyWidget.displayName = "SpotifyWidget";
