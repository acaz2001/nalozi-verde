import { revalidatePath } from "next/cache"
import dbConnect from "../../../../lib/db";
import Lajsne from "../../../../lib/models/Lajsne"
import { NextResponse } from "next/server"

export const revalidate = 60; 

export async function POST(request) {
  try {
    await dbConnect();
    const newTask = await request.json();
    const task = await Lajsne.create(newTask);
    revalidatePath("/tabela-cena", "page" );
    return NextResponse.json({data:task},{status:201, message: "Uspesno napraljena lajnsa."})
  } catch(err) {
        return NextResponse.json({ error: "Greska pri pravljenju nove lajsne" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    await dbConnect()
    const data = await req.json();
    await Lajsne.findByIdAndUpdate(data._id, data,{ returnDocument: 'after' })
    revalidatePath("/tabela-cena", "page")
    return NextResponse.json({ message: `Podaci polja uspesno azurirani.`}, {status: 200})
  
  }
  catch(error) {
      console.error("Error updating task getNaloziPoMesecima:", error);
      return NextResponse.json({ error: `Podaci nisu uspesno azurirani.` }, { status: 500 });
  }
}
