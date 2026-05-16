import 'dotenv/config';
import { sql } from 'drizzle-orm';
import { db } from '../src/lib/db';
import * as schema from '../src/lib/db/schemas';

// Import data from seed_tables
import { academicYearData } from '../seed_tables/academicYear';
import { oLSubjectData } from '../seed_tables/oLSubject';
import { teacherData } from '../seed_tables/teacher';
import { hallOfFameData } from '../seed_tables/hallOfFame';
import { instituteData } from '../seed_tables/institute';
import { testimonialData } from '../seed_tables/testimonial';
import { modernFeatureData } from '../seed_tables/modernFeature';
import { courseData } from '../seed_tables/course';
import { studentData } from '../seed_tables/student';
import { landingPageContentData } from '../seed_tables/landingPageContent';
import { classTypeData } from '../seed_tables/classType';
import { timetableData } from '../seed_tables/timetable';
import { topicData } from '../seed_tables/topic';
import { resourceData } from '../seed_tables/resource';
import { freeResourceData } from '../seed_tables/freeResource';
import { studentClassTypeData } from '../seed_tables/studentClassType';
import { oTPData } from '../seed_tables/oTP';
import { notificationData } from '../seed_tables/notification';
import { indexData } from '../seed_tables/index';
import { examData } from '../seed_tables/exam';
import { marksData } from '../seed_tables/marks';

async function seed() {
  console.log('🌱 Starting seeding...');

  try {
    // Truncate all tables to avoid duplicate key errors
    console.log('Truncating tables...');
    await db.execute(sql`TRUNCATE TABLE 
      "marks", "exams", "student_index", "notifications", "otps", 
      "student_class_types", "free_resources", "resources", "topics", 
      "timetables", "class_types", "landing_page_content", "students", 
      "courses", "modern_features", "testimonials", "institutes", 
      "hall_of_fame", "teachers", "ol_subjects", "academic_years" 
      RESTART IDENTITY CASCADE`);

    // 1. AcademicYear
    if (academicYearData.length > 0) {
      console.log('Seeding AcademicYears...');
      await db.insert(schema.academicYearsTable).values(academicYearData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 2. OLSubject
    if (oLSubjectData.length > 0) {
      console.log('Seeding OLSubjects...');
      await db.insert(schema.olSubjectsTable).values(oLSubjectData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 3. Teacher
    if (teacherData.length > 0) {
      console.log('Seeding Teachers...');
      await db.insert(schema.teachersTable).values(teacherData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 4. HallOfFame
    if (hallOfFameData.length > 0) {
      console.log('Seeding HallOfFame...');
      await db.insert(schema.hallOfFameTable).values(hallOfFameData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 5. Institute
    if (instituteData.length > 0) {
      console.log('Seeding Institutes...');
      await db.insert(schema.institutesTable).values(instituteData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 6. Testimonial
    if (testimonialData.length > 0) {
      console.log('Seeding Testimonials...');
      await db.insert(schema.testimonialsTable).values(testimonialData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 7. ModernFeature
    if (modernFeatureData.length > 0) {
      console.log('Seeding ModernFeatures...');
      await db.insert(schema.modernFeaturesTable).values(modernFeatureData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 8. Course
    if (courseData.length > 0) {
      console.log('Seeding Courses...');
      await db.insert(schema.coursesTable).values(courseData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 9. Student
    if (studentData.length > 0) {
      console.log('Seeding Students...');
      await db.insert(schema.studentsTable).values(studentData.map((d: any) => ({
        ...d,
        dateOfBirth: new Date(d.dateOfBirth),
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 10. LandingPageContent
    if (landingPageContentData.length > 0) {
      console.log('Seeding LandingPageContent...');
      await db.insert(schema.landingPageContentTable).values(landingPageContentData.map((d: any) => ({
        ...d,
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 11. ClassType
    if (classTypeData.length > 0) {
      console.log('Seeding ClassTypes...');
      await db.insert(schema.classTypesTable).values(classTypeData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 12. Timetable
    if (timetableData.length > 0) {
      console.log('Seeding Timetables...');
      await db.insert(schema.timetablesTable).values(timetableData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 13. Topic
    if (topicData.length > 0) {
      console.log('Seeding Topics...');
      await db.insert(schema.topicsTable).values(topicData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 14. Resource
    if (resourceData.length > 0) {
      console.log('Seeding Resources...');
      await db.insert(schema.resourcesTable).values(resourceData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 15. FreeResource
    if (freeResourceData.length > 0) {
      console.log('Seeding FreeResources...');
      await db.insert(schema.freeResourcesTable).values(freeResourceData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 16. StudentClassType
    if (studentClassTypeData.length > 0) {
      console.log('Seeding StudentClassTypes...');
      await db.insert(schema.studentClassTypesTable).values(studentClassTypeData.map((d: any) => ({
        ...d,
        assignedAt: new Date(d.assignedAt),
      })));
    }

    // 17. OTP
    if (oTPData.length > 0) {
      console.log('Seeding OTPs...');
      await db.insert(schema.otpsTable).values(oTPData.map((d: any) => ({
        ...d,
        expiresAt: new Date(d.expiresAt),
        createdAt: new Date(d.createdAt),
      })));
    }

    // 18. Notification
    if (notificationData.length > 0) {
      console.log('Seeding Notifications...');
      await db.insert(schema.notificationsTable).values(notificationData.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 19. StudentIndex
    if (indexData.length > 0) {
      console.log('Seeding StudentIndex...');
      await db.insert(schema.studentIndexTable).values(indexData.map((d: any) => ({
        id: d.id,
        indexNo: d.index_no,
        studentName: d.student_name,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 20. Exam
    if (examData.length > 0) {
      console.log('Seeding Exams...');
      await db.insert(schema.examsTable).values(examData.map((d: any) => ({
        id: d.id,
        title: d.title,
        examDate: new Date(d.exam_date),
        desc: d.desc,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    // 21. Marks
    if (marksData.length > 0) {
      console.log('Seeding Marks...');
      await db.insert(schema.marksTable).values(marksData.map((d: any) => ({
        id: d.id,
        indexId: d.index_id,
        examId: d.exam_id,
        marks: d.marks,
        createdAt: new Date(d.createdAt),
        updatedAt: new Date(d.updatedAt),
      })));
    }

    console.log('✅ Seeding completed successfully!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  }
}

seed();
