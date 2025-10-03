"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// fix SSR issue in Next.js
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export default function SeoKeywordsColumnChart() {
  // ✅ Generate last 12 months (MMM YYYY)
  const months = Array.from({ length: 12 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (11 - i));
    return d.toLocaleString("default", { month: "short" }) + " " + d.getFullYear();
  });

  // ✅ Sample stacked data (replace with real values)
  const [series] = useState([
    {
      name: "1 - 3",
      data: [5, 10, 15, 20, 18, 22, 25, 28, 30, 35, 40, 42],
    },
    {
      name: "4 - 10",
      data: [20, 25, 30, 28, 32, 40, 45, 48, 52, 55, 60, 65],
    },
    {
      name: "11 - 50",
      data: [50, 60, 55, 65, 70, 72, 78, 85, 90, 95, 100, 110],
    },
    {
      name: "51 - 100",
      data: [40, 42, 45, 50, 55, 60, 62, 65, 70, 75, 80, 85],
    },
  ]);

  const [options] = useState({
    chart: {
      type: "bar",
      stacked: true,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
      },
    },
    xaxis: {
      categories: months,
      labels: {
        rotate: -45,
      },
    },
    yaxis: {
      title: { text: "Keywords" },
    },
    colors: ["#80EEC0", "#F4D35E", "#FFA36C", "#FF6B6B"],
    legend: {
      position: "top",
      horizontalAlign: "right",
    },
    fill: {
      opacity: 1,
    },
    grid: {
      borderColor: "#e5e7eb",
    },
    tooltip: {
      y: {
        formatter: (val) => `${val} keywords`,
      },
    },
  });

  return (
    <div className="w-full max-w-5xl mx-auto">
      <Chart options={options} series={series} type="bar" height={400} />
    </div>
  );
}
