
export type BusRoute = {
  id: string;
  name: string;
  startPoint: string;
  endPoint: string;
  status: 'On time' | 'Delayed';
  duration: string;
  lat: number;
  lng: number;
  color: string;
  route: { start: { lat: number; lng: number }; end: { lat: number; lng: number }; }[];
  currentLeg: number;
  progress: number;
};

export const busRoutes: Omit<BusRoute, 'currentLeg' | 'progress'>[] = [
  {
    id: 'bus-1',
    name: 'Route 500-D',
    startPoint: 'Majestic',
    endPoint: 'ITPL',
    status: 'On time',
    duration: 'Approx. 1h 30m',
    lat: 12.9767,
    lng: 77.5713,
    color: '#FF0000', // Red
    route: [
      { start: { lat: 12.9767, lng: 77.5713 }, end: { lat: 12.9719, lng: 77.5946 } }, // Majestic to MG Road
      { start: { lat: 12.9719, lng: 77.5946 }, end: { lat: 12.9784, lng: 77.6408 } }, // MG Road to Indiranagar
      { start: { lat: 12.9784, lng: 77.6408 }, end: { lat: 12.9915, lng: 77.6934 } }, // Indiranagar to Marathahalli
      { start: { lat: 12.9915, lng: 77.6934 }, end: { lat: 12.9806, lng: 77.7404 } }, // Marathahalli to ITPL
      { start: { lat: 12.9806, lng: 77.7404 }, end: { lat: 12.9767, lng: 77.5713 } }, // Return to start
    ],
  },
  {
    id: 'bus-2',
    name: 'Route 335-E',
    startPoint: 'Shivajinagar',
    endPoint: 'Electronic City',
    status: 'Delayed',
    duration: 'Approx. 1h 45m',
    lat: 12.9859,
    lng: 77.6007,
    color: '#0000FF', // Blue
    route: [
        { start: { lat: 12.9859, lng: 77.6007 }, end: { lat: 12.9293, lng: 77.6245 } }, // Shivajinagar to Koramangala
        { start: { lat: 12.9293, lng: 77.6245 }, end: { lat: 12.9100, lng: 77.6449 } }, // Koramangala to HSR Layout
        { start: { lat: 12.9100, lng: 77.6449 }, end: { lat: 12.8452, lng: 77.6602 } }, // HSR Layout to Electronic City
        { start: { lat: 12.8452, lng: 77.6602 }, end: { lat: 12.9859, lng: 77.6007 } }, // Return to start
    ],
  },
  {
    id: 'bus-3',
    name: 'Route 201-R',
    startPoint: 'Yeshwanthpur',
    endPoint: 'Bannerghatta National Park',
    status: 'On time',
    duration: 'Approx. 2h 15m',
    lat: 13.0229,
    lng: 77.5546,
    color: '#008000', // Green
    route: [
        { start: { lat: 13.0229, lng: 77.5546 }, end: { lat: 12.9767, lng: 77.5713 } }, // Yeshwanthpur to Majestic
        { start: { lat: 12.9767, lng: 77.5713 }, end: { lat: 12.9141, lng: 77.5937 } }, // Majestic to Jayanagar
        { start: { lat: 12.9141, lng: 77.5937 }, end: { lat: 12.8016, lng: 77.5891 } }, // Jayanagar to Bannerghatta Park
        { start: { lat: 12.8016, lng: 77.5891 }, end: { lat: 13.0229, lng: 77.5546 } }, // Return to start
    ],
  },
];
