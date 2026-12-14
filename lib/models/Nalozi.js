import mongoose, {Document,Schema,Types} from "mongoose";

const NaloziSchema = new Schema({
    ime: String,
    brojTelefona: String,
    stanjeNaloga: String,
    datum: String,
    placeno: Boolean,
    proizvod: [{
        imeProizvoda: String,
        obradaProizvoda: String,
        sirinaProizvoda: Number,
        duzinaProizvoda: Number,
        uslugaProizvoda: String,
        slikaProizvoda: String,
        brojKomadaProizvoda: Number,
        rupe: [{
            fiRupe: String,
            brojRupa: Number
        }],
        napomenaProizvoda: String,
        dodatnoZaNaplatuProizvod: Number,
        napomenaZaDodatnuCenuProizvoda: String,
        cena: Number  
    }],
    ram: [{
        staklo: String,
        sifraRama: String,
        sirina: Number,
        duzina: Number,
        brojKomadaRamova: Number,
        paspatuBoja: String,
        //paspatuCena: Number,
        napomena: String,
        dodatnaCena: Number,
        dodatnaCenaNapomena: String,
        cenaRama: Number
    }],
    ukupnaCena: Number
},
{timestamps: true}
)

export default mongoose.models.Nalozi || mongoose.model('Nalozi', NaloziSchema)