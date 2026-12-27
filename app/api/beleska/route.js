import { NextResponse } from "next/server";
import dbConnect from "../../../lib/db";
import Beleska from "../../../lib/models/Beleska";
import { revalidatePath } from "next/cache";


export async function GET() {
  await dbConnect()
  const nalozi = await Beleska.find()
  return NextResponse.json(nalozi)
}


export async function POST(request) {
  try {
    await dbConnect()
    const newTask = await request.json()
    const task = await Beleska.create(newTask)
    revalidatePath('/')
    // console.log("NALOZI Task:",task)
    return NextResponse.json({data:task},{status:201})
  } catch(err) {
    
  }
}