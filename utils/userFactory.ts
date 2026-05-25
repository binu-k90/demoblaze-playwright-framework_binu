export class UserFactory {
  static createUser() {
    const id = Date.now();

    return {
      username: `user_${id}`,
      password: `pass_${id}`
    };
  }
}