import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;
    const post = await Post.create({
      title: req.body.title,
      content: req.body.content,
      autherId: req.user._id,
      image
    });
    res.status(201).json({ data: post });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getPosts = async (req, res) => {
  const posts = await Post.find().populate("autherId", "name email role");
  res.json({ results: posts.length, data: posts });
};

export const getPost = async (req, res) => {
  const post = await Post.findById(req.params.id).populate("autherId", "name email role");
  if (!post) return res.status(404).json({ message: "Post not found" });
  res.json({ data: post });
};

export const updatePost = async (req, res) => {
  const updates = {
    title: req.body.title,
    content: req.body.content
  };
  if (req.file) updates.image = `/uploads/${req.file.filename}`;

  const post = await Post.findOneAndUpdate(
    { _id: req.params.id, autherId: req.user._id },
    updates,
    { new: true }
  );
  if (!post) return res.status(404).json({ message: "Post not found or not yours" });
  res.json({ data: post });
};

export const deletePost = async (req, res) => {
  const post = await Post.findOneAndDelete({ _id: req.params.id, autherId: req.user._id });
  if (!post) return res.status(404).json({ message: "Post not found or not yours" });
  res.status(204).send();
};
