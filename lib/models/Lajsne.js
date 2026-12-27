import { id } from "date-fns/locale";
import mongoose, {Document,Schema,Types} from "mongoose";

const LajsneSchema = new Schema({
    oznaka: String,
    cena: Number
},
{timestamps: true})

export default mongoose.models.Lajsne || mongoose.model('Lajsne', LajsneSchema)