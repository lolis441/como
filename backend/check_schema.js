const mysql = require('mysql2/promise');

async function checkSchema() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '',
      database: 'rwanda_history'
    });
    
    const [columns] = await connection.execute('DESCRIBE users');
    console.log('Users table columns:');
    columns.forEach(col => console.log(`- ${col.Field}: ${col.Type}`));
    
    await connection.end();
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkSchema();
