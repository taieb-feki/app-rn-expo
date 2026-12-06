type AuthTemplateType = "login" | "reset" | "forget"

type AuthTemplateProps = {
    type: AuthTemplateType
    email?: string
    password?: string
    confirmPassword?: string
    emailError?: string
    passwordError?: string
    confirmPasswordError?: string
    loading?: boolean
    onChangeEmail?: (value: string) => void
    onChangePassword?: (value: string) => void
    onChangeConfirmPassword?: (value: string) => void
    onSubmit: () => void
}

export type {
    AuthTemplateProps,
    AuthTemplateType,
}
