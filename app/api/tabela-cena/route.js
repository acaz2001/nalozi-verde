import { revalidatePath } from "next/cache"
import dbConnect from "../../../lib/db"
import Proizvodi from "../../../lib/models/Proizvodi"
import { NextResponse } from "next/server"

export const revalidate = 60; 

export async function POST(request) {
  try {
    await dbConnect();
    const newTask = await request.json();
    const task = await Proizvodi.create(newTask);
    revalidatePath("/tabela-cena", "page" );
    return NextResponse.json({data:task},{status:201})
  } catch(err) {
    console.log(err)
  }
}

