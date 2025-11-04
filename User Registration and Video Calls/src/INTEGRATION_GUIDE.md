# YogaFlow Live - Spring Boot Integration Guide

## Overview

YogaFlow Live is a comprehensive yoga and fitness platform with **live video calling capabilities** as its core differentiator. This guide explains how to integrate the React frontend with a Spring Boot backend using MySQL.

## 🎯 What Makes This Platform Unique

### Live Video Call Integration
The platform's standout feature is **integrated live video sessions** for yoga and fitness classes:

- **Real-time Video Communication**: Users join live classes through WebRTC-based video calls
- **Unique Meeting Links**: Each class automatically generates a unique video call link
- **Interactive Features**: Video, audio, screen sharing, chat, and participant management
- **Seamless Integration**: Video calls are embedded directly in the platform (not external links)
- **Multi-role Support**: Different experiences for students, trainers, and admins

### Video Call Technology Stack Options

For production implementation, you can use:

1. **WebRTC with Mediasoup/Janus** (Self-hosted)
2. **Agora.io** (Recommended for production)
3. **Twilio Video**
4. **Jitsi Meet API**
5. **Zoom SDK**

## 📁 Project Structure

```
/
├── App.tsx                      # Main application entry
├── components/
│   ├── AuthPage.tsx            # Login/Signup (FR-1, FR-2, FR-3)
│   ├── Dashboard.tsx           # User dashboard
│   ├── VideoCall.tsx           # 🎥 Live video call interface (FR-18-22)
│   ├── ClassSchedule.tsx       # Class booking (FR-6, FR-7, FR-8)
│   ├── UserProfile.tsx         # Profile management (FR-5)
│   ├── TrainerDashboard.tsx    # Trainer portal (FR-9)
│   ├── AdminDashboard.tsx      # Admin panel (FR-10, FR-15)
│   ├── Blog.tsx                # Content/Community (FR-13, FR-14)
│   ├── Payments.tsx            # Payments/Subscriptions (FR-11, FR-12)
│   └── ContactForm.tsx         # Contact/Inquiry (FR-17)
```

## 🔗 Spring Boot Backend Integration

### Required Dependencies (pom.xml)

```xml
<dependencies>
    <!-- Spring Boot Starters -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-data-jpa</artifactId>
    </dependency>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-security</artifactId>
    </dependency>
    
    <!-- MySQL -->
    <dependency>
        <groupId>mysql</groupId>
        <artifactId>mysql-connector-java</artifactId>
        <version>8.0.33</version>
    </dependency>
    
    <!-- JWT Authentication -->
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-api</artifactId>
        <version>0.11.5</version>
    </dependency>
    <dependency>
        <groupId>io.jsonwebtoken</groupId>
        <artifactId>jjwt-impl</artifactId>
        <version>0.11.5</version>
    </dependency>
    
    <!-- For Video Call Integration - Agora Example -->
    <dependency>
        <groupId>io.agora.rtc</groupId>
        <artifactId>agora-rtc-sdk</artifactId>
        <version>4.0.0</version>
    </dependency>
    
    <!-- Payment Integration - Stripe Example -->
    <dependency>
        <groupId>com.stripe</groupId>
        <artifactId>stripe-java</artifactId>
        <version>22.30.0</version>
    </dependency>
    
    <!-- Email Notifications -->
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-mail</artifactId>
    </dependency>
</dependencies>
```

### Database Configuration (application.properties)

```properties
# MySQL Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/yogaflow_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# JWT Configuration
jwt.secret=your-secret-key-here-make-it-long-and-secure
jwt.expiration=86400000

# Agora Video Configuration (Example)
agora.app.id=your-agora-app-id
agora.app.certificate=your-agora-certificate

# Stripe Payment Configuration
stripe.api.key=your-stripe-secret-key
stripe.publishable.key=your-stripe-publishable-key

# Email Configuration
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=your-email@gmail.com
spring.mail.password=your-app-password
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

## 📊 MySQL Database Schema

### Core Tables

```sql
-- Users Table (FR-1, FR-2, FR-3)
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    bio TEXT,
    fitness_level ENUM('BEGINNER', 'INTERMEDIATE', 'ADVANCED'),
    role ENUM('USER', 'TRAINER', 'ADMIN') DEFAULT 'USER',
    status ENUM('ACTIVE', 'INACTIVE', 'PENDING') DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
);

-- Classes Table (FR-6, FR-9)
CREATE TABLE classes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    trainer_id BIGINT NOT NULL,
    category ENUM('YOGA', 'FITNESS', 'MEDITATION'),
    level ENUM('BEGINNER', 'INTERMEDIATE', 'ADVANCED'),
    date DATE NOT NULL,
    time TIME NOT NULL,
    duration INT NOT NULL COMMENT 'Duration in minutes',
    price DECIMAL(10, 2) NOT NULL,
    max_participants INT NOT NULL,
    video_call_link VARCHAR(500) COMMENT 'Unique video call link (FR-20)',
    video_meeting_id VARCHAR(100) COMMENT 'Video platform meeting ID',
    status ENUM('SCHEDULED', 'LIVE', 'COMPLETED', 'CANCELLED') DEFAULT 'SCHEDULED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (trainer_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_date (date),
    INDEX idx_trainer (trainer_id),
    INDEX idx_status (status)
);

-- Bookings Table (FR-7, FR-8)
CREATE TABLE bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    class_id BIGINT NOT NULL,
    status ENUM('CONFIRMED', 'CANCELLED', 'COMPLETED') DEFAULT 'CONFIRMED',
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    cancellation_date TIMESTAMP NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_booking (user_id, class_id),
    INDEX idx_user (user_id),
    INDEX idx_class (class_id),
    INDEX idx_status (status)
);

-- Video Sessions Table (FR-18-22)
CREATE TABLE video_sessions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    class_id BIGINT NOT NULL,
    meeting_id VARCHAR(100) UNIQUE NOT NULL,
    access_token TEXT COMMENT 'Token for video platform authentication',
    channel_name VARCHAR(255) COMMENT 'Video channel/room name',
    host_token TEXT COMMENT 'Special token for trainer/host',
    start_time TIMESTAMP,
    end_time TIMESTAMP,
    duration INT COMMENT 'Actual duration in minutes',
    participant_count INT DEFAULT 0,
    recording_url VARCHAR(500),
    status ENUM('SCHEDULED', 'ACTIVE', 'ENDED') DEFAULT 'SCHEDULED',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
    INDEX idx_meeting (meeting_id),
    INDEX idx_class (class_id)
);

-- Video Participants Table (FR-22)
CREATE TABLE video_participants (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    session_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    join_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    leave_time TIMESTAMP NULL,
    duration INT COMMENT 'Participation duration in minutes',
    video_enabled BOOLEAN DEFAULT TRUE,
    audio_enabled BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (session_id) REFERENCES video_sessions(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_session (session_id),
    INDEX idx_user (user_id)
);

-- Subscriptions Table (FR-11)
CREATE TABLE subscriptions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    plan_type ENUM('BASIC', 'PREMIUM', 'UNLIMITED'),
    price DECIMAL(10, 2) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status ENUM('ACTIVE', 'CANCELLED', 'EXPIRED') DEFAULT 'ACTIVE',
    stripe_subscription_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_status (status)
);

-- Payments Table (FR-12)
CREATE TABLE payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    booking_id BIGINT NULL,
    subscription_id BIGINT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    payment_method VARCHAR(50),
    transaction_id VARCHAR(255) UNIQUE,
    stripe_payment_id VARCHAR(255),
    status ENUM('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED') DEFAULT 'PENDING',
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE SET NULL,
    FOREIGN KEY (subscription_id) REFERENCES subscriptions(id) ON DELETE SET NULL,
    INDEX idx_user (user_id),
    INDEX idx_transaction (transaction_id),
    INDEX idx_status (status)
);

-- Blog Articles Table (FR-13, FR-14)
CREATE TABLE articles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    excerpt TEXT,
    content TEXT NOT NULL,
    author_id BIGINT NOT NULL,
    category VARCHAR(50),
    read_time INT COMMENT 'Estimated read time in minutes',
    likes_count INT DEFAULT 0,
    comments_count INT DEFAULT 0,
    published_at TIMESTAMP,
    status ENUM('DRAFT', 'PUBLISHED') DEFAULT 'DRAFT',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_status (status),
    INDEX idx_category (category)
);

-- Notifications Table (FR-16)
CREATE TABLE notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    type ENUM('CLASS_REMINDER', 'BOOKING_CONFIRMATION', 'PAYMENT_SUCCESS', 'GENERAL'),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    related_class_id BIGINT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (related_class_id) REFERENCES classes(id) ON DELETE SET NULL,
    INDEX idx_user (user_id),
    INDEX idx_read (is_read)
);

-- Contact Inquiries Table (FR-17)
CREATE TABLE contact_inquiries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    status ENUM('NEW', 'IN_PROGRESS', 'RESOLVED') DEFAULT 'NEW',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_email (email)
);
```

## 🔌 API Endpoints

### Authentication (FR-1, FR-2, FR-3, FR-4)

```java
// AuthController.java
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    
    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody SignupRequest request) {
        // Validate unique email (FR-2)
        // Hash password
        // Create user
        // Return success
    }
    
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody LoginRequest request) {
        // Authenticate user (FR-3)
        // Generate JWT token (FR-4)
        // Return token and user info
    }
}
```

### Video Call Management (FR-18-22) ⭐ KEY FEATURE

```java
// VideoCallController.java
@RestController
@RequestMapping("/api/video")
public class VideoCallController {
    
    // Generate video call token for a class (FR-20, FR-21)
    @GetMapping("/classes/{classId}/token")
    public ResponseEntity<VideoTokenResponse> generateVideoToken(
        @PathVariable Long classId,
        @RequestHeader("Authorization") String token
    ) {
        // Verify user is booked for class or is trainer
        // Generate Agora/Twilio token
        // Create/update video session
        // Return token and meeting details
    }
    
    // Start video session (Trainer only) (FR-19)
    @PostMapping("/sessions/{classId}/start")
    public ResponseEntity<?> startVideoSession(@PathVariable Long classId) {
        // Verify user is trainer for this class
        // Initialize video session
        // Update class status to LIVE
        // Send notifications to all booked participants
    }
    
    // Join video session (FR-18)
    @PostMapping("/sessions/{sessionId}/join")
    public ResponseEntity<?> joinVideoSession(@PathVariable Long sessionId) {
        // Verify user access
        // Log participant join
        // Return session details
    }
    
    // End video session (FR-22)
    @PostMapping("/sessions/{sessionId}/end")
    public ResponseEntity<?> endVideoSession(@PathVariable Long sessionId) {
        // Update session end time
        // Calculate durations
        // Update class status to COMPLETED
    }
    
    // Track participant audio/video state (FR-22)
    @PutMapping("/participants/{participantId}/state")
    public ResponseEntity<?> updateParticipantState(
        @PathVariable Long participantId,
        @RequestBody ParticipantStateRequest request
    ) {
        // Update video/audio enabled state
    }
}
```

### Class Management (FR-6, FR-7, FR-8, FR-9)

```java
@RestController
@RequestMapping("/api/classes")
public class ClassController {
    
    @GetMapping
    public ResponseEntity<List<Class>> getClasses() {
        // Return upcoming classes (FR-6)
    }
    
    @PostMapping
    public ResponseEntity<Class> createClass(@RequestBody ClassRequest request) {
        // Create class (FR-9)
        // Generate unique video call link (FR-20)
    }
    
    @PostMapping("/{classId}/book")
    public ResponseEntity<?> bookClass(@PathVariable Long classId) {
        // Book class (FR-7)
        // Create booking and payment
    }
    
    @PutMapping("/bookings/{bookingId}/reschedule")
    public ResponseEntity<?> rescheduleBooking(@PathVariable Long bookingId) {
        // Reschedule booking (FR-8)
    }
    
    @DeleteMapping("/bookings/{bookingId}")
    public ResponseEntity<?> cancelBooking(@PathVariable Long bookingId) {
        // Cancel booking (FR-8)
    }
}
```

## 🎥 Video Call Implementation Example (Agora.io)

### Backend Service

```java
@Service
public class VideoCallService {
    
    @Value("${agora.app.id}")
    private String agoraAppId;
    
    @Value("${agora.app.certificate}")
    private String agoraCertificate;
    
    public VideoTokenResponse generateToken(Long classId, Long userId, boolean isHost) {
        Class classEntity = classRepository.findById(classId)
            .orElseThrow(() -> new ResourceNotFoundException("Class not found"));
        
        // Generate unique channel name
        String channelName = "class_" + classId + "_" + System.currentTimeMillis();
        
        // Generate Agora RTC token
        int uid = userId.intValue();
        int expirationTimeInSeconds = 3600; // 1 hour
        int role = isHost ? Role.ROLE_PUBLISHER : Role.ROLE_SUBSCRIBER;
        
        String token = RtcTokenBuilder.buildTokenWithUid(
            agoraAppId,
            agoraCertificate,
            channelName,
            uid,
            role,
            expirationTimeInSeconds
        );
        
        // Save or update video session
        VideoSession session = videoSessionRepository.findByClassId(classId)
            .orElse(new VideoSession());
        session.setClassId(classId);
        session.setChannelName(channelName);
        session.setAccessToken(token);
        session.setMeetingId(channelName);
        videoSessionRepository.save(session);
        
        return new VideoTokenResponse(token, channelName, agoraAppId);
    }
}
```

### Frontend Integration

Update the VideoCall component to use real video SDK:

```typescript
// Install: npm install agora-rtc-sdk-ng

import AgoraRTC from "agora-rtc-sdk-ng";

useEffect(() => {
  const initVideo = async () => {
    // Fetch token from backend
    const response = await fetch(`/api/video/classes/${classId}/token`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    const { token, channelName, appId } = await response.json();
    
    // Initialize Agora client
    const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });
    
    // Join channel
    await client.join(appId, channelName, token, userId);
    
    // Create and publish local tracks
    const localAudioTrack = await AgoraRTC.createMicrophoneAudioTrack();
    const localVideoTrack = await AgoraRTC.createCameraVideoTrack();
    await client.publish([localAudioTrack, localVideoTrack]);
    
    // Handle remote users
    client.on("user-published", async (user, mediaType) => {
      await client.subscribe(user, mediaType);
      // Display remote user video
    });
  };
  
  initVideo();
}, [classId]);
```

## 🔄 Frontend-Backend Communication

### API Service (React)

```typescript
// src/services/api.ts

const API_BASE_URL = 'http://localhost:8080/api';

// Authentication
export const signup = async (data: SignupData) => {
  const response = await fetch(`${API_BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const login = async (email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return response.json();
};

// Video Calls
export const getVideoToken = async (classId: string) => {
  const token = localStorage.getItem('authToken');
  const response = await fetch(`${API_BASE_URL}/video/classes/${classId}/token`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });
  return response.json();
};

// Classes
export const getClasses = async () => {
  const response = await fetch(`${API_BASE_URL}/classes`);
  return response.json();
};

export const bookClass = async (classId: string) => {
  const token = localStorage.getItem('authToken');
  const response = await fetch(`${API_BASE_URL}/classes/${classId}/book`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${token}` },
  });
  return response.json();
};
```

## 🚀 Deployment

### Frontend (React)
```bash
npm run build
# Deploy build folder to Netlify, Vercel, or AWS S3
```

### Backend (Spring Boot)
```bash
mvn clean package
java -jar target/yogaflow-api-1.0.0.jar
```

### Production Considerations

1. **Video Call**: Use Agora.io or Twilio for production-grade video
2. **Payment**: Integrate Stripe or PayPal
3. **Email**: Use SendGrid or AWS SES for notifications
4. **Security**: Enable HTTPS, CORS configuration, rate limiting
5. **Database**: Use connection pooling, indexing
6. **Scaling**: Consider microservices architecture for video service

## 📝 Environment Variables

Create `.env` file:

```env
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_AGORA_APP_ID=your-agora-app-id
```

## 🎯 Key Implementation Priority

1. ✅ Authentication & User Management
2. ✅ Class Scheduling & Booking
3. ⭐ **Video Call Integration** (Core Feature)
4. ✅ Payment Processing
5. ✅ Admin Dashboard
6. ✅ Notifications
7. ✅ Blog/Community

---

For questions or support, contact the development team.
