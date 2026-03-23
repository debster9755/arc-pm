"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useAuthStore } from "@/store/auth-store";
import {
  translations,
  supportedLanguages,
  type LanguageCode,
} from "@/lib/translations";

interface Project {
  id: string;
  name: string;
  status: string;
}

const fieldKeys = [
  "statusUpdate",
  "thingsCompleted",
  "thingsNext",
  "topChallenges",
  "topDependencies",
] as const;

export default function UpdatesPage() {
  const user = useAuthStore((s) => s.user);
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectId, setProjectId] = useState("");
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [form, setForm] = useState({
    statusUpdate: "",
    thingsCompleted: "",
    thingsNext: "",
    topChallenges: "",
    topDependencies: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((data) => {
        const active = (Array.isArray(data) ? data : []).filter(
          (p: Project) => p.status !== "completed"
        );
        setProjects(active);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (user?.language) {
      const lang = supportedLanguages.find((l) => l.code === user.language);
      if (lang) setLanguage(lang.code);
    }
  }, [user]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!projectId) {
      toast.error("Please select a project");
      return;
    }
    setSubmitting(true);

    try {
      const res = await fetch("/api/updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, language, ...form }),
      });

      if (!res.ok) {
        const data = await res.json();
        toast.error(data.error || "Failed to submit update");
        return;
      }

      toast.success("Status update submitted");
      setForm({
        statusUpdate: "",
        thingsCompleted: "",
        thingsNext: "",
        topChallenges: "",
        topDependencies: "",
      });
    } catch {
      toast.error("Network error");
    } finally {
      setSubmitting(false);
    }
  }

  const t = translations[language];

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h2 className="text-2xl font-bold">Submit Status Update</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Step 1: Select Project</CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={projectId} onValueChange={(v) => v && setProjectId(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a project..." />
              </SelectTrigger>
              <SelectContent>
                {projects.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Step 2: Your Info</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">{user?.name}</span>{" "}
              &mdash; {user?.role}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Step 3: Language</CardTitle>
          </CardHeader>
          <CardContent>
            <Select
              value={language}
              onValueChange={(v) => v && setLanguage(v as LanguageCode)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {supportedLanguages.map((l) => (
                  <SelectItem key={l.code} value={l.code}>
                    {l.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Step 4: Your Update</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {fieldKeys.map((key) => (
              <div key={key} className="space-y-2">
                <Label>{t[key].label}</Label>
                <Textarea
                  placeholder={t[key].placeholder}
                  value={form[key]}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, [key]: e.target.value }))
                  }
                  rows={3}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Button type="submit" disabled={submitting} className="w-full">
          {submitting ? "Submitting..." : "Submit Update"}
        </Button>
      </form>
    </div>
  );
}
