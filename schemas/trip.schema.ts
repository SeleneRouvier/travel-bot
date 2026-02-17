import { z } from "zod"

export const tripSchema = z.object({
  originCity: z.string().min(2, {
    message: "La ciudad de origen debe tener al menos 2 caracteres.",
  }),
  destinations: z.array(
    z.object({
      city: z.string().min(2, { message: "La ciudad debe tener al menos 2 caracteres." }),
      days: z.coerce.number().min(1, { message: "Mínimo 1 día." }),
    })
  ).min(1, { message: "Debes agregar al menos un destino." }),
  startDate: z.date({
    message: "La fecha de inicio es requerida.",
  }),
  endDate: z.date({
    message: "La fecha de fin es requerida.",
  }),
  pace: z.enum(["relaxed", "fast"], {
    message: "Selecciona un ritmo de viaje.",
  }),
  budget: z.coerce.number().min(1, {
    message: "Ingresa un presupuesto válido.",
  }),
  travelers: z.coerce.number().min(1, {
    message: "Al menos 1 viajero.",
  }),
  interests: z.string().optional(),
})

export type TripSchema = z.infer<typeof tripSchema>
