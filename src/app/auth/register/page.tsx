import Link from "next/link";
import { GoteraCard } from "@/components/ui/GoteraCard";

type Props = { searchParams?: { role?: string } };

export default function RegisterPage({ searchParams }: Props) {
  const role = searchParams?.role === "farmer" ? "farmer" : searchParams?.role === "buyer" ? "buyer" : null;

  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 bg-[var(--background)] px-4 py-16">
      <GoteraCard>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--gotera-earth)]">Onboarding · Phase 1</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[var(--gotera-bark)]">Create your Gotera account</h1>
        <p className="mt-3 text-sm text-[var(--gotera-earth)]">
          {role === "farmer"
            ? "Farmer flow will capture kebele, farm size, crops, and ID uploads."
            : role === "buyer"
              ? "Buyer flow will capture business license, delivery pin, and procurement cadence."
              : "Choose farmer or buyer from the landing hero buttons to tailor the upcoming wizard."}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/auth/register?role=farmer" className="btn-secondary flex-1 justify-center">
            Farmer
          </Link>
          <Link href="/auth/register?role=buyer" className="btn-secondary flex-1 justify-center">
            Buyer
          </Link>
        </div>
        <Link href="/" className="btn-primary mt-4 inline-flex w-full justify-center">
          Back home
        </Link>
      </GoteraCard>
    </div>
  );
}
