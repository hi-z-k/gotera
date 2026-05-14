import { HarvestPlanForm } from "@/components/farmer/HarvestPlanForm";
import { requireRoles } from "@/lib/require-auth";
import { prisma } from "@/lib/prisma";
import { GoteraCard } from "@/components/ui/GoteraCard";

export default async function FarmerCalendarPage() {
  const session = await requireRoles("FARMER");
  const farmerId = session.user.farmerId!;

  const plans = await prisma.harvestPlan.findMany({
    where: { farmerId },
    orderBy: { harvestDate: "asc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">Harvest calendar</p>
        <h1 className="section-heading">Signal upcoming abundance</h1>
        <p className="mt-2 text-sm text-[var(--gotera-earth)]">Buyers can pre-order against these windows once matching is enabled.</p>
      </div>
      <HarvestPlanForm />
      <div className="grid gap-3">
        {plans.map((p) => (
          <GoteraCard key={p.id} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-semibold text-[var(--gotera-bark)]">{p.nameEn}</p>
              <p className="text-xs text-[var(--gotera-earth)]">
                {p.quantityKg.toFixed(0)} kg · {p.harvestDate.toDateString()}
              </p>
            </div>
            <form action={`/api/farmer/harvest-plans/${p.id}`} method="dialog">
              <button
                className="btn-danger"
                type="button"
                onClick={async () => {
                  await fetch(`/api/farmer/harvest-plans/${p.id}`, { method: "DELETE" });
                  window.location.reload();
                }}
              >
                Remove
              </button>
            </form>
          </GoteraCard>
        ))}
        {plans.length === 0 ? <GoteraCard>No upcoming harvests logged.</GoteraCard> : null}
      </div>
    </div>
  );
}
