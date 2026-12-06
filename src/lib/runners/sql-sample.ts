/** The sample shop every SQL lesson queries. Lessons can rely on these exact rows. */
export const SAMPLE_DB = `
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, joined TEXT);
INSERT INTO customers VALUES
  (1, 'Budi', 'Bandung', '2024-01-12'),
  (2, 'Siti', 'Jakarta', '2024-02-03'),
  (3, 'Andi', 'Surabaya', '2024-02-20'),
  (4, 'Rina', 'Jakarta', '2024-03-15'),
  (5, 'Dewi', 'Yogyakarta', '2024-04-01'),
  (6, 'Joko', 'Bandung', '2024-05-09'),
  (7, 'Maya', 'Medan', '2024-06-22'),
  (8, 'Tono', NULL, '2024-07-30');

CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT, price INTEGER, stock INTEGER);
INSERT INTO products VALUES
  (1, 'Kopi Susu', 'Minuman', 18000, 40),
  (2, 'Teh Manis', 'Minuman', 8000, 60),
  (3, 'Es Jeruk', 'Minuman', 10000, 0),
  (4, 'Nasi Goreng', 'Makanan', 25000, 20),
  (5, 'Mie Ayam', 'Makanan', 20000, 15),
  (6, 'Sate Ayam', 'Makanan', 30000, 10),
  (7, 'Pisang Goreng', 'Camilan', 12000, 30),
  (8, 'Martabak', 'Camilan', 35000, 5),
  (9, 'Roti Bakar', 'Camilan', 15000, 25),
  (10, 'Air Mineral', 'Minuman', 5000, 100);

CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), product_id INTEGER REFERENCES products(id), quantity INTEGER, order_date TEXT);
INSERT INTO orders VALUES
  (1, 1, 1, 2, '2024-08-01'),
  (2, 1, 4, 1, '2024-08-01'),
  (3, 2, 2, 3, '2024-08-02'),
  (4, 3, 6, 2, '2024-08-03'),
  (5, 4, 1, 1, '2024-08-03'),
  (6, 4, 8, 1, '2024-08-04'),
  (7, 5, 5, 2, '2024-08-05'),
  (8, 2, 7, 4, '2024-08-06'),
  (9, 6, 9, 2, '2024-08-07'),
  (10, 7, 1, 1, '2024-08-07'),
  (11, 1, 10, 5, '2024-08-08'),
  (12, 3, 4, 2, '2024-08-09'),
  (13, 5, 2, 1, '2024-08-10'),
  (14, 2, 4, 1, '2024-08-11'),
  (15, 6, 6, 3, '2024-08-12');
`;
