/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Clock, ShieldCheck } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  description: string;
  moduleKey: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({
  title,
  description,
  moduleKey,
}) => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-[#F3DDE4] relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#FCE7EF] rounded-full blur-2xl opacity-60 pointer-events-none" />
        
        <div className="flex items-center gap-3 mb-3">
          <div className="p-3 bg-[#FCE7EF] text-[#E85D75] rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FCE7EF] text-[#E85D75] mb-1">
              Sắp có (Coming Soon)
            </span>
            <h2 className="text-2xl font-extrabold text-[#3A1F27]">{title}</h2>
          </div>
        </div>
        
        <p className="text-[#8A6670] font-medium text-sm md:text-base max-w-2xl mb-6">
          {description}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-[#FFF7F8] p-4 rounded-xl border border-[#F3DDE4]">
            <div className="flex items-center gap-2 text-[#E85D75] font-bold text-sm mb-1">
              <Clock className="w-4 h-4" /> Trạng thái phát triển
            </div>
            <p className="text-xs text-[#8A6670]">Đang trong lộ trình chuẩn bị theo đặc tả Vòng tiếp theo.</p>
          </div>
          <div className="bg-[#FFF7F8] p-4 rounded-xl border border-[#F3DDE4]">
            <div className="flex items-center gap-2 text-[#E85D75] font-bold text-sm mb-1">
              <ShieldCheck className="w-4 h-4" /> Bảo mật & Phân quyền
            </div>
            <p className="text-xs text-[#8A6670]">Tích hợp sẵn Firebase Security Rules & Audit Logs.</p>
          </div>
          <div className="bg-[#FFF7F8] p-4 rounded-xl border border-[#F3DDE4]">
            <div className="flex items-center gap-2 text-[#E85D75] font-bold text-sm mb-1">
              <Sparkles className="w-4 h-4" /> Dữ liệu mẫu
            </div>
            <p className="text-xs text-[#8A6670]">Đã sẵn sàng kết nối Cloud Firestore Collection tương ứng.</p>
          </div>
        </div>

        <div className="p-4 bg-[#FCE7EF]/40 border border-[#F3DDE4] rounded-xl flex items-center justify-between">
          <span className="text-xs font-bold text-[#3A1F27]">Mã định danh module: <code className="bg-white px-2 py-0.5 rounded text-[#E85D75]">{moduleKey}</code></span>
          <span className="text-xs font-semibold text-[#8A6670]">Fresh & Fit Academy Manager v1.0</span>
        </div>
      </div>
    </div>
  );
};
