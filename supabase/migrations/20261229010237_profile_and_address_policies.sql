-- GRANTS:
GRANT SELECT ON public.profile TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.shipping_address
    TO authenticated;

CREATE POLICY "Users can view their own profile" ON
    public.profile
FOR SELECT TO authenticated
USING (id = (SELECT auth.uid()));

CREATE POLICY "Users can view their own addresses" ON
    public.shipping_address
FOR SELECT TO authenticated
USING (user_id = (SELECT auth.uid()));

-- UPDATE queries use both 'USING' and 'WITH CHECK' statements so that it applies
-- to both current and new rows.
CREATE POLICY "Users can update their own addresses" ON
    public.shipping_address
FOR UPDATE TO authenticated
USING (user_id = (SELECT auth.uid()))
WITH CHECK (user_id = (SELECT auth.uid()));

-- WITH CHECK is for INSERT queries, since USING filters row that already exist.
CREATE POLICY "Users can create their own addresses" ON
    public.shipping_address
FOR INSERT TO authenticated
WITH CHECK (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can delete their own addresses" ON
    public.shipping_address
FOR DELETE TO authenticated
USING (user_id = (SELECT auth.uid()));