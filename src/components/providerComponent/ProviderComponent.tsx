"use client"
import AuthProvider from '@/provider/auth-provider'
import CartContextProvider from '@/provider/cart-provider'
import { store } from '@/redux/store'
import React from 'react'
import { Provider } from 'react-redux'
import Navbar from '../common/navbar'
import { Footer } from '../common/footer'

export default function ProviderComponent({children} : {children:React.ReactNode}) {
  return (
    <>
      <Provider store={store}>
        <AuthProvider>
          <CartContextProvider>
            <Navbar/>
            <main className="grow pt-20">
              {children}
            </main>
            <Footer/>
          </CartContextProvider>
        </AuthProvider>
      </Provider>
    </>
  )
}
