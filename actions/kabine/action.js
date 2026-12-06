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