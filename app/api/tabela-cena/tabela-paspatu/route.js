import { revalidatePath } from "next/cache"
import dbConnect from "../../../../lib/db";
import Paspatu from "../../../../lib/models/Paspatu"
import { NextResponse } from "next/server"

export const revalidate = 60; 


export async function GET() {
  await dbConnect()
  const nalozi = await Paspatu.find()
  return NextResponse.json(nalozi)
  
}


export async function POST(request) {
  try {
    await dbConnect();
    const newTask = await request.json();
    const task = await Paspatu.create(newTask);
    revalidatePath("/tabela-cena", "page" );
    return NextResponse.json({data:task},{status:201, message: "Uspesno napraljena lajsna."})
  } catch(err) {
        return NextResponse.json({ error: "Greska pri pravljenju novog paspatua" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    await dbConnect()
    const data = await req.json();
    await Paspatu.findByIdAndUpdate(data._id, data,{ returnDocument: 'after' })
    revalidatePath("/tabela-cena", "page")
    return NextResponse.json({ message: `Podaci polja uspesno azurirani.`}, {status: 200})
  
  }
  catch(error) {
      console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: `Podaci nisu uspesno azurirani.` }, { status: 500 });
  }
}
