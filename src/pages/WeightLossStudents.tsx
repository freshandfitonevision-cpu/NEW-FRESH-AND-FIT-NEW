/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  UserCheck,
  Search,
  Filter,
  Edit3,
  Phone,
  Mail,
  Calendar,
  Award,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Enrollment, Customer, ClassItem } from '../types';

export const WeightLossStudentsPage: React.FC = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterCoach, setFilterCoach] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const loadData = async () => {
    setLoading(true);
    try {
      const enrSnap = await getDocs(collection(db, 'enrollments'));
      const allEnr = enrSnap.docs.map((d) => d.data() as Enrollment);

      const classSnap = await getDocs(collection(db, 'classes'));
      const allClasses = classSnap.docs.map((d) => d.data() as ClassItem);
      setClasses(allClasses);

      // Filter enrollments belonging to weight loss classes
      const wlClassIds = new Set(allClasses.filter((c) => c.class_type === 'weight_loss').map((c) => c.class_id));
      setEnrollments(allEnr.filter((en) => wlClassIds.has(en.class_id)));

      const custSnap = await getDocs(collection(db, 'customers'));
      setCustomers(custSnap.docs.map((d) => d.data() as Customer));
    } catch (err) {
      console.error('Error loading weight loss students:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const filteredEnrollments = enrollments.filter((en) => {
    const cust = customers.find((c) => c.customer_id === en.customer_id);
    const matchSearch =
      (cust && cust.full_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      en.student_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (cust && cust.phone.includes(searchTerm));
    const matchStatus = filterStatus === 'all' || en.learning_status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#F3DDE4] shadow-xs">
        <span className="inline-block px-3 py-1 bg-[#FCE7EF] text-[#E85D75] rounded-full text-xs font-bold mb-2">
          Phòng Health Coach & Chăm sóc Giảm mỡ
        </span>
        <h2 className="text-2xl font-extrabold text-[#3A1F27]">Học viên Giảm mỡ</h2>
        <p className="text-xs text-[#8A6670] font-medium">
          Quản lý hồ sơ học viên tham gia liệu trình giảm mỡ, theo dõi tiến độ chương trình, huấn luyện viên phụ trách và tình trạng học phí.
        </p>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-2xl border border-[#F3DDE4] shadow-xs flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A6670]" />
          <input
            type="text"
            placeholder="Tìm theo tên học viên, số điện thoại, mã hồ sơ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl text-[#3A1F27] placeholder-[#8A6670] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
          />
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="text-xs font-semibold bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27] focus:outline-none focus:ring-2 focus:ring-[#E85D75] w-full md:w-auto"
        >
          <option value="all">Tất cả trạng thái học tập</option>
          <option value="studying">Đang học</option>
          <option value="completed">Hoàn thành</option>
          <option value="suspended">Tạm dừng</option>
        </select>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-[#F3DDE4] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FFF7F8] border-b border-[#F3DDE4] text-[#8A6670] uppercase font-bold">
                <th className="py-3.5 px-4">Mã hồ sơ / Lớp</th>
                <th className="py-3.5 px-4">Học viên & Liên hệ</th>
                <th className="py-3.5 px-4">Huấn luyện viên (HLV)</th>
                <th className="py-3.5 px-4">Tiến độ & Chương trình</th>
                <th className="py-3.5 px-4">Tình trạng học phí</th>
                <th className="py-3.5 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3DDE4]/60">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#8A6670] font-medium">
                    Đang tải danh sách học viên giảm mỡ từ Firebase...
                  </td>
                </tr>
              ) : filteredEnrollments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#8A6670] font-medium">
                    Không tìm thấy học viên giảm mỡ nào.
                  </td>
                </tr>
              ) : (
                filteredEnrollments.map((enr) => {
                  const cust = customers.find((c) => c.customer_id === enr.customer_id);
                  const cl = classes.find((c) => c.class_id === enr.class_id);

                  return (
                    <tr key={enr.enrollment_id} className="hover:bg-[#FFF7F8]/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-extrabold text-[#E85D75]">{enr.student_id}</div>
                        <div className="text-[11px] text-[#8A6670] font-semibold">{cl ? cl.class_name : enr.class_id}</div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-extrabold text-[#3A1F27] text-sm">{cust ? cust.full_name : 'Khách hàng #' + enr.customer_id}</div>
                        <div className="text-[#8A6670] flex items-center gap-2 mt-0.5 text-[11px]">
                          <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {cust ? cust.phone : 'N/A'}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#3A1F27]">
                        {cl ? cl.coach_id || 'Health Coach phụ trách' : 'Chưa phân công'}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[#FCE7EF] text-[#E85D75] uppercase">
                          {enr.learning_status === 'studying' ? 'Đang tham gia liệu trình' : enr.learning_status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-[#3A1F27]">{formatCurrency(enr.paid_amount)} / {formatCurrency(enr.tuition_fee)}</div>
                        <span
                          className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                            enr.payment_status === 'paid' ? 'bg-emerald-100 text-[#16A34A]' : 'bg-amber-100 text-[#D97706]'
                          }`}
                        >
                          {enr.payment_status === 'paid' ? 'Đã hoàn tất học phí' : 'Chưa hoàn tất phí'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => alert(`Xem chi tiết hồ sơ học viên: ${cust?.full_name || enr.student_id}`)}
                          className="px-3 py-1.5 bg-[#FFF7F8] hover:bg-[#FCE7EF] text-[#E85D75] border border-[#F3DDE4] rounded-xl text-xs font-bold transition-all"
                        >
                          Chi tiết
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
