
"use client";

import { Map, AdvancedMarker, useMap } from "@vis.gl/react-google-maps";
import React, { useEffect, useState } from "react";
import { Bus, Clock, Search } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "../ui/button";
import { busRoutes } from "@/lib/bus-data";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import Link from "next/link";
import { type BusRoute } from "@/lib/bus-data";
import { Input } from "../ui/input";

const BENGALURU_CENTER = { lat: 12.9716, lng: 77.5946 };

const BusMarker = ({ onClick, children }: { onClick: () => void; children: React.ReactNode }) => (
  <button onClick={onClick} className="focus:outline-none">
    <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-primary shadow-md transition-transform duration-200 ease-in-out hover:scale-110">
      {children}
    </div>
  </button>
);

const Polyline = (props: google.maps.PolylineOptions) => {
  const map = useMap();
  const [polyline, setPolyline] = useState<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!map) return;
    if (!polyline) {
      const p = new google.maps.Polyline();
      p.setMap(map);
      setPolyline(p);
    }

    return () => {
      if (polyline) {
        polyline.setMap(null);
      }
    };
  }, [map, polyline]);

  useEffect(() => {
    if (!polyline) return;
    polyline.setOptions(props);
  }, [polyline, props]);

  return null;
};


export function HomePage() {
  const [buses, setBuses] = useState(busRoutes.map(bus => ({ ...bus, currentLeg: 0, progress: 0 })));
  const [selectedBus, setSelectedBus] = useState<BusRoute | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setBuses(prevBuses => 
        prevBuses.map(bus => {
          const journeyRoute = bus.route.slice(0, bus.route.length -1);
          const currentLegIndex = bus.currentLeg % journeyRoute.length;
          const leg = journeyRoute[currentLegIndex];
          
          let newProgress = bus.progress + 0.05; // speed
          let newLeg = bus.currentLeg;

          if (newProgress >= 1) {
            newProgress = 0;
            newLeg = (bus.currentLeg + 1);
            if (newLeg >= journeyRoute.length) {
              newLeg = 0; // Reset to start of journey
            }
          }

          const newLat = leg.start.lat + (leg.end.lat - leg.start.lat) * newProgress;
          const newLng = leg.start.lng + (leg.end.lng - leg.start.lng) * newProgress;

          return { ...bus, progress: newProgress, currentLeg: newLeg, lat: newLat, lng: newLng };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);
  
  const findBusById = (id: string) => buses.find(bus => bus.id === id);

  return (
    <div className="relative h-full w-full">
      <div className="absolute top-4 left-1/2 z-10 w-full max-w-md -translate-x-1/2 px-4">
        <div className="flex w-full items-center space-x-2 rounded-lg bg-background p-2 shadow-lg">
          <Input
            type="text"
            placeholder="Search for your destination"
            className="flex-1 border-none focus-visible:ring-0"
          />
          <Button type="submit" size="icon">
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <Map
        defaultCenter={BENGALURU_CENTER}
        defaultZoom={12}
        gestureHandling={"greedy"}
        disableDefaultUI={true}
        className="h-full w-full"
        mapId="b3a8d754b2d56a73"
      >
        {buses.map((bus) => (
          <AdvancedMarker key={bus.id} position={{ lat: bus.lat, lng: bus.lng }}>
            <BusMarker onClick={() => setSelectedBus(bus)}>
              <Bus className="h-4 w-4 text-white" />
            </BusMarker>
          </AdvancedMarker>
        ))}
         {busRoutes.map((busRoute) => {
           const path = busRoute.route.flatMap(leg => [leg.start, leg.end]);
           return (
              <Polyline
                key={busRoute.id}
                path={path.slice(0, path.length -2)}
                strokeColor={busRoute.color}
                strokeOpacity={0.7}
                strokeWeight={5}
              />
           );
        })}
      </Map>
      
      {selectedBus && (
        <Dialog open={!!selectedBus} onOpenChange={(isOpen) => !isOpen && setSelectedBus(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{selectedBus.name}</DialogTitle>
              <DialogDescription>
                {selectedBus.startPoint} to {selectedBus.endPoint}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className={`font-medium px-2 py-1 rounded-full text-sm ${
                  selectedBus.status === 'On time' ? 'bg-green-100 text-green-800' : 
                  selectedBus.status === 'Delayed' ? 'bg-orange-100 text-orange-800' :
                  'bg-gray-100 text-gray-800'
                }`}>{selectedBus.status}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Duration</span>
                <span>{selectedBus.duration}</span>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedBus(null)}>Cancel</Button>
              <Link href={`/tickets?routeId=${selectedBus.id}`} passHref>
                <Button>Book Ticket</Button>
              </Link>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <Sheet>
        <SheetTrigger asChild>
          <div className="absolute bottom-20 left-1/2 -translate-x-1/2">
             <Button className="rounded-full shadow-lg" size="lg">Show Bus Routes</Button>
          </div>
        </SheetTrigger>
        <SheetContent side="bottom" className="rounded-t-lg">
          <SheetHeader>
            <SheetTitle>Active Bus Routes</SheetTitle>
          </SheetHeader>
          <div className="grid gap-4 py-4 max-h-[50vh] overflow-y-auto">
            {busRoutes.map(bus => (
              <Card key={bus.id} className="cursor-pointer hover:bg-accent" onClick={() => {
                const liveBus = findBusById(bus.id);
                if (liveBus) setSelectedBus(liveBus);
               }}>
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
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
