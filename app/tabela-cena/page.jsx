import React from 'react'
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

async function paspatuTabela () {
  const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}api/tabela-cena/tabela-paspatu`, {method:"GET"});
  return res.json();
}



async function TabelaCenaPage() {
  const tabelaPodaci = await handleProizvodiZaTabele();
  const tabelaLajsne = await handleGetTabelaLajsne();
  const tabelePaspatu = paspatuTabela();
  // const update = await handleProizvodiZaTabele();

  
  return (
    <div className='w-full'>
        <main className='max-w-[1650px] mx-auto px-10 mb-20'>
            <TabeleCenaProizvoda tabelaPodaci={tabelaPodaci} tabelaLajsne={tabelaLajsne} tabelePaspatu={tabelePaspatu}/>
        </main>
    </div>

  )
}

export default TabelaCenaPage
