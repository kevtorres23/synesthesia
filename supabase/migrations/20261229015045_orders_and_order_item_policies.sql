GRANT SELECT ON public.orders TO authenticated;
GRANT SELECT ON public.order_item TO authenticated;

CREATE POLICY "Users can view their own orders" ON
    public.orders
FOR SELECT TO authenticated
USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can view their own order_items" ON
    public.order_item
FOR SELECT TO authenticated
USING (order_id IN (SELECT id FROM public.orders));