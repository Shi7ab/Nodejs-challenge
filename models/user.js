const users = [];

class User {
  constructor(name, email, age, bio) {
    this.name = name;
    this.email = email;
    this.age = age;
    this.bio = bio;
    this.createdAt = new Date();
  }
}

module.exports = { users, User };
