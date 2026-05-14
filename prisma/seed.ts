import { PrismaClient, Role, OrderStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const regions = [
  "Oromia",
  "Amhara",
  "SNNPR",
  "Tigray",
  "Sidama",
  "Addis Ababa",
  "Dire Dawa",
];

const produceTemplates = [
  { nameEn: "Tomato", nameAm: "ቲማቲም", category: "vegetables" },
  { nameEn: "Onion", nameAm: "ሽንኩርት", category: "vegetables" },
  { nameEn: "Green pepper", nameAm: "ቃሪያ", category: "vegetables" },
  { nameEn: "Potato", nameAm: "አበባ ጎመን", category: "vegetables" },
  { nameEn: "Garlic", nameAm: "ነጭ ሽንኩርት", category: "herbs" },
  { nameEn: "Carrot", nameAm: "ካሮት", category: "vegetables" },
  { nameEn: "Cabbage", nameAm: "ጎመን", category: "vegetables" },
  { nameEn: "Avocado", nameAm: "አቮካዶ", category: "fruits" },
  { nameEn: "Banana", nameAm: "ሙዝ", category: "fruits" },
  { nameEn: "Teff grain", nameAm: "ጤፍ", category: "grains" },
];

async function main() {
  const passwordHash = await bcrypt.hash("gotera-demo-2026", 10);

  const farmers = [];
  for (let i = 0; i < 10; i++) {
    const user = await prisma.user.create({
      data: {
        role: Role.FARMER,
        nameEn: `Farmer ${i + 1}`,
        nameAm: `ገበሬ ${i + 1}`,
        phone: `+25190000${String(1000 + i).slice(-4)}`,
        email: `farmer${i + 1}@demo.gotera.et`,
        passwordHash,
        verified: i < 7,
      },
    });
    const farmer = await prisma.farmer.create({
      data: {
        userId: user.id,
        region: regions[i % regions.length],
        woreda: `Woreda ${(i % 5) + 1}`,
        farmSizeSqm: 5000 + i * 400,
        farmTypes: ["vegetables", "fruits"].slice(0, (i % 2) + 1),
        lat: 9.005401 + i * 0.02,
        lng: 38.763611 + i * 0.03,
        trustScore: 3.5 + (i % 5) * 0.3,
      },
    });
    farmers.push(farmer);
  }

  for (let p = 0; p < 50; p++) {
    const farmer = farmers[p % farmers.length];
    const tpl = produceTemplates[p % produceTemplates.length];
    const grade = ["A", "B", "C"][p % 3];
    await prisma.produce.create({
      data: {
        farmerId: farmer.id,
        nameEn: `${tpl.nameEn} (${p + 1})`,
        nameAm: tpl.nameAm,
        category: tpl.category,
        quantityKg: 80 + (p % 12) * 25,
        pricePerKg: 15 + (p % 20) + (grade === "A" ? 8 : grade === "B" ? 4 : 0),
        minOrderKg: 10 + (p % 3) * 5,
        grade,
        harvestDate: new Date(Date.now() - (p % 7) * 86400000),
        freshnessWindow: 3 + (p % 5),
        imageUrls: [
          `https://images.unsplash.com/photo-1546094096-0df4bcaaa508?auto=format&fit=crop&w=800&q=60`,
        ],
        isAvailable: true,
        deliveryOffered: p % 4 !== 0,
        deliveryRadiusKm: p % 4 !== 0 ? 25 + (p % 3) * 10 : null,
      },
    });
  }

  const buyers = [];
  for (let b = 0; b < 5; b++) {
    const user = await prisma.user.create({
      data: {
        role: Role.BUYER,
        nameEn: `Buyer Contact ${b + 1}`,
        nameAm: `ገዢ ${b + 1}`,
        phone: `+25191111${String(1000 + b).slice(-4)}`,
        email: `buyer${b + 1}@demo.gotera.et`,
        passwordHash,
        verified: true,
      },
    });
    const buyer = await prisma.buyer.create({
      data: {
        userId: user.id,
        businessName: `Habesha Kitchens ${b + 1}`,
        businessLicense: `BR-${10000 + b}`,
        contactPerson: user.nameEn,
        city: "Addis Ababa",
        businessType: ["hotel", "restaurant", "catering", "wholesale", "hotel"][b % 5],
        deliveryAddress: `Bole, Addis Ababa — Building ${b + 1}`,
        deliveryLat: 8.9806,
        deliveryLng: 38.7578,
        procurementFreq: ["daily", "weekly", "monthly"][b % 3],
      },
    });
    buyers.push(buyer);
  }

  await prisma.user.create({
    data: {
      role: Role.ADMIN,
      nameEn: "Gotera Admin",
      nameAm: "አስተዳዳሪ",
      phone: "+251900009999",
      email: "admin@demo.gotera.et",
      passwordHash,
      verified: true,
    },
  });

  const sampleOrder = await prisma.order.create({
    data: {
      buyerId: buyers[0].id,
      status: OrderStatus.DELIVERED,
      totalAmountETB: 12500,
      deliveryAddress: buyers[0].deliveryAddress ?? "Addis Ababa",
      deliveryLat: buyers[0].deliveryLat,
      deliveryLng: buyers[0].deliveryLng,
      notes: "Seed order for analytics",
    },
  });

  const firstProduce = await prisma.produce.findFirst({
    where: { farmerId: farmers[0].id },
  });
  if (firstProduce) {
    await prisma.orderItem.create({
      data: {
        orderId: sampleOrder.id,
        produceId: firstProduce.id,
        farmerId: farmers[0].id,
        quantityKg: 100,
        pricePerKg: firstProduce.pricePerKg,
        status: "DELIVERED",
      },
    });
  }

  console.log("Seed complete: 10 farmers, 50 produce, 5 buyers, 1 admin, 1 sample order.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
