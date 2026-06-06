import { NextRequest, NextResponse } from "next/server";
import { getCollegeById } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const id = parseInt(params.id, 10);
    if (isNaN(id)) {
      return NextResponse.json({ error: "Invalid college ID" }, { status: 400 });
    }

    const college = await getCollegeById(id);
    if (!college) {
      return NextResponse.json({ error: "College not found" }, { status: 404 });
    }

    return NextResponse.json(college);
  } catch (error: unknown) {
    console.error(`Error in GET /api/colleges/${params.id}:`, error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to fetch college", details: message },
      { status: 500 }
    );
  }
}
