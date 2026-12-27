"use client"
import React, { useState } from 'react'
import { Card } from '../ui/card'
import { Ellipsis, Plus } from 'lucide-react'
import { PencilIcon, ShareIcon, TrashIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'


function BeleskeCardInfo({podaci}) { //podaci je objekat!
  const [editable, setEditable] = useState(false);
  const [showAlertDialog, setshowAlertDialog] = useState(false);

  console.log("editable", editable);
  

  return (
    <Card className='bg-gray-500/5 w-full max-w-[500px] px-3 flex flex-col gap-3 h-full bg-gradient-to-b from-slate-100 to-green-500/30'>
      <header className=' w-full flex flex-row justify-between py-2'>
        <h1 className='text-[12px] text-gray-500 italic'>{podaci.datum}</h1>
        <div className='flex flex-row gap-3'> 
          <PencilIcon size={16} onClick={() => setEditable((prev) => !prev)} className='cursor-pointer'/>

          <AlertDialog>
          <AlertDialogTrigger
              render={<TrashIcon size={16} className='cursor-pointer text-red-500 font-medium'/>}
            />
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Da li ste sigurni da hoćete da izbrišete belešku.</AlertDialogTitle>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className={"cursor-pointer"}>Otkaži</AlertDialogCancel>
                <AlertDialogAction variant={"destructive"} className={"cursor-pointer"}>Obriši</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </header>
      {!editable ? 
        <main className='flex flex-col gap-3 bg-amber-400 rounded-xl p-7 bg-white text-black'>
          <h1 className='text-3xl font-bold '>
              {podaci.naslov}
          </h1>
          <div>
            <p>{podaci.tekst}</p>
          </div>
        </main>
        :
        <main className='flex flex-col gap-3 bg-amber-400 rounded-xl p-7 bg-white text-black w-full'>
          <Input name='test' value={"Restaurant to visit"}/>
          <div>
          <Textarea name='test2' value={"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto temporibus voluptatibus fugiat qui debitis, veniam natus quo reiciendis ipsa asperiores sequi saepe earum illo in dicta provident culpa, fugit consequuntur?"}/>
          </div>
        </main>
      }
      {editable && 
        <footer className='flex flex-row gap-2'>
          <Button className={"cursor-pointer"}>
            Sačuvaj
          </Button>
          <Button onClick={() => setEditable(false)} variant={"destructive"} className={"cursor-pointer"}>
            Otkaži
          </Button>
        </footer>
      }
      
    </Card>
  )
}

export default BeleskeCardInfo
