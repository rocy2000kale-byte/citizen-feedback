# Citizen Feedback System - Backend

A comprehensive Spring Boot backend for managing citizen feedback and public service reports.

## Features

- **User Management**: Citizen and admin user roles with JWT authentication
- **Feedback System**: Multi-category feedback submission and management
- **Dashboard Analytics**: Real-time statistics and reporting
- **Category Management**: Flexible service categories with icons and colors
- **Statistics Tracking**: Comprehensive system metrics and performance indicators
- **RESTful API**: Clean, documented API endpoints
- **Database Views**: Optimized queries for common operations

## Technology Stack

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Data JPA**
- **Spring Security**
- **MySQL 8.0+**
- **JWT Authentication**
- **Lombok**
- **Maven**

## Prerequisites

- Java 17 or higher
- MySQL 8.0 or higher
- Maven 3.6+

## Database Setup

### 1. Create Database

```sql
CREATE DATABASE citizen_feedback CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Run Setup Script

Execute the `database/setup.sql` script to create tables and initial data:

```bash
mysql -u root -p citizen_feedback < database/setup.sql
```

### 3. Update Configuration

Modify `src/main/resources/application.properties` with your database credentials:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/citizen_feedback?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
spring.datasource.username=your_username
spring.datasource.password=your_password
```

## Running the Application

### 1. Build the Project

```bash
mvn clean install
```

### 2. Run the Application

```bash
mvn spring-boot:run
```

Or run the JAR file:

```bash
java -jar target/citizen-feedback-backend-1.0.0.jar
```

The application will start on `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh JWT token

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics
- `POST /api/dashboard/stats/update` - Update system statistics

### Feedback
- `GET /api/feedback` - List feedback (with pagination)
- `POST /api/feedback` - Submit new feedback
- `GET /api/feedback/{id}` - Get feedback details
- `PUT /api/feedback/{id}` - Update feedback
- `DELETE /api/feedback/{id}` - Delete feedback

### Categories
- `GET /api/categories` - List all categories
- `GET /api/categories/{id}` - Get category details
- `POST /api/categories` - Create new category (Admin only)
- `PUT /api/categories/{id}` - Update category (Admin only)
- `DELETE /api/categories/{id}` - Delete category (Admin only)

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - List users (Admin only)
- `PUT /api/users/{id}` - Update user (Admin only)

## Database Schema

### Users Table
- Basic user information (name, email, password)
- Role-based access control (CITIZEN, ADMIN)
- Location and contact details
- Audit timestamps

### Categories Table
- Service category definitions
- Icons and color codes for UI
- Display order for sorting
- Active/inactive status

### Feedback Table
- Feedback content and metadata
- Category and priority classification
- Status tracking (PENDING, IN_PROGRESS, RESOLVED, etc.)
- User association and anonymity options

### Statistics Table
- System-wide metrics
- Performance indicators
- Real-time dashboard data

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-based Access Control**: Different permissions for citizens and admins
- **Password Encryption**: BCrypt password hashing
- **CORS Configuration**: Configurable cross-origin resource sharing
- **Input Validation**: Comprehensive request validation

## Configuration

### JWT Settings
```properties
jwt.secret=your-secret-key-here
jwt.expiration=86400000
```

### CORS Settings
```properties
spring.web.cors.allowed-origins=http://localhost:3000
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
spring.web.cors.allowed-headers=*
```

### File Upload
```properties
spring.servlet.multipart.max-file-size=10MB
spring.servlet.multipart.max-request-size=10MB
```

## Development

### Project Structure
```
src/main/java/com/citizenfeedback/
├── config/          # Configuration classes
├── controller/      # REST controllers
├── dto/            # Data transfer objects
├── entity/         # JPA entities
├── repository/     # Data access layer
├── security/       # Security configuration
└── service/        # Business logic
```

### Adding New Features

1. **Entity**: Create JPA entity in `entity/` package
2. **Repository**: Create repository interface in `repository/` package
3. **Service**: Implement business logic in `service/` package
4. **Controller**: Create REST endpoints in `controller/` package
5. **DTO**: Create request/response objects in `dto/` package

## Testing

### Run Tests
```bash
mvn test
```

### Integration Tests
```bash
mvn test -Dtest=*IntegrationTest
```

## Deployment

### Production Build
```bash
mvn clean package -Pprod
```

### Docker Support
```bash
docker build -t citizen-feedback-backend .
docker run -p 8080:8080 citizen-feedback-backend
```

## Monitoring and Logging

- **Logging**: SLF4J with configurable log levels
- **Health Checks**: Built-in Spring Boot Actuator endpoints
- **Performance**: Database query optimization and indexing

## Troubleshooting

### Common Issues

1. **Database Connection**: Verify MySQL is running and credentials are correct
2. **Port Conflicts**: Ensure port 8080 is available
3. **JWT Issues**: Check secret key configuration
4. **CORS Errors**: Verify allowed origins in configuration

### Logs
Check application logs for detailed error information:
```bash
tail -f logs/application.log
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.
