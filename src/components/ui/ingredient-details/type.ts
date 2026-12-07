import type { TIngredient } from '@utils-types';

export type IngredientDetailsUIProps = {
  ingredientData: TIngredient;
};

export type TIngredientDetailsUIProps = IngredientDetailsUIProps & {
  isModal?: boolean;
};
