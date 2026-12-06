"use client"

import React from "react"
import { unitSizes } from "../lib/unitSizes"

interface Props {
  isOpen: boolean
  onClose: () => void
  unitNumber: string
  viewOnly: boolean
}

const UnitModal: React.FC<Props> = ({ isOpen, onClose, unitNumber }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/50">
      <div className="m-auto max-w-sm rounded-lg bg-slate-500 p-5 text-white">
        <p className="mb-4 text-lg font-bold">
          Unit {unitNumber}
          {unitSizes[unitNumber] ? ` · ${unitSizes[unitNumber]}` : ""}
        </p>
        <p className="mb-4 text-sm">
          Tenant name, phone, lock code, and lease dates are not shown.
        </p>
        <button
          className="bg-slate-200 px-3 py-1 text-black"
          type="button"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default UnitModal
