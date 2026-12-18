# OxyWall Full-Stack Application

## Architecture
- **Frontend:** React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, React Router DOM 7 (`HashRouter`), Axios
- **Backend:** Java 17+, Spring Boot 3.3, Spring Security + JWT (`BCrypt`), Spring Data JPA, Flyway, Bean Validation, SpringDoc OpenAPI (Swagger)
- **Database:** MySQL 8 (`oxiwall_db`)

## 1. MySQL & Environment Configuration
1. Ensure MySQL 8 is running (`net start MySQL80`).
2. Copy `green-wall-backend/.env.example` to `green-wall-backend/.env` (or export OS environment variables):
   - `DB_URL=jdbc:mysql://localhost:3306/oxiwall_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC`
   - `DB_USERNAME=<your_mysql_user>`
   - `DB_PASSWORD=<your_mysql_password>`
   - `JWT_SECRET=<at_least_32_char_random_secret>`
   - `ADMIN_EMAIL=<initial_admin_email>`
   - `ADMIN_PASSWORD=<initial_admin_password>`
3. Flyway automatically creates `users`, `moss_products`, `bookings`, `services`, and `projects` tables in `oxiwall_db` on startup and seeds the 4 moss wall products without wiping existing data.
4. `AdminInitializer` securely hashes `ADMIN_PASSWORD` with BCrypt and creates the initial `ADMIN` user if it does not already exist.

## 2. Run Backend
```bash
cd green-wall-backend
mvn test
mvn spring-boot:run
```
- API Base URL: `http://localhost:8080/api`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

## 3. Run Frontend
```bash
npm install
npm run dev
```
- Frontend URL: `http://localhost:5173`
