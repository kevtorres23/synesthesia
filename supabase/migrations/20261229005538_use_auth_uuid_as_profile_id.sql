-- 1. Drop the old bigint references (this also drops their foreign keys)
ALTER TABLE public.shipping_address DROP COLUMN user_id;
ALTER TABLE public.wishlist_item DROP COLUMN user_id;
ALTER TABLE public.collection DROP COLUMN user_id;
ALTER TABLE public.orders DROP COLUMN user_id;

-- 2. Make the auth uuid the profile's primary key
ALTER TABLE public.profile DROP COLUMN id;
ALTER TABLE public.profile RENAME COLUMN auth_id TO id;
ALTER TABLE public.profile DROP CONSTRAINT profile_auth_id_key;
ALTER TABLE public.profile ADD CONSTRAINT profile_pkey PRIMARY KEY (id);

-- 3. Add user_id back as a uuid
ALTER TABLE public.shipping_address
  ADD COLUMN user_id uuid NOT NULL REFERENCES public.profile(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE public.wishlist_item
  ADD COLUMN user_id uuid NOT NULL REFERENCES public.profile(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE public.collection
  ADD COLUMN user_id uuid NOT NULL REFERENCES public.profile(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE public.orders
  ADD COLUMN user_id uuid NOT NULL REFERENCES public.profile(id);