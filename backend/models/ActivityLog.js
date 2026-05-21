class ActivityLog {
  constructor({ id, date, user, role, action, module, detail }) {
    this.id = id
    this.date = date
    this.user = user
    this.role = role
    this.action = action
    this.module = module
    this.detail = detail
  }
}

module.exports = ActivityLog
