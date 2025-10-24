
import { busRoutes } from "@/lib/bus-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Bus, Clock } from "lucide-react";

export function SavedPage() {
  // Using the first two routes as demo saved routes
  const savedRoutes = busRoutes.slice(0, 2);

  return (
    <div className="p-4 bg-secondary/30 min-h-full">
      <h1 className="text-2xl font-bold mb-4 container max-w-md">Saved Routes</h1>
      <div className="grid gap-4 max-w-md mx-auto">
        {savedRoutes.map(bus => (
          <Card key={bus.id} className="cursor-pointer hover:bg-accent">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{bus.name}</span>
                <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                    bus.status === 'On time' ? 'bg-green-100 text-green-800' : 
                    bus.status === 'Delayed' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>{bus.status}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4">
                    <Bus className="h-5 w-5 text-primary"/>
                    <p className="font-semibold">{bus.startPoint}</p>
                </div>
                <div className="pl-2.5">
                  <Separator orientation="vertical" className="h-6 w-px bg-border ml-2 my-1" />
                </div>
                <div className="flex items-center gap-4">
                    <Bus className="h-5 w-5 text-primary"/>
                    <p className="font-semibold">{bus.endPoint}</p>
                </div>
                <Separator className="my-3"/>
                 <div className="flex items-center gap-2 text-muted-foreground text-sm">
                    <Clock className="h-4 w-4" />
                    <span>{bus.duration}</span>
                </div>
            </CardContent>
          </Card>
        ))}
         {savedRoutes.length === 0 && (
            <div className="text-center text-muted-foreground pt-10">
                <p>You haven't saved any routes yet.</p>
            </div>
         )}
      </div>
    </div>
  );
}
