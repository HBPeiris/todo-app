const authService = require("../services/authService");

exports.register = async (req, res) => {
  try {
    await authService.registerUser(req.body);
    res.send("User registered");
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.login = async (req, res) => {
  try {
    const user = await authService.loginUser(req.body);

    if (!user) return res.status(401).send("Invalid credentials");

    req.session.userId = user.id; // 🎟 stored in Redis
    res.send("Logged in");
  } catch (err) {
    res.status(500).send(err.message);
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.send("Logged out"));
};
