"use client"; // required for Next.js App Router

import dynamic from "next/dynamic";
import { useState } from "react";

// dynamically import ApexCharts (fixes SSR issues in Next.js)
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function TrafficDonutChart() {
  const [series] = useState([80, 20]); // Organic 100%, Paid 0%
  const [options] = useState({
    chart: {
      type: "donut",
    },
    labels: ["Organic", "Paid"],
    colors: ["#7d44b5", "#e77a4a"], // same colors as screenshot
    legend: {
      position: "bottom",
      labels: {
        colors: "#000",
      },
    },
    dataLabels: {
      enabled: false, // hide % inside donut
    },
    tooltip: {
      y: {
        formatter: (val) => `${val.toFixed(1)}%`,
      },
    },
    plotOptions: {
      pie: {
        donut: {
          size: "70%", // thickness of donut
        },
      },
    },
  });
 
  return (

    <div className="chartContainer">
      <Chart options={options} series={series} type="donut" width={300} style={{margin: "auto"}} />
      
      {/* Custom Legend with % */}
      <div className="flex flex-col mt-4 space-y-2">
        <div className="charflexLegend" style={{ borderBottom: "1px solid #bcbebeff" }}>
          <div className="sqrbox"> <span className="sqr" style={{ backgroundColor: "#7d44b5" }}></span> <span>Organic</span></div>
          <span className="value"> 80%</span>
        </div>
        <div className="charflexLegend">
          <div className="sqrbox"> <span className="sqr" style={{ backgroundColor: "#e77a4a" }}></span> <span>Paid</span></div>
          <span className="value"> 20%</span>
        </div>
      </div>
    </div>
  );
}
