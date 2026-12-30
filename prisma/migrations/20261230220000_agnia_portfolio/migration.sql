ALTER TABLE "Content" ADD COLUMN "projectIndustry" TEXT NOT NULL DEFAULT '';

-- Update the shipped Agnia assets while preserving individually edited fields.
UPDATE "Content"
SET
  "projectIndustry" = 'زیبایی',
  "featuredImage" = CASE
    WHEN "featuredImage" = '/brand/portfolio/agnia-showcase.webp'
      THEN '/brand/portfolio/agnia/cover.webp'
    ELSE "featuredImage"
  END,
  "homeCardImage" = CASE
    WHEN "homeCardImage" = '/brand/portfolio/composed/agnia.webp'
      THEN '/brand/portfolio/agnia/cover.webp'
    ELSE "homeCardImage"
  END,
  "projectGallery" = CASE
    WHEN "projectGallery" = ARRAY[
      '/brand/portfolio/agnia-services.webp',
      '/brand/portfolio/agnia-gallery.webp',
      '/brand/portfolio/agnia-calendar.webp'
    ] THEN ARRAY[
      '/brand/portfolio/agnia/01.webp',
      '/brand/portfolio/agnia/02.webp',
      '/brand/portfolio/agnia/03.webp',
      '/brand/portfolio/agnia/04.webp',
      '/brand/portfolio/agnia/05.webp',
      '/brand/portfolio/agnia/06.webp',
      '/brand/portfolio/agnia/07.webp'
    ]
    ELSE "projectGallery"
  END,
  "projectVideo" = COALESCE("projectVideo", '/brand/portfolio/agnia/showreel.mp4'),
  "projectVideoPoster" = CASE
    WHEN "projectVideo" IS NULL AND "projectVideoPoster" IS NULL
      THEN '/brand/portfolio/agnia/01.webp'
    ELSE "projectVideoPoster"
  END
WHERE "kind" = 'PROJECT' AND "slug" = 'agnia';
