import { id } from "date-fns/locale";
import mongoose, {Document,Schema,Types} from "mongoose";

const KabineNaloziSchema = new Schema({
    ime: String,
    telefon: String,
    modelKabine: String,
    sirina: Number,
    duzina: Number,
    visina: Number,
    brojKabina: Number,
    bojaStakla: String,
    bojaOkova: String,
    montaza: String,
    napomena: String,
    cena: Number,  // treba u ukupnaCena prebaciti
    dodatniTroskovi: Number,
    dodatniTroskoviNapomena: String,
    datum: String,
    stanjeNaloga: String,
    placeno: Boolean
},
{timestamps: true})

export default mongoose.models.KabineNalozi || mongoose.model('KabineNalozi', KabineNaloziSchema)