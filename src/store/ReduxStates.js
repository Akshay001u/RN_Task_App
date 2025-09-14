import { createSlice } from '@reduxjs/toolkit';
import { produce } from 'immer';

const initialState = {
    cartData: []
}

const ReduxStates = createSlice({
    name: 'ReduxState',
    initialState,
    reducers: {
        storeCartData(state = initialState, action) {
            if (action.payload) {
                return produce(state, draftState => {
                    const cartDataArray = Array.isArray(draftState.cartData) ? draftState.cartData : [];
                    const existingIndex = cartDataArray.findIndex(item => item.id === action.payload.id);
                   
                    if (existingIndex !== -1) {
                        cartDataArray.splice(existingIndex, 1);
                    } 
                    draftState.cartData = cartDataArray;
                    if (existingIndex === -1) {
                        draftState.cartData.unshift(action.payload);
                    }
                });
            }
            return state;
        },
        resetCartData(state, action) {
            state.cartData = action.payload
        }
    }
});

export const { storeCartData, resetCartData} = ReduxStates.actions;

export default ReduxStates.reducer;