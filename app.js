const express = require("express");
const mongoose = require("mongoose");
const app = express();
const cors = require("cors");

app.use(express.json());
app.use(cors());

const productSchema = new mongoose.Schema({
  image: String,
  category: String,
});

const Product = mongoose.model("product", productSchema);

app.get("/products", async (request, response) => {
  try {
    const products = await Product.find();
    response.status(200).json(products);
  } catch (error) {
    console.log("error", error);
    response.status(500).json({ message: "error fetching data" });
  }
});

app.delete("/products/:id", async (request, response) => {
  const {id} = request.params;
  try {
   const deletedProducts= await Product.findByIdAndDelete(id)
   response.status(200).json({message:"deleted successfully"})
  } catch (error) {
    console.log("error",error)
    response.status(500).json({message:"error deleteing"})
  }
});

mongoose
  .connect(
    "mongodb+srv://mohamedelsayed5897_db_user:MOha10JOker10@giverscocluster.pvnt6td.mongodb.net/?appName=giverscoCluster",
  )
  .then(() => {
    console.log("connected successfully");
    app.listen(3000, () => {
      console.log("server runnig on port 3000");
    });
  })
  .catch((error) => {
    console.log(error, "error");
  });
