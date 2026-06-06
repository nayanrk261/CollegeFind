import { NextRequest, NextResponse } from "next/server";
import { getColleges } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search") || undefined;
    const state = searchParams.get("state") || undefined;
    
    const minFeesStr = searchParams.get("minFees");
    const maxFeesStr = searchParams.get("maxFees");
    const minRatingStr = searchParams.get("minRating");
    const pageStr = searchParams.get("page");
    const limitStr = searchParams.get("limit");

    const minFees = minFeesStr ? parseInt(minFeesStr, 10) : undefined;
    const maxFees = maxFeesStr ? parseInt(maxFeesStr, 10) : undefined;
    const minRating = minRatingStr ? parseFloat(minRatingStr) : undefined;
    const page = pageStr ? parseInt(pageStr, 10) : undefined;
    const limit = limitStr ? parseInt(limitStr, 10) : undefined;

    const data = await getColleges({
      search,
      state,
      minFees: minFees !== undefined && !isNaN(minFees) ? minFees : undefined,
      maxFees: maxFees !== undefined && !isNaN(maxFees) ? maxFees : undefined,
      minRating: minRating !== undefined && !isNaN(minRating) ? minRating : undefined,
      page: page !== undefined && !isNaN(page) ? page : undefined,
      limit: limit !== undefined && !isNaN(limit) ? limit : undefined,
    });

    return NextResponse.json(data);
  } catch (error: unknown) {
    console.error("Error in GET /api/colleges:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json(
      { error: "Failed to fetch colleges", details: message },
      { status: 500 }
    );
  }
}
