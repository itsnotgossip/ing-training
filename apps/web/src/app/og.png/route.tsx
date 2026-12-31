import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// The default image shown when a page is shared on social media
// (1200 x 630). Built once at build time and served at /og.png. Pages with
// their own photo, such as news posts, use that instead.
export const dynamic = "force-static";

const ink = "#453357";
const pink = "#a94d88";
const lilac = "#f2eef7";

export async function GET() {
  const root = process.cwd();
  const [extraBold, bold, logo] = await Promise.all([
    readFile(path.join(root, "src/assets/fonts/Nunito-ExtraBold.ttf")),
    readFile(path.join(root, "src/assets/fonts/Nunito-Bold.ttf")),
    readFile(path.join(root, "public/images/logo.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: lilac, fontFamily: "Nunito", overflow: "hidden" }}>
        {/* Soft glows of colour, as in the site's banners */}
        <div style={{ position: "absolute", right: -180, top: -220, width: 640, height: 640, borderRadius: 9999, background: "#d9c8ee", opacity: 0.9 }} />
        <div style={{ position: "absolute", left: -160, bottom: -260, width: 560, height: 560, borderRadius: 9999, background: "#f1c4e0", opacity: 0.85 }} />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", width: "100%", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={138} height={120} alt="" />
            <div style={{ display: "flex", marginLeft: 28, padding: "12px 22px", borderRadius: 9999, background: "white", color: pink, fontSize: 24, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase" }}>
              A Cheshire &amp; Merseyside charity
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", flexWrap: "wrap", fontSize: 76, fontWeight: 800, lineHeight: 1.05, color: ink, letterSpacing: -2 }}>
              <span>Your chair could be&nbsp;</span>
              <span>someone&rsquo;s&nbsp;</span>
              <span style={{ color: pink }}>lifeline.</span>
            </div>
            <div style={{ display: "flex", marginTop: 24, fontSize: 32, fontWeight: 700, color: ink, opacity: 0.85, maxWidth: 900 }}>
              Free domestic abuse awareness training for hair and beauty professionals.
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 28, fontWeight: 800, color: pink }}>itsnotgossip.org</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Nunito", data: extraBold, weight: 800, style: "normal" },
        { name: "Nunito", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
