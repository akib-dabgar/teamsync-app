const ChannelModel = require('../database/ChannelSchema');

class ChannelRepository {
  async create({ name, description = '', createdBy, isPrivate = false }) {
    return ChannelModel.create({ name, description, createdBy, members: [createdBy], isPrivate });
  }
  async findById(id) { return ChannelModel.findById(id); }
  async findByName(name) { return ChannelModel.findOne({ name }); }
  async findAll() { return ChannelModel.find().sort({ createdAt: 1 }); }
  async addMember(channelId, userId) {
    return ChannelModel.findByIdAndUpdate(
      channelId,
      { $addToSet: { members: userId } },
      { new: true }
    );
  }
  async removeMember(channelId, userId) {
    return ChannelModel.findByIdAndUpdate(
      channelId,
      { $pull: { members: userId } },
      { new: true }
    );
  }
}

module.exports = ChannelRepository;
