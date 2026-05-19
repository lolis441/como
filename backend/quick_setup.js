const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupDatabase() {
  try {
    // Connect to MySQL without specifying database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
    });

    console.log('Connected to MySQL server');

    // Create database if it doesn't exist
    await connection.execute('CREATE DATABASE IF NOT EXISTS rwanda_history');
    console.log('Database "rwanda_history" created successfully');

    // Close connection
    await connection.end();

    // Now connect to the created database
    const dbConnection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: 'rwanda_history'
    });

    console.log('Connected to rwanda_history database');

    // Read and execute schema
    const fs = require('fs');
    const schema = fs.readFileSync('database.sql', 'utf8');
    const statements = schema.split(';').filter(stmt => stmt.trim());

    for (const statement of statements) {
      if (statement.trim()) {
        await dbConnection.execute(statement);
      }
    }
    console.log('Database schema imported successfully');

    // Read and execute seed data
    const seedData = fs.readFileSync('seed_data.sql', 'utf8');
    const seedStatements = seedData.split(';').filter(stmt => stmt.trim());

    for (const statement of seedStatements) {
      if (statement.trim()) {
        await dbConnection.execute(statement);
      }
    }
    console.log('Seed data imported successfully');

    await dbConnection.end();
    console.log('Database setup completed! You can now start the server.');
    
  } catch (error) {
    console.error('Database setup failed:', error.message);
    console.log('\nPlease manually set up the database:');
    console.log('1. Open MySQL Command Line Client');
    console.log('2. Run: CREATE DATABASE rwanda_history;');
    console.log('3. Run: USE rwanda_history;');
    console.log('4. Import database.sql');
    console.log('5. Import seed_data.sql');
  }
}

setupDatabase();
