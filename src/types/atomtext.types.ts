import { StyleProp, TextStyle } from "react-native"

type AtomTextProps = {
    style?: StyleProp<TextStyle>
    text?: string
    position?: "start" | "center" | "end"
    variant?: "title" | "label" | "body" | "error"
}
export type {
    AtomTextProps
}
