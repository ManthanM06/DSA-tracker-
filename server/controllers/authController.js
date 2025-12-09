import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// @desc    Register new user
export const registerUser = async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const userExists = await pool.query(
      "SELECT * FROM users WHERE email = $1 OR username = $2",
      [email, username]
    );

    if (userExists.rows.length > 0) {
      return res.status(400).json({ error: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await pool.query(
      "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email, leetcode_handle, codeforces_handle, profile_picture",
      [username, email, hashedPassword]
    );

    const user = newUser.rows[0];

    res.status(201).json({
      id: user.id,
      username: user.username,
      email: user.email,
      leetcode: user.leetcode_handle || "", // Send empty string if null
      codeforces: user.codeforces_handle || "", // Send empty string if null
      profile_picture: user.profile_picture, // FIX: Send profile pic
      token: generateToken(user.id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// @desc    Login user
export const loginUser = async (req, res) => {
  const { identifier, password } = req.body;

  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1 OR username = $1",
      [identifier]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(400).json({ error: "Invalid credentials" });
    }

    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      leetcode: user.leetcode_handle || "",
      codeforces: user.codeforces_handle || "",
      profile_picture: user.profile_picture,
      token: generateToken(user.id),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// @desc    Update Profile Handles
export const updateProfile = async (req, res) => {
  const { leetcode, codeforces } = req.body;
  const userId = req.user.id;

  try {
    const updatedUser = await pool.query(
      "UPDATE users SET leetcode_handle = $1, codeforces_handle = $2 WHERE id = $3 RETURNING id, username, leetcode_handle, codeforces_handle, profile_picture",
      [leetcode, codeforces, userId]
    );

    const user = updatedUser.rows[0];

    // Return the standardized structure
    res.json({
      id: user.id,
      username: user.username,
      leetcode: user.leetcode_handle,
      codeforces: user.codeforces_handle,
      profile_picture: user.profile_picture,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to update profile" });
  }
};

export const updateUsername = async (req, res) => {
  const { newUsername } = req.body;
  const userId = req.user.id;

  try {
    const userResult = await pool.query(
      "SELECT last_username_change FROM users WHERE id = $1",
      [userId]
    );
    const lastChange = userResult.rows[0]?.last_username_change;

    if (lastChange) {
      const daysSinceChange =
        (new Date() - new Date(lastChange)) / (1000 * 60 * 60 * 24);
      if (daysSinceChange < 30) {
        const daysLeft = Math.ceil(30 - daysSinceChange);
        return res.status(403).json({
          error: `You can change your username again in ${daysLeft} days.`,
        });
      }
    }

    const takenCheck = await pool.query(
      "SELECT id FROM users WHERE username = $1",
      [newUsername]
    );
    if (takenCheck.rows.length > 0) {
      return res.status(400).json({ error: "Username already taken." });
    }

    const updated = await pool.query(
      "UPDATE users SET username = $1, last_username_change = NOW() WHERE id = $2 RETURNING username",
      [newUsername, userId]
    );

    res.json({
      username: updated.rows[0].username,
      message: "Username updated successfully!",
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

export const updatePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const userId = req.user.id;

  try {
    const userResult = await pool.query(
      "SELECT password_hash FROM users WHERE id = $1",
      [userId]
    );
    const user = userResult.rows[0];

    const isMatch = await bcrypt.compare(currentPassword, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: "Incorrect current password." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await pool.query("UPDATE users SET password_hash = $1 WHERE id = $2", [
      hashedPassword,
      userId,
    ]);

    res.json({ message: "Password changed successfully." });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};

export const updateAvatar = async (req, res) => {
  const { avatar } = req.body;
  const userId = req.user.id;

  try {
    const updated = await pool.query(
      "UPDATE users SET profile_picture = $1 WHERE id = $2 RETURNING profile_picture",
      [avatar, userId]
    );
    res.json({ profile_picture: updated.rows[0].profile_picture });
  } catch (error) {
    res.status(500).json({ error: "Failed to update avatar" });
  }
};
