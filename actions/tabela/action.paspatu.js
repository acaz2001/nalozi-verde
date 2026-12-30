"use server"

import { revalidatePath } from "next/cache"
import dbConnect from "../../lib/db"
import { NextResponse } from "next/server"
import Paspatu from "../../lib/models/Paspatu";
import { redirect } from "next/dist/server/api-utils";


export async function getTabelaPaspatu() {
  try {
    await dbConnect()
    const nalozi = await Paspatu.find()
    return NextResponse.json((nalozi),{ message: "Svi podaci iz tabela sa lajsnama je uspesno dobije."}, {status: 200})
  
  }
  catch(error) {
      console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: "Greska pri dobijanju Lajsna za tabele." }, { status: 500 });
  }
}

export async function updatePoljeZaPaspatuTabela(id,data) { //update polje na primer oznaka ili cena
  
  try {
    await dbConnect()
    await Paspatu.findByIdAndUpdate(id, data,{ returnDocument: 'after' })
    revalidatePath("/tabela-cena", "page")
    // return NextResponse.json((nalozi), { message: `Podaci polja uspesno azurirani.`}, {status: 200})
  
  }
  catch(error) {
      console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: `Podaci nisu uspesno azurirani.` }, { status: 500 });
  }
}

export async function deleteKolonaPaspatuTabele(id) {
  try {
        await dbConnect();
        await Paspatu.findByIdAndDelete(id);
        revalidatePath("/tabela-cena")
        return NextResponse.json({ message: "Tabela deleted" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting task:", error);
        return NextResponse.json({ error: "Failed to delete task" }, { status: 500 });
    }
}