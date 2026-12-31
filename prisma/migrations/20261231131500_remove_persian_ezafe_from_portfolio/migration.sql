BEGIN;

CREATE OR REPLACE FUNCTION pg_temp.plain_persian_heh(value text)
RETURNS text LANGUAGE sql IMMUTABLE STRICT AS $$
  SELECT regexp_replace(value, U&'\0647\0654|\06C0|\0647\0674|\06D5\0654', U&'\0647', 'g');
$$;

-- Update prose and image descriptions without changing URLs in rich text.
CREATE OR REPLACE FUNCTION pg_temp.plain_persian_document(value jsonb)
RETURNS jsonb LANGUAGE sql IMMUTABLE STRICT AS $$
  SELECT CASE jsonb_typeof(value)
    WHEN 'array' THEN coalesce((
      SELECT jsonb_agg(pg_temp.plain_persian_document(item) ORDER BY position)
      FROM jsonb_array_elements(value) WITH ORDINALITY AS children(item, position)
    ), '[]'::jsonb)
    WHEN 'object' THEN coalesce((
      SELECT jsonb_object_agg(key, CASE
        WHEN key IN ('text', 'alt', 'title') AND jsonb_typeof(item) = 'string'
          THEN to_jsonb(pg_temp.plain_persian_heh(item #>> '{}'))
        ELSE pg_temp.plain_persian_document(item)
      END)
      FROM jsonb_each(value) AS fields(key, item)
    ), '{}'::jsonb)
    ELSE value
  END;
$$;

UPDATE "ContentTranslation"
SET title = pg_temp.plain_persian_heh(title),
    summary = pg_temp.plain_persian_heh(summary),
    body = pg_temp.plain_persian_document(body),
    "bodyText" = pg_temp.plain_persian_heh("bodyText"),
    "seoTitle" = pg_temp.plain_persian_heh("seoTitle"),
    "seoDescription" = pg_temp.plain_persian_heh("seoDescription"),
    "imageAlt" = pg_temp.plain_persian_heh("imageAlt"),
    "homeCardTitle" = pg_temp.plain_persian_heh("homeCardTitle"),
    "homeCardSummary" = pg_temp.plain_persian_heh("homeCardSummary"),
    "websiteCardTitle" = pg_temp.plain_persian_heh("websiteCardTitle"),
    "websiteCardSummary" = pg_temp.plain_persian_heh("websiteCardSummary")
WHERE locale = 'fa'
  AND concat_ws(
    ' ', title, summary, body::text, "bodyText", "seoTitle", "seoDescription",
    "imageAlt", "homeCardTitle", "homeCardSummary", "websiteCardTitle", "websiteCardSummary"
  ) ~ U&'\0647\0654|\06C0|\0647\0674|\06D5\0654';

COMMIT;
