import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { Badge } from '@/components/ui/badge'
import { Package } from 'lucide-react'
import { getUserOreders } from '@/app/_actions/orders.action'
import { OrdersI } from '@/interfaces/orders'
import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'

export const metadata : Metadata ={
title:"Shop Mart | All Orders ",
description:"browse our all orders"
}
export const dynamic = 'force-dynamic'

export default async function AllOrders() {
  let orders: OrdersI[] = []
  
  try {
    orders = await getUserOreders()
    // console.log(orders);
    
  } catch (error) {
    console.log('Failed to fetch orders:', error)

  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    })
  }

  return (
    <main>
      <div className="container p-5">
        <h1 className="text-2xl font-bold py-4">All Orders</h1>
        
        <Breadcrumb className='py-3'>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/" className='text-lg'>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className='text-lg font-bold'>All Orders</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
            <Package className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold">No orders found</h3>
            <p className="text-sm text-muted-foreground mt-2">
              You haven&apos;t placed any orders yet.
            </p>
            
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Card key={order._id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      {/* Fixed: Extract order number from _id */}
                      <CardTitle className="text-xl">Order #{order._id.slice(18).toUpperCase()}</CardTitle>
                      <CardDescription className="mt-1">
                        Order Date: {formatDate(order.createdAt)}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-3">
                    <div className="flex gap-2 text-sm">
                      <span className="font-medium">Payment:</span>
                      <span className="text-green-600">{order.paymentMethodType}</span>
                    </div>
                    
                    <div className="flex gap-2 text-sm">
                      <span className="font-medium">Delivered:</span>
                      <Badge >
                        {order.isDelivered ? 'Yes' : 'No'}
                      </Badge>
                    </div>
                    
                    <div className="flex gap-2 text-sm">
                      <span className="font-medium">Total:</span>
                      <span className="font-bold">{order.totalOrderPrice} EGP</span>
                    </div>

                    {/* Product Images Section */}
                    {order.cartItems && order.cartItems.length > 0 && (
                      <div className="mt-3">
                        <p className="font-medium text-sm mb-2">Order Items ({order.cartItems.length})</p>
                        <div className="flex gap-2 flex-wrap">
                          {order.cartItems.map((item, index) => (
                            <div key={index} className="relative">
                              <Image
                                src={item.product.imageCover}
                                alt={item.product.title}
                                width={60}
                                height={60}
                                className="rounded-md object-cover border"
                              />
                              {item.count > 1 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                  {item.count}
                                </span>
                              )}
                            </div>
                          ))}
                          
                        </div>
                      </div>
                    )}

                  {order.shippingAddress ? (
  <div className="mt-2">
    <p className="font-medium text-sm mb-1">Shipping Address</p>
    <p className="text-sm text-muted-foreground">city : {order.shippingAddress.city}</p>
    <p className="text-sm text-muted-foreground">Phone : {order.shippingAddress.phone}</p>
  </div>
) : (
  <div className="mt-2">
    <p className="font-medium text-sm mb-1">Shipping Address</p>
    <p className="text-sm text-muted-foreground">No shipping address provided</p>
  </div>
)}

                    <Link href={`/allorders/${order._id}`}>
                    <Button variant={"outline"}>
                      view Order items
                    </Button>
                    </Link>

                    <p className="text-xs text-muted-foreground mt-2">
                      Last updated: {formatDate(order.updatedAt)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}