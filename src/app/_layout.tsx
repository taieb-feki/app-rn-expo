import "@/global.css"
import { LanguageProvider } from "@/hooks/useTranslation"
import { persistor, store } from "@/store/redux"
import { useZustandAuthStore } from "@/store/zustand"
import { Stack } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { useEffect } from "react"
import { Provider } from "react-redux"
import { PersistGate } from "redux-persist/integration/react"

SplashScreen.preventAutoHideAsync()

function ZustandPersistor() {
    const setHydrated = useZustandAuthStore((state) => state.setHydrated)

    useEffect(() => {
        const finish = () => setHydrated()
        const unsubscribe = useZustandAuthStore.persist.onFinishHydration(finish)
        if (useZustandAuthStore.persist.hasHydrated()) {
            finish()
        } else {
            useZustandAuthStore.persist.rehydrate()
        }
        return unsubscribe
    }, [setHydrated])

    return null
}

export default function RootLayout() {
    useEffect(() => {
        SplashScreen.hideAsync()
    }, [])

    return <Provider store={store}>
        <PersistGate persistor={persistor} loading={null}>
            <LanguageProvider>
                <ZustandPersistor />
                <Stack screenOptions={{ headerShown: false }} />
            </LanguageProvider>
        </PersistGate>
    </Provider>
}
