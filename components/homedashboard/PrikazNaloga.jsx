import React from 'react'
import clsx from 'clsx'
import { cn } from 'cn'
import Link from 'next/link'
import { ArrowUp, RectangleHorizontalPlus } from 'lucide-react'
import { cva } from 'class-variance-authority'
import { Card } from '../ui/card'

// const variants = cva(
//     "bg-linear-to-r from-[#227A23] to-[#22797A] rounded-3xl p-4 flex flex-col gap-5 hover:scale-102  duration-300 transition-all"
//     {
//         variants: {
            
//         }
//     }
// )

function PrikazNaloga() {
  return (
    <div className=''>
      <PrikazNalogaItem title={"Total Projects"} href={"/"} number={24} text={"Increased from last month"}/>
    </div>
  )
}

export default PrikazNaloga


export function PrikazNalogaItem({variant,title,href,logo,className,number,text,linkButton}) {
    // linkButton - 'full','outline'
    // variant - 'green', 'white'

    return (
        <Card className={cn(variant === "green" && "bg-linear-to-r from-[#227A23] to-[#22797A] ",
        variant === 'white' && "bg-gradient-to-r from-slate-50 to-slate-100",
        "flex h-auto flex-col justify-between", "hover:scale-102 rounded-3xl p-4 duration-300 transition-all w-full max-w-[450px] min-w-[150px] cursor-pointer")}>
            <section className='flex flex-row justify-between items-center'>
                <h1 className={cn(variant === 'green' && 'text-white' , variant === 'white' && 'text-black', 'text-xl')}>
                    {title}
                </h1>
                <Link href={href} 
                className={cn(linkButton === 'full' && 'bg-white rounded-full p-2.5 rotate-45',
                linkButton === 'outline' && 'bg-transparent rounded-full p-2.5 rotate-45 border border-black'    
                )}>
                    <ArrowUp size={18}/>
                </Link>
            </section>

            <section>
                <p className={cn(variant === 'green' && 'text-white' , variant === 'white', 'text-8xl  font-medium',
                    number > 999 && "text-8xl"
                )}>
                    {number}
                </p>
            </section>

            <section className='flex flex-row gap-2 items-center'>
                <RectangleHorizontalPlus size={15} className={cn(variant === 'green' && 'text-white' , variant === 'white' && 'text-[#186342]', ' font-light')} />
                <p className={cn(variant === 'green' && 'text-white' , variant === 'white' && 'text-[#186342]', 'font-light text-xs')}>
                  {text}  
                </p>
                
            </section>
        </Card>
    )
}