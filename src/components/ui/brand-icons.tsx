import { siGithub, siX } from "simple-icons";
import type { ComponentProps } from "react";

type IconProps = ComponentProps<"svg">;

function BrandIcon({ path, ...props }: IconProps & { path: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d={path} />
    </svg>
  );
}

export const GitHubIcon = (props: IconProps) => (
  <BrandIcon path={siGithub.path} {...props} />
);

export const XIcon = (props: IconProps) => (
  <BrandIcon path={siX.path} {...props} />
);
