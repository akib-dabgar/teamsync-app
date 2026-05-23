class Channel {
  constructor({ name, description = '', createdBy, isPrivate = false }) {
    if (!name) throw new Error('name is required');
    if (!createdBy) throw new Error('createdBy is required');
    this.name = name;
    this.description = description;
    this.createdBy = createdBy;
    this.members = [createdBy];
    this.isPrivate = isPrivate;
    this.createdAt = new Date();
  }
}

module.exports = Channel;
