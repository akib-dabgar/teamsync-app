const UserRepository = require('../../infrastructure/repositories/UserRepository');
const UserModel = require('../../infrastructure/database/UserSchema');
const userRepo = new UserRepository();

const listUsers = async (req, res, next) => {
  try {
    const users = await UserModel.find({}, 'username email status last_seen avatar').lean();
    res.status(200).json({ success: true, users });
  } catch (err) { next(err); }
};

const getMe = async (req, res, next) => {
  try {
    const user = await userRepo.findById(req.userId);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, user: { _id: user._id, username: user.username, email: user.email, status: user.status, avatar: user.avatar } });
  } catch (err) { next(err); }
};

module.exports = { listUsers, getMe };
