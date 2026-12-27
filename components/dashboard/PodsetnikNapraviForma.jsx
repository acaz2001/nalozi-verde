import React from 'react'
import { Card } from '../ui/card'
import { toast } from 'sonner'
import { Controller, useForm } from "react-hook-form"
import { Input } from "@/components/ui/input"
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


function PodsetnikNapraviForma() {
    const [open, setOpen] = React.useState(false)

    const form = useForm({
        defaultValues: {
            tekst: "",
            podsetnik: "",
            datum: datum
        }
    })

    function onSubmit(data) {
    toast("You submitted the following values:", {
      description: (
        <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-code p-4 text-code-foreground">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
      position: "bottom-right",
      classNames: {
        content: "flex flex-col gap-2",
      },
      style: {
        "--border-radius": "calc(var(--radius)  + 4px)",
      },
    })
  }

  return (
    <Card className="bg-gradient-to-t from-slate-50 to-slate-100 w-full p-6 ">
        <form id='form-rhf-form' onSubmit={form.handleSubmit(onSubmit)}>
            <Collapsible open={open} onOpenChange={setOpen} >
                <CollapsibleTrigger className={"w-full"}>
                    <div className='flex flex-row justify-between items-center w-full cursor-pointer'>
                        <Button variant="ghost" className={"p-0 cursor-pointer"}>
                            Napravi novi podsetnik
                        </Button>
                        <ChevronDownIcon className="ml-auto group-data-panel-open/button:rotate-180" />
                    </div>
                </CollapsibleTrigger>
                <CollapsibleContent className="flex flex-col items-start gap-6 mt-8  pt-0 text-sm">
                    <FieldGroup className=''>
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

                        <Controller
                            name="podsetnik"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                <FieldLabel className='text-lg'
                                htmlFor="form-rhf-input-podsetnik">
                                    Unesi podsetnik za datum
                                </FieldLabel>
                                <Input
                                    {...field}
                                    id="form-rhf-input-podsetnik"
                                    aria-invalid={fieldState.invalid}
                                    placeholder="Unesi podsetnik..."
                                    autoComplete="podsetnik"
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
                    </FieldGroup>
                    <Button type='submit'>Submit</Button>
                </CollapsibleContent>
            </Collapsible>
        </form>
    </Card>
  )
}

export default PodsetnikNapraviForma
