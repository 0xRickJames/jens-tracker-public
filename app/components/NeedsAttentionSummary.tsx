import React from "react"

const NeedsAttentionSummary = () => {
  return (
    <div className="mt-4 w-96 rounded border border-gray-300 text-xl lg:w-64">
      <h2 className="m-2 p-2 text-center lg:text-lg">Needs Attention Summary</h2>
      <p className="m-1 bg-gray-400 p-3 text-black">
        Maintenance notes are not included.
      </p>
    </div>
  )
}

export default NeedsAttentionSummary
