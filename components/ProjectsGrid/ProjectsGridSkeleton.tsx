import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
  Skeleton,
} from "@heroui/react";

interface Props {
  count?: number;
}

export function ProjectsGridSkeleton({ count = 4 }: Props) {
  return (
    <div className="space-y-8">
      {/* Filter Bar Placeholder */}
      <div className="flex flex-wrap gap-2">
        <div className="max-w-100 w-full">
          <Skeleton className="h-9 w-full rounded-lg" />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({ length: count }).map((_, index) => (
          <Card
            key={index}
            className="flex flex-col justify-between overflow-hidden"
          >
            <div className="flex flex-col gap-2">
              {/* 16:9 Preview Image Placeholder */}
              <Skeleton className="aspect-video w-full rounded-lg" />

              <div className="flex flex-col gap-2 p-4">
                <CardHeader className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Skeleton className="h-6 w-2/5 rounded-md" />
                    <Skeleton className="h-4 w-12 rounded-full" />
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <Skeleton className="h-4 w-full rounded-md" />
                    <Skeleton className="h-4 w-4/5 rounded-md" />
                  </div>
                </CardHeader>

                <CardContent className="space-y-3">
                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-2">
                    <Skeleton className="h-6 w-16 rounded-full" />
                    <Skeleton className="h-6 w-20 rounded-full" />
                    <Skeleton className="h-6 w-14 rounded-full" />
                    <Skeleton className="h-6 w-18 rounded-full" />
                  </div>
                </CardContent>
              </div>
            </div>

            <CardFooter className="flex gap-3 pt-2">
              <Skeleton className="h-8 w-28 rounded-full" />
              <Skeleton className="h-8 w-24 rounded-full" />
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
