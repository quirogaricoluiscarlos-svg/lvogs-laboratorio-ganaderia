class Report {
  constructor({ id, userId, title, status = 'borrador', generatedAt = null }) {
    this.id = id
    this.userId = userId
    this.title = title
    this.status = status
    this.generatedAt = generatedAt
  }
}

module.exports = Report
