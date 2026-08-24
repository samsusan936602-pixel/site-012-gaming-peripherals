import { NextRequest, NextResponse } from "next/server";
import { allProducts } from "@/lib/data/products";

export function GET(req: NextRequest) {
  const q = new URL(req.url).searchParams.get("q") || "";
  if (!q) return NextResponse.json([]);
  const query = q.toLowerCase();
  const results = allProducts.filter((p) =>
    p.title.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query) ||
    p.categorySlug.toLowerCase().includes(query) ||
    p.vendor.toLowerCase().includes(query)
  );
  return NextResponse.json(results);
}