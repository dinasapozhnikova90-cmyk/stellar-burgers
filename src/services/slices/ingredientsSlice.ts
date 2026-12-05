import { createSlice, createAsyncThunk, type SerializedError } from '@reduxjs/toolkit';

import { getIngredientsApi } from '@utils/burger-api';

import type { TIngredient } from '@utils/types';

// Описываем состояние слайса
type IIngredientsState = {
  ingredients: TIngredient[];
  isLoading: boolean;
  error: SerializedError | null;
};

const initialState: IIngredientsState = {
  ingredients: [],
  isLoading: false,
  error: null,
};

// Создаем сам thunk
export const getIngredients = createAsyncThunk(
  'ingredients/getIngredients', // уникальное имя экшена
  async () => {
    const response = await getIngredientsApi();
    return response; // то, что мы вернем, попадет в action.payload при успехе
  }
);

export const ingredientsSlice = createSlice({
  name: 'ingredients',
  initialState,
  reducers: {}, // здесь будут синхронные редюсеры, если нужны
  extraReducers: (builder) => {
    builder
      // Когда запрос отправлен
      .addCase(getIngredients.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      // Когда данные успешно получены
      .addCase(getIngredients.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ingredients = action.payload; // сохраняем данные в стейт
      })
      // Когда произошла ошибка
      .addCase(getIngredients.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error;
      });
  },
});

export const ingredientsReducer = ingredientsSlice.reducer;
