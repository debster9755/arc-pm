import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { statusUpdates, users } from "@/lib/db/schema";
import { eq, and, gte, desc } from "drizzle-orm";
import { generateConsolidation } from "@/lib/ai";

export async function POST(request: NextRequest) {
  try {
    const userRole = request.headers.get("x-user-role");
    if (!["admin", "pm", "ba"].includes(userRole || "")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { projectId, timeframe } = await request.json();

    if (!projectId) {
      return NextResponse.json(
        { error: "Project ID is required" },
        { status: 400 }
      );
    }

    // Calculate date threshold
    const now = new Date();
    let since: Date;
    switch (timeframe) {
      case "24h":
        since = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        break;
      case "1month":
        since = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        break;
      case "2weeks":
      default:
        since = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);
        break;
    }

    const updates = await db
      .select({
        id: statusUpdates.id,
        userId: statusUpdates.userId,
        userName: users.name,
        userRole: users.role,
        language: statusUpdates.language,
        statusUpdate: statusUpdates.statusUpdate,
        thingsCompleted: statusUpdates.thingsCompleted,
        thingsNext: statusUpdates.thingsNext,
        topChallenges: statusUpdates.topChallenges,
        topDependencies: statusUpdates.topDependencies,
        createdAt: statusUpdates.createdAt,
      })
      .from(statusUpdates)
      .innerJoin(users, eq(statusUpdates.userId, users.id))
      .where(
        and(
          eq(statusUpdates.projectId, projectId),
          gte(statusUpdates.createdAt, since)
        )
      )
      .orderBy(desc(statusUpdates.createdAt));

    if (updates.length === 0) {
      return NextResponse.json(
        { error: "No updates found for the selected timeframe" },
        { status: 404 }
      );
    }

    const consolidationResult = await generateConsolidation(updates);

    // Parse the JSON result
    let parsed;
    try {
      const jsonMatch = consolidationResult.match(/\{[\s\S]*\}/);
      parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
    } catch {
      parsed = null;
    }

    return NextResponse.json({
      consolidation: parsed,
      rawUpdates: updates,
      updateCount: updates.length,
    });
  } catch (error) {
    console.error("Consolidation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
