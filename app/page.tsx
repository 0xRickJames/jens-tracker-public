"use client"

import React from "react"
import GridA from "./components/GridA"
import GridB from "./components/GridB"
import GridC from "./components/GridC"
import ToyLockerSummary from "./components/ToyLockerSummary"
import NeedsAttentionSummary from "./components/NeedsAttentionSummary"
import VacantUnitsSummary from "./components/VacantUnitsSummary"
import { ToyLockerUnit } from "./models/ToyLockerUnit"

export default function Tracker() {
  const units: ToyLockerUnit[] = []

  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="mt-6 text-2xl font-bold">Unit Tracker</h1>
      <p className="mx-4 mb-4 max-w-2xl text-center">
        Floor plan of the three buildings. Tenant records are not shown.
      </p>
      <div className="container mx-auto">
        <div className="flex-col lg:grid lg:grid-cols-3 lg:gap-4">
          <div className="flex justify-center lg:hidden">
            <VacantUnitsSummary />
          </div>
          <div className="flex justify-center lg:hidden">
            <ToyLockerSummary />
          </div>
          <div className="flex justify-center lg:hidden">
            <NeedsAttentionSummary />
          </div>
          <div className="mx-4 my-4">
            <GridA units={units} viewOnly />
          </div>
          <div className="mx-4 my-4">
            <GridB units={units} viewOnly />
          </div>
          <div className="mx-4 my-4">
            <GridC units={units} viewOnly />
            <div className="hidden justify-center lg:flex">
              <VacantUnitsSummary />
            </div>
            <div className="hidden justify-center lg:flex">
              <ToyLockerSummary />
            </div>
            <div className="hidden justify-center lg:flex">
              <NeedsAttentionSummary />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
