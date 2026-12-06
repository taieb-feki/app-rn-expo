import { AtomTextProps } from "@/types/atomtext.types";
import { useMemo } from "react";
import { StyleProp, Text, TextStyle } from "react-native";

function AtomText(props: AtomTextProps) {
    const {
        position = "left",
        style,
        text,
        variant
    } = props
    const textStyles = useMemo(() => {
        const styles: StyleProp<TextStyle>[] = []
        styles.push({
            fontSize: 16,
            fontWeight: 500,
            color: "#000000",
            textAlign: position
        })
        switch (variant) {
            case "title":
                styles.push({
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#000000",
                })
                break
            case "label":
                styles.push({
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#000000",
                })
                break
            case "body":
                styles.push({
                    fontSize: 16,
                    fontWeight: 400,
                    color: "#000000",
                })
                break
            case "error":
                styles.push({
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#FF0000",
                })
                break
            default:
                styles.push({
                    fontSize: 16,
                    fontWeight: 500,
                    color: "#000000",
                })
                break
        }
        return styles
    }, [position, variant])
    if (!text) return null
    return <Text style={[textStyles, style]}>
        {text}
    </Text>
}
export default AtomText