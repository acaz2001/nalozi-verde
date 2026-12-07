import React from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import TabelaCenaMain from "../../components/table/TabelaCenaMain"
import Proizvodi from "../../lib/models/Proizvodi"
import dbConnect from '@/lib/db'
import {getProizvodiZaTabele} from "../../actions/tabela/action"
import {FormProviderTabelaNapraviKolonu} from "../../components/forms/tabela/tabelaFormSetup"
import NovaTabela from "../../components/forms/tabela/NovaTabela"

async function handleProizvodiZaTabele() {
  const res = await getProizvodiZaTabele();
  return res.json() || [];
}




async function TabelaCenaPage() {
  const tabelaPodaci = await handleProizvodiZaTabele();
  const update = await handleProizvodiZaTabele();

  
  return (
    <div className='w-full'>
        <main className='max-w-[1650px] mx-auto px-10 flex flex-col gap-15 items-center'>
            <TabelaCenaMain podaci={tabelaPodaci}/>
        
            <FormProviderTabelaNapraviKolonu>
              <NovaTabela />
            </FormProviderTabelaNapraviKolonu>
        </main>
    </div>

  )
}

export default TabelaCenaPage
