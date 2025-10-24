
"use client";

import { APIProvider } from "@vis.gl/react-google-maps";
import AppLayout from "@/components/AppLayout";
import { HomePage } from "@/components/pages/HomePage";

export default function Home() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted">
        <div className="text-center">
          <p className="text-lg font-semibold">Google Maps API Key is missing.</p>
          <p className="text-muted-foreground">Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your .env.local file.</p>
        </div>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <AppLayout>
        <HomePage />
      </AppLayout>
    </APIProvider>
  );
}
