import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Metadata } from 'next';
import { getSomeProductsHome } from '@/services/products.services';
import { ProductI } from '@/interfaces/products';
import React from 'react';
import CardProducts from '@/components/common/card-products';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Shop Mart ",
  description: 'Brower our home'
};

export default async function Home() {
  let products: ProductI[] = [];

  try {
    const response = await getSomeProductsHome(4);
    products = Array.isArray(response?.data) ? response.data : [];
  } catch (error) {
    console.log(error);
    products = [];
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main>
        <div className="container">
          {/* 2. 🌟 Hero Section (Welcome to ShopMart) */}
          <section className="py-20 md:py-32">
            {/* Using max-w-screen-xl to match the centered rectangular layout */}
            <div className="mx-auto px-4 text-center">
              {/* The blue box shown in the screenshot */}
              <div className="p-8 md:p-12">
                <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
                  Welcome to ShopMart
                </h1>
                <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
                  Discover the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.
                </p>

                <div className="flex justify-center space-x-4">
                  {/* Shop Now Button (Primary) */}
                  <Button asChild className="bg-black hover:bg-white text-white hover:text-black px-8 py-6 text-base font-semibold rounded-lg shadow-md transition-colors border-2">
                    <Link href="/products">Shop Now</Link>
                  </Button>

                  {/* Browse Categories Button (Secondary/Outline) */}
                  <Button asChild variant="outline" className="border-2 hover:bg-black hover:text-white px-8 py-6 text-base font-semibold rounded-lg transition-colors">
                    <Link href="/categories">Browse Categories</Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* --- Featured Products Section --- */}
          <section className="py-16 from-white to-gray-50">
            <div className="mx-auto px-4">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-gray-800">
                Shop Our Top Categories
              </h2>
              <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                Discover our handpicked selection of premium products
              </p>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {(products ?? []).map((product) => {
                  return (
                    <React.Fragment key={product._id}>
                      <CardProducts product={product} />
                    </React.Fragment>
                  );
                })}
              </div>

              {/* View All Products Button */}
              <div className="text-center mt-12">
                <Button asChild className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-base font-semibold rounded-lg shadow-lg transition-all hover:shadow-xl">
                  <Link href="/products">View All Products →</Link>
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}