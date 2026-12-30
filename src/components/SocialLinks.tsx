import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import type { ContactChannel } from "@/types/portfolio";
import { isValidEmail, isValidExternalUrl } from "@/lib/utils";

function BrandIcon({ id }: { id: ContactChannel["id"] }) {
  switch (id) {
    case "email":
      return <Mail size={16} strokeWidth={2} aria-hidden="true" />;
    case "github":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.648.5.5 5.648.5 12c0 5.084 3.292 9.395 7.865 10.916.575.106.785-.25.785-.556 0-.274-.01-1-.016-1.962-3.2.695-3.874-1.542-3.874-1.542-.523-1.328-1.277-1.682-1.277-1.682-1.044-.714.079-.7.079-.7 1.154.082 1.762 1.186 1.762 1.186 1.026 1.758 2.692 1.25 3.348.956.104-.743.402-1.25.73-1.538-2.555-.29-5.24-1.277-5.24-5.684 0-1.256.449-2.283 1.185-3.088-.119-.291-.514-1.462.113-3.047 0 0 .966-.309 3.165 1.18A11.01 11.01 0 0 1 12 6.077c.978.005 1.963.132 2.882.388 2.198-1.489 3.162-1.18 3.162-1.18.629 1.585.234 2.756.115 3.047.738.805 1.184 1.832 1.184 3.088 0 4.418-2.69 5.39-5.252 5.675.413.356.78 1.057.78 2.13 0 1.537-.014 2.777-.014 3.154 0 .309.208.668.791.555C20.212 21.391 23.5 17.082 23.5 12 23.5 5.648 18.352.5 12 .5Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22.675 0h-21.35C.595 0 0 .593 0 1.326v21.348C0 23.407.595 24 1.325 24H12.82v-9.294H9.692V11.08h3.128V8.413c0-3.1 1.894-4.788 4.66-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.313h3.588l-.467 3.626h-3.12V24h6.115c.73 0 1.325-.593 1.325-1.326V1.326C24 .593 23.405 0 22.675 0Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.333-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.333-2.633 1.308-3.608.975-.975 2.242-1.246 3.608-1.308 1.266-.058 1.646-.07 4.85-.07ZM12 0C8.741 0 8.332.014 7.052.072 5.197.157 3.355.673 2.014 2.014.673 3.355.157 5.197.072 7.052.014 8.332 0 8.741 0 12s.014 3.668.072 4.948c.085 1.855.601 3.697 1.942 5.038 1.341 1.341 3.183 1.857 5.038 1.942C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.855-.085 3.697-.601 5.038-1.942 1.341-1.341 1.857-3.183 1.942-5.038.058-1.28.072-1.689.072-4.948s-.014-3.668-.072-4.948c-.085-1.855-.601-3.697-1.942-5.038C20.645.673 18.803.157 16.948.072 15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.846-10.405a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
        </svg>
      );
  }
}

export function SocialLinks({ mode = "labels" }: { mode?: "labels" | "icons" | "contact" }) {
  return (
    <ul className={"social-links " + mode} aria-label="Social and contact profiles">
      {profile.contactChannels.map(({ id, label, value }) => {
        const isEmail = id === "email";
        if (mode === "icons" && isEmail) return null;
        if (id === "instagram") {
          return (
            <li key={id} className="inline-flex">
              <span data-brand={id} role="img" aria-label={label}>
                <BrandIcon id={id} />
              </span>
            </li>
          );
        }
        if (!(isEmail ? isValidEmail(value) : isValidExternalUrl(value))) return null;

        return (
          <li key={id} className="inline-flex">
            <a
              data-brand={id}
              href={isEmail ? `mailto:${value}` : value}
              target={isEmail ? undefined : "_blank"}
              rel={isEmail ? undefined : "noopener noreferrer"}
              aria-label={mode === "icons" ? label : undefined}
              title={isEmail ? `Email ${value}` : label}
            >
              <BrandIcon id={id} />
              {mode !== "icons" && <span>{isEmail && mode === "contact" ? value : label}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
