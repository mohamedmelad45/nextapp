import { ProductI } from '@/interfaces/products';
import { PackageOpen } from 'lucide-react';
import { Metadata } from 'next';
import React from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import CardProducts from '@/components/common/card-products';

export const metadata: Metadata = {
  title: "Shop Mart | Brands | Brands Details",
  description: "our Brands Details"
}

export default async function BrandDetails({ params }: { params: Promise<{ brandID: string }> }) {
  const { brandID } = await params
  const responseRelatedBrand = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${brandID}`)
  const dataRelatedBrand = await responseRelatedBrand.json()
  const brandArray: ProductI[] = dataRelatedBrand.data || []
  // console.log(brandArray)

  return (
    <main className="container p-5">
      <h1 className='text-2xl font-bold mb-4'>Brand Details</h1>
      <Breadcrumb className='py-3'>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/" className='text-lg'>Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/brands" className='text-lg'>Brands</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className='text-lg font-bold'>Brands Details</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <section>
        {brandArray.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
            <PackageOpen className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold">No products found</h3>
            <p className="text-sm text-muted-foreground mt-2">
              There are no products available for this brand yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
            {brandArray.map((productOfBrand) => (
              <React.Fragment key={productOfBrand._id}>
                <div className="col-span-1">
<CardProducts product={productOfBrand}/>
                </div>
              </React.Fragment>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}