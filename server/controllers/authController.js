const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Temporary OTP storage (in-memory)
const otpStore = {};

// Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

/* =====================================================
   PHONE OTP FLOW
===================================================== */

// Send Phone OTP
exports.sendPhoneOtp = async (req, res) => {
  try {
    let { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "Phone required" });
    }

    phone = phone.trim();

    // Validate 10-digit phone number
    if (!/^\d{10}$/.test(phone)) {
      return res.status(400).json({ message: "Invalid phone number" });
    }

    const otp = Math.floor(1000 + Math.random() * 9000);

    otpStore[phone] = {
      otp,
      expiresAt: Date.now() + 2 * 60 * 1000, // 2 minutes
    };

    console.log("Phone OTP:", otp);

    res.json({ message: "OTP sent successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.verifyPhoneOtp = async (req, res) => {
  try {
    let { phone, otp } = req.body;

    phone = phone.trim();
    const stored = otpStore[phone];

    if (!stored) {
      return res.status(400).json({ message: "No OTP found" });
    }

    if (Date.now() > stored.expiresAt) {
      delete otpStore[phone];
      return res.status(400).json({ message: "OTP expired" });
    }

    if (Number(stored.otp) !== Number(otp)) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    delete otpStore[phone];

    let user = await User.findOne({ phone });

    if (!user) {
      // Don't create user yet
      return res.json({
        needName: true,
        phone,
      });
    }

    const token = generateToken(user._id);

    res.json({
      user,
      token,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
exports.completePhoneSignup = async (req, res) => {
  try {
    const { phone, name } = req.body;

    if (!name || name.trim().length < 2) {
      return res.status(400).json({ message: "Name required" });
    }

    const user = await User.create({
      phone,
      name,
    });

    const token = generateToken(user._id);

    res.json({
      user,
      token,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.sendEmailOtp = async (req, res) => {
  try {
    let { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    email = email.trim().toLowerCase();

    const otp = Math.floor(1000 + Math.random() * 9000);

    otpStore[email] = {
      otp,
      expiresAt: Date.now() + 2 * 60 * 1000,
    };

    console.log("Email OTP:", otp);

    res.json({ message: "OTP sent successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// Verify Email OTP
exports.verifyEmailOtp = async (req, res) => {
  try {
    let { email, otp } = req.body;

    email = email.trim().toLowerCase();

    const stored = otpStore[email];

    if (!stored) {
      return res.status(400).json({ message: "No OTP found" });
    }

    if (Date.now() > stored.expiresAt) {
      delete otpStore[email];
      return res.status(400).json({ message: "OTP expired" });
    }

    if (Number(stored.otp) !== Number(otp)) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    delete otpStore[email];

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({ email });
    }

    // If user has no password → ask to set password
    if (!user.password) {
      return res.json({
        setPassword: true,
        email,
      });
    }

    const token = generateToken(user._id);

    res.json({
      user,
      token,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};


/* =====================================================
   SET PASSWORD
===================================================== */

exports.setPassword = async (req, res) => {
  try {
    let { email, password } = req.body;

    email = email.trim().toLowerCase();

    if (!password || password.length < 10) {
      return res.status(400).json({
        message: "Password must be at least 10 characters",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.password = password;
    await user.save();

    const token = generateToken(user._id);

    res.json({
      user,
      token,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


/* =====================================================
   EMAIL + PASSWORD LOGIN
===================================================== */

exports.loginWithPassword = async (req, res) => {
  try {
    let { email, password } = req.body;

    email = email.trim().toLowerCase();

    const user = await User.findOne({ email });

    if (
      user &&
      user.password &&
      (await user.matchPassword(password))
    ) {
      const token = generateToken(user._id);

      return res.json({
        user,
        token,
      });
    }

    res.status(401).json({ message: "Invalid credentials" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
