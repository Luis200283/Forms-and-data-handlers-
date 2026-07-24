import express from 'express'
import { ExpressValidator } from 'express-validator'
import path from 'path'
import usersRouter from './routes/userRouter.js'
const app = express()

app.set("views", path.join('./', "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use("/", usersRouter);

const PORT = process.env.PORT || 3000
app.listen(PORT, (error) => {
    if (error) {
        throw error;
    }
    console.log(`Express app listening in port ${PORT}!`)
})