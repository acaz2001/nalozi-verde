import React from 'react'
import {Card} from "../ui/card"
import Image from 'next/image'
import { cn } from 'cn'

function HomeLeftSidebar({linksMenu,general,setActiveLink,activeLink,activeDashboard,setActiveDashboard}) {
  return (
    <Card className="bg-gradient-to-t from-slate-50 to-slate-100 w-full max-w-[250px] p-6">
          <section>
            <Image src={'/verde.png'} width={160} height={15} className='' alt='Logo Left Sidebar'/>
          </section>
          <section>
              <h1 className='text-[#a3aba8] text-xs mt-0 mb-2'>
                Menu
              </h1>
              <ul  className="flex flex-col gap-0">
                {linksMenu.map((m,i) => {
                return (
                    <li key={i} onClick={()=> { setActiveDashboard(m.label); setActiveLink(i)}}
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
                    <li key={x+4} onClick={()=> {setActiveDashboard(m.label); setActiveLink(x+4) }}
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
  )
}

export default HomeLeftSidebar
