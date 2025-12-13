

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

const getSingleNotice = async (req, res, next) => {
 try {
  const {id} = req.params
    const result = await noticeService.SingleGetNotice(id) ;
    res.status(200).json({
      success: true,
      massage: " get single notice successfully",
      data: result,
    });
  } catch (err) {
    next(err)
  }
};
const updateNotice = async (req, res, next) => {
 try {
  const {id} = req.params
   const payload = req.body;
   console.log(id, payload)
    const result = await noticeService.updateNotice(id, payload) ;
    res.status(200).json({
      success: true,
      massage: " update notice successfully",
      data: result,
    });
  } catch (err) {
    next(err)
  }
};

export const noticeController ={
  createNotice,
  getNotices,
  getSingleNotice,
  updateNotice
}