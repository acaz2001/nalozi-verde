"use client"
import { Calendar } from "@/components/ui/calendar"
import React from 'react'

function HomeDashBoardCalendar() {
  const [date, setDate] = React.useState(new Intl.DateTimeFormat("sr-RS").format(new Date()))

  console.log("sss", date);
  

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      captionLayout="dropdown"
      
      className="rounded-lg border w-full"
    />
  )
}

export default HomeDashBoardCalendar
