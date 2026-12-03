import {
  siBrave,
  siCplusplus,
  siCss,
  siDocker,
  siExpo,
  siExpress,
  siFastapi,
  siFirebase,
  siGit,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siLanggraph,
  siLivekit,
  siMediapipe,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNodedotjs,
  siOllama,
  siOpencv,
  siOpenjdk,
  siPytest,
  siPython,
  siReact,
  siSocketdotio,
  siSqlite,
  siTelegram,
  siThreedotjs,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

const map: Record<string, SimpleIcon> = {
  Python: siPython,
  "C++": siCplusplus,
  Java: siOpenjdk,
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  React: siReact,
  "React Native": siReact,
  "Three.js": siThreedotjs,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Expo: siExpo,
  TypeScript: siTypescript,
  FastAPI: siFastapi,
  "Socket.io": siSocketdotio,
  JWT: siJsonwebtokens,
  MongoDB: siMongodb,
  MySQL: siMysql,
  SQLite: siSqlite,
  Gemini: siGooglegemini,
  "Gemini Vision": siGooglegemini,
  "Llama (Ollama)": siOllama,
  LangGraph: siLanggraph,
  LiveKit: siLivekit,
  OpenCV: siOpencv,
  MediaPipe: siMediapipe,
  Docker: siDocker,
  Git: siGit,
  Firebase: siFirebase,
  pytest: siPytest,
  "Brave API": siBrave,
  MCP: siModelcontextprotocol,
  Telegram: siTelegram,
};

export const hasIcon = (name: string) => name in map;

// Brand colours that are near-black or near-white would vanish on one of
// the two backgrounds, so those use the surrounding text colour instead.
function usable(hex: string) {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return l > 40 && l < 225;
}

export default function TechIcon({
  name,
  size = 16,
  mono = false,
  className = "",
}: {
  name: string;
  size?: number;
  mono?: boolean;
  className?: string;
}) {
  const icon = map[name];
  if (!icon) {
    return (
      <span
        aria-hidden
        className={`inline-flex items-center justify-center rounded-[4px] border border-current font-mono font-semibold leading-none opacity-70 ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.42 }}
      >
        {name.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()}
      </span>
    );
  }
  const fill = !mono && usable(icon.hex) ? `#${icon.hex}` : "currentColor";
  return (
    <svg
      role="img"
      aria-hidden
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      fill={fill}
    >
      <path d={icon.path} />
    </svg>
  );
}
