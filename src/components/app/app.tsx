import { AppHeader } from '@components';
import {
  ConstructorPage,
  Feed,
  Login,
  Register,
  ForgotPassword,
  ResetPassword,
  Profile,
  ProfileOrders,
  NotFound404,
} from '@pages';
import { getIngredients } from '@slices/ingredientsSlice';
import { checkUserAuth } from '@slices/userSlice';
import { Preloader } from '@ui';
import { useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';

import { IngredientDetails } from '@components/ingredient-details';
import { Modal } from '@components/modal';
import { OrderInfo } from '@components/order-info';
import { useDispatch, useSelector } from '@services/store';

import { ProtectedRoute } from '../protected-route';

import type { AppContentProps, LocationState } from './type';

import '../../index.css';

import styles from './app.module.css';

const App = (): React.JSX.Element => {
  const dispatch = useDispatch();
  const { ingredients, isLoading, error } = useSelector((state) => state.ingredients);

  useEffect(() => {
    void dispatch(checkUserAuth());
    void dispatch(getIngredients());
  }, [dispatch]);

  return (
    <div className={styles.app}>
      <AppHeader />
      <AppContent ingredients={ingredients} isLoading={isLoading} error={error} />
    </div>
  );
};

export default App;

/* Маршруты показываются только когда ингредиенты загружены: без них не
   отрисовать ни конструктор, ни состав заказа. */
const AppContent = ({
  ingredients,
  isLoading,
  error,
}: AppContentProps): React.JSX.Element => {
  if (isLoading) {
    return <Preloader />;
  }

  if (error) {
    const errorMessage = error.message ?? 'Неизвестная ошибка';
    return (
      <p className={`${styles.message} text text_type_main-medium`}>
        {`Не удалось загрузить ингредиенты: ${errorMessage}`}
      </p>
    );
  }

  if (!ingredients.length) {
    return (
      <p className={`${styles.message} text text_type_main-medium`}>Нет ингредиентов</p>
    );
  }

  return <RouteComponent />;
};

const RouteComponent = (): React.JSX.Element => {
  const location = useLocation();
  const state = location.state as LocationState;
  const background = state?.background;
  const navigate = useNavigate();

  const handleModalClose = (): void => {
    void navigate(-1);
  };

  //useEffect(() => {
  //  const navEntry = performance.getEntriesByType('navigation')[0] as
  //    | PerformanceNavigationTiming
  //    | undefined;

  //  if (navEntry?.type === 'reload' && background) {
  //    void navigate(location.pathname, { replace: true, state: null });
  //  }
  //}, [background, location.pathname, navigate]);

  // Достаём номер из /feed/12345 или /profile/orders/12345
  const orderRegex = /\/(?:feed|profile\/orders)\/(\d+)/;
  const orderMatch = orderRegex.exec(location.pathname);
  const orderNumber = orderMatch?.[1];

  const orderModalTitle = orderNumber ? (
    <span className="text text_type_digits-default">
      #{orderNumber.padStart(6, '0')}
    </span>
  ) : (
    'Детали заказа'
  );

  return (
    <>
      <Routes location={background ?? location}>
        <Route path="/" element={<ConstructorPage />} />
        <Route path="/feed" element={<Feed />} />
        <Route path="/ingredients/:id" element={<IngredientDetails />} />
        <Route path="/feed/:number" element={<OrderInfo />} />

        <Route element={<ProtectedRoute onlyUnAuth />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/orders" element={<ProfileOrders />} />
          <Route path="/profile/orders/:number" element={<OrderInfo />} />
        </Route>

        <Route path="*" element={<NotFound404 />} />
      </Routes>

      {background && (
        <Routes>
          <Route
            path="/feed/:number"
            element={
              <Modal title={orderModalTitle} onClose={handleModalClose}>
                <OrderInfo isModal />
              </Modal>
            }
          />
          <Route
            path="/ingredients/:id"
            element={
              <Modal title="Детали ингредиента" onClose={handleModalClose}>
                <IngredientDetails isModal />
              </Modal>
            }
          />
          <Route element={<ProtectedRoute />}>
            <Route
              path="/profile/orders/:number"
              element={
                <Modal title={orderModalTitle} onClose={handleModalClose}>
                  <OrderInfo isModal />
                </Modal>
              }
            />
          </Route>
        </Routes>
      )}
    </>
  );
};
