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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu"
import { Ellipsis, Grip } from 'lucide-react'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { updateProizvodaTabela, deleteKolonaTabele } from '@/actions/tabela/action'
import { toast } from 'sonner'
import { useSegmentState } from 'next/dist/next-devtools/userspace/app/segment-explorer-node'
import '../../app/globals.css'


function TabelaCenaMain({podaci}) {
  const izabraniIdTabele = podaci.map((el,index) => podaci[index]);

  const [data,setData] = useState(izabraniIdTabele[0]);
  const [promeniStanje, setPromeniStanje] = useState(false)
  const [watchIndex, setWatchIndex] = useState(null)
  const [items, setItems] = useState(podaci);
  const [draggingItem, setDraggingItem] = useState(null); // storing the dragged item as an index
  const [newItemName, setNewItemName] = useState('')
  const [newItemImage, setNewItemImage] = useState('')
  const ref = useRef(podaci)

  console.log("items", items)
  console.log('ref',ref.current);
  

  const handleUpdateProizvodaTabela = async(id,data) => {
    await updateProizvodaTabela(id,data);
  }

  const handlePromene = function(index) {
    setPromeniStanje((prev) => !prev)
    setData(podaci[index]);
    setWatchIndex(index)
  }


  const handleSubmitForm = function(id,data) {
    handleUpdateProizvodaTabela(id,data);
    setPromeniStanje((prev) => !prev);
    console.log('handleSubmitForm',id, data);
    
  }

  async function handleDeleteKolonaTabele (id) {
      await deleteKolonaTabele(id);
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
          <TableHead className="md:w-[75px] md:min-w-[60px] md:max-w-[75px] p-0">Ime</TableHead>
          <TableHead className='md:w-[458px] md:max-w-[460px] md:min-w-[232px] p-0'>Obrade</TableHead>
          <TableHead className='md:w-[458px] md:max-w-[460px] md:min-w-[232px] p-0'>Usluga</TableHead>
          <TableHead className='md:w-[458px] md:max-w-[460px] md:min-w-[232px] p-0 '>Rupe</TableHead>
          <TableHead className="text-right w-[10%] ">Podesavanja</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody className='rounded-b-lg border-b border-gray-600/40 bg-transparent overflow-hidden'>
        {items.map((invoice, index) => (
            <TableRow draggable='true' 
            onDragStart={(e) => handleDragStart(e,invoice)}  
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, invoice)}
            key={invoice._id} 
            className={`item ${invoice === draggingItem ? 'dragging' : ''} border-y border-gray-600/40 flex flex-row w-full justify-between`}>
                {/*ime polja */}
                <TableCell className="text-clip relative font-medium text-wrap md:w-[75px] md:min-w-[60px] md:max-w-[75px] border-r border-gray-600/40 bg-gray-400/40">
                  {invoice.label}
                  <span className='absolute bottom-2 left-2 cursor-pointer'>
                    <Grip size={15}/>
                  </span>
                </TableCell> 

                <TableCell className='flex flex-col md:w-[458px] md:max-w-[460px] md:min-w-[232px] border-r border-gray-600/40'> {/*obrade */}
                  {invoice.obrade.map((obrada, obradaIndex) => (
                    <TableCell key={obrada._id}>
                      {/* // <TableCell>{`${obrada.ime}: ${obrada.cena}`}</TableCell> */}
                      {promeniStanje && index === watchIndex ? 
                        <TableCell className='p-0'>
                        {obrada.ime}:
                          <span>
                            <Input
                              type="number"
                              name={obrada.value}
                              value={
                                data?.obrade?.find((item) => item._id === obrada._id)?.cena
                                ?? obrada.cena
                              }
                              onChange={(e) => {
                                const value = e.target.value;

                                setData((prev) => ({
                                  ...prev,
                                  obrade: prev.obrade.map((item) =>
                                    item._id === obrada._id
                                      ? { ...item, cena: value === '' ? '' : Number(value) }
                                      : item
                                  ),
                                }));
                              }}
                            />
                            {/* // onChange={(e) => {handleTestFunction(e.target.value)}}/> */}
                          </span>
                        </TableCell>
                      :
                        <TableCell className='p-0 '>
                          {`${obrada.ime}: ${obrada.cena}`}
                        </TableCell>
                        
                      }
                    </TableCell>
                        
                    
                  ))}
                </TableCell>


                <TableCell className='whitespace-normal flex flex-col md:w-[458px] md:max-w-[460px] md:min-w-[232px] border-r border-gray-600/40'> {/*usluga */}
                  {invoice.uslugeProizvoda.map((usluga) => (
                    <TableCell key={usluga._id}>
                      {promeniStanje && index === watchIndex ? 
                        <TableCell className='p-0'>
                        {usluga.ime}:
                          <span>
                             <Input
                              type="number"
                              name={usluga.value}
                              value={
                                data?.uslugeProizvoda?.find((item) => item._id === usluga._id)?.cena
                                ?? usluga.cena
                              }
                              onChange={(e) => {
                                const value = e.target.value;

                                setData((prev) => ({
                                  ...prev,
                                  uslugeProizvoda: prev.uslugeProizvoda.map((item) =>
                                    item._id === usluga._id
                                      ? { ...item, cena: value === '' ? '' : Number(value) }
                                      : item
                                  ),
                                }));
                              }}
                            />
                          </span>
                        </TableCell>
                      :
                        <TableCell className='p-0'>{`${usluga.ime}: ${usluga.cena}`}</TableCell>
                        
                      }
                    </TableCell>
                  ))}
                </TableCell>


                <TableCell className='whitespace-normal flex flex-col md:w-[458px] md:max-w-[460px] md:min-w-[232px] border-r border-gray-600/40'> {/*rupe */}
                  {invoice.rupe.map((rupa) => (
                    <TableCell key={rupa._id}>
                      {promeniStanje && index === watchIndex ? 
                        <TableCell className='p-0'>
                        {rupa.label}:
                          <span>
                            <Input
                              type="number"
                              name={rupa.value}
                              value={
                                data?.rupe?.find((item) => item._id === rupa._id)?.cena
                                ?? rupa.cena
                              }
                              onChange={(e) => {
                                const value = e.target.value;

                                setData((prev) => ({
                                  ...prev,
                                  rupe: prev.rupe.map((item) =>
                                    item._id === rupa._id
                                      ? { ...item, cena: value === '' ? '' : Number(value) }
                                      : item
                                  ),
                                }));
                              }}
                            />
                          </span>
                        </TableCell>
                      :
                        <TableCell className='p-0'>{`${rupa.label || rupa.value}: ${rupa.cena}`}</TableCell>
                        
                      }
                    </TableCell>
                  ))}
                </TableCell>


                <TableCell className="text-right md:w-[95px] md:min-w-[90px] md:max-w-[95px] flex flex-col justify-between items-end border-r border-gray-600/40">
                  <DropdownMenu>
                    <DropdownMenuTrigger render={<Ellipsis size={18} className='cursor-pointer hover:bg-gray-400/20 duration-300 transition-all rounded-2xl' variant="outline" />}>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuGroup>
                        <DropdownMenuItem onClick={() => handlePromene(index)}>
                          Promeni polje
                        </DropdownMenuItem>
                        <DropdownMenuItem variant='destructive' 
                        onClick={() => toast("Da li ste sigurni da hoćeda da obrišete proizvod.",

                          {
                            action: {
                              label: "Potvrdi brisanje",
                              onClick: () => handleDeleteKolonaTabele(invoice._id)
                            },
                            style: {color: "white"}

                          
                          },
                        )}>
                          Obriši polje
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                  
                  {promeniStanje && index === watchIndex ? 
                    <div className='flex flex-col gap-3'>
                      <Button variant={'secondary'} className={'cursor-pointer'} 
                      onClick={()=> handleSubmitForm(invoice._id, data)}>
                        Sačuvaj
                      </Button>
                      <Button variant={'destructive'} className={'cursor-pointer'} onClick={() => setPromeniStanje((prev) => !prev)}>
                        Otkaži
                      </Button>
                    </div>
                  : null}

                  
                </TableCell>
                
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


export default TabelaCenaMain


export function TabelaRowItem ({
  data,
  mapOverData,
  id,
  label, 
  promeniStanje, 
  index,
  inputType,
  inputName,
  inputValue,
  inputOnChange
}) 

{

 return (
  <TableCell key={id}>
    {promeniStanje && index === watchIndex ? 
      <TableCell className='p-0'>
        {label}:
        <span>
            <Input
            type={inputType}
            name={inputName}
            value={inputValue}
            onChange={(e) => {
              const value = e.target.value;

              setData((prev) => ({
                ...prev,
                uslugeProizvoda: prev.uslugeProizvoda.map((item) =>
                  item._id === usluga._id
                    ? { ...item, cena: value === '' ? '' : Number(value) }
                    : item
                ),
              }));
            }}
          />
        </span>
      </TableCell>
      : 
    <TableCell className='p-0'>{`${usluga.ime}: ${usluga.cena}`}</TableCell>
    }
  </TableCell>
 )
}
