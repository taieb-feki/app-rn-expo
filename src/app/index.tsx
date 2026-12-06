import { useAuth } from "@/store/useAuth"
import { Redirect } from "expo-router"

export default function Index() {
    const { hydrated, isAuthenticated } = useAuth()

    if (!hydrated) return null
    return <Redirect href={isAuthenticated ? "/home" : "/login"} />
}
