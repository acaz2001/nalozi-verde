"use server"
// import { promises as fs } from "fs";
//import { redirect } from "next/navigation";
//import { NextResponse } from "next/server";
// import path from "path";
//import { file } from "zod";
import { revalidatePath } from 'next/cache'
import { NextResponse } from "next/server";
import KabineNalozi from "../lib/models/KabineNalozi";
import Nalozi from "../lib/models/Nalozi";
import Klijent from "../lib/models/Klijent"
import dbConnect from "../lib/db";
import moment from 'moment'
import 'moment/locale/sr';
import { toast } from "sonner";
import { cacheLife } from 'next/cache';

moment.locale('sr')
let date = moment();
let datum = date.format("MMMM DD YYYY")
let mesec = date.format("MMMM")



// const filePath = path.join(process.cwd(), "data", "tusKabineNalozi.json");
// const fileData = await fs.readFile(filePath, "utf8");
// const nalozi = JSON.parse(fileData);

// const klijetiPath = path.join(process.cwd(), "data", "klijenti.json");
// const klijentiFileData = await fs.readFile(klijetiPath, "utf8");
// const klijenti = JSON.parse(klijentiFileData);


export async function promenaStanjaNaloga(id) {
    // id === 5
    try{

      await dbConnect();
      await KabineNalozi.findByIdAndUpdate(id,{stanjeNaloga: "uradjen"})
      revalidatePath('/tus-kabine-nalozi')
      
      return NextResponse.json({ message: "Task updated successfully" }, { status: 200 });

    } catch(error) {
      console.error("Error updating task:", error);
      return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
    }
    //const tacanNalogId = KabineNalozi.findById(id)
    //nalozi.find((nalog) => nalog.id == id);
    //const index = nalozi.findIndex((nalog) => nalog.id == id);
    
    

    // if (index !== -1) {
    // nalozi[index] = {
    //   ...nalozi[index],
    //   stanjeNaloga: 'uradjen'
    // };

    // //console.log("NOVI OBJEKAT:", {...nalozi[index], stanjeNaloga: 'uradjen'} );

    // await fs.writeFile(
    //   filePath,
    //   JSON.stringify(nalozi, null, 2)
    // );

    // //revalidatePath('/tus-kabine-nalozi')
    // //

    
  }


export async function promenaStanjaNalogaNijeUradjen(id) {
  try{

      await dbConnect();
      await KabineNalozi.findByIdAndUpdate(id,{stanjeNaloga: "nijeUradjen"})
      revalidatePath('/tus-kabine-nalozi')
      
      return NextResponse.json({ message: "Task updated successfully" }, { status: 200 });

    } catch(error) {
      console.error("Error updating task:", error);
      return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
    }
  //   // id === 5
  //   const tacanNalogId = nalozi.find((nalog) => nalog.id == id);
  //   const index = nalozi.findIndex((nalog) => nalog.id == id);

  //   if (index !== -1) {
  //   nalozi[index] = {
  //     ...nalozi[index],
  //     stanjeNaloga: 'nijeUradjen'
  //   };

  //   //console.log("NOVI OBJEKAT:", {...nalozi[index], stanjeNaloga: 'uradjen'} );

  //   await fs.writeFile(
  //     filePath,
  //     JSON.stringify(nalozi, null, 2)
  //   );

  //   //revalidatePath('/tus-kabine-nalozi')
  //   // revalidateTag('nalozi')

  //   return Response.json(nalozi[index], {
  //     status: 200
  //   });
    
  // }

  // return Response.json(
  //   { message: "Nalog nije pronađen" },
  //   { status: 404 }
  // );
    
}


//-------------NALOZI-------------------
export async function naloziPromenaStanjaNaloga(id) {
    try{

      await dbConnect();
      await Nalozi.findByIdAndUpdate(id,{stanjeNaloga: "uradjen"})
      revalidatePath('/nalozi')
      
      return NextResponse.json({ message: "Task updated successfully" }, { status: 200 });

    } catch(error) {
      console.error("Error updating task:", error);
      return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
    }
  }

export async function naloziPromenaStanjaNalogaNijeUradjen(id) {
  try{

      await dbConnect();
      await Nalozi.findByIdAndUpdate(id,{stanjeNaloga: "nijeUradjen"})
      // toast("Uspešno urađen nalog!")
      revalidatePath('/nalozi')
      
      return NextResponse.json({ message: "Task updated successfully" }, { status: 200 });

    } 
    catch(error) {
      // console.error("Error updating task:", error);
      return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
    }
}

export async function naloziPromenaPlacanjaPlaceno(id) {
  try {
    await dbConnect();
    await Nalozi.findByIdAndUpdate(id,{placeno: "true"})
    revalidatePath('/nalozi')
    return NextResponse.json({ message: `Uspesno placen nalog ${id}` }, { status: 200 });

  }

  catch(error) {
      // console.error("Error updating task:", error);
      return NextResponse.json({ error: `Greska pri placanju naloga ${id}` }, { status: 500 });
    }
  
}

export async function naloziPromenaPlacanjaNijePlaceno(id) {
  try {
    await dbConnect();
    await Nalozi.findByIdAndUpdate(id,{placeno: "false"})
    revalidatePath('/nalozi')
    return NextResponse.json({ message: `Uspesno promenjeno placanje naloga ${id}` }, { status: 200 });

  }

  catch(error) {
      // console.error("Error updating task:", error);
      return NextResponse.json({ error: `Greska pri promeni placanja naloga ${id}` }, { status: 500 });
    }
  
}

// Get naloge po mesecima iz baze
export async function getNaloziPoMesecima() {
  try {
    await dbConnect()
    let regex = new RegExp(mesec,"i");
    const nalozi = await Nalozi.find({datum: regex, stanjeNaloga: 'uradjen'}).sort({ datum: -1});
    const kabineNalozi = await KabineNalozi.find({datum: regex, stanjeNaloga: 'uradjen'}).sort({ datum: -1});
    // const array = ["a", "b", "c"]
    const sviNalozi = nalozi.concat(kabineNalozi)
  
    return NextResponse.json((sviNalozi),
     { message: "getNaloziPoMesecima uspesno"}, {status: 200})
  }
  catch(error) {
    console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: "Failed to update task getNaloziPoMesecima" }, { status: 500 });
  }
}

export async function sviNaloziPoMesecu(mesecArg) {

  try {
    await dbConnect();
    let regex = new RegExp(mesecArg,"i");
    const nalozi = await Nalozi.find({datum: regex}).sort({ datum: -1});

    return NextResponse.json(nalozi,{ message: "getNaloziPoMesecima uspesno"}, {status: 200})
  }
  catch(error) {
    console.log(`Error pri trezenju naloga po mesecu ${mesecArg}`);
    return NextResponse.json({ error: `Error pri trezenju naloga po mesecu ${mesecArg}` }, { status: 500 });
    
  }
  
}

export async function ukupanBrojNalogaPoMesecu(mesecArg) {  // pr. decembar - 15 , vraca lengt od naloga za taj mesec

  try {
    await dbConnect();
    let regex = new RegExp(mesecArg,"i");
    const nalozi = await Nalozi.countDocuments({datum: regex});

    return NextResponse.json(nalozi,{ message: "ukupanBrojNalogaPoMesecu uspesno"}, {status: 200})
  }
  catch(error) {
    return NextResponse.json({ error: `Error ukupanBrojNalogaPoMesecu pri trezenju naloga po mesecu ${mesecArg}` }, { status: 500 });
    
  }
  
}

export async function ukupanBrojNeUradjenihNalogaPoMesecu(mesecArg) {  // pr. decembar - 15 , vraca lengt od naloga koji nisu uradjeni za taj mesec

  try {
    await dbConnect();
    let regex = new RegExp(mesecArg,"i");
    const nalozi = await Nalozi.countDocuments({datum: regex, stanjeNaloga:"nijeUradjen"});

    return NextResponse.json(nalozi,{ message: "ukupanBrojNeUradjenihNalogaPoMesecu uspesno"}, {status: 200})
  }
  catch(error) {
    return NextResponse.json({ error: `Error ukupanBrojNeUradjenihNalogaPoMesecu pri trezenju naloga po mesecu ${mesecArg}` }, { status: 500 });
    
  }
  
}

export async function getNaloziLength(datum) {
  try{
    await dbConnect();
    let regex = new RegExp(datum,"i");
    const res = await Nalozi.countDocuments({datum: regex} );
    return NextResponse.json(res,{ message: "getNaloziLength uspesno"}, {status: 200})

  }
  catch(err) {
    return NextResponse.json({ error: `Error getNaloziLength pri trezenju naloga po mesecu ${datum}` }, { status: 500 });
    
  }
}

export async function getCenaSvihNalogaPoMesecu(datum) {
  try{
    await dbConnect();
    let regex = new RegExp(datum,"i");
    const res = await Nalozi.find({datum: regex} ).select('ukupnaCena');
    const cena = res.reduce((n,{ukupnaCena}) => n + ukupnaCena, 0)
    return NextResponse.json(cena,{ message: "getNaloziLength uspesno"}, {status: 200})

  }
  catch(err) {
    return NextResponse.json({ error: `Error getCenaSvihNalogaPoMesecu pri trezenju naloga po mesecu ${datum}` }, { status: 500 });
    
  }
}

export async function getNaloziUkupnaZaradaZaMesec(datum) {
  try{
    await dbConnect();
    let regex = new RegExp(datum,"i");
    const res = await Nalozi.find({datum: regex , placeno: true}).select('ukupnaCena');
    const cena = res.reduce((n,{ukupnaCena}) => n + ukupnaCena, 0)
    return NextResponse.json(cena,{ message: "getNaloziUkupnaZaradaZaMesec uspesno"}, {status: 200})

  }
  catch(err) {
    return NextResponse.json({ error: `Error getNaloziUkupnaZaradaZaMesec pri trezenju naloga po mesecu ${datum}` }, { status: 500 });
    
  }
}

export async function analitikaGodinePoMesecima() {
  function round(value, precision) {
    var multiplier = Math.pow(10, precision || 0);
    return Math.round(value * multiplier) / multiplier;
}

  const januar = await getNaloziLength('januar');
  const februar = await getNaloziLength('februar');
  const mart = await getNaloziLength('mart');
  const april = await getNaloziLength('april');
  const maj = await getNaloziLength('maj');
  const jun = await getNaloziLength('jun');
  const jul = await getNaloziLength('jul');
  const avgust = await getNaloziLength('avgust');
  const septembar = await getNaloziLength('septembar');
  const oktobar = await getNaloziLength('oktobar');
  const novembar = await getNaloziLength('novembar');
  const decembar = await getNaloziLength('decembar');

  const cenaJanuar = await getCenaSvihNalogaPoMesecu('januar');
  const cenaFebruar = await getCenaSvihNalogaPoMesecu('februar');
  const cenaMart = await getCenaSvihNalogaPoMesecu('mart');
  const cenaApril = await getCenaSvihNalogaPoMesecu('april');
  const cenaMaj = await getCenaSvihNalogaPoMesecu('maj');
  const cenaJun = await getCenaSvihNalogaPoMesecu('jun');
  const cenaJul = await getCenaSvihNalogaPoMesecu('jul');
  const cenaAvgust = await getCenaSvihNalogaPoMesecu('avgust');
  const cenaSeptembar = await getCenaSvihNalogaPoMesecu('septembar');
  const cenaOktobar = await getCenaSvihNalogaPoMesecu('oktobar');
  const cenaNovembar = await getCenaSvihNalogaPoMesecu('novembar');
  const cenaDecembar = await getCenaSvihNalogaPoMesecu('decembar');

  
  const data=  [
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

  return NextResponse.json(data,{ message: "Uspesno poslata analiza godine po mesecima"}, {status: 200})

}

//--------------KLIJENT------------------
export async function fetchKlijenti() {
  //console.log("SERVER KLIJENTI2:" ,NextResponse.json(klijenti));
  await dbConnect()
  const klijenti = await Klijent.find()
  return NextResponse.json(klijenti)
  
  
}

export async function getKlijentId(id){
  await dbConnect()
  const klijent = await Klijent.findById(id)
  return NextResponse.json(klijent)

}

export async function getSviNaloziZaKlijenta(query, id) {
  await dbConnect();

  let regex = new RegExp(query,"i");

  const klijent = await Klijent.findById(id || '');

  if (query) {
    try {
      
      const nalozi = await Nalozi.find({ime: klijent.ime, datum: regex}).sort({ datum: -1});
      const kabineNalozi = await KabineNalozi.find({ime: klijent.ime, datum: regex}).sort({ datum: -1});
      //const sviNalozi = nalozi.concat(kabineNalozi)

      return NextResponse.json([{nalozi},{kabineNalozi}],{ message: "getSviNaloziZaKlijenta uspesno"}, {status: 200})
    }
    catch(error) {
      return NextResponse.json({ error: `Error pri trezenju naloga za klijenta id: ${id}` }, { status: 500 });
    }
  }
  else {
    try {
      const nalozi = await Nalozi.find({ime: klijent.ime});
      const kabineNalozi = await KabineNalozi.find({ime: klijent.ime});
      // const sviNalozi = nalozi.concat(kabineNalozi)

      return NextResponse.json([{nalozi},{kabineNalozi}],{ message: "getSviNaloziZaKlijenta uspesno"}, {status: 200})
      // return NextResponse.json(['query ne postoji'])
    }
    catch(error) {
      return NextResponse.json({ error: `Error pri trezenju naloga za klijenta id: ${id}` }, { status: 500 });
    }
  }


  
}