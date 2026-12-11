import type { Lang } from "./types";

/**
 * Optional media for project cards, shared by both languages and keyed by `Project.id`.
 *
 * Every field is optional. A field that is left out renders nothing: no empty box,
 * no placeholder and no dead link. Fill one in only when the real asset exists.
 *
 * Images and videos go in /public (e.g. public/projects/smart-lock/photo.jpg) and are
 * referenced from the site root ("/projects/smart-lock/photo.jpg").
 * Before publishing a photo of the lock, cover the board's MAC address and any NFC card UID.
 */
export interface ProjectImage {
  src: string; // "/projects/smart-lock/photo.jpg"
  width: number; // intrinsic size in px, used to reserve space and avoid layout shift
  height: number;
  alt: Record<Lang, string>;
}

export interface ProjectVideo {
  /** A local file in /public ("/projects/smart-lock/demo.mp4") is played inline;
   *  an https:// URL (e.g. YouTube) is shown as a "Watch video" link. */
  src: string;
  /** Optional still image for a local video. */
  poster?: string;
}

export interface ProjectMedia {
  photo?: ProjectImage;
  diagram?: ProjectImage; // e.g. RTOS task diagram
  video?: ProjectVideo;
  repo?: string; // https://github.com/...
}

export const projectMedia: Record<string, ProjectMedia> = {
  // Pending: photo (MAC address covered), demo video, task diagram and repository link.
  "smart-lock": {},
};
