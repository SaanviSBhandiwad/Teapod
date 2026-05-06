-- ============================================================
--   LIBRARY MANAGEMENT SYSTEM — Full SQL Project
--   Database: MySQL / PostgreSQL compatible
-- ============================================================

-- ============================================================
-- SECTION 1: DATABASE SETUP
-- ============================================================

CREATE DATABASE IF NOT EXISTS LibraryManagementSystem;
USE LibraryManagementSystem;

-- ============================================================
-- SECTION 2: TABLE SCHEMA DEFINITIONS
-- ============================================================

-- 1. Members Table
CREATE TABLE Members (
    member_id       INT PRIMARY KEY AUTO_INCREMENT,
    full_name       VARCHAR(100) NOT NULL,
    email           VARCHAR(100) UNIQUE NOT NULL,
    phone           VARCHAR(15),
    address         TEXT,
    membership_type ENUM('Student', 'Faculty', 'Public') NOT NULL,
    join_date       DATE NOT NULL DEFAULT (CURRENT_DATE),
    expiry_date     DATE NOT NULL,
    is_active       BOOLEAN DEFAULT TRUE
);

-- 2. Authors Table
CREATE TABLE Authors (
    author_id   INT PRIMARY KEY AUTO_INCREMENT,
    first_name  VARCHAR(50) NOT NULL,
    last_name   VARCHAR(50) NOT NULL,
    nationality VARCHAR(50),
    bio         TEXT
);

-- 3. Publishers Table
CREATE TABLE Publishers (
    publisher_id   INT PRIMARY KEY AUTO_INCREMENT,
    publisher_name VARCHAR(100) NOT NULL,
    city           VARCHAR(50),
    country        VARCHAR(50),
    website        VARCHAR(100)
);

-- 4. Categories Table
CREATE TABLE Categories (
    category_id   INT PRIMARY KEY AUTO_INCREMENT,
    category_name VARCHAR(50) UNIQUE NOT NULL,
    description   TEXT
);

-- 5. Books Table
CREATE TABLE Books (
    book_id        INT PRIMARY KEY AUTO_INCREMENT,
    isbn           VARCHAR(20) UNIQUE NOT NULL,
    title          VARCHAR(200) NOT NULL,
    author_id      INT NOT NULL,
    publisher_id   INT NOT NULL,
    category_id    INT NOT NULL,
    publish_year   YEAR,
    edition        VARCHAR(20),
    total_copies   INT NOT NULL DEFAULT 1,
    available_copies INT NOT NULL DEFAULT 1,
    shelf_location VARCHAR(20),
    FOREIGN KEY (author_id)    REFERENCES Authors(author_id),
    FOREIGN KEY (publisher_id) REFERENCES Publishers(publisher_id),
    FOREIGN KEY (category_id)  REFERENCES Categories(category_id),
    CHECK (available_copies >= 0),
    CHECK (available_copies <= total_copies)
);

-- 6. Librarians Table
CREATE TABLE Librarians (
    librarian_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name    VARCHAR(100) NOT NULL,
    email        VARCHAR(100) UNIQUE NOT NULL,
    phone        VARCHAR(15),
    hire_date    DATE NOT NULL,
    is_active    BOOLEAN DEFAULT TRUE
);

-- 7. Transactions (Borrow / Return) Table
CREATE TABLE Transactions (
    transaction_id   INT PRIMARY KEY AUTO_INCREMENT,
    member_id        INT NOT NULL,
    book_id          INT NOT NULL,
    librarian_id     INT NOT NULL,
    borrow_date      DATE NOT NULL DEFAULT (CURRENT_DATE),
    due_date         DATE NOT NULL,
    return_date      DATE,
    status           ENUM('Borrowed', 'Returned', 'Overdue') DEFAULT 'Borrowed',
    FOREIGN KEY (member_id)    REFERENCES Members(member_id),
    FOREIGN KEY (book_id)      REFERENCES Books(book_id),
    FOREIGN KEY (librarian_id) REFERENCES Librarians(librarian_id)
);

-- 8. Fines Table
CREATE TABLE Fines (
    fine_id        INT PRIMARY KEY AUTO_INCREMENT,
    transaction_id INT NOT NULL UNIQUE,
    overdue_days   INT NOT NULL,
    fine_amount    DECIMAL(8,2) NOT NULL,
    paid_status    ENUM('Paid', 'Unpaid') DEFAULT 'Unpaid',
    paid_date      DATE,
    FOREIGN KEY (transaction_id) REFERENCES Transactions(transaction_id)
);

-- 9. Reservations Table
CREATE TABLE Reservations (
    reservation_id   INT PRIMARY KEY AUTO_INCREMENT,
    member_id        INT NOT NULL,
    book_id          INT NOT NULL,
    reservation_date DATE NOT NULL DEFAULT (CURRENT_DATE),
    expiry_date      DATE NOT NULL,
    status           ENUM('Pending', 'Fulfilled', 'Cancelled', 'Expired') DEFAULT 'Pending',
    FOREIGN KEY (member_id) REFERENCES Members(member_id),
    FOREIGN KEY (book_id)   REFERENCES Books(book_id)
);


-- ============================================================
-- SECTION 3: SAMPLE DATA INSERTION
-- ============================================================

INSERT INTO Authors (first_name, last_name, nationality, bio) VALUES
('George',    'Orwell',        'British',   'Author of dystopian fiction'),
('J.K.',      'Rowling',       'British',   'Author of the Harry Potter series'),
('Abraham',   'Silberschatz',  'American',  'Database Systems expert and textbook author'),
('Raghu',     'Ramakrishnan',  'American',  'Co-author of Database Management Systems'),
('Mark',      'Twain',         'American',  'Author of classic American literature'),
('Yuval',     'Harari',        'Israeli',   'Historian and author of Sapiens');

INSERT INTO Publishers (publisher_name, city, country, website) VALUES
('Secker & Warburg',   'London',    'UK',      'www.randomhouse.co.uk'),
('Bloomsbury',         'London',    'UK',      'www.bloomsbury.com'),
('McGraw-Hill',        'New York',  'USA',     'www.mheducation.com'),
('Harper & Brothers',  'New York',  'USA',     'www.harpercollins.com'),
('Harper Perennial',   'New York',  'USA',     'www.harperperennial.com');

INSERT INTO Categories (category_name, description) VALUES
('Fiction',          'Literary and genre fiction'),
('Science Fiction',  'Speculative and futuristic fiction'),
('Computer Science', 'Programming, algorithms, databases'),
('History',          'World and regional history'),
('Biography',        'Life stories of notable people'),
('Self-Help',        'Personal development books');

INSERT INTO Books (isbn, title, author_id, publisher_id, category_id, publish_year, edition, total_copies, available_copies, shelf_location) VALUES
('978-0451524935', '1984',                               1, 1, 2, 1949, '1st', 5, 3, 'A-01'),
('978-0439708180', 'Harry Potter and the Sorcerer Stone', 2, 2, 1, 1997, '1st', 4, 2, 'B-03'),
('978-0073523323', 'Database System Concepts',            3, 3, 3, 2019, '7th', 6, 4, 'C-05'),
('978-0072465631', 'Database Management Systems',         4, 3, 3, 2002, '3rd', 3, 3, 'C-06'),
('978-0486280615', 'The Adventures of Tom Sawyer',        5, 4, 1, 1876, '1st', 2, 2, 'A-04'),
('978-0062316110', 'Sapiens: A Brief History',            6, 5, 4, 2011, '1st', 4, 1, 'D-02');

INSERT INTO Members (full_name, email, phone, address, membership_type, join_date, expiry_date) VALUES
('Aditya Sharma',  'aditya@gmail.com',   '9876543210', 'Koramangala, Bangalore', 'Student', '2024-01-10', '2025-01-10'),
('Priya Mehta',    'priya@gmail.com',    '9123456780', 'Indiranagar, Bangalore', 'Faculty', '2023-06-01', '2025-06-01'),
('Rahul Verma',    'rahul@gmail.com',    '9988776655', 'Whitefield, Bangalore',  'Public',  '2024-03-15', '2025-03-15'),
('Sneha Iyer',     'sneha@gmail.com',    '9871122334', 'HSR Layout, Bangalore',  'Student', '2024-05-01', '2025-05-01'),
('Karan Patel',    'karan@gmail.com',    '9090909090', 'MG Road, Bangalore',     'Faculty', '2023-09-20', '2025-09-20');

INSERT INTO Librarians (full_name, email, phone, hire_date) VALUES
('Meena Kulkarni', 'meena@library.com', '9001234567', '2018-04-01'),
('Ravi Nair',      'ravi@library.com',  '9007654321', '2020-08-15');

INSERT INTO Transactions (member_id, book_id, librarian_id, borrow_date, due_date, return_date, status) VALUES
(1, 1, 1, '2024-11-01', '2024-11-15', '2024-11-13', 'Returned'),
(2, 3, 1, '2024-11-05', '2024-11-19', '2024-11-25', 'Returned'),  -- Overdue return
(3, 6, 2, '2024-11-10', '2024-11-24', NULL,          'Borrowed'),
(4, 2, 2, '2024-11-12', '2024-11-26', NULL,          'Borrowed'),
(5, 4, 1, '2024-10-01', '2024-10-15', NULL,          'Overdue'),
(1, 5, 1, '2024-11-20', '2024-12-04', '2024-12-01', 'Returned');

INSERT INTO Fines (transaction_id, overdue_days, fine_amount, paid_status, paid_date) VALUES
(2, 6, 30.00, 'Paid',   '2024-11-26'),  -- Priya returned late
(5, 30, 150.00, 'Unpaid', NULL);         -- Karan's overdue fine

INSERT INTO Reservations (member_id, book_id, reservation_date, expiry_date, status) VALUES
(1, 3, '2024-11-28', '2024-12-05', 'Pending'),
(3, 2, '2024-11-25', '2024-12-02', 'Pending'),
(2, 6, '2024-11-10', '2024-11-17', 'Expired');


-- ============================================================
-- SECTION 4: SQL QUERIES
-- ============================================================

-- ── Q1: List all available books with author and category ──
SELECT
    b.book_id,
    b.title,
    CONCAT(a.first_name, ' ', a.last_name) AS author,
    c.category_name,
    b.available_copies,
    b.shelf_location
FROM Books b
JOIN Authors     a ON b.author_id    = a.author_id
JOIN Categories  c ON b.category_id  = c.category_id
WHERE b.available_copies > 0
ORDER BY b.title;

-- ── Q2: List all currently borrowed books (not returned) ──
SELECT
    t.transaction_id,
    m.full_name   AS member_name,
    b.title       AS book_title,
    t.borrow_date,
    t.due_date,
    t.status
FROM Transactions t
JOIN Members m ON t.member_id = m.member_id
JOIN Books   b ON t.book_id   = b.book_id
WHERE t.return_date IS NULL
ORDER BY t.due_date;

-- ── Q3: Find all overdue books and compute days overdue ──
SELECT
    m.full_name          AS member_name,
    m.phone,
    b.title              AS book_title,
    t.due_date,
    DATEDIFF(CURRENT_DATE, t.due_date) AS days_overdue
FROM Transactions t
JOIN Members m ON t.member_id = m.member_id
JOIN Books   b ON t.book_id   = b.book_id
WHERE t.return_date IS NULL
  AND t.due_date < CURRENT_DATE
ORDER BY days_overdue DESC;

-- ── Q4: Total fines collected vs outstanding ──
SELECT
    paid_status,
    COUNT(*)           AS total_records,
    SUM(fine_amount)   AS total_amount
FROM Fines
GROUP BY paid_status;

-- ── Q5: Member borrow history with fine details ──
SELECT
    m.full_name      AS member,
    b.title          AS book,
    t.borrow_date,
    t.return_date,
    t.status,
    COALESCE(f.fine_amount, 0) AS fine,
    COALESCE(f.paid_status, 'N/A') AS fine_status
FROM Transactions t
JOIN Members m ON t.member_id = m.member_id
JOIN Books   b ON t.book_id   = b.book_id
LEFT JOIN Fines f ON t.transaction_id = f.transaction_id
ORDER BY m.full_name, t.borrow_date;

-- ── Q6: Most borrowed books (popularity ranking) ──
SELECT
    b.title,
    CONCAT(a.first_name, ' ', a.last_name) AS author,
    COUNT(t.transaction_id) AS times_borrowed
FROM Transactions t
JOIN Books   b ON t.book_id   = b.book_id
JOIN Authors a ON b.author_id = a.author_id
GROUP BY b.book_id, b.title, a.first_name, a.last_name
ORDER BY times_borrowed DESC;

-- ── Q7: Members who have never borrowed a book ──
SELECT
    m.member_id,
    m.full_name,
    m.membership_type,
    m.join_date
FROM Members m
LEFT JOIN Transactions t ON m.member_id = t.member_id
WHERE t.transaction_id IS NULL;

-- ── Q8: Books with low availability (less than 2 copies left) ──
SELECT
    title,
    total_copies,
    available_copies,
    (total_copies - available_copies) AS copies_out
FROM Books
WHERE available_copies < 2
ORDER BY available_copies;

-- ── Q9: Category-wise book count and availability ──
SELECT
    c.category_name,
    COUNT(b.book_id)        AS total_books,
    SUM(b.total_copies)     AS total_copies,
    SUM(b.available_copies) AS available_copies
FROM Categories c
LEFT JOIN Books b ON c.category_id = b.category_id
GROUP BY c.category_name
ORDER BY total_books DESC;

-- ── Q10: Active reservations with book and member details ──
SELECT
    r.reservation_id,
    m.full_name  AS member,
    b.title      AS book,
    r.reservation_date,
    r.expiry_date,
    r.status
FROM Reservations r
JOIN Members m ON r.member_id = m.member_id
JOIN Books   b ON r.book_id   = b.book_id
WHERE r.status = 'Pending'
ORDER BY r.reservation_date;

-- ── Q11: Librarian activity report (transactions handled) ──
SELECT
    l.full_name          AS librarian,
    COUNT(t.transaction_id) AS transactions_handled,
    SUM(CASE WHEN t.status = 'Returned' THEN 1 ELSE 0 END) AS returned,
    SUM(CASE WHEN t.status = 'Borrowed' THEN 1 ELSE 0 END) AS active_borrows,
    SUM(CASE WHEN t.status = 'Overdue'  THEN 1 ELSE 0 END) AS overdue_handled
FROM Librarians l
LEFT JOIN Transactions t ON l.librarian_id = t.librarian_id
GROUP BY l.librarian_id, l.full_name;

-- ── Q12: Members with unpaid fines ──
SELECT
    m.full_name,
    m.email,
    m.phone,
    b.title        AS book,
    f.overdue_days,
    f.fine_amount
FROM Fines f
JOIN Transactions t ON f.transaction_id = t.transaction_id
JOIN Members      m ON t.member_id      = m.member_id
JOIN Books        b ON t.book_id        = b.book_id
WHERE f.paid_status = 'Unpaid'
ORDER BY f.fine_amount DESC;


-- ============================================================
-- SECTION 5: VIEWS
-- ============================================================

-- View 1: Full book catalog
CREATE OR REPLACE VIEW vw_BookCatalog AS
SELECT
    b.book_id,
    b.isbn,
    b.title,
    CONCAT(a.first_name, ' ', a.last_name) AS author,
    p.publisher_name,
    c.category_name,
    b.publish_year,
    b.edition,
    b.total_copies,
    b.available_copies,
    b.shelf_location
FROM Books b
JOIN Authors    a ON b.author_id    = a.author_id
JOIN Publishers p ON b.publisher_id = p.publisher_id
JOIN Categories c ON b.category_id  = c.category_id;

-- View 2: Overdue transactions
CREATE OR REPLACE VIEW vw_OverdueBooks AS
SELECT
    t.transaction_id,
    m.full_name  AS member,
    m.phone,
    m.email,
    b.title      AS book,
    t.due_date,
    DATEDIFF(CURRENT_DATE, t.due_date) AS days_overdue,
    DATEDIFF(CURRENT_DATE, t.due_date) * 5 AS estimated_fine
FROM Transactions t
JOIN Members m ON t.member_id = m.member_id
JOIN Books   b ON t.book_id   = b.book_id
WHERE t.return_date IS NULL AND t.due_date < CURRENT_DATE;

-- View 3: Member dashboard
CREATE OR REPLACE VIEW vw_MemberSummary AS
SELECT
    m.member_id,
    m.full_name,
    m.membership_type,
    COUNT(DISTINCT t.transaction_id)                              AS total_borrows,
    SUM(CASE WHEN t.return_date IS NULL THEN 1 ELSE 0 END)       AS active_borrows,
    COALESCE(SUM(f.fine_amount), 0)                              AS total_fines,
    COALESCE(SUM(CASE WHEN f.paid_status='Unpaid' THEN f.fine_amount END), 0) AS unpaid_fines
FROM Members m
LEFT JOIN Transactions t ON m.member_id      = t.member_id
LEFT JOIN Fines        f ON t.transaction_id = f.transaction_id
GROUP BY m.member_id, m.full_name, m.membership_type;


-- ============================================================
-- SECTION 6: STORED PROCEDURES
-- ============================================================

DELIMITER $$

-- Procedure 1: Borrow a Book
CREATE PROCEDURE sp_BorrowBook(
    IN p_member_id    INT,
    IN p_book_id      INT,
    IN p_librarian_id INT,
    IN p_due_date     DATE
)
BEGIN
    DECLARE v_available INT;

    SELECT available_copies INTO v_available
    FROM Books WHERE book_id = p_book_id;

    IF v_available <= 0 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'No copies available for borrowing.';
    ELSE
        INSERT INTO Transactions (member_id, book_id, librarian_id, borrow_date, due_date, status)
        VALUES (p_member_id, p_book_id, p_librarian_id, CURRENT_DATE, p_due_date, 'Borrowed');

        UPDATE Books
        SET available_copies = available_copies - 1
        WHERE book_id = p_book_id;
    END IF;
END$$

-- Procedure 2: Return a Book & auto-calculate fine
CREATE PROCEDURE sp_ReturnBook(
    IN p_transaction_id INT
)
BEGIN
    DECLARE v_due_date    DATE;
    DECLARE v_book_id     INT;
    DECLARE v_overdue     INT;
    DECLARE v_fine        DECIMAL(8,2);

    SELECT due_date, book_id INTO v_due_date, v_book_id
    FROM Transactions WHERE transaction_id = p_transaction_id;

    SET v_overdue = GREATEST(0, DATEDIFF(CURRENT_DATE, v_due_date));

    UPDATE Transactions
    SET return_date = CURRENT_DATE,
        status      = IF(v_overdue > 0, 'Overdue', 'Returned')
    WHERE transaction_id = p_transaction_id;

    UPDATE Books
    SET available_copies = available_copies + 1
    WHERE book_id = v_book_id;

    IF v_overdue > 0 THEN
        SET v_fine = v_overdue * 5.00;
        INSERT INTO Fines (transaction_id, overdue_days, fine_amount, paid_status)
        VALUES (p_transaction_id, v_overdue, v_fine, 'Unpaid');
    END IF;
END$$

DELIMITER ;


-- ============================================================
-- SECTION 7: TRIGGERS
-- ============================================================

DELIMITER $$

-- Trigger 1: Prevent borrowing if member is inactive
CREATE TRIGGER trg_CheckMemberActive
BEFORE INSERT ON Transactions
FOR EACH ROW
BEGIN
    DECLARE v_active BOOLEAN;
    SELECT is_active INTO v_active FROM Members WHERE member_id = NEW.member_id;
    IF NOT v_active THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Cannot borrow: Member account is inactive.';
    END IF;
END$$

-- Trigger 2: Auto-update transaction status to 'Overdue' on update
CREATE TRIGGER trg_AutoMarkOverdue
BEFORE UPDATE ON Transactions
FOR EACH ROW
BEGIN
    IF NEW.return_date IS NULL AND NEW.due_date < CURRENT_DATE THEN
        SET NEW.status = 'Overdue';
    END IF;
END$$

DELIMITER ;


-- ============================================================
-- SECTION 8: INDEXES (for performance)
-- ============================================================

CREATE INDEX idx_books_author    ON Books(author_id);
CREATE INDEX idx_books_category  ON Books(category_id);
CREATE INDEX idx_trans_member    ON Transactions(member_id);
CREATE INDEX idx_trans_book      ON Transactions(book_id);
CREATE INDEX idx_trans_status    ON Transactions(status);
CREATE INDEX idx_fines_paid      ON Fines(paid_status);
CREATE INDEX idx_reserv_member   ON Reservations(member_id);
CREATE INDEX idx_reserv_status   ON Reservations(status);

-- ============================================================
-- END OF LIBRARY MANAGEMENT SYSTEM SQL PROJECT
-- ============================================================
