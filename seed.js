const mongoose = require("mongoose");

export const productSchema = new mongoose.Schema({
  image: String,
  category: String,
});

export const Product = mongoose.model("product", productSchema);

const productsToUpload = [
  {
    image: "https://i.postimg.cc/cCDB8Skn/Artichoke.png",
    category: "vegetables",
  },
  { image: "https://i.postimg.cc/FzFxRRpm/basl.png", category: "vegetables" },
  { image: "https://i.postimg.cc/br692hVf/brocle.png", category: "vegetables" },
  { image: "https://i.postimg.cc/Vv7Wb8Z0/bsila.png", category: "vegetables" },
  { image: "https://i.postimg.cc/1XWrNQ7N/btats.png", category: "vegetables" },
  {
    image: "https://i.postimg.cc/nVTkW4F1/crnabet.png",
    category: "vegetables",
  },
  {
    image: "https://i.postimg.cc/MZtDL769/fasolia.png",
    category: "vegetables",
  },
  { image: "https://i.postimg.cc/XNx8Pfj1/felfel.png", category: "vegetables" },
  { image: "https://i.postimg.cc/XNx8Pfj1/felfel.png", category: "vegetables" },
  {
    image: "https://i.postimg.cc/3r9BqXrJ/halbeno.png",
    category: "vegetables",
  },
  { image: "https://i.postimg.cc/dQnBf2QK/het.png", category: "vegetables" },
  { image: "https://i.postimg.cc/sDXcCM1C/kas.png", category: "vegetables" },
  { image: "https://i.postimg.cc/jd5XYDCT/kolkas.png", category: "vegetables" },
  {
    image: "https://i.postimg.cc/RVFRxWqJ/molokhia-leaves.png",
    category: "vegetables",
  },
  {
    image: "https://i.postimg.cc/W1qwtxMK/pngwing-com-(3).png",
    category: "vegetables",
  },
  { image: "https://i.postimg.cc/MKFY6zjt/thom.png", category: "vegetables" },
  { image: "https://i.postimg.cc/C5M411Nt/anb.png", category: "fruits" },
  { image: "https://i.postimg.cc/tCT5Gs7V/manga.png", category: "fruits" },
  { image: "https://i.postimg.cc/jqvX1HqT/Guava.png", category: "fruits" },
  { image: "https://i.postimg.cc/7Y6Vr5bG/lemon.png", category: "fruits" },
  { image: "https://i.postimg.cc/Yq93BvjW/mangooo.png", category: "fruits" },
  { image: "https://i.postimg.cc/4xHQnj6G/str.png", category: "fruits" },
  { image: "https://i.postimg.cc/bNBRyqtc/yoga.png", category: "fruits" },
];

const uploadData = async () => {
  try {
    await Product.insertMany(productsToUpload);
  } catch (error) {
    console.log("error uploading data", error);
  } finally {
    mongoose.connection.close();
  }
};

mongoose
  .connect(
    "mongodb+srv://mohamedelsayed5897_db_user:MOha10JOker10@giverscocluster.pvnt6td.mongodb.net/?appName=giverscoCluster",
  )
  .then(() => {
    console.log("connected successfully");
    uploadData();
  })
  .catch((error) => {
    console.log(error);
  });
