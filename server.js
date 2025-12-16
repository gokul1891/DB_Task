import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Post from "./postModel.js";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/", (req,res)=>{
  res.send("Code is Running ");

});

// CONNECT TO MONGODB
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


// 1️ GET ALL POSTS → /getPosts
app.get("/getPosts", async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2️ ADD POST → /addPosts
app.post("/addPosts", async (req, res) => {
  try {
    const { title, content } = req.body;
    const newPost = new Post({ title, content });
    await newPost.save();
    res.json({ message: "Post Added", newPost });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/delPosts/:id", async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    res.json({
      message: "Post Deleted Successfully",
      deleted
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// 4️ UPDATE POST → /post/:id
app.put("/post/:id", async (req, res) => {
  try {
    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    res.json({
      message: "Post Updated Successfully",
      updated
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



// START SERVER
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});



