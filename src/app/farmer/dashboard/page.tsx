import Link from "next/link";
import { GoteraCard } from "@/components/ui/GoteraCard";

export default function FarmerDashboardPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <GoteraCard>
        <p className="eyebrow">Farmer · Phase 2</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--gotera-bark)]">Your Gotera</h1>
        <p className="mt-3 text-sm text-[var(--gotera-earth)]">
          Inventory CRUD, low-stock alerts, and live Pusher updates will anchor this dashboard.
        </p>
        <Link href="/" className="btn-primary mt-6 inline-flex">
          Return home
        </Link>
      </GoteraCard>
    </div>
  );
}
