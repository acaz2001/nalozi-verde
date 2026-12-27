'use client'

import React, { useState } from 'react'
import TabelaCenaMain from "./table/TabelaCenaMain"
import TabelaLajsneMain from "./table/TabelaLajsneMain"
import {FormProviderTabelaNapraviKolonu} from "./forms/tabela/tabelaFormSetup"
import NovaTabela from "./forms/tabela/NovaTabela"
import NovaLajsna from "./forms/tabela/NovaLajsna"
import { Button } from './ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip'
import { cn } from 'cn'
import { useSearchParams } from 'next/navigation'


function TabeleCenaProizvoda({tabelaPodaci, tabelaLajsne}) {
    const searchParams = useSearchParams()
    const [aktivnaTabela, setAktivnaTabela] = useState("proizvodi")

    const renderContent = function() {
        switch(aktivnaTabela) {
            case "proizvodi" : return (
                <>
                    <TabelaCenaMain podaci={tabelaPodaci}/>
                    <FormProviderTabelaNapraviKolonu>
                        <NovaTabela />
                    </FormProviderTabelaNapraviKolonu>
                </>
                    )
            case "ramovi" : return (
                <>
                    <TabelaLajsneMain podaci={tabelaLajsne}/>
                    <NovaLajsna />
                </>
            )
        }
    }

  return (
    <div className='max-w-[1650px] mx-auto px-10 flex flex-col gap-5 items-center'>
        <header className='flex flex-row gap-2 items-center w-full justify-start '>
            <Tooltip>
                <TooltipTrigger >
                    <Button variant={'secondary'} onClick={() => setAktivnaTabela("proizvodi")}
                    className={cn("cursor-pointer" , aktivnaTabela === "proizvodi" && "bg-green-500 text-white font-bold")}>
                        Tabela proizvoda
                    </Button>
                    <TooltipContent >
                        <p>Prikaz cena proizvoda</p>
                    </TooltipContent>
                </TooltipTrigger>
            </Tooltip>
            <Tooltip>
                <TooltipTrigger >
                    <Button variant={'secondary'} onClick={() => setAktivnaTabela("ramovi")}  
                    className={cn("cursor-pointer" , aktivnaTabela === "ramovi" && "bg-green-500 text-white font-bold")}>
                        Tabela ramova
                    </Button>
                    <TooltipContent >
                        <p>Prikaz cena ramova</p>
                    </TooltipContent>
                </TooltipTrigger>
            </Tooltip>
        </header>
    {renderContent()}
    </div>
  )
}

export default TabeleCenaProizvoda
