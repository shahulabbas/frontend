export const fetchStats = async () => {
    const res = await fetch("http://localhost:5000/stats");
    return res.json();
};


export const fetchChartData = async () => {
    const res = await fetch("http://localhost:5000/chart-data");
    return res.json();
};