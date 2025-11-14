"use client";
import { ArrowLeftRight } from "lucide-react";
import React, { useState } from "react";

export default function EmptyLegsForm() {
  const [fromAirport, setFromAirport] = useState("");
  const [toAirport, setToAirport] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [flexibility, setFlexibility] = useState(0);
  const [searchRadius, setSearchRadius] = useState(100);
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSwap = () => {
    const t = fromAirport;
    setFromAirport(toAirport);
    setToAirport(t);
  };

  return (
    <div className="flex justify-center px-5 py-[50px]">
      <form
        className="
          w-full max-w-[900px]
          bg-white
          rounded-3xl
          p-10
          border border-[#e5e7eb]
          shadow-[0_8px_40px_rgba(0,0,0,0.08)]
        ">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 mb-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              From Airport
            </label>
            <input
              type="text"
              value={fromAirport}
              onChange={(e) => setFromAirport(e.target.value)}
              placeholder="Search by ICAO, name, or city..."
              className="
                w-full
                px-5 py-4
                border-2 border-[#e5e7eb]
                rounded-xl
                text-[16px] text-[#374151]
                bg-white
                transition-all duration-300
                focus:ring-2 focus:ring-blue-500 focus:outline-none
                box-border
              "
            />
          </div>
          <div className="flex items-end justify-center pb-2">
            <button
              type="button"
              onClick={handleSwap}
              className="
              w-8 h-8
                flex items-center justify-center
                rounded-full
                hover:bg-[#3a8dfa2e] transition
              ">
              <ArrowLeftRight className="w-7 h-7 text-[#245597]" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              To Airport
            </label>
            <input
              type="text"
              value={toAirport}
              onChange={(e) => setToAirport(e.target.value)}
              placeholder="Search by ICAO, name, or city..."
              className="
                w-full
                px-5 py-4
                border-2 border-[#e5e7eb]
                rounded-xl
                text-[16px] text-[#374151]
                bg-white
                transition-all duration-300
                focus:ring-2 focus:ring-blue-500
              "
            />
          </div>
        </div>

        <label className="flex items-center mb-6 cursor-pointer">
          <input
            type="checkbox"
            checked={showAdvanced}
            onChange={() => setShowAdvanced(!showAdvanced)}
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-2 text-sm font-medium text-gray-700">
            Advanced Options
          </span>
        </label>

        {showAdvanced && (
          <>
            <div
              className="
                mb-8 p-6
                border border-[#e5e7eb]
                rounded-2xl
                bg-[#f9fbfc]
                shadow-[0_4px_20px_rgba(0,0,0,0.05)]
              ">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search Date
                  </label>
                  <input
                    type="date"
                    value={searchDate}
                    onChange={(e) => setSearchDate(e.target.value)}
                    className="
                      w-full
                      px-5 py-4
                      border-2 border-[#e5e7eb]
                      rounded-xl
                      text-[16px]
                      focus:ring-2 focus:ring-blue-500
                    "
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Select a date to search for available empty legs around this
                    time
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date Flexibility
                  </label>

                  <div className="flex items-center gap-3 ">
                    <input
                      type="range"
                      min="0"
                      max="7"
                      value={flexibility}
                      onChange={(e) => setFlexibility(Number(e.target.value))}
                      className="flex-1 accent-blue-600"
                    />
                    <span
                      className="
                      px-3 py-4
                      bg-blue-500 text-white
                      rounded-full
                      text-xs font-semibold
                    ">
                      ±{flexibility} days
                    </span>
                  </div>

                  <p className="text-xs text-gray-500 mt-2">
                    How flexible are you with the date?
                  </p>
                </div>
              </div>
            </div>

            <div
              className="
                p-6
                border border-[#e5e7eb]
              bg-[#f9fbfc]
                rounded-2xl
                shadow-[0_4px_20px_rgba(0,0,0,0.05)]
              ">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Search Radius
              </label>

              <div className="text-center mb-4">
                <span className="text-4xl font-bold text-blue-600">
                  {searchRadius}
                </span>
                <span className="ml-1 text-gray-500 text-sm">NM</span>
              </div>

              <input
                type="range"
                min="0"
                max="500"
                value={searchRadius}
                onChange={(e) => setSearchRadius(Number(e.target.value))}
                className="w-full accent-blue-600"
              />

              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Exact Match</span>
                <span>Nearby</span>
                <span>Regional</span>
                <span>Wide Area</span>
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Adjust search radius around selected airports
              </p>
            </div>
          </>
        )}

        <div className="flex gap-4 mt-10 justify-center">
          <button
            type="submit"
            className="
              px-8 py-4
              text-white text-sm font-semibold
              rounded-[10px]
              bg-[linear-gradient(135deg,#274879_0%,#002373_100%)]
              shadow-[0_4px_12px_rgba(39,72,121,0.3)]
              transition-all duration-300
              hover:shadow-[0_8px_24px_rgba(39,72,121,0.5)]
              hover:scale-105
              active:scale-95">
            Search Empty Legs
          </button>

          <button
            type="reset"
            onClick={() => {
              setFromAirport("");
              setToAirport("");
              setSearchDate("");
              setFlexibility(0);
              setSearchRadius(100);
            }}
            className="
              px-8 py-4
              bg-[#6b7280] text-white
              font-semibold text-sm
              rounded-[10px]
              shadow-[0_4px_12px_rgba(107,114,128,0.3)]
              transition-all duration-300
              hover:shadow-[0_8px_24px_rgba(107,114,128,0.5)]
              hover:scale-105
              active:scale-95
            ">
            Clear Form
          </button>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-gray-400 shadow-md p-2 rounded-md">
            Powered by FlyEasy
          </span>
        </div>
      </form>
    </div>
  );
}
