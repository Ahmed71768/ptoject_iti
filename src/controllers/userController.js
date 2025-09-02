import User from "../models/User.js";

export const getMe = async (req, res) => {
  res.json({ data: req.user });
};

export const getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json({ results: users.length, data: users });
};

export const getUser = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ data: user });
};

export const updateMe = async (req, res) => {
  const updates = { name: req.body.name, bio: req.body.bio };
  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
  res.json({ data: user });
};

export const deleteMe = async (req, res) => {
  await User.findByIdAndDelete(req.user._id);
  res.status(204).send();
};

// Admin operations
export const createUser = async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json({ data: user });
};

export const updateUser = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ data: user });
};

export const deleteUser = async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.status(204).send();
};
