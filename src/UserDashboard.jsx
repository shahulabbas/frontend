import React, { useEffect } from "react";

export default function UserDashboard({ userId }) {

    useEffect(() => {
        const interval = setInterval(() => {
            fetch("http://127.0.0.1:5000/update-user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: userId,
                    minutes_listened: 10,
                    songs_skipped: 1,
                    playlists_created: 0
                })
            }).catch(err => console.error("Update failed", err))
        }, 60000);

        return () => clearInterval(interval)
    }, [userId])

    return (
        <div>
            <h2>Welcome User {userId}</h2>
            <p>Activity updates automatically every 1 minute</p>
            <button onClick={() => {
                localStorage.clear();
                window.location.reload();
            }}>Logout</button>
        </div>
    )
}
