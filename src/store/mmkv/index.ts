import type { MMKV } from "react-native-mmkv"
import { useCallback, useSyncExternalStore } from "react"
import { Platform } from "react-native"

type Storage = Pick<MMKV, "getString" | "getBoolean" | "set" | "remove" | "addOnValueChangedListener">

let storage: Storage | null = null

function createMemoryStorage(): Storage {
    const values = new Map<string, string | number | boolean | ArrayBuffer>()
    const listeners = new Set<(key: string) => void>()
    const notify = (key: string) => listeners.forEach((listener) => listener(key))

    return {
        getString: (key) => {
            const value = values.get(key)
            return typeof value === "string" ? value : undefined
        },
        getBoolean: (key) => {
            const value = values.get(key)
            return typeof value === "boolean" ? value : undefined
        },
        set: (key, value) => {
            values.set(key, value)
            notify(key)
        },
        remove: (key) => {
            const existed = values.delete(key)
            if (existed) notify(key)
            return existed
        },
        addOnValueChangedListener: (listener) => {
            listeners.add(listener)
            return { remove: () => listeners.delete(listener) }
        },
    }
}

const fallbackStorage = createMemoryStorage()

// react-native-mmkv throws at import time when its Nitro native module is missing (e.g. Expo Go),
// so it must be required lazily.
function createNativeStorage(): Storage | null {
    try {
        const { createMMKV } = require("react-native-mmkv") as typeof import("react-native-mmkv")
        return createMMKV({ id: "auth" })
    } catch (error) {
        console.warn("MMKV native module unavailable, falling back to in-memory storage.", error)
        return null
    }
}

function getStorage(): Storage | null {
    if (storage) return storage
    if (Platform.OS === "web" && typeof window === "undefined") return null
    storage = createNativeStorage() ?? fallbackStorage
    return storage
}

function getStorageOrFallback(): Storage {
    return getStorage() ?? fallbackStorage
}

const AUTH_KEY = "isAuthenticated"
const LANGUAGE_KEY = "language"

function useStorageBoolean(key: string) {
    const subscribe = useCallback((onChange: () => void) => {
        const listener = getStorageOrFallback().addOnValueChangedListener((changedKey) => {
            if (changedKey === key) onChange()
        })
        return () => listener.remove()
    }, [key])
    const getSnapshot = () => getStorageOrFallback().getBoolean(key)
    const value = useSyncExternalStore(subscribe, getSnapshot, () => undefined)
    const setValue = useCallback((next: boolean) => getStorageOrFallback().set(key, next), [key])

    return [value, setValue] as const
}

function useStorageString(key: string) {
    const subscribe = useCallback((onChange: () => void) => {
        const listener = getStorageOrFallback().addOnValueChangedListener((changedKey) => {
            if (changedKey === key) onChange()
        })
        return () => listener.remove()
    }, [key])
    const getSnapshot = () => getStorageOrFallback().getString(key)
    const value = useSyncExternalStore(subscribe, getSnapshot, () => undefined)
    const setValue = useCallback((next: string) => getStorageOrFallback().set(key, next), [key])

    return [value, setValue] as const
}

function useMmkvLanguage() {
    return useStorageString(LANGUAGE_KEY)
}

function useMmkvAuth() {
    const [isAuthenticated, setAuthenticated] = useStorageBoolean(AUTH_KEY)
    const hydrated = Platform.OS !== "web" || typeof window !== "undefined"

    return {
        hydrated,
        isAuthenticated: isAuthenticated === true,
        setAuthenticated: (value: boolean) => setAuthenticated(value),
        logout: () => setAuthenticated(false),
    }
}

export {
    getStorage,
    getStorageOrFallback,
    useMmkvAuth,
    useMmkvLanguage,
}
