import AuthTemplate from "@/components/atomic-design/templates/authTemplate"
import { useAuth } from "@/store/useAuth"
import { router } from "expo-router"
import { useState } from "react"

type FieldState = {
    value: string
    error: string
}

type LoginState = {
    email: FieldState
    password: FieldState
    loading: boolean
}

function Login() {
    const { setAuthenticated } = useAuth()
    const [state, setState] = useState<LoginState>({
        email: { value: "", error: "" },
        password: { value: "", error: "" },
        loading: false,
    })

    const onChangeEmail = (value: string) => {
        setState((current) => ({
            ...current,
            email: { value, error: "" },
        }))
    }

    const onChangePassword = (value: string) => {
        setState((current) => ({
            ...current,
            password: { value, error: "" },
        }))
    }

    const onSubmit = () => {
        const emailError = state.email.value.trim() ? "" : "auth.error.email"
        const passwordError = state.password.value.trim() ? "" : "auth.error.password"
        if (emailError || passwordError) {
            setState((current) => ({
                ...current,
                email: { ...current.email, error: emailError },
                password: { ...current.password, error: passwordError },
            }))
            return
        }

        setState((current) => ({ ...current, loading: true }))
        setTimeout(() => {
            setAuthenticated(true)
            router.replace("/home")
        }, 1200)
    }

    return <AuthTemplate
        type="login"
        email={state.email.value}
        password={state.password.value}
        emailError={state.email.error}
        passwordError={state.password.error}
        loading={state.loading}
        onChangeEmail={onChangeEmail}
        onChangePassword={onChangePassword}
        onSubmit={onSubmit}
    />
}

export default Login
