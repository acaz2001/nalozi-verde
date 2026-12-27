import React from 'react'
import { Card } from '../ui/card'
import { toast } from 'sonner'
import { Controller, useForm } from "react-hook-form"
import { Input } from "../ui/input"
import { Field,FieldLabel,FieldDescription,FieldError, FieldGroup } from '../ui/field'
import { Textarea } from '../ui/textarea'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronDownIcon } from 'lucide-react'
import { Button } from '../ui/button'
import moment from 'moment'

moment.locale('sr')
let date = moment();
let datum = date.format("MMMM DD YYYY")


function BeleskaNovaForma() {
    const [open, setOpen] = React.useState(false)

    const form = useForm({
        defaultValues: {
            naslov: "",
            tekst: "",
            datum: datum
        }
    })

  const onSubmit = async (data) => {
      const res = await fetch("/api/beleska", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json"
        }
        
      } );
  
    //   const result = await res.json();

      if (!res.ok) {
        // response status is not 2xx
        alert("Submitting form failed!");
        return;
      }
      
      form.reset();
      setOpen(false)
      toast('Uspešno napravljen nalog.')
    }

  return (
    <Card className="bg-gradient-to-t from-slate-50 to-slate-100 w-full p-6 ">
        <form id='form-rhf-form' onSubmit={form.handleSubmit(onSubmit)}>
            <Collapsible open={open} onOpenChange={setOpen} >
                <CollapsibleTrigger className={"w-full"}>
                    <div className='flex flex-row justify-between items-center w-full cursor-pointer'>
                        <Button variant="ghost" className={"p-0 cursor-pointer"}>
                            Napravi novu belešku
                        </Button>
                        <ChevronDownIcon className="ml-auto group-data-panel-open/button:rotate-180" />
                    </div>
                </CollapsibleTrigger>
                <CollapsibleContent className="flex flex-col items-start gap-6 mt-8  pt-0 text-sm">
                    <FieldGroup className=''>
                        <Controller
                            name="naslov"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                <FieldLabel className='text-lg'
                                htmlFor="form-rhf-input-naslov">
                                    Unesi naslov
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id="form-rhf-input-naslov"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Unesi naslov..."
                                    autoComplete="naslov"
                                />
                                <FieldDescription>
                                    This is your public display name. 
                                </FieldDescription>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                                </Field>
                            )}
                        />

                        <Controller
                            name="tekst"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                <FieldLabel className='text-lg'
                                htmlFor="form-rhf-input-tekst">
                                    Unesi Tekst
                                </FieldLabel>
                                <Textarea
                                    {...field}
                                    id="form-rhf-input-tekst"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Unesi tekst..."
                                    autoComplete="tekst"
                                />
                                <FieldDescription>
                                    This is your public display name. 
                                </FieldDescription>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                                </Field>
                            )}
                        />
                        <div className='hidden'>
                        <Controller
                            name="datum"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                <FieldLabel className='text-lg'
                                htmlFor="form-rhf-input-datum">
                                    Unesi datum za datum
                                </FieldLabel>
                                <Input
                                    value={datum}
                                    id="form-rhf-input-datum"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Unesi datum..."
                                    autoComplete="datum"
                                    readOnly
                                />
                                <FieldDescription>
                                    This is your public display name. Must be between 3 and 10
                                    characters. Must only contain letters, numbers, and
                                    underscores.
                                </FieldDescription>
                                {fieldState.invalid && (
                                    <FieldError errors={[fieldState.error]} />
                                )}
                                </Field>
                            )}
                        />
                        </div>
                    </FieldGroup>
                    <Button type='submit'>Napravi</Button>
                </CollapsibleContent>
            </Collapsible>
        </form>
    </Card>
  )
}

export default BeleskaNovaForma