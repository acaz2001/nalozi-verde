import React from 'react'
import {PrikazNalogaItem} from "../homedashboard/PrikazNaloga"
import ChartBarDemoLegend from "../charts/ChartBarDemoLegend"

function HomeDashboardKontrolnaTabla({data, mesec, brojNalogaZaOvajMesec, brojNeUradjenihNalogaZaMesec,brojKabinaNalogaPoMesecu,cenaNalogaZaMesec}) {
  return (
    <main className="flex flex-1  flex-col items-center gap-5 w-full  sm:items-start">
        <div className=" w-full flex flex-row justify-between gap-3">
            <PrikazNalogaItem title={"Nalozi za ovaj mesec."} href={"/"} number={brojNalogaZaOvajMesec} text={`Prikaz ukupnog broja naloga za ${mesec}`} linkButton={'full'} variant={'green'}/>
            <PrikazNalogaItem title={"Ukupno ne uradjenih naloga."} href={"/nalozi"} number={brojNeUradjenihNalogaZaMesec} text={`Broj ne urađenih naloga za ${mesec}`} linkButton={'outline'} variant={'white'}/>
            <PrikazNalogaItem title={"Zarada od naloga."} href={"/nalozi"} number={cenaNalogaZaMesec} text={`Ukupna zarada za mesec ${mesec}`} linkButton={'outline'} variant={'white'}/>
            <PrikazNalogaItem title={"Ukupno kabina."} href={"/nalozi"} number={brojKabinaNalogaPoMesecu} text={`Ukupno kabina za ${mesec}`} linkButton={'outline'} variant={'white'}/>

        </div>
        <div className="w-full">
            <ChartBarDemoLegend data={data}/>
        </div>
    </main>
  )
}

export default HomeDashboardKontrolnaTabla
