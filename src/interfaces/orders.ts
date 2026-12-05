import { CartProductI } from "./cart"


export interface OrdersI {
  shippingAddress: ShippingAddressI
  taxPrice: number
  shippingPrice: number
  totalOrderPrice: number
  paymentMethodType: string
  isPaid: boolean
  isDelivered: boolean
  _id: string
  user: UserI
  cartItems: CartProductI[]
  createdAt: string
  updatedAt: string
  id: number
  __v: number
}

export interface ShippingAddressI {
  details: string
  phone: string
  city: string
}

export interface UserI {
  _id: string
  name: string
  email: string
  phone: string
}