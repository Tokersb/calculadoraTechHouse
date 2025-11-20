"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Device } from "./energy-calculator"

interface EnergyFormProps {
  onAddDevice: (device: Device) => void
}

export default function EnergyForm({ onAddDevice }: EnergyFormProps) {
  const [name, setName] = useState("")
  const [watts, setWatts] = useState("")
  const [quantity, setQuantity] = useState("1")
  const [hoursPerDay, setHoursPerDay] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !watts || !quantity || !hoursPerDay) {
      alert("Por favor completa todos los campos")
      return
    }

    const device: Device = {
      id: Date.now().toString(),
      name,
      watts: Number(watts),
      quantity: Number(quantity),
      hoursPerDay: Number(hoursPerDay),
    }

    onAddDevice(device)

    // Reset form
    setName("")
    setWatts("")
    setQuantity("1")
    setHoursPerDay("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Nombre del dispositivo</label>
        <Input
          type="text"
          placeholder="Ej: Nevera, TV, Lavadora"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-input border-primary/50 focus:border-accent text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Potencia (W)</label>
          <Input
            type="number"
            placeholder="Ej: 1500"
            value={watts}
            onChange={(e) => setWatts(e.target.value)}
            className="bg-input border-primary/50 focus:border-accent text-foreground placeholder:text-muted-foreground"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Cantidad</label>
          <Input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="bg-input border-primary/50 focus:border-accent text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Horas de uso por día</label>
        <Input
          type="number"
          step="0.5"
          placeholder="Ej: 8"
          value={hoursPerDay}
          onChange={(e) => setHoursPerDay(e.target.value)}
          className="bg-input border-primary/50 focus:border-accent text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/80 hover:to-accent/80 text-accent-foreground font-semibold py-6 rounded-lg transition-all duration-300 glow-primary"
      >
        Calcular
      </Button>
    </form>
  )
}
