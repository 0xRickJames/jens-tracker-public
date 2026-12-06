// components/GridA.tsx
import React from "react"
import { ToyLockerUnit, UpdateUnitData } from "../models/ToyLockerUnit"
import axios from "axios"
import UnitModal from "./UnitModal"
import { findCellColor, findUnitData } from "../lib/helpers"

interface GridAProps {
  units: ToyLockerUnit[]
  viewOnly: boolean
}

const GridA: React.FC<GridAProps> = ({ units, viewOnly }) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [modalUnitNumber, setModalUnitNumber] = React.useState("A1")

  return (
    <div className="flex flex-col items-stretch justify-center text-sm">
      <h2 className="text-center p-1 text-lg">{"<-- Roadside"}</h2>
      <h2 className="text-center p-1 text-lg">{"Building A"}</h2>
      <h2 className="text-center p-1 text-lg">
        {"(12x12 doors 14' ceilings)"}
      </h2>
      {/* Top Row */}
      <div className="flex">
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A43"
          )}`}
          onClick={() => {
            setModalUnitNumber("A43")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A43")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A44"
          )}`}
          onClick={() => {
            setModalUnitNumber("A44")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A44")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A45"
          )}`}
          onClick={() => {
            setModalUnitNumber("A45")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A45")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A46"
          )}`}
          onClick={() => {
            setModalUnitNumber("A46")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A46")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A47"
          )}`}
          onClick={() => {
            setModalUnitNumber("A47")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A47")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A48"
          )}`}
          onClick={() => {
            setModalUnitNumber("A48")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A48")}
        </div>
      </div>

      {/* Middle Rows */}
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A42"
          )}`}
          onClick={() => {
            setModalUnitNumber("A42")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A42")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A1"
          )}`}
          onClick={() => {
            setModalUnitNumber("A1")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A1")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A41"
          )}`}
          onClick={() => {
            setModalUnitNumber("A41")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A41")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A2"
          )}`}
          onClick={() => {
            setModalUnitNumber("A2")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A2")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A40"
          )}`}
          onClick={() => {
            setModalUnitNumber("A40")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A40")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A3"
          )}`}
          onClick={() => {
            setModalUnitNumber("A3")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A3")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A39"
          )}`}
          onClick={() => {
            setModalUnitNumber("A39")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A39")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A4"
          )}`}
          onClick={() => {
            setModalUnitNumber("A4")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A4")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A38"
          )}`}
          onClick={() => {
            setModalUnitNumber("A38")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A38")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A5"
          )}`}
          onClick={() => {
            setModalUnitNumber("A5")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A5")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A37"
          )}`}
          onClick={() => {
            setModalUnitNumber("A37")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A37")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A6"
          )}`}
          onClick={() => {
            setModalUnitNumber("A6")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A6")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A36"
          )}`}
          onClick={() => {
            setModalUnitNumber("A36")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A36")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A7"
          )}`}
          onClick={() => {
            setModalUnitNumber("A7")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A7")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A35"
          )}`}
          onClick={() => {
            setModalUnitNumber("A35")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A35")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A8"
          )}`}
          onClick={() => {
            setModalUnitNumber("A8")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A8")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A34"
          )}`}
          onClick={() => {
            setModalUnitNumber("A34")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A34")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A9"
          )}`}
          onClick={() => {
            setModalUnitNumber("A9")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A9")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A33"
          )}`}
          onClick={() => {
            setModalUnitNumber("A33")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A33")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A10"
          )}`}
          onClick={() => {
            setModalUnitNumber("A10")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A10")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A32"
          )}`}
          onClick={() => {
            setModalUnitNumber("A32")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A32")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A11"
          )}`}
          onClick={() => {
            setModalUnitNumber("A11")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A11")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A31"
          )}`}
          onClick={() => {
            setModalUnitNumber("A31")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A31")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A12"
          )}`}
          onClick={() => {
            setModalUnitNumber("A12")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A12")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A30"
          )}`}
          onClick={() => {
            setModalUnitNumber("A30")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A30")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A13"
          )}`}
          onClick={() => {
            setModalUnitNumber("A13")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A13")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A29"
          )}`}
          onClick={() => {
            setModalUnitNumber("A29")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A29")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A14"
          )}`}
          onClick={() => {
            setModalUnitNumber("A14")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A14")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A28"
          )}`}
          onClick={() => {
            setModalUnitNumber("A28")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A28")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A15"
          )}`}
          onClick={() => {
            setModalUnitNumber("A15")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A15")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A27"
          )}`}
          onClick={() => {
            setModalUnitNumber("A27")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A27")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A16"
          )}`}
          onClick={() => {
            setModalUnitNumber("A16")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A16")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A26"
          )}`}
          onClick={() => {
            setModalUnitNumber("A26")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A26")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A17"
          )}`}
          onClick={() => {
            setModalUnitNumber("A17")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A17")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A25"
          )}`}
          onClick={() => {
            setModalUnitNumber("A25")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A25")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A18"
          )}`}
          onClick={() => {
            setModalUnitNumber("A18")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A18")}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex">
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A24"
          )}`}
          onClick={() => {
            setModalUnitNumber("A24")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A24")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A23"
          )}`}
          onClick={() => {
            setModalUnitNumber("A23")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A23")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A22"
          )}`}
          onClick={() => {
            setModalUnitNumber("A22")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A22")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A21"
          )}`}
          onClick={() => {
            setModalUnitNumber("A21")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A21")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A20"
          )}`}
          onClick={() => {
            setModalUnitNumber("A20")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A20")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "A19"
          )}`}
          onClick={() => {
            setModalUnitNumber("A19")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "A19")}
        </div>
      </div>

      <UnitModal
        unitNumber={modalUnitNumber}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        viewOnly={viewOnly}
      />
    </div>
  )
}

export default GridA
