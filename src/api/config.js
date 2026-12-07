// 백엔드 주소: 배포 시 VITE_API_URL(예: Cloudflare Tunnel 주소)로 주입, 없으면 로컬 개발 서버
export const BASE_URL = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000").replace(/\/$/, "");
