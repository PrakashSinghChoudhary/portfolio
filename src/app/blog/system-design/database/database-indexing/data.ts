export const date = "10 Dec 2026";

export const tableOfContent = [
  {
    num: "01",
    id: "how-b-tree-works",
    label: "How B-Tree Indexes Work",
  },
  {
    num: "02",
    id: "clustered-vs-non-clustered",
    label: "Clustered vs. Secondary Indexes",
  },
  {
    num: "03",
    id: "composite-indexes",
    label: "Composite Indexes & Leftmost Prefix",
  },
  {
    num: "04",
    id: "specialized-indexes",
    label: "Covering, Partial & Hash Indexes",
  },
  {
    num: "05",
    id: "when-indexes-hurt",
    label: "When Indexes Hurt (Write Cost & Gotchas)",
  },
  {
    num: "06",
    id: "checklist",
    label: "System Design Checklist",
  },
];

export const calloutReadWriteTradeoff = [
  {
    k: "SPEEDING UP READS COSTS WRITES & STORAGE",
    d: "An index is an extra sorted data structure maintained alongside your table. Reads jump from O(n) to O(log n), but every INSERT, UPDATE, and DELETE must now update both the table and every index on it.",
    bad: false,
    title: "CORE TRADE-OFF",
  },
];

export const calloutLeftmostPrefix = [
  {
    k: "THE LEFTMOST PREFIX RULE",
    d: "A composite index on (user_id, status, created_at) is sorted by user_id first, then status, then created_at—just like a phonebook sorted by (last_name, first_name). Filtering only by status skips the index completely!",
    bad: true,
    title: "COMMON PITFALL",
  },
];

export const breadcrumbs = [
  { link: "/blog", text: "Blog" },
  { link: "/blog/system-design/database/cap-theorem", text: "System Design • Database" },
  { link: "", text: "Database Indexing" },
];

export const basicIndexSqlCode = `-- 1. Without an index: PostgreSQL reads every page from disk (Seq Scan)
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'prakash@example.com';
-- Output: Seq Scan on users (cost=0.00..185420.00)  Execution Time: 842.15 ms

-- 2. Create a B-Tree index on the email column
CREATE INDEX idx_users_email ON users (email);

-- 3. With the index: jumps down 3-4 B-Tree levels straight to the row!
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'prakash@example.com';
-- Output: Index Scan using idx_users_email (cost=0.43..8.45)  Execution Time: 0.38 ms`;

export const compositeIndexSqlCode = `-- Composite index sorted by: user_id -> status -> created_at
CREATE INDEX idx_orders_user_status_date
ON orders (user_id, status, created_at);

-- ✅ Uses index (filters on leftmost column user_id)
SELECT * FROM orders WHERE user_id = 42;

-- ✅ Uses index cleanly (equality on user_id & status, range on created_at)
SELECT * FROM orders
WHERE user_id = 42 AND status = 'PAID' AND created_at >= '2026-01-01';

-- ❌ Cannot use this index! Leftmost column (user_id) is missing
SELECT * FROM orders WHERE status = 'PAID';`;

export const specializedIndexesCode = `-- 1. Covering Index (PostgreSQL): stores 'total' in the leaf node itself!
-- Enables an Index-Only Scan without ever fetching the main table heap
CREATE INDEX idx_orders_user_covering
ON orders (user_id) INCLUDE (status, total);

-- 2. Partial Index: index ONLY the hot 5% of pending orders, saving 95% RAM!
CREATE INDEX idx_orders_pending
ON orders (created_at)
WHERE status = 'PENDING';

-- 3. Hash Index: ultra-fast O(1) exact equality (=), no range queries (<, >)
CREATE INDEX idx_sessions_token_hash
ON sessions USING HASH (token);`;

export const indexGotchasCode = `-- ❌ GOTCHA: Wrapping an indexed column in a function disables the B-Tree index!
SELECT * FROM users WHERE LOWER(email) = 'prakash@example.com';
-- Output: Seq Scan on users (index skipped because tree stores raw email!)

-- ✅ FIX: Create an Expression Index matching the exact query expression
CREATE INDEX idx_users_lower_email ON users (LOWER(email));
-- Output: Index Scan using idx_users_lower_email`;
