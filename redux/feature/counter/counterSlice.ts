import { createSlice } from "@reduxjs/toolkit"


interface CurrentState {
    value: number
}
const initialState: CurrentState = {
    value: 1
}
const counterSlice = createSlice({
    name: 'Counters',
    initialState: initialState,
    reducers: {
        increment: (state) => {
            return {
                ...state,
                value: state.value + 1
            }
        },
        decrement: (state) => {
            return {
                ...state,
                value: state.value - 1
            }
        }
    }
})
export const { increment, decrement } = counterSlice.actions
const counterReducer = counterSlice.reducer
export default counterReducer;