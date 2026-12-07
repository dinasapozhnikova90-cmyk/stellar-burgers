import { Preloader } from '@ui/preloader';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useSelector } from '@services/store';

type ProtectedRouteProps = {
  onlyUnAuth?: boolean;
};

type ProtectedLocationState = {
  from?: {
    pathname: string;
  };
} | null;

export const ProtectedRoute = ({
  onlyUnAuth = false,
}: ProtectedRouteProps): React.JSX.Element => {
  const location = useLocation();
  const state = location.state as ProtectedLocationState;
  const { user, isInit } = useSelector((store) => store.user); // или ваш стейт пользователя

  // Если данные пользователя еще загружаются / инициализируются
  if (!isInit) {
    return <Preloader />; // Или ваш компонент Preloader
  }
  // Если страница только для гостей (/login), а пользователь авторизован
  if (onlyUnAuth && user) {
    const from = state?.from?.pathname ?? '/';
    return <Navigate to={from} replace />;
  }
  // Если страница защищенная, а пользователь НЕ авторизован
  if (!onlyUnAuth && !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  // Если всё ок — рендерим дочерние роуты через Outlet
  return <Outlet />;
};
