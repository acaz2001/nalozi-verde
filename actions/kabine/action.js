"use server"
import { revalidatePath } from 'next/cache'
import { NextResponse } from "next/server";
import KabineNalozi from "../../lib/models/KabineNalozi";
import dbConnect from "../../lib/db";
import 'moment/locale/sr';
import { cacheLife } from 'next/cache';

export async function kabineNaloziPromenaPlacanjaPlaceno(id) {
  try {
    await dbConnect();
    await KabineNalozi.findByIdAndUpdate(id,{placeno: "true"})
    revalidatePath('/tus-kabine-nalozi')
    return NextResponse.json({ message: `Uspesno placen nalog ${id}` }, { status: 200 });

  }

  catch(error) {
      // console.error("Error updating task:", error);
      return NextResponse.json({ error: `Greska pri placanju naloga ${id}` }, { status: 500 });
    }
  
}

export async function kabineNaloziPromenaPlacanjaNijePlaceno(id) {
  try {
    await dbConnect();
    await KabineNalozi.findByIdAndUpdate(id,{placeno: "false"})
    revalidatePath('/tus-kabine-nalozi')
    return NextResponse.json({ message: `Uspesno promenjeno placanje naloga ${id}` }, { status: 200 });

  }

  catch(error) {
      // console.error("Error updating task:", error);
      return NextResponse.json({ error: `Greska pri promeni placanja naloga ${id}` }, { status: 500 });
    }
  
}

export async function sviKabineNaloziPoMesecu(mesecArg) {

  try {
    await dbConnect();
    let regex = new RegExp(mesecArg,"i");
    const nalozi = await KabineNalozi.find({datum: regex}).sort({ datum: -1});

    return NextResponse.json(nalozi,{ message: "sviKabineNaloziPoMesecu uspesno"}, {status: 200})
  }
  catch(error) {
    console.log(`Error pri trezenju naloga po mesecu ${mesecArg}`);
    return NextResponse.json({ error: `Error pri trezenju naloga po mesecu ${mesecArg}` }, { status: 500 });
    
  }
  
}

export async function kabineNaloziPoMesecimaUradjeniNalozi(mesecArg) {

  try {
    await dbConnect();
    let regex = new RegExp(mesecArg,"i");
    const nalozi = await KabineNalozi.find({stanjeNaloga: 'uradjen', datum: regex}).sort({ datum: -1});

    return NextResponse.json(nalozi,{ message: "kabineNaloziPoMesecimaUradjeniNalozi uspesno"}, {status: 200})
  }
  catch(error) {
    console.log(`Error pri trezenju naloga po mesecu ${mesecArg}`);
    return NextResponse.json({ error: `Error pri trezenju naloga po mesecu ${mesecArg}` }, { status: 500 });
    
  }
  
}

export async function ukupanBrojKabinaPoMesecu(mesecArg) {  // pr. decembar - 15 , vraca lengt od naloga za taj mesec

  try {
    await dbConnect();
    let regex = new RegExp(mesecArg,"i");
    const nalozi = await KabineNalozi.countDocuments({datum: regex});

    return NextResponse.json(nalozi,{ message: "ukupanBrojKabinaPoMesecu uspesno"}, {status: 200})
  }
  catch(error) {
    return NextResponse.json({ error: `Error ukupanBrojKabinaPoMesecu pri trezenju naloga po mesecu ${mesecArg}` }, { status: 500 });
    
  }
  
}