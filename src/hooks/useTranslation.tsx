import en from "@/locales/en.json"
import fr from "@/locales/fr.json"
import { useMmkvLanguage } from "@/store/mmkv"
import { createContext, ReactNode, useContext } from "react"

type Language = "fr" | "en"

type LanguageContextValue = {
    language: Language
    setLanguage: (language: Language) => void
}

const dictionaries: Record<Language, object> = {
    fr,
    en,
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function isLanguage(value: unknown): value is Language {
    return typeof value === "string" && value in dictionaries
}

function LanguageProvider(props: { children: ReactNode }) {
    const [storedLanguage, setLanguage] = useMmkvLanguage()
    const language: Language = isLanguage(storedLanguage) ? storedLanguage : "fr"

    return <LanguageContext.Provider value={{ language, setLanguage }}>
        {props.children}
    </LanguageContext.Provider>
}

function useLanguage() {
    const context = useContext(LanguageContext)
    if (!context) {
        throw new Error("useLanguage must be used within LanguageProvider")
    }
    return context
}

function getText(source: object, path: string) {
    const value = path.split(".").reduce<unknown>((current, key) => {
        if (current && typeof current === "object" && key in current) {
            return (current as Record<string, unknown>)[key]
        }
        return undefined
    }, source)

    return typeof value === "string" ? value : path
}

function useTranslation() {
    const { language } = useLanguage()

    return (path: string) => getText(dictionaries[language], path)
}

export {
    LanguageProvider,
    useLanguage,
    useTranslation,
}

export type {
    Language,
}
