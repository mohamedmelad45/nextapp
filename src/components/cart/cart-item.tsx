import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {  CartProductI } from "@/interfaces/cart"
import { deleteCartItem, updateCartItem } from "@/app/_actions/cart.action"
import { useContext, useState } from "react"
import { Spinner } from "../ui/spinner"
import { toast } from "sonner"
import { cartContext } from "@/provider/cart-provider"


export default function CartItem({product , setCartProducts} : {product : CartProductI , setCartProducts : (products:CartProductI[]) => void } ) {

  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingCartBtn , setIsLoadingCartBtn] = useState(false)
    const {handleCart } = useContext(cartContext)

  async function deleteCartProduct(prodId : string) {
  try {
    setIsLoading(true)
      const response = await deleteCartItem(prodId)
      setCartProducts(response.data.products)
    // console.log(response);
    toast.success("Product Removed successfully" , {position:"bottom-right"})
handleCart()

  } catch (error) {
    console.log(error);
        toast.error("Error occurs" , {position:"bottom-right"})

  }finally{
    setIsLoading(true)
  }
      
  }

  async function counterProduct(prodId : string , count : number) {
try {
  setIsLoadingCartBtn(true)
      const response = await updateCartItem(prodId , count)
    // console.log(response);

    setCartProducts(response.data.products)
    handleCart()

    if(count > product.count)  {
      toast.success("item added successful" , {position:"bottom-left"})
    }
      else {
       toast.success("item removed successful" , {position:"bottom-right"})
      }
} catch (error) {
  console.log(error);
    toast.success("item failed" , {position:"bottom-left"})

}finally{
  setIsLoadingCartBtn(false)
}
    
  }
  return (
<>
        <Card>
  <CardHeader>
    <div className=" flex gap-3 items-center">
    <Image width={100} height={100} src={product.product.imageCover} alt={product.product.title}/>
   <div className="space-y-2">
     <CardTitle className=''>{product.product.title}</CardTitle>
    <CardDescription className=''>{product.product.description}</CardDescription>
    <span>{product.product.category.name}</span>
   </div>
   </div>
    <CardAction className='flex gap-2 items-center mt-3'>
      
      <Button className="disabled:bg-gray-400 disabled:cursor-not-allowed" disabled={isLoadingCartBtn} onClick={()=>{counterProduct(product.product._id , product.count + 1)}}><Plus/></Button>
      {isLoadingCartBtn ? <Spinner/> : product.count }
      <Button className="disabled:bg-gray-400 disabled:cursor-not-allowed" disabled={isLoadingCartBtn} onClick={()=>{counterProduct(product.product._id , product.count - 1)}}><Minus /></Button>

    </CardAction>
  <span className="text-sm text-gray-400">{product.count} * {product.price}EGP</span>
  </CardHeader>
  
  <CardFooter className='flex justify-between items-center -mt-5'>
        <p className="font-bold">{product.price * product.count} EGP</p>
    <Button className='bg-white border-2  text-red-500 cursor-pointer hover:text-black hover:bg-red-500' onClick={()=>{deleteCartProduct(product.product._id)} }>{isLoading ? <Spinner/> : "Remove"}</Button>
  </CardFooter>
</Card>
</>
)
}
