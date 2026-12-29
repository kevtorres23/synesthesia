-- GRANTS:
GRANT SELECT, INSERT, DELETE ON public.wishlist_item
    TO authenticated;

CREATE POLICY "Users can view their own wishlist items" ON
    public.wishlist_item
FOR SELECT TO authenticated
USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can create their own wishlist items" ON
    public.wishlist_item
FOR INSERT TO authenticated
WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can delete their own wishlist items" ON
    public.wishlist_item
FOR DELETE TO authenticated
USING (user_id = (SELECT auth.uid()));

-- Enforces that an album can only be added once per format to a user's wishlist.
ALTER TABLE public.wishlist_item
  ADD CONSTRAINT wishlist_item_user_album_format_key UNIQUE
    (user_id, album_id, format);