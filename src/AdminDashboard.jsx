import React, { useEffect, useState } from "react";

export default function AdminDashboard() {

    const [stats, setStats] = useState({});
    const [chart, setChart] = useState({});

    useEffect(() => {
        const loadData = () => {
            fetch("http://127.0.0.1:5000/stats")
                .then(res => res.json()).then(setStats)
                .catch(console.error)

            fetch("http://127.0.0.1:5000/chart-data")
                .then(res => res.json()).then(setChart)
                .catch(console.error)
        }

        loadData();
        const interval = setInterval(loadData, 5000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div>
            <h2>Admin Dashboard</h2>
            <p>Total Users: {stats.total_users}</p>
            <p>Churn Rate: {stats.churn_rate}</p>

            <h3>Churn by Subscription</h3>
            {Object.keys(chart).map(k => (
                <p key={k}>{k}: {chart[k]}</p>
            ))}

            <button onClick={() => {
                localStorage.clear();
                window.location.reload();
            }}>Logout</button>
        </div>
    )
}
