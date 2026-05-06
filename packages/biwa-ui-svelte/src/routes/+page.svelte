<script lang="ts">
  import * as Button from "$lib/button";
  let isPending = $state(false);
</script>

<h1>Welcome to your library project</h1>
<p>Create your package using @sveltejs/package and preview/showcase your work with SvelteKit</p>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>


<!-- 方式 A：命名空间风格 (推荐) -->
<Button.Root variant="primary" size="lg" onclick={() => alert('Done!')}>
  保存设置
</Button.Root>

<!-- 方式 B：直接使用 -->
<Button.Button variant="danger" loading={true}>
  删除
</Button.Button>

<!-- 带有图标的使用 -->
<Button.Root variant="outline">
  {#snippet iconLeft()}
    <i class="icon-search"></i>
  {/snippet}
  搜索
</Button.Root>


<div class="flex flex-col gap-4 p-10">
  <!-- 使用 .Root 访问 -->
  <Button.Root variant="primary" size="lg">
    标准按钮
  </Button.Root>

  <!-- 测试 Loading 状态 -->
  <Button.Root 
    variant="danger" 
    loading={isPending} 
    onclick={() => isPending = !isPending}
  >
    {isPending ? "正在删除..." : "删除账户"}
  </Button.Root>

  <!-- 组合图标 -->
  <Button.Root variant="outline">
    {#snippet iconLeft()}
      <!-- 这里的 svg 可以是你自己的图标 -->
      <svg class="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M12 4v16m8-8H4" />
      </svg>
    {/snippet}
    添加成员
  </Button.Root>
</div>

