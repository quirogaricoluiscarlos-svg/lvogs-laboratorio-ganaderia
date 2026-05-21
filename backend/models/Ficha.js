class Ficha {
  constructor({ id, code, name, program, center, instructorId, status = 'activa' }) {
    this.id = id
    this.code = code
    this.name = name
    this.program = program
    this.center = center
    this.instructorId = instructorId
    this.status = status
  }
}

module.exports = Ficha
