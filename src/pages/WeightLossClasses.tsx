/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  HeartPulse,
  Plus,
  Search,
  Filter,
  Edit3,
  Users,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  X,
  Award
} from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { ClassItem, Course, Enrollment } from '../types';
import { saveClassItem } from '../services/firebaseService';

export const WeightLossClassesPage: React.FC = () => {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingClass, setEditingClass] = useState<ClassItem | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');

  // Form state
  const [formData, setFormData] = useState<Partial<ClassItem>>({
    class_id: '',
    class_name: '',
    class_type: 'weight_loss',
    course_id: '',
    class_code: '',
    start_date: '2026-11-01',
    end_date: '2026-12-01',
    max_students: 50,
    institute_id: 'INST_02',
    manager_id: 'NV_ADMISSION_1',
    coach_id: 'HLV Trần Văn Nam',
    class_status: 'active'
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const classSnap = await getDocs(collection(db, 'classes'));
      const allClasses = classSnap.docs.map((d) => d.data() as ClassItem);
      // Filter only weight loss classes
      setClasses(allClasses.filter((c) => c.class_type === 'weight_loss'));

      const courseSnap = await getDocs(collection(db, 'courses'));
      setCourses(courseSnap.docs.map((d) => d.data() as Course).filter((co) => co.category === 'weight_loss'));

      const enrSnap = await getDocs(collection(db, 'enrollments'));
      setEnrollments(enrSnap.docs.map((d) => d.data() as Enrollment));
    } catch (err) {
      console.error('Error loading weight loss classes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingClass(null);
    const newId = 'CLASS_WL_' + Math.floor(100 + Math.random() * 900);
    const newCode = 'WL-K' + Math.floor(10 + Math.random() * 90);
    setFormData({
      class_id: newId,
      class_name: 'Lớp Giảm mỡ Khóa mới',
      class_type: 'weight_loss',
      course_id: courses[0]?.course_id || 'COURSE_WL_1',
      class_code: newCode,
      start_date: '2026-12-01',
      end_date: '2027-01-01',
      max_students: 50,
      institute_id: 'INST_02',
      manager_id: 'NV_ADMISSION_1',
      coach_id: 'HLV Nguyễn Thị Thảo',
      class_status: 'preparing'
    });
    setErrorMsg('');
    setSuccessMsg('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cl: ClassItem) => {
    setEditingClass(cl);
    setFormData(cl);
    setErrorMsg('');
    setSuccessMsg('');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!formData.class_name || !formData.class_code) {
      setErrorMsg('Vui lòng nhập Tên lớp và Mã hiển thị lớp!');
      return;
    }

    const maxStu = Number(formData.max_students) || 50;
    if (maxStu > 100) {
      setErrorMsg('Mỗi lớp học tuyệt đối không được vượt quá 100 học viên!');
      return;
    }

    const classObj: ClassItem = {
      class_id: formData.class_id || 'CLASS_WL_' + Date.now(),
      class_name: formData.class_name || '',
      class_type: 'weight_loss',
      course_id: formData.course_id || courses[0]?.course_id || 'COURSE_WL_1',
      class_code: formData.class_code || '',
      start_date: formData.start_date || '',
      end_date: formData.end_date || '',
      max_students: maxStu,
      institute_id: formData.institute_id || 'INST_02',
      manager_id: formData.manager_id || 'NV_ADMISSION_1',
      coach_id: formData.coach_id || 'HLV Chuyên trách',
      class_status: (formData.class_status as any) || 'active',
      created_at: editingClass ? editingClass.created_at : null
    };

    const res = await saveClassItem(classObj, 'admin_admission');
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

  const filteredClasses = classes.filter((cl) => {
    const matchSearch =
      cl.class_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cl.class_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cl.coach_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === 'all' || cl.class_status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-[#F3DDE4] shadow-xs">
        <div>
          <span className="inline-block px-3 py-1 bg-[#FCE7EF] text-[#E85D75] rounded-full text-xs font-bold mb-2">
            Phòng Health Coach & Đào tạo Giảm mỡ
          </span>
          <h2 className="text-2xl font-extrabold text-[#3A1F27]">Quản lý Lớp Giảm mỡ</h2>
          <p className="text-xs text-[#8A6670] font-medium">
            Quản lý danh sách lớp giảm mỡ, phân công Huấn luyện viên và kiểm soát sĩ số tối đa 100 học viên mỗi lớp.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 bg-[#E85D75] hover:bg-[#d44d64] text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-[#E85D75]/20 transition-all"
        >
          <Plus className="w-5 h-5" /> Thêm lớp giảm mỡ
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-2xl border border-[#F3DDE4] shadow-xs flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A6670]" />
          <input
            type="text"
            placeholder="Tìm theo tên lớp, mã hiển thị, huấn luyện viên..."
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
          <option value="all">Tất cả trạng thái lớp</option>
          <option value="preparing">Chuẩn bị</option>
          <option value="active">Đang hoạt động</option>
          <option value="completed">Hoàn thành</option>
          <option value="paused">Tạm dừng</option>
        </select>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center text-[#8A6670] font-medium">
            Đang tải dữ liệu lớp giảm mỡ từ Firebase...
          </div>
        ) : filteredClasses.length === 0 ? (
          <div className="col-span-full py-12 text-center text-[#8A6670] font-medium">
            Không tìm thấy lớp giảm mỡ nào.
          </div>
        ) : (
          filteredClasses.map((cl) => {
            // Count current students enrolled in this class
            const currentCount = enrollments.filter((en) => en.class_id === cl.class_id).length;
            const maxStu = cl.max_students || 50;
            const percentage = Math.round((currentCount / maxStu) * 100);
            const isFull = currentCount >= maxStu;
            const isNearFull = percentage >= 80 && !isFull;

            const courseObj = courses.find((co) => co.course_id === cl.course_id);

            return (
              <div
                key={cl.class_id}
                className="bg-white rounded-2xl border border-[#F3DDE4] p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#FCE7EF] rounded-bl-full opacity-40 pointer-events-none" />

                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-[#FCE7EF] text-[#E85D75]">
                      {cl.class_code}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase ${
                        cl.class_status === 'active'
                          ? 'bg-emerald-100 text-[#16A34A]'
                          : cl.class_status === 'preparing'
                          ? 'bg-amber-100 text-[#D97706]'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {cl.class_status === 'active' ? 'Đang hoạt động' : cl.class_status === 'preparing' ? 'Chuẩn bị' : cl.class_status}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-extrabold text-[#3A1F27]">{cl.class_name}</h3>
                    <p className="text-xs text-[#8A6670] font-semibold mt-0.5">
                      {courseObj ? courseObj.course_name : cl.course_id}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-[#F3DDE4] text-xs text-[#8A6670]">
                    <div className="flex items-center justify-between">
                      <span className="font-bold">Huấn luyện viên (HLV):</span>
                      <span className="font-extrabold text-[#3A1F27]">{cl.coach_id || 'Chưa phân công'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold">Thời gian:</span>
                      <span>{cl.start_date} → {cl.end_date}</span>
                    </div>
                  </div>

                  {/* Headcount meter */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#3A1F27] flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#E85D75]" /> Sĩ số học viên:
                      </span>
                      <span className="font-extrabold text-[#E85D75]">
                        {currentCount} / {maxStu} (Tối đa 100)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-[#FFF7F8] rounded-full overflow-hidden border border-[#F3DDE4]">
                      <div
                        className={`h-full transition-all ${
                          isFull ? 'bg-red-500' : isNearFull ? 'bg-amber-500' : 'bg-[#E85D75]'
                        }`}
                        style={{ width: `${Math.min(100, (currentCount / maxStu) * 100)}%` }}
                      />
                    </div>

                    {isFull && (
                      <p className="text-[11px] text-red-600 font-extrabold flex items-center gap-1 mt-1">
                        <AlertTriangle className="w-3.5 h-3.5" /> Lớp đã đầy sĩ số tối đa!
                      </p>
                    )}
                    {isNearFull && !isFull && (
                      <p className="text-[11px] text-[#D97706] font-extrabold flex items-center gap-1 mt-1">
                        <AlertTriangle className="w-3.5 h-3.5" /> Lớp sắp đạt giới hạn sĩ số!
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F3DDE4] flex items-center justify-between relative z-10">
                  <span className="text-[11px] text-[#8A6670] font-semibold">Viện: {cl.institute_id}</span>
                  <button
                    onClick={() => handleOpenEdit(cl)}
                    className="px-3 py-1.5 bg-[#FFF7F8] hover:bg-[#FCE7EF] text-[#E85D75] border border-[#F3DDE4] rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                  >
                    <Edit3 className="w-3.5 h-3.5" /> Chỉnh sửa
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal Add / Edit Class */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-[#F3DDE4] space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#F3DDE4] pb-3">
              <h3 className="font-extrabold text-lg text-[#3A1F27]">
                {editingClass ? 'Chỉnh sửa thông tin lớp Giảm mỡ' : 'Thêm lớp Giảm mỡ mới'}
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
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Mã lớp (ID)</label>
                  <input
                    type="text"
                    disabled
                    value={formData.class_id}
                    className="w-full text-xs bg-gray-100 border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3A1F27]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Mã hiển thị lớp (*)</label>
                  <input
                    type="text"
                    required
                    value={formData.class_code}
                    onChange={(e) => setFormData({ ...formData, class_code: e.target.value })}
                    placeholder="WL-K12"
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3A1F27]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#8A6670] mb-1">Tên lớp học (*)</label>
                <input
                  type="text"
                  required
                  value={formData.class_name}
                  onChange={(e) => setFormData({ ...formData, class_name: e.target.value })}
                  placeholder="Lớp Giảm mỡ Tháng 12"
                  className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3A1F27]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Khóa học giảm mỡ</label>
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
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Sĩ số tối đa (&lt;= 100)</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={formData.max_students}
                    onChange={(e) => setFormData({ ...formData, max_students: Number(e.target.value) })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3A1F27]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Ngày bắt đầu</label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Ngày kết thúc</label>
                  <input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Huấn luyện viên phụ trách</label>
                  <input
                    type="text"
                    value={formData.coach_id}
                    onChange={(e) => setFormData({ ...formData, coach_id: e.target.value })}
                    placeholder="HLV Trần Văn Nam"
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Trạng thái lớp</label>
                  <select
                    value={formData.class_status}
                    onChange={(e) => setFormData({ ...formData, class_status: e.target.value as any })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  >
                    <option value="preparing">Chuẩn bị</option>
                    <option value="active">Đang hoạt động</option>
                    <option value="completed">Hoàn thành</option>
                    <option value="paused">Tạm dừng</option>
                  </select>
                </div>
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
                  Lưu thông tin lớp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
