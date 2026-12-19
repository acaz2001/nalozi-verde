"use server"
import { revalidatePath } from "next/cache";
import dbConnect from "../../lib/db";
import Proizvodi from "../../lib/models/Proizvodi"
import { NextResponse } from "next/server";

export async function getProizvodiZaTabele() {
  try {
    await dbConnect()
    const nalozi = await Proizvodi.find()
    return NextResponse.json((nalozi),{ message: "Podaci proizvoda za tabele uspesno dobijen."}, {status: 200})
  
  }
  catch(error) {
      console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: "Greska pri dobijanju Proizvoda za tabele." }, { status: 500 });
  }
}

export async function updateProizvodaTabela(id,data) {
  console.log("SERVER DATA", data);
  console.log("SERVER ID", id);
  
  try {
    await dbConnect()
    const nalozi = await Proizvodi.findByIdAndUpdate(id, data,{ returnDocument: 'after' })
    revalidatePath("/tabela-cena")
    return NextResponse.json((nalozi),{ message: "Podaci proizvoda uspesno azurirani."}, {status: 200})
  
  }
  catch(error) {
      console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: "Podaci proizvoda nisu uspesno azurirani." }, { status: 500 });
  }
}


export async function deleteKolonaTabele(id) {
  try {
        await dbConnect();
        await Proizvodi.findByIdAndDelete(id);
        revalidatePath("/tabela-cena")
        return NextResponse.json({ message: "Tabela deleted" }, { status: 200 });
    } catch (error) {
        console.error("Error deleting task:", error);
        return NextResponse.json({ error: "Failed to delete task" }, { status: 500 });
    }
}

export async function updateCeleKolekcije() {

}


