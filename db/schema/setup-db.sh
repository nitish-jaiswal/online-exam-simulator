#!/bin/bash

echo "Enter MySQL username (e.g. root):"
read -r MYSQL_USER

echo "Enter MySQL password:"
read -s MYSQL_PASSWORD

DB_NAME="online_exam"

echo "Checking if the database '$DB_NAME' exists..."
DB_EXISTS=$(mysql  -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" -e "SHOW DATABASES LIKE '$DB_NAME';" 2>/dev/null)

if [ -n "$DB_EXISTS" ]; then
    echo "Database '$DB_NAME' already exists. Dropping and recreating it..."
    mysql  -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" -e "DROP DATABASE IF EXISTS $DB_NAME;" 2>/dev/null
else
    echo "Database '$DB_NAME' does not exist. Creating it..."
fi

mysql  -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" -e "CREATE DATABASE IF NOT EXISTS $DB_NAME;" 2>/dev/null

echo "Running the schema script to set up the database..."

mysql  -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" "$DB_NAME" < schema.sql 2>/dev/null

echo "Verifying the database schema..."
mysql  -u "$MYSQL_USER" -p"$MYSQL_PASSWORD" -e "USE $DB_NAME; SHOW TABLES;" 2>/dev/null

echo "Database setup completed successfully!"
