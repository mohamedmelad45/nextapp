import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-4 bg-gray-50 dark:bg-gray-900">
      <Card className="w-full max-w-lg text-center shadow-2xl">
        
        <CardHeader className="space-y-4">
          <h1 className="text-9xl font-extrabold text-red-600 dark:text-red-400">404</h1>
          <CardTitle className="text-3xl sm:text-4xl font-bold">
            Page Not Found
          </CardTitle>
          <CardDescription className="text-lg text-gray-500 dark:text-gray-400">
            Oops! It looks like you&apos;ve wandered off the map.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <p className="text-md">
            The product or page you were looking for doesn&apos;t exist, or has been moved.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            {/* Directs to the homepage */} 
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/">
                Go to Homepage
              </Link>
            </Button>
            
            {/* Directs to the product listing page */}
            <Button asChild variant="outline" size="lg">
              <Link href="/products">
                View All Products
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}