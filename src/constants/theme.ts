/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const THEME = {
  colors: {
    bgMain: '#FFF7F8',
    bgSecondary: '#FCE7EF',
    card: '#FFFFFF',
    textPrimary: '#3A1F27',
    textSecondary: '#8A6670',
    primary: '#E85D75',
    accent: '#F4A261',
    success: '#16A34A',
    warning: '#D97706',
    error: '#DC2626',
    border: '#F3DDE4',
    hover: '#FAD2DD',
  },
  font: 'Nunito, sans-serif',
};

export const DEPARTMENTS_LIST = [
  { id: 'dir', name: 'Phòng Giám Đốc', role: 'director', desc: 'Quản lý toàn hệ thống và báo cáo chiến lược' },
  { id: 'sales', name: 'Phòng Bán Hàng', role: 'sales', desc: 'Quản lý khách hàng, tư vấn và đăng ký khóa học' },
  { id: 'admission', name: 'Phòng Tuyển Sinh', role: 'admission', desc: 'Phân lớp, cấp mã học viên và điều phối lịch' },
  { id: 'accounting', name: 'Phòng Kế Toán', role: 'accounting', desc: 'Quản lý học phí, giao dịch, công nợ và doanh thu' },
  { id: 'hr', name: 'Phòng Hành Chính Nhân Sự', role: 'hr', desc: 'Quản lý nhân sự, chấm công và phân quyền' },
  { id: 'marketing', name: 'Phòng Marketing', role: 'marketing', desc: 'Theo dõi chiến dịch và dữ liệu khách hàng tiềm năng' },
  { id: 'health_coach', name: 'Phòng Health Coach', role: 'health_coach', desc: 'Quản lý học viên giảm mỡ và huấn luyện viên' },
  { id: 'milk_boosting', name: 'Phòng Kích Sữa', role: 'milk_boosting', desc: 'Chăm sóc và quản lý dịch vụ kích sữa' },
];

export const NAVIGATION_MODULES = [
  { id: 'dashboard', name: 'Tổng quan', icon: 'LayoutDashboard', group: 'Chính' },
  { id: 'customers', name: 'Khách hàng', icon: 'Users', group: 'Kinh doanh' },
  { id: 'class_categories', name: 'Danh mục lớp học', icon: 'FolderTree', group: 'Đào tạo' },
  { id: 'weight_loss_classes', name: 'Lớp Giảm mỡ', icon: 'HeartPulse', group: 'Đào tạo' },
  { id: 'weight_loss_students', name: 'Học viên giảm mỡ', icon: 'UserCheck', group: 'Đào tạo' },
  { id: 'nutrition_classes', name: 'Lớp đào tạo dinh dưỡng', icon: 'BookOpen', group: 'Đào tạo' },
  { id: 'nutrition_students', name: 'Học viên đào tạo', icon: 'GraduationCap', group: 'Đào tạo' },
  { id: 'schedules', name: 'Lịch học', icon: 'Calendar', group: 'Vận hành' },
  { id: 'attendance', name: 'Điểm danh', icon: 'CheckSquare', group: 'Vận hành' },
  { id: 'assessments', name: 'Kiểm tra và thi', icon: 'FileText', group: 'Vận hành' },
  { id: 'credentials', name: 'Chứng chỉ/Chứng nhận', icon: 'Award', group: 'Vận hành' },
  { id: 'shipments', name: 'Giao nhận', icon: 'Truck', group: 'Vận hành' },
  { id: 'institutes_doctors', name: 'Viện và Bác sĩ', icon: 'Building2', group: 'Y tế & Đối tác' },
  { id: 'finance', name: 'Tài chính & Công nợ', icon: 'Wallet', group: 'Tài chính' },
  { id: 'employees', name: 'Nhân sự', icon: 'UserCog', group: 'Quản trị' },
  { id: 'departments', name: 'Phòng ban', icon: 'Building', group: 'Quản trị' },
  { id: 'reports', name: 'Báo cáo', icon: 'BarChart3', group: 'Quản trị' },
  { id: 'export_sync', name: 'Xuất dữ liệu & Sync', icon: 'Database', group: 'Hệ thống' },
  { id: 'audit_logs', name: 'Nhật ký hoạt động', icon: 'History', group: 'Hệ thống' },
  { id: 'settings', name: 'Cài đặt hệ thống', icon: 'Settings', group: 'Hệ thống' },
];
