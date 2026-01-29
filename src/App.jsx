import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './ui/Home';
import Cart from './features/cart/cart';
import Menu from './features/menu/Menu';
import CreateOrder, {
  actions as createOrderAction,
} from './features/order/createOrder';
import Order from './features/order/Order';
import AppLayout from './ui/AppLayout';
import { menuLoader } from './loaders/MenuLoader';
import Error from './ui/Error';
import { orderLoader } from './loaders/OrderLoader';
import { action as updateOrderAction } from './features/order/UpdateOrder';
const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/cart', element: <Cart /> },
      {
        path: '/menu',
        element: <Menu />,
        loader: menuLoader,
        errorElement: <Error />,
      },
      {
        path: '/order/new',
        element: <CreateOrder />,
        action: createOrderAction,
      },
      {
        path: '/order/:orderId',
        element: <Order />,
        loader: orderLoader,
        errorElement: <Error />,
        action: updateOrderAction,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
