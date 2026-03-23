import { NextRequest, NextResponse } from "next/server";
import { streamGrcAnalysis } from "@/lib/ai";
import { db } from "@/lib/db";
import { grcAnalyses } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { query, projectId } = await request.json();

    if (!query) {
      return NextResponse.json(
        { error: "Query is required" },
        { status: 400 }
      );
    }

    await db.insert(grcAnalyses).values({
      query,
      analysisType: "scenario",
      projectId: projectId || null,
      createdBy: userId,
    });

    const stream = await streamGrcAnalysis(query);

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("GRC analyze error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const analyses = await db
      .select({
        id: grcAnalyses.id,
        query: grcAnalyses.query,
        createdAt: grcAnalyses.createdAt,
      })
      .from(grcAnalyses)
      .where(eq(grcAnalyses.createdBy, userId))
      .orderBy(desc(grcAnalyses.createdAt))
      .limit(20);

    return NextResponse.json(analyses);
  } catch (error) {
    console.error("Get GRC analyses error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
