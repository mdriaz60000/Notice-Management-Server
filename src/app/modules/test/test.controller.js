// // Get Single Notice
// export const getNoticeById = async (req, res) => {
//   try {
//     const notice = await Notice.findById(req.params.id);
//     if (!notice) return res.status(404).json({ message: "Notice not found" });

//     res.json({ success: true, data: notice });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // Update Notice
// export const updateNotice = async (req, res) => {
//   try {
//     const updated = await Notice.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     res.json({ success: true, data: updated });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// // Delete Notice
// export const deleteNotice = async (req, res) => {
//   try {
//     await Notice.findByIdAndDelete(req.params.id);
//     res.json({ success: true, message: "Notice deleted" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };