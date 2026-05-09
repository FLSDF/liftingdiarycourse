"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { format, parseISO } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

interface DatePickerProps {
  selectedDate: string // formato YYYY-MM-DD
}

export function DatePicker({ selectedDate }: DatePickerProps) {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const date = parseISO(selectedDate)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-full justify-start gap-2 cursor-pointer">
          <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          {format(date, "do MMM yyyy")}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(d) => {
            if (d) {
              const formatted = format(d, "yyyy-MM-dd")
              setOpen(false)
              router.push(`/dashboard?date=${formatted}`)
            }
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
