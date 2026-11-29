import React from 'react'
import { Card, CardContent, CardHeader } from "../ui/card"
import { Skeleton } from "../ui/skeleton"

function SkeletonBigBox() {
  return (
    <Card className="w-full max-w-xs">
      <CardContent>
        <Skeleton className="aspect-video w-full" />
      </CardContent>
    </Card>
  )
}

export default SkeletonBigBox
