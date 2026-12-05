import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardFooter, CardHeader } from '@/components/ui/card'
import { getAllCategories } from '@/services/categories.services'
import { CategoryI } from '@/interfaces/categories'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: "Shop Mart | Categories",
  description: "Browse our Categories"
}
 
export default async function Categories() {
  let categories: CategoryI[] = []

  try {
    const response = await getAllCategories()
    categories = response.data
  } catch (error) {
    console.error(error)
  }

  return (
    <main>
      <div className="container p-5">
        <h1 className="text-2xl font-bold py-4">Categories</h1>
        {/* Responsive grid: 1 col mobile, 2 col sm, 3 col md, 4 col lg/xl */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {categories.map((category) => (
            <div key={category._id}>
              <Card className="p-1 pb-4 hover:-translate-y-2 hover:transition-all hover:duration-500 duration-500 hover:shadow-xl h-full">
                <Link href={`/categories/${category._id}`}>
                  <CardHeader className="p-2">
                    <Image
                      width={300}
                      height={300}
                      src={category.image}
                      className="w-full h-48 sm:h-64 md:h-72 lg:h-80 xl:h-96 object-cover rounded"
                      alt={category.name}
                    />
                  </CardHeader>
                  <CardFooter className="justify-center p-3">
                    <h2 className="font-bold text-sm sm:text-base lg:text-lg text-center">
                      {category.name}
                    </h2>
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