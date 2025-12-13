import express from "express";
import { GlobalError } from "./app/utils/global-error.js";
import { noticeRoutes } from "./app/modules/notice/notice.routes.js";
import cors from "cors";
const app= express();

 app.use(cors("https://notice-management-beta.vercel.app"));

// app.use(cors("http://localhost:5173"));


// parser middleware
app.use(express.json());

                                                   
 app.use("/api/v1/", noticeRoutes )

app.get("/", (req, res) => {
  res.send("Hello World! ");
});

app.use(GlobalError.handledError);
app.use(GlobalError.notFoundUrlError);

export default app; 