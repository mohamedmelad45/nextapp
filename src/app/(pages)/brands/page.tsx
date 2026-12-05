import Image from 'next/image'
import Link from 'next/link'
import { Card, CardFooter, CardHeader } from '@/components/ui/card'
import { getAllBrands } from '@/services/brands.services'
import { BrandI } from '@/interfaces/brands'
import { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Shop Mart | Brands',
  description: 'browser our brands',
}

export default async function Brands() {
  let brands: BrandI[] = []

  try {
    const response = await getAllBrands()
    brands = Array.isArray(response?.data) ? response.data : []
  } catch (error) {
    console.error('Error fetching brands:', error)
    brands = []
  }

  return (
    <main>
      <div className="container p-5">
        <h1 className="text-2xl font-bold py-3">Brands</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {(brands ?? []).map((brand) => (
            <div key={brand._id} className="col-span-1">
              <Card className="p-1 pb-4 hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                <Link href={`/brands/${brand._id}`}>
                  <CardHeader>
                    <Image
                      width={300}
                      height={300}
                      src={brand.image}
                      className="w-full object-cover"
                      alt={brand.name}
                    />
                  </CardHeader>

                  <CardFooter className="justify-center">
                    <h2 className="font-bold">{brand.name}</h2>
                  </CardFooter>
                </Link>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}