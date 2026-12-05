import { Card, CardFooter, CardHeader } from "@/components/ui/card";

// app/(pages)/categories/loading.tsx
export default function Loading() {
  return (


      <main>
        <div className="container p-5">
          <h1 className="text-2xl font-bold py-3">Categories</h1>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9 ,10].map((i) => (
              <div key={i} className="col-span-1">
                <Card className="p-1 pb-4 animate-pulse">
                  <CardHeader>
                    <div className="w-full h-96 bg-gray-200 rounded gap-5"></div>
                  </CardHeader>
                  <CardFooter className="justify-center">
                    <div className="h-5 w-24 bg-gray-200 rounded"></div>
                  </CardFooter>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </main>


  )
}