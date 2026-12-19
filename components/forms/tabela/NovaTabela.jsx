'use client'
import React, { useEffect, useTransition } from 'react'
import { useFieldArray, Controller } from 'react-hook-form'
import {useFormProviderTabelaNapraviKolonu} from './tabelaFormSetup'
import { obrada, proizvodi, usluge, rupe, uslugaProizvoda } from '@/lib/constants'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectSeparator
} from "@/components/ui/select"
import { Input } from "../../ui/input"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldContent
} from "@/components/ui/field"
import { Button } from "@/components/ui/button"
import { toast } from 'sonner'
import { DevTool } from '@hookform/devtools'


export default function NovaTabela() {
    const {
    register,
    setValue,
    getValues,
    formState: { errors },
    watch,
    control,
    reset,
    handleSubmit,
  } = useFormProviderTabelaNapraviKolonu()

    const onSubmit = async (data) => {
      const res = await fetch("/api/tabela-cena", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json"
        }
        
      } );
  
      const result = await res.json();
      
      if (res.ok) {
        toast("Uspešno napraljen proizvod.",{ position: "bottom-right" } );
        reset();
      }
      

      if (!res.ok) {
        // response status is not 2xx
        alert("Submitting form failed!");
        return;
      }
      
      
      
  
    //   console.log("Form data: "+ JSON.stringify(data))
    }


console.log("PRO TABELA", watch("label"));

    const proizvodiLableAndValue = proizvodi.map(({label}) => label) // [{label: 'Flot 2mm', value: 'flot2mm'}, {label: 'Flot 4mm', value: 'flot4mm'}]
    const watchLabel = watch("label");
    const watchValue = watch("value") // flot3mm
    
    useEffect(()=>{
        setValue("value", proizvodi.find((el) => el.label === watchLabel)?.value ?? watchLabel.toLowerCase().replace(/\s/g, '') )
    },[watchLabel])


    console.log("TEST TABELA:", proizvodi.find((el) => el.label === watchLabel)?.value ?? watchLabel.toLowerCase().replace(/\s/g, '') );
    console.log("watchLabel", );
    
    

  return (
    <Card className="w-full">
        <CardHeader>
            <CardTitle>Napravi novi proizvod</CardTitle>
                <CardDescription>
                Popuni podatke ispod
                </CardDescription>
        </CardHeader>
        <CardContent>
            <form
            id="form-rhf-input"
            className='space-y-3'
            onSubmit={handleSubmit(onSubmit)}
            >
                <FieldGroup className='flex md:flex-row flex-col md:gap-10 gap-2'>
                    <Controller
                    name="label"
                    rules={{
                    required: true,
                    }}
                    control={control}
                    render={({ field, fieldState }) => (
                        
                        <Field data-invalid={fieldState.invalid} className='w-full'>
                        {console.log("FIELDS JE",field)}
                            <div className='flex flex-col items-start gap-1.5 w-full'>
                                <Field data-invalid={fieldState.invalid}>
                                <div className='flex flex-col items-start gap-1.5'>
                                    <FieldLabel htmlFor="form-rhf-input-label">
                                        Naziv proizvoda
                                    </FieldLabel>
                                    <FieldDescription>
                                        Unesi naziv polje je obavezno
                                    </FieldDescription>
                                    <Input
                                    {...field}
                                    id="form-rhf-input-label"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Unesi ime za proizvod npr. Flot 4mm..."
                                    type='text'
                                    />
                                </div>
                            </Field>
                                
                                
                            </div>
                        </Field>
                    )} 
                    />
                    <div className='hidden'>
                        <Controller
                        name="value"
                        rules={{
                        required: true,
                        }}
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <div className='flex flex-col items-start gap-1.5'>
                                    <FieldLabel htmlFor="form-rhf-input-value">
                                        Oznaka proizvoda
                                    </FieldLabel>
                                    <FieldDescription>
                                        Unesi oznaku polje je obavezno
                                    </FieldDescription>
                                    <Input
                                    {...field}
                                    id="form-rhf-input-value"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Unesi oznaku za proizvod"
                                    type='text'
                                    readOnly
                                    />
                                </div>
                            </Field>
                        )} 
                        />
                    </div>
                </FieldGroup>

                <FieldGroup className='w-full mt-10'>
                    <Obrade proizvodValue={watchValue || ''}/>
                </FieldGroup>

                <FieldGroup className='w-full'>
                    <UslugaProizvoda proizvodValue={watchValue || ''}/>
                </FieldGroup>

                <FieldGroup className='w-full'>
                    <Rupe proizvodValue={watchValue || ''}/>
                </FieldGroup>

                <div className='text-red-600 text-sm mt-1'>
                {/* Error: Course chapters */}
                {errors.proizvod?.message}
                </div>

                <Button
                    className='px-4 py-2 bg-blue-600 rounded-lg text-white cursor-pointer'
                    type='submit'
                >
                    Napravi proizvod
                </Button>
            </form>
            <DevTool control={control}/>
        </CardContent>
    </Card>
  )
}


export function Obrade ({proizvodValue}) {
    const {
        register,
        control,
        setValue,
        getValues,
        watch,
        formState: { errors },
      } = useFormProviderTabelaNapraviKolonu()

    const { append, remove, fields } = useFieldArray({
    name: 'obrade',
    control,
    })

    const watchObrade = watch("obrade");
    const watchValue = fields.map((_,index) => watchObrade[index].value)
    // const watchObradeImena = Array.isArray(watchObrade) ? watchObrade?.map(({ime}) => ime) : []; // ['obradaKp', 'kaljeno']

    // Pracenje svakog obrade.index.ime
    const watchObrada = fields.map((_,index) => watchObrade[index].ime)

    //Find label koji se poklapa sa watchObrada label
    

    const findValueInObrada = function(index) {
        const val = obrada.find((el) => el.label === watchObrada[index])?.value || ''
        const res = `${proizvodValue}-${val}`
        return res
    }

    useEffect(()=>{
        watchValue.forEach((el,index) => {
            const string = `obrade.${index}.value`;
            const value = findValueInObrada(index);
            setValue(string, value);
        })
    },[watchValue, setValue])

      
  

    return (
        <div className='w-full'>
        {fields.map((obrade, obradeIndex) => {
            
            return (
                <div key={obradeIndex} className='w-full'>
                    <div className='flex justify-between'>
                        <div className='text-lg mb-2 font-semibold'>Obrada {obradeIndex+1}</div>{' '}
                        <Button
                            type='button'
                            onClick={() => {
                            // Remove: chapter index
                            remove(obradeIndex)
                            }}
                            className='text-red-400 text-xs cursor-pointer bg-amber-100'
                        >
                            Izbriši obradu
                        </Button>
                    </div>
                    <FieldGroup className='flex flex-col w-full'>
                        <section className='flex flex-row md:gap-5 gap-10 w-full justify-between'>
                            <div className='flex md:flex-row flex-col md:gap-5 gap-3 w-full'>
                                <Controller
                                    control={control}
                                    name={`obrade.${obradeIndex}.ime`}
                                    render={({ field, fieldState  }) => (
                                        <Field data-invalid={fieldState.invalid} className='md:gap-3 gap-1'>
                                        <FieldLabel htmlFor={`form-rhf-select-obrade.${obradeIndex}.ime`}>
                                                {`Unesi ime obrade za proizvod ${obradeIndex+1}`}
                                        </FieldLabel>
                                        <Select
                                            name={field.name}
                                            value={field.value}
                                            onValueChange = {field.onChange}
                                            //onValueChange={(value) => {setSelectedValue1(String(value))}}
                                            
                                            >
                                            <SelectTrigger
                                                id={`form-rhf-select-obrade.${obradeIndex}.ime`}
                                                aria-invalid={fieldState.invalid}
                                                className="min-w-[120px]"
                                            >
                                                <SelectValue placeholder="Izaberi" >
                                                    {(value) => obrada.find((el) => el.value === value)?.label ?? value}
                                                </SelectValue>
                                            </SelectTrigger>
                                            <SelectContent position="item-aligned">
                                                <SelectSeparator />
                                                {obrada.map((model) => (
                                                <SelectItem key={model.value} value={model.label} >
                                                    {model.label}
                                                </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                            <FieldDescription>
                                                Unesi ime obrade obavezno polje
                                            </FieldDescription>
                                            {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        </Field>
                                )}/>
                            </div>
                                
                            <div className='flex md:flex-row flex-col md:gap-5 gap-3 w-full hidden'>
                                <Controller
                                    control={control}
                                    name={`obrade.${obradeIndex}.value`}
                                    render={({ field, fieldState  }) => (
                                        <Field data-invalid={fieldState.invalid} className='md:gap-3 gap-1'>
                                        <FieldLabel htmlFor="form-rhf-input-obrade-value">
                                                {`Unesi oznaku obrade za proizvod ${obradeIndex+1}`}
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-rhf-input-obrade-value"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Unesi oznaku obrade"
                                            type="text"
                                            onChange={field.onChange}
                                            />
                                            <FieldDescription>
                                                Unesi oznaku obrade obavezno polje
                                            </FieldDescription>
                                            {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        </Field>
                                )}/>
                            </div>

                            <div className='flex md:flex-row flex-col md:gap-5 gap-3 w-full'>
                                <Controller
                                    control={control}
                                    name={`obrade.${obradeIndex}.cena`}
                                    render={({ field, fieldState  }) => (
                                        <Field data-invalid={fieldState.invalid} className='md:gap-3 gap-1'>
                                        <FieldLabel htmlFor="form-rhf-input-obrade-cena">
                                                {`Unesi cenu za obradu ${obradeIndex+1}`}
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-rhf-input-obrade-cena"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Unesi oznaku obrade"
                                            type="text"
                                            onChange={field.onChange}
                                            />
                                            <FieldDescription>
                                                Unesi cenu za obradu obavezno polje
                                            </FieldDescription>
                                            {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        </Field>
                                )}/>
                            </div>    
                        </section>
                    </FieldGroup>
                    
                </div>
            )
        })}
        <Button
            type='button'
            onClick={() => {
            // Append: notes
            append({ ime: '', value: '', cena: 0 })
            
            }}
            className=' text-white text-center w-full py-5 cursor-pointer rounded-3xl mt-5'
        >
            Dodaj Obradu
        </Button>
        </div>
    )
} 


export function UslugaProizvoda ({proizvodValue}) {
    const {
        register,
        control,
        setValue,
        getValues,
        watch,
        formState: { errors },
    } = useFormProviderTabelaNapraviKolonu()

    const { append, remove, fields } = useFieldArray({
    name: 'uslugeProizvoda',
    control,
    })

    const  watchUslugaProizvoda = watch('uslugeProizvoda');
    const watchValue = fields.map((_,index) => watchUslugaProizvoda[index].value)

    const fieldImeProizvoda = fields.map((_,index) => watchUslugaProizvoda[index].ime) // array fieldImeProizvoda[0]

    const findValue = function(index) {
        const val = uslugaProizvoda.find((el) => el.label === fieldImeProizvoda[index])?.value || '';
        const res = `${proizvodValue}-${val}`
        return res
    }

    useEffect(()=>{
        watchValue.forEach((el,index) => {
            const string = `uslugeProizvoda.${index}.value`;
            const value = findValue(index);
            setValue(string, value);
        })
    },[watchValue, setValue])

    console.log("uslugeProizvoda", watchValue);
    

    return (
        <div className='w-full'>
            {fields.map((uslugeProizvoda, uslugeProizvodaIndex) => {
                return (
                   <div key={uslugeProizvodaIndex} className='w-full'>
                    <div className='flex justify-between'>
                        <div className='text-lg mb-2 font-semibold'>Usluga {uslugeProizvodaIndex+1}</div>{' '}
                        <Button
                            type='button'
                            onClick={() => {
                            // Remove: chapter index
                            remove(uslugeProizvodaIndex)
                            }}
                            className='text-red-400 text-xs cursor-pointer bg-amber-100'
                        >
                            Izbriši uslugu
                        </Button>
                    </div>

                    <FieldGroup className='flex flex-col w-full'>
                        <section className='flex flex-row md:gap-5 gap-10 w-full justify-between'>
                            <div className='flex md:flex-row flex-col md:gap-5 gap-3 w-full'>
                                <Controller
                                    control={control}
                                    name={`uslugeProizvoda.${uslugeProizvodaIndex}.ime`}
                                    render={({ field, fieldState  }) => (
                                        <Field data-invalid={fieldState.invalid} className='md:gap-3 gap-1'>
                                        <FieldLabel htmlFor={`uslugeProizvoda.${uslugeProizvodaIndex}.ime`}>
                                                {`Unesi ime usluge za proizvod ${uslugeProizvodaIndex+1}`}
                                        </FieldLabel>
                                        <Select
                                            name={field.name}
                                            value={field.value}
                                            onValueChange = {field.onChange}
                                            //onValueChange={(value) => {setSelectedValue1(String(value))}}
                                            
                                            >
                                            <SelectTrigger
                                                id={`uslugeProizvoda.${uslugeProizvodaIndex}.ime`}
                                                aria-invalid={fieldState.invalid}
                                                className="min-w-[120px]"
                                            >
                                                <SelectValue placeholder="Izaberi" />
                                            </SelectTrigger>
                                            <SelectContent position="item-aligned">
                                                <SelectSeparator />
                                                {usluge.map((model) => (
                                                <SelectItem key={model.value} value={model.ime} >
                                                    {model.ime}
                                                </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                            <FieldDescription>
                                                Unesi naziv usluge obavezno polje
                                            </FieldDescription>
                                            {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        </Field>
                                )}/>
                            </div>
                                
                            <div className=' md:flex-row flex-col md:gap-5 gap-3 w-full hidden'>
                                <Controller
                                    control={control}
                                    name={`uslugeProizvoda.${uslugeProizvodaIndex}.value`}
                                    render={({ field, fieldState  }) => (
                                        <Field data-invalid={fieldState.invalid} className='md:gap-3 gap-1'>
                                        <FieldLabel htmlFor="form-rhf-input-obrade-value">
                                                {`Unesi oznaku usluge za proizvod ${uslugeProizvodaIndex+1}`}
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-rhf-input-uslugeProizvoda-value"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Unesi oznaku usluge"
                                            type="text"
                                            onChange={field.onChange}
                                            readOnly
                                            />
                                            <FieldDescription>
                                                Unesi oznaku usluge obavezno polje
                                            </FieldDescription>
                                            {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        </Field>
                                )}/>
                            </div>

                            <div className='flex md:flex-row flex-col md:gap-5 gap-3 w-full'>
                                <Controller
                                    control={control}
                                    name={`uslugeProizvoda.${uslugeProizvodaIndex}.cena`}
                                    render={({ field, fieldState  }) => (
                                        <Field data-invalid={fieldState.invalid} className='md:gap-3 gap-1'>
                                        <FieldLabel htmlFor="form-rhf-input-uslugeProizvoda-cena">
                                                {`Unesi cenu usluge ${uslugeProizvodaIndex+1}`}
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-rhf-input-uslugeProizvoda-cena"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Unesi cenu usluge"
                                            type="text"
                                            onChange={field.onChange}
                                            />
                                            <FieldDescription>
                                                Unesi cenu za usluge obavezno polje
                                            </FieldDescription>
                                            {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        </Field>
                                )}/>
                            </div>    
                        </section>
                    </FieldGroup>
                   </div> 
                )
            })}
            <Button
            type='button'
            onClick={() => {
            // Append: notes
            append({ label: '', value: '', cena: 0 })
            
            }}
            className=' text-white text-center w-full py-5 cursor-pointer rounded-3xl mt-5'
        >
            Dodaj Uslugu
        </Button>
        </div>
    )
}

export function Rupe ({proizvodValue}) {
    const {
        register,
        control,
        setValue,
        getValues,
        watch,
        formState: { errors },
    } = useFormProviderTabelaNapraviKolonu()

    const { append, remove, fields } = useFieldArray({
    name: 'rupe',
    control,
    })

    const rupeProizvodi= rupe;

    const watchRupe = watch("rupe");
    const watchValue = fields.map((_,index) => watchRupe[index].value)

    const watchRupa = fields.map((_,index) => watchRupe[index].label)

    const findValue = function(index) {
        const val = rupe.find((el) => el.label === watchRupa[index])?.value || '';
        const res = `${proizvodValue}-${val}`
        return res
    }

    useEffect(()=>{
        watchValue.forEach((el,index) => {
            const string = `rupe.${index}.value`;
            const value = findValue(index);
            setValue(string, value);
        })
    },[watchValue, setValue])


    console.log('rupeProizvodi', rupeProizvodi);
    


    return (
        <div className='w-full'>
            {fields.map((rupe, rupeIndex) => {
                return (
                   <div key={rupeIndex} className='w-full'>
                    <div className='flex justify-between'>
                        <div className='text-lg mb-2 font-semibold'>Rupa {rupeIndex+1}</div>{' '}
                        <Button
                            type='button'
                            onClick={() => {
                            // Remove: chapter index
                            remove(rupeIndex)
                            }}
                            className='text-red-400 text-xs cursor-pointer bg-amber-100'
                        >
                            Izbriši rupu
                        </Button>
                    </div>

                    <FieldGroup className='flex flex-col w-full'>
                        <section className='flex flex-row md:gap-5 gap-10 w-full justify-between'>
                            <div className='flex md:flex-row flex-col md:gap-5 gap-3 w-full'>
                                <Controller
                                    control={control}
                                    name={`rupe.${rupeIndex}.label`}
                                    render={({ field, fieldState  }) => (
                                        <Field data-invalid={fieldState.invalid} className='md:gap-3 gap-1'>
                                        <FieldLabel htmlFor="form-rhf-input-rupe-label">
                                                {`Unesi ime rupe za proizvod ${rupeIndex+1}`}
                                        </FieldLabel>
                                        <Select
                                            name={field.name}
                                            value={field.value}
                                            onValueChange = {field.onChange}
                                            //onValueChange={(value) => {setSelectedValue1(String(value))}}
                                            
                                            >
                                            <SelectTrigger
                                                id={`rupe.${rupeIndex}.label`}
                                                aria-invalid={fieldState.invalid}
                                                className="min-w-[120px]"
                                            >
                                                <SelectValue placeholder="Izaberi" />
                                            </SelectTrigger>
                                            <SelectContent position="item-aligned">
                                                <SelectSeparator />
                                                {rupeProizvodi.map((model) => (
                                                <SelectItem key={model.value} value={model.label} >
                                                    {model.label}
                                                </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                            <FieldDescription>
                                                Unesi naziv rupe obavezno polje
                                            </FieldDescription>
                                            {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        </Field>
                                )}/>
                            </div>
                                
                            <div className='hidden md:flex-row flex-col md:gap-5 gap-3 w-full'>
                                <Controller
                                    control={control}
                                    name={`rupe.${rupeIndex}.value`}
                                    render={({ field, fieldState  }) => (
                                        <Field data-invalid={fieldState.invalid} className='md:gap-3 gap-1'>
                                        <FieldLabel htmlFor="form-rhf-input-obrade-value">
                                                {`Unesi oznaku rupe za proizvod ${rupeIndex+1}`}
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-rhf-input-rupe-value"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Unesi oznaku rupe"
                                            type="text"
                                            onChange={field.onChange}
                                            readOnly
                                            />
                                            <FieldDescription>
                                                Unesi oznaku rupe obavezno polje
                                            </FieldDescription>
                                            {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        </Field>
                                )}/>
                            </div>

                            <div className='flex md:flex-row flex-col md:gap-5 gap-3 w-full'>
                                <Controller
                                    control={control}
                                    name={`rupe.${rupeIndex}.cena`}
                                    render={({ field, fieldState  }) => (
                                        <Field data-invalid={fieldState.invalid} className='md:gap-3 gap-1'>
                                        <FieldLabel htmlFor="form-rhf-input-rupe-cena">
                                                {`Unesi cenu rupe ${rupeIndex+1}`}
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id="form-rhf-input-rupe-cena"
                                            aria-invalid={fieldState.invalid}
                                            placeholder="Unesi cenu rupe"
                                            type="number"
                                            onChange={field.onChange}
                                            />
                                            <FieldDescription>
                                                Unesi cenu za rupe obavezno polje
                                            </FieldDescription>
                                            {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]} />
                                        )}
                                        </Field>
                                )}/>
                            </div>    
                        </section>
                    </FieldGroup>
                   </div> 
                )
            })}
            <Button
            type='button'
            onClick={() => {
            // Append: notes
            append({ ime: '', value: '', cena: 0 })
            
            }}
            className=' text-white text-center w-full py-5 cursor-pointer rounded-3xl mt-5'
        >
            Dodaj Rupu
        </Button>
        </div>
    )
}