'use client'
import React, { useState } from 'react'
import HomeDashBoardCalendar from "./HomeDashBoardCalendar"
import {AlarmClockCheck, LayoutDashboard, ClipboardList, CalendarDays, ChartNoAxesColumn, Settings,SquareArrowRightExit,Info } from 'lucide-react'
import HomeDashboardKontrolnaTabla from "./HomeDashboardKontrolnaTabla"
import HomeLeftSidebar from "../dashboard/HomeLeftSidebar"
import Podsetnik from "../dashboard/Podsetnik"
import BeleskeContainer from "../beleske/BeleskeContainer"
import BeleskaNovaForma from "../../components/forms/BeleskaNovaForma"

function HomeDashboard({data,mesec,brojNalogaZaOvajMesec,brojNeUradjenihNalogaZaMesec,brojKabinaNalogaPoMesecu,cenaNalogaZaMesec, beleskePodaci}) {
    const [activeLink, setActiveLink] = useState(0);
    const [activeDashboard, setActiveDashboard] = useState("Kontrolna tabla")

    const linksMenu = [
      {icon: <LayoutDashboard size={19} />, label: 'Kontrolna tabla'},
      {icon: <ClipboardList size={19} />, label: 'Beleške'},
      {icon: <CalendarDays size={19} />, label: 'Kalendar'},
      {icon: <AlarmClockCheck size={19} />, label: 'Podsetnik'}
      
    ]

    const general = [
        {icon: <Settings size={19}/>, label: 'Podesavanja'},
        {icon: <Info size={19}/>, label: 'Informacije'},
        {icon: <SquareArrowRightExit size={19}/>, label: 'Odjavi se'},
    ]

    console.log("activeLink", activeLink);
    

    const renderDashboard = function() {
        switch(activeDashboard) {
            case "Kontrolna tabla" : return <HomeDashboardKontrolnaTabla data={data} mesec={mesec} brojNalogaZaOvajMesec={brojNalogaZaOvajMesec} brojNeUradjenihNalogaZaMesec={brojNeUradjenihNalogaZaMesec} brojKabinaNalogaPoMesecu={brojKabinaNalogaPoMesecu} cenaNalogaZaMesec={cenaNalogaZaMesec}/>  
            case "Beleške" : return <div className='flex flex-col justify-between gap-4 '><BeleskeContainer beleskePodaci={beleskePodaci}/> <BeleskaNovaForma /></div>;
            case "Kalendar" : return <HomeDashBoardCalendar />;
            case "Podsetnik" : return <Podsetnik/>;
            case "Podesavanja" : return <div>Podesavanja</div>;
            case "Informacije" : return <div>Informacije</div>;
            case "Odjavi se" : return <div>Odjavi se</div>;
        }
    }
    

  return (
    <div className="w-full flex flex-row justify-start gap-5">
        <HomeLeftSidebar activeLink={activeLink} general={general} linksMenu={linksMenu} setActiveLink={setActiveLink}
        activeDashboard={activeDashboard} setActiveDashboard={setActiveDashboard} />
        {renderDashboard()}
      </div>
  )
}

export default HomeDashboard
