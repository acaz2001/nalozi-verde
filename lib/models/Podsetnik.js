import { id } from "date-fns/locale";
import mongoose, {Document,Schema,Types} from "mongoose";

const PodsetnikSchema = new Schema({
    tekst: String,
    datum: String,
    podsetnikZaDatum: String
},
{timestamps: true})

export default mongoose.models.Podsetnik || mongoose.model('Podsetnik', PodsetnikSchema)