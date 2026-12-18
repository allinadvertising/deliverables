import type { Metadata } from "next";

import { KickoffV2Deliverable } from "@/components/kickoff/v2/KickoffV2Deliverable";
import { pedalCommanderKickoffV2 } from "@/lib/kickoff/pedal-commander-v2";

export const metadata: Metadata = {
  title: "Pedal Commander : SEO Strategy Kickoff",
  description:
    "Pedal Commander three-month organic search strategy: fix the site settings, then make the vehicle product pages, comparisons and reviews win the searches of buyers.",
  robots: "noindex, nofollow",
};

export default function PedalCommanderKickoffV2Page() {
  return <KickoffV2Deliverable data={pedalCommanderKickoffV2} />;
}
