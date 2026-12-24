import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width:64, height:64, borderRadius:16, background:"#a6f7c6", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ width:38, height:24, borderRadius:"50%", border:"4px solid #0c2a19", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ width:10, height:10, borderRadius:"50%", background:"#0c2a19" }} />
      </div>
    </div>, size,
  );
}
