"use client"
import React, { useState } from 'react'
import CardProducts from '../common/card-products'
import DeleteProductWishlist from './deleteProductWishlist'
import { ProductI } from '@/interfaces/products'

// CHANGED: Component name to uppercase, use initialProducts, add state
export default function WishlistClient({initialProducts} :{initialProducts:ProductI[]}) {
  const [wishlistProducts, setWishlistProducts] = useState<ProductI[]>(initialProducts)
  
  // CHANGED: Add callback to remove product from state
  const handleRemove = (productId: string) => {
    setWishlistProducts(prod => prod?.filter(prod => prod._id !== productId))
  }
  
  return (
    <main>
      <div className="container p-5">
        <h1 className='text-2xl font-bold py-5 text-center'>Welcome to your wishlist</h1>
        <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4'>
          {wishlistProducts.map((product:ProductI) => (
            <div key={product._id} className='col-span-1 relative'>
              <DeleteProductWishlist prodId={product._id} onRemove={handleRemove} />
              <CardProducts product={product} isInWishlist={true} onRemove={handleRemove} />
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}