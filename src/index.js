// require("dotenv").config({path: "./env"})

import dotenv from "dotenv";
import connectDB from "./db/index.js"

dotenv.config({
  path: "./env"
})


connectDB() // Call the connectDB function to establish a connection to the MongoDB database
.then(() => {
  app.listen(process.env.PORT || 8000, () => {
    console.log(`Server is running at port : $ {process.env.PORT}`);
  });
})
.catch((err) => {
  console.log("MONGODB connection error:", err);
})








/*
import express from "express"
const app = express()


( async () => {
  try {
    await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
    app.on("error", (error) => {
      console.log("ERROR: ", error);
      throw error
    })

    app.listen(process.env.PORT, () => {
      console.log(`App is listening on port $ {process.env.PORT}`);
    })

  }
  catch (error) {
    console.log("ERROR: ", error)
    throw error
  }
})()   // it is an IIFE (Immediately Invoked Function Expression) which is used to run the code inside it immediately after its definition. It is used here to connect to the MongoDB database and start the Express server. The try-catch block is used to handle any errors that may occur during the connection or server startup process.
  */