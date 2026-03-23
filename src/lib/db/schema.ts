import {
  pgTable,
  uuid,
  varchar,
  text,
  timestamp,
  pgEnum,
  jsonb,
  numeric,
  integer,
  date,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", [
  "admin",
  "pm",
  "ba",
  "contributor",
]);

export const clientTypeEnum = pgEnum("client_type", [
  "internal",
  "external",
]);

export const projectStatusEnum = pgEnum("project_status", [
  "not_started",
  "in_progress",
  "blocked",
  "completed",
]);

export const analysisTypeEnum = pgEnum("analysis_type", [
  "scenario",
  "market_entry",
]);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  passwordHash: text("password_hash").notNull(),
  role: userRoleEnum("role").notNull().default("contributor"),
  language: varchar("language", { length: 10 }).notNull().default("en"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  outcomes: text("outcomes"),
  clientType: clientTypeEnum("client_type").notNull().default("internal"),
  clientName: varchar("client_name", { length: 255 }),
  budget: numeric("budget", { precision: 15, scale: 2 }),
  currency: varchar("currency", { length: 10 }).notNull().default("EUR"),
  timelineStart: date("timeline_start"),
  timelineEnd: date("timeline_end"),
  phases: jsonb("phases").$type<{ name: string; start: string; end: string }[]>(),
  challenges: text("challenges"),
  dependencies: text("dependencies"),
  status: projectStatusEnum("status").notNull().default("not_started"),
  createdBy: uuid("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const statusUpdates = pgTable("status_updates", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id),
  language: varchar("language", { length: 10 }).notNull().default("en"),
  statusUpdate: text("status_update"),
  thingsCompleted: text("things_completed"),
  thingsNext: text("things_next"),
  topChallenges: text("top_challenges"),
  topDependencies: text("top_dependencies"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const grcAnalyses = pgTable("grc_analyses", {
  id: uuid("id").defaultRandom().primaryKey(),
  query: text("query").notNull(),
  analysisType: analysisTypeEnum("analysis_type").notNull().default("scenario"),
  result: jsonb("result"),
  projectId: uuid("project_id").references(() => projects.id),
  createdBy: uuid("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const marketAnalyses = pgTable("market_analyses", {
  id: uuid("id").defaultRandom().primaryKey(),
  targetMarket: varchar("target_market", { length: 255 }).notNull(),
  productVerticals: jsonb("product_verticals").$type<string[]>(),
  riskScore: integer("risk_score"),
  report: jsonb("report"),
  createdBy: uuid("created_by")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
