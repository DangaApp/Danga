import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import { api } from './api/client.js';
import { AuthGate } from './components/AuthGate.js';
import { Layout } from './components/Layout.js';
import { useEventStream } from './hooks/useEventStream.js';
import { ActivityPage } from './pages/ActivityPage.js';
import { AddMangaPage } from './pages/AddMangaPage.js';
import { LibraryPage } from './pages/LibraryPage.js';
import { SeriesDetailPage } from './pages/SeriesDetailPage.js';
import { SettingsPage } from './pages/SettingsPage.js';
import { WantedPage } from './pages/WantedPage.js';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10_000,
      retry: 1,
    },
  },
});

function AppShell() {
  const { data: authStatus, isLoading } = useQuery({
    queryKey: ['auth-status'],
    queryFn: api.getAuthStatus,
  });

  const authenticated = Boolean(authStatus && (!authStatus.authRequired || authStatus.authenticated));
  useEventStream(authenticated);

  if (isLoading || !authStatus) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-sm text-zinc-400">
        Connecting to Danga...
      </div>
    );
  }

  if (authStatus.authRequired && !authStatus.authenticated) {
    return <AuthGate authStatus={authStatus} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout authEnabled={authStatus.authRequired} />}>
          <Route path="/" element={<LibraryPage />} />
          <Route path="/add" element={<AddMangaPage />} />
          <Route path="/series/:id" element={<SeriesDetailPage />} />
          <Route path="/wanted" element={<WantedPage />} />
          <Route path="/activity" element={<ActivityPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppShell />
    </QueryClientProvider>
  );
}
