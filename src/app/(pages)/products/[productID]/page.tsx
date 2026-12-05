import { ProductI } from '@/interfaces/products'
import { Params } from 'next/dist/server/request/params'
import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "@/components/ui/carousel"
import Link from "next/link"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'
import { Heart, Star } from 'lucide-react'
import React from 'react'
import AddCartToProductBtn from '@/components/products/addCartToProductBtn' 
import { Separator } from '@/components/ui/separator'
import { Metadata } from 'next'

export const metadata :Metadata ={
  title:"Shop Mart | Products | Products Details",
  description:"our products details"
}
export default async function ProductID({params} : {params :Promise<Params>}) {
  // Product ID
  const {productID} = await params
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products/${productID}`)
  const data = await response.json()
  const {data : product} = data as { data:ProductI }
  // console.log(product);
  
// Related Products
  const responseRelatedProducts = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/products?category[in]=${product.category._id}`)
  const dataRelatedProducts = await responseRelatedProducts.json() 
const {data : relatedProducts} = dataRelatedProducts as {data : ProductI[]}
  // console.log(dataRelatedProducts);

  

    return (
   <main className=''>
    <div className="container  p-5">
 <Breadcrumb className='my-8 '>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/" className='text-lg'>Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link className='text-lg' href="/products">Products</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className='text-lg font-bold'>Product Details </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
      <Card className='grid grid-cols-3 p-3 shadow-2xl'>
        <section className="col-span-1">
          <Carousel>
  <CarouselContent>
{product.images.map((image,index)=>{
  return( <CarouselItem key={index}>
            <Image width={1000} height={1000} src={image} className='w-full object-cover h-90' alt='product image'/>
    </CarouselItem>
    )
})}
  </CarouselContent>

</Carousel>

        </section>
            <section className='col-span-2 flex items-center flex-col justify-center'>

  <div className=' flex flex-col w-full gap-10'>
  <CardHeader className='-mb-3'>
        <span className='text-gray-500 card-name'>{product.brand.name}</span>
    <CardTitle className='text-xl'>{product.title}</CardTitle>
        <CardDescription className=''>{product.category.name}</CardDescription>

        <p>{product.description}</p>
  </CardHeader>
        <span className='text-[#0A0A0A]  font-bold card-price mx-7 -mt-2'>EGP: {product.price} </span>

  <CardContent className='flex items-center gap-1 mb-2'>
     {[1,2,3,4,5].map((star , index)=>{
      const filledStar = index < Math.floor(product.ratingsAverage)
      return<React.Fragment key={index}>
          <Star className={`${filledStar ? "text-yellow-500 fill-yellow-500" : "text-gray-500 fill-gray-500"}`} />

      </React.Fragment>
    })}
    <p>({product.ratingsAverage})</p>

  </CardContent>
</div>
  <CardFooter className=' gap-2 w-full mt-2'>
    <AddCartToProductBtn prodId={product._id}/>
    <Heart className='size-7'/>
  </CardFooter>
    </section>

</Card>

{/* Related products */}
<section className='pt-10'>

  <Separator className='bg-red-500'/>
  <h2 className=' py-5 text-2xl font-bold'>Related Products</h2>

<div className='grid grid-cols-4 gap-5'>

{relatedProducts.filter((relatedProducts) => relatedProducts._id !== product._id).map((relatedProducts )=>{
return<React.Fragment key={relatedProducts._id}>

  <Card className=' p-1 pb-4 col-span-1'>
  <Link href={`/products/${relatedProducts._id}`}>

      <Image width={500} height={500} src={relatedProducts.imageCover} className='w-full object-cover h-90' alt='relatedProducts image'/>
  <CardHeader className=''>
        <span className='text-gray-500 card-name'>{relatedProducts.brand.name}</span>
    <CardTitle className='text-xl'>{relatedProducts.title.split(" ").splice(0,3).join(" ")}</CardTitle>
    <CardDescription className=''>{relatedProducts.category.name}</CardDescription>
  </CardHeader>
  <CardContent className='flex items-center gap-1 mt-3'>
    {[1,2,3,4,5].map((star , index)=>{
      const filledStar = index < Math.floor(relatedProducts.ratingsAverage)
      return<React.Fragment key={index}>
          <Star className={`${filledStar ? "text-yellow-500 fill-yellow-500" : "text-gray-500 fill-gray-500"}`} />

      </React.Fragment>
    })}
    <p>({relatedProducts.ratingsAverage})</p>

  </CardContent>
      <span className='text-[#0A0A0A]  font-bold card-price -mt-4 -mb-4 mx-7'>EGP: {relatedProducts.price} </span>
</Link>
  <CardFooter className=' gap-2'>
      <AddCartToProductBtn prodId={product._id}/>
<Heart className='size-7 hover:fill-red-600 cursor-pointer'/>
  </CardFooter>

</Card>

</React.Fragment>
})}
</div>
</section>



    </div>
<div>
 

</div>
   </main>
  )
}
