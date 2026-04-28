import express from "express";
import { PORT, mongoDBURL } from "./config.js";
import mongoose from "mongoose";
import noteRoutes from "./routes/noteRoutes.js"
import cors from 'cors';


const app = express();

app.use(express.json());
app.use(
    cors({
        origin:'http://localhost:5173',
        methods:['GET','POST','PUT','DELETE'],
        allowedHeaders: ["Content-Type"],
    }));

app.use("/uploads", express.static("uploads"));

// plug routes here
app.use("/notes", noteRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API working");
});

mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("app connected to db");

    app.listen(PORT, () => {
      console.log(`app is listening on ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });