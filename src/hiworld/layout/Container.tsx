import { classes } from "./classes.js";
import type { Block } from "./types.js";

export function Container({ className, ...props }: Block) {
  return <div className={classes("ui container", className)} {...props} />;
}
