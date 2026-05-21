class DecisionLog {
  constructor({ id, userId, zoneId, scenario, decision, consequence, createdAt = null }) {
    this.id = id
    this.userId = userId
    this.zoneId = zoneId
    this.scenario = scenario
    this.decision = decision
    this.consequence = consequence
    this.createdAt = createdAt
  }
}

module.exports = DecisionLog
