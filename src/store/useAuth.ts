import { useMmkvAuth } from "@/store/mmkv"
import { useReduxAuth } from "@/store/redux"
import { useZustandAuth } from "@/store/zustand"

type AuthMethod = "zustand" | "redux" | "mmkv"

const authMethod: AuthMethod = "zustand"

function useAuth() {
    const zustandAuth = useZustandAuth()
    const reduxAuth = useReduxAuth()
    const mmkvAuth = useMmkvAuth()

    if (authMethod === "redux") return reduxAuth
    if (authMethod === "mmkv") return mmkvAuth
    return zustandAuth
}

export {
    authMethod,
    useAuth,
}

export type {
    AuthMethod,
}
