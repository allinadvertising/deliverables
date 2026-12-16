import type { Metadata } from "next";

import { KickoffV2Deliverable } from "@/components/kickoff/v2/KickoffV2Deliverable";
import { productionComponentsKickoffV2 } from "@/lib/kickoff/production-components-v2";

export const metadata: Metadata = {
  title: "Production Components : SEO Strategy Kickoff",
  description:
    "Production Components three-month organic search strategy: clean up the site, then build solution pages for meter mix and dispensing equipment.",
  robots: "noindex, nofollow",
};

export default function ProductionComponentsKickoffV2Page() {
  return <KickoffV2Deliverable data={productionComponentsKickoffV2} />;
}
