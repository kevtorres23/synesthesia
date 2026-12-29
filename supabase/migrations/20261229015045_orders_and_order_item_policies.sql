GRANT SELECT ON public.orders TO authenticated;
GRANT SELECT ON public.order_item TO authenticated;

CREATE POLICY "Users can view their own orders" ON
    public.orders
FOR SELECT TO authenticated
USING (user_id = (SELECT auth.uid()));

CREATE POLICY "Users can view their own order_items" ON
    public.order_item
-- The first policy of this file already ensures users can see only their own orders.
-- Therefore, the order items that this policy allows seeing correspond to that personal order.
FOR SELECT TO authenticated
USING (order_id IN (SELECT id FROM public.orders));