-- Reference data the app needs in every environment, including production.
-- Sample albums and tracks belong in supabase/seed.sql instead.
--
-- ON CONFLICT skips any name that already exists instead of failing.

INSERT INTO
    public.genre (name)
VALUES
    ('Pop'),
    ('Hip Hop'),
    ('Rock'),
    ('Jazz'),
    ('Electro')
ON CONFLICT (name) DO NOTHING;

INSERT INTO
    public.style (name)
VALUES
    ('Introspective'),
    ('Loud'),
    ('Existential'),
    ('Sadness'),
    ('Alternative'),
    ('Rock'),
    ('Indie'),
    ('Electronic'),
    ('Synthwave'),
    ('Pop'),
    ('Singer-songwriter'),
    ('Jazz'),
    ('Modal'),
    ('Dream pop'),
    ('House'),
    ('Synthpop'),
    ('Neo-Psychedelia')
ON CONFLICT (name) DO NOTHING;
