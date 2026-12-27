import mongoose, {Document,Schema,Types} from "mongoose";

const BeleskaSchema = new Schema({
    naslov: String,
    tekst: String,
    datum: String
},
{timestamps: true})

export default mongoose.models.Beleska || mongoose.model('Beleska', BeleskaSchema)