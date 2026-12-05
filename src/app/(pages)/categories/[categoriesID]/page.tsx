import CardProducts from '@/components/common/card-products'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { ProductI } from '@/interfaces/products'
import { PackageOpen } from 'lucide-react'
import { Metadata } from 'next'
import React from 'react'

export const metadata : Metadata = {
  title:"Shop Mart | Categories | Categories Details",
  description:"our Categories Details"
}

export default async function SubCategories({params}: {params: Promise<{ categoriesID: string }>}) {
 
  const { categoriesID } = await params
  const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${categoriesID}`)
  const data = await response.json()
const {data : brandProducts} = data as {data : ProductI[]}
 
return (
    <main>
      <div className="container p-5">
                <h1 className="text-2xl font-bold py-4">Categories Details</h1>
                         <Breadcrumb className='py-3'>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/" className='text-lg'>Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/categories" className='text-lg'>Categories</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage className='text-lg font-bold'>Categories Details</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
        {brandProducts.length == 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
            <PackageOpen className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold">No products found</h3>
            <p className="text-sm text-muted-foreground mt-2">
              There are no products available in this category yet.
            </p>
          </div>) 
          : 
          (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
            {brandProducts.map((product) => (
              <React.Fragment key={product._id}>
                <div className="col-span-1">
                 <CardProducts product={product}/>
                </div>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}