
"use client";

import { useSearchParams } from 'next/navigation';
import { busRoutes, type BusRoute } from '@/lib/bus-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Bus, Clock, QrCode } from 'lucide-react';

function Ticket({ ticket }: { ticket: BusRoute }) {
  return (
    <Card className="max-w-md mx-auto bg-gradient-to-br from-primary/10 to-background">
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          <span>{ticket.name}</span>
          <span className="text-primary font-bold text-lg">M-TICKET</span>
        </CardTitle>
        <CardDescription>{ticket.startPoint} to {ticket.endPoint}</CardDescription>
      </CardHeader>
      <CardContent>
        <Separator className="my-4" />
        <div className="flex justify-between items-center">
            <div className="space-y-2">
                <div className="flex items-center gap-2">
                    <Bus className="h-5 w-5 text-primary"/>
                    <span className="font-semibold">{ticket.startPoint}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-muted-foreground"/>
                    <span className="text-muted-foreground">{ticket.duration}</span>
                </div>
            </div>
            <QrCode className="h-20 w-20 text-foreground" />
        </div>
        <Separator className="my-4" />
        <div className="text-center text-muted-foreground text-sm">
            <p>Show this ticket to the conductor.</p>
            <p>Valid for one journey on the specified route.</p>
        </div>
      </CardContent>
    </Card>
  );
}


export function TicketsPage() {
  const searchParams = useSearchParams();
  const routeId = searchParams.get('routeId');
  
  // If a routeId is passed, find that ticket. Otherwise, show the first route as a demo.
  const ticketToShow = routeId 
    ? busRoutes.find(route => route.id === routeId)
    : busRoutes.length > 0 ? { ...busRoutes[0], currentLeg: 0, progress: 0 } : null;

  return (
    <div className="p-4 bg-secondary/30 min-h-full">
      <h1 className="text-2xl font-bold mb-4 container max-w-md">My Tickets</h1>
      {ticketToShow ? (
        <Ticket ticket={ticketToShow} />
      ) : (
        <div className="text-center text-muted-foreground pt-10">
          <p>You have no active tickets.</p>
          <p>Book a ticket from the home screen map.</p>
        </div>
      )}
    </div>
  );
}
