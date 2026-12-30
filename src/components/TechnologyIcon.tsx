import { Cloud, CloudUpload, Film, Clapperboard, Scissors, Orbit } from "lucide-react";

export function TechnologyIcon({ id }: { id: string }) {
  const baseProps = {
    width: 17,
    height: 17,
    viewBox: "0 0 24 24",
    className: "tech-mark",
    "aria-hidden": true as const,
  };

  switch (id) {
    case "antigravity":
      return <Orbit {...baseProps} />;
    case "vercel":
      return <svg {...baseProps} fill="currentColor"><path d="M12 2 24 22H0Z" /></svg>;
    case "cloud-basics":
      return <Cloud {...baseProps} />;
    case "deployment":
      return <CloudUpload {...baseProps} />;
    case "editing":
      return <Film {...baseProps} />;
    case "storytelling":
      return <Clapperboard {...baseProps} />;
    case "pacing":
      return <Scissors {...baseProps} />;
    case "html5":
      return (
        <svg {...baseProps} fill="currentColor" fillRule="evenodd">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0Zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531Z" />
        </svg>
      );
    case "css3":
      return (
        <svg {...baseProps} fill="currentColor" fillRule="evenodd">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0Zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414Z" />
        </svg>
      );
    case "javascript":
      return (
        <svg {...baseProps}>
          <rect width="24" height="24" rx="3" fill="currentColor" />
          <path
            fill="white"
            d="M15.4 17.6c.4.65.92 1.13 1.84 1.13.78 0 1.27-.39 1.27-.92 0-.64-.5-.87-1.36-1.24l-.47-.2c-1.35-.57-2.24-1.3-2.24-2.82 0-1.4 1.07-2.47 2.74-2.47 1.19 0 2.04.41 2.66 1.5l-1.46.93c-.32-.57-.67-.8-1.2-.8-.55 0-.9.35-.9.8 0 .56.35.78 1.15 1.13l.47.2c1.58.68 2.48 1.37 2.48 2.93 0 1.68-1.32 2.6-3.09 2.6-1.73 0-2.85-.82-3.4-1.9l1.51-.87Zm-7.43.16c.29.52.56.96 1.2.96.62 0 1-.24 1-1.17v-6.33h1.87v6.36c0 1.93-1.13 2.8-2.78 2.8-1.49 0-2.35-.77-2.79-1.7l1.5-.92Z"
          />
        </svg>
      );
    case "react":
      return (
        <svg
          {...baseProps}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
        >
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "nodejs":
      return (
        <svg {...baseProps} fill="currentColor" fillRule="evenodd">
          <path d="M11.998 1.2a1.7 1.7 0 0 0-.85.228L2.88 6.2a1.7 1.7 0 0 0-.85 1.472v9.54a1.7 1.7 0 0 0 .85 1.472l8.268 4.772a1.7 1.7 0 0 0 1.7 0l8.268-4.772a1.7 1.7 0 0 0 .85-1.472v-9.54a1.7 1.7 0 0 0-.85-1.472L12.848 1.428a1.7 1.7 0 0 0-.85-.228Zm0 3.28 6.08 3.51v7.02l-6.08 3.51-6.08-3.51V7.99l6.08-3.51Z" />
        </svg>
      );
    case "mongodb":
      return (
        <svg {...baseProps} fill="currentColor" fillRule="evenodd">
          <path d="M12.2 1.1c-.16-.17-.44-.17-.6 0C8.8 4.1 6.2 7.9 6.2 12.1c0 3.5 2.02 6.53 4.97 7.96l.35 2.84h.96l.35-2.84c2.95-1.43 4.97-4.46 4.97-7.96 0-4.2-2.6-8-5.6-11Zm-.2 16.9V6.2c1.9 1.6 3.1 3.7 3.1 5.9 0 2.55-1.26 4.78-3.1 5.9Z" />
        </svg>
      );
    case "sql":
      return (
        <svg {...baseProps} fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
          <path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5" />
          <path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12" />
        </svg>
      );
    case "c":
      return (
        <svg {...baseProps}>
          <path
            fill="currentColor"
            d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 15.2a5.2 5.2 0 1 1 4.5-7.8l-2.1 1.2a2.8 2.8 0 1 0 0 2.8l2.1 1.2A5.2 5.2 0 0 1 12 17.2Z"
          />
        </svg>
      );
    case "cpp":
      return (
        <svg {...baseProps}>
          <path
            fill="currentColor"
            d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm-1.2 14.8a4.8 4.8 0 1 1 4.15-7.2l-1.9 1.1a2.6 2.6 0 1 0 0 2.6l1.9 1.1a4.8 4.8 0 0 1-4.15 2.4Zm5.2-4.2h-.9v-.9h-.8v.9h-.9v.8h.9v.9h.8v-.9h.9v-.8Zm3.2 0h-.9v-.9h-.8v.9h-.9v.8h.9v.9h.8v-.9h.9v-.8Z"
          />
        </svg>
      );
    case "java":
      return (
        <svg
          {...baseProps}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            stroke="currentColor"
            strokeWidth="1.6"
            d="M10.5 3.5c1.5 1.3-1.2 2.4 0 3.7M14.2 3c1.5 1.3-1.2 2.6 0 4"
          />
          <path
            stroke="currentColor"
            strokeWidth="1.75"
            d="M5.5 10.5h11v4.2a4.8 4.8 0 0 1-4.8 4.8h-1.4a4.8 4.8 0 0 1-4.8-4.8v-4.2Z"
          />
          <path
            stroke="currentColor"
            strokeWidth="1.75"
            d="M16.5 11.8h1.5a2.1 2.1 0 0 1 0 4.2h-1.5"
          />
          <path stroke="currentColor" strokeWidth="1.7" d="M4.5 21h14" />
        </svg>
      );
    case "git":
      return (
        <svg {...baseProps} fill="currentColor" fillRule="evenodd">
          <path d="M23.546 10.93 13.067.452a1.55 1.55 0 0 0-2.188 0L8.708 2.627l2.76 2.76a1.838 1.838 0 0 1 2.327 2.341l2.658 2.66a1.838 1.838 0 1 1-1.1 1.036l-2.48-2.48v6.53a1.838 1.838 0 1 1-1.512-.054V8.828a1.838 1.838 0 0 1-.997-2.41L7.638 3.69.452 10.875a1.55 1.55 0 0 0 0 2.19l10.48 10.48a1.55 1.55 0 0 0 2.189 0l10.425-10.425a1.55 1.55 0 0 0 0-2.19Z" />
        </svg>
      );
    case "github":
      return (
        <svg {...baseProps} fill="currentColor" fillRule="evenodd">
          <path d="M12 .5C5.648.5.5 5.648.5 12c0 5.084 3.292 9.395 7.865 10.916.575.106.785-.25.785-.556 0-.274-.01-1-.016-1.962-3.2.695-3.874-1.542-3.874-1.542-.523-1.328-1.277-1.682-1.277-1.682-1.044-.714.079-.7.079-.7 1.154.082 1.762 1.186 1.762 1.186 1.026 1.758 2.692 1.25 3.348.956.104-.743.402-1.25.73-1.538-2.555-.29-5.24-1.277-5.24-5.684 0-1.256.449-2.283 1.185-3.088-.119-.291-.514-1.462.113-3.047 0 0 .966-.309 3.165 1.18A11.01 11.01 0 0 1 12 6.077c.978.005 1.963.132 2.882.388 2.198-1.489 3.162-1.18 3.162-1.18.629 1.585.234 2.756.115 3.047.738.805 1.184 1.832 1.184 3.088 0 4.418-2.69 5.39-5.252 5.675.413.356.78 1.057.78 2.13 0 1.537-.014 2.777-.014 3.154 0 .309.208.668.791.555C20.212 21.391 23.5 17.082 23.5 12 23.5 5.648 18.352.5 12 .5Z" />
        </svg>
      );
    case "vscode":
      return (
        <svg {...baseProps} fill="currentColor" fillRule="evenodd">
          <path d="M17.5 1.5 8.9 9.3 3.9 5.5 1.8 6.8 6.3 12l-4.5 5.2 2.1 1.3 5-3.8 8.6 7.8 4.7-2.2V3.7L17.5 1.5Zm0 5.3v10.4L11.2 12l6.3-5.2Z" />
        </svg>
      );
    case "figma":
      return (
        <svg {...baseProps}>
          <path fill="currentColor" d="M8 2h4v6.67H8a3.33 3.33 0 1 1 0-6.67Z" />
          <path fill="currentColor" d="M12 2h4a3.33 3.33 0 1 1 0 6.67h-4V2Z" />
          <path
            fill="currentColor"
            d="M8 8.67h4v6.66H8a3.33 3.33 0 1 1 0-6.66Z"
          />
          <path
            fill="currentColor"
            d="M15.33 12a3.33 3.33 0 1 1-6.66 0 3.33 3.33 0 0 1 6.66 0Z"
            transform="translate(3.33)"
          />
          <path
            fill="currentColor"
            d="M8 15.33h4v3.34A3.33 3.33 0 1 1 8 15.33Z"
          />
        </svg>
      );
    default:
      return null;
  }
}
