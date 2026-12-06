type MoleculeButtonType = "primary" | "return"

type MoleculeButtonProps = {
    text: string
    type?: MoleculeButtonType
    onPress?: () => void
    loading?: boolean
    disabled?: boolean
}

export type {
    MoleculeButtonProps
}
