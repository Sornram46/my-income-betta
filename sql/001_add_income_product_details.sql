ALTER TABLE income
  ADD COLUMN product_type text,
  ADD COLUMN quantity integer,
  ADD CONSTRAINT income_product_details_check CHECK (
    (product_type IS NULL AND quantity IS NULL)
    OR (
      product_type IS NOT NULL
      AND product_type IN ('betta', 'jar', 'fish_food', 'other')
      AND quantity IS NOT NULL
      AND quantity > 0
    )
  );
