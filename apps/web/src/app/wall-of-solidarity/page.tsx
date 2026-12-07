import { JoinSection, SalonGrid, WallAbout, WallSection } from "@/components/Wall";
import { getWall } from "@/lib/content";
import { pageMetadata } from "@/lib/meta";

export const metadata = pageMetadata(getWall(), "/wall-of-solidarity/");

// The Wall of Solidarity: the wall itself as the banner, what it is, the
// salons on it, and how to join. Words are in
// content/pages/wall-of-solidarity.md; salons in content/wall-salons.md.
export default function WallOfSolidarity() {
  const wall = getWall();
  return (
    <>
      <WallSection wall={wall} hero />
      <WallAbout wall={wall} />
      <SalonGrid wall={wall} />
      <JoinSection wall={wall} />
    </>
  );
}
