/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  user_id: string;
  full_name: string;
  email: string;
  phone: string;
  role: string;
  department_id: string;
  status: 'active' | 'inactive';
  created_at: any;
  updated_at: any;
}

export interface Department {
  department_id: string;
  department_name: string;
  description: string;
  manager_id: string;
  status: 'active' | 'inactive';
}

export interface Employee {
  employee_id: string;
  full_name: string;
  phone: string;
  email: string;
  department_id: string;
  position: string;
  manager_id: string;
  start_date: string;
  status: 'active' | 'inactive';
}

export interface Customer {
  customer_id: string;
  full_name: string;
  phone: string;
  email: string;
  gender: 'female' | 'male' | 'other';
  date_of_birth: string;
  address: string;
  service_type: 'weight_loss' | 'nutrition';
  course_id: string;
  customer_status: 'new' | 'consulted' | 'enrolled' | 'studying' | 'completed';
  sales_employee_id: string;
  note: string;
  created_at: any;
  updated_at: any;
}

export interface Course {
  course_id: string;
  course_name: string;
  category: 'nutrition' | 'weight_loss';
  tuition_fee: number;
  duration: string;
  description: string;
  status: 'active' | 'inactive';
}

export interface ClassItem {
  class_id: string;
  class_name: string;
  class_type: 'weight_loss' | 'nutrition';
  course_id: string;
  class_code: string;
  start_date: string;
  end_date: string;
  max_students: number;
  institute_id: string;
  manager_id: string;
  coach_id: string;
  class_status: 'preparing' | 'active' | 'completed' | 'paused';
  created_at: any;
}

export interface Enrollment {
  enrollment_id: string;
  student_id: string;
  customer_id: string;
  class_id: string;
  course_id: string;
  student_code: string; // '001' to '100'
  tuition_fee: number;
  paid_amount: number;
  remaining_amount: number;
  payment_status: 'paid' | 'partial' | 'unpaid';
  learning_status: 'studying' | 'completed' | 'suspended';
  enrolled_at: any;
  note: string;
}

export interface Institute {
  institute_id: string;
  institute_name: string;
  address: string;
  phone: string;
  contact_person: string;
  status: 'active' | 'inactive';
}

export interface Doctor {
  doctor_id: string;
  full_name: string;
  institute_id: string;
  specialty: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive';
}

export interface Schedule {
  schedule_id: string;
  class_id: string;
  institute_id: string;
  doctor_id: string;
  instructor_id: string;
  session_name: string;
  study_date: string;
  start_time: string;
  end_time: string;
  study_location: string;
  schedule_status: 'scheduled' | 'completed' | 'cancelled';
}

export interface AttendanceItem {
  attendance_id: string;
  schedule_id: string;
  class_id: string;
  enrollment_id: string;
  student_code: string;
  attendance_status: 'present' | 'absent' | 'late' | 'excused';
  note: string;
  marked_by: string;
  marked_at: any;
}

export interface Assessment {
  assessment_id: string;
  class_id: string;
  assessment_name: string;
  assessment_type: 'quiz' | 'exam' | 'certificate_test';
  passing_score: number;
  max_score: number;
  certificate_type: 'certificate' | 'diploma' | 'both';
  exam_date: string;
  status: 'active' | 'closed';
}

export interface AssessmentResult {
  result_id: string;
  assessment_id: string;
  enrollment_id: string;
  student_code: string;
  score: number;
  result_status: 'passed' | 'failed';
  entered_by: string;
  entered_at: any;
  note: string;
}

export interface Credential {
  credential_id: string;
  enrollment_id: string;
  student_id: string;
  credential_type: 'certificate' | 'diploma' | 'both';
  credential_number: string;
  issue_date: string;
  issue_status: 'pending' | 'issued' | 'delivered';
  file_reference: string;
  created_by: string;
}

export interface Shipment {
  shipment_id: string;
  credential_id: string;
  student_id: string;
  recipient_name: string;
  recipient_phone: string;
  delivery_address: string;
  shipping_provider: string;
  tracking_number: string;
  shipping_status: 'preparing' | 'sent' | 'delivering' | 'delivered' | 'failed';
  sent_at: string;
  delivered_at: string;
  delivery_note: string;
}

export interface PaymentTransaction {
  transaction_id: string;
  enrollment_id: string;
  student_id: string;
  class_id: string;
  amount: number;
  payment_method: 'cash' | 'bank_transfer' | 'card' | 'momo';
  payment_date: string;
  reference_code: string;
  payment_status: 'pending' | 'confirmed' | 'cancelled';
  created_by: string;
  confirmed_by: string;
  note: string;
}

export interface PaymentReminder {
  reminder_id: string;
  enrollment_id: string;
  remaining_amount: number;
  due_date: string;
  reminder_status: 'pending' | 'sent' | 'resolved';
  last_reminder_at: any;
}

export interface AuditLog {
  log_id: string;
  user_id: string;
  action: string;
  collection_name: string;
  record_id: string;
  old_data: any;
  new_data: any;
  created_at: any;
}

export interface SystemSetting {
  setting_id: string;
  setting_name: string;
  setting_value: any;
  description: string;
  updated_by: string;
  updated_at: any;
}
