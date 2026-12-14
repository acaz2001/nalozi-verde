'use client'
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { cn } from "cn";

export default function UkupanBrojNeUradjenihNalogaZaMesec({tekst, className, nalozi}) {
 const searchParams = useSearchParams();
 const query = searchParams.get('query')

  const naloziMeseci = nalozi.filter((l) => l.datum.includes(query));
  const uradjeniNalozi = naloziMeseci.filter((el) => el.stanjeNaloga === 'nijeUradjen')
  
  

  return (
    <>
      <Suspense fallback='Loading'>
        <h1 className={cn("",className)}>
            {tekst} {uradjeniNalozi.length}
        </h1>
      </Suspense>
    </>
  )
}