"use client"
import Link from 'next/link'
import React, { useContext, useState } from 'react'
import {
  Avatar,
  AvatarFallback
} from "@/components/ui/avatar"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink
} from "@/components/ui/navigation-menu"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, UserRound, Menu } from 'lucide-react'
import { signOut, useSession } from "next-auth/react"
import { cartContext } from '@/provider/cart-provider'
import { Spinner } from '../ui/spinner'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const { data: session } = useSession()
  const {cartNumOfItems , isLoading} = useContext(cartContext)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
 const pathname = usePathname()

  function logOutUser(){
signOut({callbackUrl: "/login"})
  }
  // const isActive = (path: string) => {
  //   if (path === '/brands') {
  //     return pathname.startsWith('/brands') // Active for /brands and /brands/[id]
  //   }
  //   if (path === '/categories') {
  //     return pathname.startsWith('/categories')
  //   }
  //   if (path === '/products') {
  //     return pathname.startsWith('/products')
  //   }
  //   return pathname === path
  // }
  const isActive = (path:string) =>{
    if(path === '/brands') return pathname.startsWith('/brands')
    if(path === '/products') return pathname.startsWith('/products')
    if(path === '/categories') return pathname.startsWith('/categories')
return pathname === path
  }
  return (
    <>
    <nav className='p-5 bg-[#F5F5F5] fixed top-0 opacity-90 w-full z-50'>
        <div className="container flex items-center justify-between">
            <div className="nav-logo ">
            <Link href={"/"} className='flex items-center gap-1'>
                  <Avatar className="bg-black text-white font-bold text-xl rounded-lg">
        <AvatarFallback>S</AvatarFallback>
      </Avatar>
            <span className='text-xl sm:text-2xl font-bold'>ShopMart </span>
            
            </Link>
        </div>
    <div className="nav-links hidden lg:block">
<NavigationMenu className='gap-4 '>
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/products" className={`px-4 py-2 rounded-md transition-colors ${isActive("/products") ?'bg-black text-white font-bold' : 'text-md'}`}>Products</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>

     <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/brands" className={`px-4 py-2 rounded-md transition-colors ${isActive("/brands") ?'bg-black text-white font-bold' : 'text-md'}`}>Brands</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
    
     <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href="/categories" className={`px-4 py-2 rounded-md transition-colors ${isActive("/categories") ?'bg-black text-white font-bold' : 'text-md'}`} >Categories</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
</NavigationMenu>

    </div>
    <div className="nav-actions flex items-center gap-3">
      <DropdownMenu>
  <DropdownMenuTrigger className='flex gap-2'>
    <p className='hidden md:block'>{session && `welcome, ${session.user?.name}`} </p>
    <UserRound className='size-6 outline-none cursor-pointer'/>
    </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
{session ? <>
    <Link href={"/allorders"}>
        <DropdownMenuItem className='cursor-pointer'>Your Orders</DropdownMenuItem>
    </Link> 
      <Link href={"/wishlist"}>
        <DropdownMenuItem className='cursor-pointer'>Your wishlist</DropdownMenuItem>
    </Link> 
        <DropdownMenuItem className='cursor-pointer' onClick={logOutUser}>Logout</DropdownMenuItem>
         
    </>
    :  <>
    <Link href={"/login"}>
        <DropdownMenuItem className='cursor-pointer'>Login</DropdownMenuItem>
    </Link>
   <Link href={"/register"}>
        <DropdownMenuItem className='cursor-pointer'>Register</DropdownMenuItem>
    </Link> 
    </>  
}
  </DropdownMenuContent>
</DropdownMenu>
{session && <Link href={"/cart"} className='relative'>
 <Badge className="size-5 absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 rounded-full p-0">
          {isLoading ? <Spinner /> : cartNumOfItems}
        </Badge>
<ShoppingCart  className='size-6 cursor-pointer'/>
</Link>}

<div className='lg:hidden'>
  <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
    <SheetTrigger asChild>
      <Menu className='size-6 cursor-pointer' />
    </SheetTrigger>
    <SheetContent side="left">
      <SheetHeader className="pb-6">
        <SheetTitle>ShopMart</SheetTitle>
      </SheetHeader>
      
    <div className="flex flex-col space-y-3">
  <Link 
    href="/products" 
    className="text-lg font-medium px-4 py-2 rounded-md hover:bg-gray-100 transition-colors" 
    onClick={() => setIsMenuOpen(false)}
  >
    Products
  </Link>
  <Link 
    href="/brands" 
    className="text-lg font-medium px-4 py-2 rounded-md hover:bg-gray-100 transition-colors" 
    onClick={() => setIsMenuOpen(false)}
  >
    Brands
  </Link>
  <Link 
    href="/categories" 
    className="text-lg font-medium px-4 py-2 rounded-md hover:bg-gray-100 transition-colors" 
    onClick={() => setIsMenuOpen(false)}
  >
    Categories
  </Link>
</div>
    </SheetContent>
  </Sheet>
</div>
    </div>
        </div>
    </nav>
    </>
  )
}

// "use client"
// import Link from 'next/link'
// import React, { useState } from 'react' // Import useState
// import {
//   Avatar,
//   AvatarFallback,
// } from "@/components/ui/avatar"
// import {
//   NavigationMenu,
//   NavigationMenuItem,
//   NavigationMenuLink,
//   NavigationMenuList,
// } from "@/components/ui/navigation-menu"

// // Import Sheet components for the mobile sidebar
// import {
//   Sheet,
//   SheetContent,
//   SheetDescription,
//   SheetHeader,
//   SheetTitle,
//   SheetTrigger,
// } from "@/components/ui/sheet"

// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu"

// import { Badge } from "@/components/ui/badge"
// import { ShoppingCart, UserRound, Menu } from 'lucide-react' 

// export default function Navbar() {
//     // 1. State to manage the open/close status of the Sheet
//     const [isMenuOpen, setIsMenuOpen] = useState(false);

//     // Array for navigation links (makes the sidebar cleaner)
//     const navLinks = [
//         { href: "/products", label: "Products" },
//         { href: "/brands", label: "Brands" },
//         { href: "/categories", label: "Categories" },
//     ];

//   return (
//     <>
//     <nav className='p-5 bg-[#F5F5F5] opacity-90 fixed top-0 w-full'>
//         <div className="container flex items-center justify-between">
//             {/* Logo Section */}
//             <div className="nav-logo ">
//             <Link href={"/"} className='flex items-center gap-1'>
//                 <Avatar className="bg-black text-white font-bold text-xl rounded-lg">
//                     <AvatarFallback>S</AvatarFallback>
//                 </Avatar>
//                 <span className='text-2xl font-bold'>ShopMart</span>
//             </Link>
//         </div>

//         {/* Desktop Navigation Links (Hidden on small screens) */}
//         <div className="nav-links hidden md:block">
//             <NavigationMenu>
//                 <NavigationMenuList className='gap-4'> 
//                     {navLinks.map((link) => (
//                         <NavigationMenuItem key={link.href}>
//                             <NavigationMenuLink asChild>
//                                 <Link href={link.href}>{link.label}</Link>
//                             </NavigationMenuLink>
//                         </NavigationMenuItem>
//                     ))}
//                 </NavigationMenuList>
//             </NavigationMenu>
//         </div>
        
//         {/* Actions/Icons */}
//         <div className="nav-actions flex items-center gap-3">
//             {/* User Dropdown (Same as before) */}
//               <DropdownMenu>
//    <DropdownMenuTrigger><UserRound className='size-6 outline-none cursor-pointer'/></DropdownMenuTrigger>
//    <DropdownMenuContent>
//      <DropdownMenuLabel>My Account</DropdownMenuLabel>
//      <DropdownMenuSeparator />
//      <Link href={"/login"}>
//          <DropdownMenuItem className='cursor-pointer'>Login</DropdownMenuItem>
//      </Link>
//     <Link href={"/register"}>
//          <DropdownMenuItem className='cursor-pointer'>Register</DropdownMenuItem>
//      </Link>   
//      <Link href={"/orders"}>
//          <DropdownMenuItem className='cursor-pointer'>Your Orders</DropdownMenuItem>
//      </Link> 
//        <Link href={"/"}>
//          <DropdownMenuItem className='cursor-pointer'>Logout</DropdownMenuItem>
//      </Link>
//    </DropdownMenuContent>
//  </DropdownMenu>

//             {/* Shopping Cart (Same as before) */}
//             <Link href={"/cart"} className='relative'>
//                 <Badge className="size-5 absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 rounded-full  ">
//                     2
//                 </Badge>
//                 <ShoppingCart className='size-6 cursor-pointer'/>
//             </Link>

//             {/* Mobile Menu (Sheet Trigger) - Added Sheet for sidebar */}
//             <div className='md:hidden'>
//                 <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
//                     <SheetTrigger asChild>
//                         <Menu className='size-6 cursor-pointer' /> 
//                     </SheetTrigger>
//                     <SheetContent side="left"> {/* Sidebar slides in from the left */}
//                         <SheetHeader className="pb-6">
//                             <SheetTitle>ShopMart Navigation</SheetTitle>
//                             <SheetDescription>
//                                 Explore products and categories.
//                             </SheetDescription>
//                         </SheetHeader>
                        
//                         {/* Mobile Links */}
//                         <div className="flex flex-col space-y-3">
//                             {navLinks.map((link) => (
//                                 <Link 
//                                     key={link.href} 
//                                     href={link.href}
//                                     className="text-lg font-medium hover:text-primary transition-colors"
//                                     onClick={() => setIsMenuOpen(false)} // Close the sheet on click
//                                 >
//                                     {link.label}
//                                 </Link>
//                             ))}
//                         </div>
//                     </SheetContent>
//                 </Sheet>
//             </div>
//         </div>
//         </div>
//     </nav>
//     </>
//   )
// }