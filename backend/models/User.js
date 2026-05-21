class User {
  constructor({ id, name, document, email, role, fichaId = null, status = 'activo' }) {
    this.id = id
    this.name = name
    this.document = document
    this.email = email
    this.role = role
    this.fichaId = fichaId
    this.status = status
  }
}

module.exports = User
