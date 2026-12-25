import { ImageResponse } from "next/og";

export const alt = "Madeye.cloud — Your business deserves a better website.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialImage() {
  return new ImageResponse(
    <div style={{ display:"flex", flexDirection:"column", justifyContent:"space-between", width:"100%", height:"100%", padding:70, background:"#f8f6ef", color:"#242522", borderTop:"12px solid #253dcc" }}>
      <div style={{ fontSize:34, fontWeight:700, color:"#253dcc" }}>madeye.cloud</div>
      <div style={{ display:"flex", flexDirection:"column", fontWeight:700, lineHeight:1.03, fontSize:76 }}>
        <div>Your business deserves</div>
        <div style={{ color:"#253dcc" }}>a better website.</div>
      </div>
      <div style={{ fontSize:25, color:"#4d4e48" }}>Web design for your businesses</div>
    </div>, size,
  );
}
