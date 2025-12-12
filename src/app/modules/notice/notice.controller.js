

import { noticeService } from "./notice.service.js";

// Create Notice
const createNotice = async (req, res, next) => {
 try {
 
  const body = req.body
 
    const result = await noticeService.createNotice(body) ;
    res.status(201).json({
      success: true,
      massage: " create notice successfully",
      data: result,
    });
  } catch (err) {
    next(err)
  }
};

// Get All Notices with Filters
  const getNotices = async (req, res, next) => {
  try {
    const result = await noticeService.getNotice(req.query);

    res.status(200).json({
      success: true,
      message: "Notices get successfully",
      data: result,
    });
  } catch (err) {
    next(err);
  }
};



export const noticeController ={
  createNotice,
  getNotices
}