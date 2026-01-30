import React from 'react'
import Card from '../Card/Card'
import earbudsData from '../../../public/Data/Earbuds.js'


const Earbuds = () => {
  return (
    <div>
    <h1 className="text-2xl text-center font-bold">Earbuds</h1>
    <div className="grid grid-cols-4 gap-6 p-6">
        {earbudsData.map((earbuds)=>{
        return(
        <Card 
        key={earbuds.id}
        brand={earbuds.brand}
        price={earbuds.price}
        features={earbuds.features}
        imageUrl={earbuds.imageUrl}
        ></Card>
        )
       
      })}

    </div>
</div>
  )
}

export default Earbuds
