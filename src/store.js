import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import userReducer from './features/user/userSlice';
import TournamentReducer from './features/tournaments/tournamentSlice';
import { userApi } from './features/user/api';
import { TournamentApi } from './features/tournaments/api';

const rootReducer = combineReducers({
  user: userReducer,
  tournament: TournamentReducer,
  [userApi.reducerPath]: userApi.reducer,
  [TournamentApi.reducerPath]: TournamentApi.reducer,
});

// heere
const persistConfig = {
  key: 'root',

  storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(userApi.middleware).concat(TournamentApi.middleware),
  devTools: true,
});

export const persistor = persistStore(store);
export default store;
