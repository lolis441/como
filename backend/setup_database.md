# Database Setup Instructions

## Prerequisites
You need MySQL Server installed on your system. If you don't have it, download and install from:
- Windows: https://dev.mysql.com/downloads/mysql/
- Or use XAMPP/WAMP which includes MySQL

## Step 1: Start MySQL Server
1. Open MySQL Command Line Client or your preferred MySQL GUI tool
2. Login with your MySQL credentials (usually root user)

## Step 2: Create Database
Run this SQL command:
```sql
CREATE DATABASE rwanda_history;
```

## Step 3: Import Schema and Data
Run these commands in MySQL:
```sql
USE rwanda_history;
SOURCE database.sql;
SOURCE seed_data.sql;
```

Or import the files directly:
```bash
mysql -u root -p rwanda_history < database.sql
mysql -u root -p rwanda_history < seed_data.sql
```

## Step 4: Verify Setup
Check that tables were created:
```sql
SHOW TABLES;
```

You should see these tables:
- users
- lessons
- questions
- answers
- progress
- streaks
- user_sessions

## Step 5: Configure .env File
Make sure your .env file has correct database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=rwanda_history
```

## Alternative: Using phpMyAdmin
If you have phpMyAdmin (comes with XAMPP):
1. Open phpMyAdmin in your browser
2. Create new database named "rwanda_history"
3. Import the database.sql file
4. Import the seed_data.sql file

## Troubleshooting
- **"Access denied"**: Check your MySQL username and password
- **"Unknown database"**: Make sure you created the database first
- **"File not found"**: Make sure you're in the backend directory when running import commands
