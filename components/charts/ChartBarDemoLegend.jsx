"use client"
import React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { date: "Januar", brojNaloga: 222, cenaNaloga: 150 },
  { date: "Februar", brojNaloga: 97, cenaNaloga: 180 },
  { date: "Mart", brojNaloga: 167, cenaNaloga: 120 },
  { date: "April", brojNaloga: 242, cenaNaloga: 260 },
  { date: "Maj", brojNaloga: 373, cenaNaloga: 290 },
  { date: "Jun", brojNaloga: 301, cenaNaloga: 340 },
  { date: "2024-07-07", brojNaloga: 245, cenaNaloga: 180 },
  { date: "2024-08-08", brojNaloga: 409, cenaNaloga: 320 },
  { date: "2024-09-09", brojNaloga: 59, cenaNaloga: 110 },
  { date: "2024-10-10", brojNaloga: 261, cenaNaloga: 190 },
  { date: "2024-11-11", brojNaloga: 327, cenaNaloga: 350 },
  { date: "2024-12-12", brojNaloga: 292, cenaNaloga: 210 },
  
]

const chartConfig = {
  views: {
    label: "Ukupan broj naloga",
  },
  brojNaloga: {
    label: "Broj naloga",
    color: "var(--chart-2)",
  },
  cenaNaloga: {
    label: "Cena naloga za 2026",
    color: "var(--chart-1)",
  },
}





export default function ChartBarDemoLegend({data}) {
  const [activeChart, setActiveChart] =
    React.useState("brojNaloga")
  const total = React.useMemo(
    () => ({
      brojNaloga: data.reduce((acc, curr) => acc + curr.brojNaloga, 0),
      cenaNaloga: data.reduce((acc, curr) => acc + curr.cenaNaloga, 0),
    }),
    [])

  console.log("Charts data", data.reduce((acc, curr) => acc + curr.cenaNaloga, 0));

  return (
    <Card className="py-0 w-full">
      <CardHeader className="flex flex-col items-stretch border-b p-0! sm:flex-row w-full">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:py-0!">
          <CardTitle className="text-xl">Prikaz podataka - broj nalog i cene.</CardTitle>
          <CardDescription className="text-sm">
            Cela godina statistika broj naloga i ukupna zarada.
          </CardDescription>
        </div>
        <div className="flex">
          {["brojNaloga", "cenaNaloga"].map((key) => {
            const chart = key
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-t-0 sm:border-l sm:px-8 sm:py-6"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-xs text-muted-foreground">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg leading-none font-bold sm:text-3xl">
                  {total[key].toLocaleString()}
                </span>
              </button>
            )
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <BarChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              // tickFormatter={(value) => {
              //   const date = new Date(value)
              //   return date.toLocaleDateString("en-US", {
              //     month: "short",
              //     day: "numeric",
              //   })
              // }}
             
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[150px]"
                  nameKey="views"
                  labelFormatter={''}
                  // labelFormatter={(value) => {
                  //   return new Date(value).toLocaleDateString("en-US", {
                  //     month: "short",
                  //     day: "numeric",
                  //     year: "numeric",
                  //   })
                  // }}
                />
              }
            />
            <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
