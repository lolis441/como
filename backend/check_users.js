const mysql = require('mysql2/promise');

async function checkUsers() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'rwanda_history'
    });
    
    const [users] = await connection.execute('SELECT id, name, email FROM users LIMIT 5');
    console.log('Users in database:', users.length);
    console.log(users);
    
    if (users.length === 0) {
      console.log('No users found. Creating a test user...');
      const hashedPassword = await require('bcrypt').hash('password123', 10);
      await connection.execute(
        'INSERT INTO users (name, email, password_hash, xp_points, level) VALUES (?, ?, ?, ?, ?)',
        ['Test User', 'test@example.com', hashedPassword, 0, 1]
      );
      console.log('Test user created: test@example.com / password123');
    }
    
    await connection.end();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkUsers();
