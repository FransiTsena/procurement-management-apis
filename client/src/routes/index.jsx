import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';
import PublicRoute from './PublicRoute';

// Layouts
import MainLayout from '../layouts/MainLayout';

// Pages
import LoginPage from '../pages/auth/LoginPage';
import SignupPage from '../pages/auth/SignupPage';
import DashboardPage from '../pages/dashboard/DashboardPage';
import VendorsPage from '../pages/vendors/VendorsPage';
import AddVendorPage from '../pages/vendors/AddVendorPage';
import EditVendorPage from '../pages/vendors/EditVendorPage';
import PurchaseOrdersPage from '../pages/purchase-orders/PurchaseOrdersPage';
import AddPurchaseOrderPage from '../pages/purchase-orders/AddPurchaseOrderPage';
import EditPurchaseOrderPage from '../pages/purchase-orders/EditPurchaseOrderPage';
import InventoryPage from '../pages/inventory/InventoryPage';
import AddItemPage from '../pages/inventory/AddItemPage';
import EditItemPage from '../pages/inventory/EditItemPage';
import NotFoundPage from '../pages/NotFoundPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <PrivateRoute>
        <MainLayout />
      </PrivateRoute>
    ),
    children: [
      {
        path: '/',
        element: <DashboardPage />,
      },
      {
        path: '/vendors',
        element: <VendorsPage />,
      },
      {
        path: '/vendors/add',
        element: <AddVendorPage />,
      },
      {
        path: '/vendors/edit/:vendorId',
        element: <EditVendorPage />,
      },
      {
        path: '/purchase-orders',
        element: <PurchaseOrdersPage />,
      },
      {
        path: '/purchase-orders/add',
        element: <AddPurchaseOrderPage />,
      },
      {
        path: '/purchase-orders/edit/:poId',
        element: <EditPurchaseOrderPage />,
      },
      {
        path: '/inventory',
        element: <InventoryPage />,
      },
      {
        path: '/inventory/add',
        element: <AddItemPage />,
      },
      {
        path: '/inventory/edit/:itemId',
        element: <EditItemPage />,
      },
    ],
  },
  {
    path: '/login',
    element: (
      <PublicRoute>
        <LoginPage />
      </PublicRoute>
    ),
  },
  {
    path: '/signup',
    element: (
      <PublicRoute>
        <SignupPage />
      </PublicRoute>
    ),
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
