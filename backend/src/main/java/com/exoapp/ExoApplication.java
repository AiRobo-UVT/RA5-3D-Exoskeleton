package com.exoapp;

import com.exoapp.database.UserDBOp;
import com.exoapp.models.Role;
import com.exoapp.models.User;
import com.exoapp.services.UserService;
import org.mindrot.jbcrypt.BCrypt;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.beans.factory.annotation.Autowired;

import java.sql.SQLException;

// mvn spring-boot:run
@SpringBootApplication
public class ExoApplication {

//    @Autowired
//    private static UserService userService;

    public static void main(String[] args) {
        SpringApplication.run(ExoApplication.class, args);
    }
}




//public static void main(String[] args) {
//    // Example user credentials
//    String username = "alex_karev";
//    String password = "12345678";
//
//    // Hash the password
//    String hashedPassword = BCrypt.hashpw(password, BCrypt.gensalt());
//    System.out.println(hashedPassword);
//
//    // Create User object
//    User newUser = new User(username, hashedPassword, Role.ROLE_SUPERVISOR);
//
////    userService.registerUser(username, hashedPassword);
//
//    // Insert into database
//    UserDBOp userDBOp = new UserDBOp();
//    try {
//        userDBOp.insertUser(newUser);
//    } catch (SQLException e) {
//        throw new RuntimeException(e);
//    }
//}
//}
