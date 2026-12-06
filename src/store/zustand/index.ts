import { getStorage } from "@/store/mmkv"
import { create } from "zustand"
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware"

const mmkvStorage: StateStorage = {
    setItem: (name, value) => {
        getStorage()?.set(name, value)
    },
    getItem: (name) => {
        return getStorage()?.getString(name) ?? null
    },
    removeItem: (name) => {
        getStorage()?.remove(name)
    },
}

type ZustandAuthStore = {
    isAuthenticated: boolean
    hydrated: boolean
    setAuthenticated: (value: boolean) => void
    logout: () => void
    setHydrated: () => void
}

const useZustandAuthStore = create<ZustandAuthStore>()(
    persist(
        (set) => ({
            isAuthenticated: false,
            hydrated: false,
            setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
            logout: () => set({ isAuthenticated: false }),
            setHydrated: () => set({ hydrated: true }),
        }),
        {
            name: "auth-zustand",
            storage: createJSONStorage(() => mmkvStorage),
            skipHydration: true,
            partialize: (state) => ({ isAuthenticated: state.isAuthenticated }),
            onRehydrateStorage: () => (state) => {
                state?.setHydrated()
            },
        },
    ),
)

function useZustandAuth() {
    const hydrated = useZustandAuthStore((state) => state.hydrated)
    const isAuthenticated = useZustandAuthStore((state) => state.isAuthenticated)
    const setAuthenticated = useZustandAuthStore((state) => state.setAuthenticated)
    const logout = useZustandAuthStore((state) => state.logout)

    return {
        hydrated,
        isAuthenticated,
        setAuthenticated,
        logout,
    }
}

export {
    useZustandAuth,
    useZustandAuthStore,
}
