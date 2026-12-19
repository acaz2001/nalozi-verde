import {getNaloziLength} from "../action"


const get = async function (datum) {
    const res = await getNaloziLength(datum);
    return res.json();
}

console.log("SERVE GET", get('decembar'));


export const naloziLengthPoMesecima = async function() {
    const decembar = await get('decembar')
    return (
        decembar
    )
    

    
} 











