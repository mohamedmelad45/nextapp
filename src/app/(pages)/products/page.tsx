import React from 'react'
import { ProductI } from '@/interfaces/products'
import { getAllProducts } from '@/services/products.services'
import {Metadata } from "next"
import CardProducts from '@/components/common/card-products'


export const metadata: Metadata = {
  title: 'Shop Mart | Products',
  description: 'Browse our products'
} 
// we did

export default async function Products() {
let products : ProductI[] = []
try {
    const response = await getAllProducts()
 products = response.data
  // console.log(products);
} catch (error) {
  console.log(error);
  
}


  return (
    <>

    <main>
      
   <div className="container p-5">
       <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-7">
  {products.map((product)=>{
    return <React.Fragment key={product._id}>
            <div className="col-span-1 ">

<CardProducts product={product}/>
        </div>
    </React.Fragment>
  })}
      </div>
   </div>
    </main>
    </>
  )
}
