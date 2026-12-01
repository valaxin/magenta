db = db.getSiblingDB('appdb');

db.default.insertMany([
  { name: 'default', email: 'default@local', password: 'nopass', role: 'admin' },
  { name: 'john', email: 'john@local', password: 'nopass', role: 'user' },
  { name: 'jane', email: 'jane@local', password: 'nopass', role: 'user' }
]);