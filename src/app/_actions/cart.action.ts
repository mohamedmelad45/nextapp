"use server"
import { getUserToken } from "@/lib/auth";

export async function addToCart(productId: string) {
  const token = await getUserToken()
  if (!token) {
    throw new Error("you are not have access to go there")
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart`, {
    method: "POST",
    body: JSON.stringify({ productId }),
    headers: {
      "Content-type": "application/json",
      token: token
    }
  })
  const data = await response.json()
  return data
}

export async function getLoggedUserCart() {
  const token = await getUserToken()
  if (!token) {
    return null
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart`, {
    headers: {
      "Content-type": "application/json",
      token: token
    }
  })

  if (!response.ok) {
    return null
  }

  const data = await response.json()
  return data
}

export async function deleteCartItem(prodId: string) {
  const token = await getUserToken()
  if (!token) {
    throw new Error("you are not have access to go there")
  }
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart/${prodId}`, {
    method: "DELETE",
    headers: {
      "Content-type": "application/json",
      token
    }
  })
  const data = await response.json()
  return data
}

export async function updateCartItem(prodId: string, productCount: number) {
  const token = await getUserToken()
  if (!token) {
    throw new Error("you are not have access to go there")
  }
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart/${prodId}`, {
    method: "PUT",
    body: JSON.stringify({ count: productCount }),
    headers: {
      "Content-type": "application/json",
      token
    }
  })
  const data = await response.json()
  return data
}

export async function clearUserCart() {
  const token = await getUserToken()
  if (!token) {
    throw new Error("you are not have access to go there")
  }
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/cart`, {
    method: "DELETE",
    headers: {
      "Content-type": "application/json",
      token
    }
  })
  const data = await response.json()
  return data
}