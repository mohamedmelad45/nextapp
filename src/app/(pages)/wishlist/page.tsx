import { ProductI } from '@/interfaces/products'
import { getUserToken } from '@/lib/auth'
import WishlistClient from '@/components/wishlist/wishlist-client'
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import Link from 'next/link'
import { BookMarked } from 'lucide-react'
import { Metadata } from 'next'

export const metadata:Metadata ={
  title:"Shop Mart | Wishlist",
  description:"our wishlist"
}
export const dynamic = 'force-dynamic'

export default async function Wishlist() {
  let wishlistProducts: ProductI[] = []

 
  try {
    const token = await getUserToken()
    if(!token) throw new Error("you have no access to go here")
const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/wishlist`, {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    token,
  },
  cache: 'no-store'
})
  
  const data = await response.json()
    wishlistProducts = data.data
  
  } catch (error) {
    console.log(error)
  }

if(wishlistProducts.length == 0){
    return<>
    <Empty className=" container h-screen">
      <EmptyHeader>
       <Link href={"/products"}>
        <EmptyMedia variant="icon">
         <BookMarked/>
        </EmptyMedia>
       </Link>
        <EmptyTitle>your wishlist in empty</EmptyTitle>
        <EmptyDescription>
          Check our products !!
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
       <Link href={"/products"}>
        <Button variant="outline" size="sm" className='cursor-pointer'>
          Shop Now
        </Button>
       </Link>
      </EmptyContent>
    </Empty>
    </>
  
}


  return <WishlistClient initialProducts={wishlistProducts} />
}



