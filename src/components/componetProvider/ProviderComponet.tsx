
import React from 'react'
import { Provider } from 'react-redux'
import Navbar from '../common/navbar'
import { Footer } from '../common/footer'
import AuthProvider from '@/provider/auth-provider'
import { store } from '@/redux/store'
import CartContextProvider from '@/provider/cart-provider'

export default function componentProvider({children} : {children:React.ReactNode}) {
  return (
    <>
            <Provider store={store}>
     <AuthProvider>
      <CartContextProvider>
         <Navbar/>
        <div className="pt-20">
        {children}
<Footer/>
        </div>
        </CartContextProvider>
     </AuthProvider>
     </Provider>
    </>
  )
}
