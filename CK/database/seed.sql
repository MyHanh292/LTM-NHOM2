USE upload_file;

-- XÓA DỮ LIỆU CŨ
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE document_tags;
TRUNCATE TABLE tags;
TRUNCATE TABLE documents;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- Sample seed data (if needed later)
-- Use this file to seed the database with test data
