// import { v2 as cloudinary } from "cloudinary";

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

// export default cloudinary;

//taking from chatgpt
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config(); // ensure env loads here also

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "",
  api_key: process.env.CLOUDINARY_API_KEY || "",
  api_secret: process.env.CLOUDINARY_API_SECRET || "",
});

if (!process.env.CLOUDINARY_API_KEY) {
  console.error("❌ Cloudinary API_KEY missing!");
}

export default cloudinary;
