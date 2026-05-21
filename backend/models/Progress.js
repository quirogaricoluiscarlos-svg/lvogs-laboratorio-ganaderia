class Progress {
  constructor({ id, userId, zones, xp = 0, level = 1, lastActivity = null }) {
    this.id = id
    this.userId = userId
    this.zones = zones
    this.xp = xp
    this.level = level
    this.lastActivity = lastActivity
  }
}

module.exports = Progress
