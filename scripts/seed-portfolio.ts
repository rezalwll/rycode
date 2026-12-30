import { access } from "node:fs/promises";
import { join } from "node:path";
import nextEnv from "@next/env";
import { database } from "../src/server/db";
import {
  contentImagePath,
  documentText,
  projectVideoPath,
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

for (const project of projects) {
  const assets = [project.cover, ...project.gallery];
  if (project.homeCover) assets.push(project.homeCover);
  if (project.poster) assets.push(project.poster);
  await Promise.all(
    [
      ...assets.map((asset) => contentImagePath.parse(asset)),
      ...(project.video ? [projectVideoPath.parse(project.video)] : []),
    ].map((asset) => access(join(process.cwd(), "public", asset.slice(1)))),
  );
}

const db = database();
try {
  await db.$transaction(async (tx) => {
    for (const project of projects) {
      const body = projectDocument(project.body);
      await tx.content.upsert({
        where: { kind_slug: { kind: "PROJECT", slug: project.slug } },
        update: {},
        create: {
          kind: "PROJECT",
          slug: project.slug,
          status: "PUBLISHED",
          publishedAt: new Date(),
          category: project.category,
          projectIndustry: "industry" in project ? project.industry : undefined,
          featuredImage: project.cover,
          ...(project.homeCover && {
            featured: true,
            homeCardImage: project.homeCover,
            homeCardPosition: 0,
          }),
          projectGallery: project.gallery,
          projectVideo: project.video,
          projectVideoPoster: project.poster,
          translations: {
            create: {
              locale: "fa",
              approved: true,
              title: project.title,
              summary: project.summary,
              imageAlt: `نمای دسکتاپ و موبایل ${project.title}`,
              seoTitle: project.seoTitle,
              body,
              bodyText: documentText(body),
            },
          },
        },
      });
    }
  });
  console.log(
    `${projects.length} portfolio projects are available. Existing entries were preserved.`,
  );
} finally {
  await db.$disconnect();
}
