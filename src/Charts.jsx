import React from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";


ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);


function Charts({ data }) {
    const chartConfig = {
        labels: Object.keys(data),
        datasets: [
            {
                label: "Churn Rate by Subscription Type",
                data: Object.values(data)
            }
        ]
    };


    return (
        <div style={{ width: "600px" }}>
            <h3>Churn Analytics</h3>
            <Bar data={chartConfig} />
        </div>
    );
}


export default Charts;