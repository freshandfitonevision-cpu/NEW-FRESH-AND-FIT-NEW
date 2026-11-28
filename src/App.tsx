/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Dashboard } from './pages/Dashboard';
import { CustomersPage } from './pages/Customers';
import { FinancePage } from './pages/Finance';
import { ClassCategoriesPage } from './pages/ClassCategories';
import { WeightLossClassesPage } from './pages/WeightLossClasses';
import { WeightLossStudentsPage } from './pages/WeightLossStudents';
import { NutritionClassesPage } from './pages/NutritionClasses';
import { PlaceholderPage } from './components/PlaceholderPage';
import { seedInitialDataIfNeeded } from './services/firebaseService';
import { NAVIGATION_MODULES } from './constants/theme';
import { CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeModule, setActiveModule] = useState<string>('dashboard');
  const [currentRole, setCurrentRole] = useState<string>('director');
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [seedSuccess, setSeedSuccess] = useState<boolean>(false);

  useEffect(() => {
    async function initDb() {
      await seedInitialDataIfNeeded();
      setSeedSuccess(true);
    }
    initDb();
  }, []);

  const handleRefresh = async () => {
    setIsSyncing(true);
    await seedInitialDataIfNeeded();
    setTimeout(() => setIsSyncing(false), 800);
  };

  const currentMod = NAVIGATION_MODULES.find((m) => m.id === activeModule);

  return (
    <div className="min-h-screen bg-[#FFF7F8] text-[#3A1F27] font-['Nunito'] relative flex overflow-x-hidden selection:bg-[#FCE7EF] selection:text-[#E85D75]">
      {/* Animated Background Decorative Pattern */}
      <AnimatedBackground />

      {/* Sidebar */}
      <Sidebar
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 md:pl-72">
        <Header
          activeModule={activeModule}
          currentRole={currentRole}
          setIsMobileOpen={setIsMobileOpen}
          onRefreshData={handleRefresh}
          isSyncing={isSyncing}
        />

        <main className="flex-1 p-4 md:p-8 relative z-10 max-w-7xl w-full mx-auto">
          {seedSuccess && (
            <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-between shadow-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
                <span>Đã kết nối Cloud Firestore thành công & đồng bộ dữ liệu Vòng 4!</span>
              </div>
              <span className="text-[11px] text-[#8A6670] font-semibold">Firebase Project: rational-sensor-cvr20</span>
            </div>
          )}

          {activeModule === 'dashboard' ? (
            <Dashboard />
          ) : activeModule === 'customers' ? (
            <CustomersPage />
          ) : activeModule === 'finance' ? (
            <FinancePage />
          ) : activeModule === 'class_categories' ? (
            <ClassCategoriesPage setActiveModule={setActiveModule} />
          ) : activeModule === 'weight_loss_classes' ? (
            <WeightLossClassesPage />
          ) : activeModule === 'weight_loss_students' ? (
            <WeightLossStudentsPage />
          ) : activeModule === 'nutrition_classes' ? (
            <NutritionClassesPage />
          ) : (
            <PlaceholderPage
              title={currentMod ? currentMod.name : 'Module'}
              description={`Màn hình quản lý ${currentMod?.name || ''} của hệ thống Fresh & Fit Academy Manager. Dữ liệu được liên kết đồng bộ thời gian thực với Cloud Firestore.`}
              moduleKey={activeModule}
            />
          )}
        </main>
      </div>
    </div>
  );
};
