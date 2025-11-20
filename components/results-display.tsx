"use client"

import { Zap, Calendar } from "lucide-react"

interface ResultsDisplayProps {
  calculations: {
    totalDailyKwh: number
    totalMonthlyKwh: number
    totalYearlyKwh: number
    totalDailyCost: number
    totalMonthlyCost: number
    totalYearlyCost: number
  }
  rate: number
}

export default function ResultsDisplay({ calculations, rate }: ResultsDisplayProps) {
  const { totalDailyKwh, totalMonthlyKwh, totalYearlyKwh, totalDailyCost, totalMonthlyCost, totalYearlyCost } =
    calculations

  return (
    <div className="gradient-blue-glow rounded-2xl p-8 border border-primary/40 space-y-6">
      <h2 className="text-2xl font-bold text-foreground">Resumen Total</h2>

      <div className="bg-secondary/30 border border-secondary/50 rounded-lg p-6 hover:border-accent/50 transition-colors">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-primary/30 rounded-lg">
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">Consumo Diario</span>
        </div>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-accent">{totalDailyKwh.toFixed(2)}</p>
          <span className="text-sm text-muted-foreground">kWh</span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">${totalDailyCost.toFixed(2)}</p>
      </div>

      <div className="bg-secondary/30 border border-secondary/50 rounded-lg p-6 hover:border-accent/50 transition-colors">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-primary/30 rounded-lg">
            <Calendar className="w-5 h-5 text-accent" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">Consumo Mensual</span>
        </div>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-accent">{totalMonthlyKwh.toFixed(2)}</p>
          <span className="text-sm text-muted-foreground">kWh</span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">${totalMonthlyCost.toFixed(2)}</p>
      </div>

      <div className="bg-secondary/30 border border-secondary/50 rounded-lg p-6 hover:border-accent/50 transition-colors">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-primary/30 rounded-lg">
            <Calendar className="w-5 h-5 text-accent" />
          </div>
          <span className="text-sm font-medium text-muted-foreground">Consumo Anual</span>
        </div>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl font-bold text-accent">{totalYearlyKwh.toFixed(2)}</p>
          <span className="text-sm text-muted-foreground">kWh</span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">${totalYearlyCost.toFixed(2)}</p>
      </div>

      <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
        <p className="text-sm text-muted-foreground">
          Tarifa: <span className="font-semibold text-foreground">${rate.toFixed(2)}/kWh</span>
        </p>
      </div>
    </div>
  )
}
