import { ImageResponse } from "next/og";

export const alt = "Madeye.cloud — Your business deserves a better website.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    <div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", justifyContent:"center", padding:76, background:"#0e2a20", color:"#f5fff6" }}>
      <div style={{ fontSize:34, fontWeight:700, color:"#a6f7c6" }}>madeye.cloud</div>
      <div style={{ marginTop:36, fontSize:78, fontWeight:700, lineHeight:1.06 }}>Your business deserves</div>
      <div style={{ fontSize:78, fontWeight:700, color:"#a6f7c6" }}>a better website.</div>
      <div style={{ marginTop:30, fontSize:27, color:"#d2e8d9" }}>Web design for small businesses</div>
    </div>, size,
  );
}
