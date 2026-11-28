/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  Edit3,
  Users,
  Building2,
  Calendar,
  CheckCircle2,
  AlertCircle,
  X
} from 'lucide-react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';
import { ClassItem, Course, Institute, Enrollment } from '../types';
import { saveClassItem } from '../services/firebaseService';

export const NutritionClassesPage: React.FC = () => {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [institutes, setInstitutes] = useState<Institute[]>([]);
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
    class_type: 'nutrition',
    course_id: '',
    class_code: '',
    start_date: '2026-11-10',
    end_date: '2026-12-10',
    max_students: 80,
    institute_id: 'INST_01',
    manager_id: 'NV_ADMISSION_2',
    coach_id: 'PGS.TS Trần Văn Minh',
    class_status: 'active'
  });

  const loadData = async () => {
    setLoading(true);
    try {
      const classSnap = await getDocs(collection(db, 'classes'));
      const allClasses = classSnap.docs.map((d) => d.data() as ClassItem);
      setClasses(allClasses.filter((c) => c.class_type === 'nutrition'));

      const courseSnap = await getDocs(collection(db, 'courses'));
      setCourses(courseSnap.docs.map((d) => d.data() as Course).filter((co) => co.category === 'nutrition'));

      const instSnap = await getDocs(collection(db, 'institutes'));
      setInstitutes(instSnap.docs.map((d) => d.data() as Institute));

      const enrSnap = await getDocs(collection(db, 'enrollments'));
      setEnrollments(enrSnap.docs.map((d) => d.data() as Enrollment));
    } catch (err) {
      console.error('Error loading nutrition classes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingClass(null);
    const newId = 'CLASS_NUT_' + Math.floor(100 + Math.random() * 900);
    const newCode = 'NUT-K' + Math.floor(20 + Math.random() * 80);
    setFormData({
      class_id: newId,
      class_name: 'Lớp Dinh dưỡng Y khoa Khóa mới',
      class_type: 'nutrition',
      course_id: courses[0]?.course_id || 'COURSE_NUT_1',
      class_code: newCode,
      start_date: '2026-12-01',
      end_date: '2027-01-01',
      max_students: 80,
      institute_id: institutes[0]?.institute_id || 'INST_01',
      manager_id: 'NV_ADMISSION_2',
      coach_id: 'PGS.TS Trần Văn Minh',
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

    const maxStu = Number(formData.max_students) || 80;
    if (maxStu > 100) {
      setErrorMsg('Mỗi lớp đào tạo tối đa không quá 100 học viên!');
      return;
    }

    const classObj: ClassItem = {
      class_id: formData.class_id || 'CLASS_NUT_' + Date.now(),
      class_name: formData.class_name || '',
      class_type: 'nutrition',
      course_id: formData.course_id || courses[0]?.course_id || 'COURSE_NUT_1',
      class_code: formData.class_code || '',
      start_date: formData.start_date || '',
      end_date: formData.end_date || '',
      max_students: maxStu,
      institute_id: formData.institute_id || 'INST_01',
      manager_id: formData.manager_id || 'NV_ADMISSION_2',
      coach_id: formData.coach_id || 'Giảng viên chuyên môn',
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
          <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold mb-2">
            Phòng Tuyển Sinh & Đào tạo Dinh dưỡng
          </span>
          <h2 className="text-2xl font-extrabold text-[#3A1F27]">Lớp Đào tạo Dinh dưỡng</h2>
          <p className="text-xs text-[#8A6670] font-medium">
            Quản lý các khóa học dinh dưỡng, lớp học, phân công Viện, Bác sĩ/Giảng viên phụ trách và quản lý tuyển sinh.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="flex items-center justify-center gap-2 bg-[#E85D75] hover:bg-[#d44d64] text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-[#E85D75]/20 transition-all"
        >
          <Plus className="w-5 h-5" /> Thêm lớp dinh dưỡng
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-white p-4 rounded-2xl border border-[#F3DDE4] shadow-xs flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8A6670]" />
          <input
            type="text"
            placeholder="Tìm theo tên lớp, mã hiển thị, giảng viên..."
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
            Đang tải dữ liệu lớp dinh dưỡng từ Firebase...
          </div>
        ) : filteredClasses.length === 0 ? (
          <div className="col-span-full py-12 text-center text-[#8A6670] font-medium">
            Không tìm thấy lớp đào tạo dinh dưỡng nào.
          </div>
        ) : (
          filteredClasses.map((cl) => {
            const currentCount = enrollments.filter((en) => en.class_id === cl.class_id).length;
            const courseObj = courses.find((co) => co.course_id === cl.course_id);
            const instObj = institutes.find((i) => i.institute_id === cl.institute_id);

            return (
              <div
                key={cl.class_id}
                className="bg-white rounded-2xl border border-[#F3DDE4] p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full opacity-60 pointer-events-none" />

                <div className="space-y-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-800">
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
                      <span className="font-bold">Viện phụ trách:</span>
                      <span className="font-extrabold text-[#3A1F27] truncate max-w-[180px]">{instObj ? instObj.institute_name : cl.institute_id}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold">Giảng viên / Bác sĩ:</span>
                      <span className="font-extrabold text-[#E85D75]">{cl.coach_id || 'Chưa phân công'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold">Khai giảng:</span>
                      <span>{cl.start_date}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#3A1F27] flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#E85D75]" /> Sĩ số học viên:
                      </span>
                      <span className="font-extrabold text-[#E85D75]">
                        {currentCount} / {cl.max_students || 80}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F3DDE4] flex items-center justify-between relative z-10">
                  <span className="text-[11px] text-[#8A6670] font-semibold">Quản lý TS: {cl.manager_id}</span>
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

      {/* Modal Add / Edit Nutrition Class */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-[#F3DDE4] space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#F3DDE4] pb-3">
              <h3 className="font-extrabold text-lg text-[#3A1F27]">
                {editingClass ? 'Chỉnh sửa thông tin lớp Dinh dưỡng' : 'Thêm lớp Dinh dưỡng mới'}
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
                    placeholder="NUT-K21"
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3A1F27]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#8A6670] mb-1">Tên lớp đào tạo (*)</label>
                <input
                  type="text"
                  required
                  value={formData.class_name}
                  onChange={(e) => setFormData({ ...formData, class_name: e.target.value })}
                  placeholder="Lớp Dinh dưỡng Y khoa K21"
                  className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 font-bold text-[#3A1F27]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Khóa học dinh dưỡng</label>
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
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Viện phụ trách</label>
                  <select
                    value={formData.institute_id}
                    onChange={(e) => setFormData({ ...formData, institute_id: e.target.value })}
                    className="w-full text-xs bg-[#FFF7F8] border border-[#F3DDE4] rounded-xl px-3 py-2 text-[#3A1F27]"
                  >
                    {institutes.map((inst) => (
                      <option key={inst.institute_id} value={inst.institute_id}>
                        {inst.institute_name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Ngày khai giảng</label>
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
                  <label className="block text-xs font-bold text-[#8A6670] mb-1">Giảng viên / Bác sĩ dự kiến</label>
                  <input
                    type="text"
                    value={formData.coach_id}
                    onChange={(e) => setFormData({ ...formData, coach_id: e.target.value })}
                    placeholder="PGS.TS Trần Văn Minh"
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
