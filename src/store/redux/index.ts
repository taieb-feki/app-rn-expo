import { getStorage } from "@/store/mmkv"
import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit"
import { useDispatch, useSelector } from "react-redux"
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE, persistReducer, persistStore, type Storage } from "redux-persist"

const reduxStorage: Storage = {
    setItem: (key, value) => {
        getStorage()?.set(key, value)
        return Promise.resolve(true)
    },
    getItem: (key) => {
        return Promise.resolve(getStorage()?.getString(key) ?? null)
    },
    removeItem: (key) => {
        getStorage()?.remove(key)
        return Promise.resolve()
    },
}

const authSlice = createSlice({
    name: "auth",
    initialState: { isAuthenticated: false },
    reducers: {
        setAuthenticated: (state, action: PayloadAction<boolean>) => {
            state.isAuthenticated = action.payload
        },
        logout: (state) => {
            state.isAuthenticated = false
        },
    },
})

const persistedAuthReducer = persistReducer(
    { key: "auth-redux", storage: reduxStorage },
    authSlice.reducer,
)

const store = configureStore({
    reducer: { auth: persistedAuthReducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
    }),
})

const persistor = persistStore(store)

type RootState = ReturnType<typeof store.getState>

function useReduxAuth() {
    const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated)
    const dispatch = useDispatch()

    return {
        hydrated: true,
        isAuthenticated,
        setAuthenticated: (value: boolean) => dispatch(authSlice.actions.setAuthenticated(value)),
        logout: () => dispatch(authSlice.actions.logout()),
    }
}

export {
    persistor,
    store,
    useReduxAuth,
}
