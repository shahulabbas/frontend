import React, { useState, useEffect } from "react";
import Login from "./Login";
import Register from "./Register";
import UserDashboard from "./UserDashboard";
import AdminDashboard from "./AdminDashboard";

export default function App() {
    const [user, setUser] = useState(localStorage.getItem("user") || "");
    const [role, setRole] = useState(localStorage.getItem("role") || "");
    const [page, setPage] = useState("login");

    useEffect(() => {
        if (user) localStorage.setItem("user", user);
        if (role) localStorage.setItem("role", role);
    }, [user, role]);

    if (user) {
        return role === "admin" ? <AdminDashboard /> : <UserDashboard userId={localStorage.getItem("user_id")} />
    }

    return (
        <div style={{ margin: 20 }}>
            {page === "login" ? (
                <>
                    <Login onLogin={(username, userRole, userId) => {
                        setUser(username);
                        setRole(userRole);
                        localStorage.setItem("user_id", userId);
                    }} />
                    <p>Don't have an account? <button onClick={() => setPage("register")}>Register</button></p>
                </>
            ) : (
                <>
                    <Register onRegister={(username, userRole, userId) => {
                        setUser(username);
                        setRole(userRole);
                        localStorage.setItem("user_id", userId);
                    }} />
                    <p>Already have account? <button onClick={() => setPage("login")}>Login</button></p>
                </>
            )}
        </div>
    )
}
