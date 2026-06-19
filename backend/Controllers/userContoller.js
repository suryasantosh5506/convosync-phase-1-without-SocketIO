const User = require("./../models/UserModel");

const getAllUsers = async (req, res) => {
  try {
    const currentUserId = req.user;

    const users = await User.find({
      _id: { $ne: currentUserId },
    }).select("-password");

    return res.status(200).json({
      users,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = { getAllUsers };
