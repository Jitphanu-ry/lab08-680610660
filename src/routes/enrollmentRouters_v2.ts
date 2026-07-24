import { Router, type Request, type Response } from "express";
import {
  zCourseId,
  zCoursePostBody,
  zCoursePutBody,
} from "../libs/zodValidators.js";

import type { Student, Course, Enrollment } from "../libs/types.js";

// import database
import { courses, enrollments, students } from "../db/db.js";
import { success } from "zod";

const router = Router();

// GET /api/v1/courses
router.get("/", (req: Request, res: Response) => {
  try {
    const { studentId, courseId } = req.query;

    const filteredStudent = enrollments.filter((E)=>E.studentId === studentId);

    if((!studentId && courseId)||(studentId && !courseId)){

      if(courseId && courseId.length === 6){
        const resultC = enrollments.filter((E)=>E.courseId === courseId).map((E)=>students.find((s)=>s.studentId === E.studentId));
        return res.status(200).json({
          success: true,
          data: resultC
        })
      }else if(courseId){
        return res.status(400).json({
        success: false,
        message: "Course Id must contain 6 characters"
      })
      }

      if(studentId && studentId.length === 9){
        const resultS = enrollments.filter((E)=>E.studentId === studentId).map((E)=>courses.find((s)=>s.courseId === E.courseId));
        return res.status(200).json({
          success: true,
          data: resultS
        })
      }else if(studentId){
        return res.status(400).json({
        success: false,
        message: "Student Id must contain 9 characters"
      })
      }

    }else{
      return res.status(400).json({
        success: false,
        message: "Please provide either studentId or courseId and not both!"
      })
    }
    
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Something is wrong, please try again",
      error: err,
    });
  }
});

// POST /api/v1/enrollments, body = {new course data}
// add a new course
router.post("/", async (req: Request, res: Response) => {
  return res.status(500).json({
    success: false,
    message: "POST /api/v1/enrollments has not been implemented yet",
  });
});

// PUT /api/v1/enrollments, body = {courseId}
// Update specified courses
router.put("/", (req: Request, res: Response) => {
  return res.status(500).json({
    success: false,
    message: "PUT /api/v1/enrollments has not been implemented yet",
  });
});

// DELETE /api/v1/enrollments, body = {coursesId}
router.delete("/", (req: Request, res: Response) => {
    try {
       const enroll = req.body as Enrollment;

       if(enroll.courseId && enroll.studentId){
            const findIndex = enrollments.findIndex((e)=>e.courseId === enroll.courseId && e.studentId === enroll.studentId);
            const student = students.find((s)=>s.studentId === enroll.studentId);

            if(enroll.studentId.length !== 9){
                return res.status(400).json({
                success: false,
                message: "Student Id must contain 9 characters"
                })
            }

            if(enroll.courseId.length !== 6){
                return res.status(400).json({
                success: false,
                message: "Course Id must contain 6 characters"
                })
            }

            if(findIndex !== -1 && student){
                const delete_Enroll = enrollments.splice(findIndex,1);
                const courseidx = student.courses?.findIndex((c)=>c=== enroll.courseId);
                if(courseidx){
                    const delete_Course = student.courses?.splice(courseidx,0);
                } 
                return res.status(200).json({
                    success: true,
                    message: "Enrollment has been deleted"
                })
            }else{
                return res.status(404).json({
                    success: false,
                    message: "Enrollment does not exist"
                })
            }
       }
    } catch (err) {
        return res.status(500).json({
        success: false,
        message: "Something is wrong, please try again",
        error: err
    });
    }
});

export default router;
