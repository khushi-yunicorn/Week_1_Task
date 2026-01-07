import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'
  public async up() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string('password', 255).nullable().alter() 
    })
  }

  public async down() {
    this.schema.alterTable(this.tableName, (table) => {
      table.string('password', 255).notNullable().alter()
    })
  }
}