// components/GridC.tsx
import React from "react"
import { ToyLockerUnit, UpdateUnitData } from "../models/ToyLockerUnit"
import axios from "axios"
import UnitModal from "./UnitModal"
import { findCellColor, findUnitData } from "../lib/helpers"

interface GridCProps {
  units: ToyLockerUnit[]
  viewOnly: boolean
}

const GridC: React.FC<GridCProps> = ({ units, viewOnly }) => {
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [modalUnitNumber, setModalUnitNumber] = React.useState("C1")

  return (
    <div className="flex flex-col items-stretch justify-center text-sm">
      <h2 className="text-center p-1 text-lg">{"<-- Roadside"}</h2>
      <h2 className="text-center p-1 text-lg">{"Building C"}</h2>
      <h2 className="text-center p-1 text-lg">
        {"(14x14 doors 16' ceilings)"}
      </h2>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C24"
          )}`}
          onClick={() => {
            setModalUnitNumber("C24")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C24")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C1"
          )}`}
          onClick={() => {
            setModalUnitNumber("C1")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C1")}
        </div>
      </div>
      {/* add cells up to C42 */}
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C23"
          )}`}
          onClick={() => {
            setModalUnitNumber("C23")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C23")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C2"
          )}`}
          onClick={() => {
            setModalUnitNumber("C2")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C2")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C22"
          )}`}
          onClick={() => {
            setModalUnitNumber("C22")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C22")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C3"
          )}`}
          onClick={() => {
            setModalUnitNumber("C3")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C3")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C21"
          )}`}
          onClick={() => {
            setModalUnitNumber("C21")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C21")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C4"
          )}`}
          onClick={() => {
            setModalUnitNumber("C4")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C4")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C20"
          )}`}
          onClick={() => {
            setModalUnitNumber("C20")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C20")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C5"
          )}`}
          onClick={() => {
            setModalUnitNumber("C5")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C5")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C19"
          )}`}
          onClick={() => {
            setModalUnitNumber("C19")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C19")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C6"
          )}`}
          onClick={() => {
            setModalUnitNumber("C6")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C6")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C18"
          )}`}
          onClick={() => {
            setModalUnitNumber("C18")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C18")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C7"
          )}`}
          onClick={() => {
            setModalUnitNumber("C7")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C7")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C17"
          )}`}
          onClick={() => {
            setModalUnitNumber("C17")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C17")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C8"
          )}`}
          onClick={() => {
            setModalUnitNumber("C8")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C8")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C16"
          )}`}
          onClick={() => {
            setModalUnitNumber("C16")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C16")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C9"
          )}`}
          onClick={() => {
            setModalUnitNumber("C9")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C9")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C15"
          )}`}
          onClick={() => {
            setModalUnitNumber("C15")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C15")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C10"
          )}`}
          onClick={() => {
            setModalUnitNumber("C10")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C10")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C14"
          )}`}
          onClick={() => {
            setModalUnitNumber("C14")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C14")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C11"
          )}`}
          onClick={() => {
            setModalUnitNumber("C11")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C11")}
        </div>
      </div>
      <div className="flex">
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C13"
          )}`}
          onClick={() => {
            setModalUnitNumber("C13")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C13")}
        </div>
        <div
          className={`w-1/2  py-2 border border-gray-950 text-black text-center hover:bg-green-200 cursor-pointer ${findCellColor(
            units,
            "C12"
          )}`}
          onClick={() => {
            setModalUnitNumber("C12")
            setIsModalOpen(true)
          }}
        >
          {findUnitData(units, "C12")}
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

export default GridC
