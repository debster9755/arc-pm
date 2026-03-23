"use client";

import { Suspense, useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Shield, Send, Clock, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HistoryItem {
  id: string;
  query: string;
  createdAt: string;
}

const sectionTitles = [
  "1. GRC Impact Assessment",
  "2. Overall Project Impact",
  "3. Stakeholder Impact",
  "4. Requirements & Analysis",
  "5. Recommendations",
  '6. Challenges, Dependencies & "What If" Scenarios',
];

export default function GrcAnalyzerPage() {
  return (
    <Suspense>
      <GrcAnalyzerContent />
    </Suspense>
  );
}

function GrcAnalyzerContent() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [expandedSections, setExpandedSections] = useState<Set<number>>(
    new Set([0, 1, 2, 3, 4, 5])
  );
  const resultRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();

  useEffect(() => {
    const prefill = searchParams.get("query");
    if (prefill) setQuery(decodeURIComponent(prefill));
  }, [searchParams]);

  useEffect(() => {
    fetch("/api/grc/analyze")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setHistory(data);
      })
      .catch(() => {});
  }, []);

  function toggleSection(index: number) {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  async function handleAnalyze() {
    if (!query.trim()) return;
    setLoading(true);
    setResult("");
    setExpandedSections(new Set([0, 1, 2, 3, 4, 5]));

    try {
      const res = await fetch("/api/grc/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (!res.ok) {
        setResult("Error: Failed to analyze. Please try again.");
        return;
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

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
                setResult((prev) => prev + parsed.text);
              }
            } catch {
              // skip malformed JSON
            }
          }
        }
      }

      // Refresh history
      fetch("/api/grc/analyze")
        .then((r) => r.json())
        .then((data) => {
          if (Array.isArray(data)) setHistory(data);
        })
        .catch(() => {});
    } catch {
      setResult("Error: Network issue. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function parseSections(text: string) {
    const sections: { title: string; content: string }[] = [];
    const lines = text.split("\n");
    let currentSection = -1;

    for (const line of lines) {
      const matchedIndex = sectionTitles.findIndex((t) =>
        line.includes(t)
      );
      if (line.startsWith("## ") && matchedIndex !== -1) {
        currentSection = matchedIndex;
        sections[currentSection] = { title: sectionTitles[matchedIndex], content: "" };
      } else if (currentSection >= 0) {
        sections[currentSection].content += line + "\n";
      }
    }

    return sections.filter(Boolean);
  }

  const sections = result ? parseSections(result) : [];

  return (
    <div className="flex gap-6 h-[calc(100vh-8rem)]">
      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Card className="mb-4">
          <CardContent className="pt-6">
            <div className="space-y-3">
              <Textarea
                placeholder="Describe your GRC scenario, challenge, or question...&#10;&#10;Example: We need to integrate cryptocurrency payments for our live casino product in the UK market. What are the GRC implications?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                rows={4}
                className="resize-none"
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleAnalyze}
                  disabled={loading || !query.trim()}
                >
                  {loading ? (
                    "Analyzing..."
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" /> Analyze
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="flex-1 overflow-y-auto space-y-3" ref={resultRef}>
          {loading && !result && (
            <div className="space-y-3">
              {[...Array(3)].map((_, i) => (
                <Card key={i}>
                  <CardContent className="pt-6">
                    <Skeleton className="h-4 w-48 mb-3" />
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {sections.length > 0
            ? sections.map((section, i) => (
                <Card key={i}>
                  <CardHeader
                    className="cursor-pointer py-4"
                    onClick={() => toggleSection(i)}
                  >
                    <CardTitle className="flex items-center gap-2 text-sm">
                      {expandedSections.has(i) ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  {expandedSections.has(i) && (
                    <CardContent className="pt-0">
                      <div className="prose prose-sm prose-invert max-w-none text-sm text-muted-foreground whitespace-pre-wrap">
                        {section.content.trim()}
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))
            : result && (
                <Card>
                  <CardContent className="pt-6">
                    <div className="prose prose-sm prose-invert max-w-none text-sm text-muted-foreground whitespace-pre-wrap">
                      {result}
                    </div>
                  </CardContent>
                </Card>
              )}
        </div>
      </div>

      {/* History Sidebar */}
      <div className="w-64 flex-shrink-0 hidden lg:block">
        <Card className="h-full">
          <CardHeader className="py-4">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4" /> History
            </CardTitle>
          </CardHeader>
          <Separator />
          <CardContent className="p-2 overflow-y-auto max-h-[calc(100vh-14rem)]">
            {history.length === 0 ? (
              <p className="text-xs text-muted-foreground p-3">
                No analyses yet
              </p>
            ) : (
              <div className="space-y-1">
                {history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setQuery(item.query)}
                    className="w-full text-left rounded-md p-2 text-xs hover:bg-accent transition-colors"
                  >
                    <p className="font-medium truncate">{item.query}</p>
                    <p className="text-muted-foreground mt-0.5">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
