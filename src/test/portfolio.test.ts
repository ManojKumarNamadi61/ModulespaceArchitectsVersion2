import { describe, expect, it } from "vitest";
import { company, getProject, PROJECT_PHOTO_COUNT, projects } from "@/data/company";

describe("supplied project portfolio", () => {
  it("contains exactly the ten supplied projects in order", () => {
    expect(projects.map((project) => project.title)).toEqual([
      "Hare Krishna Movement – Entrance & Exit Arch Gate",
      "Gaushala",
      "Hare Krishna Gokula Kshetram",
      "Srihari Raju Farm House",
      "MGU Engineering Colleges",
      "ISRO",
      "Farm House",
      "Gym & Indoor Stadium",
      "Yadadri Temple",
      "Bheemavaram Farm House",
    ]);
  });

  it("records all ten as completed", () => {
    expect(projects).toHaveLength(10);
    expect(projects.map((project) => project.status)).toEqual(Array.from({ length: 10 }, () => "Completed"));
  });

  it("retains the supplied Gaushala location", () => {
    expect(getProject("gaushala")?.location).toBe("Yenkapally, Moinabad, Ranga Reddy District, Hyderabad, Telangana");
  });

  it("supports a complete four-to-six photograph gallery per project", () => {
    expect(PROJECT_PHOTO_COUNT).toBe(6);
  });

  it("uses optimized JPG, PNG or WebP photo URLs, including the home images", () => {
    const urls = [company.heroImage, company.heroImageMobile, ...projects.flatMap((project) => [project.image, ...project.gallery.map((image) => image.src)])].filter(Boolean);
    expect(urls.length).toBeGreaterThanOrEqual(2);
    for (const url of urls) expect(url).toMatch(/\.(?:jpg|jpeg|png|webp)$/i);
  });
});