import { renderOg, ogSize } from "@/lib/og";

export const alt = "N Hashim Iqbal, co-founder and CEO of Tascbar";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  return renderOg({
    kicker: "Co-founder and CEO, Tascbar",
    title: "N Hashim Iqbal",
    subtitle: "I run a forward deployed engineering company in Kerala and study Computer Science at MEA Engineering College.",
  });
}
