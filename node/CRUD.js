{/*npm install sequelize pg pg-hstore*/}
const { Sequelize, DataTypes } = require("sequelize");

// Connect to PostgreSQL
const sequelize = new Sequelize("testdb", "postgres", "password", {
  host: "localhost",
  dialect: "postgres",
});


const User = sequelize.define("User", {
  name: DataTypes.STRING,
  email: DataTypes.STRING,
});


async function main() {
  await sequelize.sync(); // create table if not exists

  // CREATE
  const newUser = await User.create({ name: "Himanshu", email: "him@example.com" });
  console.log("Created:", newUser.toJSON());

  // READ
  const users = await User.findAll();
  console.log("All Users:", users.map(u => u.toJSON()));

  // UPDATE
  await User.update({ email: "newemail@example.com" }, { where: { name: "Himanshu" } });
  console.log("User Updated");

  // DELETE
  await User.destroy({ where: { name: "Himanshu" } });
  console.log("User Deleted");
}

main().catch(console.error);
