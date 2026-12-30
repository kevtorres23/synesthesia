-- Updates the album table to delete the genre column and replace it with a
-- genre_id one, since a new 'genre' table was created for a better schema design.
ALTER TABLE
    public.album DROP COLUMN genre,
ADD
    COLUMN genre_id bigint NOT NULL REFERENCES public.genre (id) ON UPDATE CASCADE ON DELETE RESTRICT,
ALTER COLUMN
    price_cents TYPE integer,
ALTER COLUMN
    compare_at_price_cents TYPE integer;

ALTER TABLE
    public.order_item
ALTER COLUMN
    unit_price_cents TYPE integer;

ALTER TABLE
    public.album_style
ADD
    CONSTRAINT album_style_album_id_style_id_key UNIQUE (album_id, style_id);