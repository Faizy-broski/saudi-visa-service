import type { Metadata } from "next";

export const SITE_URL = "https://saudivisaservices.co.uk";

/** Title, description and canonical URL for a public page. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return { title, description, alternates: { canonical: path } };
}
