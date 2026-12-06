import AtomText from "@/components/atomic-design/atoms/atomText"
import MoleculeButton from "@/components/atomic-design/molecules/moleculeButton"
import MoleculeInput from "@/components/atomic-design/molecules/moleculeInput"
import AppLayout from "@/components/atomic-design/templates/appLayout"
import { useTranslation } from "@/hooks/useTranslation"
import { useAuth } from "@/store/useAuth"
import { AuthTemplateProps, AuthTemplateType } from "@/types/authtemplate.types"
import { Redirect, router } from "expo-router"
import { Pressable, View } from "react-native"

const authConfig: Record<AuthTemplateType, { title: string, button: string }> = {
    login: {
        title: "auth.login.title",
        button: "auth.login.submit",
    },
    forget: {
        title: "auth.forget.title",
        button: "auth.forget.submit",
    },
    reset: {
        title: "auth.reset.title",
        button: "auth.reset.submit",
    },
}

function AuthTemplate(props: AuthTemplateProps) {
    const {
        type,
        email,
        password,
        confirmPassword,
        emailError,
        passwordError,
        confirmPasswordError,
        loading,
        onChangeEmail,
        onChangePassword,
        onChangeConfirmPassword,
        onSubmit,
    } = props
    const config = authConfig[type]
    const t = useTranslation()
    const { hydrated, isAuthenticated } = useAuth()

    if (!hydrated) return null
    if (isAuthenticated) return <Redirect href="/home" />

    return <AppLayout behavior="scroll">
        <View style={{ flex: 1, justifyContent: "center", gap: 16 }}>
            <AtomText text={t(config.title)} variant="title" position="center" />
            {type !== "reset" ? <MoleculeInput
                label={t("common.email")}
                value={email}
                onChangeText={onChangeEmail}
                placeholder={t("common.emailPlaceholder")}
                keyboardType="email-address"
                error={emailError ? t(emailError) : ""}
            /> : null}
            {type !== "forget" ? <MoleculeInput
                label={type === "reset" ? t("auth.reset.password") : t("auth.login.password")}
                value={password}
                onChangeText={onChangePassword}
                placeholder={type === "reset" ? t("auth.reset.passwordPlaceholder") : t("auth.login.passwordPlaceholder")}
                secureTextEntry
                error={passwordError ? t(passwordError) : ""}
            /> : null}
            {type === "login" ? <Pressable onPress={() => router.push("/forgetpassword")}>
                <AtomText
                    text={t("auth.login.forgot")}
                    variant="label"
                    position="center"
                    style={{ color: "#2F6BFF" }}
                />
            </Pressable> : null}
            {type === "reset" ? <MoleculeInput
                label={t("auth.reset.confirm")}
                value={confirmPassword}
                onChangeText={onChangeConfirmPassword}
                placeholder={t("auth.reset.confirmPlaceholder")}
                secureTextEntry
                error={confirmPasswordError ? t(confirmPasswordError) : ""}
            /> : null}
            <MoleculeButton
                text={t(config.button)}
                loading={loading}
                onPress={onSubmit}
            />
            {type !== "login" ? <MoleculeButton
                type="return"
                text={t("common.back")}
                onPress={() => router.push("/login")}
            /> : null}
        </View>
    </AppLayout>
}

export default AuthTemplate
