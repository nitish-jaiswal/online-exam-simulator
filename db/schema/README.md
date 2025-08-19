# Database Setup Instructions

Follow these instructions to run the setup-db.sh script, which sets up the online_exam database in MySQL.

## Prerequisites

The following prerequisites are neccessary for running the script:

- MySQL server installed and running. 
- To install MySQL Server:
```
brew update
brew install mysql
brew services start mysql
```
   
- Access to the MySQL root or another user with the necessary privileges to create and drop databases.

## Running the Setup Script

Follow these steps to set up the online_exam database:

### 1. Clone the Repository 

```
git clone git@gitlab.feicore.io:SKarnavat/online_exam_simulation.git
cd online_exam_simulation/db/schema
```

### 2. Make the Script Executable

```
chmod +x setup-db.sh
```

### 3. Run the Script 

```
./setup-db.sh
```

### 4. Provide MySQL Credentials

The script will prompt you for the MySQL credentials:
- MySQL username: Enter your MySQL username (e.g., root).
- MySQL password: Enter your MySQL password. The password input will be hidden.

### 5. Script Execution Details

- The script checks if the online_exam database already exists.
- If the database exists, it will be dropped and recreated.
- The script will then create the database if it does not already exist.
- Finally, the schema.sql file will be used to set up the database structure.

### 6. Verify Setup

Once the script has completed, you should see the message:
Database setup completed successfully!

You can verify that the database has been created successfully by logging into MySQL and listing the tables in the online_exam database:

```
mysql -u <your-username> -p
USE online_exam;
SHOW TABLES;
```


## Alternative Option

### Open the Terminal and Run this Command

```
mysql -u <your_username> -p < schema.sql
```