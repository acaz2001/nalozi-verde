import React from 'react'
import BeleskeCardInfo from "./BeleskeCardInfo"

function BeleskeContainer({beleskePodaci}) {
  return (
    <div className='grid grid-cols-3 grid-rows-1 gap-4'>
      {beleskePodaci.map((b) => 
        <BeleskeCardInfo key={b._id} podaci={b}/>
      )}
    </div>
  )
}


export default BeleskeContainer
