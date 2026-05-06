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

  <!-- 
  sm: 手机（默认）
  md: 平板
  lg: PC
-->
<Button.Root 
  variant="primary"  size="lg"
  class="w-full sm:w-auto sm:size-sm md:size-md lg:size-lg"
>
  响应式按钮
</Button.Root>

<Button.Root 
  type="submit" size="lg"
  title="快捷键: Enter" 
  aria-label="提交表单"
  data-analytics="signup-click"
>
  即刻加入
</Button.Root>


 <style>
    /* 自定义一些头条红 */
    @theme {
      --color-tt-red: #ed4040;
      --color-tt-blue: #508ee3;
    }
  </style>

  <!-- 1. 顶部导航栏 (Sticky Header) -->
  <header class="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
    <div class="max-w-screen-xl mx-auto flex items-center justify-between h-16 px-4">
      <!-- Logo -->
      <div class="flex items-center gap-4">
        <img src="https://sf3-cdn-tos.toutiaostatic.com/obj/tuchong-avatar/default-avatar.png" class="w-8 h-8 md:hidden" alt="Logo">
        <span class="text-2xl font-bold text-tt-red tracking-tighter">今日头条</span>
      </div>

      <!-- 搜索框 (PC端显示，移动端缩小) -->
      <div class="hidden md:flex flex-1 max-w-xl mx-8">
        <div class="relative w-full">
          <input type="text" placeholder="搜索感兴趣的内容..." 
            class="w-full bg-gray-100 border-none rounded-lg py-2 px-4 focus:ring-2 focus:ring-tt-blue outline-none transition-all">
          <button class="absolute right-0 top-0 h-full px-6 bg-tt-blue text-white rounded-r-lg hover:bg-blue-600">搜索</button>
        </div>
      </div>

      <!-- 用户操作 -->
      <div class="flex items-center gap-4">
        <button class="bg-tt-red text-white px-5 py-1.5 rounded text-sm font-medium">登录</button>
      </div>
    </div>
  </header>

  <!-- 2. 主体容器 -->
  <main class="max-w-screen-xl mx-auto flex flex-col md:flex-row gap-0 md:gap-4 mt-2 md:mt-4 px-0 md:px-4">
    
    <!-- 左侧分类栏 (Phone: 隐藏或横向滚动, Pad/PC: 侧边) -->
    <aside class="hidden md:block w-28 shrink-0">
      <nav class="sticky top-20 flex flex-col gap-1">
        <a href="#" class="px-4 py-2 rounded-lg bg-tt-red text-white text-center font-medium">推荐</a>
        <a href="#" class="px-4 py-2 rounded-lg hover:bg-gray-200 text-center transition-colors">热点</a>
        <a href="#" class="px-4 py-2 rounded-lg hover:bg-gray-200 text-center transition-colors">视频</a>
        <a href="#" class="px-4 py-2 rounded-lg hover:bg-gray-200 text-center transition-colors">科技</a>
        <a href="#" class="px-4 py-2 rounded-lg hover:bg-gray-200 text-center transition-colors">娱乐</a>
        <a href="#" class="px-4 py-2 rounded-lg hover:bg-gray-200 text-center transition-colors">体育</a>
      </nav>
    </aside>

    <!-- 移动端横向分类导航 (仅在手机端显示) -->
    <div class="md:hidden flex overflow-x-auto whitespace-nowrap bg-white border-b border-gray-100 px-4 py-3 gap-6 no-scrollbar">
      <a href="#" class="text-tt-red font-bold">推荐</a>
      <a href="#" class="text-gray-600">视频</a>
      <a href="#" class="text-gray-600">热点</a>
      <a href="#" class="text-gray-600">社会</a>
      <a href="#" class="text-gray-600">娱乐</a>
      <a href="#" class="text-gray-600">科技</a>
    </div>

    <!-- 中间新闻流 -->
    <section class="flex-1 bg-white md:rounded-lg shadow-sm min-h-screen">
      <!-- 帖子/新闻项 -->
      <div class="divide-y divide-gray-100">
        
        <!-- 新闻模板：图文混排 -->
        <article class="p-4 hover:bg-gray-50 cursor-pointer transition-colors">
          <div class="flex gap-4">
            <div class="flex-1">
              <h3 class="text-xl font-bold leading-snug mb-2 line-clamp-2">
                Tailwind CSS v4.0 正式发布：全面拥抱高性能引擎与零配置体验
              </h3>
              <div class="flex items-center text-sm text-gray-500 gap-3">
                <span class="bg-red-100 text-tt-red px-1 rounded text-xs">置顶</span>
                <span class="font-medium text-gray-700">前端技术前瞻</span>
                <span>122 评论</span>
                <span>10分钟前</span>
              </div>
            </div>
            <div class="w-32 h-20 md:w-48 md:h-28 shrink-0">
              <img src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400" class="w-full h-full object-cover rounded shadow-sm" alt="cover">
            </div>
          </div>
        </article>

        <!-- 新闻模板：纯文字 -->
        <article class="p-4 hover:bg-gray-50 cursor-pointer">
          <h3 class="text-xl font-bold leading-snug mb-2">
            如何利用响应式设计提升移动端用户留存率？这里有五个核心策略。
          </h3>
          <div class="flex items-center text-sm text-gray-500 gap-3">
            <span class="font-medium text-gray-700">产品设计学院</span>
            <span>89 评论</span>
            <span>1小时前</span>
          </div>
        </article>

        <!-- 新闻模板：多图模式 -->
        <article class="p-4 hover:bg-gray-50 cursor-pointer">
          <h3 class="text-xl font-bold leading-snug mb-3">
            2024年全球旅游胜地排行榜出炉，这些地方你心动了吗？
          </h3>
          <div class="grid grid-cols-3 gap-2 mb-3">
            <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=300" class="aspect-video object-cover rounded" alt="img1">
            <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=300" class="aspect-video object-cover rounded" alt="img2">
            <img src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=300" class="aspect-video object-cover rounded" alt="img3">
          </div>
          <div class="flex items-center text-sm text-gray-500 gap-3">
            <span class="font-medium text-gray-700">环球旅行记</span>
            <span>256 评论</span>
            <span>3小时前</span>
          </div>
        </article>
      </div>
    </section>

    <!-- 右侧侧边栏 (PC显示, Pad隐藏) -->
    <aside class="hidden lg:block w-[340px] shrink-0 space-y-4">
      <!-- 24小时热榜 -->
      <div class="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <h2 class="text-lg font-bold mb-4 flex justify-between">
          <span>24小时热榜</span>
          <span class="text-sm font-normal text-gray-400 cursor-pointer hover:text-tt-blue">更多 ></span>
        </h2>
        <ul class="space-y-4">
          <li class="flex gap-3">
            <span class="text-orange-500 font-bold italic">1</span>
            <p class="text-sm font-medium hover:text-tt-blue cursor-pointer line-clamp-1">人工智能如何改变我们的未来生活？</p>
          </li>
          <li class="flex gap-3">
            <span class="text-orange-400 font-bold italic">2</span>
            <p class="text-sm font-medium hover:text-tt-blue cursor-pointer line-clamp-1">最新研究发现：保持充足睡眠可提高效率</p>
          </li>
          <li class="flex gap-3">
            <span class="text-orange-300 font-bold italic">3</span>
            <p class="text-sm font-medium hover:text-tt-blue cursor-pointer line-clamp-1">春季旅游穿搭指南，拍照超出片</p>
          </li>
        </ul>
      </div>

      <!-- 广告/下载卡片 -->
      <div class="bg-gray-800 text-white p-6 rounded-lg shadow-inner flex flex-col items-center text-center">
        <p class="text-lg font-bold mb-2">下载今日头条</p>
        <div class="w-24 h-24 bg-white p-1 mb-4">
           <!-- 模拟二维码 -->
           <div class="w-full h-full bg-gray-200"></div>
        </div>
        <p class="text-xs text-gray-400 leading-relaxed">
          信息创造价值<br>
          在头条，遇见世界
        </p>
      </div>
    </aside>

  </main>

  <!-- 3. 移动端底部菜单 (仅在手机端显示) -->
  <footer class="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 h-14 flex items-center justify-around text-xs text-gray-600">
    <div class="flex flex-col items-center gap-1 text-tt-red">
      <div class="w-5 h-5 bg-tt-red rounded-sm"></div>
      <span>首页</span>
    </div>
    <div class="flex flex-col items-center gap-1">
      <div class="w-5 h-5 bg-gray-300 rounded-sm"></div>
      <span>视频</span>
    </div>
    <div class="flex flex-col items-center gap-1">
      <div class="w-5 h-5 bg-gray-300 rounded-sm"></div>
      <span>微头条</span>
    </div>
    <div class="flex flex-col items-center gap-1">
      <div class="w-5 h-5 bg-gray-300 rounded-sm"></div>
      <span>未登录</span>
    </div>
</footer>

