// app/products/[slug]/loading.tsx

import { Skeleton } from "@/components/ui/skeleton"; // Adjust path as necessary
import { Separator } from "@/components/ui/separator"; // Optional, for structure

export default function Loading() {
  return (
    <div className="container mx-auto py-10 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* === Left Column: Product Image/Gallery Skeleton (2/3 width on large screens) === */}
        <div className="lg:col-span-2">
          {/* Main Image */}
          <Skeleton className="w-full h-[400px] lg:h-[550px] rounded-lg mb-6" />
          
          {/* Thumbnail Gallery */}
          <div className="flex space-x-3 overflow-hidden">
            <Skeleton className="w-20 h-20 rounded-md" />
            <Skeleton className="w-20 h-20 rounded-md" />
            <Skeleton className="w-20 h-20 rounded-md" />
            <Skeleton className="w-20 h-20 rounded-md hidden sm:block" />
            <Skeleton className="w-20 h-20 rounded-md hidden sm:block" />
          </div>
        </div>

        {/* === Right Column: Product Details Skeleton (1/3 width on large screens) === */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Product Title */}
          <Skeleton className="h-10 w-3/4" />
          
          {/* Rating and Reviews */}
          <div className="flex space-x-2">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-5 w-16" />
          </div>
          
          <Separator />

          {/* Price */}
          <Skeleton className="h-8 w-1/3" />
          
          {/* Description Snippet */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>

          {/* Size/Color Selectors */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" /> {/* Label */}
            <div className="flex space-x-2">
              <Skeleton className="h-8 w-12 rounded-full" />
              <Skeleton className="h-8 w-12 rounded-full" />
              <Skeleton className="h-8 w-12 rounded-full" />
            </div>
          </div>
          
          <Separator />
          
          {/* Add to Cart Button */}
          <Skeleton className="h-12 w-full rounded-md" />
        </div>
      </div>
    </div>
  );
}
