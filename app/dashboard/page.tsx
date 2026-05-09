import { db } from "@/src/db"
import { workoutsTable, usersTable } from "@/src/db/schema"
import { and, gte, lte, eq } from "drizzle-orm"
import { auth } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { ChevronRight, Clock, Dumbbell } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DatePicker } from "./date-picker"

interface DashboardPageProps {
  searchParams: Promise<{ date?: string }>
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const { userId: clerkId } = await auth()
  if (!clerkId) redirect("/")

  // Busca o usuário interno pelo clerkId
  const dbUser = await db.query.usersTable.findFirst({
    where: eq(usersTable.clerkId, clerkId),
  })

  if (!dbUser) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground text-sm">
          Usuário não encontrado no banco. Faça login novamente.
        </p>
      </div>
    )
  }

  const params = await searchParams
  // Usa a data de hoje no fuso horário local (America/Sao_Paulo)
  const today = new Date()
    .toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" })
  const selectedDate = params.date ?? today

  // Filtra do início ao fim do dia no horário de Brasília (UTC-3)
  const startOfDay = new Date(`${selectedDate}T00:00:00-03:00`)
  const endOfDay = new Date(`${selectedDate}T23:59:59-03:00`)

  const workouts = await db.query.workoutsTable.findMany({
    with: {
      workoutExercises: {
        with: {
          exercise: true,
          sets: {
            orderBy: (sets, { asc }) => [asc(sets.setNumber)],
          },
        },
        orderBy: (we, { asc }) => [asc(we.order)],
      },
    },
    where: and(
      eq(workoutsTable.userId, dbUser.id),
      gte(workoutsTable.startedAt, startOfDay),
      lte(workoutsTable.startedAt, endOfDay)
    ),
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">

        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Workouts</h1>
          <p className="text-muted-foreground text-sm">
            {workouts.length} workout{workouts.length !== 1 ? "s" : ""} logged
          </p>
        </div>

        {/* Date Picker — componente client que atualiza a URL */}
        <DatePicker selectedDate={selectedDate} />

        {/* Lista de Workouts */}
        {workouts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-center">
            <Dumbbell className="h-10 w-10 text-muted-foreground/40" />
            <p className="text-muted-foreground text-sm">No workouts logged for this day.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {workouts.map((workout) => {
              const exerciseNames = workout.workoutExercises.map(
                (we) => we.exercise.name
              )
              return (
                <Card
                  key={workout.id}
                  className="cursor-pointer transition-colors hover:bg-muted/50"
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-base font-semibold">
                        Current Workout
                      </CardTitle>
                      <ChevronRight className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>
                        Started:{" "}
                        {new Date(workout.startedAt).toLocaleTimeString("pt-BR", {
                          hour: "2-digit",
                          minute: "2-digit",
                          timeZone: "America/Sao_Paulo",
                        })}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex flex-wrap gap-1.5">
                      <Badge variant="secondary" className="text-xs">
                        {exerciseNames.length} exercise{exerciseNames.length !== 1 ? "s" : ""}
                      </Badge>
                      {exerciseNames.slice(0, 3).map((name) => (
                        <Badge key={name} variant="outline" className="text-xs font-normal">
                          {name}
                        </Badge>
                      ))}
                      {exerciseNames.length > 3 && (
                        <Badge variant="outline" className="text-xs font-normal text-muted-foreground">
                          +{exerciseNames.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
