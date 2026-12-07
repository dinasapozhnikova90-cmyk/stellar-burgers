import { combineReducers } from '@reduxjs/toolkit';
import { constructorReducer } from '@slices/constructorSlice';
import { feedReducer } from '@slices/feedSlice';
import { ingredientsReducer } from '@slices/ingredientsSlice';
import { orderReducer } from '@slices/orderSlice';
import { userOrdersReducer } from '@slices/userOrdersSlice';
import { userReducer } from '@slices/userSlice';
// TODO: Заменить на настоящий корневой редьюсер
export const rootReducer = combineReducers({
  ingredients: ingredientsReducer,
  user: userReducer,
  burgerConstructor: constructorReducer,
  order: orderReducer,
  feed: feedReducer,
  userOrders: userOrdersReducer, // TODO: Собрать здесь редьюсеры слайсов
});
