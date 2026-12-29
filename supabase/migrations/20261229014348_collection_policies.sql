GRANT SELECT ON public.collection TO authenticated;

CREATE POLICY "Users can view their own collections" ON
    public.collection
FOR SELECT TO authenticated
USING (user_id = (SELECT auth.uid()));