import { NextResponse } from "next/server";
import { allProducts } from "@/lib/data/products";
import { categories } from "@/config/site";

export function GET() {
  const result = categories.map((c) => ({
    ...c,
    productCount: allProducts.filter((p) => p.categorySlug === c.slug).length,
  }));
  return NextResponse.json(result);
}