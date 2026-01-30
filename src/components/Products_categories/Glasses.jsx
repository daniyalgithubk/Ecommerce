import React from 'react'
import Card from '../Card/Card'
import glassesData from '../../../public/Data/GlassesData.js'

const Glasses = () => {
  return (
    <div>
    <h1 className="text-2xl text-center font-bold">Glasses</h1>
    <div className="grid grid-cols-4 gap-6 p-6">
        {glassesData.map((glasses)=>{
        return(
        <Card 
        key={glasses.id}
        brand={glasses.brand}
        price={glasses.price}
        features={glasses.features}
        imageUrl={glasses.imageUrl}
        >
        </Card>
         )
        
      })}

    </div>  
</div>
  )
}

export default Glasses
