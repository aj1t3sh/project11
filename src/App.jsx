import React from "react";
import "./index.css";

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen">

      <nav className="bg-white text-black p-4 m-4">
        <h1 className="text-lg font-bold mb-4">Student Attendance Dashboard</h1>
        <p className="text-black mb-1">Name: Ajitesh Karan</p>
        <p>Register Number: 2500032236</p>
        <p>Department: CSE</p>
      </nav>

      <div className="p-4 space-y-4">

        <div className="bg-green-200 p-4 rounded">
          <h2 className="font-bold">Mathematics for AI</h2>
          <p>Attendance: 88%</p>
        </div>

        <div className="bg-green-200 p-4 rounded">
          <h2 className="font-bold">Language Skills</h2>
          <p>Attendance: 94%</p>
        </div>

        <div className="bg-yellow-200 p-4 rounded">
          <h2 className="font-bold">DSA</h2>
          <p>Attendance: 74%</p>
        </div>

        <div className="bg-yellow-200 p-4 rounded">
          <h2 className="font-bold">DDCA</h2>
          <p>Attendance: 68%</p>
        </div>

        <div className="bg-red-200 p-4 rounded">
          <h2 className="font-bold">FEDFUI</h2>
          <p>Attendance: 55%</p>
        </div>

      </div>
    </div>
  );
}