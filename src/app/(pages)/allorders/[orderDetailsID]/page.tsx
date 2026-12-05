import { getUserOreders } from '@/app/_actions/orders.action';
import { OrdersI } from '@/interfaces/orders';
import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import {  Star } from 'lucide-react';

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Metadata } from 'next';

export const metadata : Metadata ={
title:"Shop Mart | All Orders | Order Details ",
description:"browse our all orders"
}
export const dynamic = 'force-dynamic'

export default async function orderDetailsId({params} : {params: Promise<{orderDetailsID : string}>}) {
  let orders: OrdersI[] = []
  const {orderDetailsID} = await params
  // console.log(orderDetailsID);
  
  try {
    orders = await getUserOreders()
    // console.log(orders);
    
  } catch (error) {
    console.log('Failed to fetch orders:', error)

  }
  return (
 <main>
  
    <div className='container p-5'>
    <h1 className='text-2xl font-bold pb-4'>Order Details</h1>
 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-7">
            {orders.map((order) => (
              <React.Fragment key={order._id}>
                  {order._id == orderDetailsID && order.cartItems.map((item)=>{
                    return <React.Fragment key={item._id}>
                                    <div className="col-span-1">
                    <Card className='p-1 pb-4 relative'>
                          <Badge className='absolute end-0 -top-3'>{item.count}</Badge>
                    <Link href={`/products/${item.product._id}`}>
                      <Image 
                        width={500} 
                        height={500} 
                        src={item.product.imageCover} 
                        className='w-full object-cover h-90' 
                        alt='product image'
                      />
                      <CardHeader>
                        <span className='text-gray-500 card-name'>{item.product.brand.name}</span>
                        <CardTitle>{item.product.title.split(" ").splice(0, 3).join(" ")}</CardTitle>
                        <CardDescription>{item.product.category.name}</CardDescription>
                      </CardHeader>
                      <CardContent className='flex items-center gap-1 mt-3'>
                        {[1, 2, 3, 4, 5].map((star, index) => {
                          const filledStar = index < Math.floor(item.product.ratingsAverage)
                          return (
                            <React.Fragment key={index}>
                              <Star className={`${filledStar ? "text-yellow-500 fill-yellow-500" : "text-gray-500 fill-gray-500"}`} />
                            </React.Fragment>
                          )
                        })}
                        <p>({item.product.ratingsAverage})</p>
                      </CardContent>
                      <span className='text-[#0A0A0A] font-bold mx-7'>
                        EGP: {item.price}
                      </span>
                    </Link>
                  </Card>
                  </div>
                    </React.Fragment>
                 })}
                
              </React.Fragment>
            ))}
          </div>
    </div>
 </main>
  )
}
