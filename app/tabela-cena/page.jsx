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
import {getTabelaLajsne} from "../../actions/tabela/action.lajsne"
import TabeleCenaProizvoda from "../../components/TabeleCenaProizvoda"

async function handleProizvodiZaTabele() {
  const res = await getProizvodiZaTabele();
  return res.json() || [];
}

async function handleGetTabelaLajsne() {
  const res = await getTabelaLajsne();
  return res.json() || [];
}




async function TabelaCenaPage() {
  const tabelaPodaci = await handleProizvodiZaTabele();
  const tabelaLajsne = await handleGetTabelaLajsne();
  // const update = await handleProizvodiZaTabele();

  
  return (
    <div className='w-full'>
        <main className='max-w-[1650px] mx-auto px-10 mb-20'>
            <TabeleCenaProizvoda tabelaPodaci={tabelaPodaci} tabelaLajsne={tabelaLajsne}/>
        </main>
    </div>

  )
}

export default TabelaCenaPage
