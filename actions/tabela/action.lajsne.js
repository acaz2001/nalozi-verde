"use server"

import { revalidatePath } from "next/cache"
import dbConnect from "../../lib/db"
import { NextResponse } from "next/server"
import Lajsne from "../../lib/models/Lajsne";
import { redirect } from "next/dist/server/api-utils";


export async function getTabelaLajsne() {
  try {
    await dbConnect()
    const nalozi = await Lajsne.find()
    return NextResponse.json((nalozi),{ message: "Svi podaci iz tabela sa lajsnama je uspesno dobije."}, {status: 200})
  
  }
  catch(error) {
      console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: "Greska pri dobijanju Lajsna za tabele." }, { status: 500 });
  }
}

export async function updatePoljeZaLajsneTabela(id,data) { //update polje na primer oznaka ili cena
  
  try {
    await dbConnect()
    await Lajsne.findByIdAndUpdate(id, data,{ returnDocument: 'after' })
    revalidatePath("/tabela-cena", "page")
    // return NextResponse.json((nalozi), { message: `Podaci polja uspesno azurirani.`}, {status: 200})
  
  }
  catch(error) {
      console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: `Podaci nisu uspesno azurirani.` }, { status: 500 });
  }
}

export async function deleteKolonaLajnseTabele(id) {
  try {
        await dbConnect();
        await Lajsne.findByIdAndDelete(id);
        revalidatePath("/tabela-cena")
        return NextResponse.json({ message: "Tabela deleted" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting task:", error);
        return NextResponse.json({ error: "Failed to delete task" }, { status: 500 });
    }
}