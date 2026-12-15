import * as React from "react";
import type { SVGProps } from "react";
import { memo } from "react";

const SvgTarget = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & { title?: string; titleId?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden={title ? undefined : true} role={title ? "img" : undefined} aria-label={title && !titleId ? title : undefined} aria-labelledby={title ? titleId : undefined} {...props}>
    {title && <title id={titleId}>{title}</title>}
    <path d="M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20 M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10" />
  </svg>
);

export default memo(SvgTarget);
