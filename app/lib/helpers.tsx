import { ToyLockerUnit } from "../models/ToyLockerUnit"
import { unitSizes } from "./unitSizes"

export const findCellColor = (units: ToyLockerUnit[], unitNumber: string) => {
  const unit = units.find((u) => u.unitNumber === unitNumber)

  // Define the specific color mappings
  const colorMap: { [key: string]: string } = {
    red: "bg-red-500",
    pink: "bg-red-200", // Your custom mapping for "pink"
    blue: "bg-blue-500",
    gray: "bg-gray-400",
    purple: "bg-purple-500",
    yellow: "bg-yellow-300",
    green: "bg-green-500", // Default green
  }

  // Occupancy colors come from the database, so public cells stay neutral.
  return unit?.color ? colorMap[unit.color] || "bg-slate-200" : "bg-slate-200"
}

export const findUnitData = (_units: ToyLockerUnit[], unitNumber: string) => {
  return (
    <div>
      <div className="text-md font-bold">{unitNumber}</div>
      <div className="text-xs">{unitSizes[unitNumber] || ""}</div>
    </div>
  )
}
