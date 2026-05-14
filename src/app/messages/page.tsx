import Link from "next/link";
import { GoteraCard } from "@/components/ui/GoteraCard";

export default function MessagesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <GoteraCard>
        <p className="eyebrow">Messaging · Phase 5</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--gotera-bark)]">Gotera Chat</h1>
        <p className="mt-3 text-sm text-[var(--gotera-earth)]">
          Order-scoped threads with voice notes and Amharic keyboard support will appear here.
        </p>
        <Link href="/" className="btn-primary mt-6 inline-flex">
          Return home
        </Link>
      </GoteraCard>
    </div>
  );
}
