import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "Saudi Visa FAQs: Documents, Fees & Processing | Saudi Visa Service",
  "Answers to common questions about Saudi Umrah and Tourist visas: required documents, processing times, payments, refunds and tracking.",
  "/faq",
);

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
