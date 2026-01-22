/**
 * Authentication Service
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../config/database');
const config = require('../config');
const AppError = require('../utils/AppError');

/* ---------------- REGISTER ---------------- */
const register = async (userData) => {
  const { email, password, firstName, lastName } = userData;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw AppError.conflict('Email already registered');
  }

  const hashedPassword = await bcrypt.hash(password, config.bcrypt.saltRounds);

  const user = await prisma.user.create({
    data: { email, password: hashedPassword, firstName, lastName },
  });

  const tokens = await generateTokens(user);
  return { user, tokens };
};

/* ---------------- LOGIN ---------------- */
const login = async (email, password) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw AppError.unauthorized('Invalid credentials');

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw AppError.unauthorized('Invalid credentials');

  const tokens = await generateTokens(user);
  return { user, tokens };
};

/* ---------------- TOKENS ---------------- */
const generateTokens = async (user) => {
  const accessToken = jwt.sign(
    { userId: user.id },
    config.jwt.accessSecret,
    { expiresIn: config.jwt.accessExpiresIn }
  );

  const refreshToken = jwt.sign(
    { userId: user.id },
    config.jwt.refreshSecret,
    { expiresIn: config.jwt.refreshExpiresIn }
  );

  return { accessToken, refreshToken };
};

const refreshToken = async () => {
  throw AppError.notImplemented('Refresh token not implemented yet');
};

const logout = async () => true;

/* ---------------- PROFILE ---------------- */
const getUserById = async (id) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw AppError.notFound('User not found');
  return user;
};

const changePassword = async () => true;
const updateProfile = async () => true;

/* ---------------- PASSWORD / EMAIL (SAFE STUBS) ---------------- */
const forgotPassword = async () => true;
const resetPassword = async () => true;
const resendVerificationEmail = async () => true;
const sendVerificationEmail = async () => true;
const verifyEmail = async () => true;

module.exports = {
  register,
  login,
  refreshToken,
  logout,
  getUserById,
  generateTokens,
  changePassword,
  updateProfile,
  forgotPassword,
  resetPassword,
  resendVerificationEmail,
  sendVerificationEmail,
  verifyEmail
};
