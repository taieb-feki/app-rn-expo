import AtomText from "@/components/atomic-design/atoms/atomText"
import MoleculeButton from "@/components/atomic-design/molecules/moleculeButton"
import AppLayout from "@/components/atomic-design/templates/appLayout"
import { useTranslation } from "@/hooks/useTranslation"
import { useAuth } from "@/store/useAuth"
import { Redirect, router } from "expo-router"
import { View } from "react-native"

function Home() {
    const t = useTranslation()
    const { hydrated, isAuthenticated, logout } = useAuth()

    if (!hydrated) return null
    if (!isAuthenticated) return <Redirect href="/login" />

    const onLogout = () => {
        logout()
        router.replace("/login")
    }

    return <AppLayout behavior="fixed">
        <View style={{ flex: 1, justifyContent: "center", gap: 16 }}>
            <AtomText text={t("home.title")} variant="title" position="center" />
            <MoleculeButton text={t("home.logout")} onPress={onLogout} />
        </View>
    </AppLayout>
}

export default Home
