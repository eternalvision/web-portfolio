import type { SiteConfig } from "@lib/config";

declare global {
  interface Window {
    config?: Partial<SiteConfig>;
  }
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      // The live Spotify widget from spotify-widget.eternalvision.cc/widget.js.
      "spotify-widget": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        layout?: "vertical" | "horizontal" | "square";
        theme?: "dark" | "light";
        "cover-colors"?: "true" | "false";
        "cover-blur"?: "true" | "false";
        "cover-bleed"?: "true" | "false";
        hide?: string;
        width?: string;
      };
    }
  }
}

export {};
