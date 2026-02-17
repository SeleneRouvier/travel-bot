"use client";

import { useState } from "react";
import Image from "next/image";
import bgImage from "@/app/assets/images/background.png";
import { FloatingDestinations } from "@/components/FloatingDestinations";
import { TripForm } from "@/components/TripForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [started, setStarted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImage}
          alt="Background"
          fill
          className="object-cover"
          placeholder="blur"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="w-full max-w-4xl space-y-8 relative z-10 flex flex-col items-center">
        {!started ? (
          <>
            <FloatingDestinations />
            <div className="text-center space-y-6 max-w-2xl mx-auto py-12">
              <h1 className="text-5xl font-bold tracking-tight text-white drop-shadow-md">
                Planeá tu próximo viaje en minutos!
              </h1>
              <p className="text-xl text-white/90 drop-shadow-sm font-medium">
                Descubrí el itinerario perfecto para tu próximo destino, adaptado a tus gustos y preferencias.
              </p>
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 rounded-full shadow-xl hover:scale-105 transition-transform duration-200 cursor-pointer" 
                onClick={() => setStarted(true)}
              >
                Comenzar
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="text-center space-y-2">
              <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-md">
                Tu Agente de Viajes
              </h1>
              <p className="text-lg text-white/90 font-medium">
                Completa el formulario y dejá que nuestro agente de viajes planifique todo por vos!
              </p>
            </div>

            <Card className="py-6 w-full">
              <CardHeader>
                <CardTitle>Detalles del Viaje</CardTitle>
              </CardHeader>
              <CardContent>
                <TripForm />
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
