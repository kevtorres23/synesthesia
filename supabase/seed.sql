-- Sample catalog for local development, based on frontend/src/data/albums.ts.
-- Runs after the migrations on every `supabase db reset`.
--
-- Rows are linked by name/title instead of hardcoded ids, because the database
-- generates the ids. The LEFT JOINs are deliberate: a misspelled name produces a
-- NULL id, which fails the NOT NULL constraint instead of silently skipping the row.

-- Genres and styles are not here: the necessary_data migration inserts them,
-- because production needs them too.

-- cover_path is the file's path inside a Storage bucket (not created yet).
INSERT INTO
    public.album (
        title,
        artist,
        year,
        genre_id,
        price_cents,
        compare_at_price_cents,
        cover_path,
        description
    )
SELECT
    v.title,
    v.artist,
    v.year,
    g.id,
    v.price_cents,
    v.compare_at_price_cents,
    v.cover_path,
    v.description
FROM
    (
        VALUES
            ('The Burst', 'Vela Marlowe', 2021, 'Rock', 2799, NULL, 'the-burst.jpg',
             'Vela Marlowe''s loudest record yet: fuzzed-out guitars, live drums tracked in one room and choruses built for festival crowds.'),
            ('purple light', 'Night Arcade', 2019, 'Electro', 2999, 3499, 'purple-light.jpg',
             'Night Arcade''s debut is a late-night drive through neon city lights: warm analog synths, pulsing drum machines and dreamy vocals. Pressed on 180g violet vinyl with a printed inner sleeve.'),
            ('Grown Up', 'Juno Halberg', 2023, 'Pop', 2499, NULL, 'grown-up.jpg',
             'A bittersweet coming-of-age record about leaving home, with bright pop hooks over honest, diary-like lyrics.'),
            ('Advent', 'Lumen Tides', 2018, 'Jazz', 3299, 3899, 'advent.jpg',
             'A quartet recorded live to tape over two winter nights: long modal improvisations, brushed drums and a warm upright bass.'),
            ('horizon', 'Sienna Kade', 2020, 'Pop', 2599, NULL, 'horizon.jpg',
             'Hazy guitars and layered vocals that sound like the last hour of a summer day. Sienna Kade''s most intimate record.'),
            ('KICK IT!!!', 'Oskar Wren', 2024, 'Electro', 2299, NULL, 'kick-it.jpg',
             'Peak-time house built for the dancefloor: chopped vocals, rolling basslines and a kick drum that never lets up.'),
            ('not done yet', 'LUCAS', 2015, 'Hip Hop', 2299, NULL, 'not-done-yet.jpg',
             'A thought-provoking album that immerses listeners into mature, socially relevant topics like capitalism, injustice, and global hunger.')
    ) AS v (title, artist, year, genre, price_cents, compare_at_price_cents, cover_path, description)
    LEFT JOIN public.genre AS g ON g.name = v.genre;

INSERT INTO
    public.album_style (album_id, style_id)
SELECT
    a.id,
    s.id
FROM
    (
        VALUES
            ('The Burst', 'Rock'),
            ('The Burst', 'Indie'),
            ('The Burst', 'Loud'),
            ('purple light', 'Electronic'),
            ('purple light', 'Synthwave'),
            ('Grown Up', 'Pop'),
            ('Grown Up', 'Singer-songwriter'),
            ('Grown Up', 'Introspective'),
            ('Advent', 'Jazz'),
            ('Advent', 'Modal'),
            ('horizon', 'Pop'),
            ('horizon', 'Dream pop'),
            ('KICK IT!!!', 'Electronic'),
            ('KICK IT!!!', 'House'),
            ('not done yet', 'Existential'),
            ('not done yet', 'Alternative')
    ) AS v (album, style)
    LEFT JOIN public.album AS a ON a.title = v.album
    LEFT JOIN public.style AS s ON s.name = v.style;

INSERT INTO
    public.track (album_id, position, title, duration_seconds)
SELECT
    a.id,
    v.position,
    v.title,
    v.duration_seconds
FROM
    (
        VALUES
            ('The Burst', 1, 'Fuse', 201),
            ('The Burst', 2, 'The Burst', 242),
            ('The Burst', 3, 'Paper Planes', 227),
            ('The Burst', 4, 'Undertow', 255),
            ('The Burst', 5, 'Glass Jaw', 189),
            ('The Burst', 6, 'Wildfire Season', 301),
            ('The Burst', 7, 'Last Light', 278),

            ('purple light', 1, 'Neon Drive', 252),
            ('purple light', 2, 'purple light', 228),
            ('purple light', 3, 'Afterglow', 271),
            ('purple light', 4, 'Static Hearts', 237),
            ('purple light', 5, 'Midnight Arcade', 245),
            ('purple light', 6, 'Chrome Skyline', 232),
            ('purple light', 7, 'Tape Decay', 260),
            ('purple light', 8, 'Overdrive', 241),
            ('purple light', 9, 'Signal Lost', 224),
            ('purple light', 10, 'Sunrise on Route 9', 270),

            ('Grown Up', 1, 'Moving Boxes', 192),
            ('Grown Up', 2, 'Grown Up', 214),
            ('Grown Up', 3, 'Kitchen Lights', 178),
            ('Grown Up', 4, 'Twenty-Two', 221),
            ('Grown Up', 5, 'Call Your Mother', 206),
            ('Grown Up', 6, 'Sunday Again', 243),

            ('Advent', 1, 'First Candle', 402),
            ('Advent', 2, 'Advent', 495),
            ('Advent', 3, 'Snowfall Blues', 337),
            ('Advent', 4, 'Lantern', 424),
            ('Advent', 5, 'Still Water', 561),

            ('horizon', 1, 'Coastline', 229),
            ('horizon', 2, 'horizon', 251),
            ('horizon', 3, 'Golden Hour', 216),
            ('horizon', 4, 'Salt', 182),
            ('horizon', 5, 'Drift', 267),
            ('horizon', 6, 'Lighthouse', 235),
            ('horizon', 7, 'Tides', 308),

            ('KICK IT!!!', 1, 'Warm Up', 270),
            ('KICK IT!!!', 2, 'KICK IT!!!', 312),
            ('KICK IT!!!', 3, 'Strobe', 363),
            ('KICK IT!!!', 4, 'Bassline Theory', 344),
            ('KICK IT!!!', 5, '4AM', 387),
            ('KICK IT!!!', 6, 'Afterparty', 319),

            ('not done yet', 1, 'Price Tag Soul', 201),
            ('not done yet', 2, 'Empty Plates', 234),
            ('not done yet', 3, 'Boardroom Prayers', 218),
            ('not done yet', 4, 'Whose Justice', 252),
            ('not done yet', 5, 'Breadline', 187),
            ('not done yet', 6, 'not done yet', 276)
    ) AS v (album, position, title, duration_seconds)
    LEFT JOIN public.album AS a ON a.title = v.album;
