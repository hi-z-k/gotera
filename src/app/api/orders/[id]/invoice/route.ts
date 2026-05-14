import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/session-user";
import { prisma } from "@/lib/prisma";

type Params = { params: { id: string } };

export async function POST(_req: Request, { params }: Params) {
  const user = await getSessionUser();
  if (!user || user.role !== "ADMIN") return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const order = await prisma.order.findUnique({ where: { id: params.id } });
  if (!order) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const existing = await prisma.invoice.findUnique({ where: { orderId: order.id } });
  if (existing) return NextResponse.json({ data: existing });

  const invoice = await prisma.invoice.create({
    data: {
      orderId: order.id,
      amountETB: order.totalAmountETB,
      pdfUrl: null,
    },
  });

  return NextResponse.json({ data: invoice, note: "PDF generation can be wired to a document service." });
}
