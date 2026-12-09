ALTER TABLE income
  ADD COLUMN sales_channel text
  CONSTRAINT income_sales_channel_check CHECK (sales_channel IN ('online', 'store'));
