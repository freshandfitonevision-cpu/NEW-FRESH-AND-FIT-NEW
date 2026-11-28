/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  Users,
  Plus,
  Search,
  Filter,
  Edit3,
  Eye,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  X
} from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { Customer, Course } from '../types';
import { saveCustomer } from '../services/firebaseService';

export const CustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterService, setFilterService] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  // Form state
  const [formData, setFormData] = useState<Partial<Customer>>({
    customer_id: '',
    full_name: '',
    phone: '',
    email: '',
    gender: 'female',
    date_of_birth: '1995-01-01',
    address: '',
    service_type: 'weight_loss',
    course_id: '',
    customer_status: 'new',
    sales_employee_id: 'NV_SALES_1',
    note: ''
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const custSnap = await getDocs(collection(db, 'customers'));
      setCustomers(custSnap.docs.map((d) => d.data() as Customer));

      const courseSnap = await getDocs(collection(db, 'courses'));
      setCourses(courseSnap.docs.map((d) => d.data() as Course));
    } catch (err) {
      console.error('Error loading customers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingCustomer(null);
    const newId = 'KH' + Math.floor(1000 + Math.random() * 9000);
    setFormData({
      customer_id: newId,
      full_name: '',
      phone: '',
      email: '',
      gender: 'female',
      date_of_birth: '1995-01-01',
      address: '',
      service_type: 'weight_loss',
      course_id: courses[0]?.course_id || '',
      customer_status: 'new',
      sales_employee_id: 'NV_SALES_1',
      note: ''
    });
    setErrorMsg('');
    setSuccessMsg('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (c: Customer) => {
    setEditingCustomer(c);
    setFormData(c);
    setErrorMsg('');
    setSuccessMsg('');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!formData.full_name || !formData.phone) {
      setErrorMsg('Vui lòng nhập Họ tên và Số điện thoại khách hàng!');
      return;
    }

    const customerObj: Customer = {
      customer_id: formData.customer_id || 'KH' + Date.now(),
      full_name: formData.full_name || '',
      phone: formData.phone || '',
      email: formData.email || '',
      gender: (formData.gender as any) || 'female',
      date_of_birth: formData.date_of_birth || '',
      address: formData.address || '',
      service_type: (formData.service_type as any) || 'weight_loss',
      course_id: formData.course_id || courses[0]?.course_id || '',
      customer_status: (formData.customer_status as any) || 'new',
      sales_employee_id: formData.sales_employee_id || 'NV_SALES_1',
      note: formData.note || '',
      created_at: editingCustomer ? editingCustomer.created_at : null,
      updated_at: null
    };

    const res = await saveCustomer(customerObj, 'admin_user');
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => {
        setIsModalOpen(false);
        loadData();
      }, 700);
    } else {
      setErrorMsg(res.message);
    }
  };

  // Filter logic
  const filteredCustomers = customers.filter((c) => {
    const matchSearch =
      c.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.phone.includes(searchTerm) ||
      c.customer_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchService = filterService === 'all' || c.service_type === filterService;
    const matchStatus = filterStatus === 'all' || c.customer_status === filterStatus;
    return matchSearch && matchService && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-[#F3DDE4] shadow-xs">
        <div>
          <span className="inline-block px-3 py-1 bg-[#FCE7EF] text-[#E85D75] rounded-full text-xs font-bold mb-2">
            Phòng Bán Hàng & Tư Vấn
          </span>
          <h2 className="text-2xl font-extrabold text-[#3A1F27]">Quản lý Khách hàng</h2>
          <p className="text-xs text-[#8A6670] font-medium">
            Tiếp nhận thông tin, phân loại nhu cầu Giảm mỡ hoặc Đào tạo Dinh dưỡng và liên kết sang học viên.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 bg-[#E85D75] hover:bg-[#d44d64] text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-[#E85D75]/20 transition-all"
        >
          <Plus className="w-5 h-5" /> Thêm khách hàng mới
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#F3DDE4] shadow-xs flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A6670]" />
          <input
            type="text"
            placeholder="Tìm theo mã KH, họ tên hoặc số điện thoại..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl text-[#3A1F27] placeholder-[#8A6670] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <select
            value={filterService}
            onChange={(e) => setFilterService(e.target.value)}
            className="text-xs font-semibold bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
          >
            <option value="all">Tất cả dịch vụ</option>
            <option value="weight_loss">Giảm mỡ</option>
            <option value="nutrition">Đào tạo Dinh dưỡng</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-xs font-semibold bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27] focus:outline-none focus:ring-2 focus:ring-[#E85D75]"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="new">Mới</option>
            <option value="consulted">Đã tư vấn</option>
            <option value="enrolled">Đã đăng ký</option>
            <option value="studying">Đang học</option>
            <option value="completed">Hoàn thành</option>
          </select>
        </div>
      </div>

      {/* Customer Table */}
      <div className="bg-white rounded-2xl border border-[#F3DDE4] shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-[#FFF7F8] border-b border-[#F3DDE4] text-[#8A6670] uppercase font-bold">
                <th className="py-3.5 px-4">Mã KH</th>
                <th className="py-3.5 px-4">Họ tên & Liên hệ</th>
                <th className="py-3.5 px-4">Dịch vụ đăng ký</th>
                <th className="py-3.5 px-4">Khóa học</th>
                <th className="py-3.5 px-4">Trạng thái</th>
                <th className="py-3.5 px-4 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3DDE4]/60">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#8A6670] font-medium">
                    Đang tải dữ liệu khách hàng từ Firebase...
                  </td>
                </tr>
              ) : filteredCustomers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[#8A6670] font-medium">
                    Không tìm thấy khách hàng phù hợp.
                  </td>
                </tr>
              ) : (
                filteredCustomers.map((c) => {
                  const courseObj = courses.find((co) => co.course_id === c.course_id);
                  return (
                    <tr key={c.customer_id} className="hover:bg-[#FFF7F8]/80 transition-colors">
                      <td className="py-3.5 px-4 font-extrabold text-[#E85D75]">{c.customer_id}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-extrabold text-[#3A1F27] text-sm">{c.full_name}</div>
                        <div className="text-[#8A6670] flex items-center gap-2 mt-0.5 text-[11px]">
                          <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {c.phone}</span>
                          {c.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {c.email}</span>}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                            c.service_type === 'weight_loss'
                              ? 'bg-rose-100 text-[#E85D75]'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {c.service_type === 'weight_loss' ? 'Giảm mỡ' : 'Dinh dưỡng'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#3A1F27]">
                        {courseObj ? courseObj.course_name : c.course_id}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FCE7EF] text-[#E85D75] uppercase">
                          {c.customer_status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => handleOpenEdit(c)}
                          className="p-1.5 bg-[#FFF7F8] hover:bg-[#FCE7EF] text-[#E85D75] rounded-lg border border-[#F3DDE4] transition-colors"
                          title="Chỉnh sửa"
                        >
                          <Edit3 className="w-4 h-4" />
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

      {/* Modal Add / Edit Customer */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-[#F3DDE4] space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#F3DDE4] pb-3">
              <h3 className="font-extrabold text-lg text-[#3A1F27]">
                {editingCustomer ? 'Chỉnh sửa thông tin khách hàng' : 'Thêm khách hàng mới'}
              </h3>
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

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Mã khách hàng</label>
                  <input
                    type="text"
                    disabled
                    value={formData.customer_id}
                    className="w-full text-xs bg-gray-100 border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3AI27]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Họ tên khách hàng (*)</label>
                  <input
                    type="text"
                    required
                    value={formData.full_name}
                    onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                    placeholder="Nguyễn Văn A"
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3A1F27]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Số điện thoại (*)</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="0901234567"
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3A1F27]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@gmail.com"
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Giới tính</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  >
                    <option value="female">Nữ</option>
                    <option value="male">Nam</option>
                    <option value="other">Khác</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Ngày sinh</label>
                  <input
                    type="date"
                    value={formData.date_of_birth}
                    onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#8A6670] mb-1">Địa chỉ</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Quận 1, TP.HCM"
                  className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Nhu cầu / Dịch vụ</label>
                  <select
                    value={formData.service_type}
                    onChange={(e) => setFormData({ ...formData, service_type: e.target.value as any })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  >
                    <option value="weight_loss">Giảm mỡ</option>
                    <option value="nutrition">Đào tạo Dinh dưỡng</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Khóa học đăng ký</label>
                  <select
                    value={formData.course_id}
                    onChange={(e) => setFormData({ ...formData, course_id: e.target.value })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  >
                    {courses.map((co) => (
                      <option key={co.course_id} value={co.course_id}>
                        {co.course_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Trạng thái khách hàng</label>
                  <select
                    value={formData.customer_status}
                    onChange={(e) => setFormData({ ...formData, customer_status: e.target.value as any })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  >
                    <option value="new">Mới</option>
                    <option value="consulted">Đã tư vấn</option>
                    <option value="enrolled">Đã đăng ký (Tạo học viên)</option>
                    <option value="studying">Đang học</option>
                    <option value="completed">Hoàn thành</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Nhân viên bán hàng</label>
                  <input
                    type="text"
                    value={formData.sales_employee_id}
                    onChange={(e) => setFormData({ ...formData, sales_employee_id: e.target.value })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#8A6670] mb-1">Ghi chú</label>
                <textarea
                  rows={2}
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  placeholder="Ghi chú thêm về nhu cầu khách hàng..."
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
                  Lưu thông tin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
