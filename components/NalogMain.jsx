'use client'
import React from 'react'
import FliterDugmeUredjeniNalozi from '../components/klijenti/FliterDugmeUredjeniNalozi'
import NalogContainer from './NalogContainer'
import UkupanBrojNalogaZaMesec from '../components/UkupanBrojNalogaZaMesec'
import UkupnaZaradaOdNalogaZaMesec from '../components/smallUi/UkupnaZaradaOdNalogaZaMesec'
import UkupanBrojNeUradjenihNalogaZaMesec from './smallUi/UkupanBrojNeUradjenihNalogaZaMesec'

function NalogMain({nalozi, query, query2}) {
    const [aktivnostDugmeta, setAktivnostDugmeta] = React.useState(true)
    const handleAktivnostDugmeta = () => {
        if (!aktivnostDugmeta) {
        setAktivnostDugmeta(true)
        }
        else {
        setAktivnostDugmeta(false)
        }
        
    }


  return (
    <div >
      <FliterDugmeUredjeniNalozi setAktivnostDugmeta={handleAktivnostDugmeta}/>
      <section className='w-fit bg-linear-to-r from-slate-200 to-slate-50 p-5 mt-4 rounded-3xl'>
        <UkupanBrojNalogaZaMesec nalozi={nalozi} query={query} tekst={"Ukupan broj naloga"} className={"pt-0"}/>
        <UkupanBrojNeUradjenihNalogaZaMesec nalozi={nalozi} tekst={`Ukupan broj ne uradjenih naloga ${query}:`} />
        <UkupnaZaradaOdNalogaZaMesec nalozi={nalozi} tekst={`Ukupna zarada ${query}:`} valuta={"RSD"} valutaClassName={"text-2xl font-medium"} className={"mt-5"}/>
      </section>
      <NalogContainer nalozi={nalozi} query={query} query2={query2}
       aktivnostDugmeta={aktivnostDugmeta}/>
    </div>
  )
}

export default NalogMain

