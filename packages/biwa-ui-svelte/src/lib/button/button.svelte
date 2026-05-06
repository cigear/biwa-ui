<script lang="ts">
  import { Button as BitsButton } from "bits-ui";
  import { buttonVariants } from "./index.js";
  import type { ButtonProps } from "./types.js";
  import { cn } from "$lib/utils.js"; // 假设你有这个 twMerge + clsx 的工具函数

  // 使用解构获取 props，同时设置默认值
  let { 
    class: className, 
    variant, 
    size, 
    loading = false, 
    disabled, 
    iconLeft, 
    iconRight, 
    children, 
    ...rest 
  }: ButtonProps = $props();
</script>

<BitsButton.Root
  class={cn(buttonVariants({ variant, size }), className)}
  disabled={disabled || loading}
  {...rest}
>
  {#if loading}
    <span class="mr-2 inline-block animate-spin" aria-hidden="true">
      <svg class="h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
    </span>
  {/if}

  {#if iconLeft && !loading}
    <span class="mr-2 inline-flex items-center">
      {@render iconLeft()}
    </span>
  {/if}

  {#if children}
    {@render children()}
  {/if}

  {#if iconRight}
    <span class="ml-2 inline-flex items-center">
      {@render iconRight()}
    </span>
  {/if}
</BitsButton.Root>