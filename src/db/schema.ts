import {
  boolean,
  integer,
  numeric,
  pgTable,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  clerkId: varchar("clerk_id", { length: 255 }).notNull().unique(),
  name: varchar({ length: 255 }).notNull(),
  age: integer(),
  email: varchar({ length: 255 }).notNull().unique(),
});

export type SelectUser = typeof usersTable.$inferSelect;
export type InsertUser = typeof usersTable.$inferInsert;

// ---------------------------------------------------------------------------
// Exercises
// ---------------------------------------------------------------------------

export const exercisesTable = pgTable("exercises", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  isCustom: boolean("is_custom").notNull().default(false),
  createdByUserId: integer("created_by_user_id").references(
    () => usersTable.id,
    { onDelete: "set null" }
  ),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type SelectExercise = typeof exercisesTable.$inferSelect;
export type InsertExercise = typeof exercisesTable.$inferInsert;

// ---------------------------------------------------------------------------
// Workouts
// ---------------------------------------------------------------------------

export const workoutsTable = pgTable("workouts", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id")
    .notNull()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  startedAt: timestamp("started_at", { withTimezone: true }).notNull(),
  completedAt: timestamp("completed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type SelectWorkout = typeof workoutsTable.$inferSelect;
export type InsertWorkout = typeof workoutsTable.$inferInsert;

// ---------------------------------------------------------------------------
// Workout Exercises
// ---------------------------------------------------------------------------

export const workoutExercisesTable = pgTable("workout_exercises", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  workoutId: integer("workout_id")
    .notNull()
    .references(() => workoutsTable.id, { onDelete: "cascade" }),
  exerciseId: integer("exercise_id")
    .notNull()
    .references(() => exercisesTable.id, { onDelete: "restrict" }),
  order: integer("order").notNull().default(1),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type SelectWorkoutExercise = typeof workoutExercisesTable.$inferSelect;
export type InsertWorkoutExercise = typeof workoutExercisesTable.$inferInsert;

// ---------------------------------------------------------------------------
// Sets
// ---------------------------------------------------------------------------

export const setsTable = pgTable("sets", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  workoutExerciseId: integer("workout_exercise_id")
    .notNull()
    .references(() => workoutExercisesTable.id, { onDelete: "cascade" }),
  setNumber: integer("set_number").notNull().default(1),
  reps: integer("reps"),
  weightKg: numeric("weight_kg", { precision: 8, scale: 3 }),
  durationSeconds: integer("duration_seconds"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type SelectSet = typeof setsTable.$inferSelect;
export type InsertSet = typeof setsTable.$inferInsert;

// ---------------------------------------------------------------------------
// Relations
// ---------------------------------------------------------------------------

export const usersRelations = relations(usersTable, ({ many }) => ({
  workouts: many(workoutsTable),
  customExercises: many(exercisesTable),
}));

export const exercisesRelations = relations(exercisesTable, ({ one, many }) => ({
  createdBy: one(usersTable, {
    fields: [exercisesTable.createdByUserId],
    references: [usersTable.id],
  }),
  workoutExercises: many(workoutExercisesTable),
}));

export const workoutsRelations = relations(workoutsTable, ({ one, many }) => ({
  user: one(usersTable, {
    fields: [workoutsTable.userId],
    references: [usersTable.id],
  }),
  workoutExercises: many(workoutExercisesTable),
}));

export const workoutExercisesRelations = relations(
  workoutExercisesTable,
  ({ one, many }) => ({
    workout: one(workoutsTable, {
      fields: [workoutExercisesTable.workoutId],
      references: [workoutsTable.id],
    }),
    exercise: one(exercisesTable, {
      fields: [workoutExercisesTable.exerciseId],
      references: [exercisesTable.id],
    }),
    sets: many(setsTable),
  })
);

export const setsRelations = relations(setsTable, ({ one }) => ({
  workoutExercise: one(workoutExercisesTable, {
    fields: [setsTable.workoutExerciseId],
    references: [workoutExercisesTable.id],
  }),
}));
