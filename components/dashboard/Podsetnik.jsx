'use client'
import React, { useState } from 'react'
import { Card } from '../ui/card'
import { BellRing, Pin, Menu, Pencil, Trash, Check, X } from 'lucide-react'
import { cn } from 'cn'
import { toast } from 'sonner'
import { Controller, useForm } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Textarea } from '../ui/textarea'
import PodsetnikNapraviForma from './PodsetnikNapraviForma'


function Podsetnik () {
    return (
        <div className='flex flex-col gap-4 justify-between'>         
            <main className='grid grid-cols-3 grid-rows-2 gap-4'>
                <PodsetnikItem />
                <PodsetnikItem />
                <PodsetnikItem />

            </main>

            <main>
                <PodsetnikNapraviForma/>
            </main>
        </div>
    )
}

function PodsetnikItem() {
    const [settings, setSettings] = useState(false);
    const [editable, setEditable] = useState(false);

    const form =  useForm({
        defaultValues: {
            tekst: "Merenje zakazano u 6 sati, adresa Bul. Kralja Alek. 546",
            upozorenje: "Datum upozorenja decembar 18 2026 9:00h"
        }
    })

    console.log("settings", settings);
    console.log("editable", editable);
    
    function handleEdit () {
        setEditable((prev) => !prev)
    }
    
    function handleEditReset () {
        setSettings((prev) => !prev)
        setEditable(false)
    }

    function onSubmit(data) {
        toast("You submitted the following values:", {
        description: (
            <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
            <code>{JSON.stringify(data, null, 2)}</code>
            </pre>
        ),
        position: "bottom-right",
        classNames: {
            content: "flex flex-col gap-2",
        },
        style: {
            "--border-radius": "calc(var(--radius)  + 4px)",
        },
        })
  }

  return (
    <Card className='group bg-gradient-to-b from-slate-100 to-green-500/30 p-5 rounded-2xl w-full max-w-[500px] h-fit cursor-pointer flex flex-row justify-between hover:scale-101 transition-all duration-200 delay-75'>
        <div className='flex flex-col items-start gap-4 '>
            <header className='flex flex-row items-center gap-2'>
                <span className='bg-[#238354] text-white p-2 rounded-full -rotate-35 group-hover:-rotate-90 transition-all duration-200 delay-75'> 
                <Pin size={18} />
                </span>
                <h1 className='italic'>
                    Sačuvano decembar 15 2026
                </h1>
            </header>
            
            {!editable ?
            <>
                <section>
                    <h1 className='text-2xl font-medium'>
                        Merenje zakazano u 6 sati, adresa Bul. Kralja Alek. 546
                    </h1>
                </section>

                <footer className='flex flex-row items-center gap-2'>
                    <h1 className='italic text-xs'>
                        Datum upozorenja decembar 18 2026 9:00h
                    </h1>
                </footer>
            </> 
            :
            <form id='form' onSubmit={form.handleSubmit(onSubmit)}>
                <Controller
                    name="tekst"
                    control={form.control}
                    render={({ field, fieldState }) => (

                        <Textarea
                            {...field}
                            id="form-input-tekst"
                            aria-invalid={fieldState.invalid}
                            className='md:text-2xl p-0 mb-3 w-full max-w-[100%]'
                            
                        />

                    )}
                />
                {/* <section>
                    <h1 className='text-2xl font-medium'>
                        Edit: Merenje zakazano u 6 sati, adresa Bul. Kralja Alek. 546
                    </h1>
                </section> */}

                <footer className='flex flex-row items-center gap-2'>
                    <Controller
                    name="upozorenje"
                    control={form.control}
                    render={({ field, fieldState }) => (

                        <Textarea
                            {...field}
                            id="form-input-upozorenje"
                            aria-invalid={fieldState.invalid}
                            className='md:text-sm italic p-0 m-0 h-fit md:h-fit min-h-fit'
                        />

                    )}
                />
                </footer>
            </form> 
            }
        </div>


        <div className='h-full  w-full max-w-[20px] flex flex-col items-center relative'>
            <span onClick={() => handleEditReset()}
            className={cn(settings ? 'rounded-t-full ' : "rounded-full" , "bg-white p-2 ")}>
                {!editable ? <Menu size={13}/> : <X size={13}/>}
            </span>
            <div className={cn( !settings ? "hidden" : "absolute p-2 flex flex-col gap-3.5 items-center -bottom-[74px] bg-white rounded-b-2xl")}>
                <span onClick={handleEdit}
                className='mt-2 hover:bg-gray-400/30 hover:rounded-full'>
                    {!editable ? <Pencil size={13}/> : <Check size={13}/>}
                    
                </span>
                <span className='mt-2.5 hover:bg-gray-400/30 hover:rounded-full'>
                    <Trash size={13}/>
                </span>
            </div>
        </div>
    </Card>
  )
}

export default Podsetnik
