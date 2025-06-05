import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

// Reducers
import userReducer from "../features/user/userSlice";
import TournamentReducer from "../features/tournaments/tournamentSlice";
import ForumReducer from "../features/forum/forumSlice";
import registerMeatFishReducer from "../features/registerMeatFish/registerSlice";
import RegisterReducer from "../features/Registration/registerFormSlice";
import podcastReducer from "../features/podcasts/podcastSlice";
import FishTypesReducer from "../features/FishTypes/FishTypesSlice";
import SocialEventsReducer from "../features/FlyzoneMemories/FlyzoneMemories";
import charterBoatReducer from "../features/charterYourBoat/charterYourBoatSlice";
import blogReducer from '../features/blog/blogPostSlice'
import availableReducer from "../features/AvailableRequest/availableRequestSlice";
import scoreReducer from "../features/scoreRule/scoreRule";
import scoringReducer from "../features/scoring/scoring";


// APIs
import { userApi } from "../features/user/api";
import { TournamentApi } from "../features/tournaments/api";
import { ForumApi } from "../features/forum/api";
import { EventUploadApi } from "../features/EventUploads/api";
import { RegisterMeatFishApi } from "../features/registerMeatFish/api";
import { RegistrationApi } from "../features/Registration/api";
import { podcastApi } from "../features/podcasts/api";
import { FishTypeApi } from "../features/FishTypes/api";
import { SocialEventsApi } from "../features/FlyzoneMemories/api";
import { charterBoatApi } from "../features/charterYourBoat/api";
import { blogApi } from "../features/blog/api";
import { availabilityRequestApi } from "../features/AvailableRequest/api";
import { scoringRuleApi } from "../features/scoreRule/api";
import {scoringApi} from "../features/scoring/api";

// Combine all reducers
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
  blog: blogReducer,
  available: availableReducer,
  score : scoreReducer,
  scoring : scoringReducer,

  [userApi.reducerPath]: userApi.reducer,
  [TournamentApi.reducerPath]: TournamentApi.reducer,
  [ForumApi.reducerPath]: ForumApi.reducer,
  [EventUploadApi.reducerPath]: EventUploadApi.reducer,
  [RegisterMeatFishApi.reducerPath]: RegisterMeatFishApi.reducer,
  [RegistrationApi.reducerPath]: RegistrationApi.reducer,
  [podcastApi.reducerPath]: podcastApi.reducer,
  [SocialEventsApi.reducerPath]: SocialEventsApi.reducer,
  [FishTypeApi.reducerPath]: FishTypeApi.reducer,
  [charterBoatApi.reducerPath]: charterBoatApi.reducer,
  [blogApi.reducerPath]: blogApi.reducer,
  [availabilityRequestApi.reducerPath]: availabilityRequestApi.reducer,
  [scoringRuleApi.reducerPath]: scoringRuleApi.reducer,
  [scoringApi.reducerPath]: scoringApi.reducer,



});

// Persist config
const persistConfig = {
  key: "root",
  storage,
};

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Store config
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
      .concat(charterBoatApi.middleware)
      .concat(blogApi.middleware)
      .concat(availabilityRequestApi.middleware)
      .concat(scoringRuleApi.middleware)
      .concat(scoringApi.middleware),


  devTools: true,
});

export const persistor = persistStore(store);
export default store;
