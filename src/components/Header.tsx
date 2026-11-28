/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Menu, Bell, Search, ShieldCheck, User, RefreshCw } from 'lucide-react';
import { NAVIGATION_MODULES } from '../constants/theme';

interface HeaderProps {
  activeModule: string;
  currentRole: string;
  setIsMobileOpen: (open: boolean) => void;
  onRefreshData?: () => void;
  isSyncing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  currentRole,
  setIsMobileOpen,
  onRefreshData,
  isSyncing,
}) => {
  const currentModObj = NAVIGATION_MODULES.find((m) => m.id === activeModule);

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#F3DDE4] px-4 md:px-8 py-3.5 flex items-center justify-between transition-all">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="md:hidden p-2 rounded-xl text-[#3A1F27] hover:bg-[#FCE7EF] transition-colors"
          aria-label="Mở menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-lg md:text-xl font-extrabold text-[#3A1F27] flex items-center gap-2">
            {currentModObj ? currentModObj.name : 'Quản trị'}
          </h2>
          <p className="text-xs text-[#8A6670] font-semibold hidden sm:block">
            Hệ thống quản trị và đào tạo chuẩn y khoa Fresh & Fit
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Sync Button */}
        {onRefreshData && (
          <button
            onClick={onRefreshData}
            disabled={isSyncing}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#E85D75] bg-[#FCE7EF] hover:bg-[#FAD2DD] rounded-xl transition-all shadow-xs"
            title="Đồng bộ dữ liệu Firebase"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Đồng bộ</span>
          </button>
        )}

        {/* Search Input */}
        <div className="hidden lg:flex items-center bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-1.5 focus-within:ring-2 focus-within:ring-[#E85D75]">
          <Search className="w-4 h-4 text-[#8A6670] mr-2" />
          <input
            type="text"
            placeholder="Tìm kiếm nhanh mã, tên..."
            className="bg-transparent text-xs text-[#3A1F27] placeholder-[#8A6670] focus:outline-none w-44"
          />
        </div>

        {/* Role Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#FCE7EF] text-[#E85D75] rounded-xl text-xs font-extrabold">
          <ShieldCheck className="w-4 h-4" />
          <span className="capitalize">{currentRole}</span>
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl text-[#8A6670] hover:bg-[#FCE7EF] hover:text-[#E85D75] transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#E85D75]"></span>
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-[#F3DDE4]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#E85D75] to-[#F4A261] flex items-center justify-center text-white font-bold shadow-md shadow-[#E85D75]/20 text-sm">
            FF
          </div>
        </div>
      </div>
    </header>
  );
};
