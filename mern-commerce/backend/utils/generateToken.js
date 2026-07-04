const jwt = require("jsonwebtoken");

const generateAccessToken = (user) => {
  console.log("JWT_SECRET =", process.env.JWT_SECRET);

  return jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

const generateRefreshToken = (id) => {
  console.log("REFRESH_SECRET =", process.env.REFRESH_SECRET);

  return jwt.sign(
    { id },
    process.env.REFRESH_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

module.exports = {
  generateAccessToken,
  generateRefreshToken,
};