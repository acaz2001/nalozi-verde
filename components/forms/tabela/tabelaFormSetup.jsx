'use client'
import { zodResolver } from '@hookform/resolvers/zod'
import { ReactNode } from 'react'
import { useForm, useFormContext } from 'react-hook-form'
import { FormProvider } from 'react-hook-form'
import { z } from 'zod'
import moment from 'moment'


moment.locale('sr')
const date = moment();
const datum = date.format("MMMM DD YYYY")
//let tacanDatum = date.format("MMMM DD YYYY").charAt(0).toLocaleUpperCase()+datum.slice(1)


export const schemaRupe = z.object({
    label: z.string(),
    value: z.string(),
    cena: z.coerce.number()
})

export const schemaUslugeProizvoda = z.object({
    ime: z.string(),
    value: z.string(),
    cena: z.coerce.number()
})

export const schemaObrade = z.object({
    ime: z.string(),
    value: z.string(),
    cena: z.coerce.number()
})

export const schemaNapraviTabelu = z.object({
    label: z.string(),
    value: z.string(),
    obrade: z.array(schemaObrade),
    uslugeProizvoda: z.array(schemaUslugeProizvoda),
    rupe: z.array(schemaRupe)
})



export const useFormCreateCourse = () =>
  useForm({
    resolver: zodResolver(schemaNapraviTabelu),
    defaultValues: {
      label: "",
      value: "",
      obrade: {
        ime: "",
        value: "",
        cena: 0
      },
      rupe: {
        label: "",
        value: "",
        cena: 0
      },
      uslugeProizvoda: {
        ime: "",
        value: "",
        cena: 0
      }

    }
  })

/**
 * Context
 */

export const FormProviderTabelaNapraviKolonu = ({
  children,
}
) => {
  const methods = useFormCreateCourse()
  //return <FormProvider {...methods}>{children}</FormProvider>
  return <FormProvider {...methods}>{children}</FormProvider>
}

export const useFormProviderTabelaNapraviKolonu = () =>
  useFormContext()






///tss

