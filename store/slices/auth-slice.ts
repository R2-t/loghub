import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { Session, User } from "@supabase/auth-js";
import {supabase} from "@/lib/supabase";
import {exception} from "@expo/fingerprint/cli/build/utils/log";


interface AuthState {
    user: User | null;
    session: Session | null;
    isLoading: boolean;
    error: string | null;
}

export const checkSession = createAsyncThunk(
    "auth/checkSession",
    async () => {
        const { data: { session }} = await supabase.auth.getSession();
        return session;
    }
)

export const signIn = createAsyncThunk(
    "auth/signIn",
    async ( {email, password}: {email: string, password: string}, { rejectWithValue }) => {
        try {
            const {data, error} = await supabase.auth.signInWithPassword({
                email: email,
                password: password
            })
            if (error) throw error;
            return data
        } catch (error: any) {
            rejectWithValue(error.message)
        }
    }
)

export const signUp = createAsyncThunk(
    "auth/signUp",
    async({email, password}: {email: string, password: string}, { rejectWithValue }) => {
        try {
            const {data, error} = await supabase.auth.signUp({email: email, password: password})
            if (error) throw error;
            return data
        } catch (error: any) {
            rejectWithValue(error.message)
        }
    }
)

export const signOut = createAsyncThunk(
    "auth/signOut",
    async (_, { rejectWithValue }) => {
        try {
            const {error} = await supabase.auth.signOut()
            if (error) throw error
        } catch (error: any) {
            rejectWithValue(error.message)
        }
    }
)

const initialState: AuthState = {
    user: null,
    session: null,
    isLoading: true,
    error: null
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setSession: (state, action: PayloadAction<Session | null>) => {
            state.session = action.payload;
            state.user = action.payload?.user ?? null;
            state.isLoading = false;
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(checkSession.pending, (state) => {
                state.isLoading = true
            })
            .addCase(checkSession.fulfilled, (state, action) => {
                state.session = action.payload;
                state.user = action.payload?.user ?? null;
                state.isLoading = false;
            })
            .addCase(checkSession.rejected, (state) => {
                state.isLoading = false;
            })
            .addCase(signIn.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(signIn.fulfilled, (state, action) => {
                state.session = action.payload?.session ?? null;
                state.user = action.payload?.user ?? null;
                state.isLoading = false;
                state.error = null;
            })
            .addCase(signIn.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string || "Something went wrong";
            })
            .addCase(signUp.pending, (state) => {
                state.isLoading = false;
                state.error = null;
            })
            .addCase(signUp.fulfilled, (state, action) => {
                state.session = action.payload?.session ?? null;
                state.user = action.payload?.user ?? null;
                state.isLoading = false;
                state.error = null;
            })
            .addCase(signUp.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string || "Something went wrong";
            })
            .addCase(signOut.fulfilled, (state) => {
                state.user = null;
                state.session = null;
                state.isLoading = false;
                state.error = null;
            })
            .addCase(signOut.rejected, (state, action) => {
                state.error = action.payload as string;
            });
    }
})

export const { setSession, clearError } = authSlice.actions;
export default authSlice.reducer;