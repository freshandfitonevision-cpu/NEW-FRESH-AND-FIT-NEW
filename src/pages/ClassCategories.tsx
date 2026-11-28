/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HeartPulse, BookOpen, ChevronRight, Users, Sparkles } from 'lucide-react';

interface ClassCategoriesProps {
  setActiveModule: (mod: string) => void;
}

export const ClassCategoriesPage: React.FC<ClassCategoriesProps> = ({ setActiveModule }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#F3DDE4] shadow-xs">
        <span className="inline-block px-3 py-1 bg-[#FCE7EF] text-[#E85D75] rounded-full text-xs font-bold mb-2">
          Hệ thống Đào tạo & Vận hành
        </span>
        <h2 className="text-2xl font-extrabold text-[#3A1F27]">Danh mục Lớp học</h2>
        <p className="text-xs text-[#8A6670] font-medium">
          Phân chia rõ ràng giữa các chương trình chăm sóc Giảm Mỡ và các lớp Đào tạo Dinh dưỡng chuẩn y khoa.
        </p>
      </div>

      {/* Two main category cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Weight Loss Category Card */}
        <div
          onClick={() => setActiveModule('weight_loss_classes')}
          className="bg-white p-8 rounded-2xl border border-[#F3DDE4] shadow-xs hover:shadow-md hover:border-[#E85D75] transition-all cursor-pointer group relative overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FCE7EF] rounded-bl-full opacity-50 pointer-events-none group-hover:scale-110 transition-transform" />
          
          <div className="space-y-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E85D75] to-[#F4A261] flex items-center justify-center text-white shadow-md shadow-[#E85D75]/20">
              <HeartPulse className="w-8 h-8" />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FCE7EF] text-[#E85D75] mb-2 uppercase tracking-wide">
                Dịch vụ Giảm mỡ
              </span>
              <h3 className="text-xl font-extrabold text-[#3A1F27] group-hover:text-[#E85D75] transition-colors">
                Quản lý Lớp Giảm Mỡ
              </h3>
              <p className="text-xs text-[#8A6670] font-medium mt-1 leading-relaxed">
                Quản lý danh sách lớp giảm mỡ, phân công Huấn luyện viên (Health Coach), theo dõi sĩ số tối đa 100 học viên và tiến độ chương trình.
              </p>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#F3DDE4] flex items-center justify-between relative z-10">
            <div className="flex items-center gap-2 text-xs font-bold text-[#8A6670]">
              <Users className="w-4 h-4 text-[#E85D75]" /> Giới hạn 100 học viên / lớp
            </div>
            <div className="flex items-center gap-1 text-xs font-extrabold text-[#E85D75] group-hover:translate-x-1 transition-transform">
              Truy cập quản lý <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Nutrition Training Category Card */}
        <div
          onClick={() => setActiveModule('nutrition_classes')}
          className="bg-white p-8 rounded-2xl border border-[#F3DDE4] shadow-xs hover:shadow-md hover:border-[#E85D75] transition-all cursor-pointer group relative overflow-hidden flex flex-col justify-between"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#FCE7EF] rounded-bl-full opacity-50 pointer-events-none group-hover:scale-110 transition-transform" />
          
          <div className="space-y-4 relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F4A261] to-[#E85D75] flex items-center justify-center text-white shadow-md shadow-[#F4A261]/20">
              <BookOpen className="w-8 h-8" />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 mb-2 uppercase tracking-wide">
                Đào tạo chuyên sâu
              </span>
              <h3 className="text-xl font-extrabold text-[#3A1F27] group-hover:text-[#E85D75] transition-colors">
                Lớp Đào tạo Dinh dưỡng
              </h3>
              <p className="text-xs text-[#8A6670] font-medium mt-1 leading-relaxed">
                Quản lý các khóa học dinh dưỡng y khoa, phân công Viện, Bác sĩ giảng dạy, quản lý phòng tuyển sinh và chứng chỉ hành nghề.
              </p>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#F3DDE4] flex items-center justify-between relative z-10">
            <div className="flex items-center gap-2 text-xs font-bold text-[#8A6670]">
              <Sparkles className="w-4 h-4 text-[#F4A261]" /> Liên kết Viện & Bác sĩ y khoa
            </div>
            <div className="flex items-center gap-1 text-xs font-extrabold text-[#E85D75] group-hover:translate-x-1 transition-transform">
              Truy cập quản lý <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
