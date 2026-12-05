import { FeedInfoUI } from '@ui';
import { useMemo } from 'react';

import { useSelector } from '@services/store';

import type { TOrder } from '@utils-types';

const getOrders = (orders: TOrder[], status: string): number[] =>
  orders
    .filter((item) => item.status === status)
    .map((item) => item.number)
    .slice(0, 20);

export const FeedInfo = (): React.JSX.Element => {
  const { orders, total, totalToday, isLoading, error } = useSelector(
    (state) => state.feed
  );

  const feed = useMemo(
    () => ({
      orders,
      total,
      totalToday,
      isLoading,
      error,
    }),
    [orders, total, totalToday, isLoading, error]
  );

  const readyOrders = useMemo(() => getOrders(orders, 'done'), [orders]);

  const pendingOrders = useMemo(() => getOrders(orders, 'pending'), [orders]);

  return (
    <FeedInfoUI readyOrders={readyOrders} pendingOrders={pendingOrders} feed={feed} />
  );
};
