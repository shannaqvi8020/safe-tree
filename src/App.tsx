// src/App.tsx
import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FormProvider } from '@/contexts/FormContext';
import { Toaster } from '@/components/ui/toaster';

const Index = React.lazy(() => import('./pages/Index'));
const VersionA = React.lazy(() => import('./pages/VersionA'));
const VersionB = React.lazy(() => import('./pages/VersionB'));

function App() {
  return (
    <FormProvider>
      <BrowserRouter>
        <Suspense fallback={<div className="flex h-screen w-full items-center justify-center">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/guide" element={<VersionA />} />
            <Route path="/safety" element={<VersionB />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      <Toaster />
    </FormProvider>
  );
}

export default App;