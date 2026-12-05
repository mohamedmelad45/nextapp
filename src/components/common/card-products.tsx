import Link from 'next/link'
import React from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card'
import Image from 'next/image'
import { ProductI } from '@/interfaces/products'
import AddCartToProductBtn from '../products/addCartToProductBtn'
import { Star } from 'lucide-react'
import AddProductToWishlist from '../products/addProductToWishlist'

interface CardProductsProps {
  product: ProductI
  isInWishlist?: boolean ,
  onRemove?: (id:string) => void
}


export default function CardProducts({product , isInWishlist = false , onRemove }:CardProductsProps) {
  return (
  <Card className=' p-1 pb-4'>
  <Link href={`/products/${product._id}`}>

      <Image width={500} height={500} src={product.imageCover} className='w-full object-cover h-90' alt='product image'/>
  <CardHeader className=''>
        <span className='text-gray-500 card-name'>{product.brand.name}</span>
    <CardTitle className='text-xl'>{product.title.split(" ").splice(0,3).join(" ")}</CardTitle>
    <CardDescription className=''>{product.category.name}</CardDescription>
  </CardHeader>
  <CardContent className='flex items-center gap-1 mt-3'>
    {[1,2,3,4,5].map((star , index)=>{
      const filledStar = index < Math.floor(product.ratingsAverage)
      return<React.Fragment key={index}>
          <Star className={`${filledStar ? "text-yellow-500 fill-yellow-500" : "text-gray-500 fill-gray-500"}`} />

      </React.Fragment>
    })}
    <p>({product.ratingsAverage})</p>

  </CardContent>
      <span className='text-[#0A0A0A]  font-bold card-price -mt-4 -mb-4 mx-7'>EGP: {product.price} </span>
</Link>
  <CardFooter className=' gap-2'>
      <AddCartToProductBtn prodId={product._id}/>
      <AddProductToWishlist prodId={product._id} isInWishlist={isInWishlist} onRemove={onRemove} />
  </CardFooter>

</Card>
  )
}
