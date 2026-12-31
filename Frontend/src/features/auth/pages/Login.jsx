
import React, { useState } from "react"
import { useNavigate, Link } from "react-router"
import { toast } from "react-toastify"

import "../auth.form.scss"
import { useAuth } from "../hooks/useAuth"

const Login = () => {
    const { loading, handleLogin } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await handleLogin({ email, password })

            toast.success("Login successful!")

            navigate("/")
        } catch (err) {
            console.log("Authentication error:", err.response?.data)

            const errorMessage =
                err.response?.data?.message ||
                err.message ||
                "Something went wrong. Please try again."

            toast.error(errorMessage)
        }
    }

    return (
        <main>
            <div className="form-container">
                <h1>Login</h1>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label htmlFor="email">Email</label>

                        <input
                            required
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter email address"
                        />
                    </div>

                    <div className="input-group">
                        <label htmlFor="password">Password</label>

                        <input
                            required
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="button primary-button"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p>
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </p>
            </div>
        </main>
    )
}

export default Login
