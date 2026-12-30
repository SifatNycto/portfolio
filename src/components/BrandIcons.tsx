import type { SVGProps } from "react";
import {
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import {
  SiCodechef,
  SiCodeforces,
  SiHackerrank,
  SiLeetcode,
} from "react-icons/si";
import { Code2 } from "lucide-react";

export function CanvaIcon({ className = "h-5 w-5", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="10.5" fill="currentColor" opacity="0.16" />
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M15.4 9.2c-.6-.9-1.7-1.5-2.9-1.5-2.4 0-4.4 2.1-4.4 4.7 0 2.3 1.5 3.9 3.6 3.9 1.6 0 2.9-.8 3.7-2.2"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AtCoderIcon({ className = "h-5 w-5", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path
        d="M12 3L3.5 19.5h4l4.5-9.2 4.5 9.2h4L12 3Z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M7.5 15.5h9"
        stroke="#05070A"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const PLATFORM_STYLE: Record<
  string,
  { color: string; bg: string; border: string }
> = {
  github: {
    color: "#F1F5F9",
    bg: "rgba(241, 245, 249, 0.08)",
    border: "rgba(241, 245, 249, 0.28)",
  },
  linkedin: {
    color: "#0A66C2",
    bg: "rgba(10, 102, 194, 0.14)",
    border: "rgba(10, 102, 194, 0.42)",
  },
  x: {
    color: "#F1F5F9",
    bg: "rgba(241, 245, 249, 0.08)",
    border: "rgba(241, 245, 249, 0.28)",
  },
  facebook: {
    color: "#1877F2",
    bg: "rgba(24, 119, 242, 0.14)",
    border: "rgba(24, 119, 242, 0.42)",
  },
  instagram: {
    color: "#E4405F",
    bg: "rgba(228, 64, 95, 0.14)",
    border: "rgba(228, 64, 95, 0.42)",
  },
  codeforces: {
    color: "#318CE7",
    bg: "rgba(49, 140, 231, 0.14)",
    border: "rgba(49, 140, 231, 0.42)",
  },
  codechef: {
    color: "#D9A066",
    bg: "rgba(217, 160, 102, 0.14)",
    border: "rgba(217, 160, 102, 0.42)",
  },
  hackerrank: {
    color: "#00EA64",
    bg: "rgba(0, 234, 100, 0.12)",
    border: "rgba(0, 234, 100, 0.4)",
  },
  leetcode: {
    color: "#FFA116",
    bg: "rgba(255, 161, 22, 0.14)",
    border: "rgba(255, 161, 22, 0.42)",
  },
  atcoder: {
    color: "#E2E8F0",
    bg: "rgba(226, 232, 240, 0.1)",
    border: "rgba(226, 232, 240, 0.34)",
  },
};

export function PlatformIcon({
  id,
  className = "h-4 w-4",
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "github":
      return <FaGithub className={className} />;
    case "linkedin":
      return <FaLinkedinIn className={className} />;
    case "x":
      return <FaXTwitter className={className} />;
    case "facebook":
      return <FaFacebookF className={className} />;
    case "instagram":
      return <FaInstagram className={className} />;
    case "codeforces":
      return <SiCodeforces className={className} />;
    case "codechef":
      return <SiCodechef className={className} />;
    case "hackerrank":
      return <SiHackerrank className={className} />;
    case "leetcode":
      return <SiLeetcode className={className} />;
    case "atcoder":
      return <AtCoderIcon className={className} />;
    default:
      return <Code2 className={className} />;
  }
}
