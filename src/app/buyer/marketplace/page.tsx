import Link from "next/link";
import { GoteraCard } from "@/components/ui/GoteraCard";

export default function BuyerMarketplacePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <GoteraCard>
        <p className="eyebrow">Buyer · Phase 3</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--gotera-bark)]">Marketplace</h1>
        <p className="mt-3 text-sm text-[var(--gotera-earth)]">
          Filters, map view, and split orders arrive in the marketplace build-out. Featured listings already surface on the home page when the database is seeded.
        </p>
        <Link href="/" className="btn-primary mt-6 inline-flex">
          Return home
        </Link>
      </GoteraCard>
    </div>
  );
}
