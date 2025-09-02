import User from "../models/User.js";

export const ensureFirstAdmin = async () => {
  const admins = await User.countDocuments({ role: "admin" });
  if (admins > 0) return;

  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.warn("⚠️ Cannot create first admin: missing ADMIN_EMAIL or ADMIN_PASSWORD");
    return;
  }

  const user = await User.create({
    name: ADMIN_NAME || "Admin",
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
    role: "admin"
  });
  console.log(`👑 First admin created: ${user.email}`);
};
