import React from 'react';
import { cn } from 'cn'

export default function UkupanBrojNalogaZaMesec ({nalozi, query, className, tekst, brojNaloga}) {
  // let regex = new RegExp(query,"i");
  
  let el = nalozi?.map((el) => el.datum)
  let brojNalogaPoDatumu = el?.filter((e) => e.includes(query));

  //console.log("UkupanBrojNalogaZaMesec", nalozi);
  
  return (
    <div className={cn("pt-3", className)}>
      <h1>{tekst} {query}: 
        <span className="pl-2">
          {brojNalogaPoDatumu?.length || brojNaloga}
        </span>
      </h1>
    </div>
  )
}