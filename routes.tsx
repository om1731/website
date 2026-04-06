import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';
import HomePage from './pages/index';

const MenuPage = lazy(() => import('./pages/menu'));
const AboutPage = lazy(() => import('./pages/about'));
const ContactPage = lazy(() => import('./pages/contact'));
const CheckoutPage = lazy(() => import('./pages/checkout'));

const isDevelopment = import.meta.env.MODE === 'development';
const NotFoundPage = isDevelopment
  ? lazy(() => import('../dev-tools/src/PageNotFound'))
  : lazy(() => import('./pages/_404'));

export const routes: RouteObject[] = [
  { path: '/', element: <HomePage /> },
  { path: '/menu', element: <MenuPage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '/checkout', element: <CheckoutPage /> },
  { path: '*', element: <NotFoundPage /> },
];

export type Path = '/' | '/menu' | '/about' | '/contact' | '/checkout';
export type Params = Record<string, string | undefined>;
