"use client"
import { addProductsToWishlist, deleteProductFromWishlist } from '@/app/_actions/wishlish.action';
import { Heart } from 'lucide-react';
import React, { useState } from 'react'
import { toast } from 'sonner';
import { Spinner } from '../ui/spinner';

interface AddProductToWishlistProps {
  prodId: string
  isInWishlist?: boolean,
  onRemove?:(id:string)=>void 
}

export default function AddProductToWishlist({prodId ,isInWishlist= false,onRemove} :AddProductToWishlistProps) {
    
const [iswishlist, setIsWishlist] = useState(isInWishlist)
const [isLoading , setIsLoading] = useState(false)

async function addWishlist() {
        try {
    setIsLoading(true)
if(!iswishlist){
        await addProductsToWishlist(prodId)

        setIsWishlist(true)
        toast.success("the product add to wishlist successfully")
}
else{
    await deleteProductFromWishlist(prodId)
            toast.success("Product removed from wishlist")
            onRemove?.(prodId)
        setIsWishlist(false)
}
    } catch (error) {
        console.log(error);
        toast.error("please log in first ")
    }
    finally{
        setIsLoading(false)
    }

}

  return <>
  {isLoading ?<Spinner/> :<Heart onClick={addWishlist} aria-disabled={isLoading} className={`size-7 hover:fill-red-600 ${iswishlist ? `fill-red-600` : 'fill-white'} cursor-pointer`}/>
}

  </>

  
}
