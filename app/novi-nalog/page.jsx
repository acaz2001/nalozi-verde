import React from 'react'
import {FormProviderCreateCourse} from '../../components/forms/forms' 
import {NoviNalog2} from '../../components/forms/NoviNalogForma2'
import { fetchKlijenti } from '../../actions/action'
import { getProizvodiZaTabele } from '@/actions/tabela/action'
import { getTabelaLajsne } from '@/actions/tabela/action.lajsne'
import { getTabelaPaspatu } from '@/actions/tabela/action.paspatu'

export const dynamic = 'force-dynamic'

async function getKlijenti() {
  const res = await fetchKlijenti();
  return res.json();
}

async function getLajsnePodaci() {
  const res = await getTabelaLajsne();
  return res.json();
}

async function getPaspatuPodaci() {
  const res = await getTabelaPaspatu();
  return res.json();
}

async function fetchProizvodiZaTabele(params) {
  const res = await getProizvodiZaTabele();
  return res.json();
}


async function NoviNalogPage() {
  const klijenti = await getKlijenti(); // klijenti je array of objects
  const podaciTabele = await fetchProizvodiZaTabele();
  const podaciLajsneTabela = await getLajsnePodaci();
  const podaciPaspatuTabela = await getPaspatuPodaci();

  console.log("Novi nalog test:", podaciTabele);
  

  return (
    <div className='w-full'>
      <div className='max-w-[1650px] mx-auto'>
        <FormProviderCreateCourse>
          <div className='px-5'>
            
            <NoviNalog2 klijenti={klijenti} podaciTabele={podaciTabele} podaciLajsneTabela={podaciLajsneTabela} podaciPaspatuTabela={podaciPaspatuTabela}/>
          </div>
        
      </FormProviderCreateCourse>

      </div>

    
      
    </div>
  )
}

export default NoviNalogPage
