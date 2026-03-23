import { NextRequest, NextResponse } from "next/server";
import { streamMarketAnalysis } from "@/lib/ai";
import { db } from "@/lib/db";
import { marketAnalyses } from "@/lib/db/schema";

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { targetMarket, productVerticals } = await request.json();

    if (!targetMarket || !productVerticals?.length) {
      return NextResponse.json(
        { error: "Target market and product verticals are required" },
        { status: 400 }
      );
    }

    await db.insert(marketAnalyses).values({
      targetMarket,
      productVerticals,
      createdBy: userId,
    });

    const stream = await streamMarketAnalysis(targetMarket, productVerticals);

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Market entry error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
