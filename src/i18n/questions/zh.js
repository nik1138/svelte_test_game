// Svelte questions (zh), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "哪种文件扩展名标识 Svelte 组件？",
    "options": [
      ".svelte",
      ".svlt",
      ".component",
      ".jsx"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 组件写在 .svelte 文件中，这类文件把脚本、标记和样式组合在一起。编译器将每个文件转换成一个 JavaScript 模块。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "在 Svelte 5 中，哪种 rune 用于声明响应式的局部状态？",
    "options": [
      "$derived",
      "$state",
      "$effect",
      "$props"
    ],
    "correctIndex": 1,
    "explanation": "$state 让值变得响应式，当它变化时 DOM 会更新。它是 Svelte 5 引入的 runes 系统的一部分。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "哪种 rune 根据响应式依赖计算出一个值？",
    "options": [
      "$state",
      "$bindable",
      "$derived",
      "$effect"
    ],
    "correctIndex": 2,
    "explanation": "$derived 会在依赖变化时重新计算，并缓存结果。对于更长的计算，请使用 $derived.by。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "$effect 默认在何时运行？",
    "options": [
      "编译期间",
      "组件脚本执行之前",
      "DOM 更新之后",
      "仅当服务器渲染时"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 在组件挂载之后、以及相关状态变化应用到 DOM 之后运行 $effect。Effects 不会在服务器渲染期间运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "哪种语法标记 Svelte 中的旧版响应式语句？",
    "options": [
      "@reactive",
      "#each",
      "$:",
      "::"
    ],
    "correctIndex": 2,
    "explanation": "在旧版模式下，以 $: 开头的标签会在依赖变化时重新运行。Runes 模式不允许这种语法。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "如果使用 $state 的组件同时包含 $: 语句，会发生什么？",
    "options": [
      "编译成功但会发出警告",
      "该语句会被忽略",
      "它会被当作 derived rune 处理",
      "在 runes 模式下这是编译错误"
    ],
    "correctIndex": 3,
    "explanation": "使用 rune 会让组件进入 runes 模式，该模式不允许旧版响应式语句。请用 $derived 或 $effect 代替 $:。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "在 Svelte 5 组件中，$props() 提供什么？",
    "options": [
      "一个全局状态 store",
      "父组件实例",
      "组件 props 的对象",
      "DOM 节点的引用"
    ],
    "correctIndex": 2,
    "explanation": "$props 返回传给组件的 props，可以在顶层对其进行解构。它在 runes 模式下替代 export let。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "哪种 rune 在 runes 模式下将某个 prop 标记为可绑定的？",
    "options": [
      "$bindable",
      "$state.raw",
      "$snapshot",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$bindable 允许父组件对该 prop 使用 bind:。可以直接向 $bindable 提供默认值。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "在旧版 Svelte 中，哪个辅助函数派发自定义组件事件？",
    "options": [
      "createEvent",
      "createEventDispatcher",
      "dispatchEvent",
      "emit"
    ],
    "correctIndex": 1,
    "explanation": "createEventDispatcher 返回一个函数，用于从组件派发自定义事件。Svelte 5 更推荐使用回调 props。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "在 Svelte 5 中推荐如何监听按钮点击？",
    "options": [
      "带修饰符的 on:click",
      "bind:click",
      "{#on click}",
      "带函数的 onclick"
    ],
    "correctIndex": 3,
    "explanation": "Runes 模式使用标准的事件属性名，例如 onclick。为兼容而保留了旧版的 on: 指令。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "哪个旧版事件修饰符会对事件调用 preventDefault？",
    "options": [
      "|once",
      "|stopPropagation",
      "|preventDefault",
      "|capture"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault 修饰符可阻止浏览器的默认行为。事件修饰符与旧版的 on: 指令配合使用。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "哪个指令与输入值创建双向绑定？",
    "options": [
      "bind:value",
      "on:value",
      "value={}",
      "use:value"
    ],
    "correctIndex": 0,
    "explanation": "bind:value 让输入值与变量保持同步。绑定需要一个可写变量，不能是常量表达式。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "bind:this 将什么赋值给变量？",
    "options": [
      "标签名字符串",
      "元素 DOM 节点",
      "该元素的 store",
      "组件的 props"
    ],
    "correctIndex": 1,
    "explanation": "bind:this 在挂载后为你提供渲染得到的 DOM 元素或组件实例的引用。挂载前该变量为 undefined。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "哪个块仅在条件为真（truthy）时渲染标记？",
    "options": [
      "{#each}",
      "{#if}",
      "{#await}",
      "{#key}"
    ],
    "correctIndex": 1,
    "explanation": "当表达式为真值时，if 块会渲染其内容。可选的 else if 和 else 分支覆盖其他情况。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Svelte 中哪个块遍历数组？",
    "options": [
      "{#each}",
      "{#for}",
      "{#map}",
      "{#loop}"
    ],
    "correctIndex": 0,
    "explanation": "each 块可遍历数组和可迭代对象。它可以暴露索引，并接受一个键表达式。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "为什么要给 each 块添加键（key）？",
    "options": [
      "自动对数组排序",
      "跳过空元素的渲染",
      "让元素在更新时与 DOM 节点对应起来",
      "使元素变为只读"
    ],
    "correctIndex": 2,
    "explanation": "键告诉 Svelte 如何识别每个元素，这样 DOM 节点会被移动而不是重建。键必须唯一。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "在旧版插槽（slot）中，后备内容放在哪里？",
    "options": [
      "插槽元素内部",
      "script 标签内部",
      "style 块中",
      "组件标签之后"
    ],
    "correctIndex": 0,
    "explanation": "当父组件没有传入插槽内容时，会显示 <slot> 与 </slot> 之间的内容。Svelte 5 改用 snippets。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Svelte 5 中什么替代了旧版插槽？",
    "options": [
      "通过 {@render} 渲染的 snippets",
      "each 块",
      "bind 指令",
      "自定义事件"
    ],
    "correctIndex": 0,
    "explanation": "Snippets 定义可复用的标记，通过 {@render} 渲染。在 runes 模式下，children snippet 接收父组件的内容。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "哪种语法定义名为 row 的 snippet？",
    "options": [
      "{#define row}...{/define}",
      "{#snippet row}...{/snippet}",
      "<snippet name=\"row\">",
      "function row() {}"
    ],
    "correctIndex": 1,
    "explanation": "Snippets 使用 #snippet 块声明，可以接收参数。除非作为 props 传入，否则它们只在组件内部可见。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "如何渲染名为 header 的 snippet？",
    "options": [
      "{header}",
      "<header />",
      "{@render header()}",
      "{#include header}"
    ],
    "correctIndex": 2,
    "explanation": "{@render} 标签调用 snippet 并传入其参数。Snippets 不能像普通组件那样渲染。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "组件样式块中的样式默认如何应用？",
    "options": [
      "全局应用到整个页面",
      "仅应用到该组件中的标记",
      "仅当类名带前缀时",
      "仅在开发期间"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 通过给组件中匹配的元素添加生成的类名来限定样式范围。未使用的选择器会被移除。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Svelte 样式块中哪个包装让 CSS 选择器变为全局选择器？",
    "options": [
      ":global(...)",
      "@global",
      "global()",
      "::global"
    ],
    "correctIndex": 0,
    "explanation": ":global() 让该选择器脱离 Svelte 的 CSS 作用域限制。它适于为子组件或 body 级别的规则设置样式。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "class:active={flag} 的作用是什么？",
    "options": [
      "当 flag 为真时添加 active 类",
      "将元素重命名为 active",
      "设置内联样式",
      "当 flag 为假时抛错"
    ],
    "correctIndex": 0,
    "explanation": "class 指令根据真值表达式切换类名。它可以与静态的 class 属性共存。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "在 Svelte 5 中，父组件如何向子组件传入标记？",
    "options": [
      "仅通过 slot 属性",
      "通过 children snippet prop",
      "通过 bind:this",
      "通过 store"
    ],
    "correctIndex": 1,
    "explanation": "父组件的标记成为 children snippet，子组件通过 {@render children()} 渲染它。命名的 snippet props 允许多个区域。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "哪个标签将未转义的 HTML 插入 DOM？",
    "options": [
      "{@html}",
      "{@raw}",
      "<html>",
      "{@text}"
    ],
    "correctIndex": 0,
    "explanation": "{@html} 不转义地将字符串作为 HTML 注入。仅可对可信内容使用，以免引入脚本注入。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "{@const} 可以在 Svelte 模板的什么位置声明？",
    "options": [
      "顶层任意位置",
      "仅限 script 模块内部",
      "作为块的直接子元素",
      "仅限 each 块的头部"
    ],
    "correctIndex": 2,
    "explanation": "{@const} 必须是 if、each 或 snippet 等块的直接子元素。它声明一个局部的模板常量。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "组件中 store 变量前的 $ 前缀有什么作用？",
    "options": [
      "创建一个新 store",
      "自动订阅该 store 的值",
      "将其转换为 rune",
      "阻止更新"
    ],
    "correctIndex": 1,
    "explanation": "给 store 加 $ 前缀时，Svelte 会自动订阅它，销毁时则取消订阅。该 store 必须在使用前已存在。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "哪种 store 类型不能从外部写入？",
    "options": [
      "writable",
      "readable",
      "derived",
      "custom"
    ],
    "correctIndex": 1,
    "explanation": "readable store 只暴露 subscribe，setter 定义在 store 工厂内部。writable store 还暴露 set 和 update。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "哪个辅助函数创建值来自其他 store 的 store？",
    "options": [
      "derived",
      "writable",
      "readable",
      "get"
    ],
    "correctIndex": 0,
    "explanation": "derived 接受一个或多个 store，以及一个计算值的回调。当其来源变化时它会更新。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "get(store) 会做什么？",
    "options": [
      "永久订阅",
      "一次性返回当前值",
      "创建一个新 store",
      "将 store 转换为 rune"
    ],
    "correctIndex": 1,
    "explanation": "get 会订阅、读取当前值并立即取消订阅。它适用于在响应式上下文之外的一次性读取。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "setContext 必须何时调用？",
    "options": [
      "组件初始化期间",
      "仅在 onMount 内部",
      "在事件处理器内部",
      "第一次渲染之后"
    ],
    "correctIndex": 0,
    "explanation": "setContext 和 getContext 必须在组件实例化期间调用。上下文会传给后代组件。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "onMount 何时运行？",
    "options": [
      "组件创建之前",
      "浏览器中初始 DOM 渲染之后",
      "每次状态变化时",
      "仅服务器渲染期间"
    ],
    "correctIndex": 1,
    "explanation": "onMount 在组件首次于浏览器中渲染后运行一次。服务器端渲染期间不会调用它。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "哪种 rune 是 runes 模式下 beforeUpdate 的替代？",
    "options": [
      "$effect.pre",
      "$effect",
      "$derived",
      "$state"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre 在 Svelte 应用 DOM 更新之前运行。在 runes 模式下，beforeUpdate 和 afterUpdate 不可用。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "tick() 返回什么？",
    "options": [
      "一个 DOM 节点",
      "一个在待处理更新后 resolve 的 Promise",
      "组件实例",
      "一个 store 订阅"
    ],
    "correctIndex": 1,
    "explanation": "tick 返回的 Promise 在 Svelte 应用待处理的状态变化后 resolve。它让你能读取更新后的 DOM。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "哪个指令将 action 附到元素上？",
    "options": [
      "use:",
      "on:",
      "bind:",
      "transition:"
    ],
    "correctIndex": 0,
    "explanation": "Action 是一个函数，在元素挂载时接收 DOM 节点。它可以返回 update 和 destroy 处理器。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "哪个指令将 Svelte 过渡（transition）应用到元素？",
    "options": [
      "animate:",
      "transition:",
      "use:",
      "class:"
    ],
    "correctIndex": 1,
    "explanation": "transition: 在进入和离开时应用同一种过渡。in: 和 out: 则分别应用。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "animate:flip 需要什么？",
    "options": [
      "同一元素上的 transition",
      "带键的 each 块父级",
      "bind:this 引用",
      "全局样式"
    ],
    "correctIndex": 1,
    "explanation": "flip 动画必须放在带键 each 块直接子元素上。它对位置变化做动画。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "哪个文件为某条路由定义 SvelteKit 页面组件？",
    "options": [
      "index.svelte",
      "page.js",
      "route.svelte",
      "+page.svelte"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit 用 +page.svelte 作为路由目录的界面。布局使用 +layout.svelte。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "在 SvelteKit 中如何声明动态路由段？",
    "options": [
      "使用名为 [id] 的文件夹",
      "使用名为 id.svelte 的文件",
      "使用查询参数",
      "使用布局 prop"
    ],
    "correctIndex": 0,
    "explanation": "方括号文件夹名创建动态路由参数。该值通过 load 函数中的 params 对象获取。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "只在服务器上运行的 load 函数位于哪里？",
    "options": [
      "+page.js",
      "+page.server.js",
      "+layout.svelte",
      "仅 +server.js"
    ],
    "correctIndex": 1,
    "explanation": "+page.server.js 和 +layout.server.js 中的 load 函数仅在服务器上运行。普通 +page.js 的 load 函数可以在两侧运行。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "SvelteKit 中哪个 action 渐进增强表单？",
    "options": [
      "use:enhance",
      "bind:form",
      "on:submit|once",
      "transition:enhance"
    ],
    "correctIndex": 0,
    "explanation": "use:enhance 附到带有 form action 的表单，并用 JavaScript 拦截提交。没有它时浏览器会执行普通 POST。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "哪个导出禁用页面的服务器端渲染？",
    "options": [
      "export const ssr = false",
      "export const csr = false",
      "export const prerender = true",
      "export const ssr = true"
    ],
    "correctIndex": 0,
    "explanation": "在 +page.js 或 +layout.js 中将 ssr 设为 false 会关闭服务器上的 HTML 生成。csr 控制客户端渲染。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "哪个包暴露 Svelte compile 函数？",
    "options": [
      "svelte",
      "svelte/compiler",
      "svelte/internal",
      "svelte/runtime"
    ],
    "correctIndex": 1,
    "explanation": "compile 函数从 svelte/compiler 导出。它接受源文本和 generate 等选项。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "SvelteKit 项目使用哪个 Vite 插件？",
    "options": [
      "vite-plugin-svelte-kit",
      "svelte-loader",
      "@sveltejs/vite-plugin-svelte",
      "svelte-vite"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit 使用官方的 @sveltejs/vite-plugin-svelte 包。它在 Vite 中编译 Svelte 组件。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "哪个命令检查 Svelte 和 TypeScript 代码而不构建？",
    "options": [
      "svelte-check",
      "svelte-build",
      "svelte-compile",
      "svelte-lint"
    ],
    "correctIndex": 0,
    "explanation": "svelte-check 报告 .svelte 文件的 TypeScript 和无障碍诊断。项目中常与 tsc 一并运行。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "仅带点击处理器的 div 会出现哪种无障碍警告？",
    "options": [
      "缺少替代文本",
      "不可交互元素带有点击处理器",
      "未使用的 CSS 选择器",
      "重复的 each 键"
    ],
    "correctIndex": 1,
    "explanation": "当点击处理器放在不可交互元素上时，Svelte 会发出警告。加上键盘处理器和合适的 role 可消除该警告。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "过渡上的 local 修饰符有什么作用？",
    "options": [
      "仅在挂载时运行过渡",
      "使过渡立即完成",
      "将过渡限定在父块范围内",
      "禁用离开过渡"
    ],
    "correctIndex": 2,
    "explanation": "local 修饰符使过渡仅在其直接父块创建或销毁时播放。全局过渡在父级变化时也会运行。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Svelte 5 组件何时进入 runes 模式？",
    "options": [
      "仅设置编译器选项时",
      "使用 $state 等 rune 时",
      "导入 store 时",
      "有样式块时"
    ],
    "correctIndex": 1,
    "explanation": "使用任意 rune 即进入 runes 模式。此时该组件中不能混用 export let 和 on: 等旧版语法。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactivity"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "$state.raw 与 $state 有何不同？",
    "options": [
      "仅适用于 store",
      "不能存放对象",
      "永不更新",
      "不深度代理嵌套值"
    ],
    "correctIndex": 3,
    "explanation": "$state.raw 仅追踪对整个值的重新赋值。修改嵌套属性不会触发更新。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "$effect 回调在服务器端渲染期间运行吗？",
    "options": [
      "是，总是运行",
      "仅对 derived 值运行",
      "否，仅在浏览器运行",
      "仅带特殊选项时"
    ],
    "correctIndex": 2,
    "explanation": "服务器上没有要更新的 DOM，因此 effects 会被跳过。它们在浏览器中挂载后运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "该段落会渲染什么？\n<script>\n  let name = $state(\"Ada\");\n</script>\n<p>Hello {name}!</p>",
    "options": [
      "Hello {name}!",
      "Hello Ada!",
      "Hello name!",
      "空段落"
    ],
    "correctIndex": 1,
    "explanation": "表达式会被求值，当前状态值被插入文本中。name 变化时，Svelte 会更新该文本。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "template-syntax"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "段落中显示什么？\n<script>\n  let n = $state(3);\n  let double = $derived(n * 2);\n</script>\n<p>{double}</p>",
    "options": [
      "6",
      "3",
      "n * 2",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "$derived 求值表达式，n 变化时更新。n 为 3 时结果是 6。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "该组件挂载时记录什么？\n<script>\n  let count = $state(0);\n  $effect(() => console.log(count));\n</script>",
    "options": [
      "什么都不记录",
      "undefined",
      "挂载后记录一次 0",
      "每次渲染都记录 0"
    ],
    "correctIndex": 2,
    "explanation": "Effect 在挂载后运行一次，记录初始值。之后 count 变化时会再次运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "这个旧版组件渲染什么？\n<script>\n  let n = 2;\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
    "options": [
      "4",
      "2",
      "n * 2",
      "什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "旧版响应式语句在每次 n 变化时为 doubled 赋值，所以段落显示 4。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "编译这个组件时会发生什么？\n<script>\n  let n = $state(1);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
    "options": [
      "渲染 2",
      "渲染 1",
      "仅记录警告",
      "在 runes 模式下是编译错误"
    ],
    "correctIndex": 3,
    "explanation": "$state rune 启用 runes 模式，后者不允许旧版响应式语句。请改用 $derived。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "当 Child 用作 <Child title=\"News\" /> 时，Child 渲染什么？\n<!-- Child.svelte -->\n<script>\n  let { title } = $props();\n</script>\n<h1>{title}</h1>",
    "options": [
      "<h1>News</h1>",
      "<h1>title</h1>",
      "<h1>{title}</h1>",
      "什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "$props 返回传入的 prop 对象，解构读取 title。值 News 被渲染到标题内部。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "输入框初始值是什么？\n<!-- Field.svelte -->\n<script>\n  let { value = $bindable(\"hi\") } = $props();\n</script>\n<input bind:value />",
    "options": [
      "空字符串",
      "hi",
      "undefined",
      "编译错误"
    ],
    "correctIndex": 1,
    "explanation": "当父组件没有传入或绑定其他值时，$bindable 提供默认值 hi。因此输入框以 hi 开头。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "点击一次按钮后段落显示什么？\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Add</button>\n<p>{count}</p>",
    "options": [
      "count++",
      "Add",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "点击处理器递增响应式状态，段落更新为 1。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "reactivity"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "点击两次后，该处理器运行多少次？\n<script>\n  let n = $state(0);\n</script>\n<button on:click|once={() => n++}>Go</button>",
    "options": [
      "两次",
      "一次",
      "零次",
      "每次鼠标移动时"
    ],
    "correctIndex": 1,
    "explanation": "once 修饰符在首次调用后移除监听器。后续点击不再调用该处理器。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "表单提交时发生什么？\n<script>\n  let sent = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); sent = true; }}>\n  <button>Send</button>\n</form>\n<p>{sent}</p>",
    "options": [
      "默认行为被阻止，sent 变为 true",
      "页面导航，sent 仍为 false",
      "发生编译错误",
      "按钮被禁用"
    ],
    "correctIndex": 0,
    "explanation": "调用 preventDefault 可阻止浏览器导航，处理器将 sent 设为 true。段落渲染 true。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "输入 hi 后段落中出现什么？\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
    "options": [
      "hi",
      "空字符串",
      "{text}",
      "单词 value"
    ],
    "correctIndex": 0,
    "explanation": "bind:value 将每次输入变化写入状态变量。段落渲染当前文本。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "挂载后 el 被赋予什么？\n<script>\n  let el;\n</script>\n<input bind:this={el} />",
    "options": [
      "字符串 input",
      "一个 store",
      "DOM 输入元素",
      "永远是 undefined"
    ],
    "correctIndex": 2,
    "explanation": "bind:this 在元素挂载后赋予渲染出的 DOM 节点。挂载前该变量为 undefined。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "这段代码初始渲染什么？\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}",
    "options": [
      "Welcome",
      "什么都不渲染",
      "两个段落都渲染",
      "Guest"
    ],
    "correctIndex": 3,
    "explanation": "if 条件初始为假，所以 else 分支渲染 Guest。将 ok 改为 true 会切换输出。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "当 level 为 2 时渲染哪段文本？\n<script>\n  let level = $state(2);\n</script>\n{#if level === 1}<p>Low</p>{:else if level === 2}<p>Mid</p>{:else}<p>High</p>{/if}",
    "options": [
      "High",
      "Mid",
      "Low",
      "什么都不渲染"
    ],
    "correctIndex": 1,
    "explanation": "匹配 2 的 else if 分支渲染 Mid。if 链中只渲染一个分支。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "这个 each 块输出什么？\n<script>\n  let items = [\"a\", \"b\"];\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}",
    "options": [
      "0: a 和 1: b",
      "1: a 和 2: b",
      "仅 a 和 b",
      "什么都不输出"
    ],
    "correctIndex": 0,
    "explanation": "each 块中的第二个声明是零基索引。输出是 0: a 后跟 1: b。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "这段标记保证了什么？\n<script>\n  let users = $state([{ id: 1, name: \"A\" }]);\n</script>\n{#each users as user (user.id)}\n  <p>{user.name}</p>\n{/each}",
    "options": [
      "按 id 排序元素",
      "允许重复 id",
      "重排时 DOM 节点按 id 匹配",
      "数组不能变化"
    ],
    "correctIndex": 2,
    "explanation": "键表达式识别每个元素，Svelte 会移动已有 DOM 节点而不是重建。键必须唯一。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "数组为空时渲染什么？\n{#each [] as x}\n  <p>{x}</p>\n{:else}\n  <p>Empty</p>\n{/each}",
    "options": [
      "什么都不渲染",
      "Empty",
      "undefined",
      "编译错误"
    ],
    "correctIndex": 1,
    "explanation": "当集合没有元素时，each 块的 else 分支渲染。这里数组为空，所以显示 Empty。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "使用下面的旧版组件时，<Card /> 渲染什么？\n<!-- Card.svelte -->\n<div><slot>Default</slot></div>",
    "options": [
      "空 div",
      "单词 slot",
      "编译错误",
      "div 内部的 Default"
    ],
    "correctIndex": 3,
    "explanation": "父组件没有提供内容时使用后备插槽内容。因此 div 中包含 Default。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "这个 snippet 渲染什么？\n{#snippet greeting(name)}\n  <p>Hi {name}</p>\n{/snippet}\n{@render greeting(\"Ada\")}",
    "options": [
      "Hi name",
      "Hi {name}",
      "Hi Ada",
      "什么都不渲染"
    ],
    "correctIndex": 2,
    "explanation": "snippet 参数接收 Ada，{@render} 插入 snippet 的标记。段落显示 Hi Ada。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "<Child><p>Hi</p></Child> 渲染什么？\n<!-- Child.svelte -->\n<script>\n  let { children } = $props();\n</script>\n<section>{@render children()}</section>",
    "options": [
      "<section></section>",
      "<p>Hi</p>",
      "<section><p>Hi</p></section>",
      "编译错误"
    ],
    "correctIndex": 2,
    "explanation": "在 runes 模式下，父标记被收集到 children snippet 中。渲染它会把段落放进 section。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "哪些元素会应用红色规则？\n<p class=\"red\">Text</p>\n<style>\n  .red { color: red; }\n</style>",
    "options": [
      "页面上所有 .red 元素",
      "没有元素",
      "仅 body 元素",
      "仅该组件中的元素"
    ],
    "correctIndex": 3,
    "explanation": "Svelte 通过添加生成的类，将选择器限定于该组件中的元素。其他地方的样式不受影响。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "这个样式块的效果是什么？\n<style>\n  :global(.danger) { color: red; }\n</style>",
    "options": [
      "规则被移除",
      "只有这个组件会应用它",
      "规则全局应用",
      "语法错误"
    ],
    "correctIndex": 2,
    "explanation": ":global() 让选择器脱离 Svelte 的限定范围。页面上任意 .danger 元素都能匹配。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "当 active 为真时，按钮有哪些类？\n<script>\n  let active = $state(true);\n</script>\n<button class=\"btn\" class:active={active}>Go</button>",
    "options": [
      "btn",
      "active",
      "btn active",
      "没有类"
    ],
    "correctIndex": 2,
    "explanation": "静态类与切换的类会合并。当 active 为真时，按钮同时有 btn 和 active。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "{@html} 插入什么？\n<script>\n  let markup = \"<b>Hi</b>\";\n</script>\n{@html markup}",
    "options": [
      "字面文本 <b>Hi</b>",
      "空字符串",
      "加粗的 Hi 文本",
      "编译错误"
    ],
    "correctIndex": 2,
    "explanation": "{@html} 将字符串作为标记注入而不转义。浏览器把 Hi 渲染为粗体。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "渲染出哪些数字？\n{#each [1, 2] as n}\n  {@const square = n * n}\n  <p>{square}</p>\n{/each}",
    "options": [
      "1 和 2",
      "两次 n * n",
      "什么都不渲染",
      "1 和 4"
    ],
    "correctIndex": 3,
    "explanation": "{@const} 在 each 块内部声明局部常量。渲染出的平方是 1 和 4。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "段落初始显示什么？\n<script>\n  import { writable } from \"svelte/store\";\n  const count = writable(0);\n</script>\n<p>{$count}</p>",
    "options": [
      "0",
      "$count",
      "undefined",
      "什么都不显示"
    ],
    "correctIndex": 0,
    "explanation": "$ 前缀自动订阅并渲染当前 store 值，即 0。组件销毁时 Svelte 会取消订阅。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "count 变为 3 后这个派生 store 包含什么？\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(1);\n  const double = derived(count, (v) => v * 2);\n</script>",
    "options": [
      "1",
      "2",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "derived 会根据来源重新计算，所以 count 为 3 时值是 6。回调接收来源的当前值。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "段落中显示什么？\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"key\", 42);\n  const value = getContext(\"key\");\n</script>\n<p>{value}</p>",
    "options": [
      "undefined",
      "key",
      "错误",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "初始化期间设置的上下文可被同一组件及其后代通过 getContext 读取。值为 42。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "日志何时输出？\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>",
    "options": [
      "服务器渲染期间",
      "每次更新时",
      "脚本运行之前",
      "第一次浏览器渲染之后"
    ],
    "correctIndex": 3,
    "explanation": "onMount 在组件首次于浏览器中渲染后运行一次。服务器端渲染期间永不运行。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "这个 action 挂载时做什么？\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />",
    "options": [
      "移除输入框",
      "聚焦输入框",
      "绑定其值",
      "应用过渡"
    ],
    "correctIndex": 1,
    "explanation": "元素挂载时 action 接收 DOM 节点。对节点调用 focus 会聚焦输入框。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "visible 变为 false 时发生什么？\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n{#if visible}<div transition:fade>Hi</div>{/if}",
    "options": [
      "div 立即移除",
      "div 仍留在 DOM 中",
      "编译错误",
      "div 在移除前淡出"
    ],
    "correctIndex": 3,
    "explanation": "if 块中元素的过渡会在元素加入或移除时播放。淡出在移除完成前运行。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "为什么这段标记必须放在带键的 each 块内？\n{#each items as item (item.id)}\n  <div animate:flip>{item.name}</div>\n{/each}",
    "options": [
      "Flip 需要一个 store",
      "Flip 只适用于输入框",
      "Flip 需要能按键匹配的 DOM 节点",
      "Flip 需要 transition"
    ],
    "correctIndex": 2,
    "explanation": "flip 动画在带键更新前后测量节点位置。带键 each 块让 Svelte 能在重排时匹配节点。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "这个元素监听什么？\n<script>\n  function onKey(e) { console.log(e.key); }\n</script>\n<svelte:window onkeydown={onKey} />",
    "options": [
      "窗口点击",
      "窗口上的 keydown 事件",
      "仅调整大小事件",
      "runes 模式下什么都不监听"
    ],
    "correctIndex": 1,
    "explanation": "svelte:window 无需 DOM 元素即可将监听器附加到 window 对象。Runes 模式使用 onkeydown 属性语法。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Child 接收什么 prop？\n<!-- Parent.svelte -->\n<Child {...{ title: \"Hi\" }} />",
    "options": [
      "没有 props",
      "仅 children",
      "编译错误",
      "title 设为 Hi"
    ],
    "correctIndex": 3,
    "explanation": "展开属性（spread attributes）将对象的每个属性作为 prop 传入。子组件接收值为 Hi 的 title。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "props"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "点击按钮后发生什么？\n<script>\n  let obj = $state.raw({ n: 0 });\n</script>\n<button onclick={() => obj.n++}>{obj.n}</button>",
    "options": [
      "标签变为 1",
      "编译错误",
      "对象被替换",
      "标签仍为 0"
    ],
    "correctIndex": 3,
    "explanation": "$state.raw 不会深度代理嵌套值。修改 obj.n 不会触发更新，所以渲染的标签仍为 0。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "total 的值是多少？\n<script>\n  let items = [1, 2, 3];\n  let total = $derived.by(() => items.reduce((a, b) => a + b, 0));\n</script>\n<p>{total}</p>",
    "options": [
      "0",
      "3",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "$derived.by 运行回调以计算派生值。数组的和是 6。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "这个 effect 何时记录日志？\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(n));\n</script>",
    "options": [
      "DOM 更新之后",
      "DOM 更新之前",
      "仅销毁时",
      "编译期间"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre 在 Svelte 应用 DOM 变化前运行。它是 runes 模式下 beforeUpdate 的对应物。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "选择第二个单选按钮后 choice 的值是什么？\n<script>\n  let choice = $state(\"a\");\n</script>\n<input type=\"radio\" bind:group={choice} value=\"a\" />\n<input type=\"radio\" bind:group={choice} value=\"b\" />",
    "options": [
      "a",
      "value",
      "b",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "bind:group 让共享变量与所选单选按钮的值保持同步。选择第二个单选按钮将 choice 设为 b。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "该段落获得什么内联样式？\n<script>\n  let color = $state(\"red\");\n</script>\n<p style:color={color}>Text</p>",
    "options": [
      "没有样式",
      "color: color",
      "class=\"red\"",
      "color: red"
    ],
    "correctIndex": 3,
    "explanation": "style 指令将 CSS 属性设为表达式值。该段落获得红色内联颜色。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "使用这个带键 each 块会发生什么？\n{#each [1, 1] as n (n)}\n  <p>{n}</p>\n{/each}",
    "options": [
      "渲染两个段落",
      "渲染一个段落",
      "重复键错误",
      "什么都不渲染"
    ],
    "correctIndex": 2,
    "explanation": "键在 each 块内必须唯一。重复键会报错，因为 Svelte 无法可靠匹配元素。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "这段标记最终出现在哪里？\n<svelte:head>\n  <title>Page</title>\n</svelte:head>",
    "options": [
      "组件主体内部",
      "文档 body 的末尾",
      "哪里都不出现",
      "文档的 head 中"
    ],
    "correctIndex": 3,
    "explanation": "svelte:head 将其内容放进文档 head。它常用于标题和 meta 标签。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "components",
      "template-syntax"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Promise pending 期间显示什么？\n<script>\n  let promise = new Promise((r) => setTimeout(() => r(\"done\"), 100));\n</script>\n{#await promise}\n  <p>Loading</p>\n{:then value}\n  <p>{value}</p>\n{/await}",
    "options": [
      "Loading",
      "done",
      "什么都不显示",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "await 块的 pending 分支会渲染，直到 Promise resolve。之后 then 分支显示 done。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "这个组件销毁时记录什么？\n<script>\n  import { onDestroy } from \"svelte\";\n  onDestroy(() => console.log(\"bye\"));\n</script>",
    "options": [
      "每次更新时",
      "组件被销毁时",
      "浏览器里从不运行",
      "服务器渲染期间"
    ],
    "correctIndex": 1,
    "explanation": "onDestroy 安排回调在组件移除时运行。它仅在浏览器中运行。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "哪个文件定义 /about 的页面？\nsrc/routes/\n  about/\n    +page.svelte\n    +layout.svelte",
    "options": [
      "src/routes/about/+page.svelte",
      "src/routes/about.svelte",
      "src/pages/about.svelte",
      "src/routes/about/index.svelte"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit 将目录路径映射为 URL，并用 +page.svelte 作为该路由组件。布局会包住它。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "data.id 可用值是什么？\nFile: +page.js at src/routes/user/[id]\nexport const load = ({ params }) => ({ id: params.id });\nURL: /user/42",
    "options": [
      "42",
      "id",
      "undefined",
      "[id]"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit 通过 load 函数中的 params 提供路由参数。返回的属性在页面组件中成为 data。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "该模块中哪个函数处理表单 POST？\nFile: +page.server.js\nexport const actions = {\n  default: async ({ request }) => ({ ok: true })\n};",
    "options": [
      "load",
      "默认 action",
      "onSubmit",
      "GET 处理器"
    ],
    "correctIndex": 1,
    "explanation": "默认表单 action 处理页面 POST 提交。SvelteKit 用 Request 对象调用它。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "这个 compile 调用生成什么？\nimport { compile } from \"svelte/compiler\";\nconst out = compile(source, { generate: \"server\" });",
    "options": [
      "浏览器 DOM 代码",
      "服务器端渲染代码",
      "仅 CSS",
      "仅 JSON AST"
    ],
    "correctIndex": 1,
    "explanation": "generate 选项选择客户端或服务器输出。使用 server 会产生用于 SSR 的代码。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "测试中哪个库渲染这个组件？\nimport { render } from \"@testing-library/svelte\";\nimport App from \"./App.svelte\";\nconst result = render(App);",
    "options": [
      "svelte/store",
      "@testing-library/svelte",
      "svelte/transition",
      "vitest/dom"
    ],
    "correctIndex": 1,
    "explanation": "@testing-library/svelte 的 render 辅助函数为测试挂载组件。它可与 Vitest 等测试运行器配合。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Svelte 发出哪种警告？\n<script>\n  function go() { console.log(\"go\"); }\n</script>\n<div onclick={go}>Click</div>",
    "options": [
      "未使用的 CSS 选择器",
      "缺少 each 键",
      "已弃用的 rune",
      "不可交互元素带有点击处理器"
    ],
    "correctIndex": 3,
    "explanation": "Svelte 会因无障碍而标记不可交互元素上的点击处理器。请使用按钮，或加上键盘处理和 role。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "初始选中哪个选项？\n<script>\n  let value = $state(\"b\");\n</script>\n<select bind:value>\n  <option value=\"a\">A</option>\n  <option value=\"b\">B</option>\n</select>",
    "options": [
      "A",
      "无",
      "总是第一项",
      "B"
    ],
    "correctIndex": 3,
    "explanation": "select 上的 bind:value 将值等于状态变量的选项匹配上。由于 value 是 b，所以选中 B 选项。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Svelte 组件用什么扩展名来标识？",
    "options": [
      ".svelte",
      ".svlt",
      ".component",
      ".html"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 组件写在 .svelte 文件中，这类文件整合脚本、标记与样式。编译器把每一个文件变为 JavaScript 模块。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "哪种标记语法把 JavaScript 表达式插入 DOM？",
    "options": [
      "[[expression]]",
      "{expression}",
      "${expression}",
      "@expression"
    ],
    "correctIndex": 1,
    "explanation": "花括号将 JavaScript 表达式的值插入标记。依赖的响应式值变更时，该表达式会重新求值。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Svelte 5 中 $state 如何处理对象值？",
    "options": [
      "冻结对象",
      "用深层响应式代理包装对象",
      "将每个键都转为 store",
      "使对象只读"
    ],
    "correctIndex": 1,
    "explanation": "$state 对普通对象和数组做深层代理，从而追踪嵌套修改。不需要代理时使用 $state.raw。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "哪种语法在 Svelte 中声明旧式响应式语句？",
    "options": [
      "@reactive",
      "#each",
      "$:",
      "::"
    ],
    "correctIndex": 2,
    "explanation": "$: 开头的标签在旧版模式下随依赖变化而重新运行。Runes 模式禁止这一写法。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "哪种 rune 读取传给 Svelte 5 组件的 props？",
    "options": [
      "$bindable",
      "$state",
      "$effect",
      "$props"
    ],
    "correctIndex": 3,
    "explanation": "$props 返回 props 对象，可以在组件顶层解构。它在 runes 模式下替代 export let。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Svelte 5 runes 模式下哪个属性监听点击事件？",
    "options": [
      "on:click=\"handler\"",
      "onclick={handler}",
      "@click=\"handler\"",
      "click={handler}"
    ],
    "correctIndex": 1,
    "explanation": "Runes 模式使用 onclick 这类标准事件属性并传入函数值。on: 指令属于旧版语法。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "哪个旧版事件修饰符会对事件执行 preventDefault()？",
    "options": [
      "|once",
      "|stopPropagation",
      "|preventDefault",
      "|capture"
    ],
    "correctIndex": 2,
    "explanation": "preventDefault 修饰符可阻止浏览器的默认动作。它与旧版 on: 指令一起工作。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "哪个指令与输入值形成双向绑定？",
    "options": [
      "on:value",
      "use:value",
      "value={}",
      "bind:value"
    ],
    "correctIndex": 3,
    "explanation": "bind:value 让输入值与可写变量同步。任一方向变化都会更新另一方。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "哪个块仅当条件为真时才渲染标记？",
    "options": [
      "{#if}",
      "{#when}",
      "{#show}",
      "{#case}"
    ],
    "correctIndex": 0,
    "explanation": "条件为真值时，if 块渲染其内容。它可以包含 else if 和 else 分支。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "哪种 each 语法为 Svelte 中每一项赋稳定的键？",
    "options": [
      "{#each items as item key item}",
      "{#each items as item (item.id)}",
      "{#each items keyed as item}",
      "{#each items as item #id}"
    ],
    "correctIndex": 1,
    "explanation": "键放在项名之后的圆括号中。列表重排时，键让 Svelte 保留组件状态。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "父组件通过哪个指令填充旧版插槽？",
    "options": [
      "{#fill}",
      "slot={}",
      "let:",
      "{@slot}"
    ],
    "correctIndex": 1,
    "explanation": "父组件在元素上设置 slot 属性，从而把它放进子组件的具名插槽。Runes 模式下旧版插槽被 snippets 替代。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "定义和渲染 Svelte snippet 的一组语法是什么？",
    "options": [
      "{#define} 和 {@use}",
      "{#part} 和 {@show}",
      "{#fragment} 和 {@insert}",
      "{#snippet} 和 {@render}"
    ],
    "correctIndex": 3,
    "explanation": "Snippet 用 {#snippet name(...)} 声明，用 {@render name(...)} 渲染。Snippets 是带作用域参数的可复用标记片段。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": ".svelte 组件中样式规则的默认作用域是什么？",
    "options": [
      "整个文档全局",
      "限定于该组件",
      "仅 SSR 时应用",
      "仅应用到子组件"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 给匹配元素加生成的类，从而限定组件 CSS 的范围。要脱离限定请使用 :global。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Svelte 5 中，哪个 prop 接收组件标签之间传入的子内容？",
    "options": [
      "slots",
      "children",
      "content",
      "fragment"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 通过 children prop 传递子内容。组件可用 $props 读取，并通过 {@render children()} 渲染。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "哪个旧版修饰符在首次调用后移除事件监听器？",
    "options": [
      "|preventDefault",
      "|stopPropagation",
      "|once",
      "|passive"
    ],
    "correctIndex": 2,
    "explanation": "once 修饰符至多调用一次处理器，随后移除监听器。它可与旧版 on: 指令一起使用。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Svelte store 契约要求 store 提供什么？",
    "options": [
      "set 方法和 get 方法",
      "通知订阅者的 subscribe 方法",
      "value 属性和 destroy 方法",
      "$state 代理和 update 方法"
    ],
    "correctIndex": 1,
    "explanation": "Store 是任何带 subscribe 方法的对象：它以当前值调用订阅者，并返回取消订阅函数。可写 store 还增加 set 与 update。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "哪种 store 暴露值但没有公开的 set 方法？",
    "options": [
      "readable",
      "writable",
      "derived",
      "mutable"
    ],
    "correctIndex": 0,
    "explanation": "readable store 以初始值起步，通过 start 函数控制更新。使用者只能订阅，不能直接设值。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "哪种 writable store 方法接收当前值并返回下一值？",
    "options": [
      "subscribe",
      "get",
      "update",
      "read"
    ],
    "correctIndex": 2,
    "explanation": "update 传入当前值调用函数，并保存其返回值。set 则直接替换值。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "derived store 辅助函数返回什么？",
    "options": [
      "普通值",
      "基于一个或多个 store 的新 store",
      "组件上下文的键",
      "Svelte action"
    ],
    "correctIndex": 1,
    "explanation": "derived 创建一个 readable store，其值由其他 store 计算得到。任一依赖变化时它都会更新。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "何时应调用 setContext 和 getContext？",
    "options": [
      "第一次 DOM 更新之后",
      "仅在事件处理器中",
      "仅服务器渲染期间",
      "组件初始化期间"
    ],
    "correctIndex": 3,
    "explanation": "上下文必须在组件初始化期间设定与读取。除非它包含响应式值，否则上下文值本身不是响应式的。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "什么会使 Svelte 组件进入 runes 模式？",
    "options": [
      "使用 $state 或 $derived 等 rune",
      "导入任意 Svelte 组件",
      "添加样式块",
      "使用 script 标签"
    ],
    "correctIndex": 0,
    "explanation": "组件使用 runes 时启用 runes 模式，编译器配置也可启用它。该模式下旧版响应式语句不可用。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "$state.raw 相比 $state 改变了什么？",
    "options": [
      "使值只读",
      "避免深层代理，仅响应重新赋值",
      "将值转为 store",
      "延迟更新到 onMount"
    ],
    "correctIndex": 1,
    "explanation": "$state.raw 保留所赋值本身而不创建深层代理。嵌套修改不被追踪，因此必须重新赋值该变量。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "哪个辅助函数为 $state 代理创建普通快照？",
    "options": [
      "$state.raw",
      "$effect.tracking",
      "$state.snapshot",
      "$props.snapshot"
    ],
    "correctIndex": 2,
    "explanation": "$state.snapshot 去掉响应式值的代理，返回普通副本。在记录日志或把状态送出响应式系统前，这很有用。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "哪种 rune 支持多行函数体来计算值？",
    "options": [
      "$derived.by",
      "$effect.pre",
      "$state.raw",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by 接受函数，并在响应式依赖变化时重新计算。表达式对 $derived 过于复杂时可用它。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "标准 $effect 在浏览器中何时运行？",
    "options": [
      "编译期间",
      "组件脚本执行之前",
      "DOM 更新之后",
      "仅在服务器上"
    ],
    "correctIndex": 2,
    "explanation": "$effect 在挂载后、以及相关状态变化应用到 DOM 后运行。Effects 在服务器渲染期间不运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "哪个生命周期钩子仅在浏览器中组件挂载后运行？",
    "options": [
      "onMount",
      "onDestroy",
      "setContext",
      "beforeUpdate"
    ],
    "correctIndex": 0,
    "explanation": "onMount 在浏览器中组件挂载后运行，不在 SSR 中运行。它可以返回清理函数。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Svelte action 的安装函数可以返回什么？",
    "options": [
      "新组件",
      "CSS 类名字符串",
      "带 update 和 destroy 方法的对象",
      "store 订阅"
    ],
    "correctIndex": 2,
    "explanation": "Action 接收元素和可选参数，然后可返回带 update 与 destroy 钩子的对象。参数变化时运行 update。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "哪些指令在元素进入和离开 DOM 时应用过渡？",
    "options": [
      "animate: 与 bind:",
      "合称为 transition: 的 in: 与 out:",
      "use: 与 on:",
      "class: 与 style:"
    ],
    "correctIndex": 1,
    "explanation": "transition: 同时应用进入和离开行为。in: 只应用进入，out: 只应用离开。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "animate: 指令可以用在什么地方？",
    "options": [
      "带键 each 块的直接子元素上",
      "任意普通 HTML 属性上",
      "组件 prop 上",
      "body 元素上"
    ],
    "correctIndex": 0,
    "explanation": "动画适用于带键 each 块直接子元素。带键列表变化时，flip 辅助函数为重新定位做动画。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "哪个 SvelteKit 文件创建路由的界面？",
    "options": [
      "+page.js",
      "+layout.js",
      "+page.svelte",
      "+server.svelte"
    ],
    "correctIndex": 2,
    "explanation": "+page.svelte 文件定义该路由渲染的组件。邻近的 +layout.svelte 文件包住子页面。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "哪个 SvelteKit 路由文件夹捕获动态路径段？",
    "options": [
      "{slug}",
      "[slug]",
      "<slug>",
      ":slug"
    ],
    "correctIndex": 1,
    "explanation": "名为 [slug] 的目录匹配一个动态段，并通过 params 暴露其值。剩余参数使用 [...rest]。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "SvelteKit 页面如何接收 load 函数返回的数据？",
    "options": [
      "名为 load 的全局 store",
      "仅通过 getContext",
      "通过 action 参数",
      "通过 data prop"
    ],
    "correctIndex": 3,
    "explanation": "Load 函数的结果以 data prop 形式提供给页面。在 runes 模式下，页面可用 $props 读取它。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "哪个 SvelteKit 指令渐进增强表单？",
    "options": [
      "use:enhance",
      "bind:form",
      "on:submit|preventDefault",
      "enhance={true}"
    ],
    "correctIndex": 0,
    "explanation": "来自 $app/forms 的 enhance action 拦截表单提交并使用 form action，无需整页刷新。JavaScript 未加载前表单仍可工作。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "哪个页面选项禁用 SvelteKit 页面的服务器端渲染？",
    "options": [
      "export const csr = false",
      "export const ssr = false",
      "export const prerender = false",
      "export const hydrate = false"
    ],
    "correctIndex": 1,
    "explanation": "将 ssr 设为 false 会阻止页面在服务器上渲染。页面标记改为在浏览器中产生。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Svelte 编译结果的哪个属性包含生成的 JavaScript？",
    "options": [
      "ast.code",
      "css.code",
      "js.code",
      "dom.code"
    ],
    "correctIndex": 2,
    "explanation": "编译器返回 js 对象，其 code 属性存放生成的模块。CSS 输出单独放在 css.code 下。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "哪个 Vite 插件在 Vite 配置中启用 SvelteKit？",
    "options": [
      "来自 svelte/compiler 的 svelte()",
      "来自 svelte/compiler 的 compile()",
      "来自 @sveltejs/kit 的 kit()",
      "来自 @sveltejs/kit/vite 的 sveltekit()"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit 项目通常在 Vite 的 plugins 数组中注册 sveltekit()。该插件接通路由、编译与开发工具。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "哪个 script 属性在 Svelte 组件内启用 TypeScript？",
    "options": [
      "lang=\"ts\"",
      "type=\"typescript\"",
      "ts={true}",
      "compiler=\"ts\""
    ],
    "correctIndex": 0,
    "explanation": "带 lang=\"ts\" 的 script 块会按 TypeScript 预处理。svelte-check 工具检查组件类型。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "典型 Svelte 单元测试中哪个辅助函数渲染组件？",
    "options": [
      "mountComponent",
      "render",
      "createRoot",
      "compileComponent"
    ],
    "correctIndex": 1,
    "explanation": "Testing Library 提供 render，把组件挂到测试 DOM 中。之后可用 getByRole 等查询检查渲染输出。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "调试时 Svelte DevTools 中哪项功能最有用？",
    "options": [
      "压缩生产环境 CSS",
      "查看组件树和当前状态",
      "生成路由类型",
      "在服务器上编译组件"
    ],
    "correctIndex": 1,
    "explanation": "Svelte DevTools 显示组件层级，让开发者查看响应式值。SvelteKit 也记录了浏览器调试工作流。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "哪段标记最可能触发 Svelte 无障碍警告？",
    "options": [
      "<button type=\"button\">Save</button>",
      "<label for=\"name\">Name</label>",
      "<img src=\"cat.png\">",
      "<input id=\"name\">"
    ],
    "correctIndex": 2,
    "explanation": "图片需要有意义的替代文本，所以缺少 alt 属性会触发 a11y 警告。Svelte 在编译期报告无障碍问题。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "data-sveltekit-preload-data=\"hover\" 会鼓励 SvelteKit 做什么？",
    "options": [
      "在悬停时预加载链接代码与数据",
      "禁用客户端导航",
      "仅预取图片",
      "强制整份文档重载"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit 可以在用户悬停时预加载链接的代码与数据。这能降低感知到的导航延迟。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "sveltekit"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "哪个适配器从 SvelteKit 产出完全静态的网站？",
    "options": [
      "adapter-node",
      "adapter-auto",
      "adapter-static",
      "adapter-vercel"
    ],
    "correctIndex": 2,
    "explanation": "adapter-static 将路由预渲染为静态文件。它要求相关路由可预渲染。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "哪个辅助函数通过立即订阅再取消订阅来一次读取 store 值？",
    "options": [
      "subscribeOnce",
      "read",
      "get",
      "snapshot"
    ],
    "correctIndex": 2,
    "explanation": "get 订阅 store，捕获当前值后取消订阅。它是 svelte/store 的便捷辅助函数。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "readable store 的 start 函数何时运行？",
    "options": [
      "模块求值时",
      "所有订阅者移除之后",
      "每次 set 调用时",
      "首位订阅者订阅时"
    ],
    "correctIndex": 3,
    "explanation": "start 函数在首位订阅者订阅时运行。它可以返回在最后一位订阅者离开时运行的清理函数。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "哪种 derived store 调用同时监听两个 store 并合并它们的值？",
    "options": [
      "derived([a, b], ([$a, $b]) => $a + $b)",
      "derived(a, b)",
      "combine(a, b)",
      "writable([a, b])"
    ],
    "correctIndex": 0,
    "explanation": "derived 的第一个参数可以是 store 数组。回调按相同顺序接收各个依赖的当前值。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "哪个 Svelte 函数在不读取值的情况下检查上下文键是否存在？",
    "options": [
      "getContext",
      "hasContext",
      "setContext",
      "readContext"
    ],
    "correctIndex": 1,
    "explanation": "hasContext 对给定键返回布尔值。与 setContext、getContext 一样，它必须在组件初始化期间调用。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "从 $effect 返回的函数有什么作用？",
    "options": [
      "定义下一个 effect 依赖",
      "取消组件挂载",
      "清理上一次 effect 的运行",
      "将 effect 转为派生值"
    ],
    "correctIndex": 2,
    "explanation": "Effect 可以返回清理函数。Svelte 在 effect 再次运行前调用它，组件销毁时也会调用。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "哪个生命周期钩子在组件销毁前紧邻运行？",
    "options": [
      "onMount",
      "beforeUpdate",
      "afterUpdate",
      "onDestroy"
    ],
    "correctIndex": 3,
    "explanation": "onDestroy 在拆除前运行，可释放计时器或订阅。它也会在为 SSR 创建组件时运行，所以仅浏览器的清理需小心。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "哪个 SvelteKit 文件包住路由目录下的每个页面？",
    "options": [
      "+layout.svelte",
      "+page.js",
      "+error.svelte",
      "+app.html"
    ],
    "correctIndex": 0,
    "explanation": "+layout.svelte 文件在其子路由周围渲染共享标记。布局可以嵌套，将共享界面限定在路由树的一部分。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "哪个 SvelteKit 模块可以定义仅服务器的 load 函数和表单 action？",
    "options": [
      "+page.js",
      "+layout.js",
      "+page.server.js",
      "+server.js"
    ],
    "correctIndex": 2,
    "explanation": "+page.server.js 模块仅在服务器上运行。它可以使用密钥与数据库访问，并可导出供表单使用的 actions。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "单击一次后，段落中显示什么？\n<script>\n  let n = $state(4);\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>",
    "options": [
      "4",
      "5",
      "{n}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "单击处理函数将响应式状态从 4 增加到 5。段落会反映新值。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "段落中渲染了什么？\n<script>\n  let n = $state(3);\n  let doubled = $derived(n * 2);\n</script>\n<p>{doubled}</p>",
    "options": [
      "6",
      "3",
      "n * 2",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "$derived 在 n 等于 3 时计算 n * 2。段落渲染出 6。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "挂载时和单击一次后分别记录了什么？\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n<button onclick={() => n = 1}>Set</button>",
    "options": [
      "先 1 后 0",
      "先 0 后 1",
      "仅 0",
      "浏览器中没有任何输出"
    ],
    "correctIndex": 1,
    "explanation": "该 effect 在挂载后以 0 运行一次。将 n 改为 1 会再安排一次运行，记录下 1。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "<Card name=\"Ada\" /> 会渲染什么？\n<!-- Card.svelte -->\n<script>\n  let { name } = $props();\n</script>\n<p>{name}</p>",
    "options": [
      "{name}",
      "undefined",
      "Ada",
      "name"
    ],
    "correctIndex": 2,
    "explanation": "$props 返回 props 对象，解构读取 name。传入的值 Ada 会渲染到段落中。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "该表单提交时会发生什么？\n<script>\n  let done = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); done = true; }}>\n  <button>Send</button>\n</form>",
    "options": [
      "浏览器跳转离开当前页面",
      "默认行为被阻止，done 变为 true",
      "发生编译错误",
      "处理函数运行两次"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault 会阻止浏览器跳转。然后处理函数将 done 设置为 true。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "输入 hi 后段落中会出现什么？\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
    "options": [
      "空字符串",
      "undefined",
      "{text}",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "bind:value 会将每次输入变化写入 text。段落渲染当前输入值。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "初始时渲染了什么？\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}",
    "options": [
      "Guest",
      "Welcome",
      "两个段落都渲染",
      "什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "if 条件为 false，因此渲染 else 分支的 Guest。if 链中只渲染一个分支。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "单击按钮后会渲染什么？\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n<button onclick={() => items = [\"b\", \"a\"]}>Flip</button>\n{#each items as item (item)}<p>{item}</p>{/each}",
    "options": [
      "先 a 后 b",
      "什么都不渲染",
      "先 b 后 a",
      "两个空项"
    ],
    "correctIndex": 2,
    "explanation": "单击后数组被替换为 b 在前、a 在后。带 key 的 each 块按此顺序渲染项。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "该代码片段会渲染什么？\n{#snippet label(text)}\n  <b>{text}</b>\n{/snippet}\n{@render label(\"Go\")}",
    "options": [
      "<b>Go</b>",
      "<b>text</b>",
      "{@render label(\"Go\")}",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "该 snippet 以 Go 作为 text 参数接收。渲染该 snippet 会生成一个包含 Go 的粗体元素。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "该脚本会记录什么？\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(2);\n  n.subscribe((v) => console.log(v));\n  n.set(5);\n</script>",
    "options": [
      "仅 5",
      "先 2 后 5",
      "什么都不记录",
      "一个错误"
    ],
    "correctIndex": 1,
    "explanation": "订阅时会立即收到当前值 2。调用 set 后，订阅者会收到 5。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "该脚本会记录什么？\n<script>\n  import { readable } from \"svelte/store\";\n  const label = readable(\"ready\", () => {});\n  label.subscribe((v) => console.log(v));\n</script>",
    "options": [
      "什么都不记录",
      "ready 两次",
      "ready",
      "一个错误"
    ],
    "correctIndex": 2,
    "explanation": "readable store 在被订阅时会传出其当前值。因此订阅者记录一次 ready。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "该脚本会记录什么？\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const squared = derived(n, ($n) => $n * $n);\n  squared.subscribe((v) => console.log(v));\n  n.set(3);\n</script>",
    "options": [
      "仅 4",
      "先 4 后 9",
      "仅 9",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "derived store 初始为 4，并通知其订阅者。将源设置为 3 后重新计算并记录 9。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Child 会渲染什么？\n<!-- Parent.svelte -->\n<script>import { setContext } from \"svelte\"; setContext(\"theme\", \"dark\");</script>\n<Child />\n<!-- Child.svelte -->\n<script>import { getContext } from \"svelte\"; const theme = getContext(\"theme\");</script>\n<p>{theme}</p>",
    "options": [
      "undefined",
      "{theme}",
      "light",
      "dark"
    ],
    "correctIndex": 3,
    "explanation": "父组件在初始化期间设置 theme 上下文。子组件读取同一 key 并渲染 dark。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "日志何时出现？\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n<p>Ready</p>",
    "options": [
      "在服务器和浏览器中",
      "仅在浏览器挂载后",
      "编译时",
      "从不出现"
    ],
    "correctIndex": 1,
    "explanation": "onMount 仅在浏览器中、组件挂载后运行。服务端渲染期间不会运行。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "当 div 被挂载然后卸载时，会记录什么？\n<script>\n  function ping(node) {\n    console.log(\"action\");\n    return { destroy() { console.log(\"gone\"); } };\n  }\n</script>\n<div use:ping></div>",
    "options": [
      "先 action 后 gone",
      "仅 gone",
      "仅 action",
      "两者都没有"
    ],
    "correctIndex": 0,
    "explanation": "action 函数体在元素挂载时运行。其 destroy 钩子在元素被移除时运行。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "单击 Hide 时会发生什么？\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n<button onclick={() => visible = false}>Hide</button>\n{#if visible}<p transition:fade>Bye</p>{/if}",
    "options": [
      "元素会立即被移除",
      "元素在移除前淡出",
      "元素通过 CSS 隐藏",
      "发生编译错误"
    ],
    "correctIndex": 1,
    "explanation": "transition:fade 在块被移除时应用退场过渡。Svelte 会让元素保留在 DOM 中直到淡出完成。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "单击 Swap 时会发生什么？\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([{ id: 1 }, { id: 2 }]);\n  function swap() { items = items.slice().reverse(); }\n</script>\n<button onclick={swap}>Swap</button>\n{#each items as item (item.id)}\n  <p animate:flip>{item.id}</p>\n{/each}",
    "options": [
      "发生编译错误",
      "没有任何元素移动",
      "带 key 的段落会动画移动到新位置",
      "只剩下第一项"
    ],
    "correctIndex": 2,
    "explanation": "each 块带有 key，因此 flip 能在重排后匹配元素。它会让段落动画移动到新位置。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "哪个 URL 会渲染该组件？\n<!-- src/routes/about/+page.svelte -->\n<h1>About</h1>",
    "options": [
      "/src/routes/about",
      "/pages/about",
      "在存在 load 文件之前什么都不渲染",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit 将 routes 目录结构映射为 URL。about 下的 +page.svelte 会在 /about 渲染。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "在 /blog/hello 会渲染什么？\n<!-- src/routes/blog/[slug]/+page.js -->\nexport const load = ({ params }) => ({ slug: params.slug });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<p>{data.slug}</p>",
    "options": [
      "slug",
      "hello",
      "/blog/hello",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "动态段值 hello 在 load 函数中以 params.slug 提供。返回的 data prop 会渲染 hello。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "页面会渲染什么？\n<!-- +page.js -->\nexport const load = () => ({ title: \"News\" });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<h1>{data.title}</h1>",
    "options": [
      "title",
      "undefined",
      "{data.title}",
      "News"
    ],
    "correctIndex": 3,
    "explanation": "load 函数在其 data 对象中返回 title。页面以 data 接收该对象并渲染 News。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "表单提交时会发生什么？\n<script>\n  import { enhance } from \"$app/forms\";\n</script>\n<form method=\"POST\" use:enhance>\n  <button>Save</button>\n</form>",
    "options": [
      "总是发生整页跳转",
      "提交被增强处理，无需整页刷新",
      "发生编译错误",
      "请求方法变为 GET"
    ],
    "correctIndex": 1,
    "explanation": "enhance action 会拦截 POST，并通过 SvelteKit 的表单操作提交。页面不会整页刷新。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "服务器为该页发送什么？\n<!-- +page.js -->\nexport const ssr = false;\n<!-- +page.svelte -->\n<script>\n  let text = $state(\"client\");\n</script>\n<p>{text}</p>",
    "options": [
      "包含 client 的 HTML",
      "服务器上没有页面组件标记",
      "编译错误",
      "包含单词 text 的 HTML"
    ],
    "correctIndex": 1,
    "explanation": "将 ssr 设置为 false 后，页面组件不会在服务器上渲染。其标记在浏览器中创建。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "js.code 包含什么？\n<script>\n  import { compile } from \"svelte/compiler\";\n  const { js } = compile(\"<p>Hi</p>\", { generate: \"client\" });\n</script>",
    "options": [
      "原始标记",
      "仅解析后的抽象语法树",
      "编译后的 JavaScript 模块",
      "仅组件的 CSS"
    ],
    "correctIndex": 2,
    "explanation": "compile 会返回一个 js 对象，其 code 属性中包含生成的 JavaScript。CSS 输出则单独返回。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "哪个插件数组能正确启动该 SvelteKit 应用？\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });",
    "options": [
      "plugins: [svelte()]",
      "不需要任何插件",
      "plugins: [compile()]",
      "plugins: [sveltekit()]"
    ],
    "correctIndex": 3,
    "explanation": "来自 @sveltejs/kit/vite 的 sveltekit 插件提供了所需的 SvelteKit 构建集成。所示配置正确。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "当使用 <Child /> 时，svelte-check 会报告什么？\n<!-- Child.svelte -->\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n<p>{count}</p>",
    "options": [
      "没有错误",
      "缺少必填 prop count",
      "count 必须是字符串",
      "该 interface 语法无效"
    ],
    "correctIndex": 1,
    "explanation": "Props 接口要求传入 count，但父组件没有传入任何 prop。svelte-check 会报告缺少必填 prop。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "渲染后并单击一次，button.textContent 是什么？\n<!-- Counter.svelte -->\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>Count {n}</button>",
    "options": [
      "Count 0",
      "Count 1",
      "1",
      "一个错误"
    ],
    "correctIndex": 1,
    "explanation": "按钮初始文本是 Count 0。单击会递增 n，因此响应式标记会更新为 Count 1。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "哪种 DevTools 视图最适合在单击后查看 visible？\n<script>\n  let visible = $state(false);\n</script>\n<button onclick={() => visible = !visible}>Toggle</button>\n{#if visible}<p>Open</p>{/if}",
    "options": [
      "网络请求",
      "组件树和状态",
      "CSS 网格叠加层",
      "包分析器"
    ],
    "correctIndex": 1,
    "explanation": "Svelte DevTools 可以显示组件层级和当前响应式值。这很适合在交互后查看 visible。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "最可能出现哪种编译警告？\n<img src=\"cat.png\">\n<button onclick={() => {}}>Save</button>",
    "options": [
      "图片没有 alt 属性",
      "按钮需要一个 class",
      "图片需要一个 id",
      "没有任何警告"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 会警告图片缺少替代文本。有意义的 alt 文本是无障碍标记的一部分。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "该链接要求 SvelteKit 做什么？\n<a href=\"/docs\" data-sveltekit-preload-data=\"hover\">Docs</a>",
    "options": [
      "在悬停时预加载代码和数据",
      "强制整页刷新",
      "仅预取图片",
      "禁用客户端路由"
    ],
    "correctIndex": 0,
    "explanation": "preload data 属性会告诉 SvelteKit 在用户悬停时加载目标路由的代码和数据。这样后面的跳转会更快。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "sveltekit"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "该配置针对哪种部署？\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// +layout.js\nexport const prerender = true;",
    "options": [
      "静态文件",
      "仅 Node 服务器",
      "没有构建输出",
      "仅动态服务端渲染"
    ],
    "correctIndex": 0,
    "explanation": "adapter-static 会将预渲染页面写为静态文件。prerender 设置使路由符合该输出要求。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "该组件编译时会发生什么？\n<script>\n  let n = $state(0);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
    "options": [
      "编译成功且无输出差异",
      "仅发出警告",
      "在 runes 模式中属于编译错误",
      "doubled 保持为 0"
    ],
    "correctIndex": 2,
    "explanation": "使用 $state 会让组件进入 runes 模式。其中不允许旧式响应式语句，因此编译失败。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "单击 Mutate 后显示什么？\n<script>\n  let user = $state.raw({ name: \"Ada\" });\n</script>\n<button onclick={() => user.name = \"Grace\"}>Mutate</button>\n<p>{user.name}</p>",
    "options": [
      "Grace",
      "Ada",
      "编译错误",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "$state.raw 不会代理嵌套属性，因此这处修改不会被追踪。重新赋值 user 才会触发更新。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "plain 是什么？\n<script>\n  let user = $state({ name: \"Ada\" });\n  const plain = $state.snapshot(user);\n</script>\n<p>{plain.name}</p>",
    "options": [
      "响应式代理",
      "包含 Ada 的普通对象",
      "一个 store",
      "编译错误"
    ],
    "correctIndex": 1,
    "explanation": "$state.snapshot 会去掉值的响应性并返回普通快照。段落渲染 Ada。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "初始时渲染了什么？\n<script>\n  let n = $state(2);\n  let result = $derived.by(() => {\n    const values = [];\n    for (let i = 0; i < n; i++) values.push(i);\n    return values;\n  });\n</script>\n<p>{result.join(\",\")}</p>",
    "options": [
      "0,1",
      "0,1,2",
      "空字符串",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by 从 0 构建数组直到 n 减 1。当 n 等于 2 时，连接后的输出是 0,1。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "挂载后和单击一次后会记录什么？\n<script>\n  let id = $state(1);\n  $effect(() => {\n    console.log(\"watch\", id);\n    return () => console.log(\"cleanup\", id);\n  });\n</script>\n<button onclick={() => id = 2}>Next</button>",
    "options": [
      "watch 1, watch 2",
      "cleanup 1, watch 2",
      "watch 1, cleanup 1, watch 2",
      "仅 watch 2"
    ],
    "correctIndex": 2,
    "explanation": "第一次运行记录 watch 1。在响应 2 之前，Svelte 先运行 cleanup 1，然后新 effect 记录 watch 2。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "日志何时运行？\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(\"pre\", n));\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>",
    "options": [
      "DOM 更新之前",
      "仅在 DOM 更新之后",
      "仅在服务器上",
      "从不运行"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre 在 Svelte 将状态变化应用到 DOM 之前运行。普通 $effect 在 DOM 更新后运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "服务器 HTML 中以及水合后的文本分别是什么？\n<script>\n  import { onMount } from \"svelte\";\n  let text = $state(\"server\");\n  onMount(() => text = \"browser\");\n</script>\n<p>{text}</p>",
    "options": [
      "先 browser 后 browser",
      "先 server 后 server",
      "先 server 后 browser",
      "先无内容后 browser"
    ],
    "correctIndex": 2,
    "explanation": "服务端渲染使用初始值 server。onMount 在客户端水合后将值改为 browser。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "初始时和单击 Change 后分别记录什么？\n<script>\n  function mark(node, value) {\n    console.log(value);\n    return { update(next) { console.log(next); } };\n  }\n  let label = $state(\"a\");\n</script>\n<div use:mark={label}></div>\n<button onclick={() => label = \"b\"}>Change</button>",
    "options": [
      "仅 a",
      "先 a 后 b",
      "仅 b",
      "什么都不记录"
    ],
    "correctIndex": 1,
    "explanation": "action 在挂载时会收到初始参数。参数变化时，update 会以新值被调用。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "单击 Show 时会发生什么？\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly>Hello</p>{/if}",
    "options": [
      "段落飞入",
      "段落飞出",
      "发生编译错误",
      "段落无动画地出现"
    ],
    "correctIndex": 0,
    "explanation": "in: 指令在元素进入时应用入场过渡。fly 过渡会为这次入场制作动画。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "单击 Close 时会发生什么？\n<script>\n  import { slide } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p out:slide>Panel</p>{/if}",
    "options": [
      "段落永久保留",
      "段落滑出后被移除",
      "段落滑入",
      "发生编译错误"
    ],
    "correctIndex": 1,
    "explanation": "out:slide 在块被移除时应用退场过渡。段落在动画期间保留，之后被移除。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "编译结果是什么？\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item}\n  <p animate:flip>{item}</p>\n{/each}",
    "options": [
      "编译成功并在挂载时动画",
      "因 each 块未带 key 而报错",
      "该指令被忽略",
      "仅发出警告"
    ],
    "correctIndex": 1,
    "explanation": "动画要求 each 块带 key，且被动画元素是其直接子元素。这个 each 块没有 key。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "没有父组件设置该上下文时，段落显示什么？\n<script>\n  import { getContext } from \"svelte\";\n  const theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>",
    "options": [
      "undefined",
      "运行时错误",
      "light",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "当没有祖先设置该 key 时，getContext 返回 undefined。由于调用发生在组件初始化期间，这是有效的。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "单击 Set 后渲染什么？\n<script>\n  import { writable, fromStore } from \"svelte/store\";\n  const source = writable(1);\n  const count = fromStore(source);\n</script>\n<button onclick={() => source.set(2)}>Set</button>\n<p>{count.current}</p>",
    "options": [
      "先 1 后 2",
      "仅 1",
      "仅 2",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "fromStore 通过响应式 current 属性暴露 store 的当前值。更新源 store 会改变渲染值。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "state-runes"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "这会记录什么？\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(4);\n  n.update((v) => v + 1);\n  n.subscribe((v) => console.log(v));\n</script>",
    "options": [
      "4",
      "6",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update 将 4 传给回调并存储返回的 5。之后订阅会立即记录 5。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "该脚本会记录什么输出？\n<script>\n  import { readable } from \"svelte/store\";\n  const value = readable(0, () => {\n    console.log(\"start\");\n    return () => console.log(\"stop\");\n  });\n  const unsub = value.subscribe(() => {});\n  unsub();\n</script>",
    "options": [
      "先 stop 后 start",
      "仅 start",
      "先 start 后 stop",
      "什么都不记录"
    ],
    "correctIndex": 2,
    "explanation": "第一次订阅会启动 readable store 并记录 start。取消最后一个订阅者会运行清理并记录 stop。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "会记录什么？\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n  total.subscribe((v) => console.log(v));\n</script>",
    "options": [
      "12",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "derived 回调同时接收两个源值并相加。订阅时会记录计算出的总和 3。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "哪些路由会收到这段标记？\n<!-- src/routes/+layout.svelte -->\n<script>\n  let { children } = $props();\n</script>\n<nav>Nav</nav>\n{@render children()}",
    "options": [
      "仅 index 路由",
      "src/routes 下的所有子路由",
      "仅服务器路由",
      "没有任何路由"
    ],
    "correctIndex": 1,
    "explanation": "根布局会包裹其目录及所有嵌套路由中的页面。children snippet 会渲染匹配到的子路由。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "哪个 URL 会渲染该页面？\n<!-- src/routes/(admin)/settings/+page.svelte -->\n<h1>Settings</h1>",
    "options": [
      "/(admin)/settings",
      "/admin/settings",
      "因括号而没有任何 URL",
      "/settings"
    ],
    "correctIndex": 3,
    "explanation": "带括号的路由组用于组织文件，不会增加路径段。该页面可在 /settings 访问。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "服务端渲染期间会发生什么？\n<!-- +page.server.js -->\nexport const load = () => {\n  const width = window.innerWidth;\n  return { width };\n};",
    "options": [
      "可以运行并返回零",
      "因服务器上没有 window 而失败",
      "SvelteKit 会用 document 代替 window",
      "发生编译错误"
    ],
    "correctIndex": 1,
    "explanation": "服务器 load 函数在 Node 中运行，那里不存在 window。仅浏览器适用的 API 必须在做了浏览器防护的通用 load 代码中使用。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "提交时哪个表单操作会运行？\n<!-- +page.svelte -->\n<form method=\"POST\" action=\"?/save\">\n  <button>Save</button>\n</form>\n<!-- +page.server.js -->\nexport const actions = { save: () => ({ saved: true }) };",
    "options": [
      "默认操作",
      "save 操作",
      "因 URL 有查询参数而不运行任何操作",
      "编译错误"
    ],
    "correctIndex": 1,
    "explanation": "action 查询会选择页面服务器模块中命名的 save 操作。SvelteKit 会为该 POST 请求调用该操作。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Svelte 5 中哪个 rune 取代 export let 来声明组件 props？",
    "options": [
      "$state",
      "$props",
      "$derived",
      "$bindable"
    ],
    "correctIndex": 1,
    "explanation": "在 runes 模式中，let { ... } = $props() 会读取 props 对象。export let 是旧式替代写法。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "runes"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "$bindable 使组件 prop 获得了什么能力？",
    "options": [
      "只读访问",
      "自动派生值",
      "来自父组件的双向绑定",
      "仅服务器端 props"
    ],
    "correctIndex": 2,
    "explanation": "$bindable 允许父组件用 bind: 绑定该 prop。调用时可以提供默认值。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "哪个 rune 使用包含多条语句的函数体来计算值？",
    "options": [
      "$derived.by",
      "$state.raw",
      "$effect.pre",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by 接受一个函数，并在依赖变化时重新计算其结果。$derived 适用于单个表达式。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "在 Svelte 5 中，$effect 回调何时运行？",
    "options": [
      "编译期间",
      "组件脚本执行之前",
      "仅服务端渲染期间",
      "DOM 更新之后"
    ],
    "correctIndex": 3,
    "explanation": "effects 在挂载后以及状态变化导致 DOM 更新后运行。SSR 期间不会运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "$effect.pre 的用途是什么？",
    "options": [
      "仅运行一次 effect",
      "在 DOM 更新之前运行",
      "取代 $derived",
      "禁用响应性"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre 在 DOM 更新前运行，适合在变化前读取布局。普通 $effect 在之后运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Svelte 中哪种语法标识旧式响应式语句？",
    "options": [
      "@reactive",
      "::",
      "$:",
      "#reactive"
    ],
    "correctIndex": 2,
    "explanation": "在旧式模式中，以 $: 开头的标签会在依赖变化时重新运行。runes 模式会拒绝这种语法。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "SvelteKit 中哪个文件包含特定页面的服务器 load 函数？",
    "options": [
      "+page.server.js",
      "+page.js",
      "+layout.js",
      "+server.js"
    ],
    "correctIndex": 0,
    "explanation": "+page.server.js 导出的 load 函数仅在服务器上运行。+page.js 的 load 是通用型的。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "SvelteKit 服务器 load 函数可以返回哪种数据？",
    "options": [
      "仅字符串",
      "仅数字",
      "函数和类",
      "可序列化数据"
    ],
    "correctIndex": 3,
    "explanation": "服务器 load 的结果必须可序列化，因为它们要传到浏览器。Promise 是特例，可以流式传输。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "具名 SvelteKit 表单操作定义在哪里？",
    "options": [
      "+page.svelte",
      "+page.server.js",
      "+layout.js",
      "hooks.server.js"
    ],
    "correctIndex": 1,
    "explanation": "具名操作从 +page.server.js 导出，并通过 action=\"?/name\" 指向。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "use:enhance 为 SvelteKit 表单增加了什么？",
    "options": [
      "服务器端校验",
      "自动 CSRF token",
      "无需整页刷新的客户端提交",
      "静态预渲染"
    ],
    "correctIndex": 2,
    "explanation": "use:enhance 会拦截提交，并在不整页跳转的情况下应用操作结果。用户没有 JavaScript 时原生表单仍可用。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "哪个导出可以禁用 SvelteKit 的客户端渲染？",
    "options": [
      "export const ssr = false",
      "export const prerender = false",
      "export const ssr = true",
      "export const csr = false"
    ],
    "correctIndex": 3,
    "explanation": "csr = false 可阻止该页面的客户端水合和 JavaScript。ssr 控制服务器 HTML 的生成。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "哪个页面选项会在构建时预渲染路由？",
    "options": [
      "export const prerender = true",
      "export const ssr = false",
      "export const csr = true",
      "export const trailingSlash = \"always\""
    ],
    "correctIndex": 0,
    "explanation": "prerender = true 会让 SvelteKit 在构建期间为该路由生成静态 HTML。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "svelte/compiler 中哪个函数将组件源代码转换为 JavaScript？",
    "options": [
      "parse",
      "preprocess",
      "compile",
      "walk"
    ],
    "correctIndex": 2,
    "explanation": "compile 返回包含 js.code、css 和 warnings 的对象。parse 仅生成抽象语法树。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "编译调用中的 generate: \"server\" 有什么作用？",
    "options": [
      "生成浏览器 DOM 代码",
      "生成可用于 SSR 的代码",
      "跳过编译",
      "仅生成 CSS"
    ],
    "correctIndex": 1,
    "explanation": "generate 选项可选择 client（默认）、server 或 false。服务端输出用于服务端渲染。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "哪个模块为 SvelteKit 项目提供 Vite 插件？",
    "options": [
      "svelte-loader",
      "vite-plugin-svelte",
      "@sveltejs/vite-plugin-svelte-kit",
      "@sveltejs/kit/vite"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit 通过 @sveltejs/kit/vite 插件与 Vite 集成。它封装了底层的 Svelte Vite 插件。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "哪个官方适配器生成纯静态站点？",
    "options": [
      "@sveltejs/adapter-static",
      "@sveltejs/adapter-node",
      "@sveltejs/adapter-vercel",
      "@sveltejs/adapter-bun"
    ],
    "correctIndex": 0,
    "explanation": "adapter-static 会为仅提供静态资源的托管方生成静态文件。路由必须是可预渲染的，或使用回退页面。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Svelte 文档针对 Vite 项目推荐哪种测试运行器？",
    "options": [
      "Jest",
      "Mocha",
      "Vitest",
      "QUnit"
    ],
    "correctIndex": 2,
    "explanation": "测试指南针对基于 Vite 的项目推荐 Vitest。端到端测试建议使用 Playwright 或 Cypress。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Svelte 5 中哪个 API 在单元测试中挂载组件？",
    "options": [
      "new Component()",
      "mount(Component, { target })",
      "renderComponent()",
      "createComponent()"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 从 svelte 包导出 mount。它接受组件以及包含目标元素的选项。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "哪个 VS Code 命令为 SvelteKit 启动启用调试的终端？",
    "options": [
      "Terminal: New Terminal",
      "Tasks: Run Task",
      "Debug: Start Debugging",
      "Debug: JavaScript Debug Terminal"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript Debug Terminal 会以调试方式运行 npm run dev，可在客户端或服务器代码中设置断点。它从命令面板打开。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "客户端跳转后，SvelteKit 的实时区域会播报什么？",
    "options": [
      "新页面标题",
      "完整的 HTML 正文",
      "load 函数名称",
      "路由参数"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit 读取新的 <title> 用于其实时区域。每个页面都应有唯一且描述性的标题。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "客户端跳转后，SvelteKit 默认聚焦哪个元素？",
    "options": [
      "第一个链接",
      "<main> 元素",
      "<body> 元素",
      "先前聚焦的元素"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit 会聚焦 <body> 以模拟整页加载。带有 autofocus 的元素优先。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "SvelteKit 的哪项功能会急切加载可能的跳转所需的代码和数据？",
    "options": [
      "资源哈希",
      "链接预加载",
      "请求合并",
      "Server-Timing 头"
    ],
    "correctIndex": 1,
    "explanation": "链接选项可以预加载跳转所需的代码和数据。新应用会在 body 元素上启用它。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "在 SvelteKit 性能语境中，瀑布（waterfall）是什么？",
    "options": [
      "CSS 动画",
      "失败的预渲染",
      "自定义适配器",
      "一系列相互依赖的请求序列"
    ],
    "correctIndex": 3,
    "explanation": "瀑布是指顺序请求链，其中每个请求都依赖上一个响应。预加载和服务器 load 函数有助于避免它。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "没有键盘支持的可点击 div 会触发哪个编译警告？",
    "options": [
      "a11y-no-noninteractive-element-interactions",
      "css-unused-selector",
      "state_referenced_locally",
      "a11y-missing-alt"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 在编译时检查无障碍，并标记带有交互处理函数的非交互元素。应优先使用按钮，或添加角色和键盘处理。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "哪个属性可以在 Svelte 组件脚本中启用 TypeScript？",
    "options": [
      "type=\"typescript\"",
      "language=\"ts\"",
      "lang=\"ts\"",
      "ts"
    ],
    "correctIndex": 2,
    "explanation": "<script lang=\"ts\"> 将该脚本标记为 TypeScript 处理。svelte-check 会校验结果。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "哪个命令报告 .svelte 文件内部的类型和无障碍诊断信息？",
    "options": [
      "tsc --noEmit",
      "svelte-check",
      "svelte-build",
      "npm run lint"
    ],
    "correctIndex": 1,
    "explanation": "svelte-check 会分析 Svelte 组件中的 TypeScript 和无障碍问题。它补充了 tsc 对普通 TS 文件的检查。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "accessibility"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "哪个 SvelteKit 钩子可以按请求在 app.html 中设置页面语言？",
    "options": [
      "handleError",
      "reroute",
      "load",
      "handle"
    ],
    "correctIndex": 3,
    "explanation": "handle 钩子可以使用 transformPageChunk 替换 app.html 中的占位符。这样可以根据请求设置语言属性。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "sveltekit"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "在 SvelteKit 表单操作中，fail(400, data) 的作用是什么？",
    "options": [
      "以 400 状态返回数据",
      "抛出 500 错误",
      "重定向到另一个页面",
      "停止客户端 JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "fail 会以非 2xx 状态返回校验数据，以便表单显示错误。它不会像异常那样展开调用栈。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "哪个 SvelteKit 函数从 load 函数或操作中发起重定向？",
    "options": [
      "error",
      "goto",
      "redirect",
      "invalidate"
    ],
    "correctIndex": 2,
    "explanation": "redirect 会抛出一个重定向响应，由 SvelteKit 处理。error 同样会抛出 HTTP 错误。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "哪一对函数无需 props 就能沿组件树传递值？",
    "options": [
      "createEventDispatcher / on",
      "setContext / getContext",
      "mount / unmount",
      "goto / invalidate"
    ],
    "correctIndex": 1,
    "explanation": "setContext 为后代存储值，getContext 则检索它。上下文在组件初始化期间设置。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Svelte store 的 subscribe 方法返回什么？",
    "options": [
      "当前值",
      "派生 store",
      "Promise",
      "取消订阅函数"
    ],
    "correctIndex": 3,
    "explanation": "subscribe 会立即以当前值调用回调，并返回取消订阅函数。$store 语法在底层使用的就是这一机制。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Svelte 组件中哪个前缀会自动订阅 store？",
    "options": [
      "$",
      "#",
      "@",
      "&"
    ],
    "correctIndex": 0,
    "explanation": "以 $store 引用的 store 会由编译器自动订阅和取消订阅。它适用于顶层 store 变量。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "哪个 store 辅助函数根据其他 store 构建值？",
    "options": [
      "writable",
      "readable",
      "derived",
      "get"
    ],
    "correctIndex": 2,
    "explanation": "derived 会组合 store 并映射其值。它返回一个在源变化时更新的 readable store。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "哪个旧式指令将子组件的 DOM 事件转发给其父组件？",
    "options": [
      "onclick",
      "on:click",
      "createEventDispatcher",
      "dispatchEvent"
    ],
    "correctIndex": 1,
    "explanation": "在旧式模式中，没有处理函数的 on:click 会将事件转发给父组件。Svelte 5 以回调 props 取代了它。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "哪个旧式修饰符阻止事件的默认行为？",
    "options": [
      "|stopPropagation",
      "|once",
      "|passive",
      "|preventDefault"
    ],
    "correctIndex": 3,
    "explanation": "on:submit|preventDefault 会对事件调用 preventDefault。修饰符在旧式语法中可以链式使用。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "哪种 Svelte 5 语法可以绑定单击处理函数？",
    "options": [
      "onclick={fn}",
      "on:click={fn}",
      "click={fn}",
      "@click={fn}"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 使用 onclick 之类的事件属性。旧式 on: 指令仍可用，但已弃用。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "哪个属性为文本输入框创建双向绑定？",
    "options": [
      "value={text}",
      "on:input",
      "bind:value",
      "use:value"
    ],
    "correctIndex": 2,
    "explanation": "bind:value 让变量与输入值保持同步。Svelte 会自动添加事件监听器。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "哪个块仅当条件为真时才渲染标记？",
    "options": [
      "#each",
      "#if",
      "#key",
      "#await"
    ],
    "correctIndex": 1,
    "explanation": "{#if condition} 在条件为真值时渲染其子元素。它可以与 {:else} 配对使用。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "在 each 块中，key 的用途是什么？",
    "options": [
      "对项排序",
      "限制项的数量",
      "应用 CSS 类",
      "跨更新识别各项"
    ],
    "correctIndex": 3,
    "explanation": "key 会告诉 Svelte 列表变化时每一项分别是谁，从而移动现有节点而非重新创建。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Svelte 5 的哪项功能提供具名的可复用标记块？",
    "options": [
      "Snippets",
      "Actions",
      "Transitions",
      "Stores"
    ],
    "correctIndex": 0,
    "explanation": "以 {#snippet name()} 声明的 snippets 会用 {@render name()} 渲染。它们在 runes 模式中取代旧式插槽。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "CSS 如何被限定在单个 Svelte 组件内？",
    "options": [
      "使用 :global",
      "添加 module 属性",
      "Svelte 自动作用域限制选择器",
      "导入一个 CSS 文件"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 会添加生成类并重写选择器，使样式仅在该组件中生效。:global 则退出此限制。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "SvelteKit 中 +page.svelte 路由文件位于哪个目录？",
    "options": [
      "src/lib",
      "src/routes",
      "static",
      "src/app.html"
    ],
    "correctIndex": 1,
    "explanation": "src/routes 将文件映射为 URL 路径。+page.svelte 会渲染该路由的界面。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "哪个 Svelte 生命周期函数在组件首次挂载后运行？",
    "options": [
      "onDestroy",
      "beforeUpdate",
      "afterUpdate",
      "onMount"
    ],
    "correctIndex": 3,
    "explanation": "onMount 注册一个回调，在组件加入 DOM 时运行。服务端渲染期间不会运行。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "与 use: 一起使用的 Svelte action 是什么？",
    "options": [
      "接收 DOM 节点的函数",
      "CSS 类",
      "组件 prop",
      "store 前缀"
    ],
    "correctIndex": 0,
    "explanation": "action 是在挂载时以 DOM 节点调用的函数。它可以返回 update 和 destroy 处理函数。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "哪个指令为元素应用入场/出场过渡？",
    "options": [
      "animate:fade",
      "use:fade",
      "transition:fade",
      "bind:fade"
    ],
    "correctIndex": 2,
    "explanation": "transition: 会在元素进入或离开 DOM 时应用过渡。animate: 用于带 key 列表的重排动画。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "哪个指令为带 key 的 each 项重排制作动画？",
    "options": [
      "transition:",
      "animate:",
      "use:",
      "class:"
    ],
    "correctIndex": 1,
    "explanation": "animate: 仅适用于带 key 的 each 块的直接子元素。它会为位置变化制作动画。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "当值变化时，哪个 Svelte 标签会暂停调试器执行？",
    "options": [
      "@debug",
      "@console",
      "#debug",
      "{@debug}"
    ],
    "correctIndex": 3,
    "explanation": "{@debug value} 标签在值变化时效果如同 debugger 语句。它意在用于开发阶段。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "使用 NODE_OPTIONS=\"--inspect\" 启动 Vite 会启用什么？",
    "options": [
      "在 Chrome DevTools 中调试 Node.js",
      "静态预渲染",
      "类型检查",
      "CSS 压缩"
    ],
    "correctIndex": 0,
    "explanation": "--inspect 标志允许 Chrome 或 Edge 附着专用的 Node.js 调试器。可以在服务器代码中设置断点。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "建议用哪个工具找出打包产物中最大的包？",
    "options": [
      "svelte-check",
      "adapter-static",
      "rollup-plugin-visualizer",
      "PageSpeed Insights"
    ],
    "correctIndex": 2,
    "explanation": "rollup-plugin-visualizer 会报告模块大小。PageSpeed Insights 则分析已部署的站点。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "SvelteKit 的哪项功能将来自不同服务器 load 函数的拉取合并为一个请求？",
    "options": [
      "代码分割",
      "请求合并",
      "文件哈希",
      "Server-Timing 头"
    ],
    "correctIndex": 1,
    "explanation": "请求合并会将不同服务器 load 函数发起的拉取合并为单个浏览器请求。并行加载适用于通用 load 函数。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "段落会渲染什么？\n<script>\n  let count = $state(2);\n  count += 3;\n</script>\n<p>{count}</p>",
    "options": [
      "5",
      "2",
      "3",
      "{count}"
    ],
    "correctIndex": 0,
    "explanation": "赋值在渲染前更新响应式状态，因此段落显示 5。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "template-syntax"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "段落中显示什么？\n<script>\n  let a = $state(4);\n  let b = $derived(a + 1);\n  a = 10;\n</script>\n<p>{b}</p>",
    "options": [
      "5",
      "10",
      "11",
      "a + 1"
    ],
    "correctIndex": 2,
    "explanation": "$derived 读取 a 的当前值，赋值后为 10，因此 b 是 11。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "该组件挂载时会做什么？\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>",
    "options": [
      "没有记录任何内容",
      "挂载后记录一次 0",
      "记录两次 0",
      "记录 undefined"
    ],
    "correctIndex": 1,
    "explanation": "该 effect 在挂载后运行一次并记录初始值。当 n 改变时它以后还会重新运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "以 <Child /> 使用时，Child 会渲染什么？\n<!-- Child.svelte -->\n<script>\n  let { label = \"Guest\" } = $props();\n</script>\n<p>{label}</p>",
    "options": [
      "undefined",
      "label",
      "什么都不渲染",
      "Guest"
    ],
    "correctIndex": 3,
    "explanation": "带默认值的解构会在父组件未传入值时为该 prop 提供后备值。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "用户输入时段落会怎样变化？\n<script>\n  let text = $state(\"hi\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
    "options": [
      "初始为 hi，并跟随输入变化",
      "保持为空",
      "永远保持 hi",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "bind:value 让 text 与输入元素同步，段落则读取同一响应式状态。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "渲染的是哪个段落？\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}\n  <p>Yes</p>\n{:else}\n  <p>No</p>\n{/if}",
    "options": [
      "Yes",
      "两者都渲染",
      "No",
      "什么都不渲染"
    ],
    "correctIndex": 2,
    "explanation": "ok 为 false，因此 else 分支渲染包含 No 的段落。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "该 each 块会渲染什么？\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}",
    "options": [
      "1: a 和 2: b",
      "0: a 和 1: b",
      "a 和 b",
      "什么都不渲染"
    ],
    "correctIndex": 1,
    "explanation": "可选索引变量从零开始，因此产生 0: a 和 1: b。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "初始渲染的标记是什么？\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>{n}</button>",
    "options": [
      "<button>1</button>",
      "<button>n</button>",
      "什么都不渲染",
      "<button>0</button>"
    ],
    "correctIndex": 3,
    "explanation": "处理函数尚未运行，因此按钮初始显示当前状态值 0。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "state-runes"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "此处 once 修饰符有什么作用？\n<script>\n  let n = 0;\n</script>\n<button on:click|once={() => n++}>{n}</button>",
    "options": [
      "最多运行一次处理函数",
      "阻止默认行为",
      "停止冒泡",
      "导致编译错误"
    ],
    "correctIndex": 0,
    "explanation": "在旧式语法中，|once 会在监听器第一次调用后将其移除。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "段落中显示什么？\n<script>\n  let x = 3;\n  $: y = x * 3;\n</script>\n<p>{y}</p>",
    "options": [
      "3",
      "单击后才显示 9",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "旧式响应式语句以 x 的初始值运行，将 9 赋给 y。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "该组件编译时会发生什么？\n<script>\n  let x = $state(1);\n  $: y = x * 2;\n</script>",
    "options": [
      "渲染出 2",
      "在 runes 模式中属于编译错误",
      "仅记录警告",
      "创建一个 store"
    ],
    "correctIndex": 1,
    "explanation": "使用 $state 会启用 runes 模式，其中不允许旧式响应式语句。应改用 $derived。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "该 snippet 生成什么标记？\n{#snippet row(text)}\n  <li>{text}</li>\n{/snippet}\n<ul>{@render row(\"A\")}</ul>",
    "options": [
      "<ul>{text}</ul>",
      "什么都不生成",
      "编译错误",
      "<ul><li>A</li></ul>"
    ],
    "correctIndex": 3,
    "explanation": "该 snippet 以参数 A 渲染，在 ul 内生成一个列表项。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "父组件会渲染什么？\n<!-- Child.svelte -->\n<div><slot /></div>\n<!-- Parent.svelte -->\n<Child>Hello</Child>",
    "options": [
      "<div>Hello</div>",
      "<div><slot /></div>",
      "<div></div>",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "来自父组件的旧式插槽内容会替换子组件内部的 slot 元素。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Svelte 会如何处理这个样式块？\n<p class=\"note\">Hi</p>\n<style>\n  .note { color: red; }\n</style>",
    "options": [
      "将页面上每个 .note 都变为红色",
      "移除样式",
      "添加生成类，使仅此组件变红",
      "抛出编译错误"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 会用生成类重写选择器，使样式仅限于此组件。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "段落中显示什么内容？\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(1);\n</script>\n<p>{$n}</p>",
    "options": [
      "$n",
      "1",
      "undefined",
      "什么都不显示"
    ],
    "correctIndex": 1,
    "explanation": "$ 前缀会自动订阅该 store 并读取其当前值 1。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "段落中渲染了什么内容？\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const d = derived(n, ($n) => $n * 5);\n</script>\n<p>{$d}</p>",
    "options": [
      "2",
      "$n * 5",
      "undefined",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "derived 通过回调映射 store 值 2，得到 10。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Child 会渲染出什么？\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"theme\", \"dark\");\n</script>\n<Child />\n<script>\n  let theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>",
    "options": [
      "dark",
      "theme",
      "undefined",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "setContext 使值可供后代使用，getContext 在 Child 中检索它。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "日志何时出现？\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>",
    "options": [
      "服务端渲染期间",
      "编译时",
      "组件挂载之后",
      "从不出现"
    ],
    "correctIndex": 2,
    "explanation": "onMount 回调仅在浏览器中、组件加入 DOM 后运行。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "这个 action 做什么？\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />",
    "options": [
      "隐藏输入框",
      "挂载时聚焦输入框",
      "抛出编译错误",
      "绑定输入值"
    ],
    "correctIndex": 1,
    "explanation": "action 在挂载时接收 DOM 节点，因此调用 focus 会将光标置于输入框中。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "当 show 变为 false 时会发生什么？\n<script>\n  import { fade } from \"svelte/transition\";\n  let show = $state(true);\n</script>\n{#if show}\n  <p transition:fade>Hi</p>\n{/if}",
    "options": [
      "没有任何变化",
      "页面跳转",
      "发生编译错误",
      "段落在移除前淡出"
    ],
    "correctIndex": 3,
    "explanation": "if 块中元素的过渡会在其进入或离开 DOM 时播放。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "此处 animate:flip 有什么作用？\n<script>\n  import { flip } from \"svelte/animate\";\n  let list = $state([1, 2]);\n</script>\n{#each list as n (n)}\n  <p animate:flip>{n}</p>\n{/each}",
    "options": [
      "带 key 项重排时为位置变化制作动画",
      "让各项淡入",
      "按字母顺序排序列表",
      "导致编译错误"
    ],
    "correctIndex": 0,
    "explanation": "当带 key 的 each 项顺序变化时，flip 会为其移动制作动画。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "/items/42 时，什么会传到 +page.svelte？\n// +page.server.js\nexport function load({ params }) {\n  return { id: params.id };\n}",
    "options": [
      "{ params }",
      "undefined",
      "{ id: \"42\" }",
      "Promise"
    ],
    "correctIndex": 2,
    "explanation": "服务器 load 的结果成为页面数据，因此 id 是路由参数 42。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "这个 load 函数的结果是什么？\n// +page.server.js\nexport function load() {\n  return { fn: () => 1 };\n}",
    "options": [
      "渲染出 1",
      "因数据必须可序列化而报错",
      "结果被忽略",
      "编译成功并发出警告"
    ],
    "correctIndex": 1,
    "explanation": "服务器 load 数据必须可序列化才能传到浏览器，因此不能返回函数。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "单击按钮时会发生什么？\n<!-- +page.svelte -->\n<form method=\"POST\" action=\"?/save\" use:enhance>\n  <button>Save</button>\n</form>\n<!-- +page.server.js exports save -->",
    "options": [
      "整页刷新",
      "不发出任何请求",
      "发生编译错误",
      "客户端提交更新页面"
    ],
    "correctIndex": 3,
    "explanation": "use:enhance 拦截 POST，并在不整页跳转的情况下应用操作结果。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "这个表单操作返回什么？\n// +page.server.js\nexport async function save({ request }) {\n  const data = await request.formData();\n  return fail(400, { error: \"Missing\" });\n}",
    "options": [
      "状态为 400 的校验数据",
      "500 错误",
      "重定向到主页",
      "仅编译警告"
    ],
    "correctIndex": 0,
    "explanation": "fail 返回数据并加上非 2xx 状态，以便页面显示错误消息。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "什么会发送到浏览器？\n// +page.js\nexport const ssr = false;\nexport const csr = true;",
    "options": [
      "服务器完全渲染好的 HTML",
      "完全没有 HTML",
      "由浏览器渲染的空壳",
      "预渲染的静态 HTML"
    ],
    "correctIndex": 2,
    "explanation": "禁用 ssr 后，服务器发送的是外壳，浏览器使用客户端 JavaScript 渲染页面。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "浏览器中会发生什么？\n// +layout.js\nexport const csr = false;",
    "options": [
      "不会生成 HTML",
      "没有客户端 JavaScript 水合该页面",
      "该页面被预渲染",
      "水合仍会发生"
    ],
    "correctIndex": 1,
    "explanation": "csr = false 会阻止 SvelteKit 为该页面加载客户端 JavaScript。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "import { compile } from \"svelte/compiler\";\nconst result = compile(\"<p>hi</p>\", { generate: \"server\" });\nconsole.log(Object.keys(result));",
    "options": [
      "仅 code",
      "仅 ast",
      "仅 html",
      "js, css, warnings, metadata"
    ],
    "correctIndex": 3,
    "explanation": "无论 generate 模式如何，compile 都返回 js、css、warnings 和 metadata。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "sveltekit 插件提供什么？\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });",
    "options": [
      "Svelte 编译与 SvelteKit 路由集成",
      "仅类型检查",
      "仅静态站点生成",
      "仅 CSS 压缩"
    ],
    "correctIndex": 0,
    "explanation": "该插件将 Svelte 编译器和 SvelteKit 运行时接入 Vite，用于开发和构建。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "<script lang=\"ts\">\n  let count: number = $state(0);\n  count = \"x\";\n</script>",
    "options": [
      "无错误运行",
      "被转换为字符串",
      "svelte-check 报告类型错误",
      "运行时抛出错误"
    ],
    "correctIndex": 2,
    "explanation": "lang=\"ts\" 脚本中的 TypeScript 注解由 svelte-check 检查，它会报告这处字符串赋值。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "state-runes"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "此处 flushSync 做什么？\nimport { mount, flushSync } from \"svelte\";\nimport { expect, test } from \"vitest\";\nimport Counter from \"./Counter.svelte\";\ntest(\"counter\", () => {\n  const c = mount(Counter, { target: document.body });\n  document.querySelector(\"button\").click();\n  flushSync();\n});",
    "options": [
      "将 DOM 刷新到磁盘",
      "同步运行待处理的 Svelte 更新",
      "重置所有 store",
      "启动开发服务器"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 会在微任务中批量处理更新；flushSync 会立即应用它们，以便断言能够运行。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "该测试做了什么？\nimport { render, screen } from \"@testing-library/svelte\";\nimport userEvent from \"@testing-library/user-event\";\nimport { test } from \"vitest\";\ntest(\"click\", async () => {\n  const user = userEvent.setup();\n  render(Button);\n  await user.click(screen.getByRole(\"button\"));\n});",
    "options": [
      "检查 TypeScript 类型",
      "启动 Playwright",
      "预渲染页面",
      "模拟用户单击按钮"
    ],
    "correctIndex": 3,
    "explanation": "userEvent.setup 会创建用户对象，向已渲染组件派发真实感的事件。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "这个标签做什么？\n<script>\n  let n = $state(1);\n</script>\n{@debug n}\n<p>{n}</p>",
    "options": [
      "n 变化时在调试器中暂停",
      "发出编译警告",
      "将 n 打印到段落中",
      "禁用水合"
    ],
    "correctIndex": 0,
    "explanation": "{@debug} 标签在其参数变化时调用调试器，用于开发调试。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "该命令启用了什么？\nNODE_OPTIONS=\"--inspect\" npm run dev",
    "options": [
      "静态预渲染",
      "类型检查",
      "在 Chrome DevTools 中调试 Node.js",
      "CSS 压缩"
    ],
    "correctIndex": 2,
    "explanation": "inspect 标志会打开一个 Node.js 调试端口，Chrome 或 Edge 开发者工具可以附着到它。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "SvelteKit 将此标题用于什么？\n<!-- +page.svelte -->\n<svelte:head>\n  <title>Inbox</title>\n</svelte:head>",
    "options": [
      "CSS 类生成",
      "跳转后播报路由",
      "选择适配器",
      "load 函数命名"
    ],
    "correctIndex": 1,
    "explanation": "客户端跳转后，SvelteKit 的实时区域会读取页面标题，让屏幕阅读器知道页面已变化。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "routing"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "编译器会报告什么？\n<div onclick={() => count++}>Click</div>",
    "options": [
      "运行时 TypeError",
      "TypeScript 错误",
      "没有任何报告",
      "无障碍警告"
    ],
    "correctIndex": 3,
    "explanation": "Svelte 编译期的无障碍检查会标记非交互元素上的单击处理函数。应改用按钮。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "此处为何设置 lang 属性？\n<!-- src/app.html -->\n<html lang=\"en\">\n  <head>%sveltekit.head%</head>\n  <body>%sveltekit.body%</body>\n</html>",
    "options": [
      "帮助辅助技术正确发音内容",
      "启用预渲染",
      "选择适配器",
      "改变路由"
    ],
    "correctIndex": 0,
    "explanation": "文档语言会告诉屏幕阅读器使用哪些发音规则。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "这个 load 函数会怎样？\n// +page.server.js\nexport async function load() {\n  const slow = Promise.resolve(\"later\");\n  return { slow };\n}",
    "options": [
      "load 函数抛出错误",
      "页面等待并显示 later",
      "数据在跳转后流式传入",
      "Promise 被序列化为对象"
    ],
    "correctIndex": 2,
    "explanation": "服务器 load 函数可以返回 Promise，其解析值会在跳转后流式进入页面。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "import heavy from \"./heavy.js\";\n// heavy 仅在 if 块内部使用\n// 什么能改善初始包体积？",
    "options": [
      "添加更多静态 import",
      "在 if 内使用动态 import()",
      "禁用 ssr",
      "切换到 adapter-static"
    ],
    "correctIndex": 1,
    "explanation": "静态 import 会急切打包；动态 import 仅在需要时加载该模块。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "生成了什么输出？\n// vite.config.js\nexport default defineConfig({\n  plugins: [sveltekit({ adapter: adapterStatic() })]\n});",
    "options": [
      "Node 服务器",
      "Cloudflare Worker",
      "没有任何输出",
      "供静态托管使用的静态文件"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static 会写入适合静态托管的预渲染 HTML 和资源。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "vite-plugin"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "<!-- Parent.svelte -->\n<script>\n  import Child from \"./Child.svelte\";\n</script>\n<Child name=\"Ada\" />",
    "options": [
      "Child 以 name Ada 渲染",
      "因未声明 props 而抛出错误",
      "什么都不渲染",
      "创建一个 store"
    ],
    "correctIndex": 0,
    "explanation": "组件上的属性会作为 props 传入。Child 可以用 $props() 读取 name。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "components"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "<!-- App.svelte -->\n<script>\n  let items = [1, 2];\n</script>\n{#each items as item}\n  <span>{item}</span>\n{/each}",
    "options": [
      "一个包含 1,2 的 span",
      "编译错误",
      "两个分别包含 1 和 2 的 span",
      "空输出"
    ],
    "correctIndex": 2,
    "explanation": "each 块会为数组的每一项渲染一次其主体，产生两个 span。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "loops"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "<script>\n  let x = 5;\n</script>\n<p>Value: {x + 1}</p>",
    "options": [
      "Value: x + 1",
      "Value: 6",
      "Value: 5",
      "什么都不渲染"
    ],
    "correctIndex": 1,
    "explanation": "花括号会求值 JavaScript 表达式，因此文本是 Value: 6。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "<script>\n  let n = $state(3);\n  let fact = $derived.by(() => {\n    let r = 1;\n    for (let i = 2; i <= n; i++) r *= i;\n    return r;\n  });\n</script>\n<p>{fact}</p>",
    "options": [
      "3",
      "9",
      "undefined",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "该循环计算 3 的阶乘，即 6，$derived.by 会缓存结果。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "<script>\n  let user = $state({ name: \"Ada\" });\n  user.name = \"Grace\";\n</script>\n<p>{user.name}</p>",
    "options": [
      "Grace",
      "Ada",
      "name",
      "什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "$state 对普通对象进行深层代理，因此嵌套修改会被追踪，段落显示 Grace。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "<!-- Child.svelte -->\n<script>\n  let { value = $bindable(0) } = $props();\n</script>\n<input bind:value />\n<!-- Parent: <Child bind:value={n} /> -->",
    "options": [
      "仅子组件更新",
      "发生编译错误",
      "父子组件保持同步",
      "仅父组件更新"
    ],
    "correctIndex": 2,
    "explanation": "$bindable 允许父组件绑定该 prop，故两者共享同一值。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "/blog/hello 渲染什么？\n// src/routes/blog/[slug]/+page.svelte\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>{page.params.slug}</p>",
    "options": [
      "[slug]",
      "hello",
      "/blog/hello",
      "什么都不渲染"
    ],
    "correctIndex": 1,
    "explanation": "路由参数 slug 从页面状态读取，对于该 URL 等于 hello。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "跳转时会发生什么？\n// +page.server.js\nexport function load() {\n  error(404, \"Not found\");\n}",
    "options": [
      "渲染空页面",
      "重定向到主页",
      "发生编译错误",
      "以状态 404 渲染错误页面"
    ],
    "correctIndex": 3,
    "explanation": "error 会抛出 HTTP 错误，SvelteKit 捕获后通过错误页面渲染。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "<!-- +page.svelte -->\n<script lang=\"ts\">\n  let { count = 0 }: { count?: number } = $props();\n</script>\n<p>{count}</p>",
    "options": [
      "未传入 prop 时渲染 0",
      "类型错误",
      "渲染 undefined",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "解构默认值会在缺少可选 prop 时提供 0。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "构建时会发生什么？\n// +layout.js\nexport const prerender = true;\n// adapter-static is configured",
    "options": [
      "每个请求都在服务器渲染",
      "应用变为仅客户端",
      "路由被生成为静态 HTML 文件",
      "需要 Node 服务器"
    ],
    "correctIndex": 2,
    "explanation": "prerender = true 会让 SvelteKit 在构建期间为路由生成 HTML，adapter-static 将其写入磁盘。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  }
];
