import React from "react"
import Kalendar2 from "../../components/Kalendar2"
import Search from "../../components/Search"
import NalogMain from "../../components/NalogMain"
import { sviNaloziPoMesecu } from "@/actions/action"

// async function getPosts() {
//   const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}api/nalozi`, {method:"GET"});
//   console.log("DS:", res);
  
//   return res.json();
// }


export default async function Nalozi(props) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query;
  const query2 = searchParams?.pretraga;
  //const currentPage = Number(searchParams?.page) || 1;

  async function fetchSviNaloziPoMesecu() {
    const res = await sviNaloziPoMesecu(query);
    return res.json();
  }

    // const nalozi =  await getPosts(); // nalozi je array of objects
    const nalozi = await fetchSviNaloziPoMesecu()

    // console.log("searchParams"+ searchParams)

  return (
        <div>
            <div className="max-w-[1650px] mx-auto">
                <div className="flex flex-row justify-between md:p-5 p-5 items-end md:gap-5 gap-5">
                <div className="flex flex-col items-start gap-2.5 z-50 w-full">
                    <label htmlFor="name">Pretraži nalog:</label>
                        <Search placeholder={"Pretraži nalog po imeni ili br. telefona..."} />

                    
                </div>
   
                    <Kalendar2 />
       
                </div>
                

                    <div className="px-5">
                        <NalogMain nalozi={nalozi} query={query} query2={query2}/>
                    </div>
                
            </div>
        </div>
  )
}

