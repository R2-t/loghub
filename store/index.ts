import {configureStore} from "@reduxjs/toolkit";
import authReducer from "@/store/slices/auth-slice"

export const store = configureStore({
    reducer: {
        auth: authReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ["auth/setSession"],
                ignoredPaths: ["auth.session", "auth.user"]
            }
        })
})

export type AppStore = typeof store
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch;