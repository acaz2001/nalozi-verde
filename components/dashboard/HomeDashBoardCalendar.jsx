"use client"
import { Calendar } from "@/components/ui/calendar"
import React from 'react'

function HomeDashBoardCalendar() {
  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      className="rounded-lg border w-full"
    />
  )
}

export default HomeDashBoardCalendar
