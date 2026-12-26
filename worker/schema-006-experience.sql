-- What every web request must now say about the customer: their experience, the largest event they have run, and where to see their work
ALTER TABLE bookings ADD COLUMN experience TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN scale TEXT NOT NULL DEFAULT '';
ALTER TABLE bookings ADD COLUMN portfolio TEXT NOT NULL DEFAULT '';
