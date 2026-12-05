import { memo } from 'react';

import type { TIngredientDetailsUIProps } from './type';

import styles from './ingredient-details.module.css';

export const IngredientDetailsUI = memo(function IngredientDetailsUI({
  ingredientData,
  isModal = false,
}: TIngredientDetailsUIProps): React.JSX.Element {
  const { name, image_large, calories, proteins, fat, carbohydrates } = ingredientData;

  return (
    <div className={styles.content}>
      {!isModal && (
        <h2 className="text text_type_main-large mt-10 mb-4">Детали ингредиента</h2>
      )}
      <img alt="изображение ингредиента." src={image_large} />
      <h3 className="text text_type_main-medium mt-2 mb-4">{name}</h3>
      <ul className={`${styles.nutritional_values} text_type_main-default`}>
        <li className={styles.nutritional_value}>
          <p className="text mb-2">Калории, ккал</p>
          <p className={`text text_type_digits-default`}>{calories}</p>
        </li>
        <li className={styles.nutritional_value}>
          <p className="text mb-2">Белки, г</p>
          <p className={`text text_type_digits-default`}>{proteins}</p>
        </li>
        <li className={styles.nutritional_value}>
          <p className="text mb-2">Жиры, г</p>
          <p className={`text text_type_digits-default`}>{fat}</p>
        </li>
        <li className={styles.nutritional_value}>
          <p className="text mb-2">Углеводы, г</p>
          <p className={`text text_type_digits-default`}>{carbohydrates}</p>
        </li>
      </ul>
    </div>
  );
});
