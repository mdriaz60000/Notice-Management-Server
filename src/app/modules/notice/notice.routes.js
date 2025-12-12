
import express from "express";

import { noticeController } from "./notice.controller.js";

const router = express.Router();

router.post("/create-notice", noticeController.createNotice );
router.get("/notice", noticeController.getNotices);
// router.get("/:id", getNoticeById);
// router.put("/:id", updateNotice);
// router.delete("/:id", deleteNotice);

export const noticeRoutes = router
