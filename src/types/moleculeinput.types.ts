import { KeyboardTypeOptions } from "react-native"

type MoleculeInputProps = {
    label?: string
    value?: string
    onChangeText?: (text: string) => void
    placeholder?: string
    error?: string
    secureTextEntry?: boolean
    keyboardType?: KeyboardTypeOptions
}

export type {
    MoleculeInputProps
}
