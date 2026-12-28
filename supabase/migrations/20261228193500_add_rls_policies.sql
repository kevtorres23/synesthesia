GRANT
SELECT
    ON public.album TO anon,
    authenticated;

GRANT
SELECT
    ON public.track TO anon,
    authenticated;

GRANT
SELECT
    ON public.style TO anon,
    authenticated;

GRANT
SELECT
    ON public.album_style TO anon,
    authenticated;

CREATE POLICY "Anyone can view albums" ON public.album FOR
SELECT
    TO anon,
    authenticated USING (true);

CREATE POLICY "Anyone can view tracks" ON public.track FOR
SELECT
    TO anon,
    authenticated USING (true);

CREATE POLICY "Anyone can view styles" ON public.style FOR
SELECT
    TO anon,
    authenticated USING (true);

CREATE POLICY "Anyone can view album styles" ON public.album_style FOR
SELECT
    TO anon,
    authenticated USING (true);