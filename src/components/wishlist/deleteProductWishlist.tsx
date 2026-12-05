"use client"
import { deleteProductFromWishlist } from '@/app/_actions/wishlish.action';
import React, { useState } from 'react'
import { Button } from '../ui/button';
import { Spinner } from '../ui/spinner';
import { X } from 'lucide-react';
import { toast } from 'sonner';

export default function DeleteProductWishlist({prodId, onRemove} :{prodId: string, onRemove: (id: string) => void}) {
  const [isLoading, setIsLoading] = useState(false)
  
  async function deleteProductWish() {
    try {
      setIsLoading(true)
      await deleteProductFromWishlist(prodId) 
      toast.success("the product removed from wishlist")
      onRemove(prodId)
    } catch (error) {
      console.log(error);
      toast.error("the product is not available")
      
    } finally {
      setIsLoading(false)
    }
  }
  
  return (
    <Button 
      className='rounded-full absolute right-0 bg-red-500 hover:bg-gray-400 hover:text-red-500 cursor-pointer'
      disabled={isLoading} 
      onClick={deleteProductWish}
    >
      {isLoading ? <Spinner /> : <X size={16}/>}
    </Button>
  )
}