'use client'
import React from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectSeparator
} from "@/components/ui/select"
import { useDebouncedCallback } from 'use-debounce';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import moment from 'moment';

const meseci = [
  { label: "Januar", value: "januar" },
  { label: "Februar", value: "februar" },
  { label: "Mart", value: "mart" },
  { label: "April", value: "april" },
  { label: "Maj", value: "maj" },
  { label: "Jun", value: "jun" },
  { label: "Jul", value: "jul" },
  { label: "Avgust", value: "avgust" },
  { label: "Septembar", value: "septembar" },
  { label: "Oktobar", value: "oktobar" },
  { label: "Novembar", value: "novembar" },
  { label: "Decembar", value: "decembar" },
]

moment.locale('sr')
const date = moment();
const datum = date.format("MMMM DD YYYY")
const tacanDatum = date.format("MMMM DD YYYY").charAt(0).toLocaleUpperCase()+datum.slice(1)
const mesec = date.format("MMMM")
// const tacanMesec = mesec.charAt(0).toLowerCase()+mesec.slice(1)
const tacanMesec = mesec.charAt(0).toLocaleUpperCase()+mesec.slice(1)

console.log("DATE JE search:",tacanMesec);

function Kalendar2() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const [alignItemWithTrigger, setAlignItemWithTrigger] = React.useState(false)


    console.log("KALENDAR SEARCH:" + searchParams.get('query')?.toString())

    const url = new URLSearchParams(searchParams);

    const handleSearch = useDebouncedCallback((term) => {
            const params = new URLSearchParams(searchParams);
            //params.set('page', '1');
            if (term) {
                params.set('query', term);
            } else {
                params.delete('query');
            }
            replace(`${pathname}?${params.toString()}`);

            console.log("SELECT:",term)
        }, 100);
    

  return (
    <>
        {/* <select defaultValue={searchParams.get('query')?.toString()} name="meseci" onChange={(e) => {
                    handleSearch(e.target.value)}}>
            {meseci.map((mesec)=> (
                <option value={mesec.value} id={mesec.label} key={mesec.label} 
                //selected={mesec}
                >
                    {mesec.label}
                </option>
            ))}
        </select> */}
    <Select 
        defaultValue={searchParams.get('query')?.toString() || 'Auto'} 
        onValueChange={(value) => {
            console.log("TEST",);
            
            handleSearch(value);
        }}>
        <SelectTrigger className="w-full max-w-38 z-50">
            <SelectValue placeholder="Svi nalozi" />
        </SelectTrigger>
        <SelectContent position={alignItemWithTrigger ? "item-aligned" : "popper"}>
            <SelectGroup>
            <SelectLabel>Izaberi datum:</SelectLabel>
            <SelectItem  value={''}>
                Svi nalozi
            </SelectItem>
             <SelectSeparator />
            {meseci.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                {item.label}
                </SelectItem>
            ))}
             
            </SelectGroup>
        </SelectContent>
    </Select>
    </>
  )
}

export default Kalendar2
