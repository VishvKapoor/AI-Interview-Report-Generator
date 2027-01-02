import { useContext} from "react";
import { Authcontext } from "../auth.context";
import { login,register,logout} from "../services/auth.api";

export const useAuth=()=>{
    const context=useContext(Authcontext)//using Authcontext
    const {user,setUser,loading,setLoading}=context

const handleLogin = async ({ email, password }) => {
    setLoading(true)

    try {
        const data = await login({ email, password })

        if (!data?.user) {
            throw new Error("Invalid response received from server.")
        }

        setUser(data.user)
        return data

    } finally {
        setLoading(false)
    }
}
const handleRegister = async ({ username, email, password }) => {
    setLoading(true)

    try {
        const data = await register({ username, email, password })

        if (!data?.user) {
            throw new Error("Invalid response received from server.")
        }

        setUser(data.user)
        return data

    } finally {
        setLoading(false)
    }
}
    const handleLogout=async()=>{
        setLoading(true)
        try{
            await logout()
            setUser(null)
        }
        finally{
            setLoading(false)
        }

    }



    return {user,loading,handleLogin,handleRegister,handleLogout}
}