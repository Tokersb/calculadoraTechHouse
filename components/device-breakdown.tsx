"use client"

interface Device {
  id: string
  name: string
  watts: number
  quantity: number
  hoursPerDay: number
  monthlyKwh: number
  monthlyCost: number
}

interface DeviceBreakdownProps {
  devices: Device[]
}

export default function DeviceBreakdown({ devices }: DeviceBreakdownProps) {
  return (
    <div className="gradient-blue-glow rounded-2xl p-8 border border-primary/40">
      <h2 className="text-2xl font-bold text-foreground mb-6">Desglose por Dispositivo</h2>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {devices.map((device, index) => {
          const percentage = (device.monthlyKwh / devices.reduce((sum, d) => sum + d.monthlyKwh, 0)) * 100

          return (
            <div key={device.id} className="group">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-sm">{device.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {device.watts}W × {device.quantity} × {device.hoursPerDay}h
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-accent text-sm">{device.monthlyKwh.toFixed(1)} kWh</p>
                  <p className="text-xs text-muted-foreground">${device.monthlyCost.toFixed(2)}</p>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-2 bg-secondary/30 rounded-full overflow-hidden border border-secondary/40">
                <div
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-1">{percentage.toFixed(1)}% del total</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
