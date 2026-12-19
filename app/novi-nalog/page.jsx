import React from 'react'
import {FormProviderCreateCourse} from '../../components/forms/forms' 
import {NoviNalog2} from '../../components/forms/NoviNalogForma2'
import { fetchKlijenti } from '../../actions/action'
import { getProizvodiZaTabele } from '@/actions/tabela/action'

export const dynamic = 'force-dynamic'

async function getKlijenti() {
  const res = await fetchKlijenti();
  return res.json();
}

async function fetchProizvodiZaTabele(params) {
  const res = await getProizvodiZaTabele();
  return res.json();
}


async function NoviNalogPage() {
  const klijenti = await getKlijenti(); // klijenti je array of objects
  const podaciTabele = await fetchProizvodiZaTabele();

  console.log("Novi nalog test:", podaciTabele);
  

  return (
    <div className='w-full'>
      <div className='max-w-[1650px] mx-auto'>
        <FormProviderCreateCourse>
          <div className='px-5'>
            
            <NoviNalog2 klijenti={klijenti} podaciTabele={podaciTabele}/>
          </div>
        
      </FormProviderCreateCourse>

      </div>

    
      
    </div>
  )
}

export default NoviNalogPage
