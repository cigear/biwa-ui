import type { ComponentProps, Snippet } from "svelte";
import { Button as BitsButton } from "bits-ui";
import type { VariantProps } from "tailwind-variants";
import { buttonVariants } from "./index.js";

export type ButtonProps = ComponentProps<typeof BitsButton.Root> & 
  VariantProps<typeof buttonVariants> & {
    loading?: boolean;
    iconLeft?: Snippet;
    iconRight?: Snippet;
    children?: Snippet;
  };