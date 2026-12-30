ALTER TABLE "Content" ADD COLUMN "projectMobileGallery" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];

UPDATE "Content"
SET "projectMobileGallery" = ARRAY(
  SELECT '/brand/portfolio/agnia/mobile/' || lpad(i::text, 2, '0') || '.jpg'
  FROM generate_series(1, 14) AS i ORDER BY i
)
WHERE "kind" = 'PROJECT' AND "slug" = 'agnia'
  AND "featuredImage" = '/brand/portfolio/agnia/cover.webp';
