"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function OrganicTrafficLineChart() {
  // ✅ Generate last 12 months with "MMM YYYY" format
  const months = Array.from({ length: 12 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (11 - i)); // go back 11 months till current
    return d.toLocaleString("default", { month: "short" }) + " " + d.getFullYear();
  });

  // ✅ Sample Organic Traffic Data (12 points)
  const trafficData = [
    120, 90, 150, 180, 200, 170,
    220, 250, 300, 280, 310, 330,
  ];

  const [series] = useState([
    {
      name: "Organic Traffic",
      data: trafficData,
    },
  ]);

  const [options] = useState({
    chart: {
      type: "line",
      zoom: { enabled: false },
      toolbar: { show: false },
    },
    stroke: {
      curve: "smooth",
      width: 3,
    },
    xaxis: {
      categories: months,
      title: { text: "Months" },
      labels: {
        rotate: -45, // tilt labels for readability
      },
    },
    yaxis: {
      title: { text: "Organic Visits" },
      min: 0,
    },
    markers: {
      size: 5,
      colors: ["#fff"],
      strokeColors: "#923208ff",
      strokeWidth: 3,
    },
    colors: ["#e77a4a"],
    grid: {
      borderColor: "#e5e7eb",
    },
    tooltip: {
      y: {
        formatter: (val) => `${val} visits`,
      },
    },
  });

  return (
    <div className="w-full max-w-4xl mx-auto">
      <Chart options={options} series={series} type="line" height={400} />
    </div>
  );
}
