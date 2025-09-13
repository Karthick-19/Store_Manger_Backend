const exp = require("express");
const app = exp();

require("dotenv").config();

const notFoundMiddleware = require("./middleware/not-found");
const errorMiddlwware = require("./middleware/error-handler");
const connectDB = require("./db/connect");
const productsRouter = require("./routes/products");

//middleware
app.use(exp.json());

//routes
app.get("/", (req, res) => {
  res.send('<h1>Store API</h1> <a href="/api/v1/products">Products</a>');
});

app.use("/api/v1/products", productsRouter);

//Error Middleware
app.use(notFoundMiddleware);
app.use(errorMiddlwware);

//PORT VARIABLE
const port = process.env.PORT || 3000;

const start = async () => {
  try {
    //Connect DB
    await connectDB(process.env.MONGO_URI);
    app.listen(port, console.log(`Server is listening to port ${port}...`));
  } catch (error) {}
};

start();
