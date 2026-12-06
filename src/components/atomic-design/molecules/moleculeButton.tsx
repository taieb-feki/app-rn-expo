import AtomText from "@/components/atomic-design/atoms/atomText"
import { MoleculeButtonProps } from "@/types/moleculebutton.types"
import { ActivityIndicator, Pressable } from "react-native"

function MoleculeButton(props: MoleculeButtonProps) {
    const {
        text,
        type = "primary",
        onPress,
        loading = false,
        disabled = false,
    } = props
    const isDisabled = disabled || loading
    const isReturn = type === "return"

    return <Pressable
        onPress={onPress}
        disabled={isDisabled}
        style={{
            backgroundColor: isReturn ? "transparent" : isDisabled ? "#9BB6FF" : "#2F6BFF",
            borderRadius: 8,
            minHeight: isReturn ? 32 : 48,
            alignItems: "center",
            justifyContent: "center",
            paddingHorizontal: 16,
        }}
    >
        {loading
            ? <ActivityIndicator color={isReturn ? "#2F6BFF" : "#FFFFFF"} />
            : <AtomText
                text={text}
                variant={isReturn ? "label" : "body"}
                position="center"
                style={{
                    color: isReturn ? "#2F6BFF" : "#FFFFFF",
                    fontWeight: "600",
                }}
            />
        }
    </Pressable>
}

export default MoleculeButton
