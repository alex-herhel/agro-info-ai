CREATE_REQUESTS_TABLE = """
CREATE TABLE IF NOT EXISTS requests (
    id INTEGER PRIMARY KEY,
    month TEXT NOT NULL,
    cookie_hash TEXT NOT NULL,
    ip_hash TEXT NOT NULL,
    usd REAL NOT NULL,
    day TEXT
)
"""

# Files made before the daily limit have no `day`. Their old rows get an empty one.
SELECT_HAS_DAY = "SELECT COUNT(*) FROM pragma_table_info('requests') WHERE name = 'day'"

ADD_DAY_COLUMN = "ALTER TABLE requests ADD COLUMN day TEXT"

# Takes the write lock at once, so two parallel requests cannot both see the last free place.
BEGIN_TRANSACTION = "BEGIN IMMEDIATE"

SELECT_REQUEST_COUNT = """
SELECT MAX(
    (SELECT COUNT(*) FROM requests WHERE cookie_hash = :cookie_hash AND month = :month),
    (SELECT COUNT(*) FROM requests WHERE ip_hash = :ip_hash AND month = :month)
)
"""

SELECT_MONTH_USD = "SELECT TOTAL(usd) FROM requests WHERE month = :month"

SELECT_DAY_USD = "SELECT TOTAL(usd) FROM requests WHERE day = :day"

INSERT_REQUEST = """
INSERT INTO requests (month, day, cookie_hash, ip_hash, usd)
VALUES (:month, :day, :cookie_hash, :ip_hash, :usd)
"""

UPDATE_REQUEST_USD = "UPDATE requests SET usd = :usd WHERE id = :id"

DELETE_REQUEST = "DELETE FROM requests WHERE id = :id"
