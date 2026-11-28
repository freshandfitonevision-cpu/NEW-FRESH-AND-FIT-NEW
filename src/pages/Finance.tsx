/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Wallet,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  Plus,
  Search,
  Calendar,
  CreditCard,
  X
} from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Enrollment, Customer, PaymentTransaction } from '../types';
import { recordPaymentTransaction } from '../services/firebaseService';

export const FinancePage: React.FC = () => {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterPaymentStatus, setFilterPaymentStatus] = useState<string>('all');

  // Payment Modal State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState<Enrollment | null>(null);
  const [payAmount, setPayAmount] = useState<number>(0);
  const [payMethod, setPayMethod] = useState<string>('bank_transfer');
  const [payNote, setPayNote] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  const loadFinanceData = async () => {
    setLoading(true);
    try {
      const enrSnap = await getDocs(collection(db, 'enrollments'));
      setEnrollments(enrSnap.docs.map((d) => d.data() as Enrollment));

      const custSnap = await getDocs(collection(db, 'customers'));
      setCustomers(custSnap.docs.map((d) => d.data() as Customer));
    } catch (err) {
      console.error('Error loading finance data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFinanceData();
  }, []);

  // Calculate stats
  let totalTuition = 0;
  let totalCollected = 0;
  let totalDebt = 0;

  enrollments.forEach((e) => {
    totalTuition += e.tuition_fee || 0;
    totalCollected += e.paid_amount || 0;
    totalDebt += e.remaining_amount || 0;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  const handleOpenPay = (enr: Enrollment) => {
    setSelectedEnrollment(enr);
    setPayAmount(enr.remaining_amount || 0);
    setPayMethod('bank_transfer');
    setPayNote('Thanh toán học phí khóa học');
    setErrorMsg('');
    setSuccessMsg('');
    setIsModalOpen(true);
  };

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEnrollment) return;
    setErrorMsg('');
    setSuccessMsg('');

    if (payAmount <= 0) {
      setErrorMsg('Số tiền thanh toán phải lớn hơn 0!');
      return;
    }

    if (payAmount > selectedEnrollment.remaining_amount) {
      setErrorMsg('Số tiền thanh toán không được lớn hơn số tiền còn nợ!');
      return;
    }

    const txId = 'TX_' + Date.now();
    const transaction: PaymentTransaction = {
      transaction_id: txId,
      enrollment_id: selectedEnrollment.enrollment_id,
      student_id: selectedEnrollment.student_id,
      class_id: selectedEnrollment.class_id,
      amount: payAmount,
      payment_method: payMethod as any,
      payment_date: new Date().toISOString().split('T')[0],
      reference_code: 'REF' + Math.floor(100000 + Math.random() * 900000),
      payment_status: 'confirmed',
      created_by: 'Kế toán viên',
      confirmed_by: 'Trưởng phòng Kế Toán',
      note: payNote
    };

    const res = await recordPaymentTransaction(transaction, 'admin_accounting');
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        setIsModalOpen(false);
        loadFinanceData();
      }, 700);
    } else {
      setErrorMsg(res.message);
    }
  };

  const filteredEnrollments = enrollments.filter((e) => {
    const cust = customers.find((c) => c.customer_id === e.customer_id);
    const nameMatch = cust ? cust.full_name.toLowerCase().includes(searchTerm.toLowerCase()) : false;
    const codeMatch = e.student_id.toLowerCase().includes(searchTerm.toLowerCase()) || e.enrollment_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchSearch = nameMatch || codeMatch;

    const matchStatus = filterPaymentStatus === 'all' || e.payment_status === filterPaymentStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="bg-white p-6 rounded-2xl border border-[#F3DDE4] shadow-xs">
        <span className="inline-block px-3 py-1 bg-[#FCE7EF] text-[#E85D75] rounded-full text-xs font-bold mb-2">
          Phòng Kế Toán & Tài Chính
        </span>
        <h2 className="text-2xl font-extrabold text-[#3A1F27]">Quản lý Tài chính & Công nợ</h2>
        <p className="text-xs text-[#8A6670] font-medium">
          Theo dõi tổng học phí phải thu, doanh thu đã thu thực tế từ giao dịch xác nhận và quản lý công nợ học viên.
        </p>
      </div>

      {/* Finance Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#F3DDE4] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#8A6670] uppercase tracking-wider mb-1">Tổng học phí phải thu</p>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#3A1F27]">{loading ? '...' : formatCurrency(totalTuition)}</h3>
            <span className="text-xs font-semibold text-[#8A6670] mt-1 block">Toàn bộ khóa học đăng ký</span>
          </div>
          <div className="p-3.5 bg-[#FCE7EF] text-[#E85D75] rounded-xl">
            <Wallet className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#F3DDE4] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#8A6670] uppercase tracking-wider mb-1">Doanh thu đã thực thu</p>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#16A34A]">{loading ? '...' : formatCurrency(totalCollected)}</h3>
            <span className="text-xs font-semibold text-[#16A34A] mt-1 block flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Giao dịch đã xác nhận
            </span>
          </div>
          <div className="p-3.5 bg-emerald-50 text-[#16A34A] rounded-xl border border-emerald-200">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#F3DDE4] shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-[#8A6670] uppercase tracking-wider mb-1">Tổng tiền còn nợ</p>
            <h3 className="text-xl md:text-2xl font-extrabold text-[#D97706]">{loading ? '...' : formatCurrency(totalDebt)}</h3>
            <span className="text-xs font-semibold text-[#D97706] mt-1 block flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> Chờ thu hồi công nợ
            </span>
          </div>
          <div className="p-3.5 bg-amber-50 text-[#D97706] rounded-xl border border-amber-200">
            <Wallet className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-2xl border border-[#F3DDE4] shadow-xs flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A6670]" />
          <input
            type="text"
            placeholder="Tìm theo tên học viên, mã hồ sơ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl text-[#3A1F27] placeholder-[#8A6670] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
          />
        </div>

        <select
          value={filterPaymentStatus}
          onChange={(e) => setFilterPaymentStatus(e.target.value)}
          className="text-xs font-semibold bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27] focus:outline-none focus:ring-2 focus:ring-[#E85D75] w-full md:w-auto"
        >
          <option value="all">Tất cả trạng thái học phí</option>
          <option value="paid">Đã hoàn tất học phí</option>
          <option value="partial">Thanh toán một phần</option>
          <option value="unpaid">Chưa thanh toán</option>
        </select>
      </div>

      {/* Enrollments / Finance Table */}
      <div className="bg-white rounded-2xl border border-[#F3DDE4] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FFF7F8] border-b border-[#F3DDE4] text-[#8A6670] uppercase font-bold">
                <th className="py-3.5 px-4">Mã đăng ký / Lớp</th>
                <th className="py-3.5 px-4">Học viên</th>
                <th className="py-3.5 px-4">Học phí</th>
                <th className="py-3.5 px-4">Đã đóng</th>
                <th className="py-3.5 px-4">Còn nợ</th>
                <th className="py-3.5 px-4">Trạng thái học phí</th>
                <th className="py-3.5 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3DDE4]/60">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#8A6670] font-medium">
                    Đang tải dữ liệu tài chính từ Firebase...
                  </td>
                </tr>
              ) : filteredEnrollments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-[#8A6670] font-medium">
                    Không tìm thấy bản ghi tài chính phù hợp.
                  </td>
                </tr>
              ) : (
                filteredEnrollments.map((enr) => {
                  const cust = customers.find((c) => c.customer_id === enr.customer_id);
                  return (
                    <tr key={enr.enrollment_id} className="hover:bg-[#FFF7F8]/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-extrabold text-[#E85D75]">{enr.enrollment_id}</div>
                        <div className="text-[11px] text-[#8A6670] font-semibold">Lớp: {enr.class_id}</div>
                      </td>
                      <td className="py-3.5 px-4 font-extrabold text-[#3A1F27]">
                        {cust ? cust.full_name : enr.student_id}
                        <div className="text-[11px] text-[#8A6670] font-normal">Mã HV: {enr.student_code}</div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#3A1F27]">{formatCurrency(enr.tuition_fee)}</td>
                      <td className="py-3.5 px-4 font-bold text-[#16A34A]">{formatCurrency(enr.paid_amount)}</td>
                      <td className="py-3.5 px-4 font-bold text-[#D97706]">{formatCurrency(enr.remaining_amount)}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                            enr.payment_status === 'paid'
                              ? 'bg-emerald-100 text-[#16A34A]'
                              : 'bg-amber-100 text-[#D97706]'
                          }`}
                        >
                          {enr.payment_status === 'paid' ? 'Đã hoàn tất học phí' : 'Chưa hoàn tất phí'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {enr.remaining_amount > 0 ? (
                          <button
                            onClick={() => handleOpenPay(enr)}
                            className="px-3 py-1.5 bg-[#E85D75] hover:bg-[#d44d64] text-white rounded-xl text-xs font-bold shadow-xs transition-all flex items-center gap-1 ml-auto"
                          >
                            <CreditCard className="w-3.5 h-3.5" /> Ghi nhận thu
                          </button>
                        ) : (
                          <span className="text-xs font-bold text-[#16A34A] flex items-center justify-end gap-1">
                            <CheckCircle2 className="w-4 h-4" /> Đủ tiền
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      {isModalOpen && selectedEnrollment && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#F3DDE4] space-y-4">
            <div className="flex items-center justify-between border-b border-[#F3DDE4] pb-3">
              <h3 className="font-extrabold text-lg text-[#3A1F27]">Ghi nhận thanh toán học phí</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-[#8A6670] hover:bg-[#FCE7EF] rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs font-bold rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" /> {errorMsg}
              </div>
            )}
            {successMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> {successMsg}
              </div>
            )}

            <div className="bg-[#FFF7F8] p-3.5 rounded-xl border border-[#F3DDE4] text-xs space-y-1">
              <div><strong className="text-[#3A1F27]">Mã đăng ký:</strong> {selectedEnrollment.enrollment_id}</div>
              <div><strong className="text-[#3A1F27]">Tổng học phí:</strong> {formatCurrency(selectedEnrollment.tuition_fee)}</div>
              <div><strong className="text-[#3A1F27]">Đã thanh toán:</strong> {formatCurrency(selectedEnrollment.paid_amount)}</div>
              <div><strong className="text-[#D97706]">Còn phải thu:</strong> <span className="font-extrabold text-[#D97706]">{formatCurrency(selectedEnrollment.remaining_amount)}</span></div>
            </div>

            <form onSubmit={handleRecordPayment} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#8A6670] mb-1">Số tiền thu (VND) (*)</label>
                <input
                  type="number"
                  required
                  min={1}
                  max={selectedEnrollment.remaining_amount}
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3A1F27]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#8A6670] mb-1">Phương thức thanh toán</label>
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                >
                  <option value="bank_transfer">Chuyển khoản ngân hàng</option>
                  <option value="cash">Tiền mặt</option>
                  <option value="card">Thẻ tín dụng / Thẻ ghi nợ</option>
                  <option value="momo">Ví điện tử MoMo / ZaloPay</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#8A6670] mb-1">Ghi chú giao dịch</label>
                <textarea
                  rows={2}
                  value={payNote}
                  onChange={(e) => setPayNote(e.target.value)}
                  placeholder="Ghi chú xác nhận thu tiền..."
                  className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-[#F3DDE4]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-[#8A6670] hover:bg-gray-100 rounded-xl transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-[#E85D75] hover:bg-[#d44d64] rounded-xl shadow-md transition-all"
                >
                  Xác nhận thu tiền
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
