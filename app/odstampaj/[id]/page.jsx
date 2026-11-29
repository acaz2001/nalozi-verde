'use client'
import React, { Suspense, useEffect, useState } from 'react'
import { PDFViewer } from "@react-pdf/renderer";
import MyDocument from "../../../components/pdf/MyDocument"
import { useParams } from 'next/navigation';
import SkeletonBigBox from "../../../components/skeleton/SkeletonBigBox"


function OdstampajPage() {
  const params = useParams()
  const [data, setData] = useState(null)

  //console.log("Od kk", data);
  

  useEffect(()=>{
    fetch(`${process.env.NEXT_PUBLIC_DOMAIN}api/nalozi/${params.id}`, {method:"GET"}).
    then((res) => res.json()).
    then((data) => {
      setData(data)
    })
  },[])

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-[1650px] flex-col items-center justify-between py-32 px-16 sm:items-start">
          <Suspense fallback={<SkeletonBigBox/>}>
            <PDFViewer width={1200} height={1200}>
                <MyDocument nalog={data}/>
            </PDFViewer>
          </Suspense>
        </main>
    </div>
  )
}

export default OdstampajPage
