CREATE DATABASE IF NOT EXISTS todo_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE todo_db;

CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    text VARCHAR(255) NOT NULL,
    done BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SHOW TABLES;
DESCRIBE tasks;

INSERT INTO tasks (text, done)
SELECT seed.text, FALSE FROM (
  SELECT 'Изучить React Router' AS text
  UNION ALL SELECT 'Разобраться с REST API'
  UNION ALL SELECT 'Реализовать редактирование задачи'
) AS seed
WHERE NOT EXISTS (SELECT 1 FROM tasks);

SELECT * FROM tasks ORDER BY id;
