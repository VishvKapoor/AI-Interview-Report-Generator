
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
const handleDemoLogin = async () => {
    try {
        await handleLogin({
            email: "user123@gmail.com",
            password: "user123"
        })

        toast.success("Welcome to the demo account!")

        navigate("/")
    } catch (err) {
        const errorMessage =
            err.response?.data?.message ||
            err.message ||
            "Unable to access demo account. Please try again."

        toast.error(errorMessage)
    }
}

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
                            value={email}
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
                            value={password}
                        />
                    </div>

                    <button
                        type="submit"
                        className="button primary-button"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                <button
                    type="button"
                    className="demo-button"
                    onClick={handleDemoLogin}
                    disabled={loading}
                >
                    {loading ? "Opening demo account..." : "Try Demo Account"}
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
