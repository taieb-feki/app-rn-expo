import AtomText from "@/components/atomic-design/atoms/atomText"
import { Language, useLanguage, useTranslation } from "@/hooks/useTranslation"
import { authMethod, AuthMethod } from "@/store/useAuth"
import { useState } from "react"
import { Modal, Pressable, View } from "react-native"

const languages: Language[] = ["fr", "en"]

const storeLabels: Record<AuthMethod, string> = {
    zustand: "Zustand",
    redux: "Redux",
    mmkv: "MMKV",
}

function OrganismHeader() {
    const { language, setLanguage } = useLanguage()
    const t = useTranslation()
    const [open, setOpen] = useState(false)

    const onSelect = (code: Language) => {
        setLanguage(code)
        setOpen(false)
    }

    return <>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <View style={{
                flexShrink: 1,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 8,
                backgroundColor: "#F0F0F3",
            }}>
                <AtomText
                    text={`${t("auth.store")} : ${storeLabels[authMethod]}`}
                    variant="label"
                />
            </View>
            <Pressable
                onPress={() => setOpen(true)}
                style={{
                    paddingHorizontal: 10,
                    paddingVertical: 6,
                    borderRadius: 8,
                    backgroundColor: "#2F6BFF",
                }}
            >
                <AtomText
                    text={language.toUpperCase()}
                    variant="label"
                    style={{ color: "#FFFFFF", fontWeight: "700" }}
                />
            </Pressable>
        </View>
        <Modal
            visible={open}
            transparent
            animationType="fade"
            onRequestClose={() => setOpen(false)}
        >
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24 }}>
                <Pressable
                    onPress={() => setOpen(false)}
                    style={{
                        position: "absolute",
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        backgroundColor: "rgba(0,0,0,0.4)",
                    }}
                />
                <View style={{
                    backgroundColor: "#FFFFFF",
                    borderRadius: 12,
                    padding: 20,
                    gap: 12,
                    width: "100%",
                    maxWidth: 360,
                }}>
                    <AtomText text={t("language.title")} variant="title" position="center" />
                    {languages.map((code) => {
                        const selected = language === code
                        return <Pressable
                            key={code}
                            onPress={() => onSelect(code)}
                            style={{
                                paddingVertical: 12,
                                paddingHorizontal: 16,
                                borderRadius: 8,
                                backgroundColor: selected ? "#2F6BFF" : "#F0F0F3",
                            }}
                        >
                            <AtomText
                                text={t(`language.${code}`)}
                                variant="body"
                                position="center"
                                style={{
                                    color: selected ? "#FFFFFF" : "#000000",
                                    fontWeight: "600",
                                }}
                            />
                        </Pressable>
                    })}
                </View>
            </View>
        </Modal>
    </>
}

export default OrganismHeader
