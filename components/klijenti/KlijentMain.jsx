'use client'
import React from 'react'
import FliterDugmeUredjeniNalozi from './FliterDugmeUredjeniNalozi'
import KlijentNaloziContainer, { KlijentKabineNaloziContainer } from './KlijentNaloziContainer'
import Kalendar2 from '../Kalendar2'
import UkupanBrojNalogaZaMesec from '../UkupanBrojNalogaZaMesec'

function KlijentMain({klijentNalozi, kabineNalozi}) {
    const [aktivnostDugmeta, setAktivnostDugmeta] = React.useState(true)
    const handleAktivnostDugmeta = () => {
        if (!aktivnostDugmeta) {
        setAktivnostDugmeta(true)
        }
        else {
        setAktivnostDugmeta(false)
        }
        
    }
    
    
    const sviNalozi = klijentNalozi?.concat(kabineNalozi || [])
    
    console.log('aktivnostDugmeta', sviNalozi);
  return (
    <div>
      <div className='flex flex-row justify-between items-end'>
        <FliterDugmeUredjeniNalozi setAktivnostDugmeta={handleAktivnostDugmeta}/>
        <Kalendar2 />
      </div>
      <UkupanBrojNalogaZaMesec tekst={'Ukupan broj naloga za mesec'} nalozi={sviNalozi} brojNaloga={sviNalozi.length}/>
      <KlijentNaloziContainer nalozi={klijentNalozi} aktivnostDugmeta={aktivnostDugmeta}/>
      <KlijentKabineNaloziContainer nalozi={kabineNalozi} aktivnostDugmeta={aktivnostDugmeta}/>
    </div>
  )
}

export default KlijentMain
