"use server";

import { db } from "@/lib/db";
import { studentIndexTable, examsTable, marksTable } from "@/lib/db/schemas";
import { eq, and, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";

interface ExamResultInput {
  id?: string;
  indexNumber: string;
  studentName?: string;
  marks: number;
}

interface ExamInput {
  title: string;
  examDate: string;
  description: string;
  results: ExamResultInput[];
}

export type { Exam, ExamMark } from "@/types/exam";

export async function checkIndexNumber(indexNumber: string) {
  try {
    const existingIndex = await db.query.studentIndexTable.findFirst({
      where: eq(studentIndexTable.indexNo, indexNumber),
    });

    return {
      success: true,
      exists: !!existingIndex,
      indexData: existingIndex || null,
    };
  } catch (error) {
    console.error("Error checking index:", error);
    return {
      success: false,
      exists: false,
      error: "Failed to check index number",
    };
  }
}

export async function checkIndexInExam(indexNumber: string, examId: number) {
  try {
    const existingIndex = await db.query.studentIndexTable.findFirst({
      where: eq(studentIndexTable.indexNo, indexNumber),
    });

    if (!existingIndex) {
      return {
        success: true,
        exists: false,
        hasMarks: false,
      };
    }

    const existingMark = await db.query.marksTable.findFirst({
      where: and(
        eq(marksTable.indexId, existingIndex.id),
        eq(marksTable.examId, examId)
      ),
    });

    return {
      success: true,
      exists: true,
      hasMarks: !!existingMark,
      existingMarks: existingMark?.marks || null,
    };
  } catch (error) {
    console.error("Error checking index in exam:", error);
    return {
      success: false,
      exists: false,
      hasMarks: false,
      error: "Failed to check index in exam",
    };
  }
}

export async function checkExamExists(title: string, examDate: string) {
  try {
    const existingExam = await db.query.examsTable.findFirst({
      where: and(
        eq(examsTable.title, title),
        eq(examsTable.examDate, new Date(examDate))
      ),
      with: {
        marks: {
          with: {
            studentIndex: true,
          },
        },
      },
    });

    return {
      success: true,
      exists: !!existingExam,
      examData: existingExam || null,
    };
  } catch (error) {
    console.error("Error checking exam:", error);
    return {
      success: false,
      exists: false,
      error: "Failed to check exam",
    };
  }
}

export async function getExams() {
  try {
    const exams = await db.query.examsTable.findMany({
      with: {
        marks: {
          with: {
            studentIndex: true,
          },
          orderBy: [desc(marksTable.createdAt)],
        },
      },
      orderBy: [desc(examsTable.examDate)],
    });

    return {
      success: true,
      data: exams || [],
    };
  } catch (error) {
    console.error("Error fetching exams:", error);
    return {
      success: false,
      error: "Failed to fetch exams",
      data: [],
    };
  }
}

export async function createExam(data: ExamInput) {
  try {
    const newExam = await db.transaction(async (tx) => {
      const [exam] = await tx.insert(examsTable).values({
        title: data.title,
        examDate: new Date(data.examDate),
        desc: data.description || "",
      }).returning();

      if (data.results && data.results.length > 0) {
        for (const result of data.results) {
          let indexRecord = await tx.query.studentIndexTable.findFirst({
            where: eq(studentIndexTable.indexNo, result.indexNumber),
          });

          if (!indexRecord) {
            [indexRecord] = await tx.insert(studentIndexTable).values({
              indexNo: result.indexNumber,
              studentName: result.studentName || "",
            }).returning();
          } else if (result.studentName && result.studentName !== indexRecord.studentName) {
            [indexRecord] = await tx.update(studentIndexTable)
              .set({ studentName: result.studentName, updatedAt: new Date() })
              .where(eq(studentIndexTable.id, indexRecord.id))
              .returning();
          }

          await tx.insert(marksTable).values({
            indexId: indexRecord!.id,
            examId: exam.id,
            marks: result.marks.toString(),
          });
        }
      }

      return tx.query.examsTable.findFirst({
        where: eq(examsTable.id, exam.id),
        with: {
          marks: {
            with: {
              studentIndex: true,
            },
            orderBy: [desc(marksTable.createdAt)],
          },
        },
      });
    });

    revalidatePath("/admin/exam-results");
    return { success: true, data: newExam };
  } catch (error) {
    console.error("Error creating exam:", error);
    return {
      success: false,
      error: "Failed to create exam results",
    };
  }
}

export async function updateExam(
  examId: number,
  data: { results: ExamResultInput[] },
) {
  try {
    const updatedExam = await db.transaction(async (tx) => {
      if (data.results && data.results.length > 0) {
        for (const result of data.results) {
          let indexRecord = await tx.query.studentIndexTable.findFirst({
            where: eq(studentIndexTable.indexNo, result.indexNumber),
          });

          if (!indexRecord) {
            [indexRecord] = await tx.insert(studentIndexTable).values({
              indexNo: result.indexNumber,
              studentName: result.studentName || "",
            }).returning();
          } else if (result.studentName && result.studentName !== indexRecord.studentName) {
            [indexRecord] = await tx.update(studentIndexTable)
              .set({ studentName: result.studentName, updatedAt: new Date() })
              .where(eq(studentIndexTable.id, indexRecord.id))
              .returning();
          }

          const existingMark = await tx.query.marksTable.findFirst({
            where: and(
              eq(marksTable.indexId, indexRecord!.id),
              eq(marksTable.examId, examId)
            ),
          });

          if (existingMark) {
            await tx.update(marksTable)
              .set({ marks: result.marks.toString(), updatedAt: new Date() })
              .where(eq(marksTable.id, existingMark.id));
          } else {
            await tx.insert(marksTable).values({
              indexId: indexRecord!.id,
              examId: examId,
              marks: result.marks.toString(),
            });
          }
        }
      }

      return tx.query.examsTable.findFirst({
        where: eq(examsTable.id, examId),
        with: {
          marks: {
            with: {
              studentIndex: true,
            },
            orderBy: [desc(marksTable.createdAt)],
          },
        },
      });
    });

    revalidatePath("/admin/exam-results");
    return { success: true, data: updatedExam };
  } catch (error) {
    console.error("Error updating exam:", error);
    return {
      success: false,
      error: "Failed to update exam",
    };
  }
}

export async function lookupStudentResults(indexNumber: string) {
  try {
    const indexRecord = await db.query.studentIndexTable.findFirst({
      where: eq(studentIndexTable.indexNo, indexNumber.trim()),
    });

    if (!indexRecord) {
      return {
        success: false,
        error: "No results found for this index number. Please check and try again.",
      };
    }

    const marks = await db.query.marksTable.findMany({
      where: eq(marksTable.indexId, indexRecord.id),
      with: {
        exam: true,
        studentIndex: true,
      },
      // Note: Ordering by nested fields in Drizzle findMany is complex, 
      // often better to sort in JS or use query builder.
    });

    // Sort by exam_date desc
    marks.sort((a, b) => new Date(b.exam.examDate).getTime() - new Date(a.exam.examDate).getTime());

    if (marks.length === 0) {
      return {
        success: false,
        error: "No exam results have been released yet for this index number.",
      };
    }

    return {
      success: true,
      data: {
        indexNumber: indexRecord.indexNo,
        studentName: indexRecord.studentName,
        marks: marks,
      },
    };
  } catch (error) {
    console.error("Error looking up student results:", error);
    return {
      success: false,
      error: "An error occurred while fetching results. Please try again.",
    };
  }
}

export async function deleteExam(examId: number) {
  try {
    await db.transaction(async (tx) => {
      await tx.delete(marksTable).where(eq(marksTable.examId, examId));
      await tx.delete(examsTable).where(eq(examsTable.id, examId));
    });

    revalidatePath("/admin/exam-results");
    return { success: true, message: "Exam deleted successfully" };
  } catch (error) {
    console.error("Error deleting exam:", error);
    return {
      success: false,
      error: "Failed to delete exam",
    };
  }
}