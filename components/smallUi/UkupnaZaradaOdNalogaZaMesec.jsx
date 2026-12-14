'use client'
import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { cn } from "cn";

export default function UkupnaZaradaOdNalogaZaMesec({tekst, valuta, valutaClassName, nalozi, className}) {
 const searchParams = useSearchParams();
 const query = searchParams.get('query')

  let sum = 0;
  const naloziMeseci = nalozi.filter((l) => l.datum.includes(query));
  const uradjeniNalozi = naloziMeseci.filter((el) => el.placeno === true)
  const ceneUradjenihNaloga = uradjeniNalozi.flatMap((m) => m.ukupnaCena || m.cena)

  for (let i = 0; i < ceneUradjenihNaloga.length; i++) {
      sum += ceneUradjenihNaloga[i]
  }

  console.log('ceneUradjenihNaloga', uradjeniNalozi);
  
  const cenaRsd = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'RSD',
  }).format(sum);

  const cenaEur = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'EUR',
  }).format(sum);

  const cenaVal = valuta === 'RSD' ? cenaRsd : '' || valuta === 'EUR' ? cenaEur : '';

  return (
    <>
      <Suspense fallback='Loading'>
        <h1 className={cn("", className)}>
            {tekst} <span className={cn("", valutaClassName)}>{cenaVal}</span>
        </h1>
      </Suspense>
    </>
  )
}