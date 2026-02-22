/* =====================================================
   Charlie Marketplace Builder v1.5
   App Root — React Router v7 Data Mode
   ===================================================== */
import { RouterProvider } from 'react-router';
import { router } from './routes';
import { I18nProvider } from './utils/i18n/context';

export default function App() {
  return (
    <I18nProvider>
      <RouterProvider router={router} />
    </I18nProvider>
  );
}