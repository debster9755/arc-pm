"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import { toast } from "sonner";

interface Project {
  id: string;
  name: string;
  outcomes: string | null;
  clientType: string;
  clientName: string | null;
  budget: string | null;
  currency: string;
  timelineStart: string | null;
  timelineEnd: string | null;
  phases: { name: string; start: string; end: string }[] | null;
  challenges: string | null;
  dependencies: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const statusColors: Record<string, string> = {
  not_started: "bg-zinc-500/20 text-zinc-400",
  in_progress: "bg-blue-500/20 text-blue-400",
  blocked: "bg-red-500/20 text-red-400",
  completed: "bg-green-500/20 text-green-400",
};

const statusLabels: Record<string, string> = {
  not_started: "Not Started",
  in_progress: "In Progress",
  blocked: "Blocked",
  completed: "Completed",
};

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const isManager = useAuthStore((s) => s.isManager);
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/projects/${params.id}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          toast.error(data.error);
          return;
        }
        setProject(data);
      })
      .finally(() => setLoading(false));
  }, [params.id]);

  async function handleDelete() {
    if (!confirm("Delete this project?")) return;
    const res = await fetch(`/api/projects/${params.id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Project deleted");
      router.push("/projects");
    } else {
      toast.error("Failed to delete");
    }
  }

  async function handleStatusChange(newStatus: string) {
    const res = await fetch(`/api/projects/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      const updated = await res.json();
      setProject(updated);
      toast.success("Status updated");
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (!project) {
    return <div className="text-muted-foreground">Project not found.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.push("/projects")}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h2 className="text-2xl font-bold">{project.name}</h2>
          <Badge variant="secondary" className={statusColors[project.status]}>
            {statusLabels[project.status]}
          </Badge>
        </div>
        {isManager() && (
          <div className="flex gap-2">
            <Button variant="destructive" size="sm" onClick={handleDelete}>
              <Trash2 className="mr-1 h-4 w-4" /> Delete
            </Button>
          </div>
        )}
      </div>

      {isManager() && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Update Status</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2">
            {["not_started", "in_progress", "blocked", "completed"].map(
              (s) => (
                <Button
                  key={s}
                  variant={project.status === s ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleStatusChange(s)}
                >
                  {statusLabels[s]}
                </Button>
              )
            )}
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div>
              <span className="text-muted-foreground">Client: </span>
              {project.clientName || project.clientType}
            </div>
            {project.budget && (
              <div>
                <span className="text-muted-foreground">Budget: </span>
                {Number(project.budget).toLocaleString()} {project.currency}
              </div>
            )}
            {project.timelineStart && (
              <div>
                <span className="text-muted-foreground">Timeline: </span>
                {project.timelineStart} → {project.timelineEnd}
              </div>
            )}
          </CardContent>
        </Card>

        {project.outcomes && (
          <Card>
            <CardHeader>
              <CardTitle>Expected Outcomes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {project.outcomes}
              </p>
            </CardContent>
          </Card>
        )}

        {project.phases && project.phases.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Phases</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {project.phases.map((phase, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-md border border-border p-3 text-sm"
                >
                  <span className="font-medium">{phase.name}</span>
                  <span className="text-muted-foreground">
                    {phase.start} → {phase.end}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {(project.challenges || project.dependencies) && (
          <Card>
            <CardHeader>
              <CardTitle>Risks & Dependencies</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              {project.challenges && (
                <div>
                  <p className="font-medium mb-1">Challenges</p>
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {project.challenges}
                  </p>
                </div>
              )}
              {project.dependencies && (
                <div>
                  <p className="font-medium mb-1">Dependencies</p>
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {project.dependencies}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
