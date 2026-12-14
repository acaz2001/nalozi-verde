import mongoose, {Document,Schema,Types} from "mongoose";



const ProizvodiSchema = new Schema({
    label: String,
    value: String,
    obrade: [
        {
            ime: String,
            value: String,
            cena: Number
        }
    ],
    uslugeProizvoda: [
        {
            ime: String,
            value: String,
            cena: Number
        }
    ],
    rupe: [
        {
            label: String, 
            value: String, 
            cena: Number
        }
    ]

},
{timestamps: true}
)




export default mongoose.models.Proizvodi || mongoose.model('Proizvodi', ProizvodiSchema)

