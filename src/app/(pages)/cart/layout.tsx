import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Shop Mart | Cart',
  description: 'Your shopping cart'
}

export default function CartLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
