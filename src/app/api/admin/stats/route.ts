import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/firebase/auth-guard";
import { readCmsStore } from "@/lib/data/store";

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const store = await readCmsStore();
    const projects = store.projects || [];
    const gallery = store.gallery || [];
    const admins = store.admins || [];
    const inquiries = store.contactInquiries || [];

    const projectsPublished = projects.filter((p) => p.published).length;
    const projectsFeatured = projects.filter((p) => p.featured).length;
    const projectsByCategory = projects.reduce<Record<string, number>>((acc, p) => {
      const cat = p.categorySlug || "other";
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});

    const galleryByCategory = {
      concrete: gallery.filter((g) => g.category === "concrete").length,
      epoxy: gallery.filter((g) => g.category === "epoxy").length,
      industrial: gallery.filter((g) => g.category === "industrial").length,
    };
    const galleryFeatured = gallery.filter((g) => g.featuredInCarousel).length;

    const adminsActive = admins.filter((a) => a.active).length;

    return NextResponse.json({
      projects: {
        total: projects.length,
        published: projectsPublished,
        drafts: projects.length - projectsPublished,
        featured: projectsFeatured,
        byCategory: projectsByCategory,
        recent: projects.slice(0, 5).map((p) => ({
          id: p.id,
          title: p.title?.en || "Untitled",
          category: p.categoryName?.en || p.categorySlug || "concrete",
          year: p.completionDate || "",
          published: p.published,
          heroImage: p.heroImage,
        })),
      },
      gallery: {
        total: gallery.length,
        featured: galleryFeatured,
        byCategory: galleryByCategory,
        recent: gallery.slice(0, 6).map((g) => ({
          id: g.id,
          title: g.title?.en || "Photo",
          category: g.category,
          src: g.src,
          featuredInCarousel: Boolean(g.featuredInCarousel),
        })),
      },
      admins: {
        total: admins.length,
        active: adminsActive,
        disabled: admins.length - adminsActive,
      },
      inquiries: {
        total: inquiries.length,
        newCount: inquiries.filter((i) => i.status === "new").length,
      },
    });
  } catch (err) {
    console.error("Stats GET error:", err);
    return NextResponse.json(
      { error: "Failed to load statistics." },
      { status: 500 }
    );
  }
}
