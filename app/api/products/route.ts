import { NextRequest, NextResponse } from "next/server";
import { allProducts, getProductById } from "@/lib/data/products";

export function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const sort = searchParams.get("sort") || "featured";
  const category = searchParams.get("category");
  const limit = parseInt(searchParams.get("limit") || "0");

  if (id) {
    const p = getProductById(id);
    if (!p) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(p);
  }

  let list = category ? allProducts.filter((p) => p.categorySlug === category) : [...allProducts];
  if (sort === "price-low") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
  if (limit > 0) list = list.slice(0, limit);
  return NextResponse.json(list);
}