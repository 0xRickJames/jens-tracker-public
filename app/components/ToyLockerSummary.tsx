import React from "react"

const ToyLockerSummary = () => {
  return (
    <div className="mt-4 rounded border border-gray-300 lg:w-64">
      <h2 className="m-2 p-2 text-center lg:text-lg">Color key</h2>
      <ul className="text-black">
        <li className="m-1 bg-green-500 p-1">Vacant</li>
        <li className="m-1 bg-purple-500 p-1">Rented</li>
        <li className="m-1 bg-gray-400 p-1">Reserved</li>
        <li className="m-1 bg-red-500 p-1">Needs attention</li>
        <li className="m-1 bg-yellow-300 p-1">30 days notice</li>
        <li className="m-1 bg-blue-500 p-1">VIP</li>
      </ul>
    </div>
  )
}

export default ToyLockerSummary
