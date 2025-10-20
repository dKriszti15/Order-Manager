import { Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ReactKeycloakProvider } from '@react-keycloak/web';
import './App.css';
import { QueryClientProvider } from '@tanstack/react-query';
import Home from './pages/Home';
import OrderListingPage from './pages/OrderListingPage';
import DetailsPage from './pages/DetailsPage';
import AddOrEditOrderPage from './pages/AddOrEditOrderPage';
import { queryWSOrder } from './service/cacheService';
import { RefProvider } from './context/refetchContext';
import { ThemeProvider } from './context/themeContext';
import Navbar from './components/Navbar';
import keycloak from './utils/keycloak';
import PrivateRoute from './context/PrivateRoute';
import AddProductPage from './pages/AddProductPage';

function App() {
  return (
    <>
      <Suspense fallback="loading">
        <ReactKeycloakProvider authClient={keycloak}>
          <ThemeProvider>
            <RefProvider>
              <QueryClientProvider client={queryWSOrder}>
                <Router>
                  <Navbar />
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route
                      path="/webshopOrders"
                      element={
                        <PrivateRoute>
                          <OrderListingPage />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/webshopOrders/:id"
                      element={
                        <PrivateRoute>
                          <DetailsPage />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/webshopOrders/add"
                      element={
                        <PrivateRoute requiredRole="admin">
                          <AddOrEditOrderPage />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/webshopOrders/update/:id"
                      element={
                        <PrivateRoute requiredRole="admin">
                          <AddOrEditOrderPage />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/webshopOrders/:orderId/products"
                      element={
                        <PrivateRoute requiredRole="admin">
                          <AddProductPage />
                        </PrivateRoute>
                      }
                    />
                  </Routes>
                </Router>
              </QueryClientProvider>
            </RefProvider>
          </ThemeProvider>
        </ReactKeycloakProvider>
      </Suspense>
    </>
  );
}

export default App;
