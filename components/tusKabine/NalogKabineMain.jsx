'use client'
import React, { Suspense } from 'react'
import FliterDugmeUredjeniNalozi from '../klijenti/FliterDugmeUredjeniNalozi'
import NalogKabinaContainer from './NalogKabinaContainer'
import UkupanBrojNalogaZaMesec from '../UkupanBrojNalogaZaMesec'
import UkupnaZaradaOdNalogaZaMesec from '../smallUi/UkupnaZaradaOdNalogaZaMesec'
import UkupanBrojNeUradjenihNalogaZaMesec from "../smallUi/UkupanBrojNeUradjenihNalogaZaMesec"
import { Calendar } from '../ui/calendar'

function NalogKabineMain({kabineNalozi, query, query2}) {
    const [aktivnostDugmeta, setAktivnostDugmeta] = React.useState(true)
    const [date, setDate] = React.useState(Date)

    const handleAktivnostDugmeta = () => {
        if (!aktivnostDugmeta) {
        setAktivnostDugmeta(true)
        }
        else {
        setAktivnostDugmeta(false)
        }
        
    }
    
    
  return (
    <div className='flex flex-col items-start w-full'>
      {/* <Calendar
        mode="single"
        selected={date}
        onSelect={(d) => {setDate(d); console.log("Data calendar:", date)}}
        className="rounded-lg border"
        captionLayout="dropdown"
      /> */}
      <FliterDugmeUredjeniNalozi setAktivnostDugmeta={handleAktivnostDugmeta}/>
      <section className='w-fit bg-linear-to-r from-slate-200 to-slate-50 p-5 mt-4 rounded-3xl'>
        <UkupanBrojNalogaZaMesec nalozi={kabineNalozi} query={query} tekst={"Ukupan broj naloga za mesec"} className={"pt-0 font-medium"}/>
        <UkupanBrojNeUradjenihNalogaZaMesec nalozi={kabineNalozi} tekst={"Ukupan broj ne uradjenih naloga za mesec:"} className={"pt-1.5 font-medium"}/>
        <UkupnaZaradaOdNalogaZaMesec nalozi={kabineNalozi} tekst={"Ukupna zarada od naloga za ovaj mesec:"} valuta={"EUR"} valutaClassName={"text-2xl font-medium"} className={"mt-5 font-medium"} />
      </section>
      <NalogKabinaContainer nalozi={kabineNalozi} query={query} query2={query2}
       aktivnostDugmeta={aktivnostDugmeta}/>
    </div>
  )
}

export default NalogKabineMain


