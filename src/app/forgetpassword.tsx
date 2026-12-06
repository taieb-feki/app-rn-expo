import AuthTemplate from "@/components/atomic-design/templates/authTemplate"
import { router } from "expo-router"
import { useState } from "react"

type FieldState = {
    value: string
    error: string
}

type ForgetPasswordState = {
    email: FieldState
    loading: boolean
}

function ForgetPassword() {
    const [state, setState] = useState<ForgetPasswordState>({
        email: { value: "", error: "" },
        loading: false,
    })

    const onChangeEmail = (value: string) => {
        setState((current) => ({
            ...current,
            email: { value, error: "" },
        }))
    }

    const onSubmit = () => {
        const emailError = state.email.value.trim() ? "" : "auth.error.email"
        if (emailError) {
            setState((current) => ({
                ...current,
                email: { ...current.email, error: emailError },
            }))
            return
        }

        setState((current) => ({ ...current, loading: true }))
        setTimeout(() => {
            router.push("/resetpassword")
        }, 1200)
    }

    return <AuthTemplate
        type="forget"
        email={state.email.value}
        emailError={state.email.error}
        loading={state.loading}
        onChangeEmail={onChangeEmail}
        onSubmit={onSubmit}
    />
}

export default ForgetPassword
