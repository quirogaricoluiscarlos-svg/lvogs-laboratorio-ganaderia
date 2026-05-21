class Evidence {
  constructor({ id, userId, zoneId, rap, summary, status = 'entregada', savedAt = null }) {
    this.id = id
    this.userId = userId
    this.zoneId = zoneId
    this.rap = rap
    this.summary = summary
    this.status = status
    this.savedAt = savedAt
  }
}

module.exports = Evidence
