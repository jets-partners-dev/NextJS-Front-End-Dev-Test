import React from "react";
import EmptyLegsForm from "./EmptyLegsForm";
import BookingBestPractices from "./BookingBestPractices";

export default function SearchEmptyLegs() {
  return (
    <div className="min-h-screen bg-[#fafbfd] py-12 px-4">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-[#274879] mb-3">
          Search Empty Legs
        </h1>
        <div className="mx-auto mt-1 w-12 h-[3px] bg-[#274879] rounded"></div>
      </div>
      <EmptyLegsForm />
      <BookingBestPractices />
    </div>
  );
}
