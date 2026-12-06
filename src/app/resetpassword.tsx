import AuthTemplate from "@/components/atomic-design/templates/authTemplate"
import { router } from "expo-router"
import { useState } from "react"

type FieldState = {
    value: string
    error: string
}

type ResetPasswordState = {
    password: FieldState
    confirmPassword: FieldState
    loading: boolean
}

function ResetPassword() {
    const [state, setState] = useState<ResetPasswordState>({
        password: { value: "", error: "" },
        confirmPassword: { value: "", error: "" },
        loading: false,
    })

    const onChangePassword = (value: string) => {
        setState((current) => ({
            ...current,
            password: { value, error: "" },
        }))
    }

    const onChangeConfirmPassword = (value: string) => {
        setState((current) => ({
            ...current,
            confirmPassword: { value, error: "" },
        }))
    }

    const onSubmit = () => {
        const passwordError = state.password.value.trim() ? "" : "auth.error.password"
        const confirmPasswordError = !state.confirmPassword.value.trim()
            ? "auth.error.confirm"
            : state.password.value !== state.confirmPassword.value
                ? "auth.error.mismatch"
                : ""
        if (passwordError || confirmPasswordError) {
            setState((current) => ({
                ...current,
                password: { ...current.password, error: passwordError },
                confirmPassword: { ...current.confirmPassword, error: confirmPasswordError },
            }))
            return
        }

        setState((current) => ({ ...current, loading: true }))
        setTimeout(() => {
            router.replace("/login")
        }, 1200)
    }

    return <AuthTemplate
        type="reset"
        password={state.password.value}
        confirmPassword={state.confirmPassword.value}
        passwordError={state.password.error}
        confirmPasswordError={state.confirmPassword.error}
        loading={state.loading}
        onChangePassword={onChangePassword}
        onChangeConfirmPassword={onChangeConfirmPassword}
        onSubmit={onSubmit}
    />
}

export default ResetPassword
