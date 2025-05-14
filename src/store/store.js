import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import userReducer from "../features/user/userSlice";
import TournamentReducer from "../features/tournaments/tournamentSlice";
import ForumReducer from "../features/forum/forumSlice";
import { userApi } from "../features/user/api";
import { TournamentApi } from "../features/tournaments/api";
import { ForumApi } from "../features/forum/api";
import { EventUploadApi } from "../features/EventUploads/api";
import registerMeatFishReducer from "../features/registerMeatFish/registerSlice";
import { RegisterMeatFishApi } from "../features/registerMeatFish/api";
import { RegistrationApi } from "../features/Registration/api";
import RegisterReducer from "../features/Registration/registerFormSlice";
import { podcastApi } from "../features/podcasts/api";
import podcastReducer from "../features/podcasts/podcastSlice";
import FishTypesReducer from "../features/FishTypes/FishTypesSlice";
import { FishTypeApi } from "../features/FishTypes/api";
import { SocialEventsApi } from "../features/FlyzoneMemories/api";
import SocialEventsReducer from "../features/FlyzoneMemories/FlyzoneMemories";
import charterBoatReducer from "../features/charterYourBoat/charterYourBoatSlice";
import { charterBoatApi } from "../features/charterYourBoat/api";

const rootReducer = combineReducers({
  user: userReducer,
  tournament: TournamentReducer,
  forum: ForumReducer,
  Register: RegisterReducer,
  registerMeatFish: registerMeatFishReducer,
  podcast: podcastReducer,
  FishTypes: FishTypesReducer,
  SocialEvents: SocialEventsReducer,
  charterBoat: charterBoatReducer,
  [userApi.reducerPath]: userApi.reducer,
  [TournamentApi.reducerPath]: TournamentApi.reducer,
  [ForumApi.reducerPath]: ForumApi.reducer,
  [EventUploadApi.reducerPath]: EventUploadApi.reducer,
  [RegisterMeatFishApi.reducerPath]: RegisterMeatFishApi.reducer,
  [RegisterMeatFishApi.reducerPath]: RegisterMeatFishApi.reducer,
  [RegistrationApi.reducerPath]: RegistrationApi.reducer,
  [podcastApi.reducerPath]: podcastApi.reducer,
  [SocialEventsApi.reducerPath]: SocialEventsApi.reducer,
  [FishTypeApi.reducerPath]: FishTypeApi.reducer,
  [charterBoatApi.reducerPath]: charterBoatApi.reducer,
});

const persistConfig = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);
const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false })
      .concat(userApi.middleware)
      .concat(TournamentApi.middleware)
      .concat(ForumApi.middleware)
      .concat(RegisterMeatFishApi.middleware)
      .concat(RegistrationApi.middleware)
      .concat(podcastApi.middleware)
      .concat(charterBoatApi.middleware),

  devTools: true,
});

export const persistor = persistStore(store);
export default store;
