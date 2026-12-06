import type { Metadata } from "next";
import { Soundtrack } from "@/components/journey/Soundtrack";
import { Journey } from "@/components/journey/Journey";
import { intro, person } from "@/content/site";

export const metadata: Metadata = {
  title: `${person.name} — ${intro.subtitle}`,
  description: intro.thesis,
};

export default function JourneyPage() {
  return (
    <main>
      <Soundtrack />
      {/* One scroll-driven journey at every size; phone framing is CSS (globals.css) */}
      <Journey />
    </main>
  );
}
