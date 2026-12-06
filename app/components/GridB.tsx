// components/GridB.tsx
import React from "react"
import { ToyLockerUnit, UpdateUnitData } from "../models/ToyLockerUnit"
import axios from "axios"
import UnitModal from "./UnitModal"
import { findCellColor, findUnitData } from "../lib/helpers"

interface GridBProps {
  units: ToyLockerUnit[]
  viewOnly: boolean
}

const GridB: React.FC<GridBProps> = ({ units, viewOnly }) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [modalUnitNumber, setModalUnitNumber] = React.useState("B1")

  return (
    <div className="flex flex-col items-stretch justify-center text-sm">
      <h2 className="text-center p-1 text-lg">{"<-- Roadside"}</h2>
      <h2 className="text-center p-1 text-lg">{"Building B"}</h2>
      <h2 className="text-center p-1 text-lg">
        {"(14x14 doors 16' ceilings)"}
      </h2>

      {/* Middle Rows */}
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B17"
          )}`}
          onClick={() => {
            setModalUnitNumber("B17")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B17")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B16"
          )}`}
          onClick={() => {
            setModalUnitNumber("B16")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B16")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B18"
          )}`}
          onClick={() => {
            setModalUnitNumber("B18")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B18")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B15"
          )}`}
          onClick={() => {
            setModalUnitNumber("B15")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B15")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B19"
          )}`}
          onClick={() => {
            setModalUnitNumber("B19")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B19")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B14"
          )}`}
          onClick={() => {
            setModalUnitNumber("B14")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B14")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B20"
          )}`}
          onClick={() => {
            setModalUnitNumber("B20")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B20")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B13"
          )}`}
          onClick={() => {
            setModalUnitNumber("B13")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B13")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B21"
          )}`}
          onClick={() => {
            setModalUnitNumber("B21")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B21")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B12"
          )}`}
          onClick={() => {
            setModalUnitNumber("B12")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B12")}
        </div>
      </div>
      {/* add cells up to B42 */}
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B22"
          )}`}
          onClick={() => {
            setModalUnitNumber("B22")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B22")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B11"
          )}`}
          onClick={() => {
            setModalUnitNumber("B11")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B11")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B23"
          )}`}
          onClick={() => {
            setModalUnitNumber("B23")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B23")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B10"
          )}`}
          onClick={() => {
            setModalUnitNumber("B10")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B10")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B24"
          )}`}
          onClick={() => {
            setModalUnitNumber("B24")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B24")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B9"
          )}`}
          onClick={() => {
            setModalUnitNumber("B9")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B9")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B25"
          )}`}
          onClick={() => {
            setModalUnitNumber("B25")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B25")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B8"
          )}`}
          onClick={() => {
            setModalUnitNumber("B8")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B8")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B26"
          )}`}
          onClick={() => {
            setModalUnitNumber("B26")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B26")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B7"
          )}`}
          onClick={() => {
            setModalUnitNumber("B7")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B7")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B27"
          )}`}
          onClick={() => {
            setModalUnitNumber("B27")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B27")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B6"
          )}`}
          onClick={() => {
            setModalUnitNumber("B6")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B6")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B28"
          )}`}
          onClick={() => {
            setModalUnitNumber("B28")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B28")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B5"
          )}`}
          onClick={() => {
            setModalUnitNumber("B5")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B5")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B29"
          )}`}
          onClick={() => {
            setModalUnitNumber("B29")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B29")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B4"
          )}`}
          onClick={() => {
            setModalUnitNumber("B4")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B4")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B30"
          )}`}
          onClick={() => {
            setModalUnitNumber("B30")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B30")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B3"
          )}`}
          onClick={() => {
            setModalUnitNumber("B3")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B3")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B31"
          )}`}
          onClick={() => {
            setModalUnitNumber("B31")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B31")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B2"
          )}`}
          onClick={() => {
            setModalUnitNumber("B2")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B2")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B32"
          )}`}
          onClick={() => {
            setModalUnitNumber("B32")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B32")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B1"
          )}`}
          onClick={() => {
            setModalUnitNumber("B1")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B1")}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="flex">
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B33"
          )}`}
          onClick={() => {
            setModalUnitNumber("B33")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B33")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B34"
          )}`}
          onClick={() => {
            setModalUnitNumber("B34")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B34")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B35"
          )}`}
          onClick={() => {
            setModalUnitNumber("B35")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B35")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B36"
          )}`}
          onClick={() => {
            setModalUnitNumber("B36")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B36")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B37"
          )}`}
          onClick={() => {
            setModalUnitNumber("B37")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B37")}
        </div>
        <div
          className={`w-1/6  border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "B38"
          )}`}
          onClick={() => {
            setModalUnitNumber("B38")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "B38")}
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

export default GridB
