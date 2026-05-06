import { tv } from "tailwind-variants";
import Root from "./button.svelte";

export const buttonVariants = tv({
  base: "inline-flex items-center justify-center rounded-md font-medium transition-all focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 select-none active:scale-[0.98]",
  variants: {
    variant: {
      default: "bg-gray-200 text-gray-900 hover:bg-gray-300",
      primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md",
      outline: "border border-gray-300 bg-transparent hover:bg-gray-100",
      ghost: "hover:bg-gray-100 text-gray-700",
      danger: "bg-red-600 text-white hover:bg-red-700",
    },
    size: {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 py-2",
      lg: "h-12 px-8 text-lg",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

export {
  Root,
  // 导出为 Root 以符合 Bits UI 的命名习惯
  Root as Button,
};