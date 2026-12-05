"use client"
import { getLoggedUserCart } from "@/app/_actions/cart.action"
import { cartContextI, CartI } from "@/interfaces/cart"
import { createContext, useEffect, useState } from "react"

export const cartContext = createContext<cartContextI>({
  cartNumOfItems: 0,
  handleCart: () => {},
  isLoading: false
})

export default function CartContextProvider({ children }: { children: React.ReactNode }) {
  const [cartNumOfItems, setCartNumOfItems] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  async function handleCart() {
    try {
      setIsLoading(true)
      const response: CartI | null | undefined = await getLoggedUserCart()

      const products = response?.data?.products
      if (!Array.isArray(products)) {
        setCartNumOfItems(0)
        return
      }

      const totalItems = products.reduce((accu, prod) => prod.count + accu, 0)
      setCartNumOfItems(totalItems)
    } catch {
      setCartNumOfItems(0)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    handleCart()
  }, [])

  return (
    <cartContext.Provider value={{ cartNumOfItems, handleCart, isLoading }}>
      {children}
    </cartContext.Provider>
  )
}