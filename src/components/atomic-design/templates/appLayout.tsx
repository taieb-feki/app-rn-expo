import OrganismHeader from "@/components/atomic-design/organism/organismHeader"
import { AppLayoutProps } from "@/types/applayout.types"
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, View } from "react-native"
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context"

function Layout(props: AppLayoutProps) {
    const insets = useSafeAreaInsets()
    const { children, behavior = "scroll" } = props
    return <View
        style={{
            flex: 1,
            paddingTop: insets.top,
            paddingBottom: insets.bottom,
            paddingLeft: insets.left + 16,
            paddingRight: insets.right + 16,
        }}
    >
        <StatusBar />
        <OrganismHeader />
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={
                Platform.OS === "ios" ?
                    "padding" : "height"
            }
        >

            {behavior === "scroll" ? <ScrollView
                contentContainerStyle={{
                    flexGrow: 1
                }}
            >
                {children}
            </ScrollView> :
                <View style={{ flex: 1 }}>
                    {children}
                </View>
            }
            
        </KeyboardAvoidingView>
    </View>
}
function AppLayout(props: AppLayoutProps) {
    return <SafeAreaProvider>
        <Layout {...props} />
    </SafeAreaProvider>
}

export default AppLayout