"use client"

import React from 'react'
import { useFieldArray, Controller, useForm } from 'react-hook-form'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./../ui/card"
import { Input } from "./../ui/input"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel
} from "./../ui/field"
import { Button } from "./../ui/button"
import { toast } from 'sonner'
import { DevTool } from '@hookform/devtools'

function PaspatuNovaLajsna() {
    const form = useForm({
        defaultValues : {
            oznaka: "",
            cena: 0
        }
    })

    const onSubmit = async (data) => {
          const res = await fetch("/api/tabela-cena/tabela-paspatu", {
            method: "POST",
            body: JSON.stringify(data),
            headers: {
              "Content-Type": "application/json"
            }
            
          } );
      
          const result = await res.json();
          
          if (res.ok) {
            toast("Uspešno napraljen proizvod.",{ position: "bottom-right" } );
            form.reset();
          }
          
    
          if (!res.ok) {
            // response status is not 2xx
            alert("Submitting form failed!");
            return;
          }
          
    }

  return (
    <Card className="w-full">
        <CardHeader>
            <CardTitle>Novi paspatu.</CardTitle>
                <CardDescription>
                Popuni podatke ispod
                </CardDescription>
        </CardHeader>
        <CardContent>
            <form
            id="form-rhf-paspatua"
            className='space-y-3'
            onSubmit={form.handleSubmit(onSubmit)}
            >
                <FieldGroup className='flex md:flex-row flex-col md:gap-10 gap-2'>
                        <Controller
                        name="oznaka"
                        rules={{
                        required: true,
                        }}
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <div className='flex flex-col items-start gap-1.5'>
                                    <FieldLabel htmlFor="form-rhf-paspatu-label-oznaka">
                                        Šifra paspatua
                                    </FieldLabel>
                                    <FieldDescription>
                                        Unesi oznaku polje je obavezno
                                    </FieldDescription>
                                    <Input
                                    {...field}
                                    id="form-rhf-paspatu-input-oznaka"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Unesi oznaku za proizvod"
                                    type='text'
                                    />
                                </div>
                            </Field>
                        )} 
                    />   
                    <Controller
                        name="cena"
                        rules={{
                        required: true,
                        }}
                        control={form.control}
                        render={({ field, fieldState }) => (
                            
                            <Field data-invalid={fieldState.invalid} className='w-full'>
                            {console.log("FIELDS JE",field)}
                                <div className='flex flex-col items-start gap-1.5 w-full'>
                                    <Field data-invalid={fieldState.invalid}>
                                    <div className='flex flex-col items-start gap-1.5'>
                                        <FieldLabel htmlFor="form-rhf-paspatu-label-cena">
                                            Cena paspatua
                                        </FieldLabel>
                                        <FieldDescription>
                                            Cena mora da bude u dinarima.
                                        </FieldDescription>
                                        <Input
                                        {...field}
                                        id="form-rhf-paspatu-input-cena"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Cena u dinarima"
                                        type='number'
                                        />
                                    </div>
                                </Field>
                                    
                                    
                                </div>
                            </Field>
                        )} 
                    /> 
                </FieldGroup>

                <Button type='submit'>
                    Napravi
                </Button>

            </form>
        </CardContent>        
    </Card>
  )
}

export default PaspatuNovaLajsna
