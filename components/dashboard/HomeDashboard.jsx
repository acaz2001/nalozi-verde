'use client'
import React, { useState } from 'react'
import {PrikazNaloga,PrikazNalogaItem} from "../homedashboard/PrikazNaloga"
import ChartBarDemoLegend from "../charts/ChartBarDemoLegend"
import {Card} from "../ui/card"
import {LayoutDashboard, ClipboardList, CalendarDays, ChartNoAxesColumn, Settings,SquareArrowRightExit,Info } from 'lucide-react'
import { cn } from 'cn'
import Image from 'next/image'


function HomeDashboard({data}) {
    const [activeLink, setActiveLink] = useState(5);
    const [activeGeneral, setActiveGeneral] = useState(0);

    const linksMenu = [
      {icon: <LayoutDashboard size={19} />, label: 'Kontrolna tabla'},
      {icon: <ClipboardList size={19} />, label: 'Beleške'},
      {icon: <CalendarDays size={19} />, label: 'Kalendar'},
      {icon: <ChartNoAxesColumn  size={19} />, label: 'Analitika'}
      
    ]

    const general = [
        {icon: <Settings />, label: 'Podesavanja'},
        {icon: <Info />, label: 'Informacije'},
        {icon: <SquareArrowRightExit />, label: 'Odjavi se'},
    ]

    console.log("activeLink", activeLink);
    

  return (
    <div className="w-full flex flex-row justify-start gap-5">
        <Card className="bg-gradient-to-t from-slate-50 to-slate-100 w-full max-w-[250px] p-6">
          <section>
            <Image src={'/verde.png'} width={160} height={15} className=''/>
          </section>
          <section>
              <h1 className='text-[#a3aba8] text-xs mt-0 mb-2'>
                Menu
              </h1>
              <ul  className="flex flex-col gap-0">
                {linksMenu.map((m,i) => {
                return (
                    <li key={i} onClick={()=> setActiveLink(i)}
                    className={cn("flex flex-row items-center gap-2 py-2 cursor-pointer relative")}>
                        <span className={cn(activeLink === i ? "absolute w-4 h-10 bg-[#238354] -left-8 rounded-tr-xl rounded-br-xl" : "hidden",
                        "delay-300 duration-500 transition-all"
                        )}>

                        </span>
                        <span className={cn("text-[#a3aba8] group-hover/li:text-black",
                            activeLink === i && " text-[#238354] font-bold")} >
                        {m.icon}
                        </span>
                        <h1 className={cn( "group/li text-base text-[#a3aba8] font-light hover:text-black duration-300 transition-all ",
                            activeLink == i && "font-medium text-black text-lg"
                        )}>
                        {m.label}
                        </h1>
                    </li>
                )
                })}
            </ul>
          </section>
          <section className='mt-10'>
              <h1 className='text-[#a3aba8] text-xs mt-0 mb-2'>
                Podesavanja
              </h1>
              <ul  className="flex flex-col gap-0">
                {general.map((m,x) => {
                return (
                    <li key={x+4} onClick={()=> setActiveLink(x+4)}
                    className={cn("flex flex-row items-center gap-2 py-2 cursor-pointer relative")}>
                        <span className={cn(activeLink === x+4 ? "absolute w-4 h-10 bg-[#238354] -left-8 rounded-tr-xl rounded-br-xl" : "hidden"
                        )}>

                        </span>
                        <span className={cn("text-[#a3aba8] group-hover/li:text-black",
                            activeLink === x+4 && " text-[#238354] font-bold")} >
                        {m.icon} 
                        </span>
                        <h1 className={cn( "group/li text-base text-[#a3aba8] font-light hover:text-black duration-300 transition-all ",
                            activeLink == x+4 && "font-medium text-black text-lg"
                        )}>
                        {m.label}
                        </h1>
                    </li>
                )
                })}
            </ul>
          </section>
        </Card>
        <main className="flex flex-1  flex-col items-center gap-5 w-full  sm:items-start">
              <div className=" w-full flex flex-row justify-between gap-3">
                <PrikazNalogaItem title={"Nalozi za ovaj mesec."} href={"/"} number={24} text={"Increased from last month"} linkButton={'full'} variant={'green'}/>
                <PrikazNalogaItem title={"Ukupno uradjenih naloga."} href={"/nalozi"} number={24} text={"Increased from last month"} linkButton={'outline'} variant={'white'}/>
                <PrikazNalogaItem title={"Ukupno uradjenih naloga."} href={"/nalozi"} number={24} text={"Increased from last month"} linkButton={'outline'} variant={'white'}/>
                <PrikazNalogaItem title={"Ukupno uradjenih naloga."} href={"/nalozi"} number={24} text={"Increased from last month"} linkButton={'outline'} variant={'white'}/>

              </div>
              <div className="w-full">
                <ChartBarDemoLegend data={data}/>
              </div>
        
        </main>
      </div>
  )
}

export default HomeDashboard
