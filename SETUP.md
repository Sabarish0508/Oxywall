# SETUP INSTRUCTIONS

## Before Running start-app.bat:

### 1. Configure MySQL Database Password
Edit: `green-wall-backend\src\main\resources\application.properties`

**Line 7:** Replace `YOUR_PASSWORD` with your actual MySQL root password:
```properties
spring.datasource.password=YOUR_PASSWORD
```

Examples:
- If your MySQL password is "admin123": `spring.datasource.password=admin123`
- If your MySQL has NO password (empty): `spring.datasource.password=`

### 2. Ensure MySQL is Running
- Start MySQL service: `net start MySQL80` (or your MySQL service name)
- Verify MySQL is accessible

### 3. Run the Application
Double-click `start-app.bat`

---

## Troubleshooting:

**Error: "Access denied for user 'root'@'localhost'"**
- Your password in application.properties is incorrect
- Check your MySQL password and update line 7

**If MySQL is not installed:**
The frontend will work in **Mock Mode** using LocalStorage.
Only the backend will fail, but the React app will function normally.
