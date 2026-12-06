import type { Metadata } from "next";
import { Portfolio } from "@/components/eportfolio/Portfolio";
import { identity } from "@/content/eportfolio";

export const metadata: Metadata = {
  title: `${identity.name.display} — ePortfolio`,
  description: identity.course,
};

export default function Home() {
  return <Portfolio />;
}
