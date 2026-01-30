import React from 'react'
import Card from '../Card/Card'
import watchesData from '../../../public/Data/WatchesData.js'

const Watches = () => {
  return (
    <div>
    <h1 className="text-2xl text-center font-bold">Watches</h1>
    <div className="grid grid-cols-4 gap-6 p-6">
        {watchesData.map((watches)=>{
        return(
        <Card 
        key={watches.id}
        brand={watches.brand}
        price={watches.price}
        features={watches.features}
        imageUrl={watches.imageUrl}
        ></Card>
        )
        
      })}

    </div>
      
    </div>
  )
}

export default Watches
 