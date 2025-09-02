import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, unique: true, required: true, trim: true },
    autherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    image: { type: String }
  },
  { timestamps: true }
);

postSchema.index({ content: 1 }, { unique: true });

const Post = mongoose.model("Post", postSchema);
export default Post;
