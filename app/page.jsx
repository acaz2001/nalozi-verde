import { Naslov} from "../components/typography/Kontent"
// import { PDFViewer } from "@react-pdf/renderer";
// import MyDocument from "../components/pdf/MyDocument"
import {getNaloziUkupnaZaradaZaMesec,getNaloziPoMesecima,ukupanBrojNeUradjenihNalogaPoMesecu, ukupanBrojNalogaPoMesecu, sviNaloziPoMesecu, getNaloziLength,getCenaSvihNalogaPoMesecu} from "../actions/action"
import { unstable_cache } from "next/cache";
import { ukupanBrojKabinaPoMesecu } from "@/actions/kabine/action";
import {LayoutDashboard, ClipboardList, CalendarDays, ChartNoAxesColumn} from 'lucide-react'
import HomeDashboard from "../components/dashboard/HomeDashboard"
import moment from "moment";

const test = {
  ime: 'Aca Zivkovic',
  brojTelefona: '0603170707',
  datum: 'novembar 28 2026',
  proizvod: [
    {
      imeProizvoda: 'Flot 4mm',
      obradaProizvoda: 'Kp obrada',
      sirinaProizvoda: 200,
      duzinaProizvoda: 200,
      uslugaProizvoda: 'Montaza u radnji',
      brojKomadaProizvoda: 3,
      cena: 15000,
      _id: 15456415  
    },
    {
      imeProizvoda: 'Flot 4mm',
      obradaProizvoda: 'Kp obrada',
      sirinaProizvoda: 200,
      duzinaProizvoda: 200,
      uslugaProizvoda: 'Montaza u radnji',
      brojKomadaProizvoda: 3,
      cena: 15000,
      _id: 15456415  
    },
    {
      imeProizvoda: 'Flot 4mm',
      obradaProizvoda: 'Kp obrada',
      sirinaProizvoda: 110,
      duzinaProizvoda: 110,
      uslugaProizvoda: 'Montaza u radnji',
      brojKomadaProizvoda: 3,
      cena: 3000,
      _id: 15456415  
    },
  ],
  ram: [
    {
      staklo: "ogledalo4mm",
      sifraRama: "720-55",
      sirina: 100,
      duzina: 100,
      paspatuBoja: "nema",
      cenaRama: 8450
    }
  ],
  ukupnaCena: 15000,
  _id: 'p65j465jk456'

}

// async function fetchNaloziPoMesecima() {
//   const res = await getNaloziPoMesecima();
//   return res.json();
// }


// async function fetchSviNaloziPoMesecu() {
//   const res = await sviNaloziPoMesecu('decembar');
//   return res.json();
// }

moment.locale('sr')
let date = moment();
// let datum = date.format("MMMM DD YYYY")
let mesec = date.format("MMMM")

async function fetchBrojNalozaZaMesec (mesec) {
  const res = await ukupanBrojNalogaPoMesecu(mesec);
  return res.json();
}

async function fetchNaloziLength (datum) {
  const res = await getNaloziLength(datum);
  return res.json();
}

async function fetchGetCenaSvihNalogaPoMesecu (datum) {
  const res = await getCenaSvihNalogaPoMesecu(datum);
  return res.json();
}

async function fetchUkupanBrojNeUradjenihNalogaPoMesecu (datum) {
  const res = await ukupanBrojNeUradjenihNalogaPoMesecu(datum);
  return res.json();
}

async function fetchUkupanBrojKabinaPoMesecu (datum) {
  const res = await ukupanBrojKabinaPoMesecu(datum);
  return res.json();
}

async function fetchGetNaloziUkupnaZaradaZaMesec (datum) {
  const res = await getNaloziUkupnaZaradaZaMesec(datum);
  return res.json();
}




export default async function Home() {
  const naloziPoMesecima = await fetchBrojNalozaZaMesec(mesec);
  const brojNeUradjenihNalogaZaMesec = await fetchUkupanBrojNeUradjenihNalogaPoMesecu(mesec);
  const brojKabinaNalogaPoMesecu = await fetchUkupanBrojKabinaPoMesecu(mesec);
  const cenaNalogaZaMesec = await fetchGetNaloziUkupnaZaradaZaMesec(mesec);
  const beleskePodaci = (await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}api/beleska`, {method:"GET"})).json();

  // const sviNaloziPoMesecu = unstable_cache(await fetchSviNaloziPoMesecu()) 


function round(value, precision) {
    var multiplier = Math.pow(10, precision || 0);
    return Math.round(value * multiplier) / multiplier;
}


  const januar = await fetchNaloziLength('januar');
  const februar = await fetchNaloziLength('februar');
  const mart = await fetchNaloziLength('mart');
  const april = await fetchNaloziLength('april');
  const maj = await fetchNaloziLength('maj');
  const jun = await fetchNaloziLength('jun');
  const jul = await fetchNaloziLength('jul');
  const avgust = await fetchNaloziLength('avgust');
  const septembar = await fetchNaloziLength('septembar');
  const oktobar = await fetchNaloziLength('oktobar');
  const novembar = await fetchNaloziLength('novembar');
  const decembar = await fetchNaloziLength('decembar');




  //cene za mesec
  const cenaJanuar = await fetchGetCenaSvihNalogaPoMesecu('januar');
  const cenaFebruar = await fetchGetCenaSvihNalogaPoMesecu('februar');
  const cenaMart = await fetchGetCenaSvihNalogaPoMesecu('mart');
  const cenaApril = await fetchGetCenaSvihNalogaPoMesecu('april');
  const cenaMaj = await fetchGetCenaSvihNalogaPoMesecu('maj');
  const cenaJun = await fetchGetCenaSvihNalogaPoMesecu('jun');
  const cenaJul = await fetchGetCenaSvihNalogaPoMesecu('jul');
  const cenaAvgust = await fetchGetCenaSvihNalogaPoMesecu('avgust');
  const cenaSeptembar = await fetchGetCenaSvihNalogaPoMesecu('septembar');
  const cenaOktobar = await fetchGetCenaSvihNalogaPoMesecu('oktobar');
  const cenaNovembar = await fetchGetCenaSvihNalogaPoMesecu('novembar');
  const cenaDecembar = await fetchGetCenaSvihNalogaPoMesecu('decembar');


  let data = [
    {date: "Januar", brojNaloga: januar, cenaNaloga: round(cenaJanuar,1)},
    {date: "Februar", brojNaloga: februar, cenaNaloga: round(cenaFebruar,1)},
    {date: "Mart", brojNaloga: mart, cenaNaloga: round(cenaMart,1)},
    {date: "April", brojNaloga: april, cenaNaloga: round(cenaApril,1)},
    {date: "Maj", brojNaloga: maj, cenaNaloga: round(cenaMaj,1)},
    {date: "Jun", brojNaloga: jun, cenaNaloga: round(cenaJun,1)},
    {date: "Jul", brojNaloga: jul, cenaNaloga: round(cenaJul,1)},
    {date: "Avgust", brojNaloga: avgust, cenaNaloga: round(cenaAvgust,1)},
    {date: "Septembar", brojNaloga: septembar, cenaNaloga: round(cenaSeptembar,1)},
    {date: "Oktobar", brojNaloga: oktobar, cenaNaloga: round(cenaOktobar,1)},
    {date: "Novembar", brojNaloga: novembar, cenaNaloga: round(cenaNovembar, 1)},
    {date: "Decembar", brojNaloga: decembar, cenaNaloga: round(cenaDecembar, 1)},
  ]

  

  console.log("getNaloziLength", await beleskePodaci );
  



  


  return (
    <div className="flex flex-col items-center justify-center  font-sans ">
      <main className="w-full max-w-[1850px] mx-auto px-10">
        <HomeDashboard data={data} mesec={mesec} brojNalogaZaOvajMesec={naloziPoMesecima} brojNeUradjenihNalogaZaMesec={brojNeUradjenihNalogaZaMesec}
        brojKabinaNalogaPoMesecu={brojKabinaNalogaPoMesecu} cenaNalogaZaMesec={round(cenaNalogaZaMesec)}
        beleskePodaci={await beleskePodaci}/>
      </main>
      
      
    </div>
  );
}

