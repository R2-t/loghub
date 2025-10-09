import {Trip, TripInsert, TripUpdate, TripWithRelations} from "@/types/trip.types";
import {createAsyncThunk, createSlice, PayloadAction} from "@reduxjs/toolkit";
import {tripsApi} from "@/services/trips";

interface TripsState {
    trips: TripWithRelations[];
    currentTrip: TripWithRelations | null;
    loading: boolean;
    error: string | null;
}

export const fetchTrips = createAsyncThunk(
    "trips/fetchTrips",
    async (_, { rejectWithValue }) => {
        try {
            return await tripsApi.getTrips()
        } catch (error: any) {
            rejectWithValue(error.message)
        }
    }
)

export const createTrip = createAsyncThunk(
    "trips/createTrip",
    async (tripData: TripInsert, { rejectWithValue }) => {
        try {
            return await tripsApi.createTrip(tripData)
        } catch (error: any) {
            rejectWithValue(error.message)
        }
    }
)

export const updateTrip = createAsyncThunk(
    "trips/updateTrip",
    async ({tripId, tripData}: {tripId: string, tripData: TripUpdate}, { rejectWithValue }) => {
        try {
            return tripsApi.updateTrip(tripId, tripData)
        } catch (error) {
            rejectWithValue(error instanceof Error ? error.message : 'Unknown error')
        }
    }
)

export const deleteTrip = createAsyncThunk(
    "trips/deleteTrip",
    async (tripId: string, { rejectWithValue }) => {
        try {
            return await tripsApi.deleteTrip(tripId)
        } catch (error) {
            rejectWithValue(error instanceof Error ? error.message : 'Unknown error')
        }
    }
)

const initialState: TripsState = {
    currentTrip: null, error: null, loading: true, trips: []

}

const tripSlice = createSlice({
    name: "trip",
    initialState,
    reducers: {
        clearCurrentTrip: (state) => {
            state.currentTrip = null
        },
        clearError: (state) => {
            state.error = null
        },
        setCurrentTrip: (state, action: PayloadAction<TripWithRelations | null>) => {
            state.currentTrip = action.payload
        }
    },
    extraReducers: builder => {
        builder
            .addCase(fetchTrips.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchTrips.fulfilled, (state, action) => {
                state.loading = false;
                state.trips = action.payload || [];
            })
            .addCase(fetchTrips.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string || 'Failed to fetch trips';
            })
            .addCase(createTrip.pending, (state) => {
                state.loading = true;
            })
            .addCase(createTrip.fulfilled, (state, action) => {
                state.loading = false;
                state.trips.unshift(action.payload as TripWithRelations);
            })
            .addCase(createTrip.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string || 'Failed to create trip';
            })
            .addCase(updateTrip.fulfilled, (state, action) => {
                const index = state.trips.findIndex(t => t.id === action.payload?.id);
                if (index !== -1) {
                    state.trips[index] = { ...state.trips[index], ...action.payload };
                }
                if (state.currentTrip?.id === action.payload?.id && action.payload) {
                    state.currentTrip = { ...state.currentTrip, ...action.payload };
                }
            })
            .addCase(deleteTrip.fulfilled, (state, action) => {
                state.trips = state.trips.filter(t => t.id !== action.payload?.id);
                if (state.currentTrip?.id === action.payload) {
                    state.currentTrip = null;
                }
            });
    }
})

export const { setCurrentTrip, clearCurrentTrip, clearError } = tripSlice.actions
export default tripSlice.reducer;