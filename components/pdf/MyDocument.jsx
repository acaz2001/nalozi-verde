'use client'
import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
import { env } from 'process';
import { createTw } from "react-pdf-tailwind";
import PdfTable from './PdfTable'

const tw = createTw({
  fontFamily: {
    sans: ['Papyrus'],
  },
  colors: {
    custom: '#bada55',
  },
});

const styles = StyleSheet.create({
  page: {
    fontFamily: 'Roboto',
    padding: 48,
    fontSize: 11,
    lineHeight: 1.6,
    color: '#3f3f46',
  },
  header: {
    fontFamily: 'Roboto',
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#e4e4e7',
    paddingBottom: 12,
  },
  title: {
    fontFamily: 'Roboto',
    fontSize: 26,
    color: '#18181b',
  },
  paragraph: {
    fontFamily: 'Roboto',
    marginTop: 20,
  },
  podaciOfirmi: {
    fontFamily: 'Roboto',
    marginTop: 15,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 18,
    paddingBottom: 16,
    borderBottomWidth: 3,
    borderBottomColor: 'green',
  },
  naslovStranke: {
    fontFamily: 'Roboto',
    fontSize: 16,
    color: '#18181b',
  },
  podaciOstranci: {
    fontFamily: 'Roboto',
    marginTop: 15,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
    paddingBottom: 16
  }
});

Font.register({
  family: 'Roboto',
  src: 'https://fonts.gstatic.com/s/roboto/v51/KFO5CnqEu92Fr1Mu53ZEC9_Vu3r1gIhOszmkC3kaWzU.woff2',
  fontStyle: 'normal',
  fontWeight: 'normal'
})

 function MyDocument ({nalog}) {
  // nalog je objekat
  console.log('PDF NALOG', nalog)
  
return (
    <Document >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text>Otpremnica</Text>
          <Text>{nalog._id}</Text>
        </View>

        <View style={styles.podaciOfirmi}>
          <View>
            <Text style={styles.title}>
              {process.env.NEXT_PUBLIC_IME_FIRME}
            </Text>
          </View>
          <View>
            <Text>
              Bulevar kralja Aleksandra 546, Zvezdara
            </Text>
            <Text>
              Telefon: 0603170707
            </Text>
            <Text>
              Email: verdestaklo011@gmail.com
            </Text>
          </View>
        </View>

        {/* Otpremnica za: */}
        <View style={styles.podaciOstranci}>
          <View style={tw('flex flex-col gap-3')}>
            <View>
              <Text style={styles.naslovStranke}>
                Otpremnica za: 
              </Text>
            </View>
            <View>
              <Text>
                {nalog.ime}
              </Text>
              
              <Text>
              {nalog.brojTelefona}
              </Text>
            </View>
          </View>
          <View>
            <Text>
              Datum izdavanja: {nalog.datum}
            </Text>
          </View>
        </View>
        {/*END Otpremnica za: */}

        <PdfTable proizvod={nalog.proizvod} ukupnaCena={nalog.ukupnaCena}/>

        {/* <Text style={styles.paragraph}>
          Everything on this page is a component. View lays things out with
          flexbox, Text renders the copy, and StyleSheet keeps styling close to
          the CSS you already write.
        </Text>
        <Text style={styles.paragraph}>
          Edit any value above and the page redraws. No template language, no
          build step, just React.
        </Text> */}
      </Page>
    </Document>
)
 }


export default MyDocument;