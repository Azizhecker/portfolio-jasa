BEGIN;
-- Active packages determine the service price range. With no active packages,
-- retain the last range, which the administrator may edit manually.
CREATE OR REPLACE FUNCTION public.abe_apply_package_price_range()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
DECLARE lo bigint; hi bigint;
BEGIN
  SELECT min(price), max(price) INTO lo, hi
  FROM public.service_packages WHERE service_id = NEW.id AND is_active;
  IF lo IS NOT NULL THEN NEW.min_price := lo; NEW.max_price := hi; END IF;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS abe_service_price_range ON public.services;
CREATE TRIGGER abe_service_price_range BEFORE UPDATE OF min_price, max_price ON public.services
FOR EACH ROW EXECUTE FUNCTION public.abe_apply_package_price_range();
CREATE OR REPLACE FUNCTION public.abe_refresh_package_price_range()
RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path = '' AS $$
DECLARE sid bigint;
BEGIN
  FOR sid IN SELECT DISTINCT x FROM unnest(ARRAY[
    CASE WHEN TG_OP <> 'INSERT' THEN OLD.service_id ELSE NULL END,
    CASE WHEN TG_OP <> 'DELETE' THEN NEW.service_id ELSE NULL END
  ]) AS t(x) WHERE x IS NOT NULL ORDER BY x LOOP
    -- Serialize recalculation for the same service.
    PERFORM id FROM public.services WHERE id = sid FOR UPDATE;
    UPDATE public.services SET min_price = min_price, max_price = max_price WHERE id = sid;
  END LOOP;
  RETURN NULL;
END;
$$;
DROP TRIGGER IF EXISTS abe_package_price_range ON public.service_packages;
CREATE TRIGGER abe_package_price_range AFTER INSERT OR UPDATE OF price, is_active, service_id OR DELETE ON public.service_packages
FOR EACH ROW EXECUTE FUNCTION public.abe_refresh_package_price_range();
UPDATE public.services SET min_price = min_price, max_price = max_price
WHERE EXISTS (SELECT 1 FROM public.service_packages p WHERE p.service_id = services.id AND p.is_active);
COMMIT;
