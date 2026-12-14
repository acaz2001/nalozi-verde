import React from 'react'
import { getKlijentId, getSviNaloziZaKlijenta } from '../../../actions/action'
import KlijentCard from '../../../components/klijenti/KlijentCard';
import KlijentMain from '../../../components/klijenti/KlijentMain';


async function klijentId(id) {
    const res = await getKlijentId(id)
    return res.json()
}

// async function getPosts() {
//   const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}api/nalozi`, {method:"GET"});
//   console.log("DS:", res);
  
//   return res.json();
// }
// async function getPostsKabine() {
//   const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}api/tus-kabine-nalozi`, {method:"GET"});
//   return res.json();
// } 




async function KlijentiDynamicPage({params, searchParams}) {
    const { id } = await params;
    const {query} = await searchParams;

    
    

  async function fetchNaloziZaKlijenta() {
    const res = await getSviNaloziZaKlijenta(query, id)
    return res.json()
  }

  const fecovaniNaloziZaKlijenta = await fetchNaloziZaKlijenta();

  console.log('searchParams',fecovaniNaloziZaKlijenta);
    
  const klijent = await klijentId(id) // klijenti je objekat odredjenog id-a

  // const naloziSvi = await getPosts(); // nalozi je array of objects
  // const nalozi = naloziSvi.filter((nalog) => nalog.ime === klijent.ime)
  
  // const kabineNaloziSvi = await getPostsKabine();
  // const kabineNalozi = kabineNaloziSvi.filter((nalog) => nalog.ime === klijent.ime)
  // console.log("PARAMS ID:",kabineNalozi.length + nalozi.length); 
  
  // let brojNaloga = kabineNalozi.length + nalozi.length;

  

  return (
    <div className='w-full'>
      <div className='max-w-[1650px] mx-auto px-10 flex flex-col'>
        <KlijentCard klijent={klijent} ceoObjekat={true} brojNaloga={fecovaniNaloziZaKlijenta.length} ukupanBrojNaloga={true} />
        <section>
          <KlijentMain klijentNalozi={fecovaniNaloziZaKlijenta[0].nalozi} kabineNalozi={fecovaniNaloziZaKlijenta[1].kabineNalozi}/>
        </section>
        
      </div>
    </div>
  )
}

export default KlijentiDynamicPage
