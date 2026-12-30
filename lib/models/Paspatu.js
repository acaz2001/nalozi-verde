import mongoose, {Document,Schema,Types} from "mongoose";

const PaspatuSchema = new Schema({
    oznaka: String,
    cena: Number
},
{timestamps: true})

export default mongoose.models.Paspatu || mongoose.model('Paspatu', PaspatuSchema)