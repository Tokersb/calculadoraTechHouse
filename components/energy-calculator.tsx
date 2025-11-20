"use client"

import { useState, useMemo } from "react"
import { Plus, Trash2, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import EnergyForm from "./energy-form"
import ResultsDisplay from "./results-display"
import DeviceBreakdown from "./device-breakdown"

export interface Device {
  id: string
  name: string
  watts: number
  quantity: number
  hoursPerDay: number
}

export default function EnergyCalculator() {
  const [devices, setDevices] = useState<Device[]>([])
  const [rate, setRate] = useState(3.5) // Default rate changed to 3.5 MXN/kWh
  const [showForm, setShowForm] = useState(true)

  const calculations = useMemo(() => {
    const deviceCalcs = devices.map((device) => {
      const dailyKwh = (device.watts * device.quantity * device.hoursPerDay) / 1000
      const monthlyKwh = dailyKwh * 30
      const yearlyKwh = dailyKwh * 365

      const dailyCost = dailyKwh * rate
      const monthlyCost = monthlyKwh * rate
      const yearlyCost = yearlyKwh * rate

      return {
        ...device,
        dailyKwh,
        monthlyKwh,
        yearlyKwh,
        dailyCost,
        monthlyCost,
        yearlyCost,
      }
    })

    const totalDailyKwh = deviceCalcs.reduce((sum, d) => sum + d.dailyKwh, 0)
    const totalMonthlyKwh = deviceCalcs.reduce((sum, d) => sum + d.monthlyKwh, 0)
    const totalYearlyKwh = deviceCalcs.reduce((sum, d) => sum + d.yearlyKwh, 0)

    const totalDailyCost = deviceCalcs.reduce((sum, d) => sum + d.dailyCost, 0)
    const totalMonthlyCost = deviceCalcs.reduce((sum, d) => sum + d.monthlyCost, 0)
    const totalYearlyCost = deviceCalcs.reduce((sum, d) => sum + d.yearlyCost, 0)

    return {
      devices: deviceCalcs,
      totalDailyKwh,
      totalMonthlyKwh,
      totalYearlyKwh,
      totalDailyCost,
      totalMonthlyCost,
      totalYearlyCost,
    }
  }, [devices, rate])

  const handleAddDevice = (device: Device) => {
    setDevices([...devices, device])
  }

  const handleRemoveDevice = (id: string) => {
    setDevices(devices.filter((d) => d.id !== id))
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-primary/40 to-accent/40 rounded-lg border border-primary/50">
              <Zap className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-balance">
              Calculadora de Consumo <span className="text-accent">Energético</span>
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">Calcula el consumo y costo de tus dispositivos</p>
        </div>

        <div className="max-w-md mx-auto mb-8 border-glow rounded-2xl p-6 backdrop-blur-sm">
          <label className="block text-sm font-medium text-foreground mb-3">Tarifa ($/kWh)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-accent text-lg">$</span>
            <Input
              type="number"
              step="0.01"
              min="0"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="pl-8 bg-input border-primary/50 focus:border-accent text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="flex flex-col gap-8">
            {/* Form Section */}
            {showForm && (
              <div className="border-glow rounded-2xl p-8 backdrop-blur-sm">
                <h2 className="text-xl font-semibold mb-6 text-accent">Agregar Dispositivo</h2>
                <EnergyForm
                  onAddDevice={(device) => {
                    handleAddDevice(device)
                    setShowForm(false)
                  }}
                />
              </div>
            )}

            {/* Device List */}
            {devices.length > 0 && (
              <div className="border-glow rounded-2xl p-8 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-accent">Dispositivos ({devices.length})</h2>
                  {!showForm && (
                    <Button
                      onClick={() => setShowForm(true)}
                      size="sm"
                      className="bg-primary/30 hover:bg-primary/50 border border-primary/50 text-foreground"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Agregar
                    </Button>
                  )}
                </div>
                <div className="space-y-3">
                  {devices.map((device) => (
                    <div
                      key={device.id}
                      className="flex items-center justify-between p-4 bg-secondary/20 rounded-lg border border-secondary/40 group hover:border-accent/50 transition-colors"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{device.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {device.watts}W × {device.quantity} × {device.hoursPerDay}h/día
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemoveDevice(device.id)}
                        className="p-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Results */}
          <div className="flex flex-col gap-8">
            {devices.length > 0 ? (
              <>
                <ResultsDisplay calculations={calculations} rate={rate} />
                <DeviceBreakdown devices={calculations.devices} />
              </>
            ) : (
              <div className="gradient-blue-glow rounded-2xl p-12 border border-primary/40 flex flex-col items-center justify-center text-center h-96">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <Zap className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Sin dispositivos</h3>
                <p className="text-muted-foreground mb-6">Agrega tu primer dispositivo para comenzar</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
