import type { Metadata } from "next";

import { title } from "@components";

export const metadata: Metadata = {
  title: "Pricing",
};

export default function PricingPage() {
  return (
    <div>
      <h1 className={title()}>Pricing</h1>
    </div>
  );
}
