SELECT * FROM pagination.users;

-- 1. Optional: Clear existing data to avoid duplicate key errors
TRUNCATE TABLE users;

-- 2. Change delimiter to create the procedure
DELIMITER $$

CREATE PROCEDURE insert_dummy_users()
BEGIN
    DECLARE i INT DEFAULT 1;
    
    -- Start a transaction for better performance
    START TRANSACTION;
    
    WHILE i <= 10000 DO
        INSERT INTO users (
            fname, 
            lname, 
            email, 
            mobile, 
            Country, 
            city, 
            state, 
            pincode, 
            image_path, 
            role, 
            is_active
        )
        VALUES (
            CONCAT('FirstName', i),
            CONCAT('LastName', i),
            CONCAT('user', i, '@example.com'), -- Ensures uniqueness
            CONCAT('999999', LPAD(i, 4, '0')), -- Unique mobile
            'USA',
            'New York',
            'NY',
            '10001',
            '/images/default.png',
            'ROLE_USER',
            TRUE
        );
        
        SET i = i + 1;
    END WHILE;
    
    COMMIT;
END$$

DELIMITER ;

-- 3. Execute the procedure
CALL insert_dummy_users();

-- 4. (Optional) Drop the procedure after use
DROP PROCEDURE IF EXISTS insert_dummy_users;