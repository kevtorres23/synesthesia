-- Adds the rest of the genres users can pick on the Favorite Genres screen.
-- Names must match favoriteGenreOptions in frontend/src/data/favorite-genres.ts.
--
-- ON CONFLICT skips any name that already exists instead of failing.

INSERT INTO
    public.genre (name)
VALUES
    ('Alternative'),
    ('Ambient'),
    ('Blues'),
    ('Classical'),
    ('Folk'),
    ('Funk'),
    ('House'),
    ('Indie'),
    ('Latin'),
    ('Lo-fi'),
    ('Metal'),
    ('Punk'),
    ('R&B'),
    ('Reggae'),
    ('Soul'),
    ('Synthwave'),
    ('Techno')
ON CONFLICT (name) DO NOTHING;
