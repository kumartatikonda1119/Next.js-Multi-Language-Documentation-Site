import { NextResponse } from "next/server";
import { getAllDocsForSearch } from "@/lib/docs";

export const revalidate = 60;

export async function GET() {
  const items = await getAllDocsForSearch();
  return NextResponse.json({ items });
}
