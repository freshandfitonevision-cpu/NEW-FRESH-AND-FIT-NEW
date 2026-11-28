/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Users,
  GraduationCap,
  Wallet,
  TrendingUp,
  HeartPulse,
  BookOpen,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Customer, Enrollment, ClassItem } from '../types';

export const Dashboard: React.FC = () => {
  const [customersCount, setCustomersCount] = useState<number>(0);
  const [enrollmentsCount, setEnrollmentsCount] = useState<number>(0);
  const [classesCount, setClassesCount] = useState<number>(0);
  const [totalRevenue, setTotalRevenue] = useState<number>(0);
  const [totalDebt, setTotalDebt] = useState<number>(0);
  const [recentCustomers, setRecentCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const custSnap = await getDocs(collection(db, 'customers'));
        setCustomersCount(custSnap.size);
        const custs: Customer[] = custSnap.docs.map(d => d.data() as Customer);
        setRecentCustomers(custs.slice(0, 5));

        const enrSnap = await getDocs(collection(db, 'enrollments'));
        setEnrollmentsCount(enrSnap.size);
        let rev = 0;
        let debt = 0;
        enrSnap.docs.forEach(doc => {
          const data = doc.data() as Enrollment;
          rev += data.paid_amount || 0;
          debt += data.remaining_amount || 0;
        });
        setTotalRevenue(rev);
        setTotalDebt(debt);

        const classSnap = await getDocs(collection(db, 'classes'));
        setClassesCount(classSnap.size);
      } catch (err) {
        console.error('Error loading dashboard stats:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#E85D75] to-[#F4A261] rounded-2xl p-6 md:p-8 text-white shadow-lg shadow-[#E85D75]/20 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/10 backdrop-blur-xs transform skew-x-12 hidden md:block pointer-events-none" />
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold mb-3 backdrop-blur-xs">
            Hệ thống quản trị doanh nghiệp
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2">
            Fresh & Fit Academy Manager
          </h2>
          <p className="text-white/90 font-medium text-sm md:text-base max-w-2xl">
            Quản lý toàn diện quy trình từ khách hàng, tuyển sinh, lớp học giảm mỡ, đào tạo dinh dưỡng, điểm danh, thi cử đến tài chính & công nợ chuẩn y khoa.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#F3DDE4] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#8A6670] uppercase tracking-wider mb-1">Tổng khách hàng</p>
            <h3 className="text-2xl font-extrabold text-[#3A1F27]">{loading ? '...' : customersCount}</h3>
            <span className="text-xs font-semibold text-[#16A34A] flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" /> Đã kết nối Firebase
            </span>
          </div>
          <div className="p-3.5 bg-[#FCE7EF] text-[#E85D75] rounded-xl">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#F3DDE4] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#8A6670] uppercase tracking-wider mb-1">Tổng học viên</p>
            <h3 className="text-2xl font-extrabold text-[#3A1F27]">{loading ? '...' : enrollmentsCount}</h3>
            <span className="text-xs font-semibold text-[#16A34A] flex items-center gap-1 mt-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Mã học viên 001-100
            </span>
          </div>
          <div className="p-3.5 bg-[#FFF7F8] text-[#F4A261] rounded-xl border border-[#F3DDE4]">
            <GraduationCap className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#F3DDE4] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#8A6670] uppercase tracking-wider mb-1">Doanh thu đã thu</p>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#3A1F27]">{loading ? '...' : formatCurrency(totalRevenue)}</h3>
            <span className="text-xs font-semibold text-[#16A34A] flex items-center gap-1 mt-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Xác nhận từ giao dịch
            </span>
          </div>
          <div className="p-3.5 bg-[#FCE7EF] text-[#E85D75] rounded-xl">
            <Wallet className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#F3DDE4] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#8A6670] uppercase tracking-wider mb-1">Công nợ phải thu</p>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#D97706]">{loading ? '...' : formatCurrency(totalDebt)}</h3>
            <span className="text-xs font-semibold text-[#D97706] flex items-center gap-1 mt-1">
              <AlertCircle className="w-3.5 h-3.5" /> Chờ thu hồi học phí
            </span>
          </div>
          <div className="p-3.5 bg-amber-50 text-[#D97706] rounded-xl border border-amber-200">
            <Wallet className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Quick Access Categories & Recent Customers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Class Categories Summary */}
        <div className="bg-white p-6 rounded-2xl border border-[#F3DDE4] shadow-xs space-y-4">
          <h3 className="font-extrabold text-[#3A1F27] text-lg flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#E85D75]" /> Danh mục lớp học
          </h3>
          
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-[#FFF7F8] border border-[#F3DDE4] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#FCE7EF] text-[#E85D75] rounded-lg">
                  <HeartPulse className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#3A1F27]">Lớp Giảm mỡ</h4>
                  <p className="text-xs text-[#8A6670]">Quản lý Health Coach & HLV</p>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-[#E85D75] text-white rounded-lg text-xs font-extrabold">Active</span>
            </div>

            <div className="p-4 rounded-xl bg-[#FFF7F8] border border-[#F3DDE4] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#FCE7EF] text-[#E85D75] rounded-lg">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#3A1F27]">Lớp Đào tạo Dinh dưỡng</h4>
                  <p className="text-xs text-[#8A6670]">Viện & Bác sĩ trực thuộc</p>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-[#E85D75] text-white rounded-lg text-xs font-extrabold">Active</span>
            </div>
          </div>
        </div>

        {/* Recent Customers Table */}
        <div className="bg-white p-6 rounded-2xl border border-[#F3DDE4] shadow-xs lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-[#3A1F27] text-lg flex items-center gap-2">
              <Users className="w-5 h-5 text-[#E85D75]" /> Khách hàng mới đăng ký
            </h3>
            <span className="text-xs font-bold text-[#E85D75] bg-[#FCE7EF] px-2.5 py-1 rounded-lg">
              Đồng bộ Firebase
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#F3DDE4] text-[#8A6670] uppercase font-bold">
                  <th className="py-3 px-3">Mã KH</th>
                  <th className="py-3 px-3">Họ tên</th>
                  <th className="py-3 px-3">Điện thoại</th>
                  <th className="py-3 px-3">Dịch vụ</th>
                  <th className="py-3 px-3">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3DDE4]/60">
                {recentCustomers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-[#8A6670] font-medium">
                      Chưa có khách hàng nào trong cơ sở dữ liệu.
                    </td>
                  </tr>
                ) : (
                  recentCustomers.map((c) => (
                    <tr key={c.customer_id} className="hover:bg-[#FFF7F8] transition-colors">
                      <td className="py-3 px-3 font-bold text-[#E85D75]">{c.customer_id}</td>
                      <td className="py-3 px-3 font-extrabold text-[#3A1F27]">{c.full_name}</td>
                      <td className="py-3 px-3 text-[#8A6670]">{c.phone}</td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FCE7EF] text-[#E85D75]">
                          {c.service_type === 'weight_loss' ? 'Giảm mỡ' : 'Dinh dưỡng'}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-green-100 text-[#16A34A]">
                          {c.customer_status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
