
import express from "express";

import { noticeController } from "./notice.controller.js";

const router = express.Router();

router.post("/create-notice", noticeController.createNotice );
router.get("/notice", noticeController.getNotices);
router.get("/notice/:id", noticeController.getSingleNotice);
router.put("/notice/:id", noticeController.updateNotice);



export const noticeRoutes = router
