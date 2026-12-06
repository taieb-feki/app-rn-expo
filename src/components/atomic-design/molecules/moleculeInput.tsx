import AtomText from "@/components/atomic-design/atoms/atomText"
import { MoleculeInputProps } from "@/types/moleculeinput.types"
import { useState } from "react"
import { TextInput, View } from "react-native"

function MoleculeInput(props: MoleculeInputProps) {
    const {
        label,
        value,
        onChangeText,
        placeholder,
        error,
        secureTextEntry,
        keyboardType,
    } = props
    const [focused, setFocused] = useState(false)

    return <View style={{ gap: 6 }}>
        <AtomText text={label} variant="label" />
        <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            autoCapitalize="none"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={{
                borderWidth: 1,
                borderColor: error ? "#FF0000" : focused ? "#2F6BFF" : "#D0D0D0",
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 12,
                fontSize: 16,
                color: "#000000",
            }}
        />
        <AtomText text={error} variant="error" />
    </View>
}

export default MoleculeInput
