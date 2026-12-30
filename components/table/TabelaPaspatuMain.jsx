'use client'
import React, { useEffect, useState, useRef } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { Ellipsis, Grip } from 'lucide-react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { updatePoljeZaPaspatuTabela, deleteKolonaPaspatuTabele } from '@/actions/tabela/action.paspatu'
import { updateProizvodaTabela, deleteKolonaTabele } from '@/actions/tabela/action'
import { toast } from 'sonner'
import '../../app/globals.css'
import _ from "lodash"
import { useRouter } from 'next/navigation'
import { use } from 'react'


function TabelaPaspatuMain({podaci}) {
    const podaciTabele = use(podaci);


  const router = useRouter();
  
  const izabraniIdTabele = podaciTabele.map((el,index) => podaciTabele[index]);
  
  const podaci2 = _.chunk(podaciTabele, 4);

  const [data,setData] = useState(izabraniIdTabele[0]);
  const [promeniStanje, setPromeniStanje] = useState(false)
  const [watchIndex, setWatchIndex] = useState("")
  const [items, setItems] = useState(podaci2);
  const [draggingItem, setDraggingItem] = useState(null); // storing the dragged item as an index
  const [newItemName, setNewItemName] = useState('')
  const [newItemImage, setNewItemImage] = useState('')
  const ref = useRef(podaciTabele)
  
  console.log("podaci2", data)
  console.log('ref',ref.current);
  console.log("watchIndex", watchIndex);
  

  
  

  const handleUpdateProizvodaTabela = async(id,data) => {
    await updatePoljeZaPaspatuTabela(id,data);
  }
  

  const handlePromene = function(index) {
    setPromeniStanje((prev) => !prev)
    const id = podaciTabele.find((el) => el._id === index)
    setData(id);
    // setWatchIndex(index)
  }


  const handleSubmitForm = async (data) =>  {
      
    const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}api/tabela-cena/tabela-paspatu`, 
      {
        method: "PUT",
        body: JSON.stringify(data),
        headers: {
            "Content-Type": "application/json"
        }
        
      }
    )
      // handleUpdateProizvodaTabela(id,data);
      setPromeniStanje((prev) => !prev);  
      const result = await res.json();
          if (!res.ok) {
          // response status is not 2xx
          alert("Submitting form failed!");
          return;
          }
          
          //setValue("cena", ukupnaCenaKabine)
          toast("Podesavanje sačuvano.", { position: "bottom-right" });
          //revalidatePath('/tus-kabine-nalozi')
          //form.reset()
          //console.log("DATAS JE:" + obj)
  }

  async function handleDeleteKolonaTabele (id) {
      await deleteKolonaPaspatuTabele(id);
  }

  const handleDragStart = (e, item) => {
        setDraggingItem(item );
        e.dataTransfer.setData('text/plain', '');
    };

    const handleDragEnd = () => {
        setDraggingItem(null);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e, targetItem) => {
        if (!draggingItem) return;

        const currentIndex = items.indexOf(draggingItem);
        const targetIndex = items.indexOf(targetItem);

        if (currentIndex !== -1 && targetIndex !== -1) {
            items.splice(currentIndex, 1);
            items.splice(targetIndex, 0, draggingItem);
            setItems( items );
        }
    };

    const handleNameChange = (e) => {
        setNewItemImage( e.target.value );
    };

    const handleImageChange = (e) => {
        setNewItemImage({ newItemImage: e.target.value });
    };

    const addNewItem = () => {
        
        // Generate a unique ID for the new item
        const newItemId = 
            Math.max(...items.map((item) => item.id)) + 1;
        const newItem = {
            id: newItemId,
            name: newItemName,
            image: newItemImage,
        };

        // Add the new item to the state
        setItems([...items,newItem]),
        setNewItemName(''),// Clear the input fields
        setNewItemImage('')
    };
  
    useEffect(() => {

    })

  return (
    <Table className='flex flex-col rounded-sm'>
      <TableHeader className='w-full'>
        <TableRow className='flex flex-row justify-between w-full bg-gray-100 rounded-t-lg p-3'>
          <TableHead className='md:w-[458px] md:max-w-[460px] md:min-w-[232px] p-0'>Oznaka i cena</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className='grid grid-cols-3 grid-rows-auto gap-4 rounded-b-lg border-x border-b border-gray-600/40 bg-transparent overflow-hidden '>
        {items.map((invoice, index) => (
            <TableRow draggable='true' 
            key={invoice._id} 
            onDragStart={(e) => handleDragStart(e,invoice)}  
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, invoice)}
            className={` item ${invoice === draggingItem ? 'dragging' : ''}  border-r border-gray-600/40  w-full justify-between `}>

              {invoice.map((s, sIndex) => 
                  <TableCell key={s._id} className='bg-white m-5 whitespace-normal flex flex-row justify-between border-gray-600/40 border-b'> {/*usluga */}
                  {promeniStanje && s._id === watchIndex ? 
                      <TableCell className='p-0'>
                      {s.oznaka}:
                        <span>
                          <Input
                            type="text"
                            name={s.oznaka}
                            value={
                              data?.oznaka ?? ''
                            }
                            onChange={(e) => {
                              
                              const value = e.target.value;

                              setData((prev) => ({
                                ...prev,
                                oznaka: value
                              }));
                            }}
                          />
                          {/* // onChange={(e) => {handleTestFunction(e.target.value)}}/> */}
                        </span>
                        <span>
                          <Input
                            type="number"
                            name={s.cena}
                            value={
                              data?.cena ?? ''
                            }
                            onChange={(e) => {
                              
                              const value = e.target.value;

                              setData((prev) => ({
                                ...prev,
                                cena: parseInt(value)
                              }));
                            }}
                          />
                          {/* // onChange={(e) => {handleTestFunction(e.target.value)}}/> */}
                        </span>
                      </TableCell>
                    :
                      <TableCell className='p-0 '>
                        <p>{s.oznaka}: <span className='text-lg'>{s.cena} rsd</span></p>
                      </TableCell>
                      
                    }
                    
                    <TableCell className="">
                    <DropdownMenu>
                      <DropdownMenuTrigger render={<Ellipsis size={18} className='cursor-pointer hover:bg-gray-400/20 duration-300 transition-all rounded-2xl' variant="outline" onClick={() => setWatchIndex(s._id)}/>}>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuGroup>
                          <DropdownMenuItem onClick={() => handlePromene(s._id)}>
                            Promeni polje
                          </DropdownMenuItem>
                          <DropdownMenuItem variant='destructive' 
                          onClick={() => toast("Da li ste sigurni da hoćeda da obrišete proizvod.",

                            {
                              action: {
                                label: "Potvrdi brisanje",
                                onClick: () => deleteKolonaPaspatuTabele(s._id)
                              },
                              style: {color: "white"}

                            
                            },
                          )}>
                            Obriši polje
                          </DropdownMenuItem>
                        </DropdownMenuGroup>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    
                    {promeniStanje && s._id === watchIndex ? 
                      <div className='flex flex-col gap-3'>
                        <Button variant={'secondary'} className={'cursor-pointer'} 
                        onClick={()=> handleSubmitForm(data)}>
                          Sačuvaj
                        </Button>
                        <Button variant={'destructive'} className={'cursor-pointer'} onClick={() => setPromeniStanje((prev) => !prev)}>
                          Otkaži
                        </Button>
                      </div>
                    : null}

                    
                   </TableCell>
                  </TableCell>
              
              )}





                

                
            </TableRow>
            
        ))}
      </TableBody>
      {/* <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">$2,500.00</TableCell>
        </TableRow>
      </TableFooter> */}
    </Table> 
  )
}


export default TabelaPaspatuMain


