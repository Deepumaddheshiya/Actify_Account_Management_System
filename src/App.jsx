import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AppLayout from './components/layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import AccountsPage from './pages/AccountsPage';
import AccountReportPage from './pages/AccountReportPage';
import AccountUploadPage from './pages/AccountUploadPage';
import ProfilePage from './pages/ProfilePage';
import PlaceholderPage from './pages/PlaceholderPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          {/* Dashboard */}
          <Route index element={<DashboardPage />} />

          {/* Account group */}
          <Route path="accounts"       element={<AccountsPage />} />
          <Route path="account-report" element={<AccountReportPage />} />
          <Route path="account-upload" element={<AccountUploadPage />} />

          {/* Profile */}
          <Route path="profile" element={<ProfilePage />} />

          {/* Other nav items */}
          <Route path="inbox"        element={<PlaceholderPage title="Inbox"        description="Your messages and notifications will appear here." />} />
          <Route path="my-jobs"      element={<PlaceholderPage title="My Jobs"      description="Track your active job applications and assignments." />} />
          <Route path="test-results" element={<PlaceholderPage title="Test Results" description="View your assessment scores and test history." />} />
          <Route path="contacts"     element={<PlaceholderPage title="Contact"      description="Manage individual contacts linked to your accounts." />} />
          <Route path="leads"        element={<PlaceholderPage title="Lead"         description="Track and manage incoming leads from your campaigns." />} />
          <Route path="deals"        element={<PlaceholderPage title="Deal"         description="Monitor your deal pipeline and revenue opportunities." />} />
          <Route path="feedback"     element={<PlaceholderPage title="Feedback"     description="Submit and review feedback records." />} />

          {/* Legacy routes kept for backward compatibility */}
          <Route path="reports"  element={<AccountReportPage />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" description="Configure your preferences and integrations." />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: '13px',
            borderRadius: '10px',
            boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
          },
          success: { iconTheme: { primary: '#10b981', secondary: '#fff' } },
          error:   { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
        }}
      />
    </BrowserRouter>
  );
}
