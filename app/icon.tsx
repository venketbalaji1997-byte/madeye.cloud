import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{ width:64, height:64, borderRadius:10, background:"#253dcc", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ width:38, height:24, borderRadius:"50%", border:"4px solid #fffdf6", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ width:10, height:10, borderRadius:"50%", background:"#fffdf6" }} />
      </div>
    </div>, size,
  );
}
