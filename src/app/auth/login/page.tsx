import Link from "next/link";
import { GoteraCard } from "@/components/ui/GoteraCard";

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-lg flex-col justify-center gap-6 bg-[var(--background)] px-4 py-16">
      <GoteraCard>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--gotera-earth)]">Auth · Phase 1</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--gotera-bark)]">Log in to Gotera</h1>
        <p className="mt-3 text-sm text-[var(--gotera-earth)]">
          NextAuth.js with farmer, buyer, and admin roles will live here. For now, wire your database and continue from the landing CTAs.
        </p>
        <Link href="/" className="btn-primary mt-6 inline-flex w-full justify-center">
          Back home
        </Link>
      </GoteraCard>
    </div>
  );
}
