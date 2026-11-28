/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import {
  LayoutDashboard,
  Users,
  FolderTree,
  HeartPulse,
  UserCheck,
  BookOpen,
  GraduationCap,
  Calendar,
  CheckSquare,
  FileText,
  Award,
  Truck,
  Building2,
  Wallet,
  UserCog,
  Building,
  BarChart3,
  Database,
  History,
  Settings,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { NAVIGATION_MODULES, DEPARTMENTS_LIST } from '../constants/theme';

interface SidebarProps {
  activeModule: string;
  setActiveModule: (id: string) => void;
  currentRole: string;
  setCurrentRole: (role: string) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  Users,
  FolderTree,
  HeartPulse,
  UserCheck,
  BookOpen,
  GraduationCap,
  Calendar,
  CheckSquare,
  FileText,
  Award,
  Truck,
  Building2,
  Wallet,
  UserCog,
  Building,
  BarChart3,
  Database,
  History,
  Settings,
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  setActiveModule,
  currentRole,
  setCurrentRole,
  isMobileOpen,
  setIsMobileOpen,
}) => {
  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden backdrop-blur-xs"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-72 bg-white/95 backdrop-blur-md border-r border-[#F3DDE4] flex flex-col transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-[#F3DDE4] flex items-center justify-between bg-gradient-to-r from-[#FFF7F8] to-[#FCE7EF]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E85D75] to-[#F4A261] flex items-center justify-center text-white shadow-md shadow-[#E85D75]/20">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="font-extrabold text-[#3A1F27] text-lg tracking-tight">Fresh & Fit</h1>
              <p className="text-xs text-[#8A6670] font-semibold">Academy Manager</p>
            </div>
          </div>
        </div>

        {/* Role Switcher Quick Pill */}
        <div className="px-4 py-3 bg-[#FFF7F8] border-b border-[#F3DDE4]">
          <label className="text-[11px] font-bold text-[#8A6670] uppercase tracking-wider block mb-1">
            Vai trò / Phòng ban làm việc:
          </label>
          <select
            value={currentRole}
            onChange={(e) => setCurrentRole(e.target.value)}
            className="w-full text-xs font-semibold bg-white border border-[#F3DDE4] rounded-lg px-2.5 py-1.5 text-[#3A1F27] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
          >
            {DEPARTMENTS_LIST.map((dept) => (
              <option key={dept.id} value={dept.role}>
                {dept.name} ({dept.role.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 custom-scrollbar">
          {NAVIGATION_MODULES.map((mod) => {
            const IconComponent = iconMap[mod.icon] || LayoutDashboard;
            const isActive = activeModule === mod.id;

            return (
              <button
                key={mod.id}
                onClick={() => {
                  setActiveModule(mod.id);
                  setIsMobileOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                  isActive
                    ? 'bg-[#E85D75] text-white shadow-md shadow-[#E85D75]/30 scale-[1.02]'
                    : 'text-[#3A1F27] hover:bg-[#FCE7EF]/60 hover:text-[#E85D75]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent
                    className={`w-5 h-5 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-white' : 'text-[#8A6670] group-hover:text-[#E85D75]'
                    }`}
                  />
                  <span className="truncate">{mod.name}</span>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 text-white/80" />}
              </button>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-[#F3DDE4] text-center text-xs text-[#8A6670] bg-[#FFF7F8]">
          <span className="font-bold text-[#E85D75]">Vibe Lab</span> · Fresh & Fit v1.0
        </div>
      </aside>
    </>
  );
};
