"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Globe, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const markets = [
  "United Kingdom",
  "Malta",
  "Romania",
  "Greece",
  "Belgium",
  "Sweden",
  "Denmark",
  "Netherlands",
  "Italy",
  "Spain",
  "Germany",
  "France",
  "Latvia",
  "Estonia",
  "Lithuania",
  "Portugal",
  "Czech Republic",
  "Croatia",
  "Bulgaria",
  "New Jersey (US)",
  "Pennsylvania (US)",
  "Michigan (US)",
  "Ontario (Canada)",
  "Brazil",
  "Colombia",
  "Japan",
  "India",
  "Philippines",
  "Curacao",
  "Isle of Man",
  "Gibraltar",
];

const verticals = [
  { id: "live_casino", label: "Live Casino" },
  { id: "slots", label: "Slots" },
  { id: "sportsbook", label: "Sportsbook" },
  { id: "poker", label: "Poker" },
  { id: "crypto", label: "Crypto" },
  { id: "fantasy_sports", label: "Fantasy Sports" },
];

interface MarketResult {
  riskScore: number;
  feasibility: {
    summary: string;
    licensingRequirements: string;
    complianceCosts: {
      initial: string;
      ongoing: string;
      breakdown: string[];
    };
    timeline: {
      estimated: string;
      phases: { phase: string; duration: string; description: string }[];
    };
    taxImplications: string;
    technicalRequirements: string;
    marketOpportunity: string;
  };
  mindfulChecklist: {
    item: string;
    priority: string;
    category: string;
  }[];
  riskFactors: {
    factor: string;
    severity: string;
    mitigation: string;
  }[];
}

function RiskGauge({ score }: { score: number }) {
  const color =
    score <= 30 ? "text-green-400" : score <= 60 ? "text-yellow-400" : "text-red-400";
  const bgColor =
    score <= 30
      ? "bg-green-400/20"
      : score <= 60
        ? "bg-yellow-400/20"
        : "bg-red-400/20";
  const label = score <= 30 ? "Low Risk" : score <= 60 ? "Moderate Risk" : "High Risk";

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className={cn(
          "flex h-28 w-28 items-center justify-center rounded-full border-4",
          color,
          bgColor
        )}
        style={{ borderColor: "currentColor" }}
      >
        <span className={cn("text-3xl font-bold", color)}>{score}</span>
      </div>
      <Badge variant="secondary" className={cn(bgColor, color)}>
        {label}
      </Badge>
      <Progress value={score} className="w-48" />
    </div>
  );
}

export default function MarketEntryPage() {
  const [targetMarket, setTargetMarket] = useState("");
  const [selectedVerticals, setSelectedVerticals] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MarketResult | null>(null);
  const [rawStream, setRawStream] = useState("");
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  function toggleVertical(id: string) {
    setSelectedVerticals((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  }

  async function handleEvaluate() {
    if (!targetMarket || selectedVerticals.length === 0) return;
    setLoading(true);
    setResult(null);
    setRawStream("");
    setCheckedItems(new Set());

    try {
      const res = await fetch("/api/grc/market-entry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetMarket,
          productVerticals: selectedVerticals.map(
            (id) => verticals.find((v) => v.id === id)?.label || id
          ),
        }),
      });

      if (!res.ok) {
        setRawStream("Error: Failed to evaluate. Please try again.");
        return;
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let fullText = "";

      if (!reader) return;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = line.slice(6);
            if (data === "[DONE]") break;
            try {
              const parsed = JSON.parse(data);
              if (parsed.text) {
                fullText += parsed.text;
                setRawStream(fullText);
              }
            } catch {
              // skip
            }
          }
        }
      }

      // Try to parse the JSON from the stream
      try {
        const jsonMatch = fullText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          setResult(parsed);
        }
      } catch {
        // JSON parsing failed, raw stream will be shown instead
      }
    } catch {
      setRawStream("Error: Network issue. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5" /> Market Entry Evaluation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Target Market / Jurisdiction</Label>
            <Select value={targetMarket} onValueChange={(v) => v && setTargetMarket(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select target market..." />
              </SelectTrigger>
              <SelectContent>
                {markets.map((m) => (
                  <SelectItem key={m} value={m}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Product Verticals</Label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {verticals.map((v) => (
                <label
                  key={v.id}
                  className={cn(
                    "flex items-center gap-2 rounded-md border border-border p-3 cursor-pointer transition-colors",
                    selectedVerticals.includes(v.id) &&
                      "border-primary bg-primary/5"
                  )}
                >
                  <Checkbox
                    checked={selectedVerticals.includes(v.id)}
                    onCheckedChange={() => toggleVertical(v.id)}
                  />
                  <span className="text-sm">{v.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleEvaluate}
              disabled={loading || !targetMarket || selectedVerticals.length === 0}
            >
              {loading ? "Evaluating..." : "Evaluate Feasibility"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {loading && !result && (
        <div className="space-y-3">
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      )}

      {result && (
        <>
          {/* Risk Score */}
          <Card>
            <CardContent className="flex flex-col items-center py-8">
              <h3 className="mb-4 text-lg font-semibold">Risk Score</h3>
              <RiskGauge score={result.riskScore} />
            </CardContent>
          </Card>

          {/* Feasibility Report */}
          <Card>
            <CardHeader>
              <CardTitle>Feasibility Report</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-sm">
              <div>
                <h4 className="font-medium mb-2">Summary</h4>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {result.feasibility.summary}
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Licensing Requirements</h4>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {result.feasibility.licensingRequirements}
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Compliance Costs</h4>
                <div className="grid gap-3 sm:grid-cols-2 mb-3">
                  <div className="rounded-md bg-accent p-3">
                    <p className="text-xs text-muted-foreground">Initial</p>
                    <p className="font-medium">{result.feasibility.complianceCosts.initial}</p>
                  </div>
                  <div className="rounded-md bg-accent p-3">
                    <p className="text-xs text-muted-foreground">Annual Ongoing</p>
                    <p className="font-medium">{result.feasibility.complianceCosts.ongoing}</p>
                  </div>
                </div>
                <ul className="list-disc pl-5 text-muted-foreground space-y-1">
                  {result.feasibility.complianceCosts.breakdown.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Clock className="h-4 w-4" /> Timeline: {result.feasibility.timeline.estimated}
                </h4>
                <div className="space-y-2">
                  {result.feasibility.timeline.phases.map((phase, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-md border border-border p-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20 text-xs font-medium">
                        {i + 1}
                      </div>
                      <div>
                        <p className="font-medium">
                          {phase.phase}{" "}
                          <span className="text-muted-foreground font-normal">
                            ({phase.duration})
                          </span>
                        </p>
                        <p className="text-muted-foreground">{phase.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Tax Implications</h4>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {result.feasibility.taxImplications}
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Technical Requirements</h4>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {result.feasibility.technicalRequirements}
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Market Opportunity</h4>
                <p className="text-muted-foreground whitespace-pre-wrap">
                  {result.feasibility.marketOpportunity}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Mindful Checklist */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4" /> Things to be Mindful Of
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {result.mindfulChecklist.map((item, i) => (
                  <label
                    key={i}
                    className="flex items-start gap-3 rounded-md border border-border p-3 cursor-pointer"
                  >
                    <Checkbox
                      checked={checkedItems.has(i)}
                      onCheckedChange={() =>
                        setCheckedItems((prev) => {
                          const next = new Set(prev);
                          if (next.has(i)) next.delete(i);
                          else next.add(i);
                          return next;
                        })
                      }
                      className="mt-0.5"
                    />
                    <div className="flex-1">
                      <p className={cn("text-sm", checkedItems.has(i) && "line-through text-muted-foreground")}>
                        {item.item}
                      </p>
                      <div className="mt-1 flex gap-2">
                        <Badge
                          variant="secondary"
                          className={cn(
                            "text-xs",
                            item.priority === "high"
                              ? "bg-red-500/20 text-red-400"
                              : item.priority === "medium"
                                ? "bg-yellow-500/20 text-yellow-400"
                                : "bg-green-500/20 text-green-400"
                          )}
                        >
                          {item.priority}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Risk Factors */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" /> Risk Factors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {result.riskFactors.map((risk, i) => (
                  <div key={i} className="rounded-md border border-border p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium">{risk.factor}</p>
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-xs flex-shrink-0",
                          risk.severity === "high"
                            ? "bg-red-500/20 text-red-400"
                            : risk.severity === "medium"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-green-500/20 text-green-400"
                        )}
                      >
                        {risk.severity}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Mitigation: {risk.mitigation}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Fallback raw stream if JSON parsing failed */}
      {!result && rawStream && !loading && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground whitespace-pre-wrap">
              {rawStream}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
