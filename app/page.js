
"use client";

import { useState } from "react";

const buildings = [
  "Maddox", "Spencer", "Abernathy", "Maintenance",
  "EMT", "Auto Science", "Library", "Armory",
  "Waldron", "Mt Ida", "Dorm A", "Dorm B",
  "Dorm C", "Dorm D", "Trailers", "Bucks Crossing",
  "The Rack", "Ouachita Center", "The Indoor"
];

export default function Home() {
  const [selected, setSelected] = useState("");

  return (
    <main style={{
      minHeight: "100vh",
      background: "#101820",
      color: "white",
      padding: "24px",
      fontFamily: "Arial"
    }}>
      <h1>Campus HVAC Manager</h1>
      <p>Building Filter Maintenance</p>

      <section style={{
        background: "#1d2b36",
        padding: "18px",
        borderRadius: "12px",
        marginTop: "24px"
      }}>
        <h2>Campus Buildings</h2>
        <p>{buildings.length} buildings</p>

        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            borderRadius: "8px",
            fontSize: "16px"
          }}
        >
          <option value="">Choose a building</option>
          {buildings.map((building) => (
            <option key={building} value={building}>
              {building}
            </option>
          ))}
        </select>

        {selected && (
          <h3 style={{ marginTop: "20px" }}>
            Selected: {selected}
          </h3>
        )}
      </section>

      <p style={{ color: "#aab7c4", marginTop: "30px" }}>
        Filter schedules and stockroom management coming next.
      </p>
    </main>
  );
}
