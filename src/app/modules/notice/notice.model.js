import { model, Schema } from "mongoose";

const noticeSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    noticeType: {
      type: String,
      enum: [
        "General",
        "Holiday & Event",
        "HR & Policy Update",
        "IT System Maintenance",
        "Warning / Disciplinary",
        "Emergency / Urgent",
      ],
      required: true,
   
    },
    targetType: {
      type: String,
      enum: ["Sales Team", "Individual", "Finance Team", "Web Team", "HR Team", "Finance Team", "HR", "Admin","Database Team"],
      required: true,
    
    },
    department: {
      type: String, // e.g., Finance, HR, Web Team
      default: null,
    },
    employeeId: {
      type: String,
      default: null,
    },
    employeeName: {
      type: String,
      default: null,
    },
    content: {
      type: String,
      required: true,
    },
    position: {
      type: String,
      default: null,
    },
    publishDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["Published", "Unpublished", "Draft"],
      default: "Draft",
      set: (v) => v.charAt(0).toUpperCase() + v.slice(1).toLowerCase(),
    },
    attachments: [
      {
        fileName: String,
        fileUrl: String,
      },
    ],
  },
  { timestamps: true }
);

export const noticeModel = model("notice", noticeSchema);
