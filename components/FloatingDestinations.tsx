"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import aruba from "@/app/assets/images/places/Aruba.webp"
import calafate from "@/app/assets/images/places/Calafate.jpg"
import grecia from "@/app/assets/images/places/Grecia.jpg"
import miami from "@/app/assets/images/places/Miami.jpg"
import newYork from "@/app/assets/images/places/NewYork.jpg"
import paris from "@/app/assets/images/places/Paris.jpg"
import rio from "@/app/assets/images/places/RioDeJaneiro.webp"
// import roma from "@/app/assets/images/places/Roma.avif"
import { cn } from "@/lib/utils"

const destinations = [
  { name: "Aruba", image: aruba, flag: "🇦🇼" },
  { name: "Sur Argentino", image: calafate, flag: "🇦🇷" },
  { name: "Grecia", image: grecia, flag: "🇬🇷" },
  { name: "Miami", image: miami, flag: "🇺🇸" },
  { name: "New York", image: newYork, flag: "🇺🇸" },
  { name: "París", image: paris, flag: "🇫🇷" },
  { name: "Rio de Janeiro", image: rio, flag: "🇧🇷" },
  { name: "Roma", image: paris, flag: "🇮🇹" }, // Replaced AVIF with Paris temporarily
]

export function FloatingDestinations() {
  const [mounted, setMounted] = useState(false)
  const [rotation, setRotation] = useState(0)
  const requestRef = useRef<number>(0)
  const previousTimeRef = useRef<number>(0)

  const rx = 550 // Horizontal radius
  const ry = 300 // Vertical radius
  const speed = 0.005 // Rotation speed (degrees per ms, or simpler radians per frame)

  const animate = (time: number) => {
    if (previousTimeRef.current !== undefined) {
      const deltaTime = time - previousTimeRef.current
      // Update rotation based on time to be frame-rate independent
      // 360 degrees in 60 seconds = 6 degrees per second = 0.006 deg/ms
      setRotation((prev) => (prev + 0.006 * deltaTime) % 360)
    }
    previousTimeRef.current = time
    requestRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    setMounted(true)
    requestRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(requestRef.current)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-visible">
      <div className="relative w-0 h-0">
        {destinations.map((dest, index) => {
          const offsetAngle = (index * 360) / destinations.length
          const currentAngleRad = ((rotation + offsetAngle) * Math.PI) / 180
          
          const x = Math.cos(currentAngleRad) * rx
          const y = Math.sin(currentAngleRad) * ry

          return (
            <div
              key={dest.name}
              className="absolute left-0 top-0 will-change-transform"
              style={{
                transform: `translate(${x}px, ${y}px) translate(-50%, -50%)`,
              }}
            >
              <div 
                className="w-32 bg-white dark:bg-zinc-900 rounded-lg shadow-lg overflow-hidden border p-1"
              >
                <div className="relative h-20 w-full">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover rounded-sm"
                  />
                </div>
                <div className="text-xs font-medium text-center mt-1 truncate px-1">
                  {dest.flag} {dest.name}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
