"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  BarChart3,
  AlertTriangle,
  ArrowRight,
  User,
  Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Project {
  id: string;
  name: string;
}

interface ConsolidationResult {
  consolidatedSummary: string;
  healthScore: {
    score: number;
    status: "green" | "yellow" | "red";
    factors: string[];
  };
  grcFlags: {
    flag: string;
    severity: string;
    source: string;
    suggestedQuery: string;
  }[];
  translatedUpdates: {
    userId: string;
    userName: string;
    original: string;
    translated: string;
  }[];
}

interface RawUpdate {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  language: string;
  statusUpdate: string | null;
  thingsCompleted: string | null;
  thingsNext: string | null;
  topChallenges: string | null;
  topDependencies: string | null;
  createdAt: string;
}

function HealthGauge({
  score,
  status,
}: {
  score: number;
  status: string;
}) {
  const color =
    status === "green"
      ? "text-green-400"
      : status === "yellow"
        ? "text-yellow-400"
        : "text-red-400";
  const bgColor =
    status === "green"
      ? "bg-green-400/20"
      : status === "yellow"
        ? "bg-yellow-400/20"
        : "bg-red-400/20";

  return (
    <div className="flex items-center gap-4">
      <div
        className={cn(
          "flex h-20 w-20 items-center justify-center rounded-full border-4",
          color,
          bgColor
        )}
        style={{ borderColor: "currentColor" }}
      >
        <span className={cn("text-2xl font-bold", color)}>{score}%</span>
      </div>
      <div>
        <Badge variant="secondary" className={cn(bgColor, color, "text-sm")}>
          {status === "green"
            ? "Healthy"
            : status === "yellow"
              ? "Needs Attention"
              : "Critical"}
        </Badge>
      </div>
    </div>
  );
}

export default function ConsolidationPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState("");
  const [timeframe, setTimeframe] = useState("2weeks");
  const [loading, setLoading] = useState(false);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [result, setResult] = useState<ConsolidationResult | null>(null);
  const [rawUpdates, setRawUpdates] = useState<RawUpdate[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => setProjects(Array.isArray(data) ? data : []))
      .finally(() => setProjectsLoading(false));
  }, []);

  async function handleGenerate() {
    if (!projectId) return;
    setLoading(true);
    setResult(null);
    setRawUpdates([]);

    try {
      const res = await fetch("/api/consolidation/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, timeframe }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to generate report");
        return;
      }

      setResult(data.consolidation);
      setRawUpdates(data.rawUpdates || []);
    } catch {
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  }

  function sendToAnalyzer(query: string) {
    const encoded = encodeURIComponent(query);
    router.push(`/grc-analyzer?query=${encoded}`);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" /> Consolidation Report Generator
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Project</Label>
              {projectsLoading ? (
                <Skeleton className="h-10 w-full" />
              ) : (
                <Select value={projectId} onValueChange={(v) => v && setProjectId(v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project..." />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
            <div className="space-y-2">
              <Label>Timeframe</Label>
              <Select value={timeframe} onValueChange={(v) => v && setTimeframe(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">Last 24 hours</SelectItem>
                  <SelectItem value="2weeks">Last 2 weeks</SelectItem>
                  <SelectItem value="1month">Last month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={handleGenerate} disabled={loading || !projectId}>
              {loading ? "Generating..." : "Generate Report"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {loading && (
        <div className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      )}

      {result && (
        <>
          {/* Health Score */}
          <Card>
            <CardHeader>
              <CardTitle>Project Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <HealthGauge
                score={result.healthScore.score}
                status={result.healthScore.status}
              />
              <div>
                <p className="text-sm font-medium mb-2">Contributing Factors:</p>
                <ul className="space-y-1">
                  {result.healthScore.factors.map((factor, i) => (
                    <li
                      key={i}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-muted-foreground flex-shrink-0" />
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Consolidated Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Consolidated Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                {result.consolidatedSummary}
              </p>
            </CardContent>
          </Card>

          {/* GRC Risk Flags */}
          {result.grcFlags.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4" /> GRC Risk Flags
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {result.grcFlags.map((flag, i) => (
                  <div
                    key={i}
                    className="rounded-md border border-border p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium">{flag.flag}</p>
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-xs flex-shrink-0",
                          flag.severity === "high"
                            ? "bg-red-500/20 text-red-400"
                            : flag.severity === "medium"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-green-500/20 text-green-400"
                        )}
                      >
                        {flag.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Source: {flag.source}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => sendToAnalyzer(flag.suggestedQuery)}
                      className="text-xs"
                    >
                      <ArrowRight className="mr-1 h-3 w-3" /> Send to Scenario
                      Analyzer
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Individual Updates */}
          <Card>
            <CardHeader>
              <CardTitle>
                Individual Updates ({rawUpdates.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {rawUpdates.map((update) => (
                <div
                  key={update.id}
                  className="rounded-md border border-border p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-sm">
                        {update.userName}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {update.userRole}
                      </Badge>
                      {update.language !== "en" && (
                        <Badge variant="secondary" className="text-xs">
                          {update.language.toUpperCase()}
                        </Badge>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {new Date(update.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <Separator />
                  <div className="grid gap-2 text-sm">
                    {update.statusUpdate && (
                      <div>
                        <span className="text-muted-foreground">Status: </span>
                        {update.statusUpdate}
                      </div>
                    )}
                    {update.thingsCompleted && (
                      <div>
                        <span className="text-muted-foreground">Completed: </span>
                        {update.thingsCompleted}
                      </div>
                    )}
                    {update.thingsNext && (
                      <div>
                        <span className="text-muted-foreground">Next: </span>
                        {update.thingsNext}
                      </div>
                    )}
                    {update.topChallenges && (
                      <div>
                        <span className="text-muted-foreground">Challenges: </span>
                        {update.topChallenges}
                      </div>
                    )}
                    {update.topDependencies && (
                      <div>
                        <span className="text-muted-foreground">Dependencies: </span>
                        {update.topDependencies}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
