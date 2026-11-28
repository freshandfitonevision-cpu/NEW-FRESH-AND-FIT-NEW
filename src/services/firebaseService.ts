import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  addDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { db } from '../firebase/config';
import {
  Department,
  Course,
  Institute,
  Doctor,
  Employee,
  Customer,
  ClassItem,
  Enrollment,
  PaymentTransaction,
  AuditLog
} from '../types';
import { DEPARTMENTS_LIST } from '../constants/theme';

// Seed initial data if collections are empty
export async function seedInitialDataIfNeeded() {
  try {
    // Check departments
    const deptSnap = await getDocs(collection(db, 'departments'));
    if (deptSnap.empty) {
      for (const d of DEPARTMENTS_LIST) {
        await setDoc(doc(db, 'departments', d.id), {
          department_id: d.id,
          department_name: d.name,
          description: d.desc,
          manager_id: 'NV001',
          status: 'active'
        });
      }
    }

    // Check courses
    const courseSnap = await getDocs(collection(db, 'courses'));
    if (courseSnap.empty) {
      const defaultCourses: Course[] = [
        {
          course_id: 'COURSE_WL_1',
          course_name: 'Liệu trình Giảm mỡ chuẩn y khoa 30 ngày',
          category: 'weight_loss',
          tuition_fee: 3500000,
          duration: '30 ngày',
          description: 'Chăm sóc toàn diện, hướng dẫn dinh dưỡng & vận động cá nhân hóa',
          status: 'active'
        },
        {
          course_id: 'COURSE_WL_2',
          course_name: 'Liệu trình Giảm mỡ nâng cao 60 ngày',
          category: 'weight_loss',
          tuition_fee: 6200000,
          duration: '60 ngày',
          description: 'Đồng hành cùng bác sĩ và HLV chuyên sâu',
          status: 'active'
        },
        {
          course_id: 'COURSE_NUT_1',
          course_name: 'Đào tạo Dinh dưỡng Gia đình Chuẩn Y Khoa',
          category: 'nutrition',
          tuition_fee: 2800000,
          duration: '8 buổi',
          description: 'Kiến thức dinh dưỡng nền tảng cho sức khỏe gia đình',
          status: 'active'
        },
        {
          course_id: 'COURSE_NUT_2',
          course_name: 'Chứng chỉ Chuyên viên Tư vấn Dinh dưỡng Sức khỏe',
          category: 'nutrition',
          tuition_fee: 5500000,
          duration: '16 buổi',
          description: 'Đào tạo chuyên sâu cấp chứng chỉ hành nghề tư vấn dinh dưỡng',
          status: 'active'
        }
      ];
      for (const c of defaultCourses) {
        await setDoc(doc(db, 'courses', c.course_id), c);
      }
    }

    // Check institutes
    const instSnap = await getDocs(collection(db, 'institutes'));
    if (instSnap.empty) {
      const defaultInstitutes: Institute[] = [
        {
          institute_id: 'INST_01',
          institute_name: 'Viện Nghiên cứu Dinh dưỡng & Sức khỏe Quốc Gia',
          address: '123 Nguyễn Huệ, Quận 1, TP.HCM',
          phone: '02838221122',
          contact_person: 'PGS.TS Trần Văn Minh',
          status: 'active'
        },
        {
          institute_id: 'INST_02',
          institute_name: 'Trung tâm Y học Thể thao & Giảm mỡ An Toàn',
          address: '456 Lê Duẩn, Quận Hai Bà Trưng, Hà Nội',
          phone: '02439334455',
          contact_person: 'BS.CKI Nguyễn Thị Hoa',
          status: 'active'
        }
      ];
      for (const i of defaultInstitutes) {
        await setDoc(doc(db, 'institutes', i.institute_id), i);
      }
    }

    // Check doctors
    const docSnap = await getDocs(collection(db, 'doctors'));
    if (docSnap.empty) {
      const defaultDoctors: Doctor[] = [
        {
          doctor_id: 'DOC_01',
          full_name: 'PGS.TS Trần Văn Minh',
          institute_id: 'INST_01',
          specialty: 'Chuyên gia Dinh dưỡng lâm sàng',
          phone: '0903111222',
          email: 'minh.tv@freshfit.vn',
          status: 'active'
        },
        {
          doctor_id: 'DOC_02',
          full_name: 'BS.CKI Nguyễn Thị Hoa',
          institute_id: 'INST_02',
          specialty: 'Chuyên gia Giảm cân & Chuyển hóa',
          phone: '0918333444',
          email: 'hoa.nt@freshfit.vn',
          status: 'active'
        }
      ];
      for (const d of defaultDoctors) {
        await setDoc(doc(db, 'doctors', d.doctor_id), d);
      }
    }

    // Check classes
    const classSnap = await getDocs(collection(db, 'classes'));
    if (classSnap.empty) {
      const defaultClasses: ClassItem[] = [
        {
          class_id: 'CLASS_WL_01',
          class_name: 'Lớp Giảm mỡ Tháng 11/2026 - K12',
          class_type: 'weight_loss',
          course_id: 'COURSE_WL_1',
          class_code: 'WL-K12',
          start_date: '2026-11-01',
          end_date: '2026-12-01',
          max_students: 50,
          institute_id: 'INST_02',
          manager_id: 'NV_ADMISSION_1',
          coach_id: 'HLV Trần Văn Nam',
          class_status: 'active',
          created_at: Timestamp.now()
        },
        {
          class_id: 'CLASS_NUT_01',
          class_name: 'Lớp Dinh dưỡng Y khoa K21',
          class_type: 'nutrition',
          course_id: 'COURSE_NUT_1',
          class_code: 'NUT-K21',
          start_date: '2026-11-10',
          end_date: '2026-12-10',
          max_students: 80,
          institute_id: 'INST_01',
          manager_id: 'NV_ADMISSION_2',
          coach_id: '',
          class_status: 'active',
          created_at: Timestamp.now()
        }
      ];
      for (const cl of defaultClasses) {
        await setDoc(doc(db, 'classes', cl.class_id), cl);
      }
    }

    // Check customers
    const custSnap = await getDocs(collection(db, 'customers'));
    if (custSnap.empty) {
      const defaultCustomers: Customer[] = [
        {
          customer_id: 'KH0001',
          full_name: 'Nguyễn Thị Mai',
          phone: '0909123456',
          email: 'mai.nguyen@gmail.com',
          gender: 'female',
          date_of_birth: '1992-05-14',
          address: 'Quận 3, TP.HCM',
          service_type: 'weight_loss',
          course_id: 'COURSE_WL_1',
          customer_status: 'enrolled',
          sales_employee_id: 'NV_SALES_1',
          note: 'Mong muốn giảm 6kg mỡ vòng bụng',
          created_at: Timestamp.now(),
          updated_at: Timestamp.now()
        },
        {
          customer_id: 'KH0002',
          full_name: 'Lê Hoàng Long',
          phone: '0912345678',
          email: 'long.le@gmail.com',
          gender: 'male',
          date_of_birth: '1988-10-22',
          address: 'Cầu Giấy, Hà Nội',
          service_type: 'nutrition',
          course_id: 'COURSE_NUT_1',
          customer_status: 'enrolled',
          sales_employee_id: 'NV_SALES_1',
          note: 'Học để tự chăm sóc dinh dưỡng gia đình',
          created_at: Timestamp.now(),
          updated_at: Timestamp.now()
        }
      ];
      for (const cu of defaultCustomers) {
        await setDoc(doc(db, 'customers', cu.customer_id), cu);
      }
    }

    // Check enrollments
    const enrSnap = await getDocs(collection(db, 'enrollments'));
    if (enrSnap.empty) {
      const defaultEnrollments: Enrollment[] = [
        {
          enrollment_id: 'ENR001',
          student_id: 'HV001',
          customer_id: 'KH0001',
          class_id: 'CLASS_WL_01',
          course_id: 'COURSE_WL_1',
          student_code: '001',
          tuition_fee: 3500000,
          paid_amount: 3500000,
          remaining_amount: 0,
          payment_status: 'paid',
          learning_status: 'studying',
          enrolled_at: Timestamp.now(),
          note: 'Đã hoàn tất học phí đầy đủ'
        },
        {
          enrollment_id: 'ENR002',
          student_id: 'HV002',
          customer_id: 'KH0002',
          class_id: 'CLASS_NUT_01',
          course_id: 'COURSE_NUT_1',
          student_code: '001',
          tuition_fee: 2800000,
          paid_amount: 1400000,
          remaining_amount: 1400000,
          payment_status: 'partial',
          learning_status: 'studying',
          enrolled_at: Timestamp.now(),
          note: 'Đóng 50% công nợ, hẹn ngày 15 thanh toán nốt'
        }
      ];
      for (const en of defaultEnrollments) {
        await setDoc(doc(db, 'enrollments', en.enrollment_id), en);
      }
    }

    console.log('Firebase initial seed completed successfully.');
  } catch (error) {
    console.error('Error seeding initial data:', error);
  }
}

// Audit logger
export async function logAudit(
  userId: string,
  action: string,
  collectionName: string,
  recordId: string,
  oldData: any,
  newData: any
) {
  try {
    const logId = 'LOG_' + Date.now() + Math.random().toString(36).substring(2, 6);
    await setDoc(doc(db, 'audit_logs', logId), {
      log_id: logId,
      user_id: userId || 'admin_user',
      action,
      collection_name: collectionName,
      record_id: recordId,
      old_data: oldData || null,
      new_data: newData || null,
      created_at: Timestamp.now()
    });
  } catch (err) {
    console.error('Error logging audit:', err);
  }
}

// Save customer with duplicate phone check
export async function saveCustomer(customer: Customer, userId: string): Promise<{ success: boolean; message: string }> {
  try {
    const custRef = collection(db, 'customers');
    const q = query(custRef, where('phone', '==', customer.phone));
    const snap = await getDocs(q);

    let isExisting = false;
    snap.forEach((d) => {
      if (d.id !== customer.customer_id) {
        isExisting = true;
      }
    });

    if (isExisting) {
      return { success: false, message: 'Số điện thoại này đã tồn tại trong hệ thống khách hàng!' };
    }

    const docRef = doc(db, 'customers', customer.customer_id);
    const existingDoc = await getDoc(docRef);
    const oldData = existingDoc.exists() ? existingDoc.data() : null;

    customer.updated_at = Timestamp.now();
    if (!oldData) {
      customer.created_at = Timestamp.now();
    }

    await setDoc(docRef, customer, { merge: true });
    await logAudit(userId, oldData ? 'UPDATE_CUSTOMER' : 'CREATE_CUSTOMER', 'customers', customer.customer_id, oldData, customer);
    return { success: true, message: 'Lưu thông tin khách hàng thành công!' };
  } catch (err: any) {
    console.error('Error saving customer:', err);
    return { success: false, message: err.message || 'Lỗi lưu khách hàng' };
  }
}

// Record payment transaction
export async function recordPaymentTransaction(
  transaction: PaymentTransaction,
  userId: string
): Promise<{ success: boolean; message: string }> {
  try {
    const txRef = doc(db, 'payment_transactions', transaction.transaction_id);
    await setDoc(txRef, transaction);

    const enrRef = doc(db, 'enrollments', transaction.enrollment_id);
    const enrSnap = await getDoc(enrRef);
    if (enrSnap.exists()) {
      const enrData = enrSnap.data() as Enrollment;
      const newPaid = (enrData.paid_amount || 0) + transaction.amount;
      const newRemaining = Math.max(0, enrData.tuition_fee - newPaid);
      let payStatus: 'paid' | 'partial' | 'unpaid' = 'partial';
      if (newRemaining === 0) payStatus = 'paid';
      else if (newPaid === 0) payStatus = 'unpaid';

      await updateDoc(enrRef, {
        paid_amount: newPaid,
        remaining_amount: newRemaining,
        payment_status: payStatus
      });

      await logAudit(userId, 'RECORD_PAYMENT', 'payment_transactions', transaction.transaction_id, enrData, {
        new_paid: newPaid,
        transaction_amount: transaction.amount
      });
    }

    return { success: true, message: 'Ghi nhận thanh toán thành công!' };
  } catch (err: any) {
    console.error('Error recording payment:', err);
    return { success: false, message: err.message || 'Lỗi ghi nhận thanh toán' };
  }
}

// Save Class with duplicate class code check & max 100 students validation
export async function saveClassItem(
  classItem: ClassItem,
  userId: string
): Promise<{ success: boolean; message: string }> {
  try {
    if (classItem.max_students > 100) {
      return { success: false, message: 'Mỗi lớp tối đa không quá 100 học viên theo quy định công ty!' };
    }

    // Check duplicate class code
    const classRef = collection(db, 'classes');
    const q = query(classRef, where('class_code', '==', classItem.class_code));
    const snap = await getDocs(q);

    let isExisting = false;
    snap.forEach((d) => {
      if (d.id !== classItem.class_id) {
        isExisting = true;
      }
    });

    if (isExisting) {
      return { success: false, message: 'Mã lớp / Mã hiển thị này đã tồn tại trong hệ thống!' };
    }

    const docRef = doc(db, 'classes', classItem.class_id);
    const existingDoc = await getDoc(docRef);
    const oldData = existingDoc.exists() ? existingDoc.data() : null;

    if (!oldData) {
      classItem.created_at = Timestamp.now();
    }

    await setDoc(docRef, classItem, { merge: true });
    await logAudit(userId, oldData ? 'UPDATE_CLASS' : 'CREATE_CLASS', 'classes', classItem.class_id, oldData, classItem);
    return { success: true, message: 'Lưu thông tin lớp học thành công!' };
  } catch (err: any) {
    console.error('Error saving class:', err);
    return { success: false, message: err.message || 'Lỗi lưu lớp học' };
  }
}
