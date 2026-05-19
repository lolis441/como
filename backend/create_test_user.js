const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

async function createTestUser() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'rwanda_history'
    });
    
    // Create a test user with known password
    const hashedPassword = await bcrypt.hash('test123', 10);
    
    await connection.execute(
      'INSERT INTO users (name, email, password, xp_points, level) VALUES (?, ?, ?, ?, ?)',
      ['Test User', 'test@test.com', hashedPassword, 0, 1]
    );
    
    console.log('Test user created successfully!');
    console.log('Email: test@test.com');
    console.log('Password: test123');
    
    await connection.end();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

createTestUser();
