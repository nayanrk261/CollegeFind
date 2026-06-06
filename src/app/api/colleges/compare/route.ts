import { NextRequest, NextResponse } from "next/server";
import { getCollegesForComparison } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const idsStr = searchParams.get("ids");
    if (!idsStr) {
      return NextResponse.json({ error: "No college IDs provided" }, { status: 400 });
    }

    const ids = idsStr
      .split(",")
      .map((id) => parseInt(id.trim(), 10))
      .filter((id) => !isNaN(id));

    if (ids.length === 0) {
      return NextResponse.json({ error: "Invalid college IDs" }, { status: 400 });
    }

    const colleges = await getCollegesForComparison(ids);
    return NextResponse.json(colleges);
  } catch (error: unknown) {
    console.error("Error in GET /api/colleges/compare:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to fetch colleges for comparison", details: message },
      { status: 500 }
    );
  }
}
