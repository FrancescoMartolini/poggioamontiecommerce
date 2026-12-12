-- Customer feedback shown in the shop: "New" badge and star rating.
-- rating is the average (0-5) and reviews the number of reviews; stars appear only when reviews > 0.
-- Apply with `npm run db:migrate` (remote) or `npm run db:migrate:local`.
ALTER TABLE products ADD COLUMN is_new  INTEGER NOT NULL DEFAULT 0;
ALTER TABLE products ADD COLUMN rating  REAL    NOT NULL DEFAULT 0;
ALTER TABLE products ADD COLUMN reviews INTEGER NOT NULL DEFAULT 0;
