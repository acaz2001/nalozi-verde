"use server"

import { revalidatePath } from "next/cache"
import dbConnect from "../../lib/db"
import { NextResponse } from "next/server"
import Beleska from "../../lib/models/Beleska";
import { redirect } from "next/dist/server/api-utils";


export async function getSveBeleske() {
  try {
    await dbConnect()
    const nalozi = await Beleska.find()
    return NextResponse.json((nalozi),{ message: "Svi podaci iz tabela sa lajsnama je uspesno dobije."}, {status: 200})
  
  }
  catch(error) {
      console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: "Greska pri dobijanju Lajsna za tabele." }, { status: 500 });
  }
}