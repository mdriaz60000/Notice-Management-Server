import {noticeModel }from './notice.model.js'


const createNotice = async(payload) =>{
    const result = await noticeModel.create(payload)
    return result
}
const getNotice = async (queryParams) => {
  const {
    department,
    status,
    noticeType,
    searchTerm,
    employeeId,
    employeeName,
    publishDate,  
    page = 1,
    limit = 8,
  } = queryParams;

  const query = {};

  // Filters
  if (department) query.department = department;
  if (status) query.status = status;
  if (noticeType) query.noticeType = noticeType;
  if (employeeId) query.employeeId = employeeId;
  if (employeeName) {
    query.employeeName = { $regex: employeeName, $options: "i" };
  }

  // Search by title
  if (searchTerm) {
    query.title = { $regex: searchTerm, $options: "i" };
  }

  // Search by publishDate (Exact date filtering)
  if (publishDate) {
    const start = new Date(publishDate);
    const end = new Date(publishDate);
    end.setHours(23, 59, 59, 999);

    query.publishDate = {
      $gte: start,
      $lte: end,
    };
  }

  const skip = (page - 1) * limit;

  const notices = await noticeModel.find(query)
    .sort({ createdAt: -1 })
    .skip(Number(skip))
    .limit(Number(limit));

  const total = await noticeModel.countDocuments(query);

  return {
    notices,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: Number(page),
  };
};

const SingleGetNotice = async(id) =>{
    const result = await noticeModel.findById({_id:id})
    return result
}
const updateNotice = async(id, payload) =>{
  
    const result = await noticeModel.updateOne(
      {_id:id}, 
       { $set: payload }
    )
    return result
}


export const noticeService ={
    createNotice,
    getNotice,
    SingleGetNotice,
    updateNotice
}