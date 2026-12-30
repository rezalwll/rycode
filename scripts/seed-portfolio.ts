import { access } from "node:fs/promises";
import { join } from "node:path";
import nextEnv from "@next/env";
import { database } from "../src/server/db";
import {
  contentImagePath,
  documentText,
  projectVideoPath,
  projectGalleryLimit,
  type RichNode,
} from "../src/lib/content-rules";
import projects from "./data/portfolio-projects.json";

nextEnv.loadEnvConfig(process.cwd());

function projectDocument(markdown: string): RichNode {
  const text = (value: string): RichNode => ({ type: "text", text: value });
  const paragraph = (value: string): RichNode => ({
    type: "paragraph",
    content: [text(value)],
  });
  return {
    type: "doc",
    content: markdown.split(/\r?\n\s*\r?\n/).map((block) => {
      if (block.startsWith("## "))
        return {
          type: "heading",
          attrs: { level: 2 },
          content: [text(block.slice(3))],
        };
      if (block.startsWith("- "))
        return {
          type: "bulletList",
          content: block.split(/\r?\n/).map((item) => ({
            type: "listItem",
            content: [paragraph(item.replace(/^- /, ""))],
          })),
        };
      return paragraph(block);
    }),
  };
}

const home = ["agnia", "chidar", "didman"];
const website = ["rokhnama", "sabina", "roshdahang"];

for (const project of projects) {
  const assets = [
    project.cover,
    ...project.gallery,
    ...project.mobileGallery,
    project.poster,
  ];
  if (
    project.gallery.length > projectGalleryLimit ||
    project.mobileGallery.length > projectGalleryLimit
  )
    throw new Error("Too many images for " + project.slug);
  await Promise.all(
    [
      ...assets.map((asset) => contentImagePath.parse(asset)),
      projectVideoPath.parse(project.video),
    ].map((asset) => access(join(process.cwd(), "public", asset.slice(1)))),
  );
}

const db = database();
try {
  const created = await db.$transaction(
    async (tx) => {
      let count = 0;
      for (const project of projects) {
        const {
          slug,
          cover,
          title,
          summary,
          gallery,
          mobileGallery,
          seoTitle,
          seoDescription,
          imageAlt,
        } = project;
        const sourceKey = "portfolio:" + slug;
        const existing = await tx.content.findFirst({
          where: { OR: [{ sourceKey }, { kind: "PROJECT", slug }] },
          include: { _count: { select: { revisions: true } } },
        });
        if (existing) {
          // Enrich only the original, unedited seed once. CMS overrides win on reruns.
          if (
            existing.sourceKey ||
            existing._count.revisions ||
            existing.featuredImage !== cover ||
            existing.legacy
          )
            continue;
          await tx.content.update({
            where: { id: existing.id },
            data: {
              sourceKey,
              projectIndustry: existing.projectIndustry || project.industry,
              position: existing.position || project.position,
              projectGallery: gallery,
              projectMobileGallery: existing.projectMobileGallery.length
                ? existing.projectMobileGallery
                : mobileGallery,
              translations: {
                updateMany: {
                  where: { locale: "fa", title },
                  data: { seoTitle, seoDescription, imageAlt },
                },
              },
            },
          });
          continue;
        }
        const body = projectDocument(project.body);
        await tx.content.create({
          data: {
            kind: "PROJECT",
            slug,
            sourceKey,
            status: "PUBLISHED",
            publishedAt: new Date(),
            position: project.position,
            category: project.category,
            projectIndustry: project.industry,
            featuredImage: cover,
            ...(home.includes(slug) && {
              featured: true,
              homeCardPosition: home.indexOf(slug),
            }),
            ...(website.includes(slug) && {
              websiteFeatured: true,
              websiteCardPosition: website.indexOf(slug),
            }),
            projectGallery: gallery,
            projectMobileGallery: mobileGallery,
            projectVideo: project.video,
            projectVideoPoster: project.poster,
            translations: {
              create: {
                locale: "fa",
                approved: true,
                title,
                summary,
                imageAlt,
                seoTitle,
                seoDescription,
                body,
                bodyText: documentText(body),
              },
            },
          },
        });
        count++;
      }
      return count;
    },
    { timeout: 30000 },
  );
  console.log(
    `Created ${created} projects from ${projects.length} portfolio entries.`,
  );
} finally {
  await db.$disconnect();
}
