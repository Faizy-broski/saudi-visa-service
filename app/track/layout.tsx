import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Track Your Saudi Visa Application | Saudi Visa Service",
  "Enter your booking reference number to check the current status of your Saudi visa application online.",
  "/track",
);

export default function TrackLayout({ children }: { children: React.ReactNode }) {
  return children;
}
