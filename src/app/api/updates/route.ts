import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { statusUpdates, users } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const projectId = request.nextUrl.searchParams.get("projectId");

    let query = db
      .select({
        id: statusUpdates.id,
        projectId: statusUpdates.projectId,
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
      .orderBy(desc(statusUpdates.createdAt));

    const results = projectId
      ? await query.where(eq(statusUpdates.projectId, projectId))
      : await query;

    return NextResponse.json(results);
  } catch (error) {
    console.error("Get updates error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      projectId,
      language,
      statusUpdate,
      thingsCompleted,
      thingsNext,
      topChallenges,
      topDependencies,
    } = body;

    if (!projectId) {
      return NextResponse.json(
        { error: "Project ID is required" },
        { status: 400 }
      );
    }

    const [update] = await db
      .insert(statusUpdates)
      .values({
        projectId,
        userId,
        language: language || "en",
        statusUpdate,
        thingsCompleted,
        thingsNext,
        topChallenges,
        topDependencies,
      })
      .returning();

    return NextResponse.json(update, { status: 201 });
  } catch (error) {
    console.error("Create update error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
