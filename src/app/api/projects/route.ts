import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const allProjects = await db
      .select()
      .from(projects)
      .orderBy(desc(projects.updatedAt));

    return NextResponse.json(allProjects);
  } catch (error) {
    console.error("Get projects error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get("x-user-id");
    const userRole = request.headers.get("x-user-role");

    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!["admin", "pm", "ba"].includes(userRole || "")) {
      return NextResponse.json(
        { error: "Only PM, BA, or Admin can create projects" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      name,
      outcomes,
      clientType,
      clientName,
      budget,
      currency,
      timelineStart,
      timelineEnd,
      phases,
      challenges,
      dependencies,
      status,
    } = body;

    if (!name) {
      return NextResponse.json(
        { error: "Project name is required" },
        { status: 400 }
      );
    }

    const [project] = await db
      .insert(projects)
      .values({
        name,
        outcomes,
        clientType: clientType || "internal",
        clientName,
        budget,
        currency: currency || "EUR",
        timelineStart,
        timelineEnd,
        phases,
        challenges,
        dependencies,
        status: status || "not_started",
        createdBy: userId,
      })
      .returning();

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error("Create project error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
