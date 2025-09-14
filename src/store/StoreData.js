import {configureStore, combineReducers} from '@reduxjs/toolkit';
import {persistReducer, FLUSH, REHYDRATE, PAUSE,PERSIST, PURGE, REGISTER,} from 'redux-persist'
import AsyncStorage from '@react-native-async-storage/async-storage';
import ReduxStates from './ReduxStates';

let persistConfig = { key : 'root', version : 1, storage : AsyncStorage };

let rootReducer = combineReducers({ ReduxState : ReduxStates });

let persistedReducer = persistReducer(persistConfig, rootReducer);

export const StoreData = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export default StoreData;