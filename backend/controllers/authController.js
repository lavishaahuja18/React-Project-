const User = require("../models/User");
const jwt = require("jsonwebtoken");
 
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
 
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;
  const user = await User.create({ name, email, password, role });
  res.json({ ...user._doc, token: generateToken(user._id) });
};
 
exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    res.json({ ...user._doc, token: generateToken(user._id) });
  } else {
    res.status(401);
    throw new Error("Invalid credentials");
  }
};
 
exports.getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};
 