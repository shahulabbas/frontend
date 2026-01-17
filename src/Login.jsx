import React, { useState } from "react";

export default function Login({ onLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        fetch("http://127.0.0.1:5000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    onLogin(data.username, data.role, data.user_id);
                } else {
                    alert(data.message);
                }
            })
            .catch(err => console.error(err));
    };

    // 🔥 Admin Direct Button
    const goToAdminDashboard = () => {
        // For testing: set "admin" as user and role
        const adminUser = "admin";
        const adminRole = "admin";
        const adminId = 0; // dummy user_id
        localStorage.setItem("user", adminUser);
        localStorage.setItem("role", adminRole);
        localStorage.setItem("user_id", adminId);
        onLogin(adminUser, adminRole, adminId);
    };

    return (
        <div>
            <h3>Login</h3>
            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
            />
            <br />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
            <br />
            <button onClick={handleLogin}>Login</button>
            <hr />
            {/* Direct Admin Dashboard button */}
            <button style={{ background: "orange", color: "white" }} onClick={goToAdminDashboard}>
                Go to Admin Dashboard
            </button>
        </div>
    );
}
