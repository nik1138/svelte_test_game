// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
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
    "question": "该段落会渲染什么？\n\n```\n<script>\n  let name = $state(\"Ada\");\n</script>\n<p>Hello {name}!</p>\n```",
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
    "question": "段落中显示什么？\n\n```\n<script>\n  let n = $state(3);\n  let double = $derived(n * 2);\n</script>\n<p>{double}</p>\n```",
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
    "question": "该组件挂载时记录什么？\n\n```\n<script>\n  let count = $state(0);\n  $effect(() => console.log(count));\n</script>\n```",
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
    "question": "这个旧版组件渲染什么？\n\n```\n<script>\n  let n = 2;\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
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
    "question": "编译这个组件时会发生什么？\n\n```\n<script>\n  let n = $state(1);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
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
    "question": "当 Child 用作 <Child title=\"News\" /> 时，Child 渲染什么？\n<!-- Child.svelte -->\n\n```\n<script>\n  let { title } = $props();\n</script>\n<h1>{title}</h1>\n```",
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
    "question": "输入框初始值是什么？\n<!-- Field.svelte -->\n\n```\n<script>\n  let { value = $bindable(\"hi\") } = $props();\n</script>\n<input bind:value />\n```",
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
    "question": "点击一次按钮后段落显示什么？\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Add</button>\n<p>{count}</p>\n```",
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
    "question": "点击两次后，该处理器运行多少次？\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button on:click|once={() => n++}>Go</button>\n```",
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
    "question": "表单提交时发生什么？\n\n```\n<script>\n  let sent = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); sent = true; }}>\n  <button>Send</button>\n</form>\n<p>{sent}</p>\n```",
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
    "question": "输入 hi 后段落中出现什么？\n\n```\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>\n```",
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
    "question": "挂载后 el 被赋予什么？\n\n```\n<script>\n  let el;\n</script>\n<input bind:this={el} />\n```",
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
    "question": "这段代码初始渲染什么？\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}\n```",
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
    "question": "当 level 为 2 时渲染哪段文本？\n\n```\n<script>\n  let level = $state(2);\n</script>\n{#if level === 1}<p>Low</p>{:else if level === 2}<p>Mid</p>{:else}<p>High</p>{/if}\n```",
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
    "question": "这个 each 块输出什么？\n\n```\n<script>\n  let items = [\"a\", \"b\"];\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}\n```",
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
    "question": "这段标记保证了什么？\n\n```\n<script>\n  let users = $state([{ id: 1, name: \"A\" }]);\n</script>\n{#each users as user (user.id)}\n  <p>{user.name}</p>\n{/each}\n```",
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
    "question": "数组为空时渲染什么？\n{#each [] as x}\n\n```\n  <p>{x}</p>\n{:else}\n  <p>Empty</p>\n{/each}\n```",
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
    "question": "使用下面的旧版组件时，<Card /> 渲染什么？\n<!-- Card.svelte -->\n\n```\n<div><slot>Default</slot></div>\n```",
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
    "question": "这个 snippet 渲染什么？\n\n```\n{#snippet greeting(name)}\n  <p>Hi {name}</p>\n{/snippet}\n{@render greeting(\"Ada\")}\n```",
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
    "question": "<Child><p>Hi</p></Child> 渲染什么？\n<!-- Child.svelte -->\n\n```\n<script>\n  let { children } = $props();\n</script>\n<section>{@render children()}</section>\n```",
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
    "question": "哪些元素会应用红色规则？\n\n```\n<p class=\"red\">Text</p>\n<style>\n  .red { color: red; }\n</style>\n```",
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
    "question": "这个样式块的效果是什么？\n\n```\n<style>\n  :global(.danger) { color: red; }\n</style>\n```",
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
    "question": "当 active 为真时，按钮有哪些类？\n\n```\n<script>\n  let active = $state(true);\n</script>\n<button class=\"btn\" class:active={active}>Go</button>\n```",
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
    "question": "{@html} 插入什么？\n\n```\n<script>\n  let markup = \"<b>Hi</b>\";\n</script>\n{@html markup}\n```",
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
    "question": "渲染出哪些数字？\n{#each [1, 2] as n}\n\n```\n  {@const square = n * n}\n  <p>{square}</p>\n{/each}\n```",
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
    "question": "段落初始显示什么？\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const count = writable(0);\n</script>\n<p>{$count}</p>\n```",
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
    "question": "count 变为 3 后这个派生 store 包含什么？\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(1);\n  const double = derived(count, (v) => v * 2);\n</script>\n```",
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
    "question": "段落中显示什么？\n\n```\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"key\", 42);\n  const value = getContext(\"key\");\n</script>\n<p>{value}</p>\n```",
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
    "question": "日志何时输出？\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n```",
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
    "question": "这个 action 挂载时做什么？\n\n```\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />\n```",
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
    "question": "visible 变为 false 时发生什么？\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n{#if visible}<div transition:fade>Hi</div>{/if}\n```",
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
    "question": "为什么这段标记必须放在带键的 each 块内？\n\n```\n{#each items as item (item.id)}\n  <div animate:flip>{item.name}</div>\n{/each}\n```",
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
    "question": "这个元素监听什么？\n\n```\n<script>\n  function onKey(e) { console.log(e.key); }\n</script>\n<svelte:window onkeydown={onKey} />\n```",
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
    "question": "Child 接收什么 prop？\n<!-- Parent.svelte -->\n\n```\n<Child {...{ title: \"Hi\" }} />\n```",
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
    "question": "点击按钮后发生什么？\n\n```\n<script>\n  let obj = $state.raw({ n: 0 });\n</script>\n<button onclick={() => obj.n++}>{obj.n}</button>\n```",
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
    "question": "total 的值是多少？\n\n```\n<script>\n  let items = [1, 2, 3];\n  let total = $derived.by(() => items.reduce((a, b) => a + b, 0));\n</script>\n<p>{total}</p>\n```",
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
    "question": "这个 effect 何时记录日志？\n\n```\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(n));\n</script>\n```",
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
    "question": "选择第二个单选按钮后 choice 的值是什么？\n\n```\n<script>\n  let choice = $state(\"a\");\n</script>\n<input type=\"radio\" bind:group={choice} value=\"a\" />\n<input type=\"radio\" bind:group={choice} value=\"b\" />\n```",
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
    "question": "该段落获得什么内联样式？\n\n```\n<script>\n  let color = $state(\"red\");\n</script>\n<p style:color={color}>Text</p>\n```",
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
    "question": "使用这个带键 each 块会发生什么？\n\n```\n{#each [1, 1] as n (n)}\n  <p>{n}</p>\n{/each}\n```",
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
    "question": "这段标记最终出现在哪里？\n\n```\n<svelte:head>\n  <title>Page</title>\n</svelte:head>\n```",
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
    "question": "Promise pending 期间显示什么？\n\n```\n<script>\n  let promise = new Promise((r) => setTimeout(() => r(\"done\"), 100));\n</script>\n{#await promise}\n  <p>Loading</p>\n{:then value}\n  <p>{value}</p>\n{/await}\n```",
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
    "question": "这个组件销毁时记录什么？\n\n```\n<script>\n  import { onDestroy } from \"svelte\";\n  onDestroy(() => console.log(\"bye\"));\n</script>\n```",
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
    "question": "data.id 可用值是什么？\nFile: +page.js at src/routes/user/[id]\n\n```\nexport const load = ({ params }) => ({ id: params.id });\nURL: /user/42\n```",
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
    "question": "该模块中哪个函数处理表单 POST？\nFile: +page.server.js\n\n```\nexport const actions = {\n  default: async ({ request }) => ({ ok: true })\n};\n```",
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
    "question": "这个 compile 调用生成什么？\n\n```\nimport { compile } from \"svelte/compiler\";\nconst out = compile(source, { generate: \"server\" });\n```",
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
    "question": "测试中哪个库渲染这个组件？\n\n```\nimport { render } from \"@testing-library/svelte\";\nimport App from \"./App.svelte\";\nconst result = render(App);\n```",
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
    "question": "Svelte 发出哪种警告？\n\n```\n<script>\n  function go() { console.log(\"go\"); }\n</script>\n<div onclick={go}>Click</div>\n```",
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
    "question": "初始选中哪个选项？\n\n```\n<script>\n  let value = $state(\"b\");\n</script>\n<select bind:value>\n  <option value=\"a\">A</option>\n  <option value=\"b\">B</option>\n</select>\n```",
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
    "question": "在 .svelte 文件中，<script module> 块与实例 <script> 块有什么区别？",
    "options": [
      "模块脚本只运行一次，并可以导出所有实例共享的值，而实例脚本会为每个组件实例运行",
      "模块脚本为每个实例运行，而实例脚本只为整个应用运行一次",
      "模块脚本包含组件标记，而实例脚本只包含样式",
      "两个块都会在每次页面加载时运行一次，且都不能从组件导出值"
    ],
    "correctIndex": 0,
    "explanation": "模块脚本在组件模块首次加载时求值一次，因此它的导出是共享的。实例脚本为每个组件实例单独运行，并保存该实例的状态。",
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
    "question": "旧版 |capture 修饰符对父元素上的事件处理函数有什么作用？",
    "options": [
      "它会阻止该事件的浏览器默认行为",
      "它会在处理第一个事件后移除监听器",
      "它让处理函数在捕获阶段运行，沿祖先到目标的方向传播，先于冒泡阶段的处理函数",
      "它在处理函数运行后停止事件，阻止事件到达祖先元素"
    ],
    "correctIndex": 2,
    "explanation": "使用 |capture 时，父级处理函数会在事件从祖先向下传播到目标的捕获阶段触发。返回路径上的冒泡阶段处理函数随后仍会运行，除非传播被停止。",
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
    "question": "单击一次后，段落中显示什么？\n\n```\n<script>\n  let n = $state(4);\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>\n```",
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
    "question": "段落中渲染了什么？\n\n```\n<script>\n  let n = $state(3);\n  let doubled = $derived(n * 2);\n</script>\n<p>{doubled}</p>\n```",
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
    "question": "挂载时和单击一次后分别记录了什么？\n\n```\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n<button onclick={() => n = 1}>Set</button>\n```",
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
    "question": "<Card name=\"Ada\" /> 会渲染什么？\n<!-- Card.svelte -->\n\n```\n<script>\n  let { name } = $props();\n</script>\n<p>{name}</p>\n```",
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
    "question": "该表单提交时会发生什么？\n\n```\n<script>\n  let done = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); done = true; }}>\n  <button>Send</button>\n</form>\n```",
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
    "question": "选完 Mango 后段落显示什么？\n\n```\n<script>\n  let flavor = $state(\"vanilla\");\n</script>\n<select bind:value={flavor}>\n  <option value=\"vanilla\">Vanilla</option>\n  <option value=\"mango\">Mango</option>\n  <option value=\"mint\">Mint</option>\n</select>\n<p>{flavor}</p>\n```",
    "options": [
      "vanilla",
      "Vanilla",
      "{flavor}",
      "mango"
    ],
    "correctIndex": 3,
    "explanation": "选择 Mango 会通过 bind:value 把选项值 mango 写入 flavor。段落渲染的是这个绑定值，而不是标签文本。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "初始时渲染了什么？\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}\n```",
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
    "question": "单击按钮后会渲染什么？\n\n```\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n<button onclick={() => items = [\"b\", \"a\"]}>Flip</button>\n{#each items as item (item)}<p>{item}</p>{/each}\n```",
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
    "question": "该代码片段会渲染什么？\n\n```\n{#snippet label(text)}\n  <b>{text}</b>\n{/snippet}\n{@render label(\"Go\")}\n```",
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
    "question": "该脚本会记录什么？\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(2);\n  n.subscribe((v) => console.log(v));\n  n.set(5);\n</script>\n```",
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
    "question": "该脚本会记录什么？\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const label = readable(\"ready\", () => {});\n  label.subscribe((v) => console.log(v));\n</script>\n```",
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
    "question": "该脚本会记录什么？\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const squared = derived(n, ($n) => $n * $n);\n  squared.subscribe((v) => console.log(v));\n  n.set(3);\n</script>\n```",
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
    "question": "Child 会渲染什么？\n<!-- Parent.svelte -->\n\n```\n<script>import { setContext } from \"svelte\"; setContext(\"theme\", \"dark\");</script>\n<Child />\n<!-- Child.svelte -->\n<script>import { getContext } from \"svelte\"; const theme = getContext(\"theme\");</script>\n<p>{theme}</p>\n```",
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
    "question": "日志何时出现？\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n<p>Ready</p>\n```",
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
    "question": "当 div 被挂载然后卸载时，会记录什么？\n\n```\n<script>\n  function ping(node) {\n    console.log(\"action\");\n    return { destroy() { console.log(\"gone\"); } };\n  }\n</script>\n<div use:ping></div>\n```",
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
    "question": "单击 Hide 时会发生什么？\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n<button onclick={() => visible = false}>Hide</button>\n{#if visible}<p transition:fade>Bye</p>{/if}\n```",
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
    "question": "单击 Swap 时会发生什么？\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([{ id: 1 }, { id: 2 }]);\n  function swap() { items = items.slice().reverse(); }\n</script>\n<button onclick={swap}>Swap</button>\n{#each items as item (item.id)}\n  <p animate:flip>{item.id}</p>\n{/each}\n```",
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
    "question": "哪个 URL 会渲染该组件？\n<!-- src/routes/about/+page.svelte -->\n\n```\n<h1>About</h1>\n```",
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
    "question": "在 /blog/hello 会渲染什么？\n<!-- src/routes/blog/[slug]/+page.js -->\n\n```\nexport const load = ({ params }) => ({ slug: params.slug });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<p>{data.slug}</p>\n```",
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
    "question": "页面会渲染什么？\n<!-- +page.js -->\n\n```\nexport const load = () => ({ title: \"News\" });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<h1>{data.title}</h1>\n```",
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
    "question": "表单提交时会发生什么？\n\n```\n<script>\n  import { enhance } from \"$app/forms\";\n</script>\n<form method=\"POST\" use:enhance>\n  <button>Save</button>\n</form>\n```",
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
    "question": "服务器为该页发送什么？\n<!-- +page.js -->\n\n```\nexport const ssr = false;\n<!-- +page.svelte -->\n<script>\n  let text = $state(\"client\");\n</script>\n<p>{text}</p>\n```",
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
    "question": "js.code 包含什么？\n\n```\n<script>\n  import { compile } from \"svelte/compiler\";\n  const { js } = compile(\"<p>Hi</p>\", { generate: \"client\" });\n</script>\n```",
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
    "question": "哪个插件数组能正确启动该 SvelteKit 应用？\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });\n```",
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
    "question": "当使用 <Child /> 时，svelte-check 会报告什么？\n<!-- Child.svelte -->\n\n```\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n<p>{count}</p>\n```",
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
    "question": "渲染后并单击一次，button.textContent 是什么？\n<!-- Counter.svelte -->\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>Count {n}</button>\n```",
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
    "question": "哪种 DevTools 视图最适合在单击后查看 visible？\n\n```\n<script>\n  let visible = $state(false);\n</script>\n<button onclick={() => visible = !visible}>Toggle</button>\n{#if visible}<p>Open</p>{/if}\n```",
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
    "question": "最可能出现哪种编译警告？\n\n```\n<img src=\"cat.png\">\n<button onclick={() => {}}>Save</button>\n```",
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
    "question": "该链接要求 SvelteKit 做什么？\n\n```\n<a href=\"/docs\" data-sveltekit-preload-data=\"hover\">Docs</a>\n```",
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
    "question": "该配置针对哪种部署？\n\n```\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// +layout.js\nexport const prerender = true;\n```",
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
    "question": "该组件编译时会发生什么？\n\n```\n<script>\n  let n = $state(0);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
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
    "question": "单击 Mutate 后显示什么？\n\n```\n<script>\n  let user = $state.raw({ name: \"Ada\" });\n</script>\n<button onclick={() => user.name = \"Grace\"}>Mutate</button>\n<p>{user.name}</p>\n```",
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
    "question": "plain 是什么？\n\n```\n<script>\n  let user = $state({ name: \"Ada\" });\n  const plain = $state.snapshot(user);\n</script>\n<p>{plain.name}</p>\n```",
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
    "question": "初始时渲染了什么？\n\n```\n<script>\n  let n = $state(2);\n  let result = $derived.by(() => {\n    const values = [];\n    for (let i = 0; i < n; i++) values.push(i);\n    return values;\n  });\n</script>\n<p>{result.join(\",\")}</p>\n```",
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
    "question": "挂载后和单击一次后会记录什么？\n\n```\n<script>\n  let id = $state(1);\n  $effect(() => {\n    console.log(\"watch\", id);\n    return () => console.log(\"cleanup\", id);\n  });\n</script>\n<button onclick={() => id = 2}>Next</button>\n```",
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
    "question": "日志何时运行？\n\n```\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(\"pre\", n));\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>\n```",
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
    "question": "服务器 HTML 中以及水合后的文本分别是什么？\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let text = $state(\"server\");\n  onMount(() => text = \"browser\");\n</script>\n<p>{text}</p>\n```",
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
    "question": "初始时和单击 Change 后分别记录什么？\n\n```\n<script>\n  function mark(node, value) {\n    console.log(value);\n    return { update(next) { console.log(next); } };\n  }\n  let label = $state(\"a\");\n</script>\n<div use:mark={label}></div>\n<button onclick={() => label = \"b\"}>Change</button>\n```",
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
    "question": "单击 Show 时会发生什么？\n\n```\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly>Hello</p>{/if}\n```",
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
    "question": "单击 Close 时会发生什么？\n\n```\n<script>\n  import { slide } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p out:slide>Panel</p>{/if}\n```",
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
    "question": "编译结果是什么？\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item}\n  <p animate:flip>{item}</p>\n{/each}\n```",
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
    "question": "没有父组件设置该上下文时，段落显示什么？\n\n```\n<script>\n  import { getContext } from \"svelte\";\n  const theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>\n```",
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
    "question": "单击 Set 后渲染什么？\n\n```\n<script>\n  import { writable, fromStore } from \"svelte/store\";\n  const source = writable(1);\n  const count = fromStore(source);\n</script>\n<button onclick={() => source.set(2)}>Set</button>\n<p>{count.current}</p>\n```",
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
    "question": "这会记录什么？\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(4);\n  n.update((v) => v + 1);\n  n.subscribe((v) => console.log(v));\n</script>\n```",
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
    "question": "该脚本会记录什么输出？\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const value = readable(0, () => {\n    console.log(\"start\");\n    return () => console.log(\"stop\");\n  });\n  const unsub = value.subscribe(() => {});\n  unsub();\n</script>\n```",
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
    "question": "会记录什么？\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n  total.subscribe((v) => console.log(v));\n</script>\n```",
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
    "question": "哪些路由会收到这段标记？\n<!-- src/routes/+layout.svelte -->\n\n```\n<script>\n  let { children } = $props();\n</script>\n<nav>Nav</nav>\n{@render children()}\n```",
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
    "question": "哪个 URL 会渲染该页面？\n<!-- src/routes/(admin)/settings/+page.svelte -->\n\n```\n<h1>Settings</h1>\n```",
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
    "question": "服务端渲染期间会发生什么？\n<!-- +page.server.js -->\n\n```\nexport const load = () => {\n  const width = window.innerWidth;\n  return { width };\n};\n```",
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
    "question": "提交时哪个表单操作会运行？\n<!-- +page.svelte -->\n\n```\n<form method=\"POST\" action=\"?/save\">\n  <button>Save</button>\n</form>\n<!-- +page.server.js -->\nexport const actions = { save: () => ({ saved: true }) };\n```",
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
    "question": "像 $: { doubled = count * 2; } 这样的旧版响应式块的依赖如何确定？",
    "options": [
      "组件中声明的每个变量都会成为依赖",
      "只有块内被赋值的变量会被跟踪为依赖",
      "块内引用的变量会被跟踪，其中任何一个变化时块都会重新运行",
      "依赖必须在块之后明确列出"
    ],
    "correctIndex": 2,
    "explanation": "在旧版模式下，编译器会跟踪 $: 块引用的响应式变量。这些值中的任何一个变化时，块都会在结果渲染之前重新运行。",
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
    "question": "{#if} 内部的标记与用 CSS display: none 隐藏的相同标记有何不同？",
    "options": [
      "两者都会把标记保留在 DOM 中；{#if} 只改变它的样式",
      "条件为假时，{#if} 会把标记从 DOM 中移除，而 display:none 会把标记留在 DOM 中但不可见",
      "display:none 会把标记从 DOM 中移除，而 {#if} 只在视觉上隐藏它",
      "两种方式都不会改变 DOM；它们只影响样式"
    ],
    "correctIndex": 1,
    "explanation": "if 块只在条件为真时创建其内容，条件变假时便销毁这些内容。CSS 隐藏会让元素保持挂载，只是不可见。",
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
    "question": "段落会渲染什么？\n\n```\n<script>\n  let count = $state(2);\n  count += 3;\n</script>\n<p>{count}</p>\n```",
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
    "question": "段落中显示什么？\n\n```\n<script>\n  let a = $state(4);\n  let b = $derived(a + 1);\n  a = 10;\n</script>\n<p>{b}</p>\n```",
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
    "question": "该组件挂载时会做什么？\n\n```\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n```",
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
    "question": "以 <Child /> 使用时，Child 会渲染什么？\n<!-- Child.svelte -->\n\n```\n<script>\n  let { label = \"Guest\" } = $props();\n</script>\n<p>{label}</p>\n```",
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
    "question": "用户输入时段落会怎样变化？\n\n```\n<script>\n  let text = $state(\"hi\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>\n```",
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
    "question": "渲染的是哪个段落？\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}\n  <p>Yes</p>\n{:else}\n  <p>No</p>\n{/if}\n```",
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
    "question": "该 each 块会渲染什么？\n\n```\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}\n```",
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
    "question": "初始渲染的标记是什么？\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>{n}</button>\n```",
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
    "question": "此处 once 修饰符有什么作用？\n\n```\n<script>\n  let n = 0;\n</script>\n<button on:click|once={() => n++}>{n}</button>\n```",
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
    "question": "段落中显示什么？\n\n```\n<script>\n  let x = 3;\n  $: y = x * 3;\n</script>\n<p>{y}</p>\n```",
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
    "question": "该组件编译时会发生什么？\n\n```\n<script>\n  let x = $state(1);\n  $: y = x * 2;\n</script>\n```",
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
    "question": "该 snippet 生成什么标记？\n\n```\n{#snippet row(text)}\n  <li>{text}</li>\n{/snippet}\n<ul>{@render row(\"A\")}</ul>\n```",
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
    "question": "父组件会渲染什么？\n<!-- Child.svelte -->\n\n```\n<div><slot /></div>\n<!-- Parent.svelte -->\n<Child>Hello</Child>\n```",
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
    "question": "Svelte 会如何处理这个样式块？\n\n```\n<p class=\"note\">Hi</p>\n<style>\n  .note { color: red; }\n</style>\n```",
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
    "question": "段落中显示什么内容？\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(1);\n</script>\n<p>{$n}</p>\n```",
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
    "question": "段落中渲染了什么内容？\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const d = derived(n, ($n) => $n * 5);\n</script>\n<p>{$d}</p>\n```",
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
    "question": "Child 会渲染出什么？\n\n```\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"theme\", \"dark\");\n</script>\n<Child />\n<script>\n  let theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>\n```",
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
    "question": "日志何时出现？\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n```",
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
    "question": "这个 action 做什么？\n\n```\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />\n```",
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
    "question": "当 show 变为 false 时会发生什么？\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let show = $state(true);\n</script>\n{#if show}\n  <p transition:fade>Hi</p>\n{/if}\n```",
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
    "question": "此处 animate:flip 有什么作用？\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let list = $state([1, 2]);\n</script>\n{#each list as n (n)}\n  <p animate:flip>{n}</p>\n{/each}\n```",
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
    "question": "/items/42 时，什么会传到 +page.svelte？\n\n```\n// +page.server.js\nexport function load({ params }) {\n  return { id: params.id };\n}\n```",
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
    "question": "这个 load 函数的结果是什么？\n\n```\n// +page.server.js\nexport function load() {\n  return { fn: () => 1 };\n}\n```",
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
    "question": "单击按钮时会发生什么？\n<!-- +page.svelte -->\n\n```\n<form method=\"POST\" action=\"?/save\" use:enhance>\n  <button>Save</button>\n</form>\n<!-- +page.server.js exports save -->\n```",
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
    "question": "这个表单操作返回什么？\n\n```\n// +page.server.js\nexport async function save({ request }) {\n  const data = await request.formData();\n  return fail(400, { error: \"Missing\" });\n}\n```",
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
    "question": "什么会发送到浏览器？\n\n```\n// +page.js\nexport const ssr = false;\nexport const csr = true;\n```",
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
    "question": "浏览器中会发生什么？\n\n```\n// +layout.js\nexport const csr = false;\n```",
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
    "question": "```\nimport { compile } from \"svelte/compiler\";\nconst result = compile(\"<p>hi</p>\", { generate: \"server\" });\nconsole.log(Object.keys(result));\n```",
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
    "question": "sveltekit 插件提供什么？\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });\n```",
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
    "question": "```\n<script lang=\"ts\">\n  let count: number = $state(0);\n  count = \"x\";\n</script>\n```",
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
    "question": "此处 flushSync 做什么？\n\n```\nimport { mount, flushSync } from \"svelte\";\nimport { expect, test } from \"vitest\";\nimport Counter from \"./Counter.svelte\";\ntest(\"counter\", () => {\n  const c = mount(Counter, { target: document.body });\n  document.querySelector(\"button\").click();\n  flushSync();\n});\n```",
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
    "question": "该测试做了什么？\n\n```\nimport { render, screen } from \"@testing-library/svelte\";\nimport userEvent from \"@testing-library/user-event\";\nimport { test } from \"vitest\";\ntest(\"click\", async () => {\n  const user = userEvent.setup();\n  render(Button);\n  await user.click(screen.getByRole(\"button\"));\n});\n```",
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
    "question": "这个标签做什么？\n\n```\n<script>\n  let n = $state(1);\n</script>\n{@debug n}\n<p>{n}</p>\n```",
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
    "question": "该命令启用了什么？\n\n```\nNODE_OPTIONS=\"--inspect\" npm run dev\n```",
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
    "question": "SvelteKit 将此标题用于什么？\n<!-- +page.svelte -->\n\n```\n<svelte:head>\n  <title>Inbox</title>\n</svelte:head>\n```",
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
    "question": "编译器会报告什么？\n\n```\n<div onclick={() => count++}>Click</div>\n```",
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
    "question": "此处为何设置 lang 属性？\n<!-- src/app.html -->\n\n```\n<html lang=\"en\">\n  <head>%sveltekit.head%</head>\n  <body>%sveltekit.body%</body>\n</html>\n```",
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
    "question": "这个 load 函数会怎样？\n\n```\n// +page.server.js\nexport async function load() {\n  const slow = Promise.resolve(\"later\");\n  return { slow };\n}\n```",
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
    "question": "```\nimport heavy from \"./heavy.js\";\n// heavy 仅在 if 块内部使用\n```\n\n// 什么能改善初始包体积？",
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
    "question": "生成了什么输出？\n\n```\n// vite.config.js\nexport default defineConfig({\n  plugins: [sveltekit({ adapter: adapterStatic() })]\n});\n```",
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
    "question": "<!-- Parent.svelte -->\n\n```\n<script>\n  import Child from \"./Child.svelte\";\n</script>\n<Child name=\"Ada\" />\n```",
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
    "question": "<!-- App.svelte -->\n\n```\n<script>\n  let items = [1, 2];\n</script>\n{#each items as item}\n  <span>{item}</span>\n{/each}\n```",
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
    "question": "```\n<script>\n  let x = 5;\n</script>\n<p>Value: {x + 1}</p>\n```",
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
    "question": "```\n<script>\n  let n = $state(3);\n  let fact = $derived.by(() => {\n    let r = 1;\n    for (let i = 2; i <= n; i++) r *= i;\n    return r;\n  });\n</script>\n<p>{fact}</p>\n```",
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
    "question": "```\n<script>\n  let user = $state({ name: \"Ada\" });\n  user.name = \"Grace\";\n</script>\n<p>{user.name}</p>\n```",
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
    "question": "<!-- Child.svelte -->\n\n```\n<script>\n  let { value = $bindable(0) } = $props();\n</script>\n<input bind:value />\n<!-- Parent: <Child bind:value={n} /> -->\n```",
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
    "question": "/blog/hello 渲染什么？\n\n```\n// src/routes/blog/[slug]/+page.svelte\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>{page.params.slug}</p>\n```",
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
    "question": "跳转时会发生什么？\n\n```\n// +page.server.js\nexport function load() {\n  error(404, \"Not found\");\n}\n```",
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
    "question": "<!-- +page.svelte -->\n\n```\n<script lang=\"ts\">\n  let { count = 0 }: { count?: number } = $props();\n</script>\n<p>{count}</p>\n```",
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
    "question": "构建时会发生什么？\n\n```\n// +layout.js\nexport const prerender = true;\n// adapter-static is configured\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Svelte 编译器主要从 .svelte 文件生成什么？",
    "options": [
      "包含组件逻辑和 DOM 操作的 JavaScript 模块",
      "一个独立的 CSS 文件",
      "一个 WebAssembly 模块",
      "一个纯 HTML 页面"
    ],
    "correctIndex": 0,
    "explanation": "编译器把标记、脚本和样式转换成一个 JavaScript 模块。它可以生成客户端或服务器代码，但输出不只是 CSS 或静态 HTML。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Svelte 在状态变化后通常如何更新 DOM？",
    "options": [
      "每次变化都重建整个页面",
      "对虚拟 DOM 树做 diff 比较",
      "运行编译好的、针对变化值的定向 DOM 更新",
      "重新加载组件模块"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 把表达式和绑定编译成特定的 effects，去更新相关的文本、属性或节点。定向更新避免了每次变化都进行通用的虚拟 DOM diff。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "reactivity"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "什么会让 Svelte 5 组件进入 runes 模式？",
    "options": [
      "添加一个 style 代码块",
      "使用任意 rune，例如 $state 或 $props",
      "导入一个组件",
      "把文件命名为 App.svelte"
    ],
    "correctIndex": 1,
    "explanation": "当组件使用 runes 时，runes 模式会自动启用。style 代码块、导入和文件名都不会决定模式。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "components"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "为什么修改 $state 对象的嵌套属性能更新 UI？",
    "options": [
      "因为每个对象都会自动重新创建",
      "因为 $state 总是把值转换为字符串",
      "因为对象在创建后被冻结",
      "因为 $state 把普通对象和数组包装为响应式 proxies"
    ],
    "correctIndex": 3,
    "explanation": "对于普通对象和数组，$state 会创建一个深度 proxy，所以嵌套读取会被追踪，嵌套写入会通知依赖者。它不会冻结该值，也不会强制重新创建。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "原始类型 $state 变量的哪种变化会触发更新？",
    "options": [
      "把变量重新赋值为新值",
      "在脚本注释中读取该变量",
      "在函数内部声明该变量",
      "把变量名加入 CSS 类"
    ],
    "correctIndex": 0,
    "explanation": "在被追踪的计算中读取会订阅该状态，重新赋值会通知这些计算。注释和无关的声明不会建立这种关系。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "普通 class 实例传入 $state 时如何处理？",
    "options": [
      "它像对象字面量一样总是被深度代理",
      "它不会被深度代理；只有对变量的重新赋值是响应式的",
      "它会自动变成一个 Svelte store",
      "它的方法无法工作"
    ],
    "correctIndex": 1,
    "explanation": "深度代理适用于普通对象和数组，不适用于带有自定义原型的 class 实例。修改这类实例的字段不会自行通知，但对变量重新赋值会通知。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "何时应优先使用 $derived.by 而不是单个表达式的 $derived？",
    "options": [
      "当 props 需要双向绑定时",
      "当值必须可写时",
      "当计算在返回结果前需要多条语句时",
      "当结果是一个 DOM 元素时"
    ],
    "correctIndex": 2,
    "explanation": "$derived.by 接受一个函数，所以适合循环、分支和中间变量。绑定和 DOM 元素的问题属于其他 API。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "runes"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "哪条陈述最准确地描述 $derived 的依赖？",
    "options": [
      "依赖是 derived 表达式运行期间读取到的任何响应式值",
      "依赖必须列在数组参数中",
      "只有 $props 值才能成为依赖",
      "依赖在编译期由注释中的变量名固定"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 在求值期间动态追踪响应式读取，因此没有需要维护的依赖数组。决定何时重新触发该值的，是实际读取，而不是注释或声明的列表。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "从 $effect 回调中返回一个函数有什么作用？",
    "options": [
      "让 effect 在 SSR 期间运行",
      "把 DOM 元素返回给调用者",
      "注册一个清理函数，在 effect 重新运行前或组件卸载时运行",
      "把 effect 转换成 store"
    ],
    "correctIndex": 2,
    "explanation": "返回的函数是该次 effect 运行的清理函数。它会在重新运行前和拆除时运行，适合用于移除监听器或取消正在进行的工作。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "$effect 与 $effect.pre 的主要时序差别是什么？",
    "options": [
      "$effect.pre 在状态变化的 DOM 更新之前运行",
      "$effect 在组件脚本执行之前运行",
      "$effect.pre 只在服务器上运行",
      "两者完全没有时序差别"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre 在 DOM 更新刷新之前调度执行，而普通 $effect 在 DOM 更新之后运行。两种变体都不会在服务器渲染期间运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "在 $effect 回调内部调用 untrack 会做什么？",
    "options": [
      "再次挂载组件",
      "阻止其内部的读取成为周围 effect 的依赖",
      "禁用组件中的所有响应式",
      "取消订阅所有 stores"
    ],
    "correctIndex": 1,
    "explanation": "untrack 运行其函数时不会为外层计算记录响应式读取。其他地方被追踪的计算不受影响。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity",
      "runes"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "$derived.by 函数内部的代码何时可以读取状态而不订阅？",
    "options": [
      "仅当被 untrack 包裹时",
      "只要函数很长时",
      "仅在服务器上",
      "永远不可能，以任何方式都不行"
    ],
    "correctIndex": 0,
    "explanation": "读取通常会自动被追踪。用 untrack 包裹读取，是明确表示这次读取不订阅的方式。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "$props 解构中的 rest 绑定收集什么？",
    "options": [
      "仅 children 标记",
      "未明确解构的 props，组成一个单独的对象",
      "组件的所有 DOM 属性",
      "生命周期回调"
    ],
    "correctIndex": 1,
    "explanation": "rest 属性收集剩余传入的 props，以便组件转发或检查它们。children 是一个具名 prop，不是 rest 集合本身。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "为什么用 let 声明的解构 prop 能响应父组件传来的新值？",
    "options": [
      "props 在编译期被静态替换",
      "因为解构的 props 都是常量",
      "因为 svelte:window 会重新加载它们",
      "因为来自 $props 的 let 绑定与传入的 prop 值保持关联"
    ],
    "correctIndex": 3,
    "explanation": "在 runes 模式中，用 let 获取的 props 会在父组件传入新值时保持响应式。用 const 则只捕获初始值。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "$bindable() 不带参数用在 prop 上意味着什么？",
    "options": [
      "该 prop 只读且必填",
      "该 prop 可由父组件绑定，且没有内置回退值",
      "该 prop 会自动派生",
      "该 prop 只发送到服务器"
    ],
    "correctIndex": 1,
    "explanation": "$bindable 把该 prop 标记为可绑定，父组件就可以使用 bind:。传入参数则是在父组件未绑定或未传入时提供回退默认值。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings",
      "runes"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "在 Svelte 5 中，哪种模式替代了 createEventDispatcher 作为子到父的通信方式？",
    "options": [
      "把回调函数作为 prop 传递",
      "派发一个 window 事件",
      "直接写入父 DOM 节点",
      "在父组件中使用 bind:this"
    ],
    "correctIndex": 0,
    "explanation": "Runes 模式倾向于普通的回调 props，例如父组件传给子组件的 onclick。createEventDispatcher 属于旧版事件模型。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "旧版裸组件事件监听器如 <Child on:save> 会做什么？",
    "options": [
      "绑定一个名为 save 的 prop",
      "如果 Child 也转发该事件，则转发 Child 内部的事件",
      "调用一个名为 save 的 store",
      "渲染一个名为 save 的 slot"
    ],
    "correctIndex": 1,
    "explanation": "旧版事件转发要求内部元素或组件转发同一事件。裸监听器本身不会凭空产生或派发事件。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "events",
      "event-modifiers",
      "component-composition"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "哪种属性式事件属性是 runes 模式中点击处理程序的写法？",
    "options": [
      "on:click",
      "bind:click",
      "onclick",
      "use:click"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 5 对 DOM 事件使用 onclick={handler}（以及类似的小写属性）。on:click 是旧版语法，bind: 用于双向绑定。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "在 runes 模式中，点击处理程序如何阻止按钮点击冒泡到父处理程序？",
    "options": [
      "在处理程序中调用 event.stopPropagation()",
      "给 onclick 添加 |once",
      "使用 bind:value",
      "从组件中返回 false"
    ],
    "correctIndex": 0,
    "explanation": "处理程序会接收原生事件对象，所以 stopPropagation() 能阻止进一步冒泡。once 等修饰符不会阻止冒泡。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "bind:this 变量对 DOM 元素何时赋值？",
    "options": [
      "在初始脚本求值期间，渲染之前",
      "仅在元素挂载到浏览器之后",
      "在编译期",
      "仅在服务器渲染期间"
    ],
    "correctIndex": 1,
    "explanation": "实例脚本首次运行时元素尚不存在，所以该变量在元素被创建并挂载后才填充。它在 SSR 期间也是 undefined。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "对元素绑定 clientWidth 会提供什么？",
    "options": [
      "带引号的元素宽度",
      "可写的宽度 store",
      "当前渲染宽度（CSS 像素），尺寸变化时更新",
      "视口高度"
    ],
    "correctIndex": 2,
    "explanation": "bind:clientWidth 报告渲染宽度，并在尺寸变化时更新它。它是 CSS 像素的数值，不是 store。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "一组绑定到同一变量的复选框，该变量应有什么形态？",
    "options": [
      "字符串",
      "收集已勾选值的数组",
      "布尔值",
      "DOM 元素"
    ],
    "correctIndex": 1,
    "explanation": "复选框上的 bind:group 会把每个已勾选值加入数组或从数组中移除。单个布尔值无法表示多个复选框中哪些被勾选。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "type 为 number 的输入框被清空时，bind:value 产生什么值？",
    "options": [
      "字符串 empty",
      "布尔值 false",
      "任何情况下都是零",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "数字输入会把输入文本转换为数字，已清空的数字输入无法得到可用的数字，所以绑定值变为 undefined。文本输入则会保存空字符串。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax",
      "forms"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "当被等待的表达式变为新的 promise 时，{#await} 代码块会做什么？",
    "options": [
      "一直显示旧的已解决值",
      "回到新 promise 的 pending 分支",
      "抛出编译错误",
      "同步解决"
    ],
    "correctIndex": 1,
    "explanation": "赋给新 promise 会让该代码块重新进入 pending 状态，直到新 promise 完成。旧结果不会保留为当前值。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "{#key} 代码块的用途是什么？",
    "options": [
      "对 each 代码块排序",
      "加密一个值",
      "添加 CSS 类",
      "key 表达式变化时重新创建其内容"
    ],
    "correctIndex": 3,
    "explanation": "key 值变化时，Svelte 会销毁并重新创建该代码块的内容，重置内部的局部状态。它不排序列表，也不直接影响样式。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax",
      "lifecycle"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "each 代码块的 {:else} 分支渲染什么？",
    "options": [
      "再次渲染最后一项",
      "可迭代对象为空时的回退标记",
      "自动生成错误消息",
      "什么都不渲染，它只是分隔符"
    ],
    "correctIndex": 1,
    "explanation": "当没有可迭代项时显示 else 分支。它是作者提供的回退标记，不是自动错误。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "在带 key 的 each 代码块中，括号里的 key 标识什么？",
    "options": [
      "该行的 CSS 类",
      "循环索引",
      "每一项的稳定身份，以便复用其 DOM 和状态",
      "路由参数"
    ],
    "correctIndex": 2,
    "explanation": "key 告诉 Svelte 在重排时每个代码块属于哪一项，让它能移动或复用节点和局部状态。key 是身份，不是样式钩子。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "component-composition"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "带 key 的 each 代码块中两项产生相同 key 会发生什么？",
    "options": [
      "Svelte 静默合并这些项",
      "编译器对它们排序",
      "抛出错误，因为 key 必须唯一",
      "改用索引"
    ],
    "correctIndex": 2,
    "explanation": "重复 key 破坏了身份模型，所以 Svelte 在运行时抛出错误。它不会静默回退到索引。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "reactivity"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "同一个 snippet 可以在页面上渲染多少次？",
    "options": [
      "只能一次",
      "需要多少次都行，每次可传入不同参数",
      "只能在组件内部",
      "不能，snippets 只是定义"
    ],
    "correctIndex": 1,
    "explanation": "snippet 是可复用的、类似函数的模板，所以 {@render name(...)} 可以用不同参数反复调用。渲染正是定义它的目的。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "没有声明参数的 snippet 作为 children 隐式传入时是什么类型？",
    "options": [
      "无法传入",
      "必须是字符串",
      "是不接收参数、渲染嵌套标记的 snippet",
      "会变成 DOM 元素"
    ],
    "correctIndex": 2,
    "explanation": "放在组件标签之间的标记会成为无参数的隐式 children snippet。子组件用 {@render children()} 渲染它。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "父组件如何在 Svelte 5 中向子组件传递具名 snippet？",
    "options": [
      "用 slot 属性",
      "把 snippet 作为 prop 值传递",
      "写在 svelte:head 内部",
      "使用 bind:this"
    ],
    "correctIndex": 1,
    "explanation": "snippets 是值，所以父组件可以把 snippet 赋给某个 prop，如 header={...}，或以简写属性传入。slot 属性属于旧版 slot 系统。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots",
      "props"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "旧版 Svelte 中，slot 使用方上的 let:item 暴露什么？",
    "options": [
      "新的状态变量",
      "子组件为该次渲染传入的 slot prop",
      "组件 key",
      "CSS 变量"
    ],
    "correctIndex": 1,
    "explanation": "子组件可以用 let: 指令通过 slot 传出值，父组件使用方把它们接收为变量。它们的作用域仅限于该 slot 内容。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "当同一 prop 之后又显式写出时，spread props 如何表现？",
    "options": [
      "spread 被忽略",
      "总是抛出错误",
      "后面显式写的 prop 生效",
      "前面的 spread 总是生效"
    ],
    "correctIndex": 2,
    "explanation": "属性按顺序应用，所以写在 spread 之后的 prop 会覆盖该名称的 spread 值。调换顺序，胜出者也随之调换。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "关于 .svelte 文件中作用域样式的哪条陈述正确？",
    "options": [
      "每个选择器都被重写为带作用域类，使其只匹配该组件",
      "样式默认泄漏到所有组件",
      "作用域样式只能在 head 元素中生效",
      "编译器会移除所有样式"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 给组件样式和匹配标记添加作用域类，使其保持局部。全局样式需要显式选择加入，如 :global。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "选择器在组件内匹配不到任何内容时，编译器如何处理该样式规则？",
    "options": [
      "保留它，并警告该选择器未使用",
      "把它变成内联样式",
      "删除该组件",
      "静默地把它应用到整个文档"
    ],
    "correctIndex": 0,
    "explanation": "未使用的选择器会被警告并从生成的 CSS 中删去。它们不会被静默应用为全局样式。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "父组件如何把 CSS 自定义属性值传入子组件？",
    "options": [
      "只能通过子组件标签上的内联 style 属性",
      "在另一个文件的 :root 中定义该变量",
      "CSS 自定义属性无法跨组件传递",
      "用 bind: 指令"
    ],
    "correctIndex": 0,
    "explanation": "在组件标签上写 style=\"--accent: red\" 会为子组件内部引用 var(--accent) 的元素设置该自定义属性。它通过自定义属性的继承传递。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "{@html content} 要求开发者保证什么？",
    "options": [
      "content 是合法的 JavaScript",
      "content 是可信的标记，因为它被未经转义地插入",
      "content 不包含标签",
      "content 是 snippet"
    ],
    "correctIndex": 1,
    "explanation": "{@html} 把字符串按 HTML 解析并未经转义插入，不安全的用户输入可能注入标记。净化不可信输入是应用自身的责任。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "accessibility"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "{@const} 声明可以出现在组件模板的什么位置？",
    "options": [
      "只能在 script 代码块中",
      "作为 if、each、snippet 或组件内容等代码块的直接子元素，为该作用域定义局部量",
      "在 style 代码块中",
      "仅作为顶层 HTML 元素"
    ],
    "correctIndex": 1,
    "explanation": "{@const} 创建模板作用域常量，供同一代码块中其后的兄弟元素使用。它不是脚本声明，也不能放在 CSS 中。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals",
      "loops"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Svelte store 的 subscribe 方法必须返回什么？",
    "options": [
      "当前值",
      "一个 promise",
      "取消订阅函数",
      "store 本身"
    ],
    "correctIndex": 2,
    "explanation": "store 契约要求 subscribe(run) 返回一个移除该订阅的函数。调用者依靠它停止通知并避免泄漏。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "writable.update(fn) 把什么传给 fn？",
    "options": [
      "store 选定的下一个值",
      "DOM 元素",
      "当前值，并把其返回值用作新值",
      "取消订阅函数"
    ],
    "correctIndex": 2,
    "explanation": "update 接收当前值，并保存回调返回的值。这种模式避免了先用 get 读取可能过期的值。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "在 readable store 内部，start 函数如何稍后发布新值，例如新鲜传感器数据到达时？",
    "options": [
      "创建后在外部代码中调用该 store 的 set",
      "重新赋值传给 readable 的初始值参数",
      "新值就绪时调用传给 start 函数的 set（或 update）回调",
      "再次订阅，使 start 为每个新值运行"
    ],
    "correctIndex": 2,
    "explanation": "start 函数接收 set 和 update 回调，用于在内部发布值。尽管 readable 不向外部代码暴露公共 set 方法，订阅者仍会收到每个新值。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "由一组 stores 构建的 derived store，回调会收到什么？",
    "options": [
      "单个 store 对象",
      "stores 本身组成的数组",
      "它们当前值组成的数组",
      "取消订阅函数"
    ],
    "correctIndex": 2,
    "explanation": "derived([a, b], ([va, vb]) => ...) 传入与输入 stores 数组相匹配的当前值数组。任一输入变化时回调都会重新计算。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "为什么模块级 .svelte.js 文件在 Svelte 5 中适合共享 $state？",
    "options": [
      "它们把状态自动变成 stores",
      "它们让模块导出响应式状态和函数，供组件共享",
      "它们强制仅在服务器执行",
      "它们免去了 imports 的需要"
    ],
    "correctIndex": 1,
    "explanation": "一个 .svelte.js 模块可以保存 $state 并导出访问器，多个组件无需 store 就能共享同一个响应式来源。模块仍需通过 imports 访问。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity",
      "stores"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "当多个库可能冲突时，context key 推荐采用什么形式？",
    "options": [
      "短数字字符串",
      "单词 theme",
      "Symbol 或用作 key 的 class 身份",
      "组件文件名"
    ],
    "correctIndex": 2,
    "explanation": "任何值都可以作 key，Symbol 是唯一的，可避免与其他代码设置的简单字符串 key 意外冲突。theme 这类短字符串很容易撞名。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "getContext 可以在哪里成功调用？",
    "options": [
      "在 onMount 内部",
      "在组件初始化期间，同步地在组件脚本中",
      "在 setTimeout 回调中",
      "在 style 代码块中"
    ],
    "correctIndex": 1,
    "explanation": "getContext 读取正在初始化的组件的 context 映射，所以必须在 setup 期间同步运行。之后调用，例如在 onMount 中，就没有当前组件上下文了。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "hasContext(key) 报告什么？",
    "options": [
      "是否有祖先为该 key 设置了值",
      "该 key 是否是合法的 CSS 属性",
      "某个 store 是否可写",
      "组件是否已挂载"
    ],
    "correctIndex": 0,
    "explanation": "hasContext 检查继承上下文中是否存在该 key，而不取回其值。它与挂载状态和 store 可写性无关。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "$state.snapshot(value) 对被代理的对象返回什么？",
    "options": [
      "包装该对象的 store",
      "当前数据的普通非响应式深克隆",
      "proxy 本身",
      "该值的 promise"
    ],
    "correctIndex": 1,
    "explanation": "snapshot 通过克隆当前普通数据剥离响应式，适合传给期望普通对象的 API。原被代理状态仍保持响应式。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "哪条旧版语句在 runes 模式中是错误的？",
    "options": [
      "$: doubled = count * 2",
      "let doubled = $derived(count * 2)",
      "const doubled = $derived(count * 2)",
      "let { title } = $props()"
    ],
    "correctIndex": 0,
    "explanation": "响应式 $: 语句是旧版语法，runes 模式启用后不允许使用。$derived 和 $props 是 runes 对应物。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "旧版响应式赋值如 $: total = a + b 在 a 变化时如何表现？",
    "options": [
      "它永不重新运行",
      "它在使用 total 的 DOM 更新之前重新运行",
      "它仅在编译期运行",
      "它创建一个 store"
    ],
    "correctIndex": 1,
    "explanation": "旧版响应式语句在其引用的变量变化时、渲染依赖项之前重新运行。它们不会创建 stores。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "哪种迁移能让旧版 $: 计算在 runes 模式中继续工作？",
    "options": [
      "把它移到 CSS 规则中",
      "用由相同输入计算的 $derived 值替换它",
      "用 readable() 包裹它",
      "把它加到 svelte:head 中"
    ],
    "correctIndex": 1,
    "explanation": "$derived 是计算值的响应式声明在 runes 中的替代。其他选项改动的是样式、stores 或 head 内容。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactive-statements",
      "derived-runes"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "点击 Add 两次后列表显示什么？\n\n```\n<script>\n  let tags = $state([\"red\"]);\n</script>\n<button onclick={() => tags.push(\"blue\")}>Add</button>\n{#each tags as tag}<span>{tag}</span>{/each}\n```",
    "options": [
      "red, blue, blue",
      "blue, blue",
      "仅 red",
      "red, blue"
    ],
    "correctIndex": 0,
    "explanation": "push 修改了被代理的 $state 数组，所以每次点击后 each 代码块都会重新渲染。两次点击在初始的 red 项之后再追加两次 blue。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "点击 Next 一次后段落显示什么？\n\n```\n<script>\n  let price = $state(20);\n  let label = $derived(price > 15 ? \"pricey\" : \"cheap\");\n</script>\n<button onclick={() => price = 10}>Next</button>\n<p>{label}</p>\n```",
    "options": [
      "pricey",
      "cheap",
      "10",
      "price > 15"
    ],
    "correctIndex": 1,
    "explanation": "点击把 price 设为 10，derived 条件变为 false，label 重新计算为 cheap。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "conditionals"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "挂载时、点击 Next 后，依次记录什么日志？\n\n```\n<script>\n  let room = $state(\"A\");\n  $effect(() => {\n    console.log(\"enter \" + room);\n    return () => console.log(\"leave \" + room);\n  });\n</script>\n<button onclick={() => room = \"B\"}>Next</button>\n```",
    "options": [
      "enter A, leave A, enter B",
      "enter A, enter B, leave B",
      "leave A, enter A, enter B",
      "仅 enter B"
    ],
    "correctIndex": 0,
    "explanation": "effect 在挂载后以 A 运行，其清理函数在为 B 重新运行前执行，之后 effect 再次运行。因此清理日志 leave A 出现在两行 enter 之间。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "对于 <Wrap title=\"Reports\" page={2} />，Wrap 渲染什么标题？\n<!-- Wrap.svelte -->\n\n```\n<script>\n  let { title, ...rest } = $props();\n</script>\n<Panel {...rest} />\n<!-- Panel renders its page prop in an h2 and title is not passed to it -->\n```",
    "options": [
      "Reports on page 2",
      "仅 Panel 内部的 Page 2",
      "仅 Reports",
      "什么都不显示，rest 为空"
    ],
    "correctIndex": 1,
    "explanation": "title 被解构出来，所以 rest 包含 page，Panel 收到 page={2}。Panel 没有收到 title，所以 Reports 不会由 Panel 显示。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "子组件递增其 bindable prop 后，父组件段落显示什么？\n<!-- Parent.svelte -->\n\n```\n<script>\n  let total = $state(5);\n</script>\n<Stepper bind:total />\n<p>Total {total}</p>\n<!-- Stepper.svelte -->\n<script>\n  let { total = $bindable(0) } = $props();\n</script>\n<button onclick={() => total++}>+</button>\n```",
    "options": [
      "6",
      "5",
      "0",
      "total++"
    ],
    "correctIndex": 0,
    "explanation": "$bindable prop 在递增时写回父组件的绑定变量。父组件段落读取同一状态，所以显示 6。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "勾选 Fruit 和 Veg、不勾 Dairy 后，chosen 中有什么？\n\n```\n<script>\n  let chosen = $state([]);\n</script>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"fruit\" /> Fruit</label>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"veg\" /> Veg</label>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"dairy\" /> Dairy</label>\n<p>{chosen.join(\"+\")}</p>\n```",
    "options": [
      "fruitvegdairy",
      "fruit+veg+dairy",
      "fruit+veg",
      "veg+fruit"
    ],
    "correctIndex": 2,
    "explanation": "复选框组维护已勾选值的数组。fruit 和 veg 勾选、dairy 未勾选时，绑定数组以 DOM 顺序包含这两个值。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "列表反转后各行仍保留自己输入的文本。为什么这个带 key 的 each 代码块能让文本随行保留？\n\n```\n{#each rows as row (row.id)}\n  <input value={row.label} />\n{/each}\n```",
    "options": [
      "因为 value 是双向绑定的",
      "因为 key 给了 Svelte 稳定身份，可连同其项一起移动已有 DOM 节点",
      "因为 input 元素从不被重新创建",
      "因为 rows 按 id 排序"
    ],
    "correctIndex": 1,
    "explanation": "带 key 代码块会复用并移动匹配 key 的 DOM 节点，而不是按位置重新创建。按索引的无 key 渲染会把输入文本留在位置上。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "bindings"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "promise 被拒绝后显示什么？\n\n```\n<script>\n  let request = Promise.reject(new Error(\"offline\"));\n</script>\n{#await request}\n  <p>Waiting</p>\n{:then value}\n  <p>{value}</p>\n{:catch error}\n  <p>Failed: {error.message}</p>\n{/await}\n```",
    "options": [
      "Waiting",
      "undefined",
      "Failed: offline",
      "未处理的错误覆盖层"
    ],
    "correctIndex": 2,
    "explanation": "被等待的 promise 被拒绝时，会选择带拒绝原因的 catch 分支。pending 文本被替换。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "这段代码渲染什么？\n\n```\n{#snippet badge(text, urgent)}\n  <span>{urgent ? \"!\" : \"\"}{text}</span>\n{/snippet}\n{@render badge(\"New\", true)}\n```",
    "options": [
      "New",
      "!New",
      "urgentNew",
      "什么都不渲染"
    ],
    "correctIndex": 1,
    "explanation": "snippet 以 urgent 为 true 渲染，所以三元表达式在文本前贡献感叹号。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "若未传入 head snippet，Shell 对 <Shell><p>Body</p></Shell> 显示什么标题与正文？\n<!-- Shell.svelte -->\n\n```\n<script>\n  let { children, head } = $props();\n</script>\n<header>{@render head?.()}</header>\n<main>{@render children()}</main>\n```",
    "options": [
      "空的 header，main 中是 Body",
      "header 和 main 中都是 Body",
      "仅 Body 作为纯文本",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "使用 head?.() 的可选渲染会无错误地跳过缺席的 head snippet。children 包含嵌套段落，并在 main 中渲染。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets",
      "props"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "点击 Bump 后段落显示什么？\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const score = writable(10);\n</script>\n<button onclick={() => score.update((n) => n + 5)}>Bump</button>\n<p>{$score}</p>\n```",
    "options": [
      "10",
      "15",
      "n + 5",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "update 把当前值 10 传给回调，并保存其返回值 15。$ 前缀读取新的 store 值。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "两次订阅、一次取消订阅（第二次订阅保留）后，start 被记录多少次？\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const feed = readable(\"live\", () => { console.log(\"start\"); return () => console.log(\"stop\"); });\n  const off1 = feed.subscribe(() => {});\n  feed.subscribe(() => {});\n  off1();\n</script>\n```",
    "options": [
      "两次，每个订阅者一次",
      "一次，第一个订阅者到达时；stop 尚未运行",
      "从不",
      "一次，且 stop 也立即运行"
    ],
    "correctIndex": 1,
    "explanation": "start 函数在第一个订阅者到达时运行，而不是每个订阅者一次。订阅者数量降为零时才停止，这里仍有一个订阅保留。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "这段脚本运行后段落显示什么值？\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a * $b);\n  a.set(4);\n</script>\n<p>{$total}</p>\n```",
    "options": [
      "2",
      "3",
      "6",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "把 a 设为 4 后，derived 回调收到 4 和 2，返回乘积 8。相加会得到 6，但回调是相乘。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Child 被这个父组件渲染时显示什么？\n<!-- Parent.svelte -->\n\n```\n<script>\n  import { setContext } from \"svelte\";\n  setContext(\"locale\", \"fr\");\n</script>\n<Child />\n<!-- Child.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  const locale = getContext(\"locale\");\n</script>\n<p>{locale}</p>\n```",
    "options": [
      "en",
      "undefined",
      "locale",
      "fr"
    ],
    "correctIndex": 3,
    "explanation": "父组件在初始化期间设置 locale context，子组件在自身初始化期间读取它。渲染的值是 fr。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "除了挂载外，onMount 返回的清理函数何时运行？\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => {\n    console.log(\"ready\");\n    return () => console.log(\"gone\");\n  });\n</script>\n```",
    "options": [
      "每次状态变化时",
      "组件被销毁时",
      "服务器渲染期间",
      "标签页获得焦点时"
    ],
    "correctIndex": 1,
    "explanation": "从 onMount 返回的函数是其拆除回调。它在组件销毁时运行，不在每次更新时运行。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "该组件挂载后再被移除时，会记录什么日志？\n\n```\n<script>\n  function track(node) {\n    console.log(\"attached\");\n    return { destroy() { console.log(\"detached\"); } };\n  }\n</script>\n<div use:track></div>\n```",
    "options": [
      "先 attached，然后 detached",
      "先 detached，然后 attached",
      "仅 attached",
      "什么都不记录，actions 不能记录"
    ],
    "correctIndex": 0,
    "explanation": "action 的 setup 在元素创建时运行，记录 attached。其 destroy 方法在元素移除时运行，记录 detached。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "点击 Open 时播放什么，点击 Close 时又播放什么？\n\n```\n<script>\n  import { fly, fade } from \"svelte/transition\";\n  let open = $state(false);\n</script>\n<button onclick={() => open = true}>Open</button>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p in:fly={{ y: 20 }} out:fade>Panel</p>{/if}\n```",
    "options": [
      "打开时 fade，关闭时 fly",
      "没有过渡",
      "打开时 fly，关闭时 fade",
      "两个方向都播放两种过渡"
    ],
    "correctIndex": 2,
    "explanation": "in:fly 在元素进入时运行，out:fade 在其离开时运行。每个方向使用各自命名的过渡。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "列表重排时 animate:flip 产生什么视觉效果？\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let order = $state([\"top\", \"mid\", \"low\"]);\n</script>\n<button onclick={() => order = [...order].reverse()}>Reverse</button>\n{#each order as name (name)}\n  <div animate:flip={{ duration: 300 }}>{name}</div>\n{/each}\n```",
    "options": [
      "项淡出，新项淡入",
      "项立即跳转，没有运动",
      "整个列表以新颜色重新挂载",
      "现有项在 300ms 内从旧位置平滑动画到新位置"
    ],
    "correctIndex": 3,
    "explanation": "带 key 的身份让 flip 能测量每个元素重排前后的位置，并动画化其位移。duration 参数设置动画时长。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "key 从 1 变为 2 时，局部 count 会怎样？\n\n```\n<script>\n  let key = $state(1);\n</script>\n<button onclick={() => key = 2}>Change key</button>\n{#key key}\n  <Counter />\n{/key}\n<!-- Counter has its own local count state starting at 0 -->\n```",
    "options": [
      "Counter 被销毁并重新创建，所以 count 从 0 重新开始",
      "Counter 保留旧的 count",
      "页面重新加载",
      "发生编译错误"
    ],
    "correctIndex": 0,
    "explanation": "改变 key 会重新创建该代码块的内容。新的 Counter 实例从头初始化其局部 count。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle",
      "state-runes"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "score 为 74 时渲染什么等级文本？\n\n```\n<script>\n  let score = $state(74);\n</script>\n{#if score >= 90}<p>A</p>{:else if score >= 75}<p>B</p>{:else if score >= 60}<p>C</p>{:else}<p>F</p>{/if}\n```",
    "options": [
      "A",
      "B",
      "C",
      "F"
    ],
    "correctIndex": 2,
    "explanation": "74 未达到 A 与 B 的阈值，但满足 C 阈值，所以渲染第三个分支。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "open 与 large 都为 true 时，按钮有哪些类？\n\n```\n<script>\n  let open = $state(true);\n  let large = $state(true);\n</script>\n<button class=\"btn\" class:open class:large>Menu</button>\n```",
    "options": [
      "仅 btn",
      "仅 open large",
      "btn open large",
      "btn 加上字符串 class:open 与 class:large"
    ],
    "correctIndex": 2,
    "explanation": "静态类始终存在，每个 class 指令在其同名变量为真值时添加该类。这里两个指令都为真。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "卡片接收到什么内联自定义属性？\n\n```\n<script>\n  let accent = $state(\"teal\");\n</script>\n<div style:--accent={accent} class=\"card\">Card</div>\n<style>.card { border-color: var(--accent); }</style>\n```",
    "options": [
      "--accent: teal 作为内联自定义属性",
      "标记中直接写 border-color: teal",
      "什么都没有，style 指令需要 class",
      "accent 作为类名"
    ],
    "correctIndex": 0,
    "explanation": "style:--accent 指令以当前状态值内联写入自定义属性。样式表随后用 var(--accent) 读取它。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "state-runes"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "这些数字渲染出什么文本项？\n{#each [2, 3] as n}\n\n```\n  {@const label = n + \"!\"}\n  <p>{label}</p>\n{/each}\n```",
    "options": [
      "2 和 3",
      "n! 和 n!",
      "错误，因为 @const 需要脚本",
      "2! 和 3!"
    ],
    "correctIndex": 3,
    "explanation": "{@const} 是模板局部声明，每次迭代都会求值。它为第一项构建 2!，为第二项构建 3!。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "浏览器对这段标记字符串显示什么？\n\n```\n<script>\n  let html = \"<em>Hi</em>\";\n</script>\n<p>{html}</p>\n<div>{@html html}</div>\n```",
    "options": [
      "段落中原样显示 <em>Hi</em>，div 中是斜体 Hi",
      "两处都是斜体 Hi",
      "空段落，div 中是斜体 Hi",
      "仅编译警告，什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "普通表达式输出把字符串转义为文本，而 {@html} 按标记解释它。所以段落原样显示标签，div 显示斜体 Hi。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "向这个数字输入框输入 42 后，关于 amount 哪条陈述为真？\n\n```\n<script>\n  let amount = $state(null);\n</script>\n<input type=\"number\" bind:value={amount} />\n<p>{typeof amount}: {amount}</p>\n```",
    "options": [
      "amount 是字符串 \"42\"",
      "amount 是数字 42",
      "amount 保持 null",
      "输入框无法产生 42"
    ],
    "correctIndex": 1,
    "explanation": "数字输入在绑定到状态变量时把输入文本转换为数字。所以显示将是 number: 42。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms",
      "state-runes"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "该组件挂载时焦点会怎样？\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let field;\n  onMount(() => field.focus());\n</script>\n<input bind:this={field} placeholder=\"Name\" />\n```",
    "options": [
      "什么都不发生，bind:this 始终是 undefined",
      "错误，因为 onMount 在服务器上运行",
      "输入框在挂载后获得焦点",
      "输入框被移除"
    ],
    "correctIndex": 2,
    "explanation": "bind:this 在元素挂载后赋值，onMount 随后在浏览器中运行。因此在那里调用 focus 是安全的。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "事件按正常冒泡顺序处理时，点击 Inner 会记录什么？\n\n```\n<script>\n  let log = [];\n  function stop(e) { log.push(\"inner\"); e.stopPropagation(); }\n</script>\n<div onclick={() => log.push(\"outer\")}>\n  <button onclick={stop}>Inner</button>\n</div>\n<p>{log.join(\",\")}</p>\n```",
    "options": [
      "inner,outer",
      "outer,inner",
      "仅 inner",
      "什么都不记录"
    ],
    "correctIndex": 2,
    "explanation": "内部处理程序按冒泡顺序先运行并调用 stopPropagation，所以外层 div 处理程序从不运行。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "这个 window 绑定保持什么更新？\n\n```\n<svelte:window bind:innerWidth />\n<p>Width {innerWidth}</p>\n```",
    "options": [
      "最近组件的宽度",
      "窗口尺寸变化时当前的视口宽度",
      "文档标题长度",
      "仅编译期的初始宽度"
    ],
    "correctIndex": 1,
    "explanation": "svelte:window 上的 bind:innerWidth 会随窗口调整尺寸而响应式追踪视口宽度。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "bindings",
      "reactivity"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Child 从下面 spread 与显式属性的组合中收到哪个 title？\n\n```\n<Child {...{ title: \"Spread\", size: 1 }} title=\"Explicit\" />\n```",
    "options": [
      "Explicit，因为它写在 spread 之后",
      "Spread，因为 spread 总是胜出",
      "两个 title 拼接",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "后面的属性会覆盖同一 prop 的前面属性。因此 spread 之后的显式 title 胜过 spread 的 title。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "该组件最终在文档 head 中放入什么元数据？\n\n```\n<svelte:head>\n  <meta name=\"description\" content=\"Invoice tools\" />\n  <title>Invoices</title>\n</svelte:head>\n<h1>Invoices</h1>\n```",
    "options": [
      "仅 h1 成为标题",
      "meta 描述与标题 Invoices 被放入 head",
      "meta 标签渲染在 h1 内部",
      "svelte:head 内容被忽略"
    ],
    "correctIndex": 1,
    "explanation": "svelte:head 把其子元素如 title 与 meta 移入文档 head。h1 保留在正文中，不用作标题。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components",
      "accessibility"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "这段代码渲染哪些行？\n\n```\n<script>\n  let scores = { ann: 7, bo: 9 };\n</script>\n{#each Object.entries(scores) as [name, score]}\n  <p>{name}: {score}</p>\n{/each}\n```",
    "options": [
      "ann: 7 与 bo: 9",
      "7: ann 与 9: bo",
      "scores 两次",
      "什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "Object.entries 产生 [key, value] 对，这里每一对渲染名称后跟其分数。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "渲染这个带 key 的列表可能的运行时结果是什么？\n\n```\n<script>\n  let ids = $state([5, 5]);\n</script>\n{#each ids as id (id)}<p>{id}</p>{/each}\n```",
    "options": [
      "两个值为 5 的段落",
      "仅一个段落",
      "错误提示 each keys 必须唯一",
      "排序后的段落 5 与 5"
    ],
    "correctIndex": 2,
    "explanation": "两项都产生 key 5，违反了带 key each 代码块的唯一性要求。Svelte 抛出错误，不猜测节点属于哪一项。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "reactivity"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "这个 derived 计算渲染什么数字？\n\n```\n<script>\n  let n = $state(5);\n  let total = $derived.by(() => {\n    let sum = 0;\n    for (let i = 0; i < n; i++) sum += i;\n    return sum;\n  });\n</script>\n<p>{total}</p>\n```",
    "options": [
      "15",
      "10",
      "5",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "循环加上 0、1、2、3 和 4，合计 10。n 变化时 $derived.by 重新计算该结果。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "loops"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "假定 effect 清理在下一个 effect 之前运行，点击 Bump 后两条日志以何种顺序出现？\n\n```\n<script>\n  let level = $state(1);\n  $effect.pre(() => console.log(\"pre \" + level));\n  $effect(() => console.log(\"post \" + level));\n</script>\n<button onclick={() => level = 2}>Bump</button>\n<p>{level}</p>\n```",
    "options": [
      "DOM 显示 2 之前是 post 2，然后 pre 2",
      "DOM 更新之前是 pre 2，然后更新之后是 post 2",
      "仅 post 2，pre effects 不再运行",
      "仅 pre 1 与 post 1"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre 在新 level 的 DOM 刷新之前调度，普通 $effect 在 DOM 更新之后运行。所以同一变化时 pre 先于 post 记录。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "点击 Change 后 effect 记录多少次？\n\n```\n<script>\n  let watched = $state(\"a\");\n  let ignored = $state(0);\n  $effect(() => {\n    console.log(watched);\n    untrack(() => ignored++);\n  });\n</script>\n<button onclick={() => ignored++}>Change</button>\n```",
    "options": [
      "两次，每次点击一次",
      "仅挂载时一次，因为 ignored 的读取被 untrack",
      "从不",
      "按钮每次渲染一次"
    ],
    "correctIndex": 1,
    "explanation": "effect 追踪 watched，但 ignored 的变更在 untrack 内读取且改变 ignored 不会重新触发它。点击仅递增被 untrack 的变量。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "state-runes"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "点击 Edit 后，关于 snapshot 对象仍有什么为真？\n\n```\n<script>\n  let draft = $state({ text: \"one\" });\n  const saved = $state.snapshot(draft);\n  draft.text = \"two\";\n</script>\n<button onclick={() => draft.text = \"three\"}>Edit</button>\n<p>{saved.text} / {draft.text}</p>\n```",
    "options": [
      "saved.text 是 two，draft.text 是 three",
      "点击前 saved.text 是 one，draft.text 是 two",
      "saved 与 draft 是同一对象",
      "saved.text 跟随之后的每次 draft 编辑"
    ],
    "correctIndex": 1,
    "explanation": "draft.text 为 one 时 snapshot 取了普通克隆，所以之后对 draft 的修改不会改变 saved。点击前段落将显示 one 与 two。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "点击 Move 后段落显示什么？\n\n```\n<script>\n  class Point { constructor() { this.x = 1; } }\n  let point = $state(new Point());\n</script>\n<button onclick={() => point.x++}>Move</button>\n<p>{point.x}</p>\n```",
    "options": [
      "2，因为 class 实例被深度代理",
      "1，因为修改 class 实例字段本身不会触发响应式",
      "undefined",
      "编译错误"
    ],
    "correctIndex": 1,
    "explanation": "普通 class 实例不会被 $state 深度代理，所以修改 x 不会通知段落。重新赋值 point 本身才是响应式更新。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "这串订阅操作记录什么？\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const ready = writable(false);\n  const off = ready.subscribe((v) => console.log(v));\n  ready.set(true);\n  off();\n  ready.set(false);\n</script>\n```",
    "options": [
      "false, true, false",
      "仅 true",
      "false, true",
      "仅 false"
    ],
    "correctIndex": 2,
    "explanation": "订阅立即报告 false，设为 true 通知当前订阅，取消订阅阻止之后的 set 记录。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "stock 为 4 时 availability 显示什么标签？\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const stock = writable(4);\n  const availability = derived(stock, ($stock) => $stock > 0 ? \"in stock\" : \"sold out\");\n</script>\n<p>{$availability}</p>\n```",
    "options": [
      "sold out",
      "in stock",
      "4",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "derived 回调收到当前库存值 4，大于零的分支为真。所以 store 保存 in stock。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "conditionals"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "未提供页码时，可选页面路由会发生什么？\n<!-- src/routes/shop/[[page]]/+page.svelte -->\n\n```\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>Page {page.params.page ?? \"home\"}</p>\n```",
    "options": [
      "它匹配 /shop 并显示 home",
      "它无法匹配任何 URL",
      "它原样匹配 /shop/undefined",
      "它总重定向到 /shop/1"
    ],
    "correctIndex": 0,
    "explanation": "双括号声明可选参数，所以省略该段时路由仍匹配。回退表达式随后显示 home。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "layout 与 page 的 load 都返回值时，页面把什么作为 data 收到？\n\n```\n// src/routes/+layout.server.js\nexport const load = () => ({ user: \"Ada\" });\n// src/routes/account/+page.server.js\nexport const load = ({ parent }) => parent().then(({ user }) => ({ greeting: \"Hi \" + user }));\n// +page.svelte renders data.user and data.greeting\n```",
    "options": [
      "仅 greeting",
      "仅 user",
      "来自 layout 的 user 与据此构建的 greeting 两者",
      "两者都没有，loads 彼此完全覆盖"
    ],
    "correctIndex": 2,
    "explanation": "layout load 数据可通过 parent() 供子页面使用，其字段除非被覆盖仍是合并后页面数据的一部分。page load 基于该 user 值添加 greeting。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "以空名称提交此 action 后页面显示什么？\n<!-- +page.svelte -->\n\n```\n<script>\n  let { form } = $props();\n</script>\n<form method=\"POST\"><input name=\"name\" /><button>Join</button></form>\n{#if form?.error}<p>{form.error}</p>{/if}\n<!-- +page.server.js action returns fail(400, { error: \"Name required\" }) for an empty name -->\n```",
    "options": [
      "空白页面重载，没有表单数据",
      "返回的 form prop 中的 Name required",
      "500 错误页面",
      "表单无 JS 所以 action 被忽略"
    ],
    "correctIndex": 1,
    "explanation": "fail 返回一个 ActionFailure，其数据通过 form prop 暴露。所以条件渲染错误消息，不会成为整页错误。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "这个 compile 调用要求编译器生成什么？\n\n```\nimport { compile } from \"svelte/compiler\";\nconst output = compile(source, { generate: \"server\" });\n```",
    "options": [
      "在服务器上产生 HTML 的服务器渲染 JavaScript",
      "浏览器 bundle 入口",
      "仅 CSS",
      "adapter 配置"
    ],
    "correctIndex": 0,
    "explanation": "generate 选项选择服务器输出，为 SSR HTML 编排组件渲染，而不是客户端 DOM 挂载代码。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "同步调用这个点击处理程序并使用底层 mount API 后，在断言新文本之前测试必须做什么？\n\n```\nimport { mount, flushSync } from \"svelte\";\nconst app = mount(Counter, { target: document.body });\ndocument.querySelector(\"button\").click();\n// assertion about the updated count goes here\n```",
    "options": [
      "调用 flushSync() 刷新待处理的 effects 与 DOM 更新",
      "再次调用 compile()",
      "重启测试运行器",
      "设置 ssr = false"
    ],
    "correctIndex": 0,
    "explanation": "使用底层 mount API 时，同步点击产生的 DOM 更新在刷新前处于待处理状态。flushSync 在断言前强制刷新它们。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "effect-runes"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "这个空 alt 属性的图片标记预期有什么行为？\n\n```\n<img src=\"divider.png\" alt=\"\" />\n<button aria-label=\"Close dialog\">×</button>\n```",
    "options": [
      "Svelte 警告 alt 缺失",
      "图片没有缺失 alt 警告，且图标按钮有可访问名称",
      "按钮因包含符号而不可访问",
      "编译器移除两个元素"
    ],
    "correctIndex": 1,
    "explanation": "显式空 alt 标记装饰性图片，所以没有缺少替代文本。aria-label 给仅含符号的按钮提供了可访问名称。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "template-syntax"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "用户点击前，SvelteKit 如何处理这个链接？\n\n```\n<a href=\"/settings\" data-sveltekit-preload-data=\"viewport\">Settings</a>\n```",
    "options": [
      "链接进入视口时预加载代码与数据",
      "预渲染整个站点",
      "禁用客户端导航",
      "把路由作为表单发送到服务器"
    ],
    "correctIndex": 0,
    "explanation": "viewport 预加载值要求 SvelteKit 在锚点可见时开始加载被链接路由。这是预加载，不是预渲染或禁用导航。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "这个配置面向什么种类的输出？\n\n```\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// src/routes/+layout.js\nexport const prerender = true;\n```",
    "options": [
      "Node.js 请求处理程序",
      "无需 SvelteKit 服务器即可服务的静态 HTML 文件",
      "仅 API 路由",
      "桌面应用"
    ],
    "correctIndex": 1,
    "explanation": "adapter-static 配合预渲染在构建期输出静态 HTML 页面。这些文件可由普通静态服务器托管。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "该组件的 TypeScript 感知标记要求父组件做什么？\n<!-- Editor.svelte -->\n\n```\n<script lang=\"ts\">\n  type Props = { count: number; label?: string };\n  let { count, label = \"untitled\" }: Props = $props();\n</script>\n<p>{label}: {count}</p>\n```",
    "options": [
      "父组件必须以数字传入 count；label 可省略",
      "父组件必须传入 label，可省略 count",
      "父组件不能传入任一 prop",
      "两个 props 都自动变成字符串"
    ],
    "correctIndex": 0,
    "explanation": "Props 类型把 count 标为必填，把 label 标为带默认值的可选。svelte-check 强制父组件的使用遵守这一契约。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "启用这个 Vite 设置后，开发人员调试期间可以检查什么？\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nexport default { plugins: [sveltekit()] };\n// terminal: NODE_OPTIONS=\"--inspect\" npm run dev\n```",
    "options": [
      "Node 检查器中的服务器断点与变量",
      "仅生产 bundle 大小",
      "数据库内容",
      "浏览器中的 CSS 变量"
    ],
    "correctIndex": 0,
    "explanation": "Node inspect 把服务器进程开放给调试器，可在 load 函数与 hooks 等服务器代码中设断点。它不检查浏览器 CSS 或数据库。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "vite-plugin"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "userId 变化时，这个片段中的 {#key} 重置什么？\n\n```\n<script>\n  import Profile from \"./Profile.svelte\";\n  let userId = $state(1);\n</script>\n<button onclick={() => userId++}>Next user</button>\n{#key userId}<Profile id={userId} />{/key}\n```",
    "options": [
      "仅按钮标签",
      "为新用户重新创建 Profile 实例",
      "路由改变",
      "userId 变成 store"
    ],
    "correctIndex": 1,
    "explanation": "userId 递增时 key 表达式变化，所以代码块内容被销毁并重新创建。新的 Profile 收到新的 id prop。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "component-composition"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "onMount 返回的清理与 onDestroy 回调有何不同？",
    "options": [
      "两者无关：onMount 清理仅在更新后运行",
      "onMount 清理同样在组件销毁时运行，因为它被注册为拆除回调",
      "onDestroy 在服务器渲染期间运行",
      "onMount 清理返回 DOM 节点"
    ],
    "correctIndex": 1,
    "explanation": "两种形式都在销毁时安排工作，onMount 在同一拆除阶段返回其清理。onDestroy 是显式的旧版注册，两者都不是服务器渲染钩子。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "改变状态后等待 tick() 能让后续代码依赖什么？",
    "options": [
      "组件被重新挂载",
      "待处理状态变化已刷新到 DOM",
      "服务器往返已完成",
      "所有 stores 已取消订阅"
    ],
    "correctIndex": 1,
    "explanation": "tick() 在 Svelte 刷新待处理 DOM 更新后解决。await 之后的代码可以安全读取更新后的 DOM，与赋值后同步运行的代码不同。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "reactivity"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "哪种 runes 时代机制最接近替代在 beforeUpdate 中读取 DOM？",
    "options": [
      "在 DOM 更新应用前运行的 $effect.pre",
      "只运行一次的 onMount",
      "readable store 的 start 函数",
      "CSS 过渡"
    ],
    "correctIndex": 0,
    "explanation": "beforeUpdate 在每次 DOM 更新前运行，与 runes 模式中 $effect.pre 的时序相符。onMount 是浏览器一次性钩子，不随每次更新重复。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle",
      "runes"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "旧版 afterUpdate 回调运行时，刚发生了什么？",
    "options": [
      "组件脚本即将执行",
      "DOM 已响应状态变化而更新",
      "SSR 已完成",
      "store 已创建"
    ],
    "correctIndex": 1,
    "explanation": "afterUpdate 在变化引起的 DOM 更新之后运行，适合测量或聚焦元素。它不是初始化或服务器钩子。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "reactive-statements"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "action 可以返回什么来响应参数变化与拆除？",
    "options": [
      "带 update 与 destroy 方法的对象",
      "snippet",
      "元素的 promise",
      "store 值"
    ],
    "correctIndex": 0,
    "explanation": "action 的 setup 可返回用于参数变化的 update(newParam) 与用于元素移除的 destroy()。这些钩子让命令式 DOM 工作保持同步。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "若 action 定义了 update 但其参数从不变化，update 何时被调用？",
    "options": [
      "页面每次 tick 时",
      "仅初始时，在 setup 期间",
      "setup 之后参数值变化时",
      "从不，update 不被使用"
    ],
    "correctIndex": 2,
    "explanation": "setup 接收初始参数。可选的 update 方法之后仅在参数表达式变化时被调用。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "自定义 transition 函数可返回什么来描述动画？",
    "options": [
      "仅 CSS 类名",
      "带 delay、duration、easing 及 css 或 tick 函数的对象",
      "DOM 元素",
      "store 订阅"
    ],
    "correctIndex": 1,
    "explanation": "transition 函数接收节点与参数，返回时序与插值细节。css 函数插值样式表字符串，tick 则命令式插值数值。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "animations"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "transition 指令何时运行其动画？",
    "options": [
      "元素被创建到 DOM 或从 DOM 销毁时，视 in、out 或两者而定",
      "可见期间持续运行",
      "仅编译期",
      "浏览器标签页关闭时"
    ],
    "correctIndex": 0,
    "explanation": "过渡与 if 或 key 等代码块导致的插入和移除相关。仅靠 CSS 改变可见性不会触发它们。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "transition 上的 |local 修饰符限制什么？",
    "options": [
      "让过渡成为全局",
      "仅当最近的代码块本身创建或销毁元素时播放，而不是祖先代码块时",
      "在移动端禁用该过渡",
      "把过渡绑定到 store"
    ],
    "correctIndex": 1,
    "explanation": "局部过渡在外层代码块创建或销毁整个子树时跳过播放。它们对自身所在代码块的变化播放。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "animate: 指令可放在什么位置？",
    "options": [
      "任何地方的任何元素上",
      "仅带 key 的 each 代码块的直接子元素上",
      "仅 svelte:head 内部",
      "仅表单输入上"
    ],
    "correctIndex": 1,
    "explanation": "flip 式动画需要 each 代码块追踪身份并测量位置，所以 animate 必须在带 key each 的直接子元素上。其他位置没有可动画的重排。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "flip 动画时序如何按项变化？",
    "options": [
      "传入接收 node、item 与 index 的 duration 函数",
      "添加 CSS keyframe 名称",
      "使用 |local",
      "把 duration 绑定到 store"
    ],
    "correctIndex": 0,
    "explanation": "duration 参数可以是 node、item 与 index 的函数，让后面的项延迟或运行更久。CSS keyframe 名称和 local 修饰符不提供这种逐项计算。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops",
      "transitions"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "svelte:element 用于什么？",
    "options": [
      "创建标签在运行时由变量选择的 DOM 元素",
      "声明路由",
      "创建 store",
      "打开 snippet"
    ],
    "correctIndex": 0,
    "explanation": "svelte:element 根据 tag prop 渲染动态标签，如 section 或 article。普通静态标签直接写在标记中。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Svelte 5 runes 模式中，动态选择的组件通常如何渲染？",
    "options": [
      "仅用 svelte:component",
      "把组件赋给变量并用作标签",
      "用 bind:this",
      "用 slot"
    ],
    "correctIndex": 1,
    "explanation": "runes 模式中组件是值，所以保存组件的变量可直接用作标签，如 <Current />。svelte:component 是旧版写法。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "components",
      "runes"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "svelte:window 与 svelte:body 这类元素有何特殊？",
    "options": [
      "它们被渲染为字面自定义元素",
      "它们把处理程序与绑定附加到全局对象上，而不是普通 DOM 节点",
      "它们仅在 CSS 中生效",
      "它们创建路由"
    ],
    "correctIndex": 1,
    "explanation": "这些特殊元素暴露 window、document 或 body 用于绑定与事件处理，而不是在标记中创建普通元素。它们不是路由定义。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "events"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "旧版组件中 $$props 包含什么？",
    "options": [
      "仅用 export let 声明的 props",
      "传入组件的所有 props，包括未声明的",
      "生命周期回调",
      "仅 CSS 自定义属性"
    ],
    "correctIndex": 1,
    "explanation": "$$props 是旧版组件收到每个 prop 的响应式对象。已声明的 props 也可通过 export let 单独使用。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "props",
      "reactive-statements"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "组件脚本上的 generics 解决了什么问题？",
    "options": [
      "它确定 bundle 大小",
      "它声明同一组件中 props 复用的类型参数",
      "它创建路由段",
      "它为组件设置样式"
    ],
    "correctIndex": 1,
    "explanation": "generics 属性引入类型参数如 T，该组件中的 prop 类型可引用它。路由与样式在别处处理。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props",
      "components"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "哪个工具在不产出构建的情况下报告 TypeScript 与 Svelte 诊断？",
    "options": [
      "svelte-check",
      "vite build",
      "adapter-static",
      "form enhance action"
    ],
    "correctIndex": 0,
    "explanation": "svelte-check 分析 .svelte 文件并报告类型、可访问性与编译器诊断。用 Vite 构建是单独步骤。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "compiler",
      "accessibility"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "带点击处理程序但无键盘等价操作的元素可能出现哪种编译器警告？",
    "options": [
      "未使用的 CSS 选择器",
      "非交互或可点击元素需要键盘支持的 A11y 警告",
      "缺少 adapter 的警告",
      "重复 key 的警告"
    ],
    "correctIndex": 1,
    "explanation": "当可点击的非交互元素无法用键盘操作时 Svelte 会警告。未使用 CSS 与重复 key 是不同诊断。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "什么是 hydration mismatch（hydration 不匹配）？",
    "options": [
      "仅在服务器使用的 CSS 类",
      "同一组件的服务器渲染标记与客户端初始渲染不同",
      "缺少 Vite 插件",
      "两个路由使用同一路径文件"
    ],
    "correctIndex": 1,
    "explanation": "hydration 预期客户端与服务器初始标记一致。随机数或当前时间之类值渲染不同可能产生不匹配。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "compiler",
      "reactivity"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "为什么顶层访问 window 可能破坏服务器渲染？",
    "options": [
      "window 仅存在于浏览器，SSR 期间引用它可能抛错",
      "Svelte 从所有 bundle 中移除 window",
      "访问 window 总是创建 store",
      "路由不能读取全局变量"
    ],
    "correctIndex": 0,
    "explanation": "服务器渲染在无浏览器 window 全局的 Node 中运行。用 browser 检查守护或把访问移到 onMount 可避免错误。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "SvelteKit 的 +server.js 文件定义什么？",
    "options": [
      "页面组件",
      "端点路由的请求处理程序",
      "路由的 CSS",
      "form action enhancer"
    ],
    "correctIndex": 1,
    "explanation": "一个 +server.js 模块为其路由导出 GET 或 POST 等 HTTP 方法处理程序。页面 UI 仍在 +page.svelte 中。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "若静态段与动态段都可能匹配某路径，SvelteKit 中哪个胜出？",
    "options": [
      "动态段",
      "静态段",
      "layout",
      "无论哪个文件先创建"
    ],
    "correctIndex": 1,
    "explanation": "路由优先级偏好更具体的静态路由而非动态捕获。文件创建顺序不决定匹配。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "如 (admin) 的括号路由组对 URL 做什么？",
    "options": [
      "给路径添加 admin",
      "组织路由，不给 URL 添加段",
      "自动让路由私有",
      "创建动态参数"
    ],
    "correctIndex": 1,
    "explanation": "路由组限定 layouts 与组织方式，但从 URL 中省略。例如在 (admin) 内的设置页在 /settings 访问。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit",
      "component-composition"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "+error.svelte 边界渲染什么？",
    "options": [
      "仅编译错误",
      "其子树抛出的错误的最近错误页面，带错误信息",
      "/error 的路由",
      "应用中所有 404 页面"
    ],
    "correctIndex": 1,
    "explanation": "错误边界捕获后代的 load 与渲染错误，展示最近的 +error 组件。编译期错误由工具处理。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "SvelteKit load 函数何时必须放在 +page.server.js 而非 +page.js？",
    "options": [
      "需要页面标题时",
      "必须仅在服务器运行时，如使用 secrets 或数据库时",
      "返回字符串时",
      "路由为动态时"
    ],
    "correctIndex": 1,
    "explanation": "服务器 load 文件仅在服务器执行，所以 secrets 与仅服务器资源留在那里。+page.js 中的通用 load 可在服务器与客户端两者运行。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit",
      "server-side-rendering"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "SvelteKit load 函数中的 depends() 声明什么？",
    "options": [
      "依赖 key，之后 invalidate() 可针对它重新运行 load",
      "form 字段名",
      "CSS 依赖",
      "路由组"
    ],
    "correctIndex": 0,
    "explanation": "depends 用自定义 key 或 URL 标记数据依赖。用匹配 key 调用 invalidate 会在导航或 action 后重新运行受影响的 loads。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit",
      "reactivity"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "page load 如何读取其 layout load 返回的数据？",
    "options": [
      "仅构建期通过 data prop",
      "在 load 中调用 parent() 并等待合并后的 layout 数据",
      "导入 layout 组件",
      "通过 bind:this"
    ],
    "correctIndex": 1,
    "explanation": "parent() 解决为当前路由祖先的 layout load 数据。page load 由此复用或扩展当前用户等值。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "SvelteKit load 函数返回 promise 而不等待它会发生什么？",
    "options": [
      "导航总在渲染任何内容前等待它",
      "页面可用待处理的 promise 渲染，标记等待它，稍后流式返回结果",
      "该 promise 被丢弃",
      "它变成 form action"
    ],
    "correctIndex": 1,
    "explanation": "返回未等待的 promise 让 SSR 先流式输出外壳。组件常用 await 代码块等待该 promise，数据到达期间显示回退内容。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "performance",
      "server-side-rendering"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "具名 form action 如 save 如何从标记中选中？",
    "options": [
      "POST 表单上用 action=\"?/save\"",
      "用命名该函数的数据属性",
      "按按钮文本自动选择",
      "通过 bind:group"
    ],
    "correctIndex": 0,
    "explanation": "具名 actions 用 form action 属性中的 ?/name 查询寻址。未指定名称时使用默认 action。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "哪些方法可以触发 SvelteKit form actions？",
    "options": [
      "仅 GET 表单",
      "POST 表单",
      "用修饰键点击的链接",
      "WebSocket 消息"
    ],
    "correctIndex": 1,
    "explanation": "form actions 设计用于变更，由 POST 提交调用。GET 导航与链接改用 load 函数和路由。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "enhance 回调的 result 类型的参数区分什么？",
    "options": [
      "CSS 结果种类",
      "action 的成功、失败、重定向与错误结果",
      "路由优先级",
      "store 订阅种类"
    ],
    "correctIndex": 1,
    "explanation": "enhance 回调可检查 action 是成功、校验失败、重定向还是抛错。分别处理每种结果可让 UI 相应更新。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit",
      "events"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "为何禁用 JavaScript 时 SvelteKit 表单仍能工作？",
    "options": [
      "因为 enhance 被编译进 CSS",
      "因为对 action 端点的原生 POST 无需客户端增强即可工作",
      "因为 actions 在浏览器中运行",
      "因为 adapter 以邮件发送表单数据"
    ],
    "correctIndex": 1,
    "explanation": "渐进增强在已有合法 method 与 action 的表单之上叠加 JavaScript。无 JS 时浏览器执行普通 POST 并收到结果页面。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "哪个页面选项控制路由是否在构建期预渲染？",
    "options": [
      "csr",
      "prerender",
      "trailingSlash",
      "ssr"
    ],
    "correctIndex": 1,
    "explanation": "prerender = true 要求 SvelteKit 在构建期渲染页面。csr、ssr 与 trailingSlash 分别控制客户端渲染、服务器渲染与 URL 斜杠形态。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "启用爬取时，SvelteKit 如何发现要预渲染的链接？",
    "options": [
      "扫描组件源码中的注释",
      "构建期间从预渲染入口遵循已渲染链接",
      "要求 robots.txt 中的每个 URL",
      "读取 adapter 名称"
    ],
    "correctIndex": 1,
    "explanation": "启用预渲染与爬取时，SvelteKit 从入口开始，遵循已渲染页面中发现的链接。注释文本与 adapter 名称不驱动发现。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "deployment",
      "performance",
      "server-side-rendering"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "哪个 adapter 输出是独立的 Node 服务器？",
    "options": [
      "adapter-static",
      "adapter-node",
      "未知环境上的 adapter-auto",
      "无 adapter，仅 Vite 插件"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node 构建可监听端口并处理请求的 Node 服务器入口。adapter-static 输出文件，仅 Vite 插件不产生部署服务器。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit",
      "vite-plugin"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "单页应用配置中 adapter-static fallback 做什么？",
    "options": [
      "禁用所有路由",
      "指定未匹配路由时服务的回退页面，而非预渲染每条路由",
      "把应用变成 Node 服务器",
      "生成 favicon"
    ],
    "correctIndex": 1,
    "explanation": "如 200.html 的 fallback 让静态托管为客户端路由服务该外壳。此模式不预渲染所有单独路由。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "routing",
      "server-side-rendering"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "sveltekit() Vite 插件本身起什么作用？",
    "options": [
      "替代 adapter",
      "把 SvelteKit 路由、load 与 SSR 处理整合进 Vite 开发与构建流水线",
      "仅压缩 CSS",
      "保存表单数据"
    ],
    "correctIndex": 1,
    "explanation": "该插件为开发与构建把 SvelteKit 接入 Vite。部署 adapters 仍是 svelte.config.js 中的单独配置。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit",
      "compiler"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "SvelteKit 中哪种环境访问仅限服务器代码？",
    "options": [
      "$env/static/public 变量",
      "$env/dynamic/private 访问",
      "任何地方的 public 与 private 模块",
      "浏览器中的 import.meta.env.DEV"
    ],
    "correctIndex": 1,
    "explanation": "私有环境模块仅在服务器可用，防止 secrets 进入客户端 bundle。公共变量才是设计为暴露给浏览器代码的。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "deployment",
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "$env/static/public 中哪些变量打算给浏览器代码用？",
    "options": [
      "以 PUBLIC_ 为前缀的变量",
      "名为 SECRET_ 的变量",
      "所有环境变量",
      "没有，环境变量仅服务器"
    ],
    "correctIndex": 0,
    "explanation": "静态公共变量必须使用为应用配置的 PUBLIC_ 前缀。这项显式选择让其他环境值保持私有。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "deployment",
      "sveltekit",
      "performance"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "SvelteKit handle hook 对每个请求能做什么？",
    "options": [
      "在响应上设置头部或 cookies，并用 resolve 传递控制",
      "编译组件",
      "运行时替换 adapter",
      "创建路由"
    ],
    "correctIndex": 0,
    "explanation": "handle hook 包裹请求处理，所以可在调用 resolve(event) 前加头部、设 cookies 或认证。编译与路由通过其他机制进行。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "sveltekit",
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "$app/navigation 中的 goto() 做什么？",
    "options": [
      "重新加载当前 CSS",
      "执行到 URL 的客户端导航，按需使数据失效",
      "编译目标路由",
      "打开新的 Vite 服务器"
    ],
    "correctIndex": 1,
    "explanation": "goto 用 SvelteKit 路由在 SPA 内导航并运行目标 load 函数。它不重建应用，也不启动服务器。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "用户有未保存更改时，如何取消导航？",
    "options": [
      "用 beforeNavigate 返回或调用该导航的 cancel",
      "设置 csr = false",
      "添加带 key 的 each 代码块",
      "调用 untrack"
    ],
    "correctIndex": 0,
    "explanation": "beforeNavigate 可让代码否决待处理的导航，例如有未保存编辑的脏表单会丢失编辑时。页面选项与响应式辅助函数不阻止路由。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit",
      "forms"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "data-sveltekit-preload-code=\"hover\" 控制什么？",
    "options": [
      "链接是否作为表单提交",
      "悬停时预加载被链接路由的 JavaScript",
      "服务器 cookies",
      "预渲染入口"
    ],
    "correctIndex": 1,
    "explanation": "预加载代码提前获取路由 JavaScript chunk，未必运行其 load 数据。POST 表单、cookies 与预渲染是各自独立的问题。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing",
      "vite-plugin"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "SvelteKit load 函数中的请求瀑布是什么？",
    "options": [
      "每次 fetch 等待前一次的链，拉长总时间",
      "嵌套组件的 CSS 级联",
      "预渲染爬取",
      "form actions 序列"
    ],
    "correctIndex": 0,
    "explanation": "一个接一个等待 fetch 会在相互独立时串行化其网络时间。并行启动或流式 promises 可避免这可避免的延迟。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "SvelteKit 如何处理一次 load 内重复的相同 GET fetch？",
    "options": [
      "每次调用总发出单独的浏览器请求",
      "同一次 load 内相同的 GET 请求被去重",
      "load 中禁用 fetch",
      "仅 POST 请求被去重"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit 在一次 load 期间记忆相同的 GET fetch，使共享辅助函数不重复网络工作。不相关 URL 仍单独加载。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "performance"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "开发期间哪种 DevTools 方法在特定 $state 值变化时暂停代码？",
    "options": [
      "在模板中添加 {@debug value}",
      "设置 prerender = true",
      "使用 adapter-node",
      "添加带 key 的 each 代码块"
    ],
    "correctIndex": 0,
    "explanation": "{@debug} 在开发中记录变化的值，可按设置中断到调试器。预渲染、adapters 与 each key 不暂停执行。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "state-runes"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "按可访问名称找按钮，哪个测试查询更受推荐？",
    "options": [
      "getByRole(\"button\", { name: ... })",
      "仅按内部 class 的 querySelector",
      "对隐藏标签用 getByText",
      "直接读取组件 props"
    ],
    "correctIndex": 0,
    "explanation": "role 查询与辅助技术看到元素的方式一致，包括其可访问名称。class 选择器脆弱，props 是实现细节。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility",
      "events"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "页面标记中哪种标题结构最可访问？",
    "options": [
      "仅按字体大小选标题、跳级",
      "用标题元素表达文档结构、顺序逻辑",
      "用粗体 div 代替标题",
      "每段一个多个 h1"
    ],
    "correctIndex": 1,
    "explanation": "屏幕阅读器用户按标题大纲导航，所以逻辑顺序的语义标题元素有帮助。视觉大小可用 CSS 独立设置。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "SvelteKit 页面中，组件顶层一般应避免做哪种异步工作？",
    "options": [
      "读取 load 传入的 data prop",
      "获取会阻塞渲染、且属于 load 函数的数据",
      "注册 onMount",
      "声明 $state"
    ],
    "correctIndex": 1,
    "explanation": "页面数据获取属于 load 函数，SvelteKit 才能正确运行、流式、缓存与预加载它。组件顶层获取会使 SSR 与 hydration 复杂化。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "performance",
      "server-side-rendering"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "svelte:head 标题对客户端导航可访问性有什么贡献？",
    "options": [
      "完全没有",
      "SvelteKit 导航后在 live region 播报中使用新标题",
      "它成为路由参数",
      "它在 DOM 中替代 h1"
    ],
    "correctIndex": 1,
    "explanation": "导航后 SvelteKit 在礼貌 live region 中用其标题播报新页面。title 元素留在文档 head 中，不替代标题。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "该组件挂载后被销毁时记录什么？\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => {\n    console.log(\"up\");\n    return () => console.log(\"down\");\n  });\n</script>\n<p>Panel</p>\n```",
    "options": [
      "挂载时 up，然后销毁时 down",
      "挂载时 down，然后销毁时 up",
      "仅 up，清理从不运行",
      "客户端什么都不记录"
    ],
    "correctIndex": 0,
    "explanation": "onMount 在组件于浏览器挂载后记录 up。其返回的清理是拆除，所以组件销毁时记录 down。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "```\nawait tick() 后处理程序记录什么？\n<script>\n  import { tick } from \"svelte\";\n  let label = $state(\"old\");\n  async function change() {\n    label = \"new\";\n    await tick();\n    console.log(document.querySelector(\"p\").textContent);\n  }\n</script>\n<button onclick={change}>Change</button>\n<p>{label}</p>\n```",
    "options": [
      "old",
      "new",
      "undefined",
      "label"
    ],
    "correctIndex": 1,
    "explanation": "赋值 label 调度 DOM 更新，等待 tick 等待该刷新。所以之后的 DOM 读取看到 new。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes",
      "state-runes"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "action 最初与参数变化后分别记录什么值？\n\n```\n<script>\n  function paint(node, colour) {\n    console.log(\"set \" + colour);\n    return { update(next) { console.log(\"set \" + next); } };\n  }\n  let colour = $state(\"red\");\n</script>\n<div use:paint={colour}></div>\n<button onclick={() => colour = \"blue\"}>Paint blue</button>\n```",
    "options": [
      "setup 时 set red，然后点击后 update 带来 set blue",
      "setup 时仅 set blue",
      "set red 两次，没有 update",
      "什么都不记录，actions 不接收更新"
    ],
    "correctIndex": 0,
    "explanation": "setup 接收初始的 red 参数。colour 变为 blue 时，Svelte 用新参数调用返回的 update 方法。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "state-runes"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "这个自定义 transition 通过 css 为每一动画帧返回什么？\n\n```\n<script>\n  function widen(node, { duration = 200 }) {\n    return { duration, css: (t) => `opacity: ${t}` };\n  }\n  let show = $state(false);\n</script>\n<button onclick={() => show = !show}>Toggle</button>\n{#if show}<p transition:widen>Card</p>{/if}\n```",
    "options": [
      "从 0 到节点宽度的宽度",
      "随过渡推进从 0 到 1 插值的透明度",
      "从红色到蓝色的颜色",
      "没有视觉变化"
    ],
    "correctIndex": 1,
    "explanation": "css 回调以 duration 内的进度 t 调用。返回 opacity: t 在进入时淡入、退出时反转，形成双向过渡。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "面板显示时从哪个方向进入？\n\n```\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly={{ x: 120, duration: 400 }}>Panel</p>{/if}\n```",
    "options": [
      "从右侧飞入 120px",
      "从上方飞入",
      "仅缩小",
      "不移动"
    ],
    "correctIndex": 0,
    "explanation": "带正 x 偏移的 fly 让元素从右移位置开始并动画到自然位置。in: 指令把该运动限制在进入时。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "这段标记中仅在离开时发生什么？\n\n```\n<script>\n  import { scale } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<div out:scale>Dialog</div>{/if}\n```",
    "options": [
      "div 创建时缩放进入",
      "div 立即出现，移除时缩放离开",
      "div 可见时滑动",
      "什么都不动画"
    ],
    "correctIndex": 1,
    "explanation": "out:scale 只选退出动画。进入没有过渡指令，所以元素立即出现，在销毁时动画。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "kind 为 \"header\" 时这段代码渲染什么？\n\n```\n<script>\n  let kind = $state(\"header\");\n</script>\n<svelte:element this={kind} class=\"title\">Report</svelte:element>\n```",
    "options": [
      "字面 <svelte:element> 标签",
      "h1 元素",
      "包含 Report 的 header 元素",
      "名为 Report 的组件"
    ],
    "correctIndex": 2,
    "explanation": "svelte:element 创建 this 变量命名的 DOM 标签。kind 为 header 时，渲染的是包含文本的 header 元素。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "点击 toggle 时渲染什么？\n\n```\n<script>\n  import Editor from \"./Editor.svelte\";\n  import Viewer from \"./Viewer.svelte\";\n  let editing = $state(false);\n  const Current = $derived(editing ? Editor : Viewer);\n</script>\n<button onclick={() => editing = true}>Edit</button>\n<Current text=\"Draft\" />\n```",
    "options": [
      "Viewer 通过在同一位置重新创建组件而变为 Editor",
      "两个组件一起渲染",
      "编译错误，因为组件不能是变量",
      "仅按钮文本改变"
    ],
    "correctIndex": 0,
    "explanation": "在 runes 模式中组件是值，这里由 derived 变量选出。改变 editing 交换组件值，Svelte 渲染 Editor 而非 Viewer。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "derived-runes"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "对 <List title=\"Games\" />，这个旧版组件向后传递哪些节点值？\n<!-- List.svelte -->\n\n```\n<script>\n  export let title;\n</script>\n<Panel {...$$props} />\n<!-- Panel renders title in an h2 -->\n```",
    "options": [
      "仅 title，因为 $$props 包含已声明 props",
      "没有 props，$$props 在子组件中为空",
      "包含 title 的 store",
      "仅 children 标记"
    ],
    "correctIndex": 0,
    "explanation": "$$props 包含传给旧版组件的所有 props，包括这里已声明的 title prop。因此展开它会把 title 转发给 Panel。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "props",
      "reactive-statements",
      "component-composition"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "父组件省略必填的泛型 prop 时 svelte-check 报告什么？\n<!-- Picker.svelte -->\n\n```\n<script lang=\"ts\" generics=\"T\">\n  type Props = { value: T };\n  let { value }: Props = $props();\n</script>\n<p>{value}</p>\n<!-- Parent.svelte -->\n<Picker />\n```",
    "options": [
      "无诊断，generics 让 props 可选",
      "类型错误，因为 Props 要求 value",
      "仅 CSS 警告",
      "父组件被编译为不带 value 使用 Picker"
    ],
    "correctIndex": 1,
    "explanation": "泛型组件仍要求其 Props 类型中声明的 value prop。父组件省略它是 svelte-check 报告的类型错误。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "编译这个组件后 output.css.code 包含什么？\n\n```\nimport { compile } from \"svelte/compiler\";\nconst output = compile(\"<p class=note>Hi</p><style>.note { color: red; }</style>\");\n```",
    "options": [
      "空 CSS，因为 Svelte 丢弃样式",
      "note 规则的 scoped CSS",
      "外部样式表文件的链接",
      "仅 HTML 标题"
    ],
    "correctIndex": 1,
    "explanation": "编译结果暴露生成的 JavaScript 与 CSS。组件样式在 css 输出中以 scoped CSS 发出，不被丢弃。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "styling"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "hydration 对这个组件可能报告什么不一致？\n\n```\n<script>\n  let stamp = Date.now();\n</script>\n<p>{stamp}</p>\n```",
    "options": [
      "初始渲染时服务器时间戳与之后的客户端时间戳可能不同",
      "什么都不会，Date.now 在 hydration 期间冻结",
      "段落在服务器被移除",
      "form action 运行"
    ],
    "correctIndex": 0,
    "explanation": "服务器在 SSR 期间求值 Date.now，客户端在 hydration 期间再次求值，可能产生不同文本。初始标记应是确定性的以避免不匹配。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "reactivity"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "这段 window 访问的安全的、仅浏览器的位置在哪里？\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let width = $state(0);\n  onMount(() => { width = window.innerWidth; });\n</script>\n<p>{width}</p>\n```",
    "options": [
      "任何服务器渲染组件的顶层",
      "onMount 内部，它仅在浏览器挂载后运行",
      "CSS 规则内部",
      "SSR 期间的 setContext 内部"
    ],
    "correctIndex": 1,
    "explanation": "onMount 不在服务器渲染期间运行，所以那里存在 window。浏览器填入真实宽度前，初始服务器值保持 0。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "这个端点对 GET 请求产生什么响应？\n\n```\n// src/routes/api/status/+server.js\nexport function GET() {\n  return Response.json({ ok: true }, { status: 201 });\n}\n```",
    "options": [
      "状态 201 的 HTML 页面",
      "JSON 正文 {\"ok\":true} 与 HTTP 状态 201",
      "重定向到 /api/status",
      "form action 结果"
    ],
    "correctIndex": 1,
    "explanation": "GET 处理程序返回正文为 JSON、状态为 201 的 Response。端点直接返回响应，而不是渲染页面。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "两文件都存在时，GET /about 渲染哪个页面？\n\n```\n// src/routes/[slug]/+page.svelte renders \"dynamic {params}\"\n// src/routes/about/+page.svelte renders \"About page\"\n```",
    "options": [
      "动态 [slug] 页面",
      "静态 about 页面",
      "两个页面嵌套在一起",
      "404 错误，因为路由冲突"
    ],
    "correctIndex": 1,
    "explanation": "静态段优先于动态段，所以 /about 匹配 about 路由。动态路由会处理其他单段路径。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "这个树中 admin layout 包装应用于哪里？\n\n```\n// src/routes/(admin)/+layout.svelte renders an admin nav and children\n// src/routes/(admin)/settings/+page.svelte\n// src/routes/reports/+page.svelte\n```",
    "options": [
      "仅 settings，因为 (admin) 从 URL 省略但限定其子树",
      "也应用于 reports，因为 layouts 是全局的",
      "不应用于任何页面，组被忽略",
      "仅 URL 为 /admin/settings 时"
    ],
    "correctIndex": 0,
    "explanation": "组文件夹把 layout 限定在它下面的路由，不贡献 URL 段。settings 在 /settings 使用 admin layout；reports 在组外。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "component-composition"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "子 dashboard 的 load 抛出 error(403, \"Staff only\") 时渲染什么？\n<!-- src/routes/dash/+error.svelte -->\n\n```\n<script>\n  import { page } from \"$app/state\";\n</script>\n<h1>{page.status}: {page.error.message}</h1>\n<!-- src/routes/dash/+page.server.js load throws the 403 error above -->\n```",
    "options": [
      "正常 dashboard 页面，标题为空",
      "dash 错误边界显示 403 与 Staff only",
      "生产环境空白白页",
      "仅根 layout，任何地方无错误 UI"
    ],
    "correctIndex": 1,
    "explanation": "dash 子树最近的 +error 边界捕获抛出的错误。其 page 状态暴露状态 403 与提供的消息。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "/books/dune 处 universal load 提供什么值？\n\n```\n// src/routes/books/[title]/+page.js\nexport const load = async ({ params, fetch }) => {\n  const res = await fetch(\"/api/book/\" + params.title);\n  return { book: await res.json() };\n};\n// Assume the API returns { name: \"Dune\" }\n```",
    "options": [
      "仅 page.params，load 数据丢失",
      "+page.svelte 中 data.book.name 为 Dune",
      "500，因为 fetch 不能在 universal load 运行",
      "原始 Response 对象作为 data.book"
    ],
    "correctIndex": 1,
    "explanation": "universal load 接收 params 与 SvelteKit fetch 辅助函数。它等待 JSON 并返回，所以匹配的页面组件收到 data.book.name。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "form action 调用 invalidate(\"app:cart\") 后什么再次运行？\n\n```\n// +page.js load calls depends(\"app:cart\") and returns the cart count\n// +page.server.js default action mutates the cart and calls invalidate(\"app:cart\")\n```",
    "options": [
      "仅 action 本身",
      "依赖 app:cart 的 page load，刷新计数",
      "Vite 开发服务器重启",
      "所有 CSS 重新编译"
    ],
    "correctIndex": 1,
    "explanation": "depends 把该 load 注册在 app:cart 下，所以 invalidate 针对并重新运行它。开发服务器等无关基础设施不受影响。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "这个流式 load 运行时页面先记录什么？\n\n```\n// +page.server.js\nexport const load = () => {\n  console.log(\"load start\");\n  return { later: Promise.resolve(\"ready\") };\n};\n// +page.svelte uses {#await data.later}Loading{:then value}{value}{/await}\n```",
    "options": [
      "load start 之前记录 ready",
      "load start，然后在 promise 解决前 pending 分支",
      "500，因为 load promises 不能流式",
      "永远 Loading，因为 promises 被丢弃"
    ],
    "correctIndex": 1,
    "explanation": "load 函数同步启动、记录并返回待处理 promise 作数据。SSR 可先流式输出 pending 分支，之后刷新已解决的值。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering",
      "performance"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "父组件未传 children 时 Card 渲染什么？\n<!-- Card.svelte (legacy) -->\n\n```\n<p><slot>Empty tray</slot></p>\n<!-- Parent usage: <Card /> -->\n```",
    "options": [
      "其外层段落被省略",
      "缺少 children 的编译错误",
      "Card 文件名中的文本",
      "回退 slot 内容 \"Empty tray\""
    ],
    "correctIndex": 3,
    "explanation": "旧版组件中，写在 slot 元素内部的内容是回退内容。父组件未为该 slot 提供 children 时渲染它。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "表单提交两次后段落值是什么？\n\n```\n<script>\n  let saves = 0;\n  function save() { saves++; }\n</script>\n<form on:submit|preventDefault|once={save}><button>Save</button></form>\n<p>{saves}</p>\n```",
    "options": [
      "2，因为两次提交都运行处理程序",
      "1，且两次提交都重载页面",
      "2，且两次都阻止重载",
      "1，且在被处理的提交上阻止重载"
    ],
    "correctIndex": 3,
    "explanation": "once 修饰符在第一次调用后移除监听器，所以 saves 仅递增一次。preventDefault 阻止该被处理提交的重载。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "forms"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "唯一订阅者取消订阅后 interval 如何？\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  export const clock = readable(\"start\", (set) => {\n    const id = setInterval(() => set(\"tick\"), 1000);\n    return () => clearInterval(id);\n  });\n  const off = clock.subscribe(() => {});\n  off();\n</script>\n```",
    "options": [
      "它一直滴答，因为返回函数被忽略",
      "set 抛错，因为 readable store 没有内部 setter",
      "返回的 stop 函数清除 interval，所以之后不再发送 tick",
      "自动创建新订阅者"
    ],
    "correctIndex": 2,
    "explanation": "start 回调返回的函数是 stop 函数。最后一个订阅者离开时 Svelte 调用它，这里清除 interval。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "在 @testing-library/svelte 测试中，await 点击后段落显示什么？\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Bump</button>\n<p>{count}</p>\n<!-- test: render(Counter); await userEvent.click(screen.getByRole(\"button\", { name: \"Bump\" })) -->\n```",
    "options": [
      "0，因为点击处理程序在 jsdom 测试中不运行",
      "查询错误，因为按钮不能按 role 点击",
      "2，因为 render 在 setup 中点击一次按钮",
      "1，因为被等待的点击运行处理程序并刷新更新"
    ],
    "correctIndex": 3,
    "explanation": "userEvent 点击派发按钮点击，测试库在控制权返回前等待其 tick。所以 count 状态更新为 1。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "应用在开发模式运行时，这个标签添加什么开发输出？\n\n```\n<script>\n  let count = $state(1);\n</script>\n{@debug count}\n<button onclick={() => count++}>Plus</button>\n```",
    "options": [
      "在页面中把 count 渲染为额外段落",
      "把 count 上传到生产分析端点",
      "让浏览器 devtools 通过控制台与组件工具检查 count 更新",
      "像 debugger 语句一样每次渲染暂停执行"
    ],
    "correctIndex": 2,
    "explanation": "{@debug} 是开发辅助，在列出值变化时把它们报告给浏览器 devtools。它不渲染可见标记，也不暂停执行。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "state-runes"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "这个更新运行后段落显示什么？\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const score = writable(2);\n  score.update((n) => n * 3);\n</script>\n<p>{$score}</p>\n```",
    "options": [
      "2，因为 update 忽略回调结果",
      "undefined，因为 update 不返回要显示的值",
      "3，因为回调直接替换存储值",
      "6，因为 update 把当前 2 传给回调并保存返回的 6"
    ],
    "correctIndex": 3,
    "explanation": "writable.update 用当前值调用回调并保存其返回值。2 乘 3 后 store 中留下 6。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "段落显示什么总量？\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(2);\n  const b = writable(3);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n</script>\n<p>{$total}</p>\n```",
    "options": [
      "字符串 \"23\"，因为数组值被拼接",
      "undefined，因为数组形式需要对象回调",
      "5，因为两个当前 store 值都传给回调",
      "0，因为 derived stores 从空开始"
    ],
    "correctIndex": 2,
    "explanation": "derived 数组形式把源值数组传给回调。当前值 2 与 3 相加得到数字总量 5。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "label 从 \"Open\" 变为 \"Close\" 后 span 文本变成什么？\n\n```\n<script>\n  let label = $state(\"Open\");\n  function tooltip(node, text) {\n    node.textContent = text;\n    return { update(newText) { node.textContent = newText; } };\n  }\n</script>\n<span use:tooltip={label}></span>\n<button onclick={() => label = \"Close\"}>Toggle</button>\n```",
    "options": [
      "\"Open\"，因为 action 参数只读一次",
      "空的，因为 span 没有子元素",
      "仅 span 子标记中的 \"Close\"",
      "\"Close\"，因为 action update 方法收到新参数"
    ],
    "correctIndex": 3,
    "explanation": "参数表达式变化时，Svelte 用新值调用 action 的 update 方法。该方法把 Close 写入节点 textContent。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "state-runes"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "列表重排时 flip 对 Pen 项做什么？\n\n```\n<script>\n  let items = $state([\n    { id: 1, name: \"Pen\", duration: 150 },\n    { id: 2, name: \"Pad\", duration: 80 }\n  ]);\n</script>\n<button onclick={() => items.reverse()}>Reorder</button>\n<ul>{#each items as item (item.id)}<li animate:flip={{ duration: item.duration }}>{item.name}</li>{/each}</ul>\n```",
    "options": [
      "什么都不做，因为 flip 仅在挂载时运行",
      "淡出 Pen 并为其创建新节点",
      "自行重排数组",
      "让 Pen 在 150ms 内动画移动到新位置"
    ],
    "correctIndex": 3,
    "explanation": "animate:flip 在旧位置与新位置之间动画已有的带 key 元素。这里 Pen 的逐项 duration 参数是 150。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "这个普通 Vite 配置中什么转换 .svelte imports？\n\n```\n// vite.config.js\nimport { svelte } from \"@sveltejs/vite-plugin-svelte\";\nexport default { plugins: [svelte()] };\n```",
    "options": [
      "部署时 SvelteKit adapter 编译文件",
      "Vite 核心原生解析 .svelte 文件",
      "@sveltejs/vite-plugin-svelte 的 svelte 插件运行 Svelte 编译器",
      "浏览器在运行时编译组件"
    ],
    "correctIndex": 2,
    "explanation": "普通 Vite 应用中，@sveltejs/vite-plugin-svelte 钩入 Vite 转换并编译 .svelte 文件。SvelteKit 项目改用 sveltekit 插件。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "svelte-check 对这个父组件用法报告什么？\n<!-- Child.svelte -->\n\n```\n<script generics=\"Item extends { value: number }\" lang=\"ts\">\n  type Props = { item: Item };\n  let { item }: Props = $props();\n</script>\n<p>{item.value}</p>\n<!-- Parent.svelte -->\n<Child item={{ value: \"high\" }} />\n```",
    "options": [
      "无诊断，因为字符串在运行时转换为数字",
      "无诊断，因为泛型 prop 可选",
      "仅生产构建中的运行时错误",
      "类型错误，因为 value 是字符串但约束要求数字"
    ],
    "correctIndex": 3,
    "explanation": "泛型约束要求 Item 有数值 value 属性。传入字符串值违反该约束，所以 svelte-check 报告它。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Chip 显示什么？\n\n```\n// theme.js\nexport const themeKey = Symbol(\"theme\");\n<!-- Parent.svelte -->\n<script>\n  import { setContext } from \"svelte\";\n  import { themeKey } from \"./theme.js\";\n  setContext(themeKey, \"dark\");\n</script>\n<Chip />\n<!-- Chip.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  import { themeKey } from \"./theme.js\";\n  const theme = getContext(themeKey);\n</script>\n<p>{theme}</p>\n```",
    "options": [
      "undefined，因为 context 仅保存对象",
      "作为文本渲染的 Symbol 值",
      "\"dark\"，因为同一导出的 Symbol key 找到父 context 值",
      "编译错误，因为 Symbol 不能作 context key"
    ],
    "correctIndex": 2,
    "explanation": "两个组件都从共享模块导入同一 Symbol 实例。用该 key 调 getContext 返回父组件初始化时设置的值。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Layout 对这个页面用法渲染什么？\n<!-- Layout.svelte -->\n\n```\n<script>\n  let { header, children } = $props();\n</script>\n<header>{@render header()}</header>\n<main>{@render children()}</main>\n<!-- Page usage -->\n<Layout>{#snippet header()}<h1>Reports</h1>{/snippet}<p>Body</p></Layout>\n```",
    "options": [
      "仅 Body 段落，因为 header snippet 需要 slot 标签",
      "h1 作 children 且无 Body 文本",
      "隐式传递具名 snippet 的编译错误",
      "header 中是 Reports 标题，main 元素中是 Body"
    ],
    "correctIndex": 3,
    "explanation": "在 children 中声明的 snippet 在名称匹配解构的 prop 名时作为具名 prop 传递。Layout 在各自位置渲染 header 与 children。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "点击 Inner 按钮时段落中记录什么？\n\n```\n<script>\n  let log = $state(\"\");\n</script>\n<div onclick={() => log = \"outer\"}>\n  <button onclick={(event) => { event.stopPropagation(); log = \"inner\"; }}>Inner</button>\n</div>\n<p>{log}</p>\n```",
    "options": [
      "仅 \"outer\"，因为处理程序最外层先运行",
      "\"inner then outer\"，因为两处理程序总运行",
      "空字符串，因为 stopPropagation 取消点击本身",
      "仅 \"inner\"，因为 stopPropagation 阻止冒泡到 div 处理程序"
    ],
    "correctIndex": 3,
    "explanation": "按钮处理程序先运行并调用 stopPropagation。所以事件不冒泡到外层 div 处理程序，log 保持 inner。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "延迟结束前唯一订阅者取消订阅时，什么值持续显示？\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const ready = readable(false, (set) => {\n    const id = setTimeout(() => set(true), 1000);\n    return () => clearTimeout(id);\n  });\n  const off = ready.subscribe(() => {});\n  off();\n</script>\n<p>{$ready}</p>\n```",
    "options": [
      "true，因为 timeout 不管订阅者都会触发",
      "错误，因为 readable timeout 不能清除",
      "false，因为 stop 函数在它能设 true 前清除 timeout",
      "下一订阅者的新默认值"
    ],
    "correctIndex": 2,
    "explanation": "取消最后一个订阅者会运行返回的 stop 函数。clearTimeout 取消待处理的 set(true)，所以 store 值保持 false。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "这段被等待的测试点击后段落显示什么？\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Increase</button>\n<p>{count}</p>\n<!-- test: render(Counter); const button = screen.getByRole(\"button\", { name: \"Increase\" }); await userEvent.click(button); -->\n```",
    "options": [
      "0，因为 getByRole 返回不能点击的副本",
      "超时，因为可访问名称不含按钮文本",
      "10，因为 userEvent 每种渲染元素类型点击一次",
      "1，因为具名按钮处理程序运行且 await 解决前 DOM 刷新"
    ],
    "correctIndex": 3,
    "explanation": "getByRole 按可访问名称 Increase 找到按钮。点击它递增状态，被等待的 userEvent 让 Svelte 刷新新文本。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "dev 选项为这次 mount 启用什么额外开发行为？\n\n```\nimport { mount } from \"svelte\";\nmount(Panel, { target: document.body, props: { count: 1 }, dev: true });\n<!-- Panel.svelte contains {@debug count} -->\n```",
    "options": [
      "所有组件强制在服务器渲染",
      "@debug 作为可见文本出现在文档正文中",
      "为已挂载组件发出仅开发诊断，包括 @debug 报告",
      "每个组件获得生产 debugger 语句"
    ],
    "correctIndex": 2,
    "explanation": "dev mount 选项为该组件树打开开发模式。仅开发的输出如 @debug 日志随后产生，而不是被剥离。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "label 变化后、元素被移除前，dataset.text 是什么？\n\n```\n<script>\n  let label = $state(\"Open\");\n  function badge(node, text) {\n    node.dataset.text = text;\n    return { destroy() { console.log(\"badge gone\"); } };\n  }\n</script>\n<span use:badge={label}></span>\n<button onclick={() => label = \"Close\"}>Toggle</button>\n```",
    "options": [
      "\"Close\"，因为 destroy 接收参数变化",
      "undefined，因为状态变化时 dataset 被清除",
      "\"Close\" 仅由 span 子元素渲染",
      "\"Open\"，因为没有 update 方法时后续参数变化不被 action 应用"
    ],
    "correctIndex": 3,
    "explanation": "action setup 以初始参数运行一次。label 变化时，Svelte 查找 update 方法，这个 action 未定义，所以 dataset.text 保持 Open。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "父组件从这个旧版具名 slot 渲染什么？\n<!-- Card.svelte -->\n\n```\n<slot name=\"body\" user={{ name: \"Ada\" }}>Guest</slot>\n<!-- Parent.svelte -->\n<Card><p slot=\"body\" let:user>Hi {user.name}</p></Card>\n```",
    "options": [
      "\"Guest\"，因为具名 slots 忽略 slot props",
      "空段落，因为父组件中 user 是 undefined",
      "Guest 与 Hi Ada 两者一起显示",
      "\"Hi Ada\"，因为 let:user 接收 slot prop 对象"
    ],
    "correctIndex": 3,
    "explanation": "slot 元素向父内容传递 user 对象。let:user 指令绑定该 prop，所以段落渲染提供的名称。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "点击 Inner 按钮时记录什么？\n\n```\n<script>\n  let log = \"\";\n  function inner() { log = \"inner\"; }\n  function outer() { log = \"outer\"; }\n</script>\n<div on:click={outer}>\n  <button on:click|stopPropagation={inner}>Inner</button>\n</div>\n<p>{log}</p>\n```",
    "options": [
      "仅 \"outer\"，因为 div 处理程序先运行",
      "\"inner then outer\"，同一字符串被设两次",
      "仅 \"inner\"，因为 stopPropagation 阻止点击到达 div 处理程序",
      "什么都不记录，因为 stopPropagation 也取消按钮处理程序"
    ],
    "correctIndex": 2,
    "explanation": "旧版 stopPropagation 修饰符在按钮处理程序运行后阻止事件冒泡。所以仅内部赋值决定段落。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "count 设为 4 后段落显示什么？\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(2);\n  const squared = derived(count, ($count) => $count * $count);\n  count.set(4);\n</script>\n<p>{$squared}</p>\n```",
    "options": [
      "2，因为 derived stores 仅捕获初始值",
      "4，因为源值不改地转发",
      "8，因为 set 使 derived 值翻倍",
      "16，因为 derived 回调重算 4 乘 4"
    ],
    "correctIndex": 3,
    "explanation": "设置 count 通知 derived store，它以 4 重新运行回调。所以存储与显示的平方值是 16。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "为什么这个 Vitest 配置适合组件渲染测试？\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nexport default { plugins: [sveltekit()], test: { environment: \"jsdom\" } };\n```",
    "options": [
      "jsdom 把 .svelte 文件编译为测试断言",
      "Vitest 无 DOM 实现即可渲染组件",
      "jsdom 环境提供渲染与查询需要的 document 与 window 全局",
      "sveltekit 插件把断言替换为 DOM 查询"
    ],
    "correctIndex": 2,
    "explanation": "组件渲染与 Testing Library 查询操作 DOM。jsdom 测试环境提供 document 与 window，使这些 API 在测试期间存在。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "svelte-check 对这个父组件报告什么，点击按钮会发生什么？\n<!-- Child.svelte -->\n\n```\n<script lang=\"ts\">\n  type Props = { label: string; onSave?: (id: number) => void };\n  let { label, onSave }: Props = $props();\n</script>\n<button onclick={() => onSave?.(1)}>{label}</button>\n<!-- Parent.svelte -->\n<Child label=\"Save\" />\n```",
    "options": [
      "类型错误，因为 Props 要求 onSave",
      "类型错误，因为 label 是字符串 prop",
      "运行时错误，因为调用了 undefined 回调",
      "无诊断，点击什么都不做，因为可选回调是 undefined"
    ],
    "correctIndex": 3,
    "explanation": "问号让 onSave 可选，所以省略合法。可选链让没有传入回调时点击处理程序成为无害的空操作。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "编译器对这个无 key 列表报告什么？\n\n```\n<script>\n  let items = $state([\"pen\", \"pad\"]);\n</script>\n<ul>{#each items as item}<li animate:flip>{item}</li>{/each}</ul>\n```",
    "options": [
      "什么都不报告，因为 flip 按文本内容测量无 key 项",
      "它静默移除 animate:flip 并正常编译列表",
      "它排序这些项使 flip 能追踪位置",
      "错误提示 animate:flip 必须在带 key each 代码块直接子元素上"
    ],
    "correctIndex": 3,
    "explanation": "flip 需要渲染间稳定的元素身份来测量移动。所以 Svelte 要求 animate:flip 位于带 key 的 each 代码块内。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Leaf 在这棵树中显示什么？\n<!-- Root.svelte -->\n\n```\n<script>\n  import { setContext } from \"svelte\";\n  setContext(\"panel\", \"settings\");\n</script>\n<Middle />\n<!-- Middle.svelte renders its children without reading context -->\n<!-- Leaf.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  const panel = getContext(\"panel\");\n</script>\n<p>{panel}</p>\n```",
    "options": [
      "undefined，因为 Middle 必须手动转发 context",
      "编译错误，因为字符串 key 不能跨组件",
      "\"settings\"，因为后代从祖先继承 context",
      "Middle 组件名"
    ],
    "correctIndex": 2,
    "explanation": "context 沿组件树向下继承，不只直接子元素。所以即使 Middle 从不提及，Leaf 仍读取 Root 设置的 panel 值。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "这个 snippet 调用渲染什么列表项？\n\n```\n{#snippet row(item)}<li>{item}</li>{/snippet}\n<ul>{@render row(\"pen\")}</ul>\n```",
    "options": [
      "空列表，因为 snippets 不接收参数",
      "ul 内字面文本 row(\"pen\")",
      "两项，定义一项、调用一项",
      "包含 pen 的单个 li 元素"
    ],
    "correctIndex": 3,
    "explanation": "用参数调用 snippet 把该值绑定到 item 参数。渲染 snippet 插入文本为 pen 的一个 li。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "段落显示什么？\n\n```\n<script>\n  import { writable, get } from \"svelte/store\";\n  const level = writable(3);\n  level.set(7);\n  const current = get(level);\n</script>\n<p>{current}</p>\n```",
    "options": [
      "3，因为 get 返回 store 初始值",
      "undefined，因为 get 需要组件订阅",
      "7，因为 get 在 set 后读取当前值",
      "错误，因为 get 仅能配合 $ 前缀"
    ],
    "correctIndex": 2,
    "explanation": "get 订阅、捕获当前值并立即取消订阅。level.set(7) 后，该当前值是 7。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "nonpassive 修饰符允许这个处理程序做什么？\n\n```\n<script>\n  function preventScroll(event) { event.preventDefault(); }\n</script>\n<div on:touchmove|nonpassive={preventScroll}>Scrollable region</div>\n```",
    "options": [
      "第一次触摸后移除触摸监听器",
      "阻止事件冒泡到父级",
      "把 touchmove 转换为 click 事件",
      "退出被动监听器默认，使 preventDefault 能阻止滚动"
    ],
    "correctIndex": 3,
    "explanation": "触摸监听器默认被动以优化滚动性能，被动监听器不能调用 preventDefault。nonpassive 让该监听器退出默认，使处理程序能阻止滚动。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "测试中为这个组件等待 screen.findByText(\"Loaded\") 会发生什么？\n<!-- Status.svelte -->\n\n```\n<script>\n  let message = $state(\"Loading\");\n  setTimeout(() => { message = \"Loaded\"; }, 50);\n</script>\n<p>{message}</p>\n<!-- test awaits findByText(\"Loaded\") and then asserts it is present -->\n```",
    "options": [
      "立即失败，因为 findByText 仅检查一次",
      "返回 Loading 段落，假装匹配",
      "点击段落强制 timeout 运行",
      "持续查询直到 Loaded 出现，然后解决使断言通过"
    ],
    "correctIndex": 3,
    "explanation": "findBy 查询会重试直到文本出现或超时。50ms 状态变化先发生，所以被等待的查询以 Loaded 元素解决。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "为什么这个 TypeScript 组件在 Vite + Svelte 环境中编译？\n\n```\n// svelte.config.js\nimport { vitePreprocess } from \"@sveltejs/vite-plugin-svelte\";\nexport default { preprocess: vitePreprocess() };\n<!-- Panel.svelte -->\n<script lang=\"ts\">\n  let { title }: { title: string } = $props();\n</script>\n<h2>{title}</h2>\n```",
    "options": [
      "浏览器在运行时剥离 TypeScript 注解",
      "svelte-check 在构建时替代编译器",
      "vitePreprocess 在 Svelte 编译前转换 lang=\"ts\" 脚本",
      "SvelteKit adapter 仅在生产中擦除类型"
    ],
    "correctIndex": 2,
    "explanation": "预处理器在 Svelte 编译器之前运行。vitePreprocess 处理 lang=\"ts\" 脚本中的 TypeScript 语法，所以编译器收到可处理的普通 JavaScript。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "`.svelte.js` 模块与 `.svelte` 组件文件有何不同？",
    "options": [
      "它承载共享的响应式逻辑，但不渲染任何标记",
      "它必须包含一个 `<style>` 块",
      "它只会被编译成 CSS",
      "它只能导出一个常量"
    ],
    "correctIndex": 0,
    "explanation": "`.svelte.js` 文件在普通模块中使用符文实现共享状态/逻辑，但没有模板；而 `.svelte` 文件定义组件的标记、脚本和样式。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "什么内容会按组件实例各运行一次，而不是整个模块只运行一次？",
    "options": [
      "`<script module>` 块中的顶层代码",
      "实例 `<script>` 块中的顶层代码",
      "`<svelte:options>` 内的代码",
      "`<style>` 块的内容"
    ],
    "correctIndex": 1,
    "explanation": "实例脚本会为每个组件实例执行，而模块脚本的顶层代码只求值一次，并由所有实例共享。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "runes"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Svelte 编译器对在标记中使用的组件期望哪种命名约定？",
    "options": [
      "全小写并用连字符",
      "全大写下划线命名",
      "首字母大写的大驼峰命名",
      "以数字开头的名称"
    ],
    "correctIndex": 2,
    "explanation": "首字母大写的标签会被当作组件，小写标签则被当作 HTML 元素，编译器正是这样区分 `<Widget/>` 和 `<widget>` 的。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "template-syntax"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "`<svelte:options customElement=\"my-card\"/>` 会改变组件的什么？",
    "options": [
      "它强制只进行服务端渲染",
      "它去掉了对脚本块的需要",
      "它使 props 变为只读",
      "它把组件变成一个基于标准的自定义元素"
    ],
    "correctIndex": 3,
    "explanation": "该选项会以给定的标签名把组件注册为浏览器自定义元素，并将 props 和属性桥接到自定义元素的生命周期。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "一个 `.svelte` 文件可以同时包含 `<script module>` 和 `<script>` 块吗？",
    "options": [
      "可以，但模块块必须放在前面",
      "不可以，编译器会拒绝两个脚本块",
      "可以，顺序任意",
      "仅当组件有 props 时"
    ],
    "correctIndex": 0,
    "explanation": "一个文件可以有一个模块脚本和一个实例脚本；按惯例模块脚本出现在前面，用于存放共享的、只求值一次的代码。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "每个 `.svelte` 文件只保留一个组件有什么实际好处？",
    "options": [
      "编译器禁止每个文件有多个组件",
      "导入、工具和代码导航都能无歧义地把文件名映射到组件",
      "样式会在文件之间自动共享",
      "它能让 `$state` 正常工作"
    ],
    "correctIndex": 1,
    "explanation": "每个文件一个组件是整个生态默认的约定：导入以文件命名，编辑器可以跳转到它，默认导出就是该组件。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "`.svelte` 文件中顶层块（脚本、标记、样式）的顺序对编译器有影响吗？",
    "options": [
      "样式必须始终放在最前",
      "脚本必须始终放在最后",
      "各块可以按任意顺序出现",
      "标记必须位于脚本之前"
    ],
    "correctIndex": 2,
    "explanation": "编译器会解析识别出的顶层区域，与它们的顺序无关；脚本、标记、样式的顺序只是一种可读性约定。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "同一个组件被挂载两次时，实例脚本的顶层代码会发生什么？",
    "options": [
      "它只运行一次，两个实例共享其变量",
      "它在浏览器中从不运行",
      "它只为第一个实例运行",
      "它每个实例运行一次，因此每个实例都拥有自己的一份局部变量"
    ],
    "correctIndex": 3,
    "explanation": "每个实例都会独立执行实例脚本，这就是为什么同一个组件两次挂载之间的局部 `$state` 和变量不会共享。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "哪种文件形式不运行标记，却能存放跨组件共享的 `$state`？",
    "options": [
      "`.svelte.ts` 响应式模块",
      "带 `@state` 的 `.css` 文件",
      "普通的 `.json` 文件",
      "标记为空的 `.svelte` 文件"
    ],
    "correctIndex": 0,
    "explanation": "`.svelte.ts`（或 `.svelte.js`）模块可以声明供组件使用的 `$state`，因为编译器/插件会在识别到该文件扩展名时启用符文。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "为什么一个组件不能直接读取另一个组件的内部局部变量？",
    "options": [
      "编译器会剥离所有变量名",
      "局部变量对实例是私有的；只有 props、绑定和上下文能暴露数据",
      "只有 `$state` 变量可以在外部读取",
      "跨组件读取需要 store"
    ],
    "correctIndex": 1,
    "explanation": "封装限制了对组件通过 `$props`、可绑定 props、getter 和上下文所暴露内容的访问；其他局部变量保持实例私有。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "`{@html raw}` 在 Svelte 标记中做什么？",
    "options": [
      "将其值转义为纯文本",
      "从值中剥离所有标签",
      "将值作为未转义的 HTML 插入",
      "只在服务器上渲染该值"
    ],
    "correctIndex": 2,
    "explanation": "`{@html}` 会把标记注入 DOM 而不进行转义，因此它只能接收可信或经过净化的 HTML，因为被注入的脚本或事件处理器会被执行。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "`{@const x = ...}` 允许出现在哪些位置内部？",
    "options": [
      "仅能出现在顶层 `<script>` 内部",
      "直接位于组件根元素下",
      "位于属性值内部",
      "位于 `{#if}`、`{#each}`、`{#snippet}` 及类似块内部"
    ],
    "correctIndex": 3,
    "explanation": "`{@const}` 声明一个块级作用域的常量，只允许出现在引入作用域的块内部，例如 if/each 分支和代码片段。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "在 Svelte 标记中如何书写 HTML 注释才不会让解析器混淆？",
    "options": [
      "使用普通的 `<!-- ... -->`，编译器默认会丢弃它",
      "在文本中使用 `{/* ... */}`",
      "仅在 `<script>` 内部",
      "使用 `{#comment}` 块"
    ],
    "correctIndex": 0,
    "explanation": "标准 HTML 注释会被解析器识别，除非被保留，否则会从输出中移除，因此它们在允许标记的任何地方都是安全的。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "当 `expr` 为 `null` 或 `undefined` 时，`{expr}` 表达式标签会做什么？",
    "options": [
      "抛出编译错误",
      "该节点不渲染任何内容",
      "渲染字面文本 'null'",
      "渲染 'undefined'"
    ],
    "correctIndex": 1,
    "explanation": "空值表达式会生成一个空文本节点，因此可选值可以直接插值，而不必为每处出现都加保护。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "为什么文本中的字面量 `{` 在 Svelte 标记中必须以不同方式书写？",
    "options": [
      "花括号只在 `<style>` 中有效",
      "解析器把 `{` 当作注释开头",
      "`{` 会开始一个表达式标签，因此必须转义为 `{'{'}`",
      "字面花括号需要 `{@html}`"
    ],
    "correctIndex": 2,
    "explanation": "左花括号会开始一个表达式，因此字面花括号要写成表达式，例如 `{'{'}`（或通过 HTML 实体）。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "哪个特殊标签能从组件向文档 `<head>` 插入内容？",
    "options": [
      "组件根部的 `<meta>`",
      "`{@head}`",
      "`<head>`",
      "`<svelte:head>`"
    ],
    "correctIndex": 3,
    "explanation": "`<svelte:head>` 会被编译器提升到文档头部，使组件无论在何处挂载都能贡献标题和 meta 标签。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "`{@debug a, b}` 在运行时会做什么？",
    "options": [
      "每当组件更新时记录这些值",
      "删除列出的变量",
      "只在编译期间打印它们",
      "如果任一值为 undefined 就抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "`{@debug}` 是一种开发辅助手段，会在更新时把指定的值记录到控制台；在生产构建中它会被移除。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "devtools"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "哪种属性形式会把所有剩余的 props 展开到元素或组件上？",
    "options": [
      "`{@rest}`",
      "`{...rest}`",
      "不带花括号的 `...attrs`",
      "`bind:rest`"
    ],
    "correctIndex": 1,
    "explanation": "展开语法 `{...obj}` 会把对象的每个可枚举属性作为属性或 prop 应用，属性透传就是这样完成的。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "props"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Svelte 如何区别对待 `class:active={isOn}` 和普通的 `class` 属性？",
    "options": [
      "它只在 `<button>` 元素上有效",
      "它在首次渲染后永久添加 `active`",
      "它根据布尔值切换 `active` 类",
      "它设置 `className` 而不是 `class`"
    ],
    "correctIndex": 2,
    "explanation": "`class:` 指令会有条件地应用该类名，并与同一元素上的任何静态 `class` 属性合并。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "styling"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "`<svelte:element this={tag}>` 的用途是什么？",
    "options": [
      "它声明一个网页组件",
      "它隐藏条件标记",
      "它向浏览器注册自定义元素",
      "它渲染一个标签名在运行时决定的动态元素"
    ],
    "correctIndex": 3,
    "explanation": "`<svelte:element>` 会创建 `this` 解析出的任意标签，从而支持编译器无法静态得知的数据驱动元素类型。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "在 Svelte 5 中，哪种机制能让普通的 `let` 在没有符文的情况下具备响应式？",
    "options": [
      "没有——顶层的普通 `let` 不是响应式的；请使用 `$state`",
      "`let` 在标记内部会自动响应式",
      "在变量前加 `$`",
      "将它包裹在 `$derived` 中"
    ],
    "correctIndex": 0,
    "explanation": "符文模式下的响应式来自 `$state`/`$props`/`$derived`；普通的 `let` 只是一个普通变量，编译器不会对它进行插桩。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "runes"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "什么是 Svelte 5 中的细粒度响应式？",
    "options": [
      "任何变化都重新渲染整个组件",
      "只更新读取了变化值的 DOM 副作用",
      "每次变化都重新运行实例脚本",
      "每秒批量处理所有变化"
    ],
    "correctIndex": 1,
    "explanation": "副作用会精确追踪它们读取了哪些信号，因此改变一个值只会重新运行依赖于它的副作用（以及 DOM 更新）——不会对整个树做虚拟 DOM 差异比较。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "依赖发生变化后，`$derived` 值何时会重新计算？",
    "options": [
      "在赋值时立即",
      "仅在下一次用户交互时",
      "惰性地，在有东西读取它（或依赖它的副作用运行）时",
      "仅在组件重新挂载时"
    ],
    "correctIndex": 2,
    "explanation": "`$derived` 值是惰性的、基于拉取的：依赖变化时它们被标记为脏，读取时才重新计算，从而避免为未被读取的值做无用功。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "`untrack()` 在副作用内部做什么？",
    "options": [
      "阻止该副作用再次运行",
      "取消订阅所有其他副作用",
      "删除被追踪的信号",
      "读取状态但不为该读取创建依赖"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` 在暂停依赖追踪的情况下运行其回调，因此内部读取的值可见，但它们变化时不会触发重新运行。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "哪句话最能描述基于信号的响应式？",
    "options": [
      "读取会注册依赖，写入会通知依赖者，形成一个图",
      "状态存放在中央 store 中，组件手动订阅",
      "每次变化都将 DOM 与虚拟树进行差异比较",
      "只有副作用可以读取状态"
    ],
    "correctIndex": 0,
    "explanation": "信号是一种原语：在副作用或派生值执行期间的读取会被追踪，写入会把依赖者标记为脏，从而无需手动订阅即可获得精确更新。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "runes"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "为什么 `$state` 对象可以被深度修改却仍然更新 UI？",
    "options": [
      "编译器把每次属性访问重写成 setter",
      "`$state` 把对象包裹在追踪读写的响应式代理中",
      "标记会在每次按键时全局重新读取该对象",
      "修改会触发整页重新加载"
    ],
    "correctIndex": 1,
    "explanation": "`$state` 会代理对象和数组，因此属性的读取会被追踪，写入会通知依赖者，从而实现细粒度的嵌套更新。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "如果一个副作用在任何追踪上下文之外读取信号，会发生什么？",
    "options": [
      "它会创建一个隐式订阅",
      "它会抛出错误",
      "不会追踪任何东西——在副作用或派生值之外的读取不会订阅",
      "它会订阅最近的祖先组件"
    ],
    "correctIndex": 2,
    "explanation": "依赖追踪只在副作用或派生值执行时发生；事件处理器或顶层代码中的普通读取只会观察当前值，不会订阅。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "在 Svelte 5 中，哪种旧机制与符文共存以支持较旧的组件？",
    "options": [
      "仅 `use:` 动作",
      "编译期宏",
      "`each` 块",
      "`$:` 响应式标签和 store"
    ],
    "correctIndex": 3,
    "explanation": "Svelte 5 仍在不使用符文的组件中支持旧式响应式（`$:` 语句和 store），从而缓解逐步迁移。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "来自 `svelte` 的 `flushSync()` 会改变更新的什么行为？",
    "options": [
      "它强制待处理的副作用和 DOM 更新在返回前同步运行",
      "它永久禁用响应式",
      "它刷新文件系统",
      "它对待处理的状态变化排序"
    ],
    "correctIndex": 0,
    "explanation": "`flushSync` 会立即运行已调度的副作用，当代码必须在状态改变后立刻读取更新后的 DOM 时会很有用。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "为什么在同一个副作用中两次读取同一个 `$derived` 可能开销很低？",
    "options": [
      "副作用会自动记忆所有读取",
      "派生值会被缓存，直到依赖发生变化",
      "JavaScript 默认缓存函数结果",
      "浏览器缓存 DOM 文本"
    ],
    "correctIndex": 1,
    "explanation": "派生值在每个脏周期只计算一次并缓存结果，因此同一次更新内的重复读取会返回已记忆的值。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "在旧版 Svelte 中，`$:` 标签对一条语句保证什么？",
    "options": [
      "它在挂载时只运行一次",
      "它只在 SSR 期间运行",
      "每当它引用的响应式值发生变化时，它会在更新之前重新运行",
      "它在生产构建中会被移除"
    ],
    "correctIndex": 2,
    "explanation": "旧版响应式语句在其依赖变化时、于更新之前执行（初次也会执行一次），无需 runes 即可实现派生值和副作用行为。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "旧版响应式需要哪种赋值形式才能察觉到变量变化？",
    "options": [
      "`obj.prop = x` 总是足够",
      "手动调用 `invalidate(obj)`",
      "旧版模式通过代理追踪变更",
      "在旧版模式下重新赋值变量本身（`obj = {...obj}`）"
    ],
    "correctIndex": 3,
    "explanation": "旧版响应式基于赋值：不改顶层变量、只修改属性不会触发更新，这一点与 `$state` 代理不同。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "state-runes"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Svelte 5 用什么替代旧版 `$:` 派生赋值？",
    "options": [
      "`$derived`",
      "`$effect`",
      "`onMount`",
      "一个 store"
    ],
    "correctIndex": 0,
    "explanation": "纯计算迁移到 `$derived`，`$effect` 则保留给副作用，这样依赖关系变得显式并延迟求值。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "derived-runes"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "旧版响应式语句相对于 DOM 更新在什么时候运行？",
    "options": [
      "在 DOM 更新之后",
      "在组件更新之前，使用最新的值",
      "只在初次挂载时",
      "按固定定时器"
    ],
    "correctIndex": 1,
    "explanation": "响应式语句在更新过程之前运行，因此当标记或副作用读取派生值时它们已经正确——`$derived` 以惰性方式保持了同样的顺序。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "旧版 `$:` 块内部可以嵌套自己的 `$:` 声明吗？",
    "options": [
      "可以，嵌套是推荐的写法",
      "只有最外层的会运行",
      "不可以——内层标签会作为组件作用域中一条独立的响应式语句运行",
      "这会导致编译错误"
    ],
    "correctIndex": 2,
    "explanation": "响应式标签会被提升到组件作用域：块内的标签仍然指向组件级响应式，因此嵌套并不会创建局部响应式作用域。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "旧版 `$:` 副作用中常见的正确性陷阱是什么？",
    "options": [
      "它们从不在服务器上运行",
      "它们无法读取 props",
      "它们在卸载之后运行",
      "它们在初次渲染时也会运行，因此对仅限浏览器的 API 需要加保护判断"
    ],
    "correctIndex": 3,
    "explanation": "`$:` 语句一旦涉及 `window`，就会在首次渲染时执行（包括 SSR），因此需要 `typeof window` 保护，或迁移到 `$effect`/生命周期钩子。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "lifecycle"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "编译器如何判断一条旧版 `$:` 语句依赖哪些变量？",
    "options": [
      "根据语句中引用的（读取的）响应式变量",
      "根据块内被赋值的变量",
      "根据组件的所有变量",
      "通过依赖数组手动指定"
    ],
    "correctIndex": 0,
    "explanation": "被引用的响应式变量会成为触发器；这里没有依赖数组，所以在 `$:` 块内多读一个值就会扩大它的触发集合。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "对于记录每次变化的旧版 `$:` 语句，runes 的替代方案是什么？",
    "options": [
      "`$derived`",
      "带追踪读取的 `$effect`",
      "`onDestroy`",
      "`$props`"
    ],
    "correctIndex": 1,
    "explanation": "记录日志属于副作用，因此应放在 `$effect` 中；它在所读取的值变化时重新运行，并可在两次运行之间进行清理。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "effect-runes"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "为什么 Svelte 5 不再以 `$:` 作为主要响应式机制？",
    "options": [
      "`$:` 已被完全移除",
      "`$:` 无法与 TypeScript 配合使用",
      "它的依赖是隐式的，执行顺序可能出人意料，因此用显式的 runes 取代了它",
      "`$:` 只在 SvelteKit 中有效"
    ],
    "correctIndex": 2,
    "explanation": "runes 让数据流变得显式——值用 `$derived`，副作用用 `$effect`——从而避免了旧版响应式标签隐藏触发带来的意外。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "在混合代码库中，什么标志着组件使用了旧版响应式？",
    "options": [
      "使用 `<script lang=\"ts\">`",
      "导入了一个 store",
      "含有 `<style>` 块",
      "没有使用 runes——适用普通的 `let`/`export let` 语义"
    ],
    "correctIndex": 3,
    "explanation": "组件除非使用了 runes，否则处于旧版模式；此时普通的 `let`/`export let`/`$:` 采用旧的基于赋值的语义。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "在 Svelte 5 中 `$props()` 返回什么？",
    "options": [
      "传给组件的 props 组成的对象，通过其 getter 保持响应式",
      "组件的 DOM 节点",
      "挂载时冻结的副本",
      "只有回调类型的 props"
    ],
    "correctIndex": 0,
    "explanation": "`$props()` 通过响应式访问器暴露所有传入的 props，因此解构出的值保持实时更新，而剩余展开则对未解构的 props 取快照。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "在 Svelte 5 中，prop 什么时候可以被绑定？",
    "options": [
      "当给它一个默认值时",
      "当以 `$bindable()` 在 `$props()` 中声明时",
      "当它是回调时",
      "当父组件用 `bind:` 传入，且同时是 `$bindable` 时"
    ],
    "correctIndex": 1,
    "explanation": "双向绑定要求子组件用 `$bindable()` 声明该 prop；否则父组件中的 `bind:prop` 会报错，从而保持单向数据流的显式性。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "用重命名键解构 `$props()`（例如 `let { title: heading } = $props()`）会做什么？",
    "options": [
      "这是不允许的",
      "它会重命名 DOM 中的属性",
      "它把 `title` prop 绑定到名为 `heading` 的局部变量，且依然保持响应式",
      "它使该 prop 变为可绑定"
    ],
    "correctIndex": 2,
    "explanation": "解构中的重命名只是对响应式 getter 做普通 JS 解构，因此 `heading` 会跟随 `title` prop，而不会改变面向父组件的名称。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "prop 解构中的默认值起什么作用，例如 `let { label = 'Save' } = $props()`？",
    "options": [
      "它只在 SSR 期间生效",
      "它使该 prop 变为必填",
      "它会冻结该 prop",
      "当父组件传入 `undefined`（或省略该 prop）时提供该值"
    ],
    "correctIndex": 3,
    "explanation": "当传入的 prop 为 `undefined` 时默认值生效，为组件提供安全的回退值，同时仍接受显式传入的值。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "如何在 TypeScript 中为 runes 组件的 props 标注类型？",
    "options": [
      "把 `interface`/`type` 作为泛型传给 `$props()`",
      "用 `export let` 声明",
      "props 无法标注类型",
      "只能逐行用 JSDoc"
    ],
    "correctIndex": 0,
    "explanation": "`let { ... }: Props = $props()`（或在模块中使用 `$props<Props>()` 形式）无需旧版的 `export let` 即可获得经过检查的 prop 名称和类型。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "`...rest` 元素（来自 `$props()`）包含什么？",
    "options": [
      "所有 props，包括已解构的",
      "未显式解构的 props，作为一个响应式对象",
      "只有 DOM 属性",
      "只取一次的快照副本"
    ],
    "correctIndex": 1,
    "explanation": "剩余元素收集其余的 props 并保持响应式，包装组件正是借此把未知的 props 转发给内部元素或组件。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "子组件可以在本地重新赋值一个不可绑定的 prop 吗？",
    "options": [
      "可以，父组件会自动更新",
      "编译器会把这类 prop 设为常量",
      "它可以重新赋值自己的局部变量，但父组件不受影响，且 prop 变化时该值会被重置",
      "重新赋值会抛出运行时错误"
    ],
    "correctIndex": 2,
    "explanation": "解构出的 props 是变量：赋值只改变子组件的本地副本，直到父组件传入新值并将其覆盖。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "使用 `$props` 的组件通过 prop getter 模式暴露了什么？",
    "options": [
      "什么也没有——在外部 props 是只读的",
      "只有 `$bindable` 的 prop 才能作为 getter",
      "getter 需要一个 store",
      "组件可以通过其 props 对象暴露响应式 getter，供父组件读取"
    ],
    "correctIndex": 3,
    "explanation": "由于 `$props()` 的值是访问器，组件对象或 props 可以对外暴露 getter，使父组件无需双向绑定声明就能反映内部变化。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "在 Svelte 5 中，哪种方式是以惯用写法传递回调 prop？",
    "options": [
      "在组件上使用 `onclick={handler}` 属性",
      "父组件使用 `on:click={handler}`",
      "先派发一个自定义事件",
      "只能通过 context"
    ],
    "correctIndex": 0,
    "explanation": "事件处理 prop 遵循 `on*` 属性约定（`onclick`、`oninput` 等），与 DOM 处理函数名称一致，取代了组件上旧版的 `on:` 转发。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "当父组件省略一个必填（无默认值）的 prop 时会发生什么？",
    "options": [
      "在任何情况下都会编译错误",
      "运行时该 prop 为 `undefined`；如果标注了类型，TypeScript 会提示",
      "它默认为空字符串",
      "组件挂载失败"
    ],
    "correctIndex": 1,
    "explanation": "没有默认值时，省略的 prop 读作 `undefined`；类型系统会在有类型的代码中捕获它，但运行时不会抛出错误。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "在 Svelte 5 中，如何把事件处理函数附加到 DOM 元素上？",
    "options": [
      "只能使用 `on:click={fn}`",
      "在模板中使用 `addEventListener`",
      "`onclick={fn}`（或仍受支持的旧版语法 `on:click`）",
      "通过 `bind:`"
    ],
    "correctIndex": 2,
    "explanation": "runes 模式使用 `on<event>` 属性形式（`onclick`），而 `on:click` 作为旧版语法仍可正常工作以保持兼容。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "在 `onclick={(e) => ...}` 中，处理函数收到什么对象？",
    "options": [
      "组件实例",
      "只带 `detail` 的 Svelte 包装事件",
      "除非展开，否则什么也没有",
      "原生 DOM 的 `Event`/`MouseEvent` 对象"
    ],
    "correctIndex": 3,
    "explanation": "处理函数收到原生浏览器事件，因此 `e.currentTarget`、`e.preventDefault()` 以及 `e.shiftKey` 之类的修饰键属性都与普通 DOM 代码中的行为一致。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "在 runes 模式下，组件如何把自定义事件传达给父组件？",
    "options": [
      "由子组件调用 `onsave` 这样的回调 prop",
      "`dispatch('save')`（来自 `svelte/internal`）",
      "`createEventDispatcher`（旧版）",
      "修改父组件的变量"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 惯用回调 prop（`onsave={...}`），用普通的带类型函数 prop 取代事件派发器。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "props"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "`onkeydown={...}` 配合 `e.key === 'Enter'` 能提供什么按钮点击做不到的能力？",
    "options": [
      "没有——键盘处理需要第三方库",
      "在相同的处理函数签名中实现键盘可访问性逻辑",
      "自动提交表单",
      "焦点管理"
    ],
    "correctIndex": 1,
    "explanation": "键盘事件以原生事件的形式进入同一套 `on*` 系统，因此处理 Enter/Escape 只是基于 `e.key` 做判断的普通处理代码。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "accessibility"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "在 Svelte 5 中，如何合并同一元素事件的多个处理函数？",
    "options": [
      "只允许一个 `onclick`",
      "写两次 `onclick`——编译器会合并它们",
      "附加一个同时调用两者的处理函数，或展开包含处理函数的 props 对象",
      "使用 `on:click|once` 链式写法"
    ],
    "correctIndex": 2,
    "explanation": "每个 `on*` 属性只接受一个函数，因此组合要在单个处理函数中完成，或从对象展开处理函数 props。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Svelte 5 中的事件委托是什么？",
    "options": [
      "每个处理函数都单独附加",
      "事件会自动转发给父组件",
      "委托只适用于自定义事件",
      "对于冒泡事件，处理函数被附加到最近的委托祖先上，以节省监听器数量"
    ],
    "correctIndex": 3,
    "explanation": "对于常见的冒泡事件，Svelte 在树的高层附加一个监听器，并分派到最初元素上的处理函数，从而减少监听器数量。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "performance"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "哪些事件不会被 Svelte 的委托优化处理？",
    "options": [
      "不冒泡的事件或焦点类事件，比如 Svelte 直接附加的 `focusin` 变体",
      "`click` 和 `input`",
      "所有事件都会被委托",
      "自定义组件回调"
    ],
    "correctIndex": 0,
    "explanation": "不冒泡（或被捕获）的事件会直接附加到对应元素上；委托只是针对冒泡事件的优化。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "performance"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "旧版 `on:mouseenter` 语法在 Svelte 5 中仍然保证什么？",
    "options": [
      "什么也不保证——它已被移除",
      "它通过兼容层继续工作，包括事件修饰符",
      "它只在 Svelte 4 文件中有效",
      "它需要旧版编译器标志"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 为向后兼容而接受 `on:event` 语法，因此较旧的组件无需改写即可继续工作。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "处理函数如何访问它所属的元素？",
    "options": [
      "只能通过全局的 `event.srcElement`",
      "在箭头函数中通过 `this`",
      "通过 `e.currentTarget`，编译器会对其做类型检查",
      "通过父组件"
    ],
    "correctIndex": 2,
    "explanation": "`e.currentTarget` 是承载处理函数的元素（不同于 `target`，后者可能是子元素），Svelte 语言工具会为它提供正确的类型。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "当元素从 DOM 中移除时，其处理函数会怎样？",
    "options": [
      "除非手动移除，否则它们会泄漏",
      "它们会继续在脱离文档的节点上触发",
      "浏览器只移除手动添加的监听器",
      "Svelte 在销毁阶段会自动移除其委托或直接附加的监听器"
    ],
    "correctIndex": 3,
    "explanation": "运行时会在 effect 或元素销毁时清理自己附加的监听器，因此模板处理函数无需手动配对 `removeEventListener`。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "lifecycle"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "`bind:value={text}` 用在 `<input>` 上能保证什么？",
    "options": [
      "双向同步：输入会更新 `text`，改变 `text` 也会更新输入框",
      "仅单向显示",
      "文本会保存到 localStorage",
      "值会自动校验"
    ],
    "correctIndex": 0,
    "explanation": "`bind:` 为支持绑定的元素/属性创建双向链接：用户编辑会写回，程序化写入也会流入控件。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "在 Svelte 5 中，下列哪些可以双向绑定？",
    "options": [
      "任意属性，例如 `bind:title` 用在 `<p>` 上",
      "`<input bind:value>`、`<select bind:value>`、`<details bind:open>` 以及组件的可绑定属性",
      "仅文本输入框",
      "仅组件属性，绝不能是 DOM 属性"
    ],
    "correctIndex": 1,
    "explanation": "绑定存在于底层属性可写且有意义的场景（表单控件、details/media 元素、尺寸），外加声明为 `$bindable()` 的属性。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "`bind:this={el}` 会赋值什么？",
    "options": [
      "元素的 HTML 字符串",
      "元素的事件处理函数",
      "对 DOM 元素/组件实例本身的引用",
      "一个类似 jQuery 的包装器"
    ],
    "correctIndex": 2,
    "explanation": "`bind:this` 提供对实际 DOM 节点（或组件实例）的命令式访问，可用于 focus()、测量以及挂载第三方控件。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "单选/复选框输入框上的分组绑定（`bind:group`）有什么作用？",
    "options": [
      "仅为样式目的对元素分组",
      "自动将组作为一个字段提交",
      "组中只有第一个输入框被启用",
      "维护共享值：单选框选中时设置它，复选框则在数组中切换成员关系"
    ],
    "correctIndex": 3,
    "explanation": "`bind:group` 维护选中的单选框值或已勾选复选框值的数组（按值比较），免去手动管理勾选状态。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "`bind:clientWidth` 用在 div 上时表现如何？",
    "options": [
      "它是只读的，并在元素尺寸变化时更新",
      "它设置固定宽度",
      "它仅在 SSR 期间有效",
      "它需要手动引入尺寸观察的 polyfill"
    ],
    "correctIndex": 0,
    "explanation": "尺寸绑定是只读测量值，运行时通过尺寸观察保持其最新，适合在无需手动监听器的情况下实现响应式逻辑。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "performance"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "为什么绑定到 `$state` 对象的属性（`bind:value={user.name}`）能双向更新界面？",
    "options": [
      "绑定只对顶层变量有效",
      "因为 `bind:` 通过响应式代理写入",
      "父组件必须监听变化",
      "它要求 user 对象上有 `$bindable`"
    ],
    "correctIndex": 1,
    "explanation": "绑定通过 `$state` 代理路径赋值，因此控件和任何读取 `user.name` 的代码都能响应式地看到新值。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "子组件必须声明什么，父组件的 `bind:count={n}` 才能编译通过？",
    "options": [
      "无需声明——任何属性都可绑定",
      "一个默认值",
      "该属性必须在子组件中用 `$bindable()` 声明",
      "父组件必须使用 `$state`"
    ],
    "correctIndex": 2,
    "explanation": "通过 `$bindable()` 显式选择可绑定，才使 `bind:` 合法，从而在组件明确允许写入之前保持默认的单向数据流。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "props"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "`bind:files` 用在 `<input type=\"file\">` 上时提供什么？",
    "options": [
      "一个字符串路径",
      "已上传的 Blob 数据",
      "磁盘上可写的文件路径",
      "所选文件的 `FileList`（没有文件时为 `null`）"
    ],
    "correctIndex": 3,
    "explanation": "文件输入框暴露只读的 `FileList`（来自 `bind:files`）；浏览器从不会向脚本提供可写的本地路径，只会提供所选文件的句柄。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "双向绑定与 `value={x}` 加 `oninput` 有何不同？",
    "options": [
      "行为相同，但更简洁，并处理类型转换（例如数字输入框）",
      "`bind:` 会执行服务器往返请求",
      "`bind:` 仅在 runes 模式下有效",
      "手动接线无法以编程方式更新控件"
    ],
    "correctIndex": 0,
    "explanation": "`bind:value` 是“值 + 输入事件”的语法糖，还处理特定类型的转换（数字、范围、复选框组）与程序化同步，减少样板代码和缺陷。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "组件上的 `bind:this` 在什么情况下有用？",
    "options": [
      "从 CSS 为子组件设置样式",
      "调用子实例导出的命令式方法/取值函数",
      "传递属性",
      "从不有用——组件无法被引用"
    ],
    "correctIndex": 1,
    "explanation": "组件上的 `bind:this` 会得到其实例句柄，当仅靠属性不够时，可通过它以命令式方式调用导出的函数/取值函数。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "components"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "`{#if cond}...{:else if other}...{/if}` 对分支有什么保证？",
    "options": [
      "所有为真的分支都会渲染",
      "分支会渲染，但被 CSS 隐藏",
      "只渲染第一个为真的分支；其他分支不会出现在 DOM 中",
      "求值顺序未定义"
    ],
    "correctIndex": 2,
    "explanation": "if/else-if 链只渲染一个分支并销毁其余分支，因此同一时刻只存在一个分支的 DOM 与副作用。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "在 `{#await promise}` 块中，如果 promise 被拒绝，会渲染哪个分支？",
    "options": [
      "带 undefined 值的 `{:then}` 分支",
      "永远停留在待定分支",
      "什么都不渲染——页面崩溃",
      "`{:catch error}` 分支，接收拒绝原因"
    ],
    "correctIndex": 3,
    "explanation": "await 块有 pending/then/catch 分支；catch 分支捕获拒绝，并将错误作为其变量接收（在 SvelteKit 中，`+error.svelte` 边界处理路由级的加载错误）。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "用于重置时，`{#key expr}...{/key}` 与 `{#if}` 有何不同？",
    "options": [
      "每当 `expr` 变化（按标识/值）时重建其子树，重新挂载子节点",
      "它隐藏子节点而不销毁它们",
      "它只更改一个 CSS 键",
      "它按键对子节点排序"
    ],
    "correctIndex": 0,
    "explanation": "当键变化时，`{#key}` 销毁并重建内容，重置子状态——这是按标识重新挂载组件的惯用方式。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "在 Svelte 标记中，每个 `{#if}` 块必须搭配什么？",
    "options": [
      "一个 `{:else}` 分支",
      "一个结束的 `{/if}`",
      "一个 `bind:` 属性",
      "一个 `{#each}` 包裹层"
    ],
    "correctIndex": 1,
    "explanation": "块是配对的标签：`{#if}` 需要 `{/if}`，其间可有可选的 `{:else}`/`{:else if}` 分支。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "位于为假的 `{#if}` 分支内的组件会怎样？",
    "options": [
      "它保持挂载但不可见",
      "它被暂停但保留状态",
      "它被销毁（副作用被清理，状态丢失，除非存放在别处）",
      "它渲染到注释节点中"
    ],
    "correctIndex": 2,
    "explanation": "条件块拥有其子树：为假的分支会卸载子组件，执行清理并丢弃局部状态，下次再重新创建。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "在不重新挂载的情况下，每帧切换可见性，哪种方式性能最好？",
    "options": [
      "`{#if}`",
      "`{#key}`",
      "通过 `bind:this` 移除",
      "保持节点挂载的同时切换 CSS `hidden`/类名"
    ],
    "correctIndex": 3,
    "explanation": "如果子树重建代价高或必须保留状态/焦点，就保持挂载并切换 CSS；当需要销毁语义时再使用 `{#if}`。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "performance"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "`{@const}` 声明与 `{#if}` 分支如何交互？",
    "options": [
      "常量的作用域限于声明它们的块",
      "在 if 之前声明的常量在所有分支中都可见",
      "即使完全相同，每个分支也必须重新声明常量",
      "常量对整个组件全局可见"
    ],
    "correctIndex": 0,
    "explanation": "块级作用域意味着每个 if/each/snippet 分支都有自己的词法作用域；外层常量可被继承，内层常量不会泄漏出去。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "在 `{#if ''}` 中，空字符串条件会怎样？",
    "options": [
      "它是真值，因为它是字符串",
      "它是假值——遵循 JavaScript 的真值规则",
      "它会抛出异常",
      "它仅在 SSR 期间渲染 else 分支"
    ],
    "correctIndex": 1,
    "explanation": "条件使用普通的 JavaScript 真值判断，因此 `''`、`0`、`null` 和 `undefined` 都会走 else 路径。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "对于需要重置状态的标签面板，为什么优先用 `{#if}` 而不是 `style=\"display:none\"` 隐藏？",
    "options": [
      "CSS 隐藏会泄漏内存",
      "按规范标签页必须使用 `{#if}`",
      "`{#if}` 销毁非活动面板，重置其状态并停止副作用/定时器",
      "`display:none` 总会破坏可访问性"
    ],
    "correctIndex": 2,
    "explanation": "销毁非活动分支会释放其副作用/订阅并重置局部状态——这正是标签面板通常想要的——代价是返回时需要重新创建。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "`{#if}` 块能否嵌套在 `{#each}` 项内部，共享该项变量？",
    "options": [
      "不能——条件块不能出现在循环中",
      "仅在配合 `bind:` 时",
      "仅在第一次迭代时",
      "可以——嵌套块会继承项的作用域"
    ],
    "correctIndex": 3,
    "explanation": "块嵌套会继承词法作用域，因此 each 块内的 `{#if item.active}` 像任何其他表达式一样读取当前项。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "loops"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "带键形式 `{#each items as item (item.id)}` 能带来什么好处？",
    "options": [
      "每个项都有稳定的 DOM 标识，因此重排序时移动节点而不是重建它们",
      "按字母排序",
      "自动去重",
      "链接到该项的路由"
    ],
    "correctIndex": 0,
    "explanation": "键将每个渲染行与稳定标识绑定；这样重排序/过滤时可复用 DOM 并保留每行状态，而不是按位置修补。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "除了项之外，`{#each}` 还能暴露什么第二变量？",
    "options": [
      "`$index`",
      "通过在头部写 `, i` 得到的从零开始的索引",
      "`@index`",
      "再次暴露循环变量 `item` 本身"
    ],
    "correctIndex": 1,
    "explanation": "`{#each items as item, i}` 将 `i` 绑定到当前索引，便于在块作用域内编号或做斑马纹。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "除了数组，`{#each}` 还能迭代什么？",
    "options": [
      "只能是数组",
      "只能是通过 `Object.entries` 处理的对象",
      "任何可迭代对象（Set、生成器、字符串）以及类数组",
      "Promise"
    ],
    "correctIndex": 2,
    "explanation": "each 块接受可迭代对象，因此 `Set` 或生成器可直接使用；普通对象必须先通过 `Object.entries` 转换。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "each 块的 `{:else}` 分支会渲染什么？",
    "options": [
      "总是在项之后渲染",
      "仅在 SSR 期间",
      "当第一个项为假值时",
      "当集合为空时"
    ],
    "correctIndex": 3,
    "explanation": "each 块支持 else 分支，在没有任何项时（长度为 0 / 空可迭代对象）显示，是惯用的空状态入口。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "为什么 each 块内的键应当唯一？",
    "options": [
      "重复的键会使匹配产生歧义，并可能导致错误的 DOM/状态复用",
      "仅为满足 TypeScript 检查器",
      "键被用作 CSS 类名",
      "编译器会对项去重"
    ],
    "correctIndex": 0,
    "explanation": "键必须唯一标识各行；重复键会破坏协调算法的前提，并可能为某个项复用了错误的 DOM 节点/状态。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "performance"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "对于用户对象列表，好的键选择是什么？",
    "options": [
      "始终使用数组索引",
      "数据中稳定且唯一的标识（例如 `user.id`）",
      "对象的 JSON 字符串",
      "每次渲染生成的随机值"
    ],
    "correctIndex": 1,
    "explanation": "稳定的数据标识能经受重排序和过滤，保留 DOM、焦点和每行状态；而索引键在插入或删除项时会改变标识。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "带键 each 与行上的过渡如何交互？",
    "options": [
      "过渡会忽略键",
      "过渡要求无键块",
      "带键标识使项进入/离开时，intro/outro 过渡在正确的行上运行",
      "键会禁用动画"
    ],
    "correctIndex": 2,
    "explanation": "由于带键行保持标识，运行时可以对具体进入/离开的行做动画，而不是按位置修补。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "transitions"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "无键列表重排序时，每行的组件状态会怎样？",
    "options": [
      "状态会自动跟随数据",
      "所有行的状态都被销毁",
      "编译器发出警告并阻止重排序",
      "状态留在原位置，因此可能出现在错误的行上"
    ],
    "correctIndex": 3,
    "explanation": "没有键时，行按索引匹配：DOM 就地修补，即使那里现在渲染的是不同数据，局部状态仍停留在原位置。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "components"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "each 块能直接迭代 `$derived` 过滤后的数组吗？",
    "options": [
      "可以——集合可以是任何表达式",
      "不可以——派生值不能用于标记块中",
      "只能迭代变量",
      "仅在赋值给 `$state` 之后"
    ],
    "correctIndex": 0,
    "explanation": "集合是普通表达式，会被响应式求值，因此 `{#each filtered as f}` 会像任何其他读取一样追踪 `filtered`。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "derived-runes"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "在 each 块内声明的变量具有什么作用域？",
    "options": [
      "组件范围",
      "仅块级作用域——项/索引在块外不可见",
      "文件全局",
      "对同级块可见"
    ],
    "correctIndex": 1,
    "explanation": "每次迭代为其头部变量创建词法作用域；在 `{/each}` 之后无法引用它们。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "在旧版 Svelte 中，组件里的 `<slot>` 标记什么？",
    "options": [
      "一个具名导出",
      "通往 `<body>` 的传送门",
      "父组件的子内容被渲染的位置（提升组合）",
      "一个样式占位符"
    ],
    "correctIndex": 2,
    "explanation": "旧版插槽把父组件提供的标记投射到子组件的布局位置，从而将结构（子组件）与内容（父组件）分离。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "旧版语法中的具名插槽是什么？",
    "options": [
      "带 `key` 属性的插槽",
      "在 `<script>` 中定义的插槽",
      "只渲染其名称的插槽",
      "`<slot name=\"header\">` 接收 `<div slot=\"header\">` 内容"
    ],
    "correctIndex": 3,
    "explanation": "具名插槽让布局暴露多个投射点（页眉、页脚），父组件通过 `slot` 属性将内容路由到对应位置。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "什么是插槽回退内容？",
    "options": [
      "当父组件没有为该插槽提供子内容时渲染的内容",
      "一个错误边界",
      "插槽的名称属性",
      "仅在服务器上显示的内容"
    ],
    "correctIndex": 0,
    "explanation": "写在 `<slot>...</slot>` 内部的标记就是父组件未传递任何内容时显示的默认内容，因此布局可以优雅降级。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "作用域插槽（旧版）用于什么？",
    "options": [
      "全局地为插槽设置样式",
      "通过 `let:` 属性将数据从子组件传递给父组件渲染的内容",
      "对 TypeScript 隐藏插槽",
      "仅在服务器上渲染插槽"
    ],
    "correctIndex": 1,
    "explanation": "作用域插槽将子组件的状态暴露给插槽标记（`let:item={...}`），反转了控制权，使父组件可以按自己的方式渲染每个条目。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "为什么 Svelte 5 更倾向于使用代码片段和 children 属性，而不是旧版 `<slot>`？",
    "options": [
      "插槽已被完全移除",
      "插槽不能包含标记",
      "代码片段是有类型、可组合的函数，可以随处传递并按条件渲染",
      "代码片段只在 SvelteKit 中可用"
    ],
    "correctIndex": 2,
    "explanation": "承载代码片段的 `children` 属性只是一个有类型的函数属性：不同于固定的插槽点，它可以被存储、传递，并在任意位置用 `{@render}` 渲染。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "旧版 `<slot>` 还能在 Svelte 5 组件中使用吗？",
    "options": [
      "不能——编译会失败",
      "仅在使用编译器标志时可用",
      "仅在没有脚本的 `.svelte` 文件中可用",
      "可以，在不使用 runes 的组件中（旧版模式）"
    ],
    "correctIndex": 3,
    "explanation": "旧版模式让现有代码中的 `<slot>` 继续可用；runes 模式的组件则改用 `children` 代码片段属性。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "runes"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "在旧版语法中，父组件如何定位具名插槽？",
    "options": [
      "用 `<div slot=\"header\">` 包裹该插槽的内容",
      "`target=\"header\"` 属性",
      "一个 `{#slot}` 块",
      "仅靠嵌套顺序"
    ],
    "correctIndex": 0,
    "explanation": "直接子元素上的 `slot` 属性会将它们路由到子组件对应的具名插槽；不匹配的子元素则归入默认插槽。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "作用域插槽的 `let:` 变量与普通属性有何区别？",
    "options": [
      "它对整个文件是全局的",
      "它仅在插槽内容的作用域内可用",
      "它必须在 `<script>` 中声明",
      "它会遮蔽 DOM"
    ],
    "correctIndex": 1,
    "explanation": "`let:item` 解构的是子组件传给该插槽渲染的数据，作用域限于投射的标记——这是代码片段参数的旧版前身。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "与代码片段相比，旧版插槽的主要局限是什么？",
    "options": [
      "插槽无法设置样式",
      "插槽编译更慢",
      "插槽内容必须在插槽的固定位置渲染，无法复用或作为数据传递",
      "插槽在每个组件中只能使用一次"
    ],
    "correctIndex": 2,
    "explanation": "插槽是投射点而不是值：你无法存储它们、按条件渲染两次，或在没有包装器的情况下把它们穿过中间组件传递——代码片段解决了这个问题。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "当子组件两次渲染同一个旧版插槽时，插槽内容会怎样？",
    "options": [
      "它只在第一个插槽中渲染",
      "它被移动到第二个插槽",
      "编译失败",
      "它在两处都被复制（同一标记渲染两次）"
    ],
    "correctIndex": 3,
    "explanation": "每次 `<slot>` 渲染都会在该处实例化投射的内容；因此将一个插槽渲染两次会相应地复制该子树（及其状态）。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Svelte 5 中的代码片段是什么？",
    "options": [
      "可复用、带参数的标记片段——一个返回渲染输出的函数",
      "一个 CSS 预处理器片段",
      "一个 JavaScript 注释块",
      "一个路由片段"
    ],
    "correctIndex": 0,
    "explanation": "代码片段（`{#snippet name(args)}...{/snippet}`）就像迷你组件模板：定义一次，通过 `{@render name(...)}` 渲染多次。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "如何在标记中调用代码片段？",
    "options": [
      "`<snippet name/>`",
      "`{@render name(args)}`",
      "`{#include name}`",
      "`{{name}}`"
    ],
    "correctIndex": 1,
    "explanation": "`{@render}` 用参数调用代码片段函数，并在该位置插入其输出。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "代码片段能以参数形式接收什么，而旧版插槽需要作用域 `let:` 才能做到？",
    "options": [
      "仅字符串",
      "仅 DOM 节点",
      "任意值——参数就是普通的带类型函数参数",
      "什么也接收不到；代码片段没有参数"
    ],
    "correctIndex": 2,
    "explanation": "代码片段参数就是普通值（条目、处理函数、标志），因此作用域插槽的用例变成了普通的函数参数。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "父组件用标记填充的 `children` 属性是什么类型？",
    "options": [
      "`string`",
      "`Component`",
      "`HTMLElement`",
      "`Snippet`（从 `svelte` 导入）"
    ],
    "correctIndex": 3,
    "explanation": "`Snippet` 是可渲染标记属性所导出的类型；父组件的内联内容对应组件的 `children` 属性，其类型正是它。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "props",
      "component-composition"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "代码片段相对于其使用位置必须在何处定义？",
    "options": [
      "在标记作用域中，同一块作用域内的使用之前或之后均可（在该作用域内会被提升）",
      "只能在 `<script>` 块中",
      "只能在单独的 `.snippet` 文件中",
      "只能在组件内部"
    ],
    "correctIndex": 0,
    "explanation": "代码片段在标记中声明，并在其所在的整个块内都处于作用域中，因此同一作用域内可以在其文本定义之前渲染它。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "代码片段能作为属性传递给其他组件吗？",
    "options": [
      "不能——代码片段仅限文件内使用",
      "可以——代码片段是一个值，可作为属性传递，从而实现灵活的组合",
      "只能以字符串形式传递",
      "只能通过上下文传递"
    ],
    "correctIndex": 1,
    "explanation": "由于代码片段是一等值，组件可以接收 `header: Snippet` 并渲染 `{@render header()}`——这是 runes 时代对具名插槽的替代。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "两次渲染同一个代码片段会产生什么？",
    "options": [
      "编译错误",
      "一个在两点之间移动的共享 DOM 节点",
      "其标记的两份独立副本（每次渲染有独立的 DOM 和状态）",
      "代码片段的源文本"
    ],
    "correctIndex": 2,
    "explanation": "每个 `{@render}` 都会实例化全新的输出，因此同一个代码片段渲染两次会得到两棵具有独立局部状态的子树。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "代码片段如何捕获其定义作用域中的变量？",
    "options": [
      "无法捕获——代码片段是隔离的",
      "只能通过参数",
      "只能捕获全局变量",
      "像闭包一样：它读取定义所在作用域中的响应式值"
    ],
    "correctIndex": 3,
    "explanation": "代码片段会闭包捕获其定义作用域中的响应式变量，并在这些变量变化时更新——同时还会使用渲染时传入的任何参数。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "reactivity"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "当可选的代码片段属性未提供时，惯用的回退方式是什么？",
    "options": [
      "`{#if header}{@render header()}{:else}...default...{/if}`",
      "无条件渲染空内容",
      "抛出错误",
      "渲染字符串 'undefined'"
    ],
    "correctIndex": 0,
    "explanation": "代码片段属性是可选的；组件用 `{#if}` 进行判断，并在不满足条件的分支中提供默认标记——这就是显式表达插槽的回退内容。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "代码片段可以是递归的（渲染自身）吗？",
    "options": [
      "绝不",
      "可以——代码片段可以引用自身，例如用于嵌套树，只要递归能够终止",
      "只能配合 `bind:this`",
      "只能在 `<script module>` 中"
    ],
    "correctIndex": 1,
    "explanation": "允许自引用，因为代码片段名称在其自身主体内处于作用域中，因此可以为树和菜单编写带有明确终止条件的递归渲染器。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Svelte 如何将 `<style>` 规则的作用域限定为单个组件？",
    "options": [
      "它把所有内容包裹在影子根节点中",
      "它给所有选择器加上文件名前缀",
      "它给元素追加一个哈希类，并重写选择器以包含该类",
      "样式全局生效，但会收到代码检查警告"
    ],
    "correctIndex": 2,
    "explanation": "编译器为组件的元素添加一个生成的类，并用它重写样式选择器，因此规则不会泄漏到其他组件。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "组件样式中的 `:global()` 有什么作用？",
    "options": [
      "使整个样式表变为全局",
      "导入全局样式表",
      "将规则应用到每个组件",
      "使该选择器豁免作用域限制，从而可匹配文档中任意位置"
    ],
    "correctIndex": 3,
    "explanation": "`:global(selector)` 让该选择器跳过按组件的哈希，适用于真正全局的规则，例如为库注入的标记设置样式。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "为什么编译器会对某条样式规则发出未使用选择器的警告？",
    "options": [
      "该规则针对的是由 `{@html}` 或子组件生成的标记，而作用域机制无法看到这些标记",
      "CSS 规则必须按字母顺序排列",
      "样式块太长",
      "选择器需要 `!important`"
    ],
    "correctIndex": 0,
    "explanation": "作用域选择器只会添加到编译器静态可见的元素上；动态 HTML 或子组件内部不会被匹配，因此出现该警告，也就有了 `:global` 这个逃生通道。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "如何将 CSS 自定义属性的值从 Svelte 状态传递到样式中？",
    "options": [
      "CSS 变量不能是动态的",
      "只能通过内联 `style:` 指令或内联样式属性表达式",
      "通过 `class:` 指令",
      "通过 `:global`"
    ],
    "correctIndex": 1,
    "explanation": "`style=\"--x: {value}\"` 或 `style:--x` 简写可响应式地设置自定义属性，随后作用域 CSS 可以用 `var(--x)` 使用它。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "reactivity"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "带值的 `style:` 指令能做到哪些类切换难以做到的事？",
    "options": [
      "添加样式表",
      "自动应用 `!important`",
      "根据状态响应式地设置内联样式属性（或自定义属性）",
      "仅对 `<div>` 生效"
    ],
    "correctIndex": 2,
    "explanation": "`style:color={c}`/`style:--size={n}` 会在状态变化时写入该内联属性，非常适合进度或几何等连续值。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "父组件如何在不使用 `:global` 的情况下为子组件的根元素设置样式？",
    "options": [
      "它根本无法为子组件设置样式",
      "直接针对子组件的哈希类",
      "像影子 DOM 那样使用 `::slotted`",
      "通过子组件用 `var()` 读取的类下的 CSS 自定义属性"
    ],
    "correctIndex": 3,
    "explanation": "自定义属性会沿树继承，与作用域无关，因此父组件设置的 `--accent` 是组件之间作用域安全的样式接口。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "对于从未渲染的组件，其 `<style>` 内容会怎样？",
    "options": [
      "未使用的组件样式会被剔除，仅随组件实际被使用时一同包含",
      "它仍会全局完整生效",
      "它在编译时抛出错误",
      "它被内联到每个页面"
    ],
    "correctIndex": 0,
    "explanation": "样式随组件的代码一起发布，因此未使用的组件不会贡献 CSS——这是按组件打包模型的一部分。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "performance"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "为什么 `class:active={on}` 会与静态的 `class=\"btn\"` 合并，而不是替换它？",
    "options": [
      "字符串仅由浏览器解析并合并",
      "类指令只追加或移除自己的类名，静态类保持不变",
      "存在指令时静态类会被忽略",
      "指令会整体替换 `className`"
    ],
    "correctIndex": 1,
    "explanation": "`class:` 指令只切换其指定的类，因此静态类和多个指令可以在同一元素上组合。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "生成的标记中，作用域哈希类的目的是什么？",
    "options": [
      "无障碍标签",
      "对样式排序",
      "让编译器重写该组件的选择器，使其只匹配本组件的元素",
      "加密类名"
    ],
    "correctIndex": 2,
    "explanation": "哈希使每个组件的选择器唯一，这就是无需影子 DOM 即可实现样式封装背后的机制。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "组件 CSS 中的 `@media` 规则何时需要 `:global`？",
    "options": [
      "从不需要——媒体查询会正常限定作用域",
      "仅对打印样式",
      "媒体查询根本不受作用域限制，因此必须使用 `:global`",
      "当匹配的元素位于该组件之外时（例如 `body` 布局规则）"
    ],
    "correctIndex": 3,
    "explanation": "媒体查询本身可以正常作用域化；只有当其中的选择器针对的是编译器并非为该组件生成的元素时，才需要 `:global`。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "`children` 片段属性支持哪种组合模式？",
    "options": [
      "布局与内容分离：布局组件渲染自身的框架，让父组件提供内部标记",
      "组件之间的继承",
      "通过混入实现多重继承",
      "按子组件自动进行代码拆分"
    ],
    "correctIndex": 0,
    "explanation": "包装组件负责结构与样式，而父组件通过 `children` 注入内容，从而在不需要继承层级的情况下组合布局。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "在 Svelte 语境中，什么是“无头”组件？",
    "options": [
      "没有 `<script>` 的组件",
      "拥有逻辑与状态，但自身几乎不渲染或不渲染标记，通过片段与属性把界面委托出去的组件",
      "仅用于 SSR 的组件",
      "（严格来说）没有样式的组件"
    ],
    "correctIndex": 1,
    "explanation": "无头组件封装行为（键盘、焦点、状态），并通过属性与片段将其暴露出来，把呈现留给使用方。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "在 Svelte 中，组合是如何优先于组件继承的？",
    "options": [
      "通过 `extends` 扩展基础组件",
      "通过原型链",
      "Svelte 不允许继承；通过属性与片段的组合才是其模型",
      "在 `<script module>` 中使用混入"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 没有组件继承机制；由属性、片段和上下文连接起来的小型可组合组件取代了类层级。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "将组件作为属性传递（通过片段实现渲染属性）能带来什么？",
    "options": [
      "除了普通导入之外毫无作用",
      "共享全局 CSS",
      "仅在服务端渲染",
      "让父组件决定布局在某个区域内渲染哪个组件"
    ],
    "correctIndex": 3,
    "explanation": "把组件与片段作为一等属性，使容器能够参数化其区域（例如一个 `icon` 片段），而无需与固定的子组件紧密耦合。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "在 Svelte 中，为什么更倾向于使用许多小组件而不是一个大组件？",
    "options": [
      "细粒度的响应性与作用域样式让小组件开销很低，且更新保持局部",
      "编译器要求这样做",
      "大型组件无法使用符文",
      "浏览器限制每个组件的 DOM 大小"
    ],
    "correctIndex": 0,
    "explanation": "更新被限定在读取已变化状态的副作用之内，因此拆分组件可将重新运行、样式和生命周期局部化——小片段不会带来虚拟 DOM 的开销。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "performance"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "上下文在组合中扮演什么角色？",
    "options": [
      "它取代了一切属性",
      "它让子树的提供者与深层后代共享数据，而无需逐层传递属性",
      "它只用于存储",
      "它为后代设置样式"
    ],
    "correctIndex": 1,
    "explanation": "上下文（setContext/getContext）是用于环境数据的组合工具——主题、API 客户端、表单状态——它无需逐层传递属性即可触达后代。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "什么是“复合组件”模式？",
    "options": [
      "由打包器合并的组件",
      "带有很多 CSS 类的组件",
      "一个父组件加上通过上下文共享状态的协作子组件（例如 Tabs + Tab）",
      "SSR 与水合配对"
    ],
    "correctIndex": 2,
    "explanation": "复合组件把复杂的部件拆分为可组合的片段，并通过上下文协调，从而提供如 `<Tabs><Tab/>` 这样灵活的 API。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "什么时候值得添加包装组件，而不是直接使用元素？",
    "options": [
      "从不；包装只会增加开销",
      "仅用于动画",
      "仅当元素需要类名时",
      "当它能在反复使用的接缝处带来复用、状态与处理函数的封装或无障碍行为时"
    ],
    "correctIndex": 3,
    "explanation": "当包装组件集中处理重复的行为与标记时才有价值；一次性的包装可以直接内联，不会有任何损失。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "如何在多个组件之间组合共享行为，而不使用基类？",
    "options": [
      "将其提取到 `.svelte.ts`/`.svelte.js` 的响应式类或模块中，或提取为可复用的动作",
      "在每个组件中复制代码",
      "通过 `{#extends}` 继承",
      "全局变量"
    ],
    "correctIndex": 0,
    "explanation": "共享的响应式逻辑放在由组件消费的符文模块或类中——逻辑的组合呼应了标记的组合。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "runes"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "布局组件中的 `{@render children()}` 不会做哪件事？",
    "options": [
      "在布局内部渲染父组件提供的标记",
      "将子内容编译进此文件",
      "在父作用域（定义处）中求值子内容",
      "要求父组件传入 `children` 片段"
    ],
    "correctIndex": 1,
    "explanation": "`{@render}` 实例化传入的片段；其代码在父组件的文件与作用域中编译，因此词法引用在片段定义处解析，而不是在渲染处。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "在 Svelte 中，`preventDefault` 事件修饰符有什么作用？",
    "options": [
      "阻止事件到达其他处理函数",
      "阻止处理函数运行",
      "调用 `event.preventDefault()`，使默认行为（例如表单提交或导航）不发生",
      "在首次使用后移除监听器"
    ],
    "correctIndex": 2,
    "explanation": "`preventDefault`（旧式写法 `on:click|preventDefault`）抑制浏览器对该事件的默认行为，而处理函数仍会运行。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "当 `stopPropagation` 附加到处理函数上时，它会做什么？",
    "options": [
      "阻止默认行为",
      "阻止处理函数自身触发",
      "取消待执行的定时器",
      "阻止事件冒泡到祖先的处理函数"
    ],
    "correctIndex": 3,
    "explanation": "`stopPropagation` 会调用 `stopPropagation()`，使同一事件的祖先处理函数不再运行——这与 `preventDefault` 不同，后者抑制的是默认行为。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "`once` 修饰符保证了什么？",
    "options": [
      "处理函数最多运行一次；随后监听器被移除",
      "事件每秒最多触发一次",
      "元素上只能存在一个处理函数",
      "元素只挂载一次"
    ],
    "correctIndex": 0,
    "explanation": "`once`（旧式写法 `|once`）在首次调用后自动移除监听器，例如用于一次性关闭或统计处理函数。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "哪个旧式修饰符会让处理函数在捕获阶段运行？",
    "options": [
      "`passive`",
      "`capture`",
      "`once`",
      "`self`"
    ],
    "correctIndex": 1,
    "explanation": "`capture` 会以 `capture: true` 注册监听器，因此它在沿树向下的过程中先于目标与冒泡处理函数运行。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "旧式 `self` 修饰符把处理函数限制在什么范围？",
    "options": [
      "仅限于组件实例",
      "由用户触发的事件（而非合成事件）",
      "目标为元素本身的事件，忽略来自子元素冒泡的事件",
      "第一个子元素"
    ],
    "correctIndex": 2,
    "explanation": "`self` 会检查 `event.target === event.currentTarget`，因此点击子元素不会触发标记为 `self` 的父处理函数。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "`passive` 修饰符会改变监听器的什么？",
    "options": [
      "使监听器处于捕获阶段",
      "禁用冒泡",
      "对处理函数进行节流",
      "它承诺处理函数不会调用 `preventDefault()`，从而允许滚动优化"
    ],
    "correctIndex": 3,
    "explanation": "`passive: true` 禁止在处理函数中调用 `preventDefault()`，但让浏览器无需等待即可滚动——对于从不阻止默认行为的触摸与滚轮监听器来说，这是正确的选择。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events",
      "performance"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "在 Svelte 5 的符文模式下，通常如何表达修饰符，而不是使用 `on:click|preventDefault`？",
    "options": [
      "修饰符已被移除；在处理函数中显式调用 `e.preventDefault()`",
      "使用相同的管道语法，保持不变",
      "通过 `bind:`",
      "仅通过动作"
    ],
    "correctIndex": 0,
    "explanation": "符文模式去掉了管道修饰符，改为在处理函数体内显式调用（`e.preventDefault()`、`e.stopPropagation()`），让行为在代码中一目了然。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "在提交处理函数上，`preventDefault` 与 `stopPropagation` 有什么区别？",
    "options": [
      "它们是同义词",
      "`preventDefault` 阻止表单提交与重新加载；`stopPropagation` 阻止祖先的提交处理函数",
      "`stopPropagation` 会重新加载页面",
      "两者都不适用于提交"
    ],
    "correctIndex": 1,
    "explanation": "默认行为与传播是两条独立的轴：前者控制浏览器的内置行为，后者控制还有哪些处理函数能收到该事件。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events",
      "forms"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "为什么在点击外部处理函数中要把 `capture` 与 `stopPropagation` 结合使用？",
    "options": [
      "为了使其成为被动监听",
      "为了只触发一次",
      "为了在内部处理函数之前运行，并可选地阻止事件到达它们",
      "为了阻止默认行为"
    ],
    "correctIndex": 2,
    "explanation": "在高位祖先上于捕获阶段监听，能让点击外部处理函数先于目标处理函数观察到点击，并在需要时阻止它们。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events",
      "actions"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "哪种修饰符组合因为被动监听器无法阻止默认行为而无效？",
    "options": [
      "`once` 与 `self`",
      "`capture` 与 `stopPropagation`",
      "`preventDefault` 与 `once`",
      "`passive` 与期望 `preventDefault()` 生效"
    ],
    "correctIndex": 3,
    "explanation": "被动监听器承诺永不取消事件；在其中调用 `preventDefault()` 会被忽略（并给出警告），因此这两种意图相互冲突。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "从根本上说，Svelte 存储是什么？",
    "options": [
      "一个带有 `subscribe`（以及可选的 `set`/`update`）并能把值的变化通知给订阅者的对象",
      "类似 Redux 的全局状态库",
      "一个 CSS 类名存储",
      "浏览器存储的封装"
    ],
    "correctIndex": 0,
    "explanation": "存储契约非常精简——`subscribe(run)` 注册一个回调，并用当前值和后续值调用它——许多工具都能与之互操作。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "在组件中，`$store` 自动订阅前缀有什么作用？",
    "options": [
      "它是一种 CSS 选择器语法",
      "它让组件订阅 `store`，并提供一个响应式的 `$store` 值，在销毁时清理",
      "它从 '$lib' 导入存储",
      "它使该变量成为属性"
    ],
    "correctIndex": 1,
    "explanation": "给存储变量加上 `$` 前缀即自动订阅：组件会随最新值重新渲染，并在销毁时取消订阅。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "在 Svelte 5 中，新代码何时应优先使用符文状态而非存储？",
    "options": [
      "从不——存储是必需的",
      "存储在一切情况下都更快",
      "对于新的应用状态，模块或类中的 `$state` 是惯用选择；存储则保留用于旧代码与互操作",
      "符文无法在组件之间共享状态"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 5 的建议是：共享的响应式状态使用符文；存储仍用于集成那些暴露 subscribe 契约的库与旧代码。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "runes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "`get(store)`（来自 `svelte/store`）有什么作用？",
    "options": [
      "返回存储的内部对象",
      "返回下一个值的 Promise",
      "创建一个新的存储",
      "订阅一次，返回当前值，然后取消订阅"
    ],
    "correctIndex": 3,
    "explanation": "`get` 是一次性读取：它订阅、捕获同步的当前值，然后立即取消订阅。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "为满足存储契约，`subscribe` 必须返回什么？",
    "options": [
      "一个取消订阅函数",
      "当前值",
      "一个 Promise",
      "存储本身"
    ],
    "correctIndex": 0,
    "explanation": "返回取消订阅函数能让使用方（以及 `$` 自动订阅）干净地解除订阅；省略它则会破坏清理。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "存储如何与期望可观察对象的框架互操作？",
    "options": [
      "它们无法互操作——仅限 Svelte",
      "任何带有 `subscribe` 的对象都可以，Svelte 存储也能在任何符合该契约的地方被使用",
      "仅通过 fetch",
      "仅通过 `$state`"
    ],
    "correctIndex": 1,
    "explanation": "鸭子类型的 subscribe 契约就是互操作的接缝：暴露 `[Symbol.observable]` 风格存储的库与 Svelte 的 `$` 前缀都遵循它。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Svelte 存储的启动与停止生命周期是怎样的？",
    "options": [
      "启动在创建时运行，停止在导入被删除时运行",
      "两者在每次 `set` 时都会运行",
      "启动在第一个订阅者出现时运行；停止在最后一个订阅者离开时运行",
      "它们仅存在于编译期"
    ],
    "correctIndex": 2,
    "explanation": "存储会为第一个订阅者惰性启动（例如建立订阅或定时器），并在订阅者数量归零时通过停止进行清理。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "在 SSR 中，为什么存储模块必须谨慎对待其导入位置？",
    "options": [
      "存储无法在服务端运行",
      "编译器使存储仅限客户端",
      "SSR 禁止订阅",
      "模块级存储在服务端会在请求之间共享，存在跨用户泄漏的风险"
    ],
    "correctIndex": 3,
    "explanation": "服务端模块状态会在请求之间持续存在，因此每请求的数据应放在 `load` 或局部变量中，而不是共享的模块存储里——这是一个典型的 SSR 陷阱。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "server-side-rendering"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "在旧式组件中，`$store` 会被编译成什么？",
    "options": [
      "一个响应式声明，通过存储的 subscribe 方法订阅，并在销毁时取消订阅",
      "一个属性",
      "一个 CSS 变量",
      "什么都不是——它只是注释"
    ],
    "correctIndex": 0,
    "explanation": "`$` 前缀是编译器语法：它会生成订阅与变化时重新订阅的记录逻辑，使读取 `$store` 的标记始终保持最新。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "compiler"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "以下哪一项不属于最小存储契约？",
    "options": [
      "`subscribe(run)`",
      "每个存储上的 `set(value)`",
      "返回取消订阅函数",
      "在变化时通知订阅者"
    ],
    "correctIndex": 1,
    "explanation": "`set` 是可写存储特有的；只读与派生存储会有意省略它，使使用方无法写入。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "`readable(value, start)` 会创建什么？",
    "options": [
      "一个可写存储",
      "一个派生存储",
      "一个只读存储，只暴露 `subscribe`，用于内部变化的值（例如时间/时钟）",
      "一个 Promise 存储"
    ],
    "correctIndex": 2,
    "explanation": "`readable` 隐藏了 `set`：只有 `start(set)` 回调（在首次订阅时运行）能改变值，适合建模时钟/传感器之类的数据源。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "只读存储的 `start` 函数应返回什么？",
    "options": [
      "初始值",
      "一个 Promise",
      "什么都不返回——清理是自动的",
      "一个停止函数，在订阅者离开时执行清理（例如清除其定时器）"
    ],
    "correctIndex": 3,
    "explanation": "`start` 返回一个函数即注册了清理逻辑：当最后一个订阅者取消订阅时，Svelte 会调用它，停止定时器/监听器。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "为什么把时钟暴露为 `readable` 而不是 `writable`？",
    "options": [
      "使用方不应能设置时间——只暴露了 `subscribe`",
      "可写存储无法保存数字",
      "只读存储更快",
      "可写存储需要 `$state`"
    ],
    "correctIndex": 0,
    "explanation": "只读性是一条 API 边界：组件可以对时间做出反应，但不能（意外地）通过 `set` 覆盖它。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "只读存储的 start 回调何时运行？",
    "options": [
      "总是在导入时",
      "当第一个订阅者订阅时（以及订阅者归零之后再次运行）",
      "每次 `get` 时",
      "仅在服务端"
    ],
    "correctIndex": 1,
    "explanation": "惰性启动意味着无人观察的只读存储不做任何工作——在真正有订阅之前不会有定时器计时。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "在任何一次更新之前，`readable(0, ...)` 给订阅者什么初始值？",
    "options": [
      "`undefined`",
      "一个错误",
      "`0`——订阅时交付的就是提供的初始值",
      "start 回调的返回值"
    ],
    "correctIndex": 2,
    "explanation": "订阅者会立即收到初始值，之后通过传给 `start` 的 `set` 函数收到更新。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "`readable` 与一个你从不调用其 `set` 的可写存储有何不同？",
    "options": [
      "只读存储不能用 `$` 订阅",
      "可写存储同步更新，只读存储异步更新",
      "只读存储仅用于 SSR",
      "运行时没有区别——区别只在暴露的 API（没有 `set`/`update`）"
    ],
    "correctIndex": 3,
    "explanation": "区别在于公开接口：只读存储不提供 `set`/`update`，把一种约定（“不要调用它”）变成类型/API 层面的保证。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "用 `readable` 包装浏览器 API 的典型用途是什么？",
    "options": [
      "把 `prefers-color-scheme`/在线状态暴露为可订阅的值，由媒体查询监听器更新",
      "存储表单字段值",
      "路由",
      "CSS 变量"
    ],
    "correctIndex": 0,
    "explanation": "外部事件源天然适合映射到只读存储：`start` 挂载监听器并在变化时 `set`；stop 则移除它们。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "如果只读存储的 start 从不调用 `set` 会怎样？",
    "options": [
      "订阅者会永远等待第一个值",
      "订阅者会无限期保留初始值",
      "存储会抛出异常",
      "它会自动取消订阅"
    ],
    "correctIndex": 1,
    "explanation": "`set` 是唯一的更新通道；如果不调用，只读存储就停留在初始值。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "能否从可写存储派生出一个只读存储来隐藏其设置函数？",
    "options": [
      "不能",
      "只能用 `$effect`",
      "可以——`derived(writable, …)` 或通过 `readable` 模式重新暴露，是常见的只读门面",
      "只能在 `$lib` 中"
    ],
    "correctIndex": 2,
    "explanation": "发布/订阅分离的做法是：对外暴露派生/只读视图，而把可写存储保持为所属模块私有。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "derived-stores"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "对于 `matchMedia` 数据源，只读存储的 stop 函数应执行什么清理？",
    "options": [
      "把值重置为 `null`",
      "取消订阅所有存储",
      "重新加载页面",
      "对 start 中添加的变更监听器调用 `removeEventListener`"
    ],
    "correctIndex": 3,
    "explanation": "对称清理——`start` 挂载了什么，stop 就移除什么——可避免最后一个组件取消订阅时监听器泄漏。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "除了 `subscribe`，可写存储还暴露哪些方法？",
    "options": [
      "`set(value)` 和 `update(fn)`",
      "`push` 和 `pop`",
      "仅 `emit`",
      "`read` 和 `write`"
    ],
    "correctIndex": 0,
    "explanation": "`writable` 增加了 `set`（替换值）和 `update`（变换当前值），并在值并非 `safe_not_equal` 时通知订阅者。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "可写存储何时在 `set` 时通知订阅者？",
    "options": [
      "总是通知，即使原始值相同",
      "当新值与旧值不满足 `safe_not_equal` 时（按引用/不等规则判定为已改变）",
      "仅在下一轮更新",
      "仅当有组件用 `$` 监听时"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 使用安全不等检查：相同的原始值会跳过通知，而对象/函数/数组被视为可能已改变。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "`store.update(v => v + 1)` 逐步做了什么？",
    "options": [
      "就地修改值而不通知",
      "创建一个新存储",
      "读取当前值，应用函数，设置结果（遵循通知规则）",
      "永久订阅"
    ],
    "correctIndex": 2,
    "explanation": "`update` 就是 `set(fn(get_current))`：便于做变换，而且仍然经过相等/通知逻辑。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "为什么在可写存储中修改对象而不调用 `set` 无法更新 UI？",
    "options": [
      "编译器禁止修改",
      "存储中的对象必须经过 `$state` 代理",
      "存储被冻结了",
      "订阅者只在 `set`/`update` 时被通知，而且安全不等检查甚至可能跳过同引用的设置"
    ],
    "correctIndex": 3,
    "explanation": "存储是基于赋值的通知，而不是基于代理：修改后用同一引用设置会被当作“相等”而跳过，因此应传入新对象，或使用返回新值的 `update`。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "不带参数的 `writable()` 初始值是什么形式？",
    "options": [
      "`undefined`",
      "强制为 `null`",
      "空对象",
      "一个错误"
    ],
    "correctIndex": 0,
    "explanation": "初始值是可选的；省略时存储从 `undefined` 开始，直到第一次 `set`。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "可写存储如何支持自定义的 start/stop 生命周期？",
    "options": [
      "只能通过 `$effect`",
      "通过第二个参数 `start(set, update)` 返回一个可选的 stop 函数",
      "无法支持",
      "通过创建它的组件中的 `onMount`"
    ],
    "correctIndex": 1,
    "explanation": "`writable(value, start)` 与只读存储类似：start 在首次订阅时运行，并可返回针对最后一次取消订阅的清理函数。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "readable-stores"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "`update` 修改对象后返回同一对象标识，常见的问题是什么？",
    "options": [
      "没有问题——修改总会通知",
      "TypeScript 会拒绝",
      "订阅者可能收不到通知，因为引用比较相等",
      "它会创建一个派生存储"
    ],
    "correctIndex": 2,
    "explanation": "因为对象相等是基于引用的，`update(o => { o.x = 1; return o; })` 可能被吞掉；应在存储中返回新对象（`{...o, x: 1}`）以保证通知。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "在 runes 模式下，什么取代了模块级可写存储来实现共享状态？",
    "options": [
      "无法共享任何东西",
      "仅上下文",
      "组件中的全局 `let`",
      "一个导出 `$state` 的 `.svelte.ts` 模块（通常放在类里），由组件直接读取"
    ],
    "correctIndex": 3,
    "explanation": "模块级 `$state` 无需订阅管线就能提供共享响应性——这是单例可写存储的现代等价物。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "state-runes"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "何时需要手动订阅（而不是用 `$store`）？",
    "options": [
      "在模块/非组件代码、副作用中，或需要显式拿到取消订阅句柄时",
      "在 Svelte 5 中从不需要",
      "仅在服务端",
      "仅对只读存储"
    ],
    "correctIndex": 0,
    "explanation": "在组件标记之外没有 `$` 自动订阅，因此代码需要调用 `subscribe`（或一次性读取用 `get`）并自行管理清理。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "用相同的原始值两次调用 `set` 会对订阅者怎样？",
    "options": [
      "通知两次",
      "第二次调用对通知而言是空操作（安全相等）",
      "抛出异常",
      "取消他们的订阅"
    ],
    "correctIndex": 1,
    "explanation": "相同的原始值会短路通知，避免在把存储设为它已有的值时发生多余的重渲染。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "performance"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "`derived(source, fn)` 会创建什么？",
    "options": [
      "一个可写存储",
      "一个 Promise",
      "一个只读存储，其值由一个或多个源存储计算得出",
      "一个组件"
    ],
    "correctIndex": 2,
    "explanation": "`derived` 订阅其源，并在源变化时重新计算/重新发布，对使用方只暴露 `subscribe`。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "派生回调的单参数形式有哪些签名？",
    "options": [
      "`(set, update)`",
      "`(subscribe) => unsubscribe`",
      "`(value, store) => ...` 仅此而已",
      "`(value) => newValue`，接收源的快照"
    ],
    "correctIndex": 3,
    "explanation": "常见形式 `derived($src, v => ...)` 在源每次变化时发布返回值；其他重载使用 `set` 回调来进行异步/多步计算。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "`derived` 能否接收多个源存储？",
    "options": [
      "可以——传入存储数组；回调接收它们的值数组",
      "不能——只能一个",
      "只能通过嵌套派生存储",
      "最多只能两个"
    ],
    "correctIndex": 0,
    "explanation": "`derived([a, b], ([av, bv]) => ...)` 在任一列出的源变化时重新计算，在存储模式下等价于多依赖的 `$derived`。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "派生存储何时订阅其源？",
    "options": [
      "创建时立即订阅，永久保持",
      "在有订阅者时惰性订阅；当自身订阅数归零时向上游取消订阅",
      "仅在服务端",
      "仅在调用 `get` 时"
    ],
    "correctIndex": 1,
    "explanation": "派生存储是惰性的：在下游有人订阅之前，不会发生上游订阅（或重新计算）。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "performance"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "为什么把状态暴露为 `derived` 而不是可写存储本身？",
    "options": [
      "派生存储在幕后是可写的",
      "派生值总是同步重新计算",
      "为了发布计算得到的/只读视图（例如过滤后的列表、总计）而不暴露设置函数",
      "可写存储无法被导入"
    ],
    "correctIndex": 2,
    "explanation": "派生的门面强制单向流动：源由所有者写入，外部世界只观察计算后的视图。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "对于简单的派生存储，runes 的替代方案是什么？",
    "options": [
      "`$effect`",
      "`readable`",
      "带手动同步的可写存储",
      "由 `$state` 计算出的 `$derived`"
    ],
    "correctIndex": 3,
    "explanation": "在 runes 模式下，同样的计算就是一个 `$derived` 表达式/值——无需存储管线即可惰性、缓存并追踪依赖。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "derived-runes"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "回调形式 `derived(src, ($v, set) => { ... })` 实现了返回值形式所不具备的什么能力？",
    "options": [
      "异步/多步发布：准备好时调用 `set`，并返回清理函数",
      "没有；两者完全相同",
      "双向绑定",
      "SSR 安全性"
    ],
    "correctIndex": 0,
    "explanation": "`set` 回调重载支持异步派生（先获取再发布），并可为进行中的工作返回清理逻辑。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "当派生计算返回相等的原始值时，下游会发生什么？",
    "options": [
      "订阅者仍被强制重新运行",
      "安全相等可能跳过下游通知，避免级联",
      "源会取消订阅",
      "抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "派生存储通过同样的相等关卡发布，因此未变的结果（例如相同的布尔值）不会让下游订阅者无谓地变动。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "当源列表本身被替换时，哪种模式能让派生的总计保持同步？",
    "options": [
      "用 `setInterval` 轮询",
      "启动时用 `get` 读取一次",
      "通过 `derived(list, $list => $list.reduce(...))` 订阅——替换会通知订阅者",
      "修改数组并用同一引用调用 `set`"
    ],
    "correctIndex": 2,
    "explanation": "替换会发布新引用，派生存储重新计算，使用方随之更新——这正是存储所基于的赋值式响应性。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "派生存储能否用在另一个 `derived` 的源一侧？",
    "options": [
      "不能——源必须是可写的",
      "只能带 `$` 前缀",
      "只能在组件中",
      "可以——派生存储可以链式组合，每个都惰性订阅上游"
    ],
    "correctIndex": 3,
    "explanation": "任何带有 `subscribe` 的东西都可以作为源，因此像 `derived(derived(a, …), …)` 这样的链会在存储之上构建计算图。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "`setContext`/`getContext`（来自 `svelte`）有什么作用？",
    "options": [
      "按键沿组件树向下传递数据，无需逐层传递属性，作用域限于后代组件",
      "把状态持久化到 localStorage",
      "自动创建一个存储",
      "替换 DOM 树"
    ],
    "correctIndex": 0,
    "explanation": "上下文是每棵组件树各一份的映射表：祖先调用 `setContext(key, value)` 设置的值，可以在组件初始化期间由后代通过 `getContext(key)` 取回。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "`getContext` 必须在什么时候调用？",
    "options": [
      "任何时候都可以，甚至在事件处理函数中",
      "在组件初始化期间同步调用（实例脚本的顶层）",
      "只能在 `$effect` 中",
      "在 `<script module>` 中"
    ],
    "correctIndex": 1,
    "explanation": "`getContext` 读取当前组件的上下文映射表，而该表只在初始化期间存在；之后再调用（在事件处理函数或副作用中）就没有所属组件，因而会失败。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "在有类型的代码中，推荐为上下文使用什么类型的键？",
    "options": [
      "只能是字符串",
      "只能是数字",
      "任意值；符号或唯一对象可以充当不会冲突且有类型的键",
      "只能是组件引用"
    ],
    "correctIndex": 2,
    "explanation": "上下文的键就是 `Map` 的键：模块作用域的 `Symbol()` 或对象既能避免不同库之间的冲突，又提供了一个挂载值类型的位置。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "svelte-typescript"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "如果后代用与祖先相同的键调用 `setContext`，谁会看到什么？",
    "options": [
      "祖先的值会在所有地方被覆盖",
      "遇到重复的键会抛出错误",
      "上下文是全局的，所以所有人都会看到最后设置的值",
      "该组件的后代看到更近的那份值；兄弟组件和祖先不受影响"
    ],
    "correctIndex": 3,
    "explanation": "上下文沿组件树以复制/原型方式继承：遮蔽某个键只影响对应的子树，嵌套的提供者正是通过这种方式覆盖主题设置。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "在符文模式下，如何让上下文的值具备响应式？",
    "options": [
      "把 `$state` 或响应式类（或存储）放进上下文，并在后代中读取它",
      "反复调用 `setContext`",
      "对于普通对象，上下文会自动具备响应式",
      "只能通过 `bind:`"
    ],
    "correctIndex": 0,
    "explanation": "上下文只负责传递引用；响应式来自你放进去的东西——`$state` 对象或类实例（或旧式存储）会自然地更新后代。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "`hasContext(key)` 检查什么？",
    "options": [
      "localStorage 中是否存在任意值",
      "当前组件继承的上下文中是否包含该键",
      "DOM 中是否存在该元素",
      "存储是否可写"
    ],
    "correctIndex": 1,
    "explanation": "`hasContext` 让可选的提供者能被优雅地探测，因此当没有祖先设置该键时，后代可以回退到默认值。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "哪些组件能访问父组件中由 `setContext` 设置的值？",
    "options": [
      "只有直接子组件",
      "祖先的兄弟组件",
      "所有后代（子组件、孙组件……）在其初始化期间",
      "设置之后父组件自身"
    ],
    "correctIndex": 2,
    "explanation": "继承严格向下流动：提供者之下的整棵子树都能取回该值，而祖先和兄弟组件则不行。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "除了主题之外，上下文还有哪些典型用途？",
    "options": [
      "仅路由表",
      "CSS-in-JS 类名",
      "服务器会话",
      "向整棵子树提供 API 客户端、表单状态或向导步骤数据"
    ],
    "correctIndex": 3,
    "explanation": "任何由子树共享的环境能力——客户端、导航、多步表单状态——用上下文都比通过中间层逐级传递属性更合适。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "为什么修改存放在上下文中的普通对象本身并不具备响应式？",
    "options": [
      "上下文只负责传输；若没有用 `$state`/存储包装，读取不会追踪修改",
      "上下文会冻结值",
      "后代按值复制",
      "上下文的值只能是字符串"
    ],
    "correctIndex": 0,
    "explanation": "普通对象作为上下文值时只是静态引用；如果希望后代做出响应，应在设置上下文之前用 `$state`（或存储）包装状态。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "reactivity"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "上下文与模块级单例导出有什么区别？",
    "options": [
      "两者完全相同",
      "上下文按组件树/实例隔离作用域（多实例安全且 SSR 隔离），而模块导出在整个进程内共享",
      "上下文只在服务器上有效",
      "模块导出不能保存函数"
    ],
    "correctIndex": 1,
    "explanation": "按树隔离作用域正是关键所在：两次挂载（或两个 SSR 请求）各自拥有自己的上下文值，这与共享的模块状态不同。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "server-side-rendering"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Svelte 5 中的“符文”到底是什么？",
    "options": [
      "编译器添加的 CSS 类",
      "HTML 属性",
      "编译器识别的函数（`$state`、`$props`、`$derived`、`$effect` 等），它们让代码进入响应式",
      "构建插件"
    ],
    "correctIndex": 2,
    "explanation": "符文与其说是运行时库的 API，不如说是编译器的魔法：编译器识别以 `$` 开头的调用，并把它们改写成信号/副作用的接线。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "符文需要导入吗？",
    "options": [
      "需要——`import { $state } from 'svelte'`",
      "只有 `$effect` 需要导入",
      "通过 Vite 插件的导入",
      "不需要——它们是 `.svelte`/`.svelte.ts` 文件中由编译器识别的全局量"
    ],
    "correctIndex": 3,
    "explanation": "在启用符文的文件中，Svelte 编译器按语法识别符文；使用 `$state` 等并不需要导入任何东西。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "符文在哪些文件中会被识别？",
    "options": [
      "`.svelte` 文件以及 `.svelte.js`/`.svelte.ts` 模块",
      "任何 `.js` 文件都会自动识别",
      "只有 `.ts` 文件",
      "在 `<style>` 块内"
    ],
    "correctIndex": 0,
    "explanation": "编译器会特殊对待 `.svelte` 组件和符文模块（`.svelte.*`）；普通的 `.js` 并没有 `$state` 魔法。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "components"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "`$state` 用在普通的 `.ts` 文件（而非 `.svelte.ts`）中会怎样？",
    "options": [
      "效果完全相同",
      "它会被当作普通标识符/导致错误——不会接入响应式",
      "打包器会自动转换它",
      "它会变成 CSS 变量"
    ],
    "correctIndex": 1,
    "explanation": "符文的识别取决于文件类型：需要 `$state` 且被多个组件共享的辅助代码，必须放在 `.svelte.ts` 模块中。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "svelte-typescript"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "哪一对符文最直接地取代了旧式的“属性向下、事件向上”手动接线？",
    "options": [
      "`$state` + `$effect`",
      "`$derived` + `$inspect`",
      "`$props`（含 `$bindable`）+ 回调属性",
      "`$effect.root` + `untrack`"
    ],
    "correctIndex": 2,
    "explanation": "`$props` 接收输入（可选地可绑定），回调属性则向上发出事件——这正是文档所述的符文数据流核心。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "props"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "`$inspect` 有什么用途？",
    "options": [
      "生产环境遥测",
      "类型检查",
      "DOM 查询",
      "在开发期间深度记录响应式值（类似响应式的 `console.log`）"
    ],
    "correctIndex": 3,
    "explanation": "`$inspect(value)` 会在值变化时记录该（深度响应式的）值——这是一个调试用符文，在生产构建中会被移除。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "devtools"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "为什么说符文是“编译器魔法”而不是一个库？",
    "options": [
      "它们在编译期通过把你的 `$` 调用转换为信号/副作用的接线来实现",
      "它们使用浏览器扩展",
      "它们是用 WebAssembly 编写的",
      "它们需要 Babel 插件"
    ],
    "correctIndex": 0,
    "explanation": "编译器会把符文调用改写成响应式原语，这就是符文只在其作为 Svelte/符文模块处理的文件中才有效的原因。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "组件可以混用符文和旧式的 `$:` 响应式吗？",
    "options": [
      "可以在同一个组件中随意混用",
      "不可以——组件要么处于符文模式，要么处于旧式模式（使用任意符文就会切换）",
      "只有在不使用 `$props` 时才行",
      "只在 SvelteKit 路由中可行"
    ],
    "correctIndex": 1,
    "explanation": "模式是按组件划分的：只要使用任意符文，组件就进入符文语义，此时普通的 `let` 不再是响应式的，`$:` 也不再是模型。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactive-statements"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "`$effect.root(...)` 提供了什么？",
    "options": [
      "服务器入口点",
      "根 CSS 类",
      "一个可在组件之外使用（例如在 `.svelte.ts` 的类/模块中）并需手动释放的副作用作用域",
      "路由守卫"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.root` 会创建一个独立的响应式根，使副作用能在模块/类中运行，并返回一个必须由所有者调用的清理函数。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "关于符文与 SSR，以下哪项说法是正确的？",
    "options": [
      "符文仅限客户端；SSR 组件不能使用",
      "SSR 会禁用 `$derived`",
      "符文需要水合才能编译",
      "符文在 SSR 中同样有效；服务端渲染使用相同的响应式声明，只是副作用的触发方式不同"
    ],
    "correctIndex": 3,
    "explanation": "符文模式是服务端和客户端渲染通用的现行模型；只是副作用在 SSR 期间不会像在挂载时那样运行。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "对于对象参数，`$state` 返回什么？",
    "options": [
      "包裹该对象的深度响应式代理（普通对象/数组/类实例都会被代理化）",
      "原样返回同一个对象",
      "一份冻结的副本",
      "一个存储"
    ],
    "correctIndex": 0,
    "explanation": "`$state(obj)` 会代理对象，使嵌套的读取/写入能够追踪/通知，而原始值则变成由信号支撑的变量。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "对于数组，什么时候 `$state.raw` 比 `$state` 更合适？",
    "options": [
      "从不——`.raw` 已弃用",
      "当不需要深度追踪修改、只需在重新赋值时触发更新时（例如大型/外部数据）",
      "默认情况下适用于所有数组",
      "只在服务器上"
    ],
    "correctIndex": 1,
    "explanation": "`$state.raw` 只让重新赋值具备响应式，从而避免为那些按不可变方式处理或由别处管理的值承担代理开销。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "`$state.snapshot(proxy)` 会产生什么？",
    "options": [
      "实时的代理视图",
      "一个存储",
      "当前值的一份去代理的普通深拷贝，与响应式脱钩",
      "对象的类原型"
    ],
    "correctIndex": 2,
    "explanation": "快照会把代理剥离为普通数据——在把状态发送给 API、持久化存储或 `structuredClone` 之类的边界之前，这一步必不可少。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "`$state` 如何处理带有方法的类实例？",
    "options": [
      "方法会失效",
      "实例会被转换为普通对象",
      "只有静态字段具备响应式",
      "自有可枚举属性会变为响应式；方法仍然可用，并能读写被追踪的字段"
    ],
    "correctIndex": 3,
    "explanation": "被代理的类实例会保留其原型/方法，同时字段访问会被追踪，从而使响应式类可以直接用作组件状态。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "在组件之间共享 `$state` 的正确做法是什么？",
    "options": [
      "`$state` 应声明在 `.svelte.ts` 模块中（通常从类实例导出），然后导入使用",
      "从组件文件导出一个 `let`",
      "使用 `window` 全局量",
      "每次渲染都通过属性复制值"
    ],
    "correctIndex": 0,
    "explanation": "响应式模块是符文时代的单例：在各处导入同一个 `$state` 绑定，就共享同一个响应式来源。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "context"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "把 `$state` 原始值重新赋为相同的值，会通知依赖方吗？",
    "options": [
      "总是会",
      "不会——相同值的写入会被跳过（安全相等）",
      "只在客户端",
      "只对数字"
    ],
    "correctIndex": 1,
    "explanation": "与存储一样，写入相等的原始值不会把依赖方标记为脏，从而避免无谓的副作用重跑。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "嵌套的 `$state` 代理在 `structuredClone` 中会怎样？",
    "options": [
      "它们作为代理可以正常克隆",
      "`structuredClone` 会自动解包它们",
      "代理无法被克隆——先用 `$state.snapshot` 生成快照",
      "只在开发环境抛错"
    ],
    "correctIndex": 2,
    "explanation": "原生克隆/序列化无法处理代理，因此在进行结构化克隆、把 JSON 写入存储或使用 postMessage 之前，需要显式地做一次快照。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "如何从属性初始化 `$state`，使本地修改不会与属性更新冲突？",
    "options": [
      "`let local = $state(prop)`，之后再也不碰该属性——它只快照一次，后续属性变化不会同步",
      "用 `$effect` 把每次属性变化复制到本地状态",
      "改为把该属性声明为 `$bindable`",
      "用 `$derived` 包裹属性得到只读镜像；可编辑的本地副本则需要显式的同步逻辑"
    ],
    "correctIndex": 3,
    "explanation": "`$state(prop)` 只捕获初始值。可编辑镜像是一种反模式，除非你有意同步（用副作用）或把属性设为可绑定——只读镜像应当使用 `$derived`。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "props"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "`let items = $state([])` 能实现什么而普通的 `let items = []` 不能？",
    "options": [
      "在标记的事件处理中 `items.push(...)` 会响应式地新增行，因为该数组被代理了",
      "自动排序",
      "JSON 持久化",
      "服务端渲染"
    ],
    "correctIndex": 0,
    "explanation": "被代理的数组会追踪对 length/index 的读取，因此 push/splice 无需重新赋值就能更新 `{#each}` 和派生值。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "什么时候类字段上的 `$state` 才是正确选择？",
    "options": [
      "从不——字段不能具备响应式",
      "在建模可复用的响应式对象（计时器、购物车、玩家）并通过其实例在组件间共享时",
      "只适用于原始值",
      "只在 SSR 期间"
    ],
    "correctIndex": 1,
    "explanation": "响应式类把状态和行为封装在 `.svelte.ts` 模块中；组件持有一个实例，模板中的读取仍会被追踪。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "`$derived` 表达式会追踪哪些依赖集合？",
    "options": [
      "只有用 `$state` 声明的变量",
      "数组参数中列出的变量",
      "在其求值期间同步读取的每个响应式值（属性、状态或其他派生值）",
      "始终是所有属性"
    ],
    "correctIndex": 2,
    "explanation": "追踪是动态的：派生值计算时读取到的任何信号都会成为它的依赖，直到下一次重新计算。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "`$derived` 可以依赖另一个 `$derived` 吗（链式依赖）？",
    "options": [
      "不可以——只能依赖 `$state` 来源",
      "只允许两层深度",
      "只能通过 `$effect`",
      "可以——派生值会形成链/图，并惰性地重新计算下游"
    ],
    "correctIndex": 3,
    "explanation": "派生值依赖派生值是正常的信号图用法：根值变化会让整条链变脏，读取时会沿链拉取最新值。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "`$derived.by(fn)` 相比 `$derived(expr)` 多了什么？",
    "options": [
      "为多语句/循环计算提供函数体，并保持相同的惰性/缓存语义",
      "没有任何区别",
      "自动执行 `$effect`",
      "双向绑定"
    ],
    "correctIndex": 0,
    "explanation": "`$derived.by` 是为需要语句（累加、分支）而非单个表达式的计算而存在的。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "`$derived` 的值可以被写入（重新赋值）吗？",
    "options": [
      "可以，和 `$state` 一样",
      "不可以——派生值是只读的计算值；应改为给底层状态赋值",
      "只有在使用 `$bindable` 时",
      "只在副作用中"
    ],
    "correctIndex": 1,
    "explanation": "派生值是纯粹的投影：写入它会与其重新计算相冲突，因此编译器/运行时将其视为只读。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "如果依赖变化后没有人读取派生值，它会在什么时候重新计算？",
    "options": [
      "总是立即重新计算",
      "无论如何都在下一个动画帧",
      "直到被读取（或依赖它的副作用需要它）才计算——惰性正是其目的",
      "只在卸载时"
    ],
    "correctIndex": 2,
    "explanation": "拉取式求值意味着未被读取的派生值在失效后不产生开销；它们只在需要时重新计算。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "如果 `$derived.by` 回调写入了它自己读取的 `$state`，会出现什么问题？",
    "options": [
      "没问题——写入会被忽略",
      "TypeScript 禁止在派生值中进行任何写入",
      "它会变成 `$state.raw`",
      "可能形成循环：写入使派生值/副作用变脏，重新计算后又再次写入"
    ],
    "correctIndex": 3,
    "explanation": "派生值必须是其输入的纯函数；带副作用的写入会造成反馈循环（编译器可能对写入状态的行为发出警告或报错）。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "`untrack` 如何改变派生值的依赖？",
    "options": [
      "`untrack(...)` 内部的读取不会被记录为该派生值的依赖",
      "它把所有读取都添加为依赖",
      "它会禁用派生值",
      "它让派生值变为急切计算"
    ],
    "correctIndex": 0,
    "explanation": "把读取包在 `untrack` 中，可以让派生值窥视某个值（初始值/默认值）而不订阅其未来的变化。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "派生图中的“菱形依赖”问题是什么，信号又如何避免故障状态？",
    "options": [
      "菱形只是 CSS 图形",
      "到达同一个值的两条路径会导致不一致的中间读取；信号图按拓扑顺序传播，从而避免故障状态",
      "它们只会造成重复的 DOM 节点",
      "信号无法形成菱形"
    ],
    "correctIndex": 1,
    "explanation": "当 A 同时供给 B 和 C，而 B、C 又都供给 D 时，朴素的推送系统可能暴露出新旧混合的值；Svelte 的推-拉式信号会在副作用运行之前一致地稳定下来。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "`$derived` 回调必须是同步的吗？",
    "options": [
      "不必——它们可以使用 await",
      "只有使用 `.by` 时",
      "是的——派生值是同步计算；异步工作应放在副作用/Promise 状态中",
      "只在客户端"
    ],
    "correctIndex": 2,
    "explanation": "派生值会立即返回一个值；异步结果需要由副作用写入 `$state`（或使用 await 块），而不是异步派生值。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "在同一轮更新中两次读取派生值时，缓存意味着什么？",
    "options": [
      "它会重新计算两次",
      "第二次返回 `undefined`",
      "缓存只适用于属性",
      "第二次读取返回第一次计算时记忆化的结果"
    ],
    "correctIndex": 3,
    "explanation": "按脏周期进行记忆化，意味着一次计算即可服务所有读取者，直到某个依赖真正发生变化。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "在已挂载的组件中，`$effect` 第一次何时运行？",
    "options": [
      "在挂载之后、初次 DOM/副作用设置完成时（不在初次渲染期间）",
      "在 SSR 期间",
      "从不自动运行",
      "只在第一次点击之后"
    ],
    "correctIndex": 0,
    "explanation": "`$effect` 在客户端组件挂载后运行；在服务器上副作用不会运行，这就是为什么仅限浏览器的工作应放在那里或 action 中。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "从 `$effect` 返回一个函数有什么作用？",
    "options": [
      "返回副作用的值",
      "注册清理函数，在下一次副作用运行前以及卸载时执行",
      "让副作用变为异步",
      "取消订阅组件"
    ],
    "correctIndex": 1,
    "explanation": "返回的函数用于拆卸：在重复运行之间以及销毁时执行，因此每次运行创建的定时器/监听器/订阅都能被释放。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "`$effect.pre` 与普通 `$effect` 有什么区别？",
    "options": [
      "`.pre` 在服务器上运行",
      "`.pre` 只用于属性",
      "`.pre` 在 DOM 更新之前运行（与状态变化同步），普通 `$effect` 在 DOM 更新之后运行",
      "普通 `$effect` 从不运行"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.pre` 在 DOM 刷新之前执行，用于测量/记录更新前的状态；普通副作用观察的是更新后的世界。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "`$effect.tracking()` 报告什么？",
    "options": [
      "存在多少个副作用",
      "组件的 DOM 节点",
      "追踪是否永久全局启用",
      "代码当前是否位于被追踪的作用域内（副作用/派生值/SSR 渲染上下文）"
    ],
    "correctIndex": 3,
    "explanation": "它回答“我现在是否正在被追踪？”——用于在库代码中决定是否使用 `untrack` 或有条件地订阅。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "为什么副作用应避免写入它同时读取的状态？",
    "options": [
      "除非用相等判断/条件加以防护，否则会造成失控的循环（读取 → 写入 → 变脏 → 重跑 → 写入……）",
      "它们根本无法写入状态",
      "编译器规定副作用是只读的",
      "写入会被静默丢弃"
    ],
    "correctIndex": 0,
    "explanation": "自我触发的副作用是经典的循环缺陷；可用条件防护、对写入侧的读取使用 `untrack`，或把逻辑移到 `$derived`/事件处理器中。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "在组件之外，`$effect.root(fn)` 的用途是什么？",
    "options": [
      "渲染根路由",
      "创建一个独立的响应式作用域，其副作用会一直运行，直到调用返回的拆卸函数",
      "在组件中替代 `onMount`",
      "水合 SSR 生成的 HTML"
    ],
    "correctIndex": 1,
    "explanation": "需要副作用的模块/类代码（同步状态容器、监视状态）会把它们包在一个根中，并自行负责销毁。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "runes"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "`$effect` 的依赖是如何确定的？",
    "options": [
      "通过依赖数组参数",
      "组件中的每个 `$state`",
      "动态确定：副作用执行期间同步读取的信号",
      "只有属性"
    ],
    "correctIndex": 2,
    "explanation": "和派生值一样，副作用每次运行时都会追踪发生的读取——条件性读取会条件性订阅，无需数组。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "在副作用中使用 `untrack(() => someState)` 能达到什么效果？",
    "options": [
      "让副作用取消对所有内容的订阅",
      "暂停组件",
      "删除状态",
      "读取当前值，同时不让未来的变化重跑此副作用"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` 只是窥视：副作用可以在运行时使用最新值，而不把它计入触发因素。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "什么时候 `$effect` 是错误的工具，而 `$derived` 才是正确的？",
    "options": [
      "任何由状态计算一个值的情况（纯变换）",
      "发起 fetch 请求时",
      "绘制后测量 DOM 时",
      "记录日志时"
    ],
    "correctIndex": 0,
    "explanation": "副作用用于真正的副作用（外部同步、日志、订阅）；派生一个值是 `$derived` 的职责——用副作用复制状态容易引发循环和多余周期。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "derived-runes"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "当组件卸载时，`$effect` 的订阅会怎样？",
    "options": [
      "它们会一直存在到页面刷新",
      "清理函数会执行，副作用被自动销毁",
      "副作用会变成全局的",
      "只有 `.pre` 副作用会被销毁"
    ],
    "correctIndex": 1,
    "explanation": "组件拥有的副作用以组件生命周期为界：卸载时会执行其清理函数并停止重跑。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "`onMount` 在时机上保证了什么？",
    "options": [
      "它在 SSR 期间、渲染之前运行",
      "它在属性求值之前运行",
      "回调在组件首次渲染到 DOM 之后运行（仅客户端）",
      "它在每次更新时运行"
    ],
    "correctIndex": 2,
    "explanation": "`onMount` 在客户端初次插入 DOM 后触发一次，因此在那里进行 DOM 测量/聚焦和使用浏览器 API 是安全的（服务器上则不行）。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "`onMount` 可以返回什么？",
    "options": [
      "一个会阻塞渲染的 Promise",
      "新的属性",
      "什么都不返回——返回值会被忽略",
      "一个在卸载时执行的清理函数"
    ],
    "correctIndex": 3,
    "explanation": "从 `onMount` 返回函数会注册在组件卸载时执行的拆卸逻辑——这是 `$effect` 清理的传统等价物。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "在 Svelte 5 中 `onDestroy` 有什么作用？",
    "options": [
      "组件卸载时运行，包括在传统组件中",
      "它是新代码清理逻辑的推荐位置（更推荐 `$effect` 返回函数）",
      "它在每次更新时运行",
      "它会阻止卸载"
    ],
    "correctIndex": 0,
    "explanation": "`onDestroy` 仍可用于拆卸；现代 runes 代码通常改为从 `$effect` 返回清理函数，这样也能处理更新之间的重跑。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "传统的 `beforeUpdate`/`afterUpdate` 相对于 DOM 变化在何时运行？",
    "options": [
      "只在挂载时",
      "`beforeUpdate` 紧接着 DOM 修补之前，`afterUpdate` 紧接着之后——两者都在每次响应式更新时运行",
      "在编译之前",
      "只在服务器上"
    ],
    "correctIndex": 1,
    "explanation": "传统的更新钩子会在每次更新时框住 DOM 修补阶段；在 runes 模式下，`$effect.pre`/`$effect` 以更细的粒度满足这些需求。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "为什么上下文/生命周期注册必须在组件初始化期间完成，而不能放在 `onMount` 中？",
    "options": [
      "函数之后就无法被调用",
      "编译器会把它们剥离",
      "`onMount` 回调在初始化阶段的注册（钩子/上下文）关闭之后才运行",
      "它们会在服务器上运行"
    ],
    "correctIndex": 2,
    "explanation": "钩子/上下文注册与正在初始化的组件绑定；到挂载时这个窗口已经关闭，因此 `getContext`/`setContext`/`onMount` 调用应放在实例脚本的顶层。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "context"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "在 runes 时代，大多数 `onMount`+清理模式被什么取代？",
    "options": [
      "始终使用 `onDestroy`",
      "`beforeUpdate`",
      "状态容器订阅",
      "返回清理函数的 `$effect`"
    ],
    "correctIndex": 3,
    "explanation": "`$effect` 兼顾挂载时的设置（它在挂载后运行）与重跑前的清理，涵盖了常见的 onMount/拆卸组合。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "`onMount` 会在服务端渲染期间运行吗？",
    "options": [
      "不会——SSR 只渲染标记而不挂载；挂载钩子仅限客户端",
      "会，在发送 HTML 之前",
      "只对岛屿架构有效",
      "只在水合时"
    ],
    "correctIndex": 0,
    "explanation": "SSR 只生成 HTML 字符串，没有 DOM 生命周期，因此 `onMount`（以及 `$effect`）中的浏览器工作必须限定在客户端/水合阶段。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "server-side-rendering"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "父组件与子组件的 `onMount` 回调之间有什么顺序保证？",
    "options": [
      "父组件先，然后子组件",
      "子组件先挂载（其 `onMount` 先运行），然后才是父组件的",
      "随机顺序",
      "只有根组件的会运行"
    ],
    "correctIndex": 1,
    "explanation": "挂载是自底向上完成的：最深的子组件先完成，然后是祖先组件——因此父组件的 `onMount` 看到的是完全挂载好的子树。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "component-composition"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "在 `onMount` 中发起 fetch 的组件应如何应对卸载竞态？",
    "options": [
      "什么都不用做——请求会自动取消",
      "卸载时重新请求",
      "在卸载后忽略/跟踪结果（使用 AbortController 或 mounted 标志），避免写入已失效的状态",
      "在请求完成前阻止卸载"
    ],
    "correctIndex": 2,
    "explanation": "卸载并不会取消 Promise；对过期的完成结果加以防护，可以避免更新已销毁的组件和浪费工作。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "tick 与生命周期有什么关系，`await tick()` 又起什么作用？",
    "options": [
      "它等待一秒钟",
      "它强制重新挂载",
      "它只在服务器上运行",
      "它等待待处理的状态/DOM 更新刷新（微任务），适合在修改状态之后、测量 DOM 之前使用"
    ],
    "correctIndex": 3,
    "explanation": "`tick()`（来自 `svelte`）会在计划中的副作用/DOM 更新之后才完成，为必须观察更新后布局的命令式代码搭起桥梁。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "Svelte action（`use:`）是什么？",
    "options": [
      "一个在元素挂载时以该元素（和参数）调用的函数，用于命令式的 DOM 行为",
      "一个 Redux action",
      "一个 CSS 动画简写",
      "一个路由处理器"
    ],
    "correctIndex": 0,
    "explanation": "action 是库所需的元素生命周期工作的逃生舱：`use:tooltip` 用节点调用你的函数，其返回的 `update`/`destroy` 钩子让它保持最新。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "action 可以返回什么？",
    "options": [
      "仅一个清理函数",
      "一个带有可选 `update(newParam)` 和 `destroy()` 方法的对象",
      "一个组件",
      "一个会阻塞挂载的 promise"
    ],
    "correctIndex": 1,
    "explanation": "`update` 在参数变化时运行；`destroy` 在卸载时运行——二者共同赋予 action 完整的响应式生命周期。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "action 的 `destroy` 何时运行？",
    "options": [
      "每次参数变化时",
      "编译时",
      "当元素被移除/卸载时",
      "从不——action 会泄漏监听器"
    ],
    "correctIndex": 2,
    "explanation": "拆卸的对称性是 action 的约定：无论初始化时附加了什么（监听器、观察器、第三方小部件），`destroy` 都会在元素移除时释放它们。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "action 如何接收变化的参数？",
    "options": [
      "通过在元素上重新调用 action",
      "仅通过 `bind:`",
      "参数只被捕获一次，永不更新",
      "运行时用新的参数值调用它返回的 `update`"
    ],
    "correctIndex": 3,
    "explanation": "`use:tip={text}` 会在参数变化时重新调用 `update`，而该参数就是 `text`，因此长期存在的命令式设置无需重新挂载即可保持同步。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "为什么要把外部点击检测封装成 action 而不是 `$effect`？",
    "options": [
      "action 直接拥有元素的生命周期（每个节点 setup/update/destroy），无需组件级的管道连接",
      "effect 无法添加监听器",
      "action 在服务器上运行",
      "effect 已被弃用"
    ],
    "correctIndex": 0,
    "explanation": "元素范围的外部行为（外部点击、观察器、第三方小部件）恰好对应 action 的生命周期。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "events"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "action 函数接收的第一个参数是什么？",
    "options": [
      "组件实例",
      "它所附加的 DOM 元素",
      "事件对象",
      "它的参数值"
    ],
    "correctIndex": 1,
    "explanation": "`function tip(node, param) {...}`——节点在前，`use:` 表达式的值在后。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "一个元素可以使用多个 action 吗？",
    "options": [
      "不能——每个元素只能有一个 `use:`",
      "仅在使用展开时",
      "可以——`use:a use:b` 各自独立生效",
      "仅在组件上"
    ],
    "correctIndex": 2,
    "explanation": "action 像独立行为一样按元素组合；每个都有自己的 update/destroy 生命周期。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "component-composition"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "action 能提供什么 `$effect` + `bind:this` 无法那么干净地做到的东西？",
    "options": [
      "服务端渲染",
      "访问私有状态",
      "CSS 作用域",
      "按元素复用、参数更新以及保证的逐元素拆卸，而无需在每个组件中暴露节点"
    ],
    "correctIndex": 3,
    "explanation": "把节点行为打包成带有生命周期钩子的可复用、参数化单元，正是 action 对手动 bind:this+effect 连接的抽象。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "bindings"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "action 会在 SSR 期间运行吗？",
    "options": [
      "不会——action 是客户端 DOM 副作用；SSR 渲染时不包含它们",
      "会——标记依赖它们",
      "仅运行 `destroy`",
      "仅在 SvelteKit 布局中"
    ],
    "correctIndex": 0,
    "explanation": "服务器上没有 DOM，因此 SSR 期间会跳过 action 的设置，并在客户端挂载后运行。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "server-side-rendering"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "如果 action 的参数为 `undefined`/禁用，它应该怎么做？",
    "options": [
      "抛出错误",
      "优雅地什么都不做（并在 `update` 中移除其副作用），以便调用方以声明式方式切换它",
      "照样挂载",
      "渲染回退标记"
    ],
    "correctIndex": 1,
    "explanation": "可切换的 action 在 setup/update 中检查参数，并在禁用时拆卸其副作用——即声明式的 use: 惯用法。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "`transition:fade` 对 `{#if}` 块中的元素做了什么？",
    "options": [
      "以 opacity 0 永久隐藏它",
      "仅应用 CSS 动画",
      "在挂载时淡入、移除时淡出，并在出场期间将其保留在 DOM 中",
      "完全跳过渲染"
    ],
    "correctIndex": 2,
    "explanation": "过渡在插入时创建入场、在移除时创建出场；出场会把实际的 DOM 移除延迟到过渡完成。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "像 `fade`/`fly`/`scale` 这样的内置过渡可以接受哪些参数？",
    "options": [
      "仅 `duration`",
      "CSS 类名",
      "仅以像素为单位的偏移",
      "诸如 `duration`、`delay` 和缓动之类的选项——以及针对方向的选项，如 fly 的 `x`/`y`"
    ],
    "correctIndex": 3,
    "explanation": "过渡函数接收一个选项对象；`fly` 额外增加 `x`/`y`，`scale` 增加起止缩放，它们都共享 duration/delay/easing。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "过渡上的 `|local` 修饰符限制了什么？",
    "options": [
      "它将过渡限制在直接拥有该元素的块上（不向祖先块冒泡）",
      "它禁用出场",
      "它使其仅在服务器端",
      "它缩短持续时间"
    ],
    "correctIndex": 0,
    "explanation": "`|local` 阻止过渡在由祖先块（而非自身块）导致插入/移除时播放，从而在嵌套列表中实现细粒度控制。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "自定义过渡函数如何传达样式？",
    "options": [
      "它必须直接操作 DOM",
      "它返回 `{ duration, css: t => ... }`（以及可选的 `tick`），按进度 `t` 求值",
      "仅通过 CSS 类",
      "它返回 HTML"
    ],
    "correctIndex": 1,
    "explanation": "自定义过渡返回 `duration` 外加一个 css(t) 插值器（t: 0→1），以及可选的用于非 CSS 工作的 `tick`——与内置过渡使用的协议相同。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "`in:`/`out:` 与 `transition:` 之间有什么区别？",
    "options": [
      "完全相同",
      "`transition:` 仅限 CSS",
      "`in:` 仅在插入时播放，`out:` 仅在移除时播放，`transition:` 则两个方向都播放但反向回放",
      "`in:`/`out:` 已弃用"
    ],
    "correctIndex": 2,
    "explanation": "方向性指令让入场和出场可以不同（滑入面板、快速淡出），而 `transition:` 在两个方向复用同一定义。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "过渡选项中的 `delay` 起什么作用？",
    "options": [
      "推迟导航",
      "增加服务器延迟",
      "自动错开带 key 的列表项（使用逐项计算的延迟）",
      "在插入/移除开始后延迟相应毫秒数再启动过渡"
    ],
    "correctIndex": 3,
    "explanation": "延迟会移动动画时间线；列表错开是通过在指令参数中计算逐项延迟（例如 `delay: i * 50`）来实现的。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "loops"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "过渡如何与 `prefers-reduced-motion` 交互？",
    "options": [
      "你应当通过媒体查询或设置来提供/防护，并避免前庭触发因素，如长距离的 fly",
      "Svelte 会为所有用户自动禁用它们",
      "在减弱动态效果下过渡会抛出错误",
      "减弱动态效果仅影响 CSS 文件"
    ],
    "correctIndex": 0,
    "explanation": "框架按定义播放过渡；尊重减弱动态效果是应用的责任（更短/更柔和或即时切换）。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "accessibility"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "如果正在出场的元素在完成前被重新插入，会发生什么？",
    "options": [
      "无论如何都会被销毁",
      "在支持的情况下，过渡会从当前进度反向/继续",
      "会残留一个重复元素",
      "会报错"
    ],
    "correctIndex": 1,
    "explanation": "双向过渡在运行途中是可逆的，因此快速切换条件会平滑地动画，而不是突然跳动。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "自定义过渡中的 `css` 函数接收什么？",
    "options": [
      "原始像素值",
      "完整的事件对象",
      "归一化的进度 `t`（以及反转的 `u = 1 - t`）用于插值样式",
      "仅元素"
    ],
    "correctIndex": 2,
    "explanation": "`css: (t, u) => ...` 将进度映射为声明式样式；当 CSS 插值不足时，`tick` 处理命令式的逐帧工作。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "为什么优先使用内置过渡而不是手写的透明度定时器？",
    "options": [
      "仅仅是写起来更短",
      "定时器是被禁止的",
      "内置过渡在服务器上运行",
      "它们与块生命周期集成（出场延迟移除）、可逆回放和缓动，无需手动维护 DOM 簿记"
    ],
    "correctIndex": 3,
    "explanation": "运行时掌管插入/移除的时机，因此过渡能与 `{#if}`/`{#each}` 的退出正确组合，而不是让元素在动画中途消失。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "`animate:` 指令做什么（例如 `animate:flip`）？",
    "options": [
      "当元素在 `{#each}` 中的带 key 顺序变化时，为其位置做动画（FLIP 技术）",
      "播放 CSS 关键帧动画",
      "为页面导航做动画",
      "启动定时器"
    ],
    "correctIndex": 0,
    "explanation": "`animate:flip` 在重排序时测量前后位置，并通过差值进行变换，从而在无需手动布局计算的情况下实现平滑的列表重排序。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "为什么 `animate:` 需要带 key 的 each 块？",
    "options": [
      "并不需要",
      "它需要稳定的标识来知道哪个元素移动到了哪里",
      "key 是 CSS 选择器",
      "仅用于排序"
    ],
    "correctIndex": 1,
    "explanation": "FLIP 按 key 匹配：没有标识，运行时无法区分移动的行和修补的行。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "`flip` 接受哪些选项？",
    "options": [
      "`x` 和 `y` 偏移",
      "仅 CSS 类",
      "`duration`、`delay`、`easing`（与过渡一样）",
      "关键帧名称"
    ],
    "correctIndex": 2,
    "explanation": "自定义 flip 函数遵循过渡协议：`{ duration, css }` 配合缓动/延迟，应用于位置差值。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "在动画术语中，FLIP 是什么？",
    "options": [
      "快速线性插值协议",
      "一个 CSS 预处理器",
      "逐帧布局反转",
      "First、Last、Invert、Play——记录位置，应用逆变换，然后动画到恒等状态"
    ],
    "correctIndex": 3,
    "explanation": "FLIP 让布局保持廉价：跳到最终布局，用变换反转，再把变换播放到零——对 GPU 友好的平滑重排序。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "`animate:` 与 `transition:` 有何不同？",
    "options": [
      "`animate:` 响应现有元素的位置/顺序变化；`transition:` 处理插入/移除",
      "它们是同义词",
      "`animate:` 仅限 CSS",
      "`transition:` 适用于重排序"
    ],
    "correctIndex": 0,
    "explanation": "两个不同的动画维度：生命周期的入场/出场 与 持久元素的空间重排。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "自定义 animate 函数可以使用缓动吗？",
    "options": [
      "不能",
      "可以——返回 `{ duration, css }`，其中 css 接收经过缓动的进度",
      "仅内置 flip 会缓动",
      "缓动仅限 CSS"
    ],
    "correctIndex": 1,
    "explanation": "自定义动画遵循过渡选项的形状，包括应用于进度的缓动函数。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "列表重排序动画有哪些无障碍方面的考虑？",
    "options": [
      "没有",
      "动画必须尽可能长",
      "尊重减弱动态效果：即时或轻柔地重排序，因为大幅运动会让人迷失方向",
      "FLIP 不受动态效果偏好限制"
    ],
    "correctIndex": 2,
    "explanation": "空间移动正是减弱动态效果设置所针对的；相应地控制持续时间/距离。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "当 flip 的持续时间为 0 时，视觉上会发生什么？",
    "options": [
      "会报错",
      "使用 CSS 默认值",
      "动画会叠加",
      "元素瞬间跳转（无插值）"
    ],
    "correctIndex": 3,
    "explanation": "零持续时间会折叠反转/播放阶段，这也是对减弱动态效果友好的配置。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "为什么使用基于变换的（FLIP）动画而不是对 `top`/`left` 做动画？",
    "options": [
      "变换在 GPU 上合成，每帧都不会触发布局",
      "不支持 top/left",
      "变换会改变语义",
      "布局动画总是更快"
    ],
    "correctIndex": 0,
    "explanation": "对变换做动画避免了每帧的布局抖动——这对同时为许多行动画的长列表至关重要。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "`animate:flip` 是为哪种场景设计的？",
    "options": [
      "路由之间的页面过渡",
      "拖拽或排序会重排卡片的看板/列表",
      "模态框入场",
      "加载旋转指示器"
    ],
    "correctIndex": 1,
    "explanation": "可重排序的带 key 列表（看板列、可排序结果）是 flip 的典型场景——被移动的项会滑向它们的新位置。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "用一句话说，SvelteKit 是什么？",
    "options": [
      "一个 CSS 框架",
      "一个状态库",
      "基于 Svelte 的官方应用框架：基于文件的路由、SSR、数据加载和服务器端点",
      "一个测试运行器"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit 补上了单独的 Svelte 组件所缺少的应用层：路由、load 函数、表单操作、端点和适配器。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "哪个目录定义了 SvelteKit 应用的路由？",
    "options": [
      "`src/pages`",
      "`src/components`",
      "`static/`",
      "`src/routes`"
    ],
    "correctIndex": 3,
    "explanation": "基于文件的路由位于 `src/routes` 下：文件夹是 URL 段，`+page.svelte` 负责渲染，`+layout.svelte` 包裹嵌套的段。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "适配器为 SvelteKit 应用做什么？",
    "options": [
      "配置构建后的应用在目标环境中如何运行（Node、静态、边缘……）",
      "编译组件",
      "优化图片",
      "生成路由"
    ],
    "correctIndex": 0,
    "explanation": "适配器把应用输出转换成每个平台可部署的服务器/静态产物包——选择一个适配器是部署决策，而不是应用代码。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "`+layout.svelte` 与 `+page.svelte` 各自的角色是什么？",
    "options": [
      "布局就是 404 页面",
      "布局包裹其所在段中的所有页面（共享的外壳在导航之间保持）；页面是叶子内容",
      "页面包裹布局",
      "它们可以互换"
    ],
    "correctIndex": 1,
    "explanation": "布局构成持久的外壳层级；页面按路由切换，而在客户端导航期间祖先布局保持挂载。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "除了 Vite 的组件 HMR，SvelteKit 的开发服务器还提供什么？",
    "options": [
      "什么都没有",
      "一个数据库",
      "SSR、路由、load 函数执行和端点处理，并且使用与生产环境相同的文件约定",
      "仅类型生成"
    ],
    "correctIndex": 2,
    "explanation": "开发模式运行完整的请求流水线（路由/load/SSR），因此从第一次改动起行为就与生产构建一致。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "vite-plugin"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "在 SvelteKit 表单中，`enhance` 用来做什么？",
    "options": [
      "为表单设置样式",
      "校验 HTML5 约束",
      "加密负载",
      "渐进增强表单操作：用带回调的 AJAX 提交代替整页导航"
    ],
    "correctIndex": 3,
    "explanation": "`use:enhance` 拦截发往该操作的原生表单 POST，通过 fetch 运行它，并在不重新加载的情况下应用结果——同时无 JS 时仍可原生工作。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "forms"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "`$app/navigation` 模块提供什么？",
    "options": [
      "以编程方式导航的辅助函数（`goto`、`invalidate`、`beforeNavigate`、`afterNavigate`）",
      "CSS 过渡",
      "存储工厂",
      "SEO 标签"
    ],
    "correctIndex": 0,
    "explanation": "导航原语随应用运行时提供：`goto` 用于命令式路由，`invalidate` 用于刷新 load 数据，通过 before/afterNavigate 实现守卫。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "为什么 SvelteKit 把 `+server.js` 端点文件与页面 load 分开？",
    "options": [
      "端点用于 CSS",
      "端点返回原始的 `Response`（API/webhook），而 load 返回供页面使用的数据——契约不同，路由树相同",
      "端点取代组件",
      "load 无法发起请求"
    ],
    "correctIndex": 1,
    "explanation": "路由文件有多种类型：`+page`（UI）、`+layout`（外壳）、`+server`（HTTP 端点）——类型决定了处理函数的签名和返回类型。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "在 SvelteKit 应用中，水合意味着什么？",
    "options": [
      "把数据上传到服务器",
      "数据库迁移",
      "客户端 JS 接管服务器渲染的 HTML，在不替换标记的情况下附加行为/响应式",
      "图片优化"
    ],
    "correctIndex": 2,
    "explanation": "SSR 发送完整的 HTML；水合在浏览器中把组件树绑定到它上面，使交互可用且不会出现重新渲染的闪烁。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "server-side-rendering"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "`$lib` 别名通常用于什么？",
    "options": [
      "一个 CSS 库",
      "静态资源",
      "数据库",
      "可在路由文件夹之外以 `$lib/...` 导入的应用代码（辅助函数、组件、存储）"
    ],
    "correctIndex": 3,
    "explanation": "`$lib` 是共享应用代码的配置别名，使路由文件夹保留给路由文件，而工具放在别处。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "SvelteKit 如何表示像 `/blog/[slug]` 这样的动态段？",
    "options": [
      "一个名为 `[slug]` 的文件夹，其参数可通过 `params` 在 load/页面中读取",
      "一个文件 `blog/$slug.svelte`",
      "一种查询字符串约定",
      "一个路由配置对象"
    ],
    "correctIndex": 0,
    "explanation": "方括号文件夹是动态段：`[slug]` 把一个路径部分捕获到 `params.slug` 中，供 load 和页面使用。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "剩余参数 `[...path]` 匹配什么？",
    "options": [
      "恰好一个段",
      "零个或多个剩余段，作为数组/字符串展开",
      "仅根路径",
      "查询参数"
    ],
    "correctIndex": 1,
    "explanation": "展开路由捕获路径的剩余部分，从而在一个路由文件下实现全捕获页面（文档树、代理）。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "可选参数在 SvelteKit 路由中如何工作？",
    "options": [
      "`?param` 文件夹",
      "它们不存在",
      "`[[param]]` 文件夹——该段可以存在也可以不存在",
      "仅通过 `+page.js`"
    ],
    "correctIndex": 2,
    "explanation": "双方括号段使该路径部分变为可选，因此 `/[[lang]]/about` 同时服务 `/about` 和 `/en/about`。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "路由组 `(marketing)` 用于什么？",
    "options": [
      "访问控制",
      "并行数据获取",
      "CSS 作用域",
      "在不影响 URL 的情况下组织路由（括号段会从路径中省略）"
    ],
    "correctIndex": 3,
    "explanation": "分组让互不相关的文件夹分支共享命名/布局工具，同时保持 URL 简洁——例如 `(app)` 与 `(marketing)` 外壳。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "某个段中的 `+error.svelte` 做什么？",
    "options": [
      "作为该段及其下方错误的错误边界渲染（代替根错误页面）",
      "记录错误",
      "处理 404 表单",
      "校验参数"
    ],
    "correctIndex": 0,
    "explanation": "错误文件是段边界：抛出的错误（load/页面）会冒泡到最近的 `+error.svelte`，根级作为回退。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "在静态与动态同级路由之间，路由的优先级如何决定？",
    "options": [
      "配置中的注册顺序",
      "静态段优先于动态段，动态段优先于剩余/展开——按具体程度排序",
      "始终按字母顺序",
      "哪个文件更大就是哪个"
    ],
    "correctIndex": 1,
    "explanation": "路由器按具体程度排序：字面量 > `[param]` > `[[optional]]` > `[...rest]`，因此 `/blog/new` 优先于 `/blog/[slug]`。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "SvelteKit 中 `matchers`（`src/params`）用于什么？",
    "options": [
      "为参数设置样式",
      "表单校验",
      "决定 `[param]` 值是否匹配某路由的自定义谓词（例如仅整数）",
      "缓存键"
    ],
    "correctIndex": 2,
    "explanation": "参数匹配器（`[id=int]`）约束动态段，当值不满足谓词时让路由落到同级路由。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "`+layout.js` 的 load 为嵌套页面提供什么？",
    "options": [
      "什么都不提供——布局没有数据",
      "CSS",
      "表单操作",
      "合并到后代页面 `data` 属性中的共享数据（流式/布局级获取）"
    ],
    "correctIndex": 3,
    "explanation": "布局 load 为整个子树运行，其返回数据在嵌套页面/布局中可用，从而实现共享获取（会话、导航）。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "在 SvelteKit 中，客户端导航与整页加载有何不同？",
    "options": [
      "仅变化的段重新渲染；持久布局保持挂载，load 函数有选择地重新运行",
      "它总是从服务器重新加载 JS",
      "它与 SSR 完全相同",
      "它会禁用页面水合"
    ],
    "correctIndex": 0,
    "explanation": "路由器对比路由树：共享布局保持，只有变化的叶子（及其 load）刷新——即 MPA 之中的 SPA 模型。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "锚点上的 `data-sveltekit-preload-data` 控制什么？",
    "options": [
      "SEO",
      "悬停/点按链接时是否预加载其 load 数据",
      "分析统计",
      "OpenGraph 标签"
    ],
    "correctIndex": 1,
    "explanation": "预加载属性调节导航前的数据获取（off/hover/viewport/tap），为每个链接用带宽换取感知速度。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "performance"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "`load` 函数返回什么，结果又到哪里？",
    "options": [
      "HTML 标记进入页面",
      "一个 DOM 节点",
      "可序列化的数据，成为页面/布局组件的 `data` 属性",
      "CSS"
    ],
    "correctIndex": 2,
    "explanation": "`load`（位于 `+page.js`/`+layout.js`）在渲染前运行，其返回值作为 `data` 传入——通用 load 在服务器以及之后的客户端导航中运行。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "通用（`+page.js`）与服务器（`+page.server.js`）load 之间有什么区别？",
    "options": [
      "没有区别",
      "服务器 load 总是更快",
      "通用 load 无法发起请求",
      "服务器 load 只在服务器上运行（密钥/数据库/响应头）；通用 load 先在服务器后到客户端运行，也可以在浏览器中运行"
    ],
    "correctIndex": 3,
    "explanation": "`.server` 后缀是一道安全边界：其中的代码永远不会发送到客户端，其数据会被序列化进页面属性。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "`load` 能通过其 event 参数访问什么？",
    "options": [
      "`params`、`url`、`fetch`、`parent()`、`depends()`、`setHeaders`、`locals`（服务器）等等",
      "仅 `params`",
      "DOM",
      "组件状态"
    ],
    "correctIndex": 0,
    "explanation": "load 的 event 是数据层工具箱：路由参数、URL/查询、会转发 cookie 的 fetch、父数据访问以及依赖声明。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "load 中的 `depends(key)` 能实现什么？",
    "options": [
      "CSS 依赖",
      "选择性失效：`invalidate(key)`/`invalidateAll()` 可以精确地以这个 load 为目标",
      "父数据合并",
      "流式传输"
    ],
    "correctIndex": 1,
    "explanation": "声明一个依赖字符串，使变更操作只让其使用该键的 load 失效，避免一刀切地重新获取。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "从 load 函数如何实现流式传输？",
    "options": [
      "load 会阻塞直到所有 promise 敲定",
      "只有 websocket 才能流式传输",
      "在 data 对象中返回未 await 的 promise；外壳立即渲染，promise 通过类似 `<Suspense>` 的 await 块/流式分块解析",
      "流式传输需要适配器"
    ],
    "correctIndex": 2,
    "explanation": "返回待定的 promise 让 SvelteKit 先输出页面外壳，再流式送入已解析的值——在不阻塞的情况下提升感知性能。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "在 load 中抛出 `error(status, message)`（来自 `@sveltejs/kit`）会怎样？",
    "options": [
      "仅记录到控制台",
      "重试 load",
      "重定向到首页",
      "中止渲染，并用该状态码/消息显示最近的 `+error.svelte`"
    ],
    "correctIndex": 3,
    "explanation": "抛出 `error()` 是把 HTTP 错误映射到错误边界的受控方式，而不是任意异常。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "load 中的 `redirect(status, location)` 能达成什么？",
    "options": [
      "短路成 HTTP 重定向响应（3xx）而不是渲染",
      "CSS 重定向",
      "静默更新 URL",
      "预加载目标"
    ],
    "correctIndex": 0,
    "explanation": "`redirect` 抛出一种特殊的控制流信号：服务器 load 发出真正的重定向；客户端导航则通过路由器遵循它。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "在客户端导航期间，通用 load 何时重新运行？",
    "options": [
      "首次加载后永不运行",
      "当其依赖/参数/父数据变化，或被失效时",
      "在任意位置的每次点击时",
      "仅在整页重新加载时"
    ],
    "correctIndex": 1,
    "explanation": "导航对比会重新运行输入发生变化的 load（新参数、失效的键、父级变化），并复用其余的。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "为什么 load 的返回值必须可序列化？",
    "options": [
      "仅为了 TypeScript",
      "CSS 需要它",
      "服务器 load 的结果要跨网络传输到客户端（devalue 序列化）——带行为的函数/类实例无法存活",
      "它们存储在 localStorage 中"
    ],
    "correctIndex": 2,
    "explanation": "在服务器上产生的数据会随页面负载发送到浏览器，因此只有可序列化的形态（包括通过 devalue 的 Date）能往返传输。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "（服务器）load 中的 `fetch` 与全局 fetch 有何不同？",
    "options": [
      "没有不同",
      "它神奇地更快",
      "它禁用缓存",
      "它相对于源解析相对 URL，转发 cookie/请求头，并且可以直接调用内部端点而无需 HTTP 往返"
    ],
    "correctIndex": 3,
    "explanation": "Kit 的 load `fetch` 感知源并转发 cookie，同源端点调用在内部处理——这是惯用的数据获取工具。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "什么是 SvelteKit 表单 action？",
    "options": [
      "一个服务器函数（`default` 或具名），接收页面表单提交的 `FormData`",
      "客户端提交处理函数",
      "一个 HTML 表单属性",
      "一个 CSS 动画"
    ],
    "correctIndex": 0,
    "explanation": "`+page.server.js` 中的 action 在服务端处理 POST，并把数据/`fail()` 结果返回给页面——无论有无 JS 都支持渐进增强。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "从 action 返回 `fail(400, { error })` 会做什么？",
    "options": [
      "抛出服务器崩溃",
      "返回一个 4xx 响应，其数据落入页面的 `form` 属性，用于内联显示校验信息",
      "重定向到 /error",
      "只记录错误日志"
    ],
    "correctIndex": 1,
    "explanation": "`fail` 是校验通道：状态码与字段错误作为 `form` 数据返回，在输入框下方渲染提示，而无需错误页面。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "如何在标记中调用具名 action？",
    "options": [
      "`action=\"/publish\"`",
      "仅通过 `onclick`",
      "在表单上写 `action=\"?/publish\"`（或增强目标）",
      "action 始终是默认名称"
    ],
    "correctIndex": 2,
    "explanation": "查询式 action URL（`?/name`）用于在同一页面路由的多个导出 action 之间选择。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "启用 JS 时，`use:enhance` 会改变表单提交的哪些行为？",
    "options": [
      "什么都不改——它不会破坏无 JS 场景",
      "它会禁用服务端校验",
      "它把表单存入 localStorage",
      "它通过 fetch 提交，把 action 结果应用到 `form`，并暴露生命周期回调（submit/progress/update）"
    ],
    "correctIndex": 3,
    "explanation": "在无 JS 也能原生工作的同一 action 端点之上，叠加类似 SPA 的体验（待处理状态、乐观更新、结果处理）。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "相对于 load，表单 action 位于哪里？",
    "options": [
      "`+page.server.js` 中，与 `load` 并列（而非嵌套其内），以 `actions` 导出",
      "在 `+page.svelte` 标记中",
      "仅在 `+layout.js` 中",
      "仅在 API 路由中"
    ],
    "correctIndex": 0,
    "explanation": "action 是从页面服务端模块导出的纯服务端处理函数；load 负责读取，action 负责变更——这就是路由的读写分离。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "action 运行后，页面的 `form` 属性包含什么？",
    "options": [
      "原始 FormData 对象",
      "action 返回的数据（或 `fail` 负载），在任何提交之前为 `null`",
      "所有 cookie",
      "请求 URL"
    ],
    "correctIndex": 1,
    "explanation": "`form` 把最近一次 action 的结果镜像到页面组件，类型与 load 的 `data` 类似，从而实现服务端驱动的校验体验。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "如何在 action 中读取文件上传？",
    "options": [
      "在服务端通过 `bind:files`",
      "action 中无法进行文件上传",
      "`formData.get('avatar')` 返回 `File`/`Blob`，可在服务端存储/处理",
      "只能通过 cookie"
    ],
    "correctIndex": 2,
    "explanation": "多部分表单的 POST 在服务端以 FormData 形式到达；在那里读取 File 条目，而 `bind:files` 只是客户端的选择镜像。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "bindings"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "既然有客户端校验，为什么还要在服务端再次校验表单输入？",
    "options": [
      "服务端校验是多余的",
      "TypeScript 要求这样做",
      "action 会剥离客户端数据",
      "客户端校验只是用户体验；攻击者或绕过 JS 的人可以提交任何内容，因此服务端必须重新校验并净化"
    ],
    "correctIndex": 3,
    "explanation": "渐进增强意味着 action 必须能正确处理原始 HTTP；服务端校验与净化才是安全边界。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "成功的变更型 action 之后，依赖它的 load 数据应如何处理？",
    "options": [
      "使受影响的 load 失效（depends 键 / invalidateAll），或依赖 action 触发的重新校验，让列表反映此次变更",
      "什么也不做——永远保持陈旧",
      "强制整页刷新",
      "永远缓存"
    ],
    "correctIndex": 0,
    "explanation": "变更必须与读取对账：声明 `depends` 键并使其失效（或返回新数据），才能在增强式提交后保持界面真实。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "action 成功之后可以请求重定向吗（例如 POST/重定向/GET）？",
    "options": [
      "不可以",
      "可以——POST 之后 `redirect(303, '/thank-you')` 可避免刷新时重复提交",
      "只能通过客户端 JS",
      "只在端点中"
    ],
    "correctIndex": 1,
    "explanation": "PRG 模式：先变更，再 303 重定向到 GET 页面，这样刷新永远不会重新 POST 表单。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "在 SvelteKit 语境中，SSR 是什么意思？",
    "options": [
      "CSS-in-JS 渲染",
      "仅限静态站点",
      "页面在服务端按请求渲染为 HTML（或预渲染），然后在客户端水合",
      "仅服务端组件，且永远不带 JS"
    ],
    "correctIndex": 2,
    "explanation": "SSR 为首屏/SEO 提供完整 HTML，然后水合赋予交互性——页面选项（`ssr`、`prerender`、`csr`）可针对每条路由调整。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "路由模块中的 `export const prerender = true` 有什么作用？",
    "options": [
      "禁用 SSR",
      "启用 CSR",
      "添加 Service Worker",
      "在构建时把页面预渲染为静态 HTML（连同其 load 数据）"
    ],
    "correctIndex": 3,
    "explanation": "预渲染在构建期间把路由烘焙为静态文件——当数据不依赖请求时最理想。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "SSR 期间组件代码在顶层访问 `window` 会出什么问题？",
    "options": [
      "SSR 抛出 ReferenceError；可用 `$app/environment` 的 `browser` 加以防护，或移到 `$effect`/`onMount` 中",
      "没问题——服务端也有 window",
      "它会静默使用 jsdom",
      "水合之后会修复"
    ],
    "correctIndex": 0,
    "explanation": "服务端没有 DOM 全局对象；初始化或 <script> 顶层的浏览器访问必须做客户端防护，这正是 `browser` 检查存在的意义。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "什么是水合不匹配，常见原因是什么？",
    "options": [
      "首屏渲染慢",
      "服务端 HTML 与客户端首次渲染不一致（例如标记中出现 random/Date.now），导致重新渲染警告或闪烁",
      "缺少 CSS",
      "JS 被下载两次"
    ],
    "correctIndex": 1,
    "explanation": "水合期望接管服务端标记；不确定的渲染输出（时间戳、随机 id）会破坏这一假设——应确定性渲染，或延后到挂载时。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "路由中 `export const ssr = false` 会让它进入什么模式？",
    "options": [
      "预渲染",
      "仅端点",
      "仅 CSR：提供一个空壳，应用完全在浏览器中渲染（SPA 模式）",
      "静态适配器要求"
    ],
    "correctIndex": 2,
    "explanation": "禁用 SSR 会跳过该路由的服务端标记（壳仍会提供），以首屏/SEO 换取纯客户端应用片段。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "流式 SSR 如何改善感知性能？",
    "options": [
      "它压缩 HTML",
      "它禁用水合",
      "它缓存一切",
      "外壳/布局 HTML 立即输出，而慢数据的 promise 稍后流入，因此首屏先于完整数据"
    ],
    "correctIndex": 3,
    "explanation": "分块响应立即渲染框架部分，并在 load 完成时填充异步区域——与 load 流式传输是同一技术，只是位于 HTTP 层。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "对于每个请求的数据，什么该放在 `locals`（服务端），什么该放在模块全局变量？",
    "options": [
      "每请求数据（用户/会话）应放在 `event.locals`；模块全局变量跨请求共享（对用户数据不安全）",
      "`locals` 只用于 CSS",
      "模块全局变量也是每请求的",
      "都不用——只用 cookie"
    ],
    "correctIndex": 0,
    "explanation": "服务端进程比请求存活更久：`locals` 按请求创建（对会话/用户安全），模块状态则共享（有泄漏风险）。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "页面选项 `trailingSlash` 控制什么？",
    "options": [
      "字体加载",
      "URL 是否以 `/` 结尾（每个应用的重定向/规范化策略）",
      "动画缓动",
      "路由分组"
    ],
    "correctIndex": 1,
    "explanation": "`trailingSlash: 'always' | 'never' | 'ignore'` 会规范化 URL 形式，使链接、重定向和规范标签保持一致。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "routing"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "为什么预渲染不适合展示已登录用户收件箱的页面？",
    "options": [
      "它会禁用 CSS",
      "收件箱不能作为数据",
      "预渲染的 HTML 是静态的、构建时生成的——它会把某个（或没有）用户的数据固化给所有人",
      "预渲染要求关闭 SSR"
    ],
    "correctIndex": 2,
    "explanation": "构建时的输出无法按请求或用户变化，因此依赖请求的页面必须用 SSR（或 CSR），而不能预渲染。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "路由上的 `csr = false` 能实现什么 `ssr = false` 做不到的？",
    "options": [
      "两者完全相同",
      "两者都禁用预渲染",
      "两者都不存在",
      "`csr=false` 为该路由渲染服务端 HTML 且不带客户端 JS 与水合（纯内容页面），`ssr=false` 恰好相反"
    ],
    "correctIndex": 3,
    "explanation": "这两个开关是相互独立的维度：SSR 控制初始 HTML，CSR 控制是否下发水合 JS 和交互性。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "Svelte 编译器对 `.svelte` 文件输出什么？",
    "options": [
      "通过运行时创建/更新 DOM 的 JavaScript（外加作用域 CSS）",
      "直接的 HTML",
      "一个 WebAssembly 模块",
      "只有 TypeScript 类型"
    ],
    "correctIndex": 0,
    "explanation": "编译把声明式代码变为命令式的 DOM/副作用代码——运行时无需虚拟 DOM 协调，因此体积很小。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "Svelte 编译器 API（`svelte/compiler`）配合 `css: 'external'` 之类的选项能做什么？",
    "options": [
      "什么也做不了",
      "把组件 CSS 输出到单独的文件/字符串，而不是与 JS 一起注入",
      "启用 SSR",
      "压缩 JS"
    ],
    "correctIndex": 1,
    "explanation": "编译器选项控制输出形态（CSS 内联/外置/无、`dev` 警告、强制 runes），供自行编译文件的工具（SSR 加载器、测试）使用。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "为什么 Svelte 编译为命令式代码而不是虚拟 DOM？",
    "options": [
      "虚拟 DOM 不可能实现",
      "浏览器更喜欢它",
      "对模板的静态认知让编译器生成有针对性的 DOM 更新，从而省去 diff 成本与运行时体积",
      "SSR 要求如此"
    ],
    "correctIndex": 2,
    "explanation": "因为结构在编译时已知，更新可以非常精准：只有依赖已变更状态的节点/副作用才会运行。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "编译器警告（例如未使用的 CSS 选择器、a11y）意味着什么？",
    "options": [
      "致命错误",
      "类型错误",
      "构建缓慢",
      "编译器可静态检测到的潜在 bug/死代码——值得修复，而不是默认压制"
    ],
    "correctIndex": 3,
    "explanation": "警告标示编译器能理解的语义问题（不可达样式、缺失标签、旧式写法）——正因如此，CI 常把它们视为失败。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "accessibility"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "使用 `dev: true` 编译会增加什么？",
    "options": [
      "运行时检查（所有权警告、严格相等断言）和更丰富的错误信息，代价是体积/性能",
      "生产压缩",
      "仅 SSR",
      "仅源码映射"
    ],
    "correctIndex": 0,
    "explanation": "开发模式启用断言，在开发期间捕获修改组件属性和副作用循环之类的错误，而在生产构建中保持关闭。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "devtools"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "面对 `{#if}` 缺少 `{/if}` 这类不配对块，编译器会如何反应？",
    "options": [
      "自动补全闭合",
      "带位置的编译错误——块必须显式配对",
      "仅警告",
      "把后面的文本当作分支"
    ],
    "correctIndex": 1,
    "explanation": "块标签是结构性的：开/闭不匹配是解析错误，不像 HTML 那样宽容地推断结束标签。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "template-syntax"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "`svelte/compiler` 的 `compile()` 用于什么？",
    "options": [
      "运行开发服务器",
      "安装 Svelte",
      "以编程方式把源码字符串编译为 JS/CSS 代码（工具、REPL、自定义加载器）",
      "生成路由"
    ],
    "correctIndex": 2,
    "explanation": "编译器包是一个库：`compile(source, options)` 产出 code/CSS/（警告）——与 Vite 插件逐文件调用的是同一引擎。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "为什么编译器能裁剪组件中未使用的导入/分支？",
    "options": [
      "它无法优化",
      "只有压缩器能做到",
      "摇树优化在任何地方都是自动的",
      "对模板/脚本作用域的静态分析知道哪些绑定被引用，从而配合打包器进行死代码消除"
    ],
    "correctIndex": 3,
    "explanation": "编译时已知的使用情况让打包器能丢弃不可达的组件代码/分支，缩小最终 JS。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "编译器选项 `runes` 会强制什么？",
    "options": [
      "即使未使用 rune，也把组件视为 runes 模式（迁移用的严格模式）",
      "SSR",
      "旧式模式",
      "CSS 外置"
    ],
    "correctIndex": 0,
    "explanation": "`runes: true` 让每个组件进入 runes 语义——在逐步迁移代码库时很有用。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "runes"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "对打包器而言，Svelte 文件与普通 JS 相比特殊在哪？",
    "options": [
      "它们本来就是普通 JS",
      "插件必须在打包前对每个 `.svelte` 文件调用 Svelte 编译器（Vite/SvelteKit 会处理这一点）",
      "打包器原生就能编译它们",
      "只有浏览器能解析它们"
    ],
    "correctIndex": 1,
    "explanation": "`.svelte` 不是 JS：构建管线通过编译器（经由 Vite 插件）把每个文件转换为打包器能理解的模块。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "在普通的 Vite Svelte 应用中，Svelte 的 Vite 插件（`@sveltejs/vite-plugin-svelte`）做什么？",
    "options": [
      "什么都不做——Vite 原生处理 `.svelte`",
      "替换 Svelte 编译器",
      "编译 `.svelte` 文件，为组件和样式提供 HMR，并与不带 SvelteKit 的配置集成",
      "生成路由"
    ],
    "correctIndex": 2,
    "explanation": "没有该插件，Vite 无法解析 `.svelte`；插件接入了编译和 HMR 边界，因此编辑组件时能热更新，并在可能的情况下不丢失状态。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "具体在 SvelteKit 内部，`vite-plugin-svelte` 扮演什么角色？",
    "options": [
      "它不被使用；Kit 有自己的编译器",
      "它只负责压缩",
      "它替换适配器",
      "SvelteKit 构建在 Vite 之上：该插件编译组件和路由，而 Kit 的插件层负责路由、SSR 和 load 处理"
    ],
    "correctIndex": 3,
    "explanation": "Kit 本身就是一个 Vite 插件栈；在框架特性之下，plugin-svelte 仍然负责 `.svelte` 的编译和 HMR。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "哪种 Vite 机制为 Svelte 组件提供快速的 HMR？",
    "options": [
      "由插件注册的 HMR 边界，它会就地重新渲染发生变化的组件",
      "每次修改都整页刷新",
      "浏览器缓存失效",
      "仅做源映射重映射"
    ],
    "correctIndex": 0,
    "explanation": "插件为每个组件定义更新边界，因此 Vite 替换模块，Svelte 在不刷新的情况下重新渲染该子树。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "`sveltePreprocess`（位于 `svelte.config.js` 中）能实现什么？",
    "options": [
      "路由",
      "在 Svelte 编译器处理文件之前转换 `<script lang=\"ts\">`、SCSS 等",
      "SSR",
      "图片优化"
    ],
    "correctIndex": 1,
    "explanation": "预处理器在编译之前运行标记、脚本和样式转换器，这是在普通 Vite 配置中为 TypeScript 和 SCSS 添加支持的标准方式。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "为什么编辑组件的 `<script module>` 块时，HMR 状态可能会重置？",
    "options": [
      "HMR 对模块脚本无效",
      "Vite 禁止模块脚本",
      "模块代码每次加载只运行一次；修改它会重新求值该模块，依赖它的实例随之重新挂载",
      "它从不会重置"
    ],
    "correctIndex": 2,
    "explanation": "共享的模块级状态位于任何组件实例之外，因此热替换它必然重新初始化该状态——这是预期行为，不是缺陷。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "components"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "除了导入插件之外，把 Svelte 插件加入 `vite.config` 还需要什么？",
    "options": [
      "一个 webpack 加载器",
      "手动设置 `base`",
      "不需要其他东西——仅靠导入的副作用就够了",
      "列出 `plugins: [svelte()]`，好让 Vite 通过它处理 `.svelte` 导入"
    ],
    "correctIndex": 3,
    "explanation": "Vite 插件只有在 `plugins` 数组中注册后才会生效；仅导入不会有任何作用。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Vite 的 `optimizeDeps` 设置如何与发布 `.svelte` 源码的 Svelte 库交互？",
    "options": [
      "预打包的排除与包含很关键：发布源码的组件库可能需要被排除，好让插件编译它们",
      "它们会被忽略",
      "Vite 原生处理依赖中的 `.svelte`",
      "库无法发布源码"
    ],
    "correctIndex": 0,
    "explanation": "Esbuild 预打包无法编译 `.svelte`，因此发布 Svelte 源码的库依赖插件对其文件进行处理，而不是走预打包的依赖。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "performance"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "对于 SvelteKit 应用，`vite build` 的产物与仅用插件时有何不同？",
    "options": [
      "输出完全相同",
      "除组件编译外，Kit 还会应用它的适配器与部署输出、SSR 打包和预渲染步骤",
      "仅用插件的构建包含路由",
      "两者都不产出打包文件"
    ],
    "correctIndex": 1,
    "explanation": "插件编译组件；SvelteKit 的构建在 Vite 打包之上叠加了路由、SSR 和适配器输出。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "deployment"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "在 Vite 中，`.svelte` 文件报出「Failed to parse source」的常见原因是什么？",
    "options": [
      "CSS 太长",
      "启用了 TypeScript",
      "Svelte 插件未注册（或文件不在其 include 范围内）",
      "文件含有 `<style>` 块"
    ],
    "correctIndex": 2,
    "explanation": "如果处理流程中没有该插件，Vite 会把 `.svelte` 当作 JS 处理而失败——注册插件或调整 include 即可解决。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "`vite-plugin-svelte` 会自行处理组件内的 TypeScript 吗？",
    "options": [
      "完全处理——无需其他工具",
      "它从不处理 TypeScript",
      "仅在 SvelteKit 中",
      "它为提速通过 esbuild 剥离类型，但类型检查仍需 `svelte-check`/tsc，要获得完整保真度还需预处理器配置"
    ],
    "correctIndex": 3,
    "explanation": "开发时的快速转译只移除类型而不检查它们；真正的类型安全来自编辑器与 CI 中的语言工具（`svelte-check`）。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "在 `.svelte` 文件的 `<script lang=\"ts\">` 中，TypeScript 是如何工作的？",
    "options": [
      "Svelte 语言工具会依据你的 `tsconfig` 对 props、state 和标记表达式进行类型检查",
      "类型只是文档，会被擦除而不做检查",
      "TypeScript 会为每个组件编译出独立的 JavaScript 文件",
      "只支持 JSDoc"
    ],
    "correctIndex": 0,
    "explanation": "`lang=\"ts\"` 加上 svelte-check 与 VS Code 工具即可获得完整检查：prop 类型、事件处理函数和模板表达式都有类型。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "`svelte-check` 能做而单独 `tsc` 做不到的事情是什么？",
    "options": [
      "没有——tsc 就能覆盖 `.svelte`",
      "它借助 Svelte 语言工具在 `.svelte` 文件内部（脚本和模板）进行类型检查",
      "它编译 CSS",
      "它运行测试"
    ],
    "correctIndex": 1,
    "explanation": "普通的 `tsc` 无法解析 Svelte 标记；`svelte-check` 会为每个组件生成虚拟的 TypeScript 模型，并在脚本和模板中报告诊断信息。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "在符文模式的 TypeScript 中，组件 props 如何标注类型？",
    "options": [
      "旧式的 `export let` 注解",
      "仅通过单独的 `.d.ts`",
      "用 interface 或 type 为 `$props()` 解构标注类型",
      "在 TypeScript 的 Svelte 中无法为 props 标注类型"
    ],
    "correctIndex": 2,
    "explanation": "`let { title, count }: Props = $props()` 把运行时 props 对象绑定到经过检查的结构上——包括名称、可选性和默认值。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "在带类型的 Svelte 标记中，事件处理函数的参数会得到什么类型？",
    "options": [
      "总是 `any`",
      "只有 `Event`",
      "必须在所有地方手动注解",
      "由属性推断出的具体 DOM 事件类型（例如 `MouseEvent`）"
    ],
    "correctIndex": 3,
    "explanation": "语言工具知道 `onclick` 期望的是鼠标处理函数，因此 `(e)` 无需注解即可获得上下文类型（显式注解同样有效）。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "events"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "`generics` 在 `<script generics=\"T\">` 上的用途是什么？",
    "options": [
      "声明类型参数，让 props 和回调能对调用方选择的类型泛型化",
      "CSS 变量",
      "路由参数",
      "性能提示"
    ],
    "correctIndex": 0,
    "explanation": "泛型组件（`<script generics=\"T\">` 加 `item: T`）让可复用组件（列表、下拉框）在每个使用位置推断元素类型。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "components"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "在 `.svelte.ts` 模块中，这个扩展名给 TypeScript 文件带来什么？",
    "options": [
      "什么都没有",
      "能识别符文（$state/$derived/$effect），并具备完整的 TypeScript 类型",
      "自动 JSX",
      "CSS 模块"
    ],
    "correctIndex": 1,
    "explanation": "`.svelte.ts` 是响应式逻辑带类型的归宿：使用符文的类和模块可以跨组件边界保持静态类型。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "runes"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "为什么 `$props()` 的类型标注能在编译期发现父组件的错误？",
    "options": [
      "运行时校验",
      "它在运行时获取子组件",
      "语言工具会拿父组件的属性名和类型去对照子组件声明的 Props 接口",
      "Vite 会校验 props"
    ],
    "correctIndex": 2,
    "explanation": "跨组件检查是语言工具的特性：把 `count=\"x\"` 传给 `count: number` 的 prop，会在运行前得到诊断。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "`Snippet<[...params]>` 类型标注为 snippet props 带来什么好处？",
    "options": [
      "没有好处",
      "CSS 作用域",
      "SSR 安全性",
      "渲染 `{@render row(item)}` 时检查参数列表——参数个数或类型错误都会报错"
    ],
    "correctIndex": 3,
    "explanation": "Snippet 类型就是函数类型：`Snippet<[Item]>` 表示可带一个 Item 参数渲染，并在定义处和调用处接受检查。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "snippets"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "在 Svelte 中，TypeScript 类型在运行时会怎样？",
    "options": [
      "它们会被擦除——类型只在编译期存在，运行时没有开销也没有检查",
      "它们会变成校验器",
      "它们会被序列化进 props",
      "它们会按比例影响打包体积"
    ],
    "correctIndex": 0,
    "explanation": "和所有 TypeScript 一样，注解在转译后消失；对不可信数据而言，运行时安全仍然需要显式的守卫。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "compiler"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "为什么要在 CI 中运行 `svelte-check`，而不是只依赖编辑器的诊断？",
    "options": [
      "编辑器诊断不会持久保存，也无法复查",
      "CI 会作为构建关卡，检查整个项目（包括未打开的文件）中的类型错误",
      "它比编辑器更快",
      "编辑器无法做类型检查"
    ],
    "correctIndex": 1,
    "explanation": "在 CI 中进行无头的全项目检查，可确保已提交的代码树通过类型检查，而不只是开发者当时打开的那些文件。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "在 DOM 环境中对 Svelte 组件做单元测试，标准做法是用哪个库？",
    "options": [
      "Enzyme",
      "仅用 Chai",
      "在 Vitest/jsdom 上使用 Svelte Testing Library（`@testing-library/svelte`）",
      "仅用 Cypress 组件测试"
    ],
    "correctIndex": 2,
    "explanation": "Testing Library 会渲染真实组件，并按角色、标签或文本查询（以用户为中心的查询），通常以 Vitest 加 jsdom 作为运行器。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "Testing Library 的 `render(Component, { props })` 返回什么？",
    "options": [
      "仅返回 DOM 节点",
      "仅返回一个 Promise",
      "编译后的代码",
      "查询函数，以及用于断言和用户事件模拟的 `container`/`unmount` 句柄"
    ],
    "correctIndex": 3,
    "explanation": "渲染函数会挂载组件，并返回绑定的查询函数（如 getByRole）、容器元素以及清理控制。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "在 Testing Library 的理念中，为什么按角色或标签查询优于测试 id？",
    "options": [
      "角色和标签查询反映了用户与辅助技术感知界面的方式，因此测试也守护了可访问性",
      "测试 id 是被禁止的",
      "它们更短",
      "不支持 CSS 选择器"
    ],
    "correctIndex": 0,
    "explanation": "以用户为中心的查询同时也是一次无障碍检查：如果 `getByLabelText` 找不到该字段，屏幕阅读器用户很可能也找不到。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "`@testing-library/user-event` 相比原始的 `fireEvent` 增加了什么？",
    "options": [
      "没有任何增加",
      "更真实的交互序列（带焦点和按键的输入、点击），比派发单个事件更接近浏览器行为",
      "服务端渲染",
      "快照合并"
    ],
    "correctIndex": 1,
    "explanation": "user-event 会模拟完整的输入流程（焦点、按键、选中），能捕获合成单个事件漏掉的缺陷。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "什么时候应优先选择 Playwright 或 Cypress（浏览器端到端测试）而不是 jsdom 组件测试？",
    "options": [
      "从不",
      "针对每个单元测试",
      "针对真实浏览器行为：导航、水合、网络、真实布局与滚动——这些是 jsdom 无法模拟的",
      "仅在服务端"
    ],
    "correctIndex": 2,
    "explanation": "组件测试能以较低成本验证逻辑和 DOM；在真实浏览器中的端到端测试则端到端地验证完整流程（路由、SSR 与水合、各种操作）。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "sveltekit"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "要在测试中编译 `.svelte`，Vitest 加 jsdom 的配置必须包含什么？",
    "options": [
      "不需要什么——Vitest 能解析 Svelte",
      "一个 webpack 加载器",
      "仅需 Happy-dom 的兼容层",
      "Svelte 的 Vite 插件（与应用构建相同），以便 `.svelte` 的导入能被编译"
    ],
    "correctIndex": 3,
    "explanation": "测试通过 Vite 运行：没有 plugin-svelte，组件导入会像在未正确配置的应用构建中一样失败。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "`screen.getByRole('button', { name: /save/i })` 间接断言了什么？",
    "options": [
      "存在一个可访问名称匹配的可访问按钮——同时覆盖语义和标签",
      "仅断言标签名",
      "它的 CSS 类",
      "它的像素位置"
    ],
    "correctIndex": 0,
    "explanation": "角色加名称的查询会遍历无障碍树，因此如果元素不是真正的按钮或缺少标签文本，断言就会失败。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "为什么要在组件测试之间调用 `cleanup()` 或自动清理？",
    "options": [
      "为了加快转换速度",
      "否则上一个测试挂载的组件和 DOM 会泄漏到下一个测试的查询中",
      "为了重置编译器",
      "它只是可选的表面功夫"
    ],
    "correctIndex": 1,
    "explanation": "要保证隔离，就需要卸载已渲染的组件（或使用 Testing Library 的自动清理），让每个测试都从空文档开始。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "如何单独测试 SvelteKit 的 load 函数？",
    "options": [
      "只能通过浏览器端到端测试",
      "先渲染页面",
      "用一个模拟的 event（{ params, fetch, parent, url }）调用它，并断言返回的数据或抛出的错误、重定向信号",
      "它无法进行单元测试"
    ],
    "correctIndex": 2,
    "explanation": "load 函数就是接收 event 的普通异步函数，因此对 `fetch` 和 `parent` 打桩后，无需服务器即可做单元测试。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "对于 Svelte 组件，快照测试擅长什么、不擅长什么？",
    "options": [
      "单独使用总是足够",
      "仅适用于 CSS",
      "它会执行组件",
      "擅长发现意外的标记变化；不擅长表达行为——应与行为查询配合使用"
    ],
    "correctIndex": 3,
    "explanation": "快照能固定输出形状（对回归很有用），却无法说明交互是否正确，因此它们只是对行为测试的补充，而非替代。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "Svelte Devtools 浏览器扩展让你能检查什么？",
    "options": [
      "组件树,并可在开发期间实时编辑 props/state",
      "仅 CSS 变量",
      "服务器日志",
      "构建产物包"
    ],
    "correctIndex": 0,
    "explanation": "Devtools 会挂载一个与开发运行时相连的组件树检查器:你可以查看/编辑响应式状态,并追踪某个子树为何重新渲染。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "在调试中,`$inspect` 与 Devtools 各自的角色是什么？",
    "options": [
      "两者完全相同",
      "`$inspect` 从代码中把响应式值输出到控制台(开发版专用,生产环境会被剥离);Devtools 则在浏览器界面中实时操作状态",
      "Devtools 只输出到控制台",
      "`$inspect` 在界面中编辑状态"
    ],
    "correctIndex": 1,
    "explanation": "代码侧的 `$inspect`/`{@debug}` 随时间追踪数值;Devtools 则是交互式的状态手术——两者是互补的调试界面。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "runes"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "为什么 Devtools 要求应用运行开发构建？",
    "options": [
      "并不需要——生产环境也能用",
      "扩展会阻止生产环境",
      "开发运行时会生成 Devtools 读取的插桩信息(组件树/元数据);生产构建会将其剥离",
      "它只需要源码映射"
    ],
    "correctIndex": 2,
    "explanation": "检查钩子是仅限开发环境的编译器/运行时输出,从而让生产包保持精简,也不留可编辑状态的后门。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "开发环境下 SvelteKit 的调试输出(路由/load 日志)有助于诊断什么？",
    "options": [
      "CSS",
      "图片",
      "字体加载",
      "哪些 load 运行了、它们的耗时/数据,以及每个请求的路由决策(通过开发浮层/日志)"
    ],
    "correctIndex": 3,
    "explanation": "Kit 的开发工具会暴露每个请求的 load 执行情况,因此“为什么这份数据没有更新?”可以直接从控制台/浮层得到答案。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "load-functions"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "`$effect` 中的 `console.trace` 有助于定位什么？",
    "options": [
      "是哪条代码路径/哪次变更触发了 effect 重跑(调用栈上下文)",
      "打包体积",
      "DOM 顺序",
      "SEO 问题"
    ],
    "correctIndex": 0,
    "explanation": "effect 会因为被追踪的原因重跑,而这些原因默认不会打印;在 effect 中追踪/记录日志可以揭示触发它的调用链。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "为什么不应在生产环境考虑中保留 `console.log`/`$inspect`？",
    "options": [
      "它们会拖慢打字",
      "开发编译器会在生产环境剥离 `$inspect`/`{@debug}`;而遗留的控制台日志仍会随包发布,除非经过检查或删除",
      "它们会破坏 SSR",
      "它们是违法的"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 专属的调试辅助函数会自动从生产构建中移除,但普通的控制台语句仍由你负责。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "开发环境中的水合不匹配警告说明了什么？",
    "options": [
      "CSS 加载失败",
      "数据库宕机",
      "客户端首次渲染与服务器 HTML 不一致——需要找出不确定的渲染输出",
      "路由被禁用"
    ],
    "correctIndex": 2,
    "explanation": "开发浮层会对比期望与实际的水合输出,精确指出服务器/客户端渲染出现分歧的节点。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "server-side-rendering"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "针对 effect 循环,浏览器 Performance 工具如何补充 Svelte Devtools？",
    "options": [
      "它们无法补充",
      "Performance 工具可以编辑状态",
      "Chrome 会自动检测循环",
      "Devtools 展示状态的因果链;Performance 追踪展示帧开销/长任务——两者结合可区分逻辑循环与布局抖动"
    ],
    "correctIndex": 3,
    "explanation": "状态工具解释更新为何发生;性能追踪解释它们的代价——循环诊断通常需要这两种视角。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "在 Devtools 中编辑状态不能证明什么？",
    "options": [
      "不能证明应用的事件流能正确地设置该状态——手动编辑会绕过处理函数/不变量",
      "存在缺陷",
      "任何视觉上的东西",
      "组件身份"
    ],
    "correctIndex": 0,
    "explanation": "实时编辑用于验证假设(“如果这里换成某个值,那么对应结果会渲染吗?”);真正的修复必须让应用代码通过自身路径产生该值。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "哪个 SvelteKit 环境变量控制服务器请求的详细开发日志？",
    "options": [
      "`NODE_ENV=production` 会开启它",
      "`DEBUG` 会影响 SvelteKit 在开发环境中的内部日志(与正常的控制台输出并行)",
      "不存在日志",
      "只能通过 Devtools"
    ],
    "correctIndex": 1,
    "explanation": "Kit 在开发环境会把请求/load 日志打印到终端;直接在那里调整调试详细程度(而不是靠猜)能更快解开 load/路由之谜。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "sveltekit"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "Svelte 的 a11y 编译警告在构建时能捕获什么？",
    "options": [
      "缓慢的 CSS",
      "打包体积",
      "诸如在非交互元素上绑定 click 处理函数、缺少 alt 文本/label、无效的 ARIA 用法等模式",
      "类型错误"
    ],
    "correctIndex": 2,
    "explanation": "编译器会静态标记常见的无障碍错误(缺少交互语义、缺少标签),以便在编写阶段就修复。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "在 Svelte 应用中,为什么可点击的 `<div>` 应当改写成 `<button>`？",
    "options": [
      "按钮的样式更好",
      "div 不能绑定处理函数",
      "Svelte 禁止 div 点击",
      "真正的按钮天生具备键盘焦点/激活、角色和禁用语义——而 div 需要全部手工实现"
    ],
    "correctIndex": 3,
    "explanation": "原生交互元素自带无障碍契约(可 Tab、Enter/Space、角色),自定义 div 必须费力重建且通常会遗漏这些。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "键盘可操作性对自定义组件的最低要求是什么？",
    "options": [
      "可聚焦、可见焦点,以及与角色匹配的激活/导航按键(滑块/列表用方向键,Esc 关闭)",
      "只需支持鼠标",
      "只需 Tab 顺序",
      "只需屏幕阅读器名称"
    ],
    "correctIndex": 0,
    "explanation": "键盘用户需要完整的交互模型:可达、可见焦点和符合角色的按键(WAI-ARIA 实践),而不仅仅是一个 click 处理函数。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "`aria-live` 是做什么用的？",
    "options": [
      "为实时区域添加样式",
      "向辅助技术播报动态内容变化(提示消息、结果),而不移动焦点",
      "服务器发送事件",
      "暂停动画"
    ],
    "correctIndex": 1,
    "explanation": "实时区域让异步更新(搜索结果、保存确认)由屏幕阅读器朗读,同时焦点保持不动。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "出于无障碍考虑,表单错误应如何与输入框关联？",
    "options": [
      "仅用颜色",
      "仅通过占位符",
      "用 `aria-describedby`/`aria-invalid` 指向错误文本,并为每个字段提供文本标签",
      "仅做全局播报"
    ],
    "correctIndex": 2,
    "explanation": "程序化关联(label for=`id`、用 describedby 关联错误、无效状态标记)让辅助技术和键盘用户也能找到错误,而不仅是视力正常的用户。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "`prefers-reduced-motion` 媒体查询被正确遵循时能防范什么？",
    "options": [
      "慢速网络",
      "色盲",
      "SEO 惩罚",
      "大幅/长时间动画、视差和自动播放运动引起的前庭不适"
    ],
    "correctIndex": 3,
    "explanation": "为提出请求的用户缩短/禁用动画,可避免动效繁重的界面引发头晕/恶心。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "transitions"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "为什么焦点可见性(`:focus-visible`)是无障碍要求,而非锦上添花？",
    "options": [
      "键盘用户依靠焦点指示器导航;隐藏它(用 outline:none 却不提供替代)会让位置无从得知",
      "它看起来更现代",
      "浏览器在点击时要求它",
      "它能改善 SEO"
    ],
    "correctIndex": 0,
    "explanation": "可见的焦点环就是键盘用户的“光标”。在没有样式化替代的情况下移除 outline,会让他们失去方向。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "styling"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "正确的 `<label for>` 关联能为表单控件带来什么？",
    "options": [
      "仅样式",
      "点击 label 会聚焦/点击控件,且其可访问名称自动来自 label 文本",
      "校验",
      "提交"
    ],
    "correctIndex": 1,
    "explanation": "显式的 label 关联免费提供可访问名称和更大的点击目标——这是表单中最廉价的无障碍收益。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "模态框打开时,无障碍期望怎样的焦点管理？",
    "options": [
      "焦点停留在背景触发器上",
      "焦点被完全隐藏",
      "焦点移入对话框,打开期间被限制在其中,关闭时返回触发器",
      "Tab 循环整页"
    ],
    "correctIndex": 2,
    "explanation": "对话框模式:初始焦点在内部、打开期间焦点受限、关闭时恢复焦点——外加 Esc 关闭和带标签的对话框语义。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "component-composition"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "纯图标按钮的可访问名称是什么？",
    "options": [
      "仅它的 SVG title",
      "它的文件名",
      "什么都不需要",
      "来自 `aria-label`(或视觉隐藏文本)的文本,因为图标本身不传达名称"
    ],
    "correctIndex": 3,
    "explanation": "纯图标控件需要显式名称(`aria-label=\"Close\"`),否则屏幕阅读器只会播报一个毫无意义的“按钮”。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "testing"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "与虚拟 DOM 框架相比,为什么 Svelte 的编译产物相对更小？",
    "options": [
      "不随包发布虚拟 DOM 运行时/差异比对逻辑;每个组件的命令式代码对框架的依赖很轻",
      "它把 DOM 内联进 HTML",
      "CSS 被排除在外",
      "组件只能在服务器端运行"
    ],
    "correctIndex": 0,
    "explanation": "编译器把差异比对的知识转移到构建期,因此运行时只剩信号/副作用加上有针对性的 DOM 代码——需要下载和执行的 JS 更少。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "compiler"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "细粒度响应式对大型列表的主要性能优势是什么？",
    "options": [
      "列表只在服务器端渲染",
      "只有读取了变更数据的行/effect 会重跑,而不是对整个列表/树做差异比对",
      "列表不需要 key",
      "DOM 节点从缓存中复用"
    ],
    "correctIndex": 1,
    "explanation": "信号追踪把更新范围限定到变更值的依赖者,因此某一行的编辑不会重渲染它的兄弟行。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "按路由做代码分割如何帮助 SvelteKit 的初始加载？",
    "options": [
      "没有帮助",
      "所有路由总是预加载",
      "初始只加载被访问路由的组件/load JS;其他路由在导航/预加载时才懒加载",
      "代码分割会禁用 SSR"
    ],
    "correctIndex": 2,
    "explanation": "按路由分块让首屏保持精简;随后 `data-sveltekit-preload-*` 会在空闲/悬停时抓取可能的下一批路由。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "一个常见的卡顿成因:effect 每一帧都读写布局属性？",
    "options": [
      "CSS 太多",
      "编译器优化",
      "作用域样式",
      "布局抖动:在同一帧内反复执行 读(offsetHeight)→写→强制重排"
    ],
    "correctIndex": 3,
    "explanation": "读写布局交错会强制同步重排;应先批量读取,再批量写入(或改用 transform/ResizeObserver)。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "effect-runes"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "为什么在冗长且频繁重排的列表中优先使用带 key 的 each 块？",
    "options": [
      "行保持 DOM 身份,因此重排/过滤只触碰被移动的节点,而不是修补所有位置",
      "key 只是风格问题",
      "key 会自动排序",
      "无 key 的列表无法做动画"
    ],
    "correctIndex": 0,
    "explanation": "稳定的身份把 DOM 变动降到最低(并保留焦点/状态)——随着列表增长,性能与正确性收益会叠加。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "loops"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "相比动画化 width/height,`will-change`/transform 动画有什么好处？",
    "options": [
      "没有好处",
      "在合成线程上动画,无需每帧布局/绘制——更流畅的 60fps 运动",
      "元素更大",
      "服务器渲染"
    ],
    "correctIndex": 1,
    "explanation": "transform/opacity 在合成器上动画;布局属性每帧都会让页面重排,在繁忙页面上会掉帧。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "animations"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "惰性的 `$derived` 求值如何在仪表盘中节省开销？",
    "options": [
      "它跳过类型检查",
      "它缓存到磁盘",
      "隐藏/未读取面板的开销大的计算在被显示/读取前不产生任何代价",
      "它预加载数据"
    ],
    "correctIndex": 2,
    "explanation": "拉取式的 derived 只在可见的 effect/DOM 节点读取它们时才计算——屏幕外的控件不会在每次状态变化时消耗 CPU。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "derived-runes"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "保持隐藏面板挂载(CSS visibility)与用 `{#if}` 销毁它之间,性能取舍是什么？",
    "options": [
      "没有取舍",
      "销毁总是更快",
      "CSS 隐藏会自动暂停 JS",
      "挂载可保留状态/焦点并即时重现,但在隐藏时仍要付出 effect/计时器开销;销毁可节省资源,但必须重建状态"
    ],
    "correctIndex": 3,
    "explanation": "逐面板决策:廉价/无状态内容 → 销毁;昂贵/有状态(视频、canvas、编辑器)→ 保持挂载,并在隐藏时暂停其 effect。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "为什么要在 Svelte 应用中审计重型库的打包导入？",
    "options": [
      "来自 ESM 包的具名导入让打包器能丢弃未用代码;默认导入整个库可能把所有内容都打进包里",
      "Svelte 无法做 tree-shaking",
      "库只能在服务器端使用",
      "CSS 占主导"
    ],
    "correctIndex": 0,
    "explanation": "tree-shaking 取决于导入形式与包的 sideEffects 标记——只导入你用到的部分,路由分块才能保持精简。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "`preload-data` 的视口/悬停策略取舍的是什么？",
    "options": [
      "用 SEO 换速度",
      "为可能的下一批路由预取所花的带宽/CPU 与预测命中时更快的感知导航之间的权衡",
      "CSS 正确性",
      "完全放弃 SSR"
    ],
    "correctIndex": 1,
    "explanation": "预加载把加载延迟移到空闲时刻;代价是推测性请求,一旦预测失误就可能被浪费。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "SvelteKit 适配器在部署时负责什么？",
    "options": [
      "编写组件",
      "压缩 CSS",
      "把构建输出适配到托管目标（Node 服务器、静态文件、Vercel/Netlify/Cloudflare 函数……）",
      "生成类型"
    ],
    "correctIndex": 2,
    "explanation": "一套代码，多种运行时：适配器产出各平台期望的服务器/预设/静态输出，并在 `svelte.config.js` 中配置。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "完全静态、没有服务器端点/加载的站点适合哪个适配器？",
    "options": [
      "adapter-node",
      "始终使用 adapter-auto",
      "不需要适配器",
      "adapter-static（所有路由都可预渲染）"
    ],
    "correctIndex": 3,
    "explanation": "当每个路由都能提前构建时，adapter-static 会为任意静态主机产出预渲染的 HTML/资源——无需服务器运行时。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "什么会破坏静态部署：一个获取每请求数据的 `+page.server.js` load？",
    "options": [
      "静态输出是构建时的；依赖请求的服务器 load 无法为匿名静态托管预渲染",
      "什么都不会",
      "CSS 会坏掉",
      "路由会坏掉"
    ],
    "correctIndex": 0,
    "explanation": "每请求的密钥/会话数据需要运行中的服务器（或通过正确适配器的平台函数）——静态文件向所有人提供同一份预先烘焙的响应。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "adapter-node 会产出什么？",
    "options": [
      "仅一个静态文件夹",
      "一个独立的 Node.js 服务器（`build/`），用 `node build` 运行（配合环境变量 `PORT`/`HOST`）",
      "自动生成 Docker 镜像",
      "边缘函数"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node 打包了一个面向虚拟机/容器的自包含服务器，运行时通过 PORT/HOST/ORIGIN 风格的环境变量配置。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "未检测到平台时，`adapter-auto` 会做什么？",
    "options": [
      "猜测使用 Vercel",
      "安装 Node",
      "（带警告地）回退到近乎无操作/静态的输出，并提示你选择具体的适配器",
      "禁用 SSR"
    ],
    "correctIndex": 2,
    "explanation": "自动检测覆盖已知平台；在其他环境它会发出警告而非默默假设——为实现可复现的部署，请选择明确的适配器。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "在 SvelteKit 中，服务器代码与暴露给客户端的配置之间的环境变量有何不同？",
    "options": [
      "所有环境变量都是公开的",
      "客户端环境变量在编译时内联，服务器环境变量在运行时读取——暴露程度相同",
      "没有环境变量系统",
      "`$env/dynamic/private` 仅限服务器；只有带 `PUBLIC_` 前缀的变量（经 `$env/dynamic/public`）才会到达浏览器"
    ],
    "correctIndex": 3,
    "explanation": "私有/公开的划分就是保密边界：API 密钥放在服务器模块/环境变量中，可发布的配置则显式加前缀供客户端使用。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "对于项目站点部署（例如子路径下的 GitHub Pages），配置中的 `paths.base` 解决了什么问题？",
    "options": [
      "给所有资源/链接 URL 加上子路径前缀，使应用从 `/<repo>/` 提供时能正常工作",
      "SEO",
      "路由参数",
      "CSS 哈希"
    ],
    "correctIndex": 0,
    "explanation": "当应用挂载在子路径而非域名根路径下时，`paths.base`（以及相对资源路径）能让 URL 正确解析。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "为什么密钥绝不能放在 `$lib` 中被客户端导入的模块里？",
    "options": [
      "TypeScript 在那里禁止字符串",
      "任何被客户端代码导入的内容都会被打包/发送到浏览器——其中的密钥就是公开的",
      "它们会自动被剥离",
      "仅开发用的文件是安全的"
    ],
    "correctIndex": 1,
    "explanation": "打包即暴露：凭据应放在服务器专属模块（`*.server.js`/私有环境变量）中，绝不要放进浏览器会下载的代码里。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "要让 adapter-static 成功，每个路由都必须满足什么条件？",
    "options": [
      "路由可以随意使用服务器 load",
      "必须全局禁用 SSR",
      "每个页面/端点都必须在构建时可预渲染（没有每请求的服务器数据）",
      "应用需要一个数据库"
    ],
    "correctIndex": 2,
    "explanation": "静态适配器在构建时烘焙响应：任何需要请求时数据（会话、实时数据库）的路由都会失败，或必须改为在客户端获取。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "推送前，哪项验证步骤能证明 SvelteKit 构建可部署？",
    "options": [
      "只靠 `npm run dev` 看起来正常",
      "检查 git status",
      "打开编辑器",
      "用所选适配器执行 `npm run build` 成功，并且（node 时）`node build` 能提供服务 /（静态时）输出文件夹能正确提供服务"
    ],
    "correctIndex": 3,
    "explanation": "开发模式会掩盖部署问题（SSR/预渲染/环境变量）；用真正的适配器构建并提供其输出，才是部署的彩排。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 901,
    "type": "practical",
    "question": "这个组件挂载了两个实例。点击第一个实例的按钮后，每个 `<p>` 分别显示什么？\n\n```svelte\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>+</button><p>{count}</p>\n```",
    "options": [
      "第一个显示 1，第二个仍是 0（按实例的状态）",
      "两个都显示 1（模块共享状态）",
      "两个都保持 0",
      "第二个在延迟后显示 1"
    ],
    "correctIndex": 0,
    "explanation": "实例脚本中的 `$state` 按实例创建，所以点击一个按钮只会改变该实例的 count；另一个实例的 DOM/副作用从不依赖它。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 902,
    "type": "practical",
    "question": "一个计数器改用模块状态。当第二个按钮递增时会发生什么？\n\n```svelte\n<script module>\n  let total = $state(0);\n</script>\n<script>\n  export const inc = () => total++;\n</script>\n<button onclick={inc}>+</button><p>{total}</p>\n```",
    "options": [
      "每个实例保留自己的 total",
      "两个实例共享同一个 `total`，两个段落一起更新",
      "模块变量无法具备响应性",
      "只有被点击的实例更新"
    ],
    "correctIndex": 1,
    "explanation": "`<script module>` 的顶层代码每次模块加载只执行一次，因此其中的 `$state` 是每个实例都读取的单一共享来源。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 903,
    "type": "practical",
    "question": "在 Vite 应用中，对这个组件文件哪种导入方式可行？\n\n```svelte\n<!-- src/lib/Card.svelte -->\n<script>let { title } = $props();</script><h2>{title}</h2>\n```",
    "options": [
      "`import Card from './Card.js'`",
      "`import { Card } from './Card.svelte'`",
      "`import Card from './Card.svelte'`",
      "`require('./Card')`"
    ],
    "correctIndex": 2,
    "explanation": "`.svelte` 组件的默认导出就是组件构造函数（由 Vite 插件编译），所以导入路径必须包含 `.svelte` 扩展名，并以默认导入方式引入。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "vite-plugin"
    ]
  },
  {
    "id": 904,
    "type": "practical",
    "question": "挂载后的样式：这个文件中的作用域样式 `h2 { color: red }` 会应用到哪个元素？\n\n```svelte\n<h2>Hi</h2>\n<style>h2 { color: red; }</style>\n```\n它被用在一个自身也渲染 `<h2>` 的父组件内部。",
    "options": [
      "子组件和父组件的 `<h2>` 都应用",
      "都不应用——样式块是无效的",
      "仅当父组件导入该样式时",
      "只应用到这个组件中编写的 `<h2>`（编译器把它的选择器哈希到自己的元素上）"
    ],
    "correctIndex": 3,
    "explanation": "哈希类只会加到该组件标记所创建的元素上；父组件自己的 `<h2>` 属于不同的作用域，不受影响。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "components",
      "styling"
    ]
  },
  {
    "id": 905,
    "type": "practical",
    "question": "一个布局组件的 children 标记读取了只有父组件定义的变量。下面的代码片段要怎样才能编译通过？\n\n```svelte\n<!-- Layout.svelte -->\n<script>let { children } = $props();</script>\n<main>{@render children()}</main>\n<!-- Parent: -->\n<Layout><p>{user.name}</p></Layout>\n```",
    "options": [
      "什么都不用做——代码原样即可，代码片段在父作用域中解析",
      "把 `user` 作为属性加到 Layout",
      "把 children 包进一个 store",
      "改用 `<slot>`"
    ],
    "correctIndex": 0,
    "explanation": "代码片段是闭包，捕获其定义处（父组件）的作用域，因此即便由 Layout 渲染，`user` 仍在标记编写处解析。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "components",
      "snippets"
    ]
  },
  {
    "id": 906,
    "type": "practical",
    "question": "这个组件以 `<Badge text=\"New\"/>` 被使用了两次。渲染结果是什么？\n\n```svelte\n<script>let n = 0; let { text } = $props(); n++;</script>\n<span>{text} #{n}</span>\n```",
    "options": [
      "第一个 `#1`，第二个 `#2`（共享）",
      "两个 span 都以 `#1` 结尾（实例脚本按实例运行，每次都从 0 开始）",
      "两个都是 `#2`",
      "因初始化期间修改而编译报错"
    ],
    "correctIndex": 1,
    "explanation": "每次挂载都从头执行实例脚本：两个实例各自独立地让 `n` 从 0 开始递增到 1。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 907,
    "type": "practical",
    "question": "一个 `.svelte.ts` 计数器模块被两个组件导入。两个按钮都调用 `counter.inc()`。点击两次（每个组件各一次）后，每个组件中的共享 `<p>` 显示：\n\n```svelte\n// counter.svelte.ts\nexport const counter = { n: $state(0), inc() { this.n++; } };\n```",
    "options": [
      "两个都是 0（模块不共享状态）",
      "各自是 1",
      "两个都是 2（同一个响应式模块实例）",
      "取决于导入顺序"
    ],
    "correctIndex": 2,
    "explanation": "模块单例只求值一次：两个组件导入的是同一个 `counter` 对象，其 `$state` 字段是同一个共享的响应式来源。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 908,
    "type": "practical",
    "question": "哪段代码能正确地把这个组件注册为可在纯 HTML 中作为 `<my-widget>` 使用的自定义元素？\n\n```svelte\n<svelte:options customElement=\"my-widget\"/>\n<script>let { label = 'Hi' } = $props();</script><span>{label}</span>\n```",
    "options": [
      "只有手动添加 `tagName` 后才能用",
      "自定义元素需要一个包装的 `.js` 文件",
      "它会变成 `<MyWidget>`",
      "已经可以了——`<my-widget>` 就是该自定义元素的标签"
    ],
    "correctIndex": 3,
    "explanation": "`customElement` 选项让编译器把组件包装成一个以该标签名注册的 Web Component。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 909,
    "type": "practical",
    "question": "父组件显式传入一个代码片段属性。`Wrap` 内部会渲染出什么？\n\n```svelte\n<!-- Parent -->\n{#snippet footer()}<small>bye</small>{/snippet}\n<WrapTODO {footer} />\n<!-- Wrap -->\n<script>let { footer } = $props();</script><div>{@render footer()}</div>\n```",
    "options": [
      "在 Wrap 调用处渲染出 `<small>bye</small>`",
      "无样式的字面文本 'bye'",
      "什么都不渲染——代码片段不能作为属性",
      "报错：footer 不是组件"
    ],
    "correctIndex": 0,
    "explanation": "代码片段值是一等属性；Wrap 在它选择的位置渲染父组件定义的代码片段。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "components",
      "snippets"
    ]
  },
  {
    "id": 910,
    "type": "practical",
    "question": "重排此文件中的块，只有在……时才会报错：\n\n```svelte\n<style>p{color:blue}</style>\n<p>text</p>\n<script>let x = 1;</script>\n```",
    "options": [
      "script 块必须放在最前面",
      "从不报错——块顺序是自由的，这段代码能编译并渲染出蓝色的 'text'",
      "style 块必须放在最后",
      "标记必须放在最前"
    ],
    "correctIndex": 1,
    "explanation": "编译器能以任意顺序识别顶层区域；在编译输出中，位于标记之后的 script 依然会在渲染前完成初始化。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 911,
    "type": "practical",
    "question": "运行时这个段落包含什么？\n\n```svelte\n<script>let html = '<b>Bold</b>';</script>\n<p>{@html html}</p>\n```",
    "options": [
      "字面文本 `<b>Bold</b>`",
      "文本 'undefined'",
      "加粗渲染的文本（标签被解析为 HTML）",
      "转义后的 `&lt;b&gt;` 字符串"
    ],
    "correctIndex": 2,
    "explanation": "`{@html}` 把字符串作为标记而非文本插入，因此 `<b>` 会创建真正的加粗元素——仅限可信输入。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "在 each 块内部，下面的代码片段中 `{@const label}` 提供了什么？\n\n```svelte\n{#each users as u}\n  {@const label = u.name.toUpperCase()}\n  <li>{label}</li>\n{/each}\n```",
    "options": [
      "循环之后对整个组件可用的 `label`",
      "什么也没有——`@const` 仅限脚本",
      "一个全局常量",
      "仅在该次迭代的块作用域内可用的 `label`"
    ],
    "correctIndex": 3,
    "explanation": "`{@const}` 是块作用域的，每次迭代重新计算——这是循环内局部派生名称的惯用法。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "向用户展示 JSON 片段时，写出的文本是什么？\n\n```svelte\n<p>Use {'{'} \"key\": 1 {'}'}</p>\n```",
    "options": [
      "带字面花括号的 `Use { \"key\": 1 }`",
      "编译错误",
      "'Use' 之后什么也没有",
      "`Use undefined`"
    ],
    "correctIndex": 0,
    "explanation": "花括号表达式 `{'{'}` 会输出字面花括号，这是在正文中展示 JSON/代码花括号的标准转义方式。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "哪个元素会获得 `active` 类，当 `tab` 为 'settings' 时？\n\n```svelte\n<script>let tab = $state('settings');</script>\n<button class=\"tab\" class:active={tab === 'settings'}>Settings</button>\n```",
    "options": [
      "没有元素——类指令会替换静态类",
      "该按钮（静态 'tab' 加上条件性的 'active'）",
      "仅当 tab 为真值时；字符串 'settings' 会失败",
      "因混用而编译报错"
    ],
    "correctIndex": 1,
    "explanation": "`class:` 只切换它自己的类，并与已存在的静态 `class=\"tab\"` 组合。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "styling"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "一个组件通过标记提供页面标题。正确的标签是什么？\n\n```svelte\n<svelte:head><title>Dashboard</title></svelte:head>\n<main>...</main>\n```",
    "options": [
      "它会渲染一个不可见的 `<title>`，位于 `<main>` 内",
      "组件中的 head 内容会被丢弃",
      "无论组件挂载在哪里，这都会把 `<title>` 提升到文档 head 中",
      "标题上需要 `bind:`"
    ],
    "correctIndex": 2,
    "explanation": "编译器/运行时会把 `<svelte:head>` 的内容迁移到真正的文档 head，因此任何已挂载的组件都能贡献 head 标签。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "把未知属性转发到按钮：哪种标记能实现？\n\n```svelte\n<script>let { label, ...rest } = $props();</script>\n<button {...rest}>{label}</button>\n```",
    "options": [
      "`bind:rest` 会双向绑定它们",
      "`{rest}` 会把对象当作文本渲染",
      "什么也不行——rest 不能用在标记中",
      "`{...rest}` 把剩余的属性展开为特性"
    ],
    "correctIndex": 3,
    "explanation": "展开会把 rest 的每个属性作为特性/属性应用，这是包装组件的标准转发模式。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "props"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "数据驱动的标签：`kind` 为 'section'。渲染出哪个元素？\n\n```svelte\n<script>let { kind } = $props();</script>\n<svelte:element this={kind} class=\"box\">Hi</svelte:element>\n```",
    "options": [
      "一个 `<section class=\"box\">` 元素",
      "DOM 中一个 `<svelte:element>` 字面标签",
      "什么也不渲染——不支持动态标签",
      "一个注释占位符"
    ],
    "correctIndex": 0,
    "explanation": "`<svelte:element this={kind}>` 会创建 `kind` 在运行时解析出的那个名称对应的元素。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "当 `maybe` 为 `undefined` 时，这段代码渲染出什么？\n\n```svelte\n<script>let maybe;</script>\n<p>[{maybe}]</p>\n```",
    "options": [
      "`[undefined]`",
      "`[]`——空值插值为空",
      "`[null]`",
      "运行时错误"
    ],
    "correctIndex": 1,
    "explanation": "空值表达式会在方括号之间产生一个空文本节点。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "```\n{@debug pair}\n```\n\n被加在一个计数器下方。控制台日志何时更新？",
    "options": [
      "编译时一次",
      "在任意位置每次点击时",
      "每当组件更新且 `pair` 发生变化时（仅开发环境，生产环境会被移除）",
      "从不更新——debug 标签是无效的"
    ],
    "correctIndex": 2,
    "explanation": "`{@debug}` 在开发构建中于更新时记录指定名称的值，生产环境会被移除。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "devtools"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "一段注释\n\n```\n<!-- draft -->\n```\n\n在标记中：什么会发送到浏览器？",
    "options": [
      "注释总是原样保留",
      "它会变成一个文本节点 'draft'",
      "它会破坏解析器",
      "编译器默认丢弃 HTML 注释（除非通过选项保留）"
    ],
    "correctIndex": 3,
    "explanation": "标记中的注释会被解析器消费，默认不会输出，从而保持生产环境 HTML 干净。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "compiler"
    ]
  },
  {
    "id": 921,
    "type": "practical",
    "question": "按钮被点击一次后，渲染结果是什么？\n\n```svelte\n<script>\n  let n = $state(1);\n  let doubled = $derived(n * 2);\n</script>\n<button onclick={() => n++}>inc</button>\n<p>{n}/{doubled}</p>\n```",
    "options": [
      "`2/4` — 派生值会为段落 effect 惰性重新计算",
      "`1/2` — 派生值只在创建时计算一次",
      "`2/2`",
      "Doubled 显示 'undefined'"
    ],
    "correctIndex": 0,
    "explanation": "点击后，段落 effect 会读取这两个信号；此时 `n` 为 2，已标记为脏的派生值在读取时重新计算为 4。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 922,
    "type": "practical",
    "question": "在 effect 中，`untrack()` 包裹了对 `theme` 的一次读取。当只有 `theme` 变化时会发生什么？\n\n```svelte\n<script>\n  let theme = $state('light'); let clicks = $state(0);\n  $effect(() => { clicks; untrack(() => theme); log(theme); });\n</script>\n```",
    "options": [
      "effect 重新运行（theme 被隐式追踪）",
      "仅 theme 变化时 effect 不会重新运行 — 未被追踪的读取不会订阅任何东西",
      "effect 之后再也不会运行",
      "theme 在全局范围内变为非响应式"
    ],
    "correctIndex": 1,
    "explanation": "`untrack` 只查看 theme 的当前值而不注册依赖，因此只有被追踪的 `clicks` 能触发重新运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "一个 `$state` 数组通过 `push` 被修改。哪个输出会响应式更新？\n\n```svelte\n<script>let items = $state(['a']);</script>\n<button onclick={() => items.push('b')}>add</button>\n{#each items as i}<span>{i}</span>{/each}\n```",
    "options": [
      "在重新赋值之前两个 span 都不存在",
      "只有在导航之后",
      "出现第二个 span 'b'（代理数组会通知读取 length/索引的订阅者）",
      "each 块在 push 时会报错"
    ],
    "correctIndex": 2,
    "explanation": "`$state` 代理会追踪 length/索引，因此 push 会通知 each 块的 effect，从而追加新行。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "菱形依赖检查：当 `a` 变为 10 后，段落显示什么？\n\n```svelte\n<script>\n  let a = $state(1);\n  let b = $derived(a + 1);\n  let c = $derived(a * 10);\n  let d = $derived(b + c);\n</script>\n<button onclick={() => a = 10}>go</button><p>{d}</p>\n```",
    "options": [
      "`12`（一个分支过期：11 + 1）",
      "`101`",
      "`11`",
      "`111`（b=11，c=100，结果一致收敛）"
    ],
    "correctIndex": 3,
    "explanation": "推拉式信号会在 effect 运行前让整个依赖图收敛：b 和 c 都反映 a=10，因此 d 为 11+100=111，不会出现故障中间态。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 925,
    "type": "practical",
    "question": "调用 `flushSync(() => count++)` 后立即读取 DOM 段落，得到的是：\n\n```svelte\n<script>let count = $state(0);</script>\n<button onclick={() => { flushSync(() => count++); seen = para.textContent; }}>x</button>\n<p bind:this={para}>{count}</p>\n```",
    "options": [
      "新值 '1' — flushSync 在返回前强制执行了 effect/DOM 更新",
      "旧值 '0'（flush 是异步的）",
      "一个错误：flushSync 仅适用于服务端",
      "`seen` 保持 undefined"
    ],
    "correctIndex": 0,
    "explanation": "`flushSync` 同步清空待处理的 effect，因此之后的 DOM 读取能看到更新后的文本。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "尽管标记中读取的 `price` 会变化，effect 却只在挂载时打印日志。为什么？\n\n```svelte\n<script>\n  let price = $state(5);\n  $effect(() => { console.log(untrack(() => price)); });\n</script>\n<button onclick={() => price++}>up</button><p>{price}</p>\n```",
    "options": [
      "effect 无法读取 $state",
      "唯一的读取位于 `untrack` 内，因此该 effect 不订阅任何内容，只运行一次",
      "price 在 effect 内不是响应式的",
      "console.log 被剥离了"
    ],
    "correctIndex": 1,
    "explanation": "由于没有被追踪的读取，该 effect 没有任何依赖：它只在挂载后运行一次初始过程，之后再也不会运行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "一次变更后，一个派生值被两个 effect 读取。它的函数会运行多少次？\n\n```svelte\n<script>\n  let n = $state(2);\n  let expensive = $derived.by(() => { runs++; return n * 100; });\n</script>\n```",
    "options": [
      "每个读取它的 effect 一次",
      "从不 — 派生值永远是惰性的",
      "每个运行周期一次（带缓存），而不是每个读取者一次",
      "整个应用每次渲染一次"
    ],
    "correctIndex": 2,
    "explanation": "在每个脏周期内做记忆化：第一个读取者重新计算并缓存，第二个读取者复用该结果，直到某个依赖发生变化。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "'双倍显示' 的旧式 `$:` 写法：当 `n` 变为 5 后显示什么？\n\n```svelte\n<script>\n  let n = 1;\n  $: doubled = n * 2;\n</script>\n<button onclick={() => n = 5}>set</button><p>{doubled}</p>\n```",
    "options": [
      "`2` — 旧式标签只运行一次",
      "旧式模式下为 `undefined`",
      "混合模式导致编译错误",
      "`10` — n 被重新赋值时，响应式语句会在更新前重新运行"
    ],
    "correctIndex": 3,
    "explanation": "对 `n` 的赋值会在更新阶段之前触发 `$:` 语句，因此标记看到的是 doubled=10。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "同样的旧式组件，但处理函数执行的是修改而非重新赋值：\n\n```\nonclick={() => obj.x++}\n```\n\n使用普通的 `let obj = {x:1}` 和 `$: doubled = obj.x*2`。会发生什么？",
    "options": [
      "什么都不更新 — 旧式响应式基于赋值；`obj` 从未被重新赋值",
      "doubled 更新为 4（旧式模式会代理对象）",
      "在编译时抛出错误",
      "doubled 在一个 tick 后更新"
    ],
    "correctIndex": 0,
    "explanation": "没有重新赋值，编译器的失效机制就不会触发；旧式代码必须重新赋值（`obj = {...obj}`）— 这与 `$state` 代理不同。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "在处理函数内，+1 之后直接读取 `$state` 并放入 `console.log`：记录的是什么值？\n\n```svelte\n<script>let n = $state(0);</script>\n<button onclick={() => { n++; console.log(n); }}>x</button>\n```",
    "options": [
      "总是上一个值（状态只异步更新视图）",
      "`1` — 变量本身是同步更新的；只有 DOM effect 被调度",
      "在 effect 之外为 undefined",
      "挂载时的过期快照"
    ],
    "correctIndex": 1,
    "explanation": "写入会立即更新信号值；调度只影响 DOM effect，而不影响变量可读取的当前值。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 931,
    "type": "practical",
    "question": "这个旧式块在什么时候运行？\n\n```svelte\n<script>\n  let count = 0;\n  $: console.log('count is', count);\n</script>\n<button on:click={() => count++}>+</button>\n```",
    "options": [
      "只在挂载时",
      "从不 — console 被剥离了",
      "在挂载时，以及 `count` 被重新赋值后的每次更新之前",
      "只在 SSR 期间"
    ],
    "correctIndex": 2,
    "explanation": "响应式语句会在初始时运行，并在所引用的响应式变量被重新赋值时、DOM 更新之前运行。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "点击两次后，段落显示：\n\n```svelte\n<script>\n  let items = [1];\n  $: doubled = items.map(i => i * 2);\n</script>\n<button on:click={() => items.push(2)}>add</button>\n<p>{doubled}</p>\n```",
    "options": [
      "`[2,4]` — push 被追踪",
      "一个错误",
      "`undefined`",
      "`[2]` — 修改不会触发旧式响应式"
    ],
    "correctIndex": 3,
    "explanation": "`items` 从未被重新赋值，因此 `$:` 块永远不会重新运行；修复方法是写成 `items = [...items, 2]`（或迁移到 `$state`）。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "state-runes"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "将下面的块迁移到 runes，对于纯粹的派生值，哪个是正确的等价写法？\n\n```svelte\n<script>\n  let price = $state(10); let qty = $state(3);\n  $: total = price * qty;\n</script>\n```",
    "options": [
      "`let total = $derived(price * qty)`",
      "`$effect(() => { total = price * qty; })`",
      "`let total = $state(price * qty)`",
      "`$: total = price * qty` 保持不变"
    ],
    "correctIndex": 0,
    "explanation": "纯计算应放在 `$derived` 中；`$state(initial)` 会冻结第一个乘积，而用 effect 复制值会增加额外的周期。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactive-statements",
      "derived-runes"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "一个旧式 `$:` 块读取 `window.innerWidth`。在 SSR 期间它会：\n\n```svelte\n<script>\n  $: w = typeof window !== 'undefined' ? window.innerWidth : 0;\n</script>\n```",
    "options": [
      "崩溃，因为 `$:` 在服务端从不运行",
      "在服务端渲染时运行，守卫使其得到 0，然后在客户端的 resize 处理中更新",
      "自动访问经过 polyfill 的 `window`",
      "完全剥离该块"
    ],
    "correctIndex": 1,
    "explanation": "这个守卫正是应对 SSR 的标准模式：`$:` 在初始的服务端渲染时也会执行，因此必须对浏览器全局对象加以守卫。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "server-side-rendering"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "顺序检查：旧式派生值 `full` 在标记中使用。`first` 改变后，段落 effect 运行时 `full` 是什么？",
    "options": [
      "过期（旧的 first 值）",
      "在下一个 tick 之前为 undefined",
      "最新的 — `$:` 语句在 DOM 更新阶段之前运行",
      "取决于声明顺序，可能混乱"
    ],
    "correctIndex": 2,
    "explanation": "响应式语句的执行顺序在渲染之前，这是它们的约定：当标记或 effect 读取派生值时，它们已经是最新的。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "这个 `$:` 块的触发集合包含哪些变量？\n\n```svelte\n<script>\n  let a = 1; let b = 2; let c = 3;\n  $: doubled = a * 2;\n</script>\n```\n（点击只会重新赋值 `b` 或 `c`）",
    "options": [
      "`a`、`b` 和 `c`（所有组件变量）",
      "`doubled` 本身",
      "没有 — 标签需要数组",
      "只有 `a` — 读取定义了依赖"
    ],
    "correctIndex": 3,
    "explanation": "被引用的响应式读取（`a`）才是触发器；无关的重新赋值不会使该块重新运行。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "把旧式的日志 `$:` 转换为 runes — 正确的写法：\n\n```svelte\n<script>\n  let name = $state('Ada');\n  // was: $: console.log(name);\n</script>\n```",
    "options": [
      "`$effect(() => { console.log(name); })`",
      "`let logged = $derived(console.log(name))`",
      "`$state(() => console.log(name))`",
      "保留 `$:` — 日志需要旧式写法"
    ],
    "correctIndex": 0,
    "explanation": "副作用（日志）应放在 `$effect` 中，它会追踪 `name` 并重新运行；`$derived` 用于纯值。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactive-statements",
      "effect-runes"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "一个组件混用了\n\n```\nlet x = $state(0)\n```\n\n和 `$:` 标签。哪项是对的？",
    "options": [
      "两个系统可以在同一个组件中协同工作",
      "使用 rune 会让组件进入 runes 模式 — 普通 `let` 不是响应式的，`$:` 也不再是模型",
      "`$:` 胜出，runes 被忽略",
      "它只带警告地编译为旧式模式"
    ],
    "correctIndex": 1,
    "explanation": "模式是按组件决定的：只要使用了任何一个 rune，就整体采用 runes 语义。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "旧式守卫模式：让 `$:` 的副作用在首次渲染时不运行。哪种写法是惯用的？\n\n```svelte\n<script>\n  let started = false;\n  $: if (started) { /* run */ }\n</script>\n```",
    "options": [
      "删除 `$:` 标签",
      "把它移到标记中",
      "把主体包在 `if (started)` 中，并适当地设置 `started`/值",
      "使用 `untrack`"
    ],
    "correctIndex": 2,
    "explanation": "由于响应式语句在初始化时也会运行，started 标志（或首次运行跳过的变量）是实现仅挂载时运行的标准守卫。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "lifecycle"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "在旧式模式下重新赋值 `user = { name: 'Grace' }` 之后，\n\n```\n$: greeting = 'Hi ' + user.name\n```\n\n的结果是：",
    "options": [
      "永远是 `Hi <old>`（对象按值处理）",
      "编译错误：嵌套修改",
      "空字符串",
      "在下一次更新时为 `Hi Grace`（重新赋值触发）"
    ],
    "correctIndex": 3,
    "explanation": "重新赋值会使 `user` 失效，从而在更新前用新对象的 name 重新运行该块。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 941,
    "type": "practical",
    "question": "父组件没有传入 `label`。渲染结果是什么？\n\n```svelte\n<!-- Child -->\n<script>let { label = 'Save' } = $props();</script>\n<button>{label}</button>\n<!-- Parent: <Child/> -->\n```",
    "options": [
      "一个显示 'Save' 的按钮（undefined 属性的默认值）",
      "一个空按钮",
      "'undefined'",
      "编译错误"
    ],
    "correctIndex": 0,
    "explanation": "当属性被省略或为 undefined 时，解构默认值生效，按钮因此显示回退文本。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "为什么父组件的 `bind:count` 在这里编译失败？\n\n```svelte\n<!-- Child -->\n<script>let { count } = $props();</script>\n<!-- Parent: <Child bind:count={n}/> -->\n```",
    "options": [
      "父组件不能绑定数字",
      "`count` 没有声明为 `$bindable()`，因此不允许子组件向父组件写入",
      "绑定需要父组件先有 `$state`",
      "语法应为 `bind-count`"
    ],
    "correctIndex": 1,
    "explanation": "双向绑定需要在子组件一侧通过 `$bindable()` 显式启用；否则 `bind:` 在设计上就是编译错误。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "使用 `let { title: heading } = $props()` 时，父组件把 `title` 从 'A' 更新为 'B'。子组件的 heading 显示：",
    "options": [
      "永远是 'A'（重命名只复制一次）",
      "空的 heading",
      "'B' — 解构后的属性通过 getter 保持响应式",
      "同时显示 A 和 B"
    ],
    "correctIndex": 2,
    "explanation": "重命名只是本地别名；底层的属性访问器仍然活跃，因此新值会传递进来。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 944,
    "type": "practical",
    "question": "包装组件转发：传给包装组件的 `data-testid` 会被哪个子元素接收？\n\n```svelte\n<script>let { label, ...rest } = $props();</script>\n<button {...rest}>{label}</button>\n<!-- <Wrap label=\"Go\" data-testid=\"go-btn\"/> -->\n```",
    "options": [
      "没有元素接收 — 多余的属性被丢弃",
      "包装组件的根文本节点",
      "未知属性导致编译错误",
      "内部的 `<button>` 通过 rest 展开获得 `data-testid=\"go-btn\"`"
    ],
    "correctIndex": 3,
    "explanation": "`...rest` 收集未声明的属性，展开后把它们作为属性应用到 button 上。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "template-syntax"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "子组件在本地自增了不可绑定的属性。点击后父组件的值是：\n\n```svelte\n<!-- Child -->\n<script>let { count } = $props();</script>\n<button onclick={() => count++}>{count}</button>\n<!-- Parent: n = 5, <Child count={n}/> -->\n```",
    "options": [
      "父组件保持 5；在父组件传入新值之前，只有子组件的本地副本显示 6",
      "父组件的 `n` 自动变为 6",
      "编译错误：属性是 const",
      "子组件和父组件都重置为 0"
    ],
    "correctIndex": 0,
    "explanation": "不可绑定的属性是单向的：本地重新赋值只影响子组件的变量，当父组件下次以变化的属性渲染时会被覆盖。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "带类型的属性：哪种声明会让父组件中的 `count=\"many\"` 成为类型错误？\n\n```svelte\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n```",
    "options": [
      "都没有 — 运行时会把字符串强制转换",
      "就是这一种：语言工具会依据 Props 检查父组件的属性（string ≠ number）",
      "只有使用 JSDoc 时",
      "属性从不进行跨文件检查"
    ],
    "correctIndex": 1,
    "explanation": "Props 接口就是语言工具在每个使用点所执行的契约。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "父组件省略了一个没有默认值的必填类型属性。运行时行为：",
    "options": [
      "在挂载时抛出错误",
      "默认为空字符串",
      "属性读取为 `undefined`；TS 会标记调用处，但运行时不会抛出错误",
      "组件被跳过"
    ],
    "correctIndex": 2,
    "explanation": "必填性只是类型层面的契约；运行时缺失时它就是 `undefined`（标记会渲染为空）。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "回调属性接线：哪段父组件代码能正确处理子组件的保存？\n\n```svelte\n<!-- Child: let { onsave } = $props(); ... onsave(data) -->\n```",
    "options": [
      "只用 `<Child on:save={save} />`（runes 已移除该写法）",
      "`<Child bind:onsave={save} />`",
      "`<Child save={save} />`（名称必须匹配）",
      "`<Child onsave={(d) => save(d)} />`"
    ],
    "correctIndex": 3,
    "explanation": "回调属性就是普通的函数属性：父组件提供 `onsave`，子组件调用它 — `on*` 命名只是一种约定，而不是指令语法。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "一个带默认值的 `$bindable` 属性：父组件先省略它，之后以编程方式设置。子组件看到的是：",
    "options": [
      "最初是默认值，之后在传入时变为父组件的新值（bindable 作为入站属性仍然是普通属性）",
      "省略时出错",
      "在用户编辑之前什么都不显示",
      "永远是默认值"
    ],
    "correctIndex": 0,
    "explanation": "`$bindable()` 只是增加了回写权限；入站数据流和默认值的行为与普通属性相同。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "rest 属性的响应式：父组件改变 `theme`，子组件只通过 `...rest` 将其转发到 div。该 div 的 `data-theme`：",
    "options": [
      "保持挂载时的值（rest 是快照）",
      "更新 — rest 对象通过其 getter 保持响应式",
      "变为 undefined",
      "需要 `$bindable`"
    ],
    "correctIndex": 1,
    "explanation": "未被解构的 rest 是一个实时的属性视图，因此转发的属性会跟随父组件的变化。",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "点击内层 span 会冒泡到外层 div。会输出什么？\n\n```svelte\n<div onclick={() => console.log('outer')}>\n  <span onclick={(e) => { console.log('inner'); }} x>hi</span>\n</div>\n```",
    "options": [
      "只有 'inner'",
      "'outer' 然后 'inner'",
      "'inner' 然后 'outer'（冒泡，除非被阻止）",
      "都不会输出 —— 嵌套处理器会冲突"
    ],
    "correctIndex": 2,
    "explanation": "DOM 冒泡先运行目标元素的处理器，再运行祖先元素的处理器 —— Svelte 传递原生事件，因此 `e.stopPropagation()` 是阻止它的方式。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "相同标记，在内层处理器中加入 `e.stopPropagation()`。点击 span 会输出：",
    "options": [
      "'inner'、'outer'",
      "只有 'outer'",
      "什么都没有",
      "只有 'inner'"
    ],
    "correctIndex": 3,
    "explanation": "阻止传播可防止同一事件的祖先处理器在目标处理器之后运行。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "在此输入框中按 Enter 键会触发提交逻辑。什么使它完整？\n\n```svelte\n<input\n  onkeydown={(e) => { if (e.key === 'Enter') submit(); }}\n  placeholder=\"Name\" />\n```",
    "options": [
      "它已经可以工作 —— 处理器中是原生 KeyboardEvent",
      "需要一个 keypress 库",
      "对于输入框，`e.key` 总是 'Enter'",
      "必须使用 `on:key` 指令"
    ],
    "correctIndex": 0,
    "explanation": "键盘事件原生带有 `e.key`；在处理器中判断 Enter 就是完整的模式。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "accessibility"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "在委托处理器中读取被点击列表项的 dataset：\n\n```svelte\n<ul onclick={(e) => open(e.currentTarget.dataset.id)}>\n  <li data-id=\"42\">Answer</li>\n</ul>\n```\n（点击 `<li>`）",
    "options": [
      "输出 `<ul>` 的 id（currentTarget 是处理器的宿主）",
      "`e.currentTarget` 是 `<ul>`，所以要拿到 42 需要用 `e.target`（li）",
      "委托事件上无法使用 dataset",
      "会报错：在 Svelte 中 currentTarget 为 null"
    ],
    "correctIndex": 1,
    "explanation": "`currentTarget` 是处理器挂载的位置（ul），而 `target` 是实际被点击、带有 `data-id` 的 li。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "从旧版子组件事件派发迁移到 runes：哪一组父/子写法是正确的？",
    "options": [
      "子组件：`createEventDispatcher`；父组件：`on:save`",
      "子组件调用 `window.dispatchEvent`；父组件全局监听",
      "子组件以数据调用 `onsave` prop；父组件传入 `onsave={(d) => ...}`",
      "父组件通过 `bind:this` 读取子组件并轮询"
    ],
    "correctIndex": 2,
    "explanation": "runes 的惯用法是名为 `on*` 的回调 prop，用带类型的函数 prop 取代事件派发辅助函数。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "props"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "表单内带有 `onclick` 处理器的按钮不应提交：添加什么可以阻止提交？",
    "options": [
      "runes 模式下的 `preventDefault` 修饰符语法 `|preventDefault`",
      "无需添加 —— onclick 总会取消提交",
      "用 `<div>` 包裹它",
      "在按钮上写 `type=\"button\"`（表单中默认 type 是 submit）"
    ],
    "correctIndex": 3,
    "explanation": "在表单中按钮默认为 `type=\"submit\"`；显式的 `type=\"button\"`（或在处理器中 preventDefault）会阻止提交。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "一次点击需要两个处理器。哪种组合在 Svelte 5 中有效？",
    "options": [
      "一个处理器同时调用两者：`onclick={() => { a(); b(); }}`，或展开包含处理器的 props 对象",
      "`onclick={a} onclick={b}`（编译器会合并）",
      "旧式 `on:click|once` 链",
      "不可能 —— 应使用 addEventListener"
    ],
    "correctIndex": 0,
    "explanation": "单个 `on*` 属性只容纳一个函数；应在其中组合，或通过展开的处理器对象组合。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "在带清理的 `$effect` 中添加全局 keydown 监听器 —— 正确的模式：\n\n```svelte\n$effect(() => {\n  const h = (e) => { if (e.key === 'Escape') close(); };\n  window.addEventListener('keydown', h);\n  return () => window.removeEventListener('keydown', h);\n});\n```",
    "options": [
      "会泄漏：removeEventListener 需要同一引用（这里确实有）",
      "有效 —— 清理函数在重新运行/卸载时移除监听器",
      "清理函数从不运行",
      "effect 不能操作 window"
    ],
    "correctIndex": 1,
    "explanation": "在 effect 返回的清理函数中用同一引用移除，是正确的命令式监听器生命周期。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "events",
      "effect-runes"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "在行处理器中检测 Shift 点击：哪个属性可以区分它？",
    "options": [
      "`e.detail.shift`",
      "Svelte 的 `|shift` 修饰符",
      "原生 MouseEvent 上的 `e.shiftKey === true`",
      "CSS `:shift`"
    ],
    "correctIndex": 2,
    "explanation": "修饰键是标准的 MouseEvent 属性（`shiftKey`、`ctrlKey`、`altKey`、`metaKey`），在原生处理器事件中可用。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "卸载列表后，点击原先某一行的位置（现在是另一个元素）不会触发旧的行处理器，因为：",
    "options": [
      "处理器会保留在已分离的节点上并照常触发",
      "浏览器只删除内联处理器",
      "处理器需要在 onDestroy 中手动移除",
      "Svelte 会随元素的 effect 拆除监听器（委托或直接）"
    ],
    "correctIndex": 3,
    "explanation": "模板附加的监听器由运行时的 effect 清理所管理 —— 无需手动维护 DOM 监听器。",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "lifecycle"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "输入 'Grace'，然后以编程方式清空输入框（在按钮中执行 `name = ''`）。该字段显示：\n\n```svelte\n<script>let name = $state('Ada');</script>\n<input bind:value={name} />\n<button onclick={() => name = ''}>clear</button>\n```",
    "options": [
      "为空 —— 双向绑定会把程序化写入同步到控件",
      "'Grace' 卡在字段中",
      "仅在重新挂载后更新",
      "输入的文本被 'Ada' 覆盖"
    ],
    "correctIndex": 0,
    "explanation": "`bind:value` 双向流动：用户输入会写入 `name`，而给 `name` 赋值会写入输入框的值。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "带有 `bind:group={sizes}` 的复选框组，值为 'S'/'M'/'L'。先勾选 M 再勾选 S 后，`sizes` 等于：",
    "options": [
      "`'M'`（仅最后勾选的）",
      "按勾选顺序包含 'M' 和 'S' 的数组（组会切换数组成员资格）",
      "始终为排序后的 `['S','M','L']`",
      "`null`"
    ],
    "correctIndex": 1,
    "explanation": "复选框组维护一个已勾选值的数组；而使用相同绑定的单选按钮只保存单个值。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "单选按钮组\n\n```\nbind:group={plan}\n```\n\n选项为 basic/pro/team。点击 'team' 会把 `plan` 设为：",
    "options": [
      "`['team']` 数组",
      "单选按钮的 DOM 节点",
      "`'team'`（单个选中值）",
      "提交前没有任何值"
    ],
    "correctIndex": 2,
    "explanation": "单选按钮通过组绑定共享一个值 —— 勾选一个就会设置它，并隐式取消其他项。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "数字输入框的类型转换：向\n\n```\n<input type=\"number\" bind:value={qty}>\n```\n\n输入 `42` 会使 `qty` 变为：",
    "options": [
      "字符串 '42'",
      "始终是 NaN",
      "在失焦前是 undefined",
      "数字 `42`（绑定会根据输入类型进行转换）"
    ],
    "correctIndex": 3,
    "explanation": "number/range 绑定会把字符串转换为数字，因此模板/处理器中的算术运算无需手动解析。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "测量可调整大小的 div：`bind:clientWidth` 在何时更新：",
    "options": [
      "元素宽度变化时（由 ResizeObserver 支持，只读）",
      "仅在你手动添加的 window resize 事件上",
      "从不 —— 尺寸是静态的",
      "你给它赋值时"
    ],
    "correctIndex": 0,
    "explanation": "尺寸绑定是由运行时维护的只读测量值，每当布局改变盒子时都会保持最新。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "performance"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "通过绑定在挂载时聚焦输入框：\n\n```svelte\n<script>let el;</script>\n<input bind:this={el} />\n```\n正确的命令式补全方式是：",
    "options": [
      "在脚本顶层初始执行时调用 `el.focus()`（DOM 尚未就绪）",
      "`onMount(() => el.focus())`，或挂载后的 action/effect",
      "在标记表达式中引用 `el.focus`",
      "不可能 —— bind:this 是只读的"
    ],
    "correctIndex": 1,
    "explanation": "`bind:this` 在元素存在后赋值；聚焦必须等到挂载（onMount/$effect/action），此时 `el` 才是真正的输入框。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "使用对象选项的 select 绑定：哪个会标记正确的 `<option>` 为选中？\n\n```svelte\n<script>let picked = $state(options[1]);</script>\n<select bind:value={picked}>\n  {#each options as o}<option value={o}>{o.label}</option>{/each}\n</select>\n```",
    "options": [
      "都不行 —— 对象不能作为 option 的值",
      "还需要 `selected={o === picked}`",
      "`value={o}` 传入对象本身；相等性会选择同一引用",
      "只有字符串值可以绑定"
    ],
    "correctIndex": 2,
    "explanation": "option 的值可以是任意 JS 值；select 按同一性匹配，因此对象同一性可以正确往返。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "文件输入框：用户选择了两个文件。`bind:files` 得到：",
    "options": [
      "File 对象数组",
      "单个 File",
      "提交前为 `null`",
      "`FileList`（可索引、有 `.length`、可迭代）—— 不可写入以设置路径"
    ],
    "correctIndex": 3,
    "explanation": "浏览器将选择暴露为只读的 FileList；如果需要数组，可对其进行迭代/复制。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "从子输入框绑定嵌套的 `$state` 字段：父组件\n\n```\n<input bind:value={user.name}>\n```\n\n输入会更新：",
    "options": [
      "输入框以及所有读取 `user.name` 的地方（绑定通过代理写入）",
      "仅输入框的内部值",
      "什么都不更新 —— 嵌套路径无法绑定",
      "一个副本，父级不变"
    ],
    "correctIndex": 0,
    "explanation": "绑定通过响应式代理路径赋值，因此 `user.name` 的依赖项会像顶层变量一样更新。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "```\n<details bind:open={isOpen}>\n```\n\n再加上一个切换 `isOpen` 的按钮：点击 summary 会切换并同步，因为：",
    "options": [
      "必须手动调用 `details.open = !isOpen`",
      "`open` 是 details 元素可绑定的 DOM 属性",
      "summary 的点击被 stopPropagation 了",
      "绑定只对输入框有效"
    ],
    "correctIndex": 1,
    "explanation": "`bind:open` 双向链接 details 元素的 open 状态，就像表单控件绑定一样。",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "条件链：`state` 为 'loading'。会渲染什么？\n\n```svelte\n{#if state === 'error'}<p>Oops</p>\n{:else if state === 'loading'}<p>Wait…</p>\n{:else}<p>Done</p>{/if}\n```",
    "options": [
      "'Oops'",
      "'Done'",
      "'Wait…'（else-if 分支，第一个为真的胜出）",
      "三者全部堆叠"
    ],
    "correctIndex": 2,
    "explanation": "分支按顺序求值；'loading' 匹配 else-if，且只有该分支的 DOM 存在。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "位于\n\n```\n{#if show}\n```\n\n内的文本输入框在 `show` 从 false 切换为 true 时丢失已输入的值。为什么，以及如何保留它？",
    "options": [
      "输入框总会保留 —— 问题在别处",
      "Svelte 在切换时清空输入框",
      "需要 Bind:this",
      "该分支被卸载（DOM 被销毁）；把值保存在 if 之上的 `$state` 中，或用 CSS 隐藏保持挂载"
    ],
    "correctIndex": 3,
    "explanation": "为假的分支会销毁其子树，包括非受控的 DOM 状态；把值提升到组件的 `$state`（bind:value）即可在重新挂载后保留。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "bindings"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "```\n{#key userId}\n```\n\n包裹一个编辑器。用户切换账户（userId 变化）。编辑器会：",
    "options": [
      "重新挂载为全新实例（旧子树被销毁，创建新实例）",
      "保留草稿状态，更新 userId prop",
      "隐藏直到下次渲染",
      "报错：key 仅适用于列表"
    ],
    "correctIndex": 0,
    "explanation": "`{#key}` 在 key 变化时重建其子树，重置内部状态 —— 即按 id 重新挂载的惯用法。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "空字符串守卫：\n\n```\n{#if query}\n```\n\n在清空搜索后 `query = ''` 时会渲染：",
    "options": [
      "真值分支（字符串存在）",
      "else 分支/什么都不渲染 —— '' 为假值",
      "一个错误",
      "两个分支"
    ],
    "correctIndex": 1,
    "explanation": "适用 JavaScript 的真值规则：空字符串会选择 else 路径，即经典的“仅在搜索时显示结果”模式。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "await 块的各状态：promise 待定 → 解析值为 7 → 被拒绝的场景。正确的标记是？\n\n```svelte\n{#await load()}\n  <p>Loading…</p>\n{:then n}<p>Got {n}</p>\n{:catch e}<p>Failed: {e.message}</p>\n{/await}\n```",
    "options": [
      "catch 必须位于 then 之前",
      "`{#await}` 需要 `bind:`",
      "这是正确的：pending、then、catch 分支按顺序排列",
      "promise 无法在标记中 await"
    ],
    "correctIndex": 2,
    "explanation": "await 块按所写顺序依次是 pending → then(value) / catch(error)。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "一个模态框需要让正在播放的 `<video>` 保持暂停但挂载，应使用哪种技术代替 `{#if}`？",
    "options": [
      "每次切换使用 `{#key}`",
      "`{#if}` —— 视频状态无论如何都会保留",
      "通过 bind:this.remove() 移除",
      "保持挂载，切换 `hidden`/class（并显式暂停播放）"
    ],
    "correctIndex": 3,
    "explanation": "DOM 销毁正是 `{#if}` 的作用；必须保留位置/状态的媒体元素应保持挂载，并在视觉上隐藏/暂停。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "performance"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "嵌套作用域：在 `{#each items as item}` 内部，\n\n```\n{#if item.done}\n```\n\n可以工作，因为：",
    "options": [
      "嵌套块继承外层的词法作用域（item 在作用域内）",
      "each 块共享全局变量",
      "必须重新声明 item",
      "条件语句会重置作用域"
    ],
    "correctIndex": 0,
    "explanation": "块嵌套会继承作用域，因此迭代变量在更深的块中可以直接读取。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "loops"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "```\n{@const isBig = total > 100}\n```\n\n放在 `{#if}` 分支的顶部 —— `isBig` 在哪里可见？",
    "options": [
      "整个组件",
      "仅在该分支的作用域内（及嵌套块）",
      "仅在首次更新之前",
      "在同级分支中也可用"
    ],
    "correctIndex": 1,
    "explanation": "const 是块级作用域的；如果多个分支都需要，请在共同的祖先中声明。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "带有重型编辑器的标签面板应在切换标签时重置：使用 `{#if}`，因为：",
    "options": [
      "编辑器需要条件语句",
      "CSS 隐藏会禁止编辑器",
      "非活动分支被销毁会停止其 effect/定时器并丢弃其状态，下次访问时重新创建",
      "标签需要 key 重新挂载"
    ],
    "correctIndex": 2,
    "explanation": "销毁语义（清理 + 全新状态）通常正是标签面板所需；仅在需要保留时才改用 CSS 隐藏。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "以 `$derived` 标志作为条件：\n\n```\n{#if canSubmit}\n```\n\n其中 `canSubmit = $derived(formValid && dirty)`。清除 dirty 会使按钮区域：",
    "options": [
      "保持到手动切换",
      "报错：derived 不能驱动块",
      "渲染两个分支",
      "在下次更新时消失 —— derived 会使 if 的 effect 变脏"
    ],
    "correctIndex": 3,
    "explanation": "if 块的条件是一个读取 derived 的 effect；失效会重新运行它并切换分支。",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "derived-runes"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "将 `[a,b,c]` 重排为 `[c,a,b]`（使用键 `(item.id)`）：DOM 行会：",
    "options": [
      "移动：现有节点（及其状态/焦点）随对应条目一起移动",
      "全部在原位重建（按位置补丁更新）",
      "被删除并从头重新渲染",
      "无论如何都按字母顺序排序"
    ],
    "correctIndex": 0,
    "explanation": "带键的协调按 id 匹配，因此重排只是节点移动——从而保留每行状态，例如打开的编辑器和过渡效果。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "同样的重排但不使用键，各行持有 `$state` 文本输入框（非受控值）。结果：",
    "options": [
      "输入框跟随其数据移动到新位置",
      "输入框保留原位置的值——数据现在渲染在错误的行上（状态粘在索引上）",
      "编译错误",
      "重排后输入框被清空"
    ],
    "correctIndex": 1,
    "explanation": "无键匹配是按位置进行的：DOM/状态原地不动，而新数据被补丁进去，导致行状态与条目错误关联。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "state-runes"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "索引用法：在标记中为行编号 1..n 是通过以下方式完成的：",
    "options": [
      "`$index` 魔法变量",
      "在标记中递增的全局计数器",
      "`{#each items as item, i}` 然后 `{i + 1}`",
      "在文本中使用 Array.prototype.indexOf"
    ],
    "correctIndex": 2,
    "explanation": "第二个头部变量为当前迭代作用域绑定从零开始的索引。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "空集合处理：\n\n```\n{#each tags as t}...{:else}<em>No tags</em>{/each}\n```\n\n在 `tags=[]` 时渲染：",
    "options": [
      "什么都没有",
      "一个错误",
      "一个空行",
      "“No tags”（空集合走 else 分支）"
    ],
    "correctIndex": 3,
    "explanation": "each 块支持 else 分支，在集合为空时渲染——这就是空状态钩子。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "直接迭代 id 的 Set：\n\n```\n{#each new Set(ids) as id}\n```\n\n—— 合法吗？",
    "options": [
      "合法——任何可迭代对象都行（Set、生成器、字符串）",
      "不合法——each 要求数组",
      "仅在使用 Object.entries 时",
      "仅在脚本中先 Array.from 之后"
    ],
    "correctIndex": 0,
    "explanation": "each 原生接受可迭代对象；普通对象是例外，需要转换为 entries。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "当两个条目都是相同字符串 'x' 时，键 `(item)` 重复：",
    "options": [
      "正常工作，会自动去重",
      "匹配有歧义——应避免；每个块内的键必须唯一",
      "编译器会自动编号",
      "运行时会对它们排序"
    ],
    "correctIndex": 1,
    "explanation": "非唯一的键会破坏身份匹配；请使用唯一的 id 字段作为行的身份标识。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "performance"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "来自派生值的过滤列表：在下面的代码片段中，当某个条目的 `done` 翻转时会发生什么？\n\n```svelte\nlet filtered = $derived(items.filter(i => i.done));\n{#each filtered as item (item.id)}<li>{item.label}</li>{/each}\n```",
    "options": [
      "编译错误：派生值不能迭代",
      "在手动重新赋值 items 之前什么都不会发生",
      "该行离开列表——派生数组发生变化，带键的块会对其进行差异比较",
      "需要在 ul 上使用 bind:this"
    ],
    "correctIndex": 2,
    "explanation": "任何响应式表达式都可以作为集合；翻转的条目会从 `filtered` 中消失，使派生值变脏并重新运行带键的块。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "derived-runes"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "从带键列表中移除的行上的进入/离开动画之所以有效，是因为：",
    "options": [
      "CSS 处理了移除",
      "过渡是全局的",
      "键会禁用 outro",
      "带键的身份告诉运行时哪一行离开了，因此其 outro 过渡会在移除前播放"
    ],
    "correctIndex": 3,
    "explanation": "基于身份的差异比较确切知道哪个节点退出了，从而支持逐行的 outro 动画。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "transitions"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "在 `{/each}` 之后引用循环变量：",
    "options": [
      "编译错误——item/index 的作用域仅限于 each 块体",
      "可以（块变量会泄漏）",
      "仅对最后一个条目有效",
      "需要 `bind:`"
    ],
    "correctIndex": 0,
    "explanation": "迭代变量只存在于块内部；如果之后需要，请将结果累积到外层状态中。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "对象列表转成行：将 `{a:1,b:2}` 用于 each：正确的集合是：",
    "options": [
      "直接 `{#each obj as v}`",
      "`{#each Object.entries(obj) as [k,v]}` 解构键值对",
      "`{#each obj.keys()}`（未定义的方法）",
      "没有 store 就无法做到"
    ],
    "correctIndex": 1,
    "explanation": "普通对象通过 entries 迭代；解构的 `[k, v]` 为每行提供键和值。",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "带默认插槽的旧式布局：父级内容会出现在哪里？\n\n```svelte\n<!-- Layout (legacy) -->\n<header>Top</header><main><slot /></main>\n<!-- Parent: <Layout><p>Body</p></Layout> -->\n```",
    "options": [
      "在 `<body>` 末尾",
      "替换 `<header>`",
      "在 `<main>` 内部（插槽所在位置）",
      "哪里都不会出现——插槽需要 runes"
    ],
    "correctIndex": 2,
    "explanation": "`<slot>` 标记投影点；父级的子内容正好渲染在那里，位于 Layout 的结构内部。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "具名插槽路由：\n\n```\n<div slot=\"footer\">\n```\n\n在旧式父级中会去往：",
    "options": [
      "默认插槽",
      "编译错误（slot 属性仅限 runes 模式）",
      "任何可见之处都不会出现",
      "子组件的 `<slot name=\"footer\">`"
    ],
    "correctIndex": 3,
    "explanation": "直接子元素上的 `slot` 属性会指向子组件中匹配的具名插槽。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "没有传入子内容：\n\n```\n<slot><p>Empty</p></slot>\n```\n\n渲染出：",
    "options": [
      "回退内容 `<p>Empty</p>`",
      "什么都没有",
      "一个错误",
      "单词 'slot'"
    ],
    "correctIndex": 0,
    "explanation": "插槽内部的标记是回退内容，仅在父级未为该插槽提供任何内容时显示。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "作用域插槽数据流（旧式）：子组件传入 `let:item` —— 父级标记可以：",
    "options": [
      "只接收静态子内容",
      "使用暴露的 `item` 值以不同方式渲染每个条目",
      "直接修改子组件的内部数组",
      "访问子组件的脚本作用域"
    ],
    "correctIndex": 1,
    "explanation": "`let:item={...}` 将插槽 props 解构到投影内容的作用域中——实现了反转的渲染控制。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "在子组件中两次渲染同一个旧式 `<slot/>` 会重复：",
    "options": [
      "什么都没有——第二个插槽会被丢弃",
      "编译错误",
      "在两处都投影内容（两棵子树）",
      "仅插槽的回退内容"
    ],
    "correctIndex": 2,
    "explanation": "每个插槽元素都会在其位置实例化投影标记；两个插槽意味着两份渲染副本。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "将此布局迁移到 runes：`<slot/>` 会变成：",
    "options": [
      "`<svelte:component>` 特殊标签",
      "一个 `bind:children` 绑定",
      "对 props 使用 `{#each}`",
      "一个 `children` 片段属性，用 `{@render children()}` 渲染"
    ],
    "correctIndex": 3,
    "explanation": "runes 组合将 children 类型化为 Snippet 属性——Layout 声明 `children` 并在原来插槽的位置渲染它。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "runes 父级中的旧式插槽：会发生什么？",
    "options": [
      "旧式子组件仍会投影插槽；父级的子标记可以工作（在边界处可互操作）",
      "父级无法编译",
      "插槽会静默渲染为空",
      "Svelte 5 完全移除了插槽"
    ],
    "correctIndex": 0,
    "explanation": "旧式模式的组件保留插槽语义；在迁移期间，组件边界处混合模式是受支持的。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "runes"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "子组件渲染\n\n```\n<slot name=\"header\" items={list}>\n```\n\n（旧式作用域插槽）。父级通过以下方式接收 items：",
    "options": [
      "子组件上一个名为 items 的 prop",
      "在投影的元素/块上使用 `let:items`",
      "仅通过 context",
      "无法做到——作用域数据需要片段"
    ],
    "correctIndex": 1,
    "explanation": "旧式作用域插槽将数据作为插槽 props 传递，并在父级的投影标记中用 `let:` 解构。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "为什么旧式插槽不能像片段那样有条件地渲染两次或零次？",
    "options": [
      "可以——完全相同",
      "插槽只是 CSS",
      "插槽是位置，而非值：你无法像一等片段那样存储/传递它们或自由选择渲染次数",
      "条件语句禁止使用插槽"
    ],
    "correctIndex": 2,
    "explanation": "投影点固定在子组件的标记中；作为值的片段消除了这种僵化。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "传给只有具名插槽（没有默认插槽）的旧式组件的子内容：不匹配的子内容会渲染：",
    "options": [
      "进入第一个具名插槽",
      "在顶部",
      "总是报错",
      "哪里都不渲染（没有默认投影点）"
    ],
    "correctIndex": 3,
    "explanation": "没有匹配插槽（且没有默认插槽）的内容不会被渲染——这是常见的“我的标记消失了”旧式缺陷。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "对每个用户会渲染出什么？\n\n```svelte\n{#snippet row(u)}<li>{u.name}</li>{/snippet}\n<ul>{#each users as u}{@render row(u)}{/each}</ul>\n```",
    "options": [
      "每个用户一个带其姓名的 `<li>`（每次迭代都调用片段）",
      "片段源码文本一次",
      "编译错误：片段不能带参数",
      "仅第一个用户"
    ],
    "correctIndex": 0,
    "explanation": "`{@render row(u)}` 在每次迭代时调用片段函数，并将当前用户作为其参数传入。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "未提供可选的片段属性 `header`：安全的渲染模式是：",
    "options": [
      "不加防护地 `{@render header()}`",
      "带可选链语义的 `{#if header}{@render header()}{/if}`",
      "它总是存在（会注入默认的空片段）",
      "缺失时抛出异常"
    ],
    "correctIndex": 1,
    "explanation": "片段属性可能为 undefined；请用 `{#if}` 加以防护（如有需要，可在 `:else` 中提供默认标记）。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "将行渲染器传给表格组件：正确的属性类型（TS）是：",
    "options": [
      "`string`",
      "仅 `Component`",
      "来自 'svelte' 的 `Snippet<[Row]>`",
      "`HTMLElement`"
    ],
    "correctIndex": 2,
    "explanation": "片段属性类型为 `Snippet<[...params]>`，用于检查表格的 `{@render row(item)}` 调用。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "svelte-typescript"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "在父级中定义的片段读取父级的 `$state` `query`；它在子布局内部渲染。在父级中输入会更新该片段，因为：",
    "options": [
      "子组件会重新编译父级代码",
      "context 会自动同步",
      "不会更新——仅在传递时快照",
      "片段会闭包捕获其定义作用域中的响应式值"
    ],
    "correctIndex": 3,
    "explanation": "闭包语义：片段的副作用在其定义处追踪 `query`，与在何处渲染无关。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "reactivity"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "同一片段在不同参数下渲染两次——DOM/状态：",
    "options": [
      "两棵独立的子树，各自拥有独立的局部状态",
      "共享同一个 DOM 节点并移动",
      "编译错误",
      "第二次渲染被忽略"
    ],
    "correctIndex": 0,
    "explanation": "每个 `{@render}` 都会实例化全新的输出；参数区分了各副本，状态不会在它们之间泄漏。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "递归树片段：\n\n```\n{@render node(child)}\n```\n\n在自身内部生效的条件是：",
    "options": [
      "永不",
      "片段名称在其自身主体中处于作用域内，且数据递归会终止（叶子处为基准情形）",
      "仅在使用 bind:this 时",
      "仅在 script module 中"
    ],
    "correctIndex": 1,
    "explanation": "自引用如同递归函数一样处于作用域内；请为叶子节点设置防护以终止递归。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "一个卡片组件接受 `children` 和 `footer` 片段。父级这样写：\n\n```svelte\n<Card>\n  <p>Body</p>\n  {#snippet footer()}<button>OK</button>{/snippet}\n</Card>\n```\n`footer` 属性的值是什么？",
    "options": [
      "`undefined`——children 中的片段会被忽略",
      "`<p>Body</p>` 元素",
      "在 children 块中定义、作为具名属性传递的片段",
      "编译错误"
    ],
    "correctIndex": 2,
    "explanation": "组件 children 中的具名片段声明会成为该组件的属性——这是 runes 中对具名插槽的替代。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "```\n{@render children()}\n```\n\n当父级未传入 children 且子组件有 else 默认分支时：结果是：",
    "options": [
      "错误",
      "始终是空文本——默认内容需要插槽",
      "字符串 'children'",
      "受防护的默认标记（`{#if children}` 的 else 模式）"
    ],
    "correctIndex": 3,
    "explanation": "可选的片段属性会被显式防护；children 缺失是正常情况，由 if/else 模式处理。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "片段参数默认值：\n\n```\n{#snippet badge(text = 'New')}\n```\n\n以 `{@render badge()}` 渲染时显示：",
    "options": [
      "'New'——参数默认值像 JS 函数默认值一样生效",
      "'undefined'",
      "裸调用导致编译错误",
      "空的 badge 元素错误"
    ],
    "correctIndex": 0,
    "explanation": "片段参数支持 JS 默认值，因此省略参数时会使用声明的回退值。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "在同一块中将片段定义移到其 `{@render}` 下方：",
    "options": [
      "会出错（TDZ 错误）",
      "仍然有效——片段在其作用域内会被提升",
      "仅在文件顶层有效",
      "需要 script module"
    ],
    "correctIndex": 1,
    "explanation": "片段声明在其所在块内具有作用域并被提升，因此在块内文本顺序相对于使用位置并不重要。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "父组件和子组件都为 `p` 设置了样式。子组件挂载后父组件的 `<p>`：\n\n```svelte\n<!-- Child --><p>inner</p><style>p{color:red}</style>\n<!-- Parent --><p>outer</p><style>p{color:blue}</style>\n```",
    "options": [
      "两者都是红色（后加载的样式表全局生效）",
      "两者都是蓝色",
      "内部红色，外部蓝色（作用域选择器只匹配自己的元素）",
      "都不是——样式冲突报错"
    ],
    "correctIndex": 2,
    "explanation": "带哈希的作用域选择器按所属组件划分元素，因此相同的标签选择器可以安全共存。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "为通过 `{@html}` 注入的标记设置样式：同一组件中的作用域规则 `p { ... }`：",
    "options": [
      "会生效（编译器能看到运行时 HTML）",
      "只对第一个段落生效",
      "在编译时直接报错",
      "发出未使用选择器的警告且不匹配——对注入的标记请有意使用 `:global(p)`"
    ],
    "correctIndex": 3,
    "explanation": "编译器作用域选择器需要静态存在的元素；`@html` 内容是运行时创建的，因此需要 `:global` 这个逃生通道。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "通过自定义属性实现响应式条形宽度：\n\n```svelte\n<script>let pct = $state(40);</script>\n<div class=\"bar\" style=\"--w:{pct}%\">x</div>\n<style>.bar{width:var(--w)}</style>\n```\n设置 pct=70 后，div：",
    "options": [
      "宽度为 70%——内联自定义属性响应式更新，作用域规则读取 var()",
      "保持 40%（CSS 变量是静态的）",
      "获得 '70' 类名",
      "丢失其样式"
    ],
    "correctIndex": 0,
    "explanation": "`style=\"--w:{pct}%\"` 写入一个实时的自定义属性；作用域规则在每次样式重算时读取它。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "reactivity"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "```\nclass:selected={i === sel}\n```\n\n用在每一行上，再加上静态的 `class=\"row\"`：选中行的 class 属性实际上是：",
    "options": [
      "只有 `selected`（静态类被替换）",
      "`row selected`（指令只切换它自己的类）",
      "只有 `row`",
      "混合两种写法会报错"
    ],
    "correctIndex": 1,
    "explanation": "指令与静态类可以组合：只切换指定的类，其他类不受影响。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "父组件想通过子组件读取的 CSS 变量为其设置主题（`color: var(--accent, black)`）。父组件在包装元素上设置：`<div style=\"--accent: teal\">`。子组件的文本：",
    "options": [
      "保持黑色（变量不会跨越组件）",
      "报错：未知变量",
      "青色——自定义属性沿 DOM 树继承，与作用域无关",
      "仅在 :global 下有效"
    ],
    "correctIndex": 2,
    "explanation": "CSS 自定义属性继承是被认可的跨组件样式传递方式。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "组件中有这样一条规则：\n\n```\n:global(body) { margin: 0 }\n```\n\n它会影响：",
    "options": [
      "只有这个组件的 `<body>`（实际上没有）",
      "在被导入之前什么都不影响",
      "仅在 SSR 期间",
      "全局影响文档的 body（该选择器退出了作用域）"
    ],
    "correctIndex": 3,
    "explanation": "`:global` 移除了该选择器的哈希，因此它会按原样匹配整个文档中的元素。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "当 `<p>` 位于子组件内部时，`.card p` 会触发未使用选择器的警告，修复方法是：",
    "options": [
      "通过子组件自己的 CSS/类或自定义属性来设置样式；只有确实需要时才用 `:global`",
      "添加 `!important`",
      "全局禁用警告",
      "把类重命名为 `#card`"
    ],
    "correctIndex": 0,
    "explanation": "作用域选择器无法触及子组件拥有的元素——应暴露样式钩子（props/类/变量），而不是用全局穿透。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "```\nstyle:opacity={dimmed ? 0.4 : 1}\n```\n\n用在置灰的卡片上：该指令：",
    "options": [
      "切换名为 opacity 的类",
      "根据状态响应式地设置内联 opacity 样式属性",
      "自动应用过渡",
      "只对自定义属性有效"
    ],
    "correctIndex": 1,
    "explanation": "`style:` 指令根据表达式写入单独的内联属性（包括 `--vars`）。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "组件从未在打包产物中被导入或渲染：它的 `<style>` 规则：",
    "options": [
      "仍会全局加载",
      "破坏其他组件的样式",
      "不会被包含（样式随组件的代码块/代码一起打包）",
      "总是内联到 `<head>` 中"
    ],
    "correctIndex": 2,
    "explanation": "每个组件的 CSS 与其是否被包含相关——未被引用的组件不会贡献任何 CSS。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "performance"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "作用域样式内针对组件元素的媒体查询（`@media (max-width:600px){ .box{...} }`）：",
    "options": [
      "需要在媒体查询上使用 :global",
      "媒体查询会完全禁用作用域",
      "只能在顶层使用",
      "正常作用域化——内部选择器照常加哈希"
    ],
    "correctIndex": 3,
    "explanation": "at 规则与作用域可以组合：内部选择器会加上组件哈希，媒体条件保持不变。",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "布局组合：下面哪种父级用法会填充布局的 `children` 区域？\n\n```svelte\n<!-- Layout: <main>{@render children()}</main> -->\n<Layout><h1>Home</h1><p>Welcome</p></Layout>\n```",
    "options": [
      "两个元素都会作为 children 片段渲染在 `<main>` 内",
      "只有 `<h1>`（第一个子节点优先）",
      "什么都不渲染——必须显式传入 children",
      "多个根节点会导致编译错误"
    ],
    "correctIndex": 0,
    "explanation": "组件标签之间的内联内容会成为它的 `children` 片段，在布局调用它的位置渲染。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "无渲染逻辑复用：`.svelte.ts` 中的 `useSortable` 类被两个列表组件通过以下方式复用：",
    "options": [
      "继承（`extends`）",
      "导入并实例化该响应式类，并在标记中读取它的 `$state` 字段",
      "复制粘贴它的脚本",
      "上下文默认值"
    ],
    "correctIndex": 1,
    "explanation": "响应式模块/类是 Svelte 的行为组合单元——无需组件继承。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "runes"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "复合 Tabs：`<Tabs><Tab>...` 各部分通过以下方式协作：",
    "options": [
      "全局变量",
      "逐层向每个 Tab 传递 props",
      "上下文：Tabs 提供选中状态，Tab 子组件消费它",
      "CSS `:has` 选择器"
    ],
    "correctIndex": 2,
    "explanation": "复合组件通过上下文在子树中共享状态，同时保持声明式的分部件 API。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "一个只把 props 转发给按钮并增加图标片段区域的包装组件，展示了：",
    "options": [
      "继承",
      "一个 store",
      "SSR",
      "在复用接缝处通过 props/片段进行组合"
    ],
    "correctIndex": 3,
    "explanation": "轻量包装组件在重复出现的接缝处（无障碍默认值、图标加标签布局）很有价值，而无需继承任何东西。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "props"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "深层后代组件需要 `api` 客户端，而中间层不应知道它。符合 Svelte 习惯的组合方式是：",
    "options": [
      "根组件 `setContext('api', client)`；叶子组件在初始化时 `getContext('api')`",
      "把 `api` prop 逐层传递下去",
      "挂到 window 全局对象",
      "模块单例（跨实例/SSR 共享）"
    ],
    "correctIndex": 0,
    "explanation": "上下文正是为此设计的：无需逐层传递 props 就能提供子树环境数据，并按组件树隔离。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "用调用方选择的组件参数化布局区域（`icon` 片段 prop）：Layout 通过以下方式渲染它：",
    "options": [
      "`<svelte:component this={icon}/>` 是唯一选择",
      "`{@render icon()}`——片段 props 是可渲染的值",
      "在 Layout 内部静态导入 icon",
      "没有插槽就无法实现"
    ],
    "correctIndex": 1,
    "explanation": "一等公民的片段 props 让布局可以接受调用方定义的区域并在相应位置渲染。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "拆分一个巨大的仪表盘组件：Svelte 中的性能理由是：",
    "options": [
      "浏览器会限制组件大小",
      "编译器要求这样做",
      "更细粒度的组件能局部化 effect 作用域、样式和更新；小组件无需承担虚拟 DOM 的 diff 开销",
      "仅用于 SSR"
    ],
    "correctIndex": 2,
    "explanation": "细粒度响应式让小组件成为自然的单元：更新只会触及读取了变更状态的组件。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "performance"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "children 片段读取一个仅父组件拥有的变量，但 Layout 也声明了同名的局部变量——\n\n```\n{@render children()}\n```\n\n该名称解析为：",
    "options": [
      "Layout 的变量（渲染处作用域）",
      "错误：有歧义",
      "全局 window 查找",
      "父组件的变量（定义处的闭包作用域）"
    ],
    "correctIndex": 3,
    "explanation": "片段是闭包：标识符在片段定义处（父组件）解析，而不是渲染处（Layout）。",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "按路由组选择两种布局（应用外壳、营销外壳）展示了：",
    "options": [
      "组合：通过布局为相同的页面内容套上不同的包装组件",
      "路由继承",
      "CSS 框架",
      "store 提供者"
    ],
    "correctIndex": 0,
    "explanation": "外壳只是包装组件；路由组/布局决定用哪种组合包裹页面。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "routing"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "组件向父组件暴露命令式的 `focus()`。runes 时代的暴露方式是：",
    "options": [
      "仅旧式的 `export function focus`",
      "在组件实例上导出函数/getter（通过 bind:this）或可绑定的 props",
      "在 runes 模式下不可能",
      "按类名查询 DOM"
    ],
    "correctIndex": 1,
    "explanation": "实例句柄（bind:this）会暴露导出的函数/getter——这是与声明式 props 并存的命令式逃生通道。",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "bindings"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "旧式修饰符补全了下面的写法，使表单在点击提交时不会重新加载页面：\n\n```svelte\n<form on:submit|preventDefault={save}>...</form>\n```",
    "options": [
      "`preventDefault` 转而阻止其他提交处理器",
      "它会把表单从 DOM 中移除",
      "它已经做到了——preventDefault 抑制了默认提交",
      "在 Svelte 5 旧式语法中无效"
    ],
    "correctIndex": 2,
    "explanation": "`|preventDefault` 会调用 `preventDefault()`，因此在 `save` 执行的同时，浏览器的原生提交（跳转/重载）被取消。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "forms"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "上面提交处理器的 runes 写法：",
    "options": [
      "`onsubmit|preventDefault={save}`（管道在 runes 中仍然可用）",
      "`bind:onsubmit={save}`",
      "必须使用修饰符，不支持显式调用",
      "`onsubmit={(e) => { e.preventDefault(); save(); }}`"
    ],
    "correctIndex": 3,
    "explanation": "runes 模式在处理器函数体内用原生事件 API 显式表达修饰符。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "可点击卡片内部的按钮使用 `onclick|stopPropagation`：点击按钮会记录：",
    "options": [
      "只有按钮的处理器（传播已停止）",
      "先按钮处理器，再卡片处理器",
      "只有卡片处理器",
      "都不触发"
    ],
    "correctIndex": 0,
    "explanation": "`stopPropagation` 会停止冒泡，因此点击内部按钮时，祖先的点击处理器（卡片）不会触发。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "'Dismiss' 按钮上的 `onclick|once`：第二次点击：",
    "options": [
      "再次触发处理器",
      "什么也不做——监听器在首次调用后被移除",
      "仅在旧式模式下触发",
      "移除后抛出异常"
    ],
    "correctIndex": 1,
    "explanation": "`once` 在首次运行后会自动移除监听器。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "点击关闭遮罩层时要区分遮罩层与面板子元素的点击：在遮罩处理器上使用旧式 `|self` 可以实现：",
    "options": [
      "面板冒泡上来的点击也会触发处理器",
      "处理器变为捕获阶段",
      "仅当目标是遮罩层本身（背景）时才触发处理器，而不是冒泡上来的子元素点击",
      "处理器阻止了默认行为"
    ],
    "correctIndex": 2,
    "explanation": "`self` 会过滤为 `target === currentTarget`，因此从面板冒泡上来的点击不会关闭模态框。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "永不会阻止默认行为的触摸拖拽监听器应使用 `|passive`，因为：",
    "options": [
      "passive 使它变为捕获阶段",
      "passive 会停止传播",
      "passive 只触发一次",
      "它承诺不会调用 preventDefault，让浏览器无需等待 JS 即可平移（避免滚动卡顿）"
    ],
    "correctIndex": 3,
    "explanation": "passive 监听器不会阻塞滚动；只有当处理器从不调用 preventDefault 时才适用。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "performance"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "包装元素上的捕获处理器要在内部按钮的冒泡处理器之前执行，应使用：",
    "options": [
      "`|capture`，这样它会在下行阶段运行",
      "`|once`",
      "`|self`",
      "`|passive`"
    ],
    "correctIndex": 0,
    "explanation": "捕获阶段的监听器在事件下行时从祖先开始执行，早于目标/冒泡处理器。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "错误地组合意图：`|passive` 监听器的处理器在 wheel 事件中调用了 `e.preventDefault()`——结果：",
    "options": [
      "PreventDefault 正常生效",
      "调用被忽略（passive 承诺）——页面仍会滚动；如果必须取消，请移除 passive",
      "总是编译错误",
      "事件停止传播"
    ],
    "correctIndex": 1,
    "explanation": "passive 与 preventDefault 相互矛盾：浏览器会忽略 passive 监听器发出的取消。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "嵌套菜单项中 `|stopPropagation` 的 runes 模式替代写法：",
    "options": [
      "`onclick|stopPropagation={itemClick}`（runes 中的管道）",
      "无法替代——菜单无法停止冒泡",
      "`onclick={(e) => { e.stopPropagation(); itemClick(); }}`",
      "`bind:onclick`"
    ],
    "correctIndex": 2,
    "explanation": "在 runes 模式下，处理器中的显式原生调用取代了管道修饰符。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "提交处理器分别表达两种意图：\n\n```svelte\nonsubmit={(e) => { e.preventDefault(); /* no reload */ save(); }}\n```\n祖先的表单处理器仍然触发，因为：",
    "options": [
      "preventDefault 也会停止传播",
      "submit 不冒泡",
      "Svelte 会为 submit 阻止祖先",
      "preventDefault 与 stopPropagation 相互独立——除非被停止，冒泡仍会继续"
    ],
    "correctIndex": 3,
    "explanation": "取消默认行为并不会阻止其他处理器；如果不想让祖先看到事件，请使用 `stopPropagation()`。",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "组件使用 `$` 前缀读取 store。`$cart` 持有的是什么？\n\n```svelte\n<script>import { cart } from './stores.js';</script>\n<p>{$cart.length} items</p>\n```",
    "options": [
      "store 的当前值（自动订阅、响应式）",
      "store 对象本身",
      "一个订阅函数",
      "一个取消订阅的句柄"
    ],
    "correctIndex": 0,
    "explanation": "`$` 前缀会自动订阅：`$cart` 是最新值，收到通知时更新，组件销毁时自动清理。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "在事件处理函数中一次性读取，而不永久订阅：\n\n```svelte\nimport { get } from 'svelte/store';\nimport { settings } from './stores.js';\nfunction apply() { return get(settings).theme; }\n```\n这里的 `get`：",
    "options": [
      "永久订阅",
      "订阅、同步获取当前值、然后取消订阅",
      "返回下一次 set 的 Promise",
      "创建一个 derived store"
    ],
    "correctIndex": 1,
    "explanation": "`get(store)` 是命令式的一次性读取——在一次调用中完成订阅、取值、取消订阅。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "在模块代码中手动订阅时，必须返回或保存什么才能避免泄漏？",
    "options": [
      "什么都不需要",
      "一个 Promise",
      "由 `subscribe` 返回的取消订阅函数，在完成时调用",
      "store 的引用"
    ],
    "correctIndex": 2,
    "explanation": "该约定的返回值是清理句柄；丢弃它会使订阅（及其回调）一直存活。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "某个 store 的 start 函数创建了一个 `setInterval`。它在什么时候停止？",
    "options": [
      "模块重新加载时",
      "第一次 `set` 发生时",
      "永远不会——定时器是永久的",
      "订阅者数量降为零时（stop 运行）"
    ],
    "correctIndex": 3,
    "explanation": "惰性生命周期：第一个订阅者时 start，最后一个取消订阅时 stop（清除定时器）。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "readable-stores"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "SSR 泄漏场景：在某个请求的 load 期间设置了模块级的 `writable(user)`。另一个用户的下一个请求会看到：",
    "options": [
      "上一个用户的值（服务器模块是共享的）——应改用 `locals` 或每请求的数据",
      "每个请求自动获得全新的 store",
      "什么都看不到——store 只在客户端可用",
      "只有 cookie 会保留"
    ],
    "correctIndex": 0,
    "explanation": "服务器模块的状态会跨请求持续存在；每请求的数据应放在 Kit 的 `locals` 中，而不是共享的模块级 store。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "server-side-rendering"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "哪个对象满足 `$` 自动订阅所需的 store 约定？",
    "options": [
      "`{ value: 1 }` 普通对象",
      "`{ subscribe(run) { run(1); return () => {}; } }`",
      "仅有 `{ set(v) {} }`",
      "一个 Promise"
    ],
    "correctIndex": 1,
    "explanation": "`subscribe(run)` 以值调用 run 并返回取消订阅函数，这就是全部约定。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "store 标识变化时重新订阅（`$current`，其中 `current` 被重新赋值为另一个 store）：编译器生成的代码会：",
    "options": [
      "保留旧订阅",
      "报错",
      "取消旧订阅、订阅新的、并更新值",
      "合并两个 store"
    ],
    "correctIndex": 2,
    "explanation": "自动订阅会跟踪 store 变量：替换 store 会以响应式方式重新连接订阅和值。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "将共享的模块 store 转换为 runes（Svelte 5 惯用法）：把 `writable` 单例替换为：",
    "options": [
      "一个普通的导出的 `let`",
      "到处使用 context",
      "一个 cookie",
      "一个导出 `$state` 的 `.svelte.ts` 模块（通常是 `export const cart = $state([...])` 或一个类实例）"
    ],
    "correctIndex": 3,
    "explanation": "Rune 模块是现代共享状态的家：具有相同的单例语义，而无需订阅管道。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "state-runes"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "一个第三方可观察对象提供 `subscribe(next) => unsubscribe`：Svelte 组件通过什么方式使用它的当前值？",
    "options": [
      "`$store` 自动订阅（鸭子类型约定即可满足）",
      "都不行——不兼容",
      "`bind:`",
      "只能 `$effect` 加手动订阅（这也是有效的命令式风格）"
    ],
    "correctIndex": 0,
    "explanation": "任何符合 subscribe 约定的对象都能配合 `$` 前缀使用——互操作正是该约定的目的（手动订阅是兜底方案）。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "两个组件都使用 `$user`。其中一个卸载了。另一个的订阅会：",
    "options": [
      "也被取消（共享取消订阅）",
      "保持存活——每个自动订阅在各自销毁时独立取消订阅",
      "两者都从头重新订阅",
      "抛出异常"
    ],
    "correctIndex": 1,
    "explanation": "订阅者计数是按每个订阅分别清理的；其余组件仍会继续接收值。",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "时钟 store：它在订阅时如何运作？\n\n```svelte\nimport { readable } from 'svelte/store';\nexport const now = readable(new Date(), (set) => {\n  const id = setInterval(() => set(new Date()), 1000);\n  return () => clearInterval(id);\n});\n```",
    "options": [
      "从模块加载起永久计时",
      "需要 `$` 前缀才会启动",
      "定时器在第一个订阅者时启动，在最后一个取消订阅时清理；订阅者会立即收到 `new Date()`",
      "无法用 `get` 读取"
    ],
    "correctIndex": 2,
    "explanation": "在 `setInterval` 上采用惰性启动并返回清理函数，是 readable store 的典型生命周期。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "使用者试图对 `readable` 的输出调用 `time.set(...)`。结果是：\n\n```svelte\nexport const time = readable(0, (set) => { /*...*/ });\n```",
    "options": [
      "可以工作——set 只是被约定隐藏了",
      "它会创建一个 writable 副本",
      "设置被静默忽略",
      "类型或运行时错误：readable 只暴露 `subscribe`（没有 set/update）"
    ],
    "correctIndex": 3,
    "explanation": "不提供 setter 正是 readable 的意义：类型层面没有 `set`，并在编译期强制。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "把 `prefers-reduced-motion` 作为 readable：start 应附加什么，清理时应移除什么？",
    "options": [
      "一个 `matchMedia` 变更监听器；stop 将其移除",
      "什么都不需要——媒体查询是静态的",
      "在 body 上的 resize observer",
      "一个轮询定时器"
    ],
    "correctIndex": 0,
    "explanation": "事件源 store 在 start 中附加、在 stop 中分离——对称的媒体查询监听器生命周期。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "accessibility"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "在这个 readable 上，订阅者数量从 1→0→1 变化。start/stop 的调用情况是：",
    "options": [
      "创建时启动一次",
      "start、stop、再次 start（每个首个订阅者周期都使用新的定时器或监听器）",
      "不 stop 而 start 两次",
      "只在页面卸载时 stop"
    ],
    "correctIndex": 1,
    "explanation": "每次归零都会清理并重新装配：各周期相互独立。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "在任何 `set` 调用之前的初始值：`readable('idle', start)` 的订阅者首先收到：",
    "options": [
      "在 start 调用 set 之前什么也收不到",
      "`undefined`",
      "订阅时立即收到 'idle'",
      "一个错误"
    ],
    "correctIndex": 2,
    "explanation": "提供的初始值就是第一个推送的值；start 中的 `set` 驱动后续变化。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "只对外暴露私有 writable 的派生视图：正确的门面应使用：",
    "options": [
      "导出 writable（信任使用者）",
      "双向 `bind:`",
      "冻结对象",
      "`derived(privateStore, ...)` 或 readable 风格的只读导出"
    ],
    "correctIndex": 3,
    "explanation": "发布与订阅分离：所有者保留私有 writable，使用者订阅只读的派生值。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "derived-stores"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "在线状态 readable 在离线后从不更新。可能的问题出在：",
    "options": [
      "start 中附加的 `online`/`offline` 监听器以错误的事件或对象调用 set，或者根本没有附加",
      "start 没有返回清理函数（与更新无关）",
      "readable store 无法监听",
      "初始值阻止了更新"
    ],
    "correctIndex": 0,
    "explanation": "更新完全取决于 start 的事件绑定是否调用 `set`；监听器缺失或错误会使值冻结。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "events"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "清理对称性：start 添加了 `window.addEventListener('resize', h)`。Stop 必须：",
    "options": [
      "清除所有 window 监听器",
      "使用相同的处理函数引用调用 `removeEventListener('resize', h)`",
      "下个周期重新加载监听器会自动重复添加（没问题）",
      "什么都不用做——GC 会处理"
    ],
    "correctIndex": 1,
    "explanation": "使用相同的引用移除，可防止在多个订阅周期中累积监听器。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "哪种用途更适合用 `readable` 而不是 `writable`？",
    "options": [
      "由多个组件编辑的购物车",
      "表单字段状态",
      "为不得伪造位置的组件提供数据的地理位置监听",
      "由用户点击设置的主题切换"
    ],
    "correctIndex": 2,
    "explanation": "单向的外部数据源（地理位置、时钟、连接状态）符合 readable 的形态：只观察，不写入。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "在没有其他订阅者时，对 readable 调用 `get(now)`：",
    "options": [
      "不启动就返回初始值",
      "抛出异常：readable 需要 `$`",
      "永久启动定时器",
      "临时订阅（start 运行）、读取、然后取消订阅（stop 运行）"
    ],
    "correctIndex": 3,
    "explanation": "`get` 仍然经过订阅与取消订阅，短暂装配然后清理数据源。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "计数器 store 更新：从 0 开始执行\n\n```\ncount.update(n => n + 1)\n```\n\n两次之后，标记中的 `$count` 读到的值是：",
    "options": [
      "`2`（每次 update 都设置转换后的值）",
      "`0`（update 不通知）",
      "`1`",
      "`undefined`"
    ],
    "correctIndex": 0,
    "explanation": "`update(fn)` 对当前值应用 fn 并设置、通知——两次自增后结果为 2。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "排查问题：执行 `cart.update(c => { c.push(item); return c; })` 后 UI 不刷新。原因与修复方法：",
    "options": [
      "update 对数组失效",
      "返回了相同的引用 → 安全相等判断跳过了通知；应返回新数组（`[...c, item]`）或改用 `$state`",
      "需要 `$effect` 才能订阅",
      "store 上禁止使用 push"
    ],
    "correctIndex": 1,
    "explanation": "引用相等性检查会吞掉同一对象的 set；在 store 世界里，不可变替换才能保证通知。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "连续两次调用 `theme.set('dark')`：订阅者被通知的次数：",
    "options": [
      "两次",
      "从不",
      "实际上只有一次——第二次相同的原始值 set 被相等性判断跳过",
      "仅在卸载时"
    ],
    "correctIndex": 2,
    "explanation": "安全相等判断会短路相同的原始值，避免多余的下游工作。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "performance"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "购物车替换风格：`cart.set([...$cart, item])` 与 push 的对比——使用 store 时你必须：",
    "options": [
      "配合 `$` 订阅可以直接 push",
      "调用 `invalidate`",
      "改用 readable",
      "用新引用替换，以便触发通知（否则相等性判断可能跳过）"
    ],
    "correctIndex": 3,
    "explanation": "store 在值变化时 set 才通知；对于对象或数组状态，新引用是可靠的触发方式。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "不带初始值的 `writable()`：在首次 set 之前的 `$settings` 是：",
    "options": [
      "`undefined`",
      "强制为 `null`",
      "`{}`",
      "一个错误节点"
    ],
    "correctIndex": 0,
    "explanation": "初始值是可选的，在 set 之前默认为 `undefined`。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "带 start 的 writable：\n\n```\nwritable(0, (set) => { const id = setInterval(() => set(0), 5000); return () => clearInterval(id); })\n```\n\n——start 和 stop 的调用时机：",
    "options": [
      "每次 set 调用",
      "readable 的规则（首个订阅/最后取消订阅）",
      "仅在导入时",
      "从不运行"
    ],
    "correctIndex": 1,
    "explanation": "writable 接受相同的可选 start/stop 生命周期，用于惰性的外部同步。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "readable-stores"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "在新的 Svelte 5 模块中，用 runes 替代这个购物车 store：\n\n```svelte\n// cart.svelte.ts pattern\nexport const cart = $state({ items: [] });\n```\n调用 `cart.items.push(x)` 之后：",
    "options": [
      "需要像 store 那样重新赋值",
      "抛出异常（代理是只读的）",
      "以响应式方式更新——被代理的数组会通知读取者",
      "仅在组件中可用"
    ],
    "correctIndex": 2,
    "explanation": "迁移改变了变更约定：与 store 引用不同，`$state` 的代理会让 push 触发通知。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "writable-stores",
      "state-runes"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "在组件 effect 中手动清理订阅：\n\n```svelte\n$effect(() => {\n  const unsub = settings.subscribe(v => last = v);\n  return unsub;\n});\n```\n这里的 effect 返回值：",
    "options": [
      "被忽略",
      "存储该值",
      "使 settings 变成 derived",
      "在重新运行或卸载前执行 `unsub()`——正确的清理"
    ],
    "correctIndex": 3,
    "explanation": "把取消订阅作为 effect 清理函数返回，可让订阅的生命周期与 effect 的生命周期绑定。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "effect-runes"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "```\nupdate(o => ({ ...o, theme: 'dark' }))\n```\n\n会通知 UI，因为：",
    "options": [
      "新对象引用无法通过安全相等判断（被视为已改变），订阅者被运行",
      "展开运算符强制深度通知",
      "update 无论如何都会通知",
      "对象绕过了相等性判断"
    ],
    "correctIndex": 0,
    "explanation": "新引用按 store 规则即为已改变，因此订阅者会收到新对象。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "在标记中从事件处理函数设置 store：\n\n```\nonclick={() => count.set($count + 1)}\n```\n\n——对 `$count` 的读取是：",
    "options": [
      "滞后一次（异步）",
      "点击时通过自动订阅快照得到的当前值",
      "在标记之外为 undefined",
      "被禁止——应使用 update"
    ],
    "correctIndex": 1,
    "explanation": "读取时 `$store` 会同步反映最新的已通知值；在并发情况下，`update` 是无竞态的替代方案。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "events"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "派生总计：\n\n```\nderived(cart, $c => $c.reduce(...))\n```\n\n—— 当 cart 被设为新数组时，`$total`：",
    "options": [
      "在重新挂载之前保持陈旧",
      "抛出异常：derived 需要 $state",
      "重新计算并向订阅者发布新的总计",
      "仅在 get() 时更新"
    ],
    "correctIndex": 2,
    "explanation": "Derived 会订阅上游；源发生变化时会重新计算，并把新的总计通知给下游。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "多源 derived 语法：\n\n```svelte\nconst summary = derived([price, qty], ([p, q]) => p * q);\n```\n更改任一 store：",
    "options": [
      "永不重新计算（需要手动 get）",
      "报错——不支持数组",
      "只有第一个源起作用",
      "使用两个最新的值重新计算"
    ],
    "correctIndex": 3,
    "explanation": "数组源会提供一个值数组；任一源发生变化都会重新运行回调。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "惰性检查：`derived` 已创建但从未订阅——上游订阅：",
    "options": [
      "没有——仅在它有订阅者时才订阅",
      "从创建起就激活",
      "仅在服务器上激活",
      "每次 get() 调用都会永久创建"
    ],
    "correctIndex": 0,
    "explanation": "derived 是惰性图：在下游有需求之前不会做任何上游工作。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "performance"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "使用回调形式的异步 derived：正确的形式是：",
    "options": [
      "`derived(src, async (v) => ...)` 把 promise 作为值返回",
      "`derived(src, (v, set) => { fetch(...).then(r => set(r)); return () => {/*cancel*/}; })`",
      "`derived(src, (v) => { set(v); })` 不带 set 参数",
      "derived 根本无法是异步的"
    ],
    "correctIndex": 1,
    "explanation": "`(value, set)` 重载会在就绪时发布，并可为进行中的工作返回清理函数。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "链式：`derived(derived(a, ...), ...)` 之所以可行，是因为：",
    "options": [
      "并非如此——源必须是可写的",
      "只允许两层",
      "任何可订阅的 store 都可以作为源，包括 derived",
      "源需要 `$` 前缀"
    ],
    "correctIndex": 2,
    "explanation": "derived 套 derived 的链会逐层惰性订阅。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "布尔 derived\n\n```\nderived(n, n => n > 10)\n```\n\n切换 11→12：下游订阅者：",
    "options": [
      "无论是否变化，每次都收到通知",
      "被取消订阅",
      "收到原始的 12",
      "可能跳过通知——结果仍为 `true`（安全相等）"
    ],
    "correctIndex": 3,
    "explanation": "相等的原始值结果会被拦截，从而在计算值未变时避免下游反复变化。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "`derived(list, $l => $l.length)` 的 runes 等价写法：",
    "options": [
      "`let len = $derived(list.length)` 作用于 `$state` 列表",
      "用 `$effect` 复制长度",
      "`readable(list.length)`",
      "在 onMount 中手动订阅"
    ],
    "correctIndex": 0,
    "explanation": "同样惰性计算，只是换成 runes 风格：在响应式状态之上使用 `$derived`。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-stores",
      "derived-runes"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "在不泄露 setter 的情况下暴露过滤后的视图：导出：",
    "options": [
      "源 writable（信任）",
      "`derived(source, v => v.filter(...))`——只读的计算外观",
      "`get(source)` 快照",
      "通过轮询同步的 `$state` 副本"
    ],
    "correctIndex": 1,
    "explanation": "derived 外观为计算视图强制单向数据流。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "源被替换为内容相同的新数组：derived 过滤会重新计算，并且：",
    "options": [
      "跳过（深度相等检查）",
      "抛出重复键错误",
      "重新计算；若结果引用/值按相等规则发生变化，则通知下游",
      "取消上游订阅"
    ],
    "correctIndex": 2,
    "explanation": "store 依据引用/原始值相等来拦截，而不是深度相等——新的过滤数组会继续向外发布。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "reactivity"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "错误的 derived 用法：使用者在 derived 结果上调用 `.set()` 来强制赋值。正确的应对是：",
    "options": [
      "可行——derived 是可写的",
      "创建一个新的 writable",
      "仅在生产环境中于运行时被静默忽略",
      "类型错误：derived store 只暴露 subscribe；应改为写入源"
    ],
    "correctIndex": 3,
    "explanation": "derived 是其源数据的投影；要改变输出，就要改变输入。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "提供者/使用者接线：哪段代码与所有后代共享 `theme`？\n\n```svelte\n<!-- Provider -->\n<script>\n  import { setContext } from 'svelte';\n  setContext('theme', $state({ dark: false }));\n</script>\n<!-- Consumer (deep child) -->\n<script>\n  import { getContext } from 'svelte';\n  const theme = getContext('theme');\n</script>\n```",
    "options": [
      "这可行——在 context 中用响应式对象配对 set/get",
      "getContext 必须位于处理函数内",
      "context 的键必须是 props",
      "setContext 应放在 onMount 中"
    ],
    "correctIndex": 0,
    "explanation": "在初始化时用共享的 `$state` 对象进行 set/get，可让后代获得实时的响应式引用，而无需逐层传递 props。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "在 `onclick` 处理函数中而非顶层调用 `getContext('theme')`：",
    "options": [
      "行为完全相同",
      "失败/返回无意义的值——context 需要一个正在初始化的组件",
      "返回根 context",
      "自动创建该键"
    ],
    "correctIndex": 1,
    "explanation": "getContext 是仅限初始化阶段的 API：处理函数/effect 没有可继承的当前组件。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "嵌套的提供者设置同一个键 'api'：位于内层提供者之下的叶子节点得到：",
    "options": [
      "外层提供者的值（全局合并）",
      "重复设置时报错",
      "内层（最近祖先）的值——按子树遮蔽",
      "两个值组成的数组"
    ],
    "correctIndex": 2,
    "explanation": "context 继承按子树遮蔽：最近的提供者只对其后代生效。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "兄弟访问：提供者 A 设置 'x'；兄弟组件 B（并非后代）调用 getContext('x')：",
    "options": [
      "得到 A 的值（全局映射）",
      "从 A 得到一份副本",
      "抛出重复键错误",
      "`undefined`/缺失——context 向下流动，而不横向/向上流动"
    ],
    "correctIndex": 3,
    "explanation": "继承严格是祖先→后代；兄弟之间不会通过 context 共享任何东西。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "带后备值的可选 context：\n\n```svelte\nconst cfg = hasContext('cfg') ? getContext('cfg') : defaults;\n```\n如果没有祖先设置它，`cfg` 是：",
    "options": [
      "`defaults`（hasContext 保护了 get）",
      "报错",
      "被标注为 defaults 类型的 `undefined`",
      "一个全新的空 context"
    ],
    "correctIndex": 0,
    "explanation": "`hasContext` 让可选提供者可以优雅地配合本地后备值使用。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "context 中的普通对象被提供者修改（`cfg.theme = 'dark'`）：使用者的标记：",
    "options": [
      "自动更新",
      "不会更新——普通对象不是响应式的；在 setContext 之前用 `$state`（或 store）包装",
      "仅在下次挂载时更新",
      "抛出修改错误"
    ],
    "correctIndex": 1,
    "explanation": "context 传递的是引用；响应式必须来自被传递值内部的 `$state`/store。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "reactivity"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "避免库之间冲突的类型化 context 键模式：",
    "options": [
      "到处使用字符串 'data'",
      "数字键 1,2,3",
      "模块作用域的 `Symbol`（或唯一对象）键，与其值类型一同导出",
      "用组件类名作字符串"
    ],
    "correctIndex": 2,
    "explanation": "唯一的 symbol/对象键可防止跨库冲突，并承载值的类型约定。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "svelte-typescript"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "通过 context 共享向导状态：提供者存储一个响应式类实例。各步骤读取 `wizard.current`——更新之所以流动，是因为：",
    "options": [
      "context 在 set 时重新渲染后代",
      "每次步骤变化都会调用 setContext",
      "框架会逐层传递 props",
      "被传递实例的 `$state` 字段会被读取者追踪"
    ],
    "correctIndex": 3,
    "explanation": "context 只携带一次引用；实例自身的 rune 响应式会驱动所有读取者。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "同一页面上同一个提供者组件的两个实例（两棵树）：context 值是：",
    "options": [
      "按树/实例隔离——每个子树得到其提供者的值",
      "共享的（模块映射）",
      "最后挂载的在全局胜出",
      "错误：重复的提供者"
    ],
    "correctIndex": 0,
    "explanation": "按树作用域是 context 的核心特性——挂载两个提供者，就得到两个独立的值。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "components"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "在 `onMount` 回调中调用 `setContext`：",
    "options": [
      "可行，后代稍后读取",
      "太晚了——初始化窗口已关闭；后代已经在没有它的情况下完成初始化",
      "仅对稍后挂载的子组件有效",
      "自动提升到初始化阶段"
    ],
    "correctIndex": 1,
    "explanation": "注册类 API 属于同步初始化阶段；onMount 在树构建完 context 映射之后才运行。",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "这个共享计数器模块在普通 TS 中无法保持响应式。修复方法：\n\n```ts\n// counter.ts\nexport let n = $state(0);\nexport function inc() { n++; }\n```",
    "options": [
      "从 'svelte' 导入",
      "用 store 包装",
      "重命名为 `counter.svelte.ts`，以便编译器识别 `$state`",
      "添加 `// @rune` 注释"
    ],
    "correctIndex": 2,
    "explanation": "rune 的识别依据是文件名：共享的响应式逻辑必须放在 `.svelte.js`/`.svelte.ts` 模块中。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "无需导入检查：哪一行需要添加导入才能工作？\n\n```svelte\n<script>\n  let count = $state(0);\n  let double = $derived(count * 2);\n</script>\n```",
    "options": [
      "`$state` 需要导入",
      "仅 `$derived`",
      "所有 rune 都需要插件导入",
      "都不需要——在 `.svelte` 文件中 rune 是编译器全局量"
    ],
    "correctIndex": 3,
    "explanation": "Svelte 编译器通过语法识别 rune；在组件/模块文件中使用它们无需导入任何东西。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "组件使用 `$state`，但它的同级文件使用 `$:` 配合普通 `let` 响应式。各文件的结果：",
    "options": [
      "第一个是 runes 模式；第二个是旧版模式——模式按组件决定",
      "两种响应式风格在全局合并",
      "在同一项目中混用会导致构建错误",
      "第二个自动变成 runes"
    ],
    "correctIndex": 0,
    "explanation": "模式根据 rune 的使用情况按组件决定，因此在渐进迁移期间，已迁移文件和旧版文件可以共存。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactive-statements"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "组件中的 `$inspect(state)`：在生产构建中，该调用：",
    "options": [
      "记录到分析端点",
      "被移除（仅用于开发的调试 rune）",
      "在生产环境抛出异常",
      "变成仍会被打包的空操作运行时函数"
    ],
    "correctIndex": 1,
    "explanation": "`$inspect` 是开发辅助工具，编译器会将其从生产输出中移除。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "devtools"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "任何组件之外的模块级 effect 需要一个作用域：使用：",
    "options": [
      "在 `.svelte.ts` 中裸用 `$effect`（自动绑定到最近的组件）",
      "在模块中使用 `onMount`",
      "使用 `$effect.root(() => { $effect(...) })`，返回的清理函数由模块/类负责",
      "在组件之外不可能实现"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.root` 为模块/类创建一个独立的作用域；所有者必须调用其清理函数。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "runes 组件中的普通 `let` 被按钮修改——标记不会更新，因为：",
    "options": [
      "按钮无法修改 let",
      "处理函数需要 $effect",
      "在 runes 中 let 就是 const",
      "普通 let 缺少 `$state` 接线；编译器在 runes 模式下不会对它进行插桩"
    ],
    "correctIndex": 3,
    "explanation": "runes 模式需要显式的 `$state`/`$props`；普通变量就是无追踪的普通 JS。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "`.svelte.ts` 中的响应式类模式：\n\n```ts\nexport class Timer {\n  seconds = $state(0);\n  tick() { this.seconds++; }\n}\n```\n组件持有 `const t = new Timer()`；在 `t.tick()` 之后，`{t.seconds}`：",
    "options": [
      "会更新——该字段是实例上被追踪的信号",
      "陈旧（类字段不是响应式的）",
      "仅在作为 prop 传入时",
      "需要用 $state 包装实例"
    ],
    "correctIndex": 0,
    "explanation": "在 rune 模块中类字段可以是信号；实例字段的读取者会像追踪任何 `$state` 一样追踪它。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "runes 组件使用 `$derived` 处理服务器数据的 SSR 渲染：",
    "options": [
      "在服务器上跳过 derived",
      "derived 在 SSR 渲染期间为 HTML 输出进行计算（同步纯计算）",
      "错误：runes 仅限客户端",
      "derived 变成 promise"
    ],
    "correctIndex": 1,
    "explanation": "runes 在 SSR 中可用；纯派生会像在客户端一样为服务器 HTML 求值。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "在每次调用都创建 root 的模块单例中忘记 `$effect.root` 的清理：后果是：",
    "options": [
      "没有后果——GC 会回收 effect",
      "编译器发出硬错误警告",
      "泄漏的 effect 在所有者消失后仍会继续重跑/保留闭包",
      "effect 在 tick 时自动销毁"
    ],
    "correctIndex": 2,
    "explanation": "独立的 root 会一直存活到其清理函数运行；忘记清理会泄漏订阅并保留状态。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "决定共享逻辑放在哪里：需要 `$state` 的 `useMediaQuery` 辅助函数应放在：",
    "options": [
      "普通的 `media.ts`",
      "放在 `<style>` 内",
      "store 文件（唯一选项）",
      "返回响应式对象/类的 `media.svelte.ts`"
    ],
    "correctIndex": 3,
    "explanation": "使用 rune 的辅助函数需要启用 rune 的模块（`.svelte.ts`）；普通 `.ts` 没有 `$state` 的魔力。",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "svelte-typescript"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "深层修改在这里能更新界面，因为：\n\n```svelte\n<script>let user = $state({ name: 'Ada' });</script>\n<button onclick={() => user.name = 'Grace'}>edit</button>\n<p>{user.name}</p>\n```",
    "options": [
      "`$state` 对象是代理；属性写入会通知该属性的读取者",
      "对 user.name 赋值会重新赋值 user（编译器重写）",
      "标记每帧轮询 user.name",
      "不会——需要重新赋值"
    ],
    "correctIndex": 0,
    "explanation": "被代理的嵌套写入按属性追踪，因此 `{user.name}` 无需替换对象即可重新渲染。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "使用 `$state.raw` 时，同样的按钮 `user.name = 'Grace'`：",
    "options": [
      "界面更新完全相同",
      "不会通知（只有重新赋值才触发）——段落保留旧名字",
      "报错：原始对象被冻结",
      "tick 之后自动更新"
    ],
    "correctIndex": 1,
    "explanation": "`.raw` 选择退出深层代理：在变量被重新赋值之前，修改对响应式不可见。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "把状态发送给 API：哪个值可以安全地用作 `JSON.stringify`/`fetch` 的请求体？\n\n```svelte\nlet draft = $state({ text: 'hi' });\nconst saved = $state.snapshot(draft);\n```",
    "options": [
      "直接使用 `draft` 代理（在克隆/序列化的边界情况下会抛错）",
      "两者都行——代理在任何地方都能透明地序列化",
      "`saved` 是与代理分离的普通快照",
      "只能通过 `structuredClone(draft)`"
    ],
    "correctIndex": 2,
    "explanation": "快照会去代理成普通数据，适用于序列化/克隆边界；代理可能破坏 structuredClone 和身份检查。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "快照分离：在 `const saved = $state.snapshot(draft)` 之后，编辑 `draft.text` 会让 `saved.text`：",
    "options": [
      "实时更新（快照是视图）",
      "变成 undefined",
      "通过代理同步",
      "保持快照时的值（普通克隆）"
    ],
    "correctIndex": 3,
    "explanation": "快照是某一时刻的普通副本；之后的代理编辑不会影响到它。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "类实例状态：\n\n```svelte\n<script>\n  class Counter { n = 0; inc() { this.n++; } }\n  let c = $state(new Counter());\n</script>\n<button onclick={() => c.inc()}>{c.n}</button>\n```\n点击之后，按钮标签显示：",
    "options": [
      "'1'——实例字段被代理，方法保留",
      "'undefined'（方法丢失）",
      "仍是 '0'",
      "调用 inc 时出错"
    ],
    "correctIndex": 0,
    "explanation": "`$state` 代理类实例，保留原型方法，同时让自身字段变为响应式。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "共享模块状态模式：\n\n```svelte\n// theme.svelte.ts\nexport const theme = $state({ dark: false });\n```\n两个组件切换 `theme.dark` 时能看到彼此的修改，因为：",
    "options": [
      "它们通过 props 复制",
      "同一个导入的响应式单例被所有读取者追踪",
      "CSS 变量同步了它们",
      "并不会共享——每次导入都会克隆"
    ],
    "correctIndex": 1,
    "explanation": "模块求值只发生一次：一个 `$state` 对象，跨组件有多个被追踪的读取者。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "context"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "Prop 镜像陷阱：\n\n```svelte\n<script>let { value } = $props(); let local = $state(value);</script>\n```\n父组件之后把 `value` 从 1 改为 9。`local` 会变成：",
    "options": [
      "自动变成 9（props 流入 $state）",
      "编译错误",
      "保持 1——`$state(value)` 只捕获了初始值；同步需要 effect/bindable/derived 等选择",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "`$state(prop)` 是一次性种子，而不是订阅——这是经典镜像过期的缺陷；只读镜像用 `$derived`，可编辑镜像用 `$bindable`。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "props"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "列表编辑：在处理函数中对 `$state` 数组执行 `tags.push('new')` 会更新\n\n```\n{#each tags}\n```\n\n因为：",
    "options": [
      "each 每帧重新检查长度",
      "push 会自动重新赋值",
      "push 之后需要 `tags = tags`",
      "被代理的数组 push 会通知长度/索引的读取者"
    ],
    "correctIndex": 3,
    "explanation": "数组代理会拦截长度/索引写入，使 each 块的读取者变脏。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "等值写入：\n\n```\ncount = $state(5)\n```\n\n已经是 5；读取 count 的 effect 在重新赋值为 5 时：",
    "options": [
      "跳过——安全的相等性判断防止变脏",
      "重新运行（任何写入都会通知）",
      "仅在开发环境运行",
      "抛出等值设置错误"
    ],
    "correctIndex": 0,
    "explanation": "写入相等的原始值不会使依赖项失效，从而避免不必要的 effect 循环。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "以不可变方式处理大型外部数据集：更倾向于：",
    "options": [
      "`$state(data)` 深层代理",
      "`$state.raw(data)`——只有重新赋值才触发，没有逐属性的代理开销",
      "普通 let + 手动 tick",
      "带修改的 store"
    ],
    "correctIndex": 1,
    "explanation": "`.raw` 契合不可变替换的工作流，并避免代理庞大/外来的结构。",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "performance"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "点击一次 'dec' 之后（从 3 开始），段落显示什么？\n\n```svelte\n<script>\n  let n = $state(3);\n  let label = $derived(n > 2 ? 'big' : 'small');\n</script>\n<button onclick={() => n--}>dec</button><p>{label}</p>\n```",
    "options": [
      "'big'（派生值在创建时冻结）",
      "'undefined'",
      "'small'（n=2，派生值在读取时重新计算）",
      "在重新挂载之前仍是 'big'"
    ],
    "correctIndex": 2,
    "explanation": "失效标记会把派生值标脏；段落读取时以 n=2 重新计算 → 'small'。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "多语句计算应放在：\n\n```svelte\nlet stats = $derived.by(() => {\n  let sum = 0; for (const v of values) sum += v;\n  return { sum, avg: sum / values.length };\n});\n```\n改用普通的 `$derived(sum...)` 表达式则会：",
    "options": [
      "工作方式完全相同（表达式与语句无关紧要）",
      "变为急切求值",
      "自动创建一个 effect",
      "失败/别扭——`.by` 是为块体存在的；表达式形式只能是一个表达式"
    ],
    "correctIndex": 3,
    "explanation": "`$derived.by` 是多行变体，惰性/缓存语义相同。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "链式派生：a→b→c，只有 `a` 发生变化，还没有人读取 `c`。`b` 的函数运行时机：",
    "options": [
      "直到 c（或其他读取者）经由 b 拉取时才运行",
      "在 a 变化时立即运行",
      "再也不运行",
      "仅在开发环境"
    ],
    "correctIndex": 0,
    "explanation": "基于拉取的依赖图让未被读取的链条保持空闲：变脏以标志传播，计算按需进行。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "菱形稳定检查：a=2 → b=a+1=3，c=a*2=4，d=b+c。a 变成 5 之后，段落 `{d}`：",
    "options": [
      "`8`（c 是旧值）",
      "`16`（b=6，c=10，一致）",
      "`11`（a+... 混合）",
      "`6`"
    ],
    "correctIndex": 1,
    "explanation": "拓扑推拉避免了毛刺读取：d 在 a=5 时看到两个分支 → 6+10=16。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "当 `total` 是 `$derived(...)` 时，试图用 `total = 5` 来覆盖过滤结果：",
    "options": [
      "覆盖直到下一次依赖变化",
      "追溯性地变成 `$state`",
      "无效——派生值是只读的；应修改底层的状态/过滤输入",
      "仅在生产环境被静默忽略"
    ],
    "correctIndex": 2,
    "explanation": "派生值是投影；用户的覆盖应放在派生值不拥有的独立 `$state` 中（或手动模式标志里）。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "在派生值内部偷看而不订阅：\n\n```svelte\nlet fallback = $derived(untrack(() => defaults.theme) ?? 'light');\n```\n当 `defaults.theme` 之后发生变化时，`fallback`：",
    "options": [
      "更新（untrack 仍然追踪读取）",
      "报错",
      "无论如何只在重新挂载时更新",
      "不会因该变化重新计算——未被追踪的读取"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` 读取当前值而不注册依赖——这是有意为之的过期默认值语义。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "把异步工作误放进 `$derived.by(async () => fetch(...))`：派生值会变成：",
    "options": [
      "一个 Promise 对象作为值——派生值是同步的；应使用 `$effect`→`$state` 或 `{#await}`",
      "等待后的数据（派生值会 await）",
      "像 React Suspense 一样自动解包",
      "在编译时总是报错"
    ],
    "correctIndex": 0,
    "explanation": "派生值同步返回值；异步工作应放在写入状态的 effect 中，或标记里的 await 块中。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "不纯的派生缺陷：`.by` 递增一个运行计数器，并把它写回它所读取的 `$state`。症状：",
    "options": [
      "没有——写入会被去重",
      "重算的反馈循环（仅由相等性守卫限制）",
      "TypeScript 禁止函数体",
      "派生值变为急切求值"
    ],
    "correctIndex": 1,
    "explanation": "在派生值内部写入它所读取的状态会再次使它变脏——这正是纯粹性规则要防止的循环。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "两个 effect 在同一周期读取同一个派生值；函数体记录运行次数。在一次源变化 + 刷新之后，运行次数增加了：",
    "options": [
      "2（每个读取者一次）",
      "0（派生值从不重新运行）",
      "1（每个变脏周期缓存一次）",
      "无限"
    ],
    "correctIndex": 2,
    "explanation": "记忆化：第一个读取者重新计算，后续读取者复用结果，直到下一次失效。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "条件依赖：`$derived(flag ? a : b)`——当 flag 切换分支时，依赖集合变为：",
    "options": [
      "永远同时包含 a 和 b",
      "没有——条件分支不追踪",
      "始终是所有 $state",
      "仅最新一次计算中实际读取的分支（动态追踪）"
    ],
    "correctIndex": 3,
    "explanation": "追踪跟随实际执行的读取；切换分支会重新订阅新读取的信号。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "带清理的定时器 effect：\n\n```svelte\n<script>\n  let secs = $state(0);\n  $effect(() => {\n    const id = setInterval(() => secs++, 1000);\n    return () => clearInterval(id);\n  });\n</script>\n```\n卸载时，该定时器：",
    "options": [
      "由返回的清理函数清除",
      "继续运行（effect 清理仅在挂载时）",
      "抛错",
      "重新启动"
    ],
    "correctIndex": 0,
    "explanation": "返回的函数是 effect 的清理逻辑：在重新运行之前和卸载时执行，从而停止定时器。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "不读取任何被追踪状态的 effect（只做 `untrack` 读取）：挂载 + 3 次改变该状态的点击之后的运行次数：",
    "options": [
      "4（初始 + 每次点击）",
      "1（没有可重新触发的依赖）",
      "0——untrack 阻止初始运行",
      "取决于点击速度"
    ],
    "correctIndex": 1,
    "explanation": "零次被追踪的读取 ⇒ 只会发生挂载后的初始执行。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "`$effect.pre` 在更新前记录旧 DOM 高度，而 `$effect` 在更新后：`.pre` 运行于：",
    "options": [
      "DOM 刷新之后（与普通版相同）",
      "仅在服务器端",
      "在 DOM 更新之前，与状态变化同步",
      "在卸载时"
    ],
    "correctIndex": 2,
    "explanation": "`.pre` effect 在刷新前执行，用于更新前的观察；普通 effect 则等到 DOM 稳定后。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "循环缺陷：effect 读取 `items` 并无条件地向它 push。症状/修复：",
    "options": [
      "没有——push 未被追踪",
      "总是编译错误",
      "effect 自动节流",
      "无限重跑（写入使自身依赖变脏）；加守卫条件，或把修改移到处理函数/派生值中"
    ],
    "correctIndex": 3,
    "explanation": "自我触发的 effect 在结构上就会循环；用条件/写入侧的 `untrack` 打破循环，或重构。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "在 effect 中同步外部 API（分析）：正确的依赖纪律是：",
    "options": [
      "只读取同步所依赖的值；对顺带查看用 `untrack`",
      "读取一切（宽泛触发）",
      "什么都不读，轮询",
      "用 `$derived` 调用 API"
    ],
    "correctIndex": 0,
    "explanation": "effect 精确追踪它读取的内容——让读取集合等于同步的真实输入。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "模块级监听器：\n\n```svelte\n// watcher.svelte.ts\nexport function watch(onChange) {\n  return $effect.root(() => {\n    $effect(() => { onChange(state.value); });\n  });\n}\n```\n调用方必须：",
    "options": [
      "什么也不做——根会自动销毁",
      "在不再需要监听器时调用返回的清理函数",
      "只在 onMount 中调用它",
      "把它传给 store"
    ],
    "correctIndex": 1,
    "explanation": "分离的根除非被销毁，否则会活得比创建者更久；返回的函数由拥有者负责调用。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "runes"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "在普通处理函数内，`$effect.tracking()` 返回：",
    "options": [
      "True（处理函数会被追踪）",
      "组件实例",
      "False——那里没有活动的 effect/派生作用域",
      "订阅者数量"
    ],
    "correctIndex": 2,
    "explanation": "追踪只在 effect/派生值执行期间存在；普通读取只观察而不订阅。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "修复派生复制反模式：把\n\n```\n$effect(() => { full = first + last; })\n```\n\n替换为：",
    "options": [
      "另一个带 untrack 的 effect",
      "`$state(first + last)`",
      "onMount 赋值",
      "`let full = $derived(first + ' ' + last)`"
    ],
    "correctIndex": 3,
    "explanation": "纯粹的复制是派生，而不是副作用：`$derived` 惰性、缓存、无循环。",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "effect-runes",
      "derived-runes"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "依赖从 A→B 变化时，effect 重新运行的清理顺序：",
    "options": [
      "先执行旧清理，再运行新的",
      "先运行新的，再执行旧清理",
      "两次设置，都不清理",
      "只在卸载时清理"
    ],
    "correctIndex": 0,
    "explanation": "清理先于重新执行，因此资源（监听器/定时器）在两次运行之间绝不会重复。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "带中止的 effect 内 fetch：\n\n```svelte\n$effect(() => {\n  const ctrl = new AbortController();\n  fetch(url, { signal: ctrl.signal }).then(/*set state*/);\n  return () => ctrl.abort();\n});\n```\n`url` 在请求途中变化时：",
    "options": [
      "两个响应竞相设置状态",
      "第一个请求被清理中止；只有最新的请求会把结果写入状态",
      "第二个 fetch 被阻塞",
      "effect 报错"
    ],
    "correctIndex": 1,
    "explanation": "清理中止就是竞态守卫：过期的请求会在新的 effect 运行开始之前被取消。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "挂载后的 DOM 测量应放在 `onMount` 中，因为在实例脚本顶层，元素：",
    "options": [
      "在 SSR 中已经存在",
      "就是服务器文档",
      "尚不存在（初始化先于 DOM 插入）",
      "只需要 bind:this"
    ],
    "correctIndex": 2,
    "explanation": "顶层代码在渲染之前运行；`onMount` 在 DOM 插入之后触发——测量/聚焦应放在那里（或放在 effect 中）。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "```\nonMount(() => { const id = setInterval(tick, 1000); return () => clearInterval(id); })\n```\n\n——卸载时：",
    "options": [
      "定时器泄漏（返回值被忽略）",
      "组件重新挂载",
      "onMount 的返回值会导致编译错误",
      "清理函数清除了定时器"
    ],
    "correctIndex": 3,
    "explanation": "onMount 返回的清理函数会在卸载时运行——这是订阅/定时器的传统配对方式。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "父子挂载顺序日志：子组件 `onMount` 与父组件 `onMount`——谁先打印？",
    "options": [
      "子组件（挂载自下而上完成，然后是祖先）",
      "父组件（自上而下）",
      "每次渲染随机",
      "只有根组件打印"
    ],
    "correctIndex": 0,
    "explanation": "子组件在父组件的 onMount 回调运行之前完成挂载。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "component-composition"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "使用 `onMount(() => window.addEventListener(...))` 的 SSR 页面：服务端渲染：",
    "options": [
      "崩溃：访问了 window",
      "完全跳过 onMount（仅客户端钩子）；监听器在水合后附加",
      "附加到服务器的 window 垫片",
      "在预渲染期间运行 onMount"
    ],
    "correctIndex": 1,
    "explanation": "`onMount`/`$effect` 的浏览器工作是客户端阶段；SSR 从不挂载，因此不会发生服务端的 window 访问。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "server-side-rendering"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "在处理函数中读取更新后的 DOM：正确的顺序是：",
    "options": [
      "写入状态后立即读取 DOM（保证同步刷新）",
      "再次 onMount",
      "`await tick()`（或 flushSync）后再测量更新后的 DOM",
      "总是需要 setTimeout 0"
    ],
    "correctIndex": 2,
    "explanation": "状态写入默认会异步调度 effect/DOM；`tick()` 会等待该刷新完成后再测量。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "旧式 `afterUpdate` 在每次 `count++` 点击时反复打印日志，因为它运行于：",
    "options": [
      "挂载时一次",
      "编译之前",
      "仅在卸载时",
      "每一轮 DOM 更新之后"
    ],
    "correctIndex": 3,
    "explanation": "afterUpdate 包住每个更新周期——在 runes 模式下，普通的 `$effect` 就能覆盖更新后的观察。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "在 `onMount` 中发起的 fetch，组件在 resolve 之前卸载，随后 `.then` 设置了 `$state`：没有防护时的后果：",
    "options": [
      "写入已销毁组件的状态（浪费/大致无害，但可能警告）——用中止信号/已挂载标志防护",
      "被框架自动取消",
      "重新挂载组件",
      "总是抛出 TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Promise 的生命周期长于组件；AbortController/标志检查可以防止无效写入和泄漏的工作。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "用 runes 取代 `onMount`+清理函数的订阅：惯用的单一结构是：",
    "options": [
      "仅 `onDestroy`",
      "`$effect(() => { const unsub = x.subscribe(...); return unsub; })`",
      "`beforeUpdate`",
      "`$derived` 订阅"
    ],
    "correctIndex": 1,
    "explanation": "`$effect` 在挂载后运行，其清理函数同时处理重跑和卸载——涵盖了两者。",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "在 `onMount` 内注册 `setContext`——后代组件得到：",
    "options": [
      "值（延迟注册会被惰性读取）",
      "仅在重新挂载后才得到值",
      "什么也得不到——它们更早初始化时没有该键",
      "抛出错误"
    ],
    "correctIndex": 2,
    "explanation": "Context 映射在初始化期间构建；在 onMount 时设置会错过已初始化的后代。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "context"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "在 `open = true` 后 `await tick()`，然后聚焦菜单第一项：tick 确保：",
    "options": [
      "服务器已完成",
      "动画完全结束",
      "组件已重新挂载",
      "在查询/聚焦之前，待处理的 DOM 更新（菜单已插入）已刷新"
    ],
    "correctIndex": 3,
    "explanation": "tick 衔接了异步刷新：聚焦代码运行时，条件 DOM 已经存在。",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "conditionals"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "工具提示 action 的生命周期：\n\n```svelte\nfunction tip(node, text) {\n  node.title = text ?? '';\n  return { update(t) { node.title = t ?? ''; } };\n}\n<span use:tip={label}>?</span>\n```\n当 `label` 变化时，`update` 以新文本运行。✓ 正确——为了卸载安全，它还必须返回什么？",
    "options": [
      "一个 `destroy`，用于移除其监听器/DOM 产物（这里除属性外没有别的，但这是约定）",
      "一个 promise",
      "该节点",
      "永远什么都不返回"
    ],
    "correctIndex": 0,
    "explanation": "Action 可以返回 `update` 和/或 `destroy`；destroy 是在卸载时释放 setup 中附加的监听器/组件实例的地方。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "点击外部 action（节选）：监听器在 setup 中添加，在返回的 `destroy` 中移除。如果条件块\n\n```\n{#if open}\n```\n\n挂载/卸载该面板，那么 destroy：",
    "options": [
      "从不运行（泄漏）",
      "在元素被移除时运行——监听器被分离",
      "在每次参数变化时运行",
      "在编译时运行"
    ],
    "correctIndex": 1,
    "explanation": "元素移除会触发 destroy，对称地分离 setup 所附加的内容。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "events"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "参数开关：\n\n```\nuse:highlight={enabled}\n```\n\n其中 update(false) 应移除高亮样式。正确的 action 形态：",
    "options": [
      "在 setup 时捕获一次 `enabled`（会过期）",
      "切换时重新挂载元素",
      "在 `update(newVal)` 中，根据 newVal 应用/移除样式",
      "挂载后忽略参数"
    ],
    "correctIndex": 2,
    "explanation": "`update` 正是为了处理与 setup 时值不同的响应式参数而存在。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "同一元素上的两个 action `use:focusTrap use:analytics`：行为：",
    "options": [
      "编译错误（每个元素只能一个 use:）",
      "第二个替换第一个",
      "只有第一个运行",
      "两者独立应用，各自拥有自己的 update/destroy"
    ],
    "correctIndex": 3,
    "explanation": "多个 `use:` 指令作为各自独立的逐元素行为组合。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "第三方组件 action 在 div 上挂载编辑器实例：实例在 setup 中创建，并在哪里销毁：",
    "options": [
      "元素移除时返回的 `destroy()`",
      "`update`（错误——会在参数变化时销毁）",
      "父组件中的 `$effect`（无法访问节点）",
      "永不销毁——组件实例会自行清理"
    ],
    "correctIndex": 0,
    "explanation": "命令式组件实例的生命周期与每个元素的 action setup/destroy 一一对应。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "SSR：使用 `use:tip` 的页面——服务端 HTML：",
    "options": [
      "包含工具提示行为",
      "渲染元素时不执行 action setup（仅在客户端挂载时）",
      "因未知 action 报错",
      "在服务器上运行 destroy"
    ],
    "correctIndex": 1,
    "explanation": "Action 是 DOM 副作用：在 SSR 期间跳过，在水合/挂载后附加。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "Action 参数顺序：\n\n```\nuse:drag={{ axis: 'x' }}\n```\n\n——该函数收到：",
    "options": [
      "`(params, node)`",
      "只有 params",
      "`(node, params)`——元素在前，表达式值在后",
      "一个事件对象"
    ],
    "correctIndex": 2,
    "explanation": "签名是 `(node, parameter)`；元素总是在前。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "使用 IntersectionObserver 的基于交叉的懒加载显示 action：在 `destroy` 中正确的清理方式：",
    "options": [
      "保持观察（依赖浏览器 GC）",
      "调用 `update`",
      "手动移除元素",
      "`observer.disconnect()`"
    ],
    "correctIndex": 3,
    "explanation": "Observer 是外部资源：在 destroy 中 disconnect 会停止对已移除元素的回调。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "为什么不使用 `bind:this` + 每个组件的 `$effect` 来实现点击外部，而要用 action？",
    "options": [
      "Action 可复用性地封装了逐元素的 setup/update/destroy，而无需在每个使用者中暴露节点层面的接线",
      "Effect 无法添加监听器",
      "bind:this 已弃用",
      "Action 在服务器上运行"
    ],
    "correctIndex": 0,
    "explanation": "可复用性加上保证的逐节点清理，正是 action 对手工接线 effect 的抽象。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "bindings"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "禁用的 action 参数（`use:tip={undefined}`）：在 setup/update 中稳健的 action 行为是：",
    "options": [
      "遇到 undefined 就抛出",
      "空操作 / 移除效果，以便调用方以声明式方式开关",
      "强制以空文本挂载",
      "跳过 destroy 注册"
    ],
    "correctIndex": 1,
    "explanation": "可开关的 action 将假值参数视为“关闭”，在 update 中清理——这就是声明式的 use: 惯用法。",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "面板以淡入淡出进入/退出：\n\n```svelte\n{#if open}<div transition:fade={{ duration: 200 }}>Hi</div>{/if}\n```\n关闭 `open` 时：该 div：",
    "options": [
      "立即消失（transition 仅用于进入）",
      "永远隐藏在 DOM 中",
      "在 200ms 内淡出，然后从 DOM 中移除（出场延迟移除）",
      "报错：出场需要 in:/out:"
    ],
    "correctIndex": 2,
    "explanation": "`transition:` 双向播放；移除会推迟到出场动画完成之后。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "进入与退出不同（滑入、快速淡出）：正确的指令：",
    "options": [
      "两个方向都用 `transition:fly`",
      "`animate:` 指令",
      "仅用 CSS 类",
      "`in:fly` + `out:fade={{ duration: 100 }}`"
    ],
    "correctIndex": 3,
    "explanation": "`in:`/`out:` 分别专门处理方向；`transition:` 复用一个定义并反向播放。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "交错列表进入（相隔 50ms）：每项延迟的计算方式为：",
    "options": [
      "使用 each 块索引 i 的 `transition:fly={{ delay: i * 50 }}`",
      "在 `<ul>` 上设置全局延迟",
      "仅在父元素上使用 CSS `transition-delay`",
      "在标记中为每行设置 SetTimeout"
    ],
    "correctIndex": 0,
    "explanation": "延迟是 transition 的一个选项；从 each 索引传入 `i * 50` 即可交错进入动画。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "loops"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "可折叠父级内某行的出场使用 `|local`：它阻止该行过渡在以下情况下播放：",
    "options": [
      "该行自身被移除（预期的本地移除）",
      "某个祖先块（父级折叠）移除了子树——本地过渡不会向上冒泡到祖先的原因",
      "发生任何更新时",
      "启用了减少动态效果时"
    ],
    "correctIndex": 1,
    "explanation": "`|local` 将过渡限定在其所属块内：由祖先驱动的移除会跳过它们（避免级联）。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "返回 css 插值的自定义过渡：\n\n```svelte\nfunction zoom(node, { duration = 300 }) {\n  return { duration, css: (t) => `transform: scale(${t})` };\n}\n<div transition:zoom>in</div>\n```\n进入过程中 `t` 的变化：",
    "options": [
      "1 → 0（始终是出场方向）",
      "缩放像素值",
      "0 → 1（进度），出场时反向",
      "以毫秒计的时长"
    ],
    "correctIndex": 2,
    "explanation": "进度 t 在进入时从 0→1 插值（出场时 1→0）；css(t) 将其映射为样式。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "出场中途快速切换（淡出完成前重新打开）：该元素：",
    "options": [
      "在动画中途被销毁，然后重新创建并突兀弹出",
      "报错",
      "重复出现",
      "平滑地从当前进度反向/继续"
    ],
    "correctIndex": 3,
    "explanation": "在 Svelte 运行时中，双向过渡可以在运行中途反向。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "对飞入抽屉遵循减少动态效果：合适的适配是：",
    "options": [
      "在 `prefers-reduced-motion` 下通过媒体查询/设置缩短/移除位移（仅透明度或瞬时）",
      "框架会自动禁用（无需处理）",
      "增加时长以获得平滑感",
      "使用 `|local`"
    ],
    "correctIndex": 0,
    "explanation": "遵循减少动态效果是应用层面的责任：为提出需求的用户提供更温和/无空间位移的动画。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "accessibility"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "```\nfly={{ y: 20, duration: 300 }}\n```\n\n用于 toast 时：它进入：",
    "options": [
      "从缩放 0 开始",
      "从下方 20px 偏移处，在淡入的同时归位（fly 结合平移+透明度）",
      "仅淡入（忽略 y）",
      "始终从左边缘进入"
    ],
    "correctIndex": 1,
    "explanation": "`fly` 按其选项从 (x,y) 偏移处平移到静止位置，并伴随透明度变化。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "为什么手工用 `$effect`+定时器实现的透明度在 `{#if}` 移除时会失效，而 `transition:` 不会？",
    "options": [
      "定时器被禁止",
      "Effect 无法设置样式",
      "运行时的出场动画会让节点保持存活直到动画结束；手工代码会与实际 DOM 移除竞争",
      "CSS 无法淡出"
    ],
    "correctIndex": 2,
    "explanation": "与生命周期集成的过渡掌控移除时机——手工计时器则不能。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "effect-runes"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "自定义过渡中使用 `tick`（而非 css）是在动画需要：",
    "options": [
      "仅颜色",
      "服务端渲染",
      "更简单的命名",
      "CSS 插值无法表达的逐帧命令式工作（canvas、测量）"
    ],
    "correctIndex": 3,
    "explanation": "`tick(t, u)` 为 CSS 之外的效果逐帧运行 JS；`css` 插值器覆盖声明式样式。",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "可排序列重新排序：\n\n```svelte\n{#each cards as card (card.id)}\n  <div animate:flip={{ duration: 250 }}>{card.title}</div>\n{/each}\n```\n将卡片拖到新位置时：",
    "options": [
      "通过 transform 差值插值让卡片（以及被挤开的相邻卡片）平滑滑动",
      "立即跳变（flip 只是 CSS 关键帧）",
      "移除并重新创建所有卡片",
      "没有 transition: 指令时报错"
    ],
    "correctIndex": 0,
    "explanation": "`animate:flip` 对移动的带 key 元素执行 FLIP：先取最终布局，再反向 transform，然后动画回到恒等变换。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "从该 each 块中移除 key 会破坏 flip，因为：",
    "options": [
      "key 只是样式挂钩",
      "身份匹配才是追踪移动元素的方式；无 key 的修补无法区分移动与编辑",
      "flip 要求数据中包含 id",
      "编译器禁止在没有 key 时使用 animate（任意 key 都可用，但不稳定的 key 仍会降低效果）"
    ],
    "correctIndex": 1,
    "explanation": "FLIP 需要每个元素有稳定的身份；按位置修补会使移动检测失效。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "自定义 flip 缓动/时长：\n\n```\nanimate:flip={{ duration: 300, easing: quintOut }}\n```\n\n—— 选项结构与以下一致：",
    "options": [
      "CSS 关键帧名称",
      "仅类名",
      "过渡选项（duration/delay/easing + css 协议）",
      "路由时序"
    ],
    "correctIndex": 2,
    "explanation": "animate 函数与过渡共享同一套选项协议，包括缓动。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "减少动效时的重排：把 flip 的 `duration: 0` 设置后，结果是：",
    "options": [
      "编译错误",
      "滑动时间更长",
      "元素被隐藏",
      "立即跳到最终位置（无插值）—— 即动效安全设置"
    ],
    "correctIndex": 3,
    "explanation": "时长为零会压缩反转/播放阶段 —— 立即重新定位。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "模态框的入场与其列表项的重排 —— 分别对应的指令是：",
    "options": [
      "`transition:scale`（入场）/ `animate:flip`（重排）",
      "`animate:flip` / `transition:fade`",
      "两者都只用 `in:`",
      "仅用 CSS"
    ],
    "correctIndex": 0,
    "explanation": "生命周期的入场使用过渡；持久元素的空间重排使用 animate。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "移动行的 FLIP 阶段：(1) 记录 First 位置，(2)…… 正确顺序是：",
    "options": [
      "淡入、滑动、弹跳",
      "First、Last（新布局）、Invert（反向 transform）、Play（把 transform 动画到无）",
      "仅测量、绘制、合成",
      "逐帧动画 top/left"
    ],
    "correctIndex": 1,
    "explanation": "FLIP = First/Last/Invert/Play —— 基于 transform，没有逐帧布局。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "长列表（500 行）对所有行使用 flip 排序：性能依赖于：",
    "options": [
      "对每行做布局动画（top/left）",
      "禁用 key",
      "仅使用合成器 transform —— 每帧都不会触发布局抖动",
      "服务端排序"
    ],
    "correctIndex": 2,
    "explanation": "基于 transform 的 FLIP 让动画留在合成器上，即使大量行移动也是如此。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "看板卡片被拖放到新列（不同的 each 块）—— 仅靠 flip：",
    "options": [
      "自动跨容器动画",
      "直接报错",
      "替你移动 DOM 节点",
      "无法跨越块边界 —— 跨容器移动请使用过渡/布局动画"
    ],
    "correctIndex": 3,
    "explanation": "`animate:` 只在一个带 key 的块内追踪顺序；跨容器移动需要入场/退场过渡或共享元素技术。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "在有 flip 的情况下，点击随机打乱数组顺序的按钮：各行会：",
    "options": [
      "沿 transform 路径动画到新位置",
      "保持不动（忽略顺序变化）",
      "逐个重建（状态丢失）",
      "改为按字母排序"
    ],
    "correctIndex": 0,
    "explanation": "任何带 key 的重排都会为移动的行触发 flip 插值。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "自定义 animate 函数必须返回：",
    "options": [
      "HTML 字符串",
      "`{ duration, css: (t, u) => ... }`，与过渡类似",
      "一个 CSS 类名",
      "什么都不返回 —— animate 仅作为属性使用"
    ],
    "correctIndex": 1,
    "explanation": "自定义动画在位置差值上遵循过渡的返回协议。",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "带有共享设置外壳的 `/settings/profile` 页面的路由文件：\n\n```\nsrc/routes/settings/+layout.svelte\nsrc/routes/settings/profile/+page.svelte\n```\n从 profile 导航到 billing（两者都在 settings 下）：",
    "options": [
      "布局重新挂载，页面切换",
      "始终整页重载",
      "settings 布局保持挂载；只有叶子页面切换（客户端导航差异比对）",
      "两者都重新挂载"
    ],
    "correctIndex": 2,
    "explanation": "持久布局是客户端导航的优化：共享祖先在兄弟路由之间不会重新挂载。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "路由中共享工具函数的导入路径：\n\n```\nimport { formatDate } from '$lib/utils'\n```\n\n解析方式是：",
    "options": [
      "名为 $lib 的 Node 包",
      "一个 CSS 预处理器",
      "相对路径遍历的魔法",
      "SvelteKit 的 `$lib` 别名指向你的 lib 目录（默认为 src/lib）"
    ],
    "correctIndex": 3,
    "explanation": "`$lib` 是为 routes 目录树之外的共享应用代码配置的别名。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "保存后以编程方式导航：\n\n```svelte\nimport { goto } from '$app/navigation';\nawait goto('/dashboard');\n```",
    "options": [
      "在客户端导航（load 会运行，布局差异比对生效）",
      "强制整页重载",
      "仅在 load 函数中可用",
      "需要表单 action"
    ],
    "correctIndex": 0,
    "explanation": "`goto` 是命令式路由 API，其 load/布局差异比对与点击链接相同。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "没有 JS 的表单（渐进增强）：\n\n```\n<form method=\"POST\">\n```\n\n提交到 action —— 是什么让它在未增强时也能工作？",
    "options": [
      "什么也没有 —— action 需要 JS",
      "原生 POST 到 action 端点；服务器响应后用 `form` 数据重新渲染页面",
      "回退为 GET 重载",
      "需要 enhance polyfill"
    ],
    "correctIndex": 1,
    "explanation": "action 就是普通的 HTTP 处理函数：无 JS 时走原生提交，`use:enhance` 只是提升体验。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "sveltekit",
      "forms"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "为 Node VM 部署选择适配器：配置选用 `adapter-node`，然后执行 `npm run build` 并运行：",
    "options": [
      "在生产环境运行 `npm run preview`",
      "在 dist 上运行静态文件服务器",
      "`node build`（适配器输出的服务器，使用 PORT/HOST 环境变量）",
      "开发服务器"
    ],
    "correctIndex": 2,
    "explanation": "adapter-node 会生成可运行的服务器包，在你的进程管理器下用 `node build` 启动。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "水合检查：SSR 的 HTML 显示用户问候语；JS 加载后闪烁成不同的问候语。最可能的原因：",
    "options": [
      "适配器配置错误",
      "CSS 顺序",
      "缺少适配器",
      "水合不匹配 —— 客户端首次渲染不一致（标记不确定，例如 Date/random）"
    ],
    "correctIndex": 3,
    "explanation": "违反了首次渲染必须确定的规则：某个内容在服务端与客户端首次渲染时结果不同。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "server-side-rendering"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "用于 webhook 的 `+server.js` 端点与 `+page.server.js` 的 load：端点文件导出的是：",
    "options": [
      "HTTP 处理函数（`GET`/`POST` 等），返回 `Response` 对象",
      "`load`，返回数据 props",
      "组件",
      "仅表单 action"
    ],
    "correctIndex": 0,
    "explanation": "服务端路由文件响应原始 HTTP（API/webhook），返回 Response —— 这与页面数据 load 的契约不同。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "变更后失效以刷新列表：\n\n```js\nimport { invalidateAll } from '$app/navigation';\nawait invalidateAll();\n```",
    "options": [
      "重载整个页面",
      "重新运行活跃的 load，使 UI 反映变更后的服务端状态",
      "清除 localStorage",
      "重启开发服务器"
    ],
    "correctIndex": 1,
    "explanation": "`invalidateAll` 在变更后重新校验 load 数据（对于通过 depends 注册的 load，可用针对性的 `invalidate(key)`）。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "离开有未保存改动的表单前的守卫：\n\n```js\nbeforeNavigate(({ cancel }) => { if (dirty) cancel(); });\n```\n这使用的是：",
    "options": [
      "CSS 的 :has",
      "表单 action",
      "导航生命周期钩子，在有未保存改动时阻止路由切换",
      "中间件"
    ],
    "correctIndex": 2,
    "explanation": "`beforeNavigate` 可以取消待处理的导航 —— 这就是未保存改动守卫的惯用法。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "同一项目中既有静态营销区又有动态应用区：典型做法是：",
    "options": [
      "使用两个框架",
      "必须全部使用 CSR",
      "需要分开的仓库",
      "用静态适配器预渲染营销路由；应用路由按需通过平台适配器/页面选项使用 SSR"
    ],
    "correctIndex": 3,
    "explanation": "按路由设置 prerender/ssr 选项，再配合合适的适配器，就能把静态营销页面与动态应用页面结合起来。",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "URL `/blog/hello-world` 对应目录 `blog/[slug]/+page.svelte`：在 load 内部，`params.slug` 是：",
    "options": [
      "`'hello-world'`",
      "`undefined`（params 需要解析查询字符串）",
      "`'[slug]'` 字面量",
      "完整路径"
    ],
    "correctIndex": 0,
    "explanation": "方括号段会按名称把一段路径捕获到 `params` 中。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "同时存在 `/blog/new`（静态文件）和 `/blog/[slug]`。访问 `/blog/new` 会渲染：",
    "options": [
      "动态页面，slug='new'",
      "静态的 'new' 页面 —— 特异性：字面量优先于动态路由",
      "报错：存在歧义",
      "加载更快的那个"
    ],
    "correctIndex": 1,
    "explanation": "路由优先级按静态 > 动态 > 其余排序，因此字面量胜过参数兄弟路由。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "捕获所有路径的 docs：`docs/[...path]` 在访问 `/docs/a/b/c` 时得到的剩余参数是：",
    "options": [
      "只有 'a'",
      "查询对象",
      "'a/b/c'（其余段作为 splat）",
      "`undefined`"
    ],
    "correctIndex": 2,
    "explanation": "展开段会为捕获所有路径的路由捕获整个剩余路径。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "可选语言段：`[[lang]]/about` 同时提供 `/about` 和 `/fr/about`，因为：",
    "options": [
      "重定向重写了 /about",
      "查询参数回退",
      "需要中间件",
      "双括号段在路由模式中是可选的"
    ],
    "correctIndex": 3,
    "explanation": "`[[param]]` 使该段可以省略，但当它存在时仍会被捕获。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "路由分组：`(marketing)/pricing` + `(app)/pricing` —— URL：",
    "options": [
      "分组段不出现在 URL 中；同一时刻只能有一个分组拥有 /pricing（按布局需求选择分组，而不是重复路径）",
      "两者的 '/pricing' 产生歧义错误",
      "URL 包含 '(marketing)'",
      "分组会添加查询参数"
    ],
    "correctIndex": 0,
    "explanation": "带括号的目录只用于组织，不影响 URL —— 最终路径重复仍会冲突，因此分组区分的是外壳而不是 URL。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "仅限整数的 id：`[id=int]` 配合拒绝非数字的匹配器 —— `/users/abc`：",
    "options": [
      "以 id='abc' 匹配",
      "落到兄弟/其余路由，若匹配器拒绝则为 404",
      "强制转换为 NaN 后匹配",
      "抛出构建错误"
    ],
    "correctIndex": 1,
    "explanation": "参数匹配器控制段匹配；被拒绝后会交给下一个候选路由。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "错误边界的位置：`dashboard/+error.svelte` 会捕获在哪里抛出的错误：",
    "options": [
      "仅根布局",
      "兄弟段",
      "该段及其子级（dashboard 之下的页面/load）",
      "全局的端点"
    ],
    "correctIndex": 2,
    "explanation": "错误文件会向上冒泡到最近的祖先边界 —— dashboard 的错误留在 dashboard 外壳内。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "布局 load 数据的可用性：`+layout.js` 返回 `{ user }`；嵌套页面组件通过什么接收它：",
    "options": [
      "无处可接收 —— 布局数据是私有的",
      "只能手动通过 context",
      "查询字符串",
      "页面的 `data` prop（合并后的布局+页面数据），以及在 load 中使用 parent()"
    ],
    "correctIndex": 3,
    "explanation": "布局 load 会为后代的 `data` 提供数据 —— 共享的获取逻辑（会话/导航）就放在这里。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "按链接调整预加载：\n\n```\ndata-sveltekit-preload-code=\"viewport\"\n```\n\n写在锚点元素上表示：",
    "options": [
      "当该路由进入视口时开始获取其代码/数据",
      "仅预加载 CSS",
      "禁用预加载",
      "强制整页重载"
    ],
    "correctIndex": 0,
    "explanation": "按链接的预加载策略（off/hover/tap/viewport）在预判与即时导航之间做权衡。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "performance"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "从 `/items/1` 导航到 `/items/2`（同一 [id] 路由，新参数）：",
    "options": [
      "不重新运行 load（同一组件）",
      "load 以新 params 重新运行；页面用新数据更新（组件可能被复用）",
      "需要整页重载",
      "报错：同一路由的导航被阻止"
    ],
    "correctIndex": 1,
    "explanation": "参数变化会使该路由的 load 输入失效，从而重新获取，同时叶子组件保持存在并进行协调。",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "页面数据落地：\n\n```js\n// +page.js\nexport const load = async ({ params }) => ({ post: await getPost(params.slug) });\n```\n```svelte\n<script>let { data } = $props();</script><h1>{data.post.title}</h1>\n```\n组件收到：",
    "options": [
      "直接收到 `params`",
      "一个需要手动 await 的 Promise",
      "由 load 在渲染前填充好的 `data.post`",
      "在 onMount 里 fetch 之前什么都收不到"
    ],
    "correctIndex": 2,
    "explanation": "load 的返回值会成为页面的 `data` prop，在首次渲染（SSR 或客户端导航）时即可用。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "在 load 中需要用到机密 API 密钥：正确的文件是：",
    "options": [
      "`+page.js`（通用，会把代码发送到客户端）",
      "任何位置都行——打包器会剥离密钥",
      "`+layout.svelte` 的脚本",
      "`+page.server.js` 服务端 load（代码永不离开服务器）"
    ],
    "correctIndex": 3,
    "explanation": "`.server` 后缀就是保密边界：服务端 load 只在服务器上运行，数据再被序列化返回。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "load 中处理文章缺失：\n\n```js\nif (!post) error(404, 'No such post');\n```\n访问时会渲染：",
    "options": [
      "最近的 `+error.svelte`，带 404 状态和消息",
      "数据为空的页面",
      "只有 Kit 的开发覆盖层",
      "静默重定向到首页"
    ],
    "correctIndex": 0,
    "explanation": "抛出的 `error()` 会带着状态码中止到错误边界——这就是受控的 HTTP 语义。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "服务端 load 中的鉴权门重定向：\n\n```js\nif (!locals.user) redirect(302, '/login?next=' + url.pathname);\n```",
    "options": [
      "就地渲染登录页",
      "HTTP 重定向会短路该请求；客户端导航随后跳转到 /login",
      "抛出 500",
      "只记录日志"
    ],
    "correctIndex": 1,
    "explanation": "`redirect()` 是一种控制流：服务器发出 3xx，路由器在客户端过渡时跟随跳转。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "次要 widget 数据加载慢，不应阻塞 hero 的绘制。流式 load 的写法：\n\n```js\nexport const load = async () => {\n  const hero = await getHero();           // awaited (blocks shell briefly)\n  return { hero, widget: getWidget() };    // NOT awaited → streams\n};\n```\n页面会立即渲染 hero，widget 在解析完成后通过 `{#await data.widget}` 渲染。",
    "options": [
      "错误——load 中必须 await 所有内容",
      "需要 Websocket",
      "正确模式——未 await 的 Promise 会流式返回",
      "widget 永远不会到达"
    ],
    "correctIndex": 2,
    "explanation": "返回未完成的 Promise 即可流式输出：外壳先刷出，Promise 的值在完成后填入。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "编辑单个条目后进行定向刷新（其余条目走缓存）：load 声明了 `depends('app:item')`；变更完成后应调用：",
    "options": [
      "`invalidateAll()` 是唯一选择",
      "Location.reload()",
      "什么都不用做——load 是静态的",
      "`invalidate('app:item')` 只重跑依赖它的 load"
    ],
    "correctIndex": 3,
    "explanation": "依赖键把失效范围限定在受影响的 load 上，而不是重新拉取全部内容。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "服务端 load 向客户端页面返回一个带方法的类实例：",
    "options": [
      "序列化会失败（函数/方法无法跨端传输）——应返回纯数据，在客户端重建",
      "可行——devalue 会克隆原型",
      "方法会变成远程绑定",
      "只在开发环境出现连接错误"
    ],
    "correctIndex": 0,
    "explanation": "load 的结果以数据形式跨端传输；行为必须在客户端由纯数据结构重新水合。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "在服务端 load 中正确调用内部 API：\n\n```js\nexport const load = ({ fetch }) => fetch('/api/cart').then(r => r.json());\n```\n这里 Kit 的 `fetch`：",
    "options": [
      "就是全局 fetch（相对 URL 会失败）",
      "相对源解析，转发 Cookie，并在内部处理同源请求",
      "始终要求绝对 URL",
      "在 load 中被禁用"
    ],
    "correctIndex": 1,
    "explanation": "load 事件中的 fetch 能感知源和 Cookie，并针对同应用端点做了优化。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "客户端导航时通用 load 的重跑：在参数与父级数据都未改变的情况下离开再回到同一路由：",
    "options": [
      "总是重新获取",
      "报错",
      "复用缓存的 load 结果（输入未变，也未失效）",
      "每次都需要手动 invalidateAll"
    ],
    "correctIndex": 2,
    "explanation": "load 缓存以输入为键；输入不变就复用，失效或参数变化才重新获取。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "布局与页面数据合并冲突（两个 load 都有同一个键）：页面的 `data` 得到：",
    "options": [
      "布局的值胜出（概念上更晚定义）",
      "两者组成的数组",
      "编译错误",
      "同名键取页面 load 的值（合并顺序中最接近者胜出）"
    ],
    "correctIndex": 3,
    "explanation": "数据按根→叶合并，叶子覆盖——页面专属的键会遮蔽布局默认值。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "action + 内联校验：\n\n```js\n// +page.server.js\nexport const actions = {\n  default: async ({ request }) => {\n    const data = await request.formData();\n    const email = data.get('email');\n    if (!email?.includes('@')) return fail(400, { email, error: 'Invalid email' });\n    return { success: true };\n  }\n};\n```\n页面从何处读取失败信息：",
    "options": [
      "`form` prop：在字段下方显示 `form.error`，状态码 400",
      "抛出的错误页面",
      "仅在控制台",
      "查询参数"
    ],
    "correctIndex": 0,
    "explanation": "`fail(status, data)` 把字段错误作为页面的 `form` prop 返回——无需错误页即可实现校验体验。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "同一个表单上有两个提交按钮（保存草稿 / 发布）——命名 action 的接法：\n\n```svelte\n<form method=\"POST\" action=\"?/publish\">...</form>\n```",
    "options": [
      "不可能——每页只能有一个 action",
      "同时导出 `save` 和 `publish` 两个 action；表单通过 `?/name` 形式的 action 属性选择",
      "用不同页面路由复制多份表单",
      "只在客户端 onclick 里处理"
    ],
    "correctIndex": 1,
    "explanation": "每页导出的多个 action 通过查询式 action URL 来寻址。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "带待定状态的增强提交：\n\n```svelte\n<form method=\"POST\" use:enhance={({ submitting }) => { saving = submitting; return async ({ update }) => { await update(); }; }}>...\n```",
    "options": [
      "enhance 会破坏服务端 action",
      "需要 JavaScript 框架路由",
      "可行——enhance 暴露 submitting 生命周期，update 应用结果",
      "submitting 始终为 false"
    ],
    "correctIndex": 2,
    "explanation": "`use:enhance` 通过 fetch 拦截 POST，暴露生命周期状态，并在不刷新页面的情况下应用 action 结果。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "创建评论 action 之后采用 Post/Redirect/Get 以防止刷新时重复提交：",
    "options": [
      "返回 `{success}` 并停留在原页（刷新会重复提交）",
      "禁用 F5",
      "只在客户端替换 history",
      "变更后 `redirect(303, '/posts/1#comment-5')`——刷新时重新 GET"
    ],
    "correctIndex": 3,
    "explanation": "POST 之后返回 303（PRG）让刷新变得安全：浏览器会重新 GET 落地页，而不是再次 POST。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "读取文件的上传头像 action：\n\n```js\nconst file = formData.get('avatar');\nif (file instanceof File) await saveAvatar(userId, file);\n```\n文件到达服务端时的形态是：",
    "options": [
      "FormData 中的 `File`/`Blob` 条目（multipart）",
      "来自 bind:files 的路径字符串",
      "自动转成 Base64",
      "什么都不是——上传只能用端点"
    ],
    "correctIndex": 0,
    "explanation": "multipart 请求体在服务端被解析为 FormData；File 条目就在那里被读取、校验和存储。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "bindings"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "客户端校验已通过，但攻击者用原始 curl 绕过 JS 直接提交。服务端必须：",
    "options": [
      "信任这次提交（客户端已校验）",
      "在服务端重新校验/清洗——action 才是安全边界",
      "拒绝非增强提交",
      "强制要求 enhance"
    ],
    "correctIndex": 1,
    "explanation": "渐进增强的推论：服务端 action 必须对任意 HTTP 请求都正确，无论有没有 JS。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "增强的删除 action 成功后，列表仍显示该条目。缺少的步骤是：",
    "options": [
      "刷新 CSS",
      "硬刷新浏览器",
      "让列表 load 失效（`depends` 键/`invalidateAll`），或返回更新后的数据以便读取时对账",
      "手动清空 $state"
    ],
    "correctIndex": 2,
    "explanation": "变更必须让依赖的读取失效；否则缓存的 load 数据会一直显示过期的行。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "在 action 中读取多选值：`formData.getAll('tags')` 返回：",
    "options": [
      "仅一个逗号拼接的字符串",
      "始终是 `null`",
      "表单的各个键",
      "所有已提交 `tags` 值组成的数组（每个选中项一个）"
    ],
    "correctIndex": 3,
    "explanation": "重复的字段名通过 `getAll` 收集——这是读取多值 FormData 的标准方式。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "页面加载时、尚未提交任何内容之前的 `form` prop 是：",
    "options": [
      "`null`（用 `{#if form}` 守卫）",
      "`{}` 空对象",
      "上次会话存于 localStorage 的结果",
      "完整的 FormData"
    ],
    "correctIndex": 0,
    "explanation": "尚未运行任何 action ⇒ `form` 为 null；模板在读取字段前先做守卫。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "乐观的 enhance 更新（立即显示新行，再按结果对账）：enhance 回调返回的 `update` 钩子应：",
    "options": [
      "避免使用——乐观更新不可能实现",
      "在 await 之前先应用本地乐观变更，然后 `await update()` 合并服务端结果/回滚",
      "禁用该 action",
      "重新加载页面"
    ],
    "correctIndex": 1,
    "explanation": "enhance 回调可以先乐观地修改本地 UI，再通过 update() 应用服务端的最终结果。",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "预渲染路由配置：\n\n```js\n// +page.js\nexport const prerender = true;\n```\n构建时 SvelteKit 会：",
    "options": [
      "跳过该路由",
      "把所有数据推迟到客户端",
      "在输出中将它（连同其 load）渲染为静态 HTML",
      "需要 adapter-node"
    ],
    "correctIndex": 2,
    "explanation": "预渲染在构建时就把路由烘焙好——当数据不依赖请求时才正确。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "在顶层访问 `window` 导致 SSR 崩溃：\n\n```svelte\n<script>const w = window.innerWidth;</script>\n```\n正确的修复方式是：",
    "options": [
      "把整个应用包进 try/catch",
      "添加 jsdom 依赖",
      "始终设置 ssr=false",
      "用 `browser` 的 `$app/environment` 做守卫，或推迟到 `$effect`/`onMount`"
    ],
    "correctIndex": 3,
    "explanation": "服务端没有 window：初始化阶段访问浏览器 API 必须做客户端守卫，或推迟到挂载之后。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "由以下代码导致的水合不一致\n\n```\n<p>{new Date().getFullYear()}</p>\n```\n\n与客户端跨年份边界相比：症状是：",
    "options": [
      "开发环境警告 + 可能的重渲染闪烁，因为服务端与客户端首次渲染不一致",
      "加载更快",
      "仅损失 SEO",
      "CSS 错乱"
    ],
    "correctIndex": 0,
    "explanation": "不确定的渲染输出会破坏服务端 HTML 的沿用；应确定性计算，或在挂载后再设置。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "仅 SPA 的路由片段：\n\n```\nexport const ssr = false;\n```\n\n放在其布局文件中会导致：",
    "options": [
      "对其进行预渲染",
      "返回空外壳；应用完全在客户端渲染（该子树没有 SSR HTML）",
      "只剩端点",
      "需要静态适配器"
    ],
    "correctIndex": 1,
    "explanation": "`ssr=false` 让该子树改用 CSR 外壳——以 SEO 与首屏为代价换取纯客户端渲染。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "服务端 load 中按请求获取用户：正确的载体是：",
    "options": [
      "模块级的 `let currentUser`",
      "一个可写的状态存储模块",
      "由 hooks 设置的 `event.locals.user`（按请求的对象）",
      "始终使用 URL 查询参数"
    ],
    "correctIndex": 2,
    "explanation": "`locals` 按请求创建——对用户/会话是安全的；模块级全局变量会在请求之间泄漏。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "零交互、仅内容的文档页面：\n\n```\nexport const csr = false\n```\n\n会得到：",
    "options": [
      "完全没有 HTML",
      "CSR 外壳（正好相反）",
      "预渲染错误",
      "服务端 HTML，且该路由不发送水合 JS（页面更轻）"
    ],
    "correctIndex": 3,
    "explanation": "`csr=false` 渲染服务端 HTML 且不带客户端 JS 交互——非常适合纯静态文本页面。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "performance"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "流式外壳：布局与 hero 立即渲染，而较慢的评论加载以流式返回：其机制是：",
    "options": [
      "load 数据中未 await 的 Promise + `{#await}` 块，按块刷出",
      "Websocket 推送",
      "客户端轮询",
      "Service worker"
    ],
    "correctIndex": 0,
    "explanation": "流式 SSR 先刷出已解析的外壳；待定的区域在同一响应中陆续填入。",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "尾斜杠规范化\n\n```\nexport const trailingSlash = 'always';\n```\n\n会影响：",
    "options": [
      "字体显示",
      "路由 URL 是否以 `/` 结尾（重定向/链接据此规范化）",
      "动画时长",
      "图片尺寸"
    ],
    "correctIndex": 1,
    "explanation": "该选项统一 URL 形式，使全站的链接/重定向/规范链接保持一致。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "routing"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "对个性化收件箱页面（按用户的数据）进行预渲染会：",
    "options": [
      "可行——构建时就有用户令牌",
      "只在开发环境失败",
      "把某一个或没有用户的 HTML 烘焙给所有人（错误且有泄漏）——必须改为按请求 SSR",
      "在边缘自动个性化"
    ],
    "correctIndex": 2,
    "explanation": "构建产物无法按访问者变化；依赖请求的页面需要运行时 SSR。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "在 `window.matchMedia` 内（而非顶层）读取 `$effect`：SSR 下的行为是：",
    "options": [
      "使服务器崩溃",
      "在 SSR 渲染之后运行",
      "需要全局设置 ssr=false",
      "effect 在服务端不运行；在客户端挂载后运行——这是安全的模式"
    ],
    "correctIndex": 3,
    "explanation": "effect 属于客户端阶段：其中的浏览器 API 在 SSR 期间永远不会执行。",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "effect-runes"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "给定一个 `.svelte` 文件，`compile(source)`（来自 `svelte/compiler`）返回：",
    "options": [
      "供打包器/工具使用的编译后 JS 代码（+ css/警告元数据）",
      "渲染后的 HTML 字符串",
      "一个运行中的组件",
      "TypeScript 类型"
    ],
    "correctIndex": 0,
    "explanation": "编译器 API 将源码转换为 JS/CSS 模块——这正是 Vite 插件按文件调用的引擎。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "块标签不配对的问题：\n\n```svelte\n{#if ready}<p>Go</p>\n<p>After</p>\n```\n（缺少 `{/if}`）——编译器会：",
    "options": [
      "在文件末尾静默自动闭合",
      "硬性解析错误，并指向未闭合的块",
      "仅给出警告",
      "有条件地在条件块之外渲染该段落"
    ],
    "correctIndex": 1,
    "explanation": "块标签必须显式配对；缺少闭合标签会变成带有位置信息的解析错误。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "template-syntax"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "`css: 'external'` 编译选项会改变输出，使得：",
    "options": [
      "样式被丢弃",
      "SSR 被禁用",
      "组件 CSS 被单独输出，供打包器收集/链接",
      "JS 被内联到 HTML 中"
    ],
    "correctIndex": 2,
    "explanation": "外部 CSS 模式让构建流水线提取每个组件的样式表，而不是由 JS 注入样式。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "当子组件修改 prop 时，开发模式编译（`dev: true`）的价值在于：",
    "options": [
      "在生产或开发模式下都没有作用",
      "更快的构建",
      "自动应用修复",
      "运行时所有权警告，在开发期间捕获 prop 修改错误"
    ],
    "correctIndex": 3,
    "explanation": "开发模式断言会暴露数据流违规（修改 props、effect 循环），而生产构建为了体积/速度会移除这些断言。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "devtools"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "未使用的 CSS 选择器 `.ghost` 警告：最可能的原因是：",
    "options": [
      "该组件的静态标记中不存在 class 为 ghost 的元素（可能在 @html/子内容中）",
      "CSS 被压缩了",
      "优先级太低",
      "文件太大"
    ],
    "correctIndex": 0,
    "explanation": "警告意味着选择器没有匹配到编译器生成的任何内容——要么是死规则，要么是错误的作用域假设。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "styling"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "在 codemod 期间强制全项目使用 runes 语义：编译选项：",
    "options": [
      "`ssr: true`",
      "`runes: true` 将所有组件视为 runes 模式",
      "`css: 'none'`",
      "`dev: false`"
    ],
    "correctIndex": 1,
    "explanation": "runes 编译器标志会让每个组件都启用该模式——这是用于渐进式重写的迁移脚手架。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "runes"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "无障碍警告“div 上有 click 处理器但没有键盘处理器”应通过以下方式修复：",
    "options": [
      "抑制编译器警告",
      "通过 addEventListener 内联 `onclick`",
      "使用真正的 `<button>`（或按 ARIA 实践添加 role/tabindex/键盘处理）",
      "重命名该 div"
    ],
    "correctIndex": 2,
    "explanation": "警告体现了无障碍约定；正确的修复是语义化元素/键盘支持，而不是抑制警告。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "accessibility"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "为什么编辑模板结构在运行时不需要虚拟 DOM 差异比较？因为：",
    "options": [
      "浏览器会缓存 DOM",
      "Svelte 会重新渲染 innerHTML",
      "SSR 会预渲染一切",
      "编译器在构建时为每个绑定/effect 生成有针对性的更新"
    ],
    "correctIndex": 3,
    "explanation": "对静态模板的了解会转化为精准的 DOM 代码——无需在运行时进行树协调。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "普通 Vite 应用在重构后突然无法解析 `.svelte` 导入。首先应检查：",
    "options": [
      "Svelte 插件是否仍注册在 `vite.config` 的 plugins 数组中",
      "CSS 文件",
      "Node 版本",
      "浏览器缓存"
    ],
    "correctIndex": 0,
    "explanation": "如果未注册 plugin-svelte，Vite 会把 `.svelte` 当作 JS，随之产生解析错误。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "死分支裁剪示例：\n\n```\n{#if false}\n```\n\n组件中的子树——打包器/编译器的结果：",
    "options": [
      "总是被打包",
      "静态为 false 的分支可以从输出中消除（配合压缩器）",
      "运行时错误",
      "强制 SSR"
    ],
    "correctIndex": 1,
    "explanation": "编译期信息加上 tree-shaking/压缩，会移除不可达的组件代码。",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "最小的 Vite+Svelte 配置：\n\n```js\nimport { defineConfig } from 'vite';\nimport { svelte } from '@sveltejs/vite-plugin-svelte';\nexport default defineConfig({ plugins: [svelte()] });\n```\n从 plugins 数组中移除 `svelte()` 会导致：",
    "options": [
      "仅丢失 HMR",
      "构建更快，输出相同",
      "`'.svelte'` 导入无法解析/编译（编译由插件完成）",
      "仅路由损坏"
    ],
    "correctIndex": 2,
    "explanation": "该插件就是 Vite 中负责 `.svelte` 编译和 HMR 的流水线；注册它才会激活它。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "在普通 Vite 中使用组件内的 TypeScript：除插件外，配置还需要：",
    "options": [
      "什么都不需要——插件会完整进行类型检查",
      "Webpack",
      "仅 Babel",
      "`sveltePreprocess`/lang=\"ts\" 处理用于转译，另外用 svelte-check 做真正的检查"
    ],
    "correctIndex": 3,
    "explanation": "快速的转译只会剥离类型；预处理加上 svelte-check 才能提供带类型检查的体验。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "在开发模式下编辑组件的标记：HMR 应该：",
    "options": [
      "就地热替换该组件子树（在可行时保留状态）",
      "总是重新加载页面并丢失所有状态",
      "需要重新构建",
      "只更新 CSS"
    ],
    "correctIndex": 0,
    "explanation": "插件的 HMR 边界会重新渲染发生变化的组件，而无需整页刷新。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "热编辑 `<script module>` 中的共享状态：模块变量的 HMR 结果：",
    "options": [
      "被神奇地保留",
      "模块会重新求值——共享状态被重新初始化（这是预期的边界）",
      "编译错误",
      "忽略编辑"
    ],
    "correctIndex": 1,
    "explanation": "模块级状态位于实例之外；替换模块时它自然会被重置。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "components"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "由 Vite 应用使用的、以 `.svelte` 源码形式发布的库：预打包（optimizeDeps）可能需要：",
    "options": [
      "永远不需要任何处理",
      "强制 SSR",
      "将其排除，让插件编译它的文件，而不是让 esbuild 把它们当作 JS 预打包",
      "仅提取 CSS"
    ],
    "correctIndex": 2,
    "explanation": "esbuild 无法编译 `.svelte`；以源码发布的库依赖插件在依赖图中处理它们。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "performance"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "在 Vite+Svelte 中，`<style lang=\"scss\">` 内的 SCSS 编译失败：缺少的是：",
    "options": [
      "适配器",
      "一个 store",
      "路由配置",
      "预处理器的接线（sveltePreprocess + sass），让样式转换在 Svelte 编译之前执行"
    ],
    "correctIndex": 3,
    "explanation": "非 CSS 的样式语言需要在 Svelte 编译器之前进行预处理器转换。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "styling"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "在 SvelteKit 中，谁来编译 `.svelte` 文件——Kit 的插件还是 plugin-svelte？",
    "options": [
      "Kit 构建在 Vite 之上；底层仍由 plugin-svelte 负责组件编译/HMR",
      "只有 Kit（不使用 plugin-svelte）",
      "运行时由浏览器",
      "适配器"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit 是一个 Vite 插件框架；组件编译仍然是 plugin-svelte 的职责。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "`npm run build`（仅插件的应用）与 Kit 构建的区别：",
    "options": [
      "完全相同",
      "Kit 在组件打包之外还增加了路由/SSR/适配器输出",
      "插件构建包含适配器",
      "两者都不打包"
    ],
    "correctIndex": 1,
    "explanation": "插件负责编译组件；Kit 在其上叠加了应用框架的构建步骤。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "deployment"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "类型被剥离，但错误在开发时不可见、直到 CI 才暴露：因为 Vite 的转译：",
    "options": [
      "会完整进行类型检查（CI 是多余的）",
      "输出内嵌类型的 JS",
      "esbuild 只剥离类型而不检查——在 CI/编辑器中运行 `svelte-check` 获取诊断",
      "遇到任何类型错误都会失败"
    ],
    "correctIndex": 2,
    "explanation": "以速度为先的转译并不等于检查；svelte-check 才是把关者。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "配置审查：已导入 `plugins: [svelte()]`，但 `vite.config` 中还列出了第二个过期的 svelte 插件实例——可能的结果：",
    "options": [
      "更快的 HMR",
      "自动启用 SSR",
      "没有影响，总是无害",
      "重复处理/冲突——只保留一个注册"
    ],
    "correctIndex": 3,
    "explanation": "重复注册会导致文件被处理两次；每条流水线只应有一个插件实例。",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "带类型的 props 会在编译时捕获父组件的这个错误：\n\n```svelte\n<!-- Child: interface Props { count: number; label?: string } -->\n<Child count=\"three\" />\n```",
    "options": [
      "svelte-check 错误：string 不能赋值给 number",
      "运行时显示 'three'",
      "静默转换为 3",
      "仅在生产环境警告"
    ],
    "correctIndex": 0,
    "explanation": "跨组件的 prop 检查是语言工具的功能——错误的属性类型会在运行之前失败。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "未标注类型时的处理函数参数类型：\n\n```svelte\n<button onclick={(e) => save(e.currentTarget.dataset.id)}>x</button>\n```\n`e` 被推断为：",
    "options": [
      "`any`",
      "`MouseEvent`，且 currentTarget 有类型（HTMLElement）",
      "仅为 `Event`，dataset 未知",
      "`undefined`"
    ],
    "correctIndex": 1,
    "explanation": "属性上下文类型推断会推断出具体的 DOM 事件类型及其目标元素。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "events"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "泛型列表组件：\n\n```svelte\n<script generics=\"T\">\n  let { items }: { items: T[] } = $props();\n</script>\n```\n父组件传入 `string[]`：组件内部，`items[0]` 的类型是：",
    "options": [
      "`any`",
      "错误：泛型需要显式参数",
      "`string`（根据用法推断）",
      "`unknown`"
    ],
    "correctIndex": 2,
    "explanation": "`<script generics>` 让组件对调用方的元素类型具有多态性。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "components"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "CI 中的 `svelte-check` 失败，但 `npm run build` 通过。解释：",
    "options": [
      "构建会进行类型检查（即 CI 本身有误）",
      "CI 必然配置有误",
      "类型会影响运行时产物",
      "Vite/esbuild 只剥离类型而不检查；svelte-check 是单独的把关者，它发现了真正的错误"
    ],
    "correctIndex": 3,
    "explanation": "构建通过 ≠ 类型正确：转译按设计就会跳过检查。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "Snippet prop 类型：`row: Snippet<[Item]>`——调用\n\n```\n{@render row()}\n```\n\n（无参数）时：",
    "options": [
      "类型错误：Snippet<[Item]> 需要一个 Item 参数",
      "没问题（传入 undefined）",
      "仅运行时警告",
      "自动填充默认的 Item"
    ],
    "correctIndex": 0,
    "explanation": "Snippet 类型就是函数签名；参数个数/类型会在渲染调用处检查。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "snippets"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "跨文件的响应式逻辑类型：\n\n```ts\n// cart.svelte.ts\nexport class Cart { items = $state<Item[]>([]); }\n```\n一个导入 Cart 的 `.ts`（非 svelte）辅助文件：",
    "options": [
      "会失去 runes（Cart 文件会处理）",
      "可以正常工作——runes 位于 `.svelte.ts` 定义中；导入方只需使用带类型的类",
      "必须也是 `.svelte.ts` 才能导入",
      "类型在边界处被擦除"
    ],
    "correctIndex": 1,
    "explanation": "只有声明 runes 的文件才需要该扩展名；使用方导入的是普通类型化模块。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "runes"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "将不受信任的 API JSON 赋值给带类型的 `$state<Item[]>` 而不做校验，是：",
    "options": [
      "安全的（类型会在运行时校验）",
      "由 svelte-check 在运行时检查",
      "不安全的——类型会被擦除；无论有没有类型标注，都要在运行时校验/清理外部数据",
      "无法赋值"
    ],
    "correctIndex": 2,
    "explanation": "TS 只存在于编译期：边界数据需要运行时校验。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "接口中的必需与可选 prop：`label?: string`，父组件省略它——子组件\n\n```\nlet { label = 'Save' }\n```\n\n得到：",
    "options": [
      "子组件处类型错误",
      "`undefined` 被字符串化",
      "两者都是",
      "'Save'（默认值填充 undefined）"
    ],
    "correctIndex": 3,
    "explanation": "可选 props 加上解构默认值，组合成安全的回退值。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "编辑器在模板表达式 `{user.name}` 处显示波浪线，而 `user: User | undefined`：含义是：",
    "options": [
      "严格的 null 检查标记了可能的 undefined——先做判断或使用可选链",
      "运行时即将崩溃",
      "CSS 问题",
      "忽略——模板不会被检查"
    ],
    "correctIndex": 0,
    "explanation": "模板表达式也会进行类型检查；严格 null 诊断会捕获未加保护的读取。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "template-syntax"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "回调 prop 签名安全性：\n\n```svelte\n<!-- Child Props: onsave: (id: number) => void -->\n<!-- Parent: onsave={(id) => select(id)} where select expects string -->\n```",
    "options": [
      "没问题——回调不会被检查",
      "父组件处类型错误：处理函数的参数/返回值与声明的签名不匹配",
      "运行时将 number 强制转换为 string",
      "警告被自动抑制"
    ],
    "correctIndex": 1,
    "explanation": "函数类型的 prop 会由语言工具在使用处按逆变方式检查。",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "组件测试配置：\n\n```js\nimport { render, screen } from '@testing-library/svelte';\nimport Counter from './Counter.svelte';\ntest('increments', async () => {\n  render(Counter);\n  await userEvent.click(screen.getByRole('button', { name: /increment/i }));\n  expect(screen.getByText('1')).toBeInTheDocument();\n});\n```\n这个测试在 Vitest 配置中需要：",
    "options": [
      "什么都不需要（Vitest 会解析 .svelte）",
      "Cypress 运行器",
      "jsdom 环境 + svelte Vite 插件来编译导入",
      "运行中的服务器"
    ],
    "correctIndex": 2,
    "explanation": "测试通过 Vite 编译：plugin-svelte + DOM 环境（jsdom）使组件渲染成为可能。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "为带标签的 email 字段选择查询方式：最以用户为中心的是：",
    "options": [
      "`container.querySelector('input[name=email]')`",
      "`getByTestId('email-input')` 是必需的",
      "仅用 `getByPlaceholderText`",
      "`screen.getByLabelText(/email/i)` — 同时验证可访问名称"
    ],
    "correctIndex": 3,
    "explanation": "标签查询会遍历可访问性树——当辅助技术用户会遇到困难时，测试恰好会失败。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "```\ngetByRole('button', { name: 'Save' })\n```\n\n尽管存在 `<button>Save</button>` 却失败了。可能的原因：",
    "options": [
      "可访问名称不是 'Save'（例如 aria-label 覆盖、嵌套的隐藏文本，或渲染了错误的元素）",
      "角色查询不匹配文本按钮",
      "Testing Library 禁止角色查询",
      "按钮需要 data-testid"
    ],
    "correctIndex": 0,
    "explanation": "名称计算遵循 accName 规则：aria-label 优先，隐藏的子树被排除——调试可访问名称，而不是标签。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "输入模拟的保真度：`userEvent.type(input, 'Ada')` 对比 `fireEvent.input(...)` ——前者还会演练：",
    "options": [
      "没有额外内容",
      "焦点、keydown/keypress/input 的时序以及选择——更接近真实的输入缺陷",
      "服务器往返",
      "SSR"
    ],
    "correctIndex": 1,
    "explanation": "User-event 模拟完整的输入管线，能捕捉单事件派发所遗漏的处理函数缺陷。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "测试隔离失败：第二个测试发现第一个测试的 Counter 仍留在 DOM 中。修复方法：",
    "options": [
      "增加超时时间",
      "重新排序测试",
      "启用自动清理 / 在测试之间调用 cleanup()（卸载）",
      "使用快照"
    ],
    "correctIndex": 2,
    "explanation": "渲染的组件在 jsdom 中会持续存在，除非被卸载——清理可恢复隔离。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "对 load 函数进行单元测试（无服务器）：\n\n```js\nconst data = await load({ params: { id: '1' }, fetch: mockFetch, parent: async () => ({}), url: new URL('http://x/items/1') });\n```",
    "options": [
      "没有开发服务器就不可能",
      "必须先渲染页面",
      "只能靠 e2e",
      "可行——打桩事件的 fetch/parent，并断言 data/错误"
    ],
    "correctIndex": 3,
    "explanation": "load 函数本质上是其事件的准纯异步函数：打桩后即可进行单元测试。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "针对水合闪烁缺陷，E2E（Playwright）与 jsdom 组件测试的对比：",
    "options": [
      "真实浏览器 e2e——水合/网络/布局等 jsdom 无法模拟的现实情况",
      "jsdom 更能捕捉布局闪烁",
      "两者相同",
      "快照能捕捉闪烁"
    ],
    "correctIndex": 0,
    "explanation": "亚秒级的绘制/水合行为需要真实的浏览器引擎。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "server-side-rendering"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "仅依赖快照的向导测试套件在步骤已损坏时仍通过。原因：",
    "options": [
      "快照会执行逻辑",
      "快照固定的是标记结构，而非行为——缺少交互断言",
      "向导无法测试",
      "仅仅是 jsdom 的限制"
    ],
    "correctIndex": 1,
    "explanation": "只固定结构而没有行为查询，会让已损坏的流程渲染出看似熟悉的空壳。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "异步更新断言的偶发失败（`findBy` 对比 `getBy`）：点击后，结果通过 fetch 到达。正确的查询方式：",
    "options": [
      "立即用 `getByText`（同步）",
      "SetTimeout 休眠 2000",
      "`await screen.findByText(...)` 等待异步出现",
      "手动重试渲染"
    ],
    "correctIndex": 2,
    "explanation": "`findBy*` 异步查询会重试直到超时——这是异步 UI 的稳定模式。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "测试捕捉到的可访问性回归：没有标签的纯图标按钮无法通过 `getByRole('button', {name})`。组件中的修复方法：",
    "options": [
      "添加 data-testid",
      "仅用带 title 属性的 div 包裹",
      "将角色改为 link",
      "为图标按钮添加 `aria-label`（可访问名称）"
    ],
    "correctIndex": 3,
    "explanation": "角色加名称的查询强制了可访问命名——测试顺带完成了可访问性审查。",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "在开发环境调试过期的 derived 值：最快的代码侧工具是：",
    "options": [
      "临时添加 `$inspect(derivedValue)`（生产环境会自动移除）来记录其变化",
      "注释掉应用的一半",
      "反复重新构建生产版本",
      "添加 window 全局变量"
    ],
    "correctIndex": 0,
    "explanation": "`$inspect` 在开发环境随时间追踪响应式值，并从生产输出中消失。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "runes"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "Devtools 扩展对生产构建不显示任何内容，因为：",
    "options": [
      "扩展坏了",
      "插桩（组件树/状态钩子）仅在开发构建中存在；生产构建会将其剥离",
      "浏览器阻止了生产环境",
      "应用代码按组件选择退出"
    ],
    "correctIndex": 1,
    "explanation": "检查钩子只出现在开发编译器的输出中——这是出于体积和安全的有意设计。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "在 Devtools 中实时编辑某个值后渲染正确，但真实流程仍然损坏。下一步：",
    "options": [
      "向用户发布手动编辑说明",
      "禁用 Devtools",
      "追踪哪个处理函数/代码路径应该产生该值，并在那里修复",
      "在生产环境冻结状态"
    ],
    "correctIndex": 2,
    "explanation": "手动编辑只验证假设（“X 会渲染吗？”），而非生产路径——应修复产生方。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "开发环境中的水合不匹配覆盖层指向一个 `<span>`，其在服务端与客户端的文本不同。应检查：",
    "options": [
      "CSS 优先级",
      "缺少适配器",
      "打包体积",
      "非确定性渲染（Date.now/random/locale）在两次渲染之间不同"
    ],
    "correctIndex": 3,
    "explanation": "覆盖层会对比水合节点——找到第一个出现差异的文本/属性及其非确定性来源。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "server-side-rendering"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "```\n{@debug draft, saved}\n```\n\n遗留在组件中：对生产包的影响：",
    "options": [
      "在生产环境被编译器剥离（仅开发用的辅助工具）——但无论如何都应养成移除习惯",
      "在生产环境将用户数据记录到控制台",
      "破坏 SSR",
      "使包体积翻倍"
    ],
    "correctIndex": 0,
    "explanation": "调试标签在开发环境会被剥离；普通的 console.log 不会——要清楚自己在用哪个辅助工具。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "template-syntax"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "排查 effect 循环：未点击时 effect 就重新运行。高效的追踪方式：",
    "options": [
      "猜测依赖",
      "在 effect 中使用 `console.trace` + Devtools 状态监视，查看是哪次写入重新触发了它",
      "全局禁用 effect",
      "添加休眠"
    ],
    "correctIndex": 1,
    "explanation": "堆栈跟踪揭示了清空 effect 读取集合的触发写入链。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "Kit 开发终端显示每个请求的 load 耗时。某页面的数据在变更后未更新——在那里检查：",
    "options": [
      "字体",
      "CSS 顺序",
      "load 是否重新运行，还是由缓存提供/遗漏了失效",
      "图片格式"
    ],
    "correctIndex": 2,
    "explanation": "请求/load 日志能立即回答“它重新获取了吗？”，而无需猜测失效逻辑。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "load-functions"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "遗留的 `console.log` 被发布到生产环境会泄露表单值。一对预防措施：",
    "options": [
      "Devtools 能解决",
      "SSR 剥离",
      "压缩器会移除日志（并不可靠）",
      "针对 console 的 Lint 规则 + 代码审查；`$inspect`/`{@debug}` 会自动剥离，但 console.* 不会"
    ],
    "correctIndex": 3,
    "explanation": "要清楚剥离的边界：Svelte 调试辅助工具在生产环境消失，原始 console 语句则会保留。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "Performance 面板在列表筛选输入时显示长任务，Devtools 显示状态正确。诊断区分：",
    "options": [
      "开销缺陷（重排/渲染工作）——属于性能分析/布局抖动范畴，与因果性不同",
      "状态缺陷（Devtools 会显示过期值）",
      "编译器缺陷",
      "适配器缺陷"
    ],
    "correctIndex": 0,
    "explanation": "正确但缓慢 ≠ 错误：跟踪记录将更新因果性与每帧开销区分开来。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "在提交“effect 运行两次”的疑问之前，开发模式下的复核是：",
    "options": [
      "假定是框架缺陷",
      "在开发环境用计数器/日志验证实际运行次数（StrictMode 式的双重调用预期有所不同；Svelte 开发环境的 effect 遵循挂载语义）",
      "禁用警告",
      "盲目升级"
    ],
    "correctIndex": 1,
    "explanation": "先测量：在归咎于运行时之前，计数器能区分真正的双重运行与日志/HMR 假象。",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "以 `<div onclick>` 实现的可点击卡片会产生可访问性警告并导致键盘死路。正确的转换方式：",
    "options": [
      "仅添加 tabindex",
      "添加 title 属性",
      "使用 `<button>`/`<a>` 语义（或带键盘处理的完整 ARIA 组件模式）——原生元素自带契约",
      "抑制警告"
    ],
    "correctIndex": 2,
    "explanation": "原生交互元素提供焦点/激活/角色；div 必须重新实现全部这些（通常更好的做法是更换元素）。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "纯图标删除按钮需要屏幕阅读器名称。最小的正确标记：",
    "options": [
      "`<button><svg…/></button>`（图标本身足够描述）",
      "`<button title=\"Delete\">` 单独使用在所有场景都足够",
      "按钮上的替代文本",
      "`<button aria-label=\"Delete item\"><svg aria-hidden=\"true\">…</button>`"
    ],
    "correctIndex": 3,
    "explanation": "纯图标控件需要显式的可访问名称；装饰性 SVG 对辅助技术隐藏。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "搜索结果异步更新；屏幕阅读器用户什么也听不到。修复方法：",
    "options": [
      "将结果计数/列表包裹在 `aria-live=\"polite\"` 区域中，在不抢占焦点的情况下播报变化",
      "每次按键都将焦点移到结果",
      "增大字号",
      "自动刷新页面"
    ],
    "correctIndex": 0,
    "explanation": "活动区域在键盘焦点留在搜索框内时播报动态变化。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "字段错误关联：\n\n```svelte\n<input id=\"email\" aria-invalid={!!error} aria-describedby={error ? 'email-err' : undefined}>\n{#if error}<p id=\"email-err\">{error}</p>{/if}\n```",
    "options": [
      "仅靠颜色表示错误（红色边框）就足够",
      "此模式：describedby+invalid 将消息与字段关联，供辅助技术使用",
      "占位符显示错误",
      "Alert() 弹窗"
    ],
    "correctIndex": 1,
    "explanation": "程序化的错误关联使验证信息在颜色之外也能被感知。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "模态框焦点流缺陷：打开后 Tab 却逃逸到背景页面。必需的模式：",
    "options": [
      "`position:fixed` 就足够了",
      "仅自动聚焦关闭按钮",
      "打开时将焦点移入对话框，在内部捕获 Tab，关闭时将焦点恢复到触发元素，Esc 可关闭",
      "背景 inert 只是可选的点缀"
    ],
    "correctIndex": 2,
    "explanation": "对话框的键盘契约：进入焦点、焦点限制、焦点恢复——仅靠视觉覆盖层无法提供这些。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "component-composition"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "全局重置 `outline: none` 且没有替代方案：键盘用户会失去：",
    "options": [
      "什么都不会失去（鼠标不受影响）",
      "Tab 顺序本身",
      "点击处理函数",
      "可见的焦点位置——导航变得盲目"
    ],
    "correctIndex": 3,
    "explanation": "焦点可见性就是键盘光标；移除轮廓必须提供样式化替代方案（`:focus-visible`）。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "styling"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "飞入式抽屉会引发前庭不适。尊重 `prefers-reduced-motion` 意味着：",
    "options": [
      "在该媒体查询下，将空间飞入换成即时/仅淡入淡出的过渡",
      "禁用所有 CSS",
      "移除抽屉",
      "增加时长"
    ],
    "correctIndex": 0,
    "explanation": "偏好减少动态效果的用户会获得非空间或即时的过渡，而非位移动画。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "transitions"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "标签关联的好处：\n\n```svelte\n<label for=\"pw\">Password</label><input id=\"pw\" type=\"password\">\n```\n点击标签文本时：",
    "options": [
      "没有任何特殊效果",
      "聚焦密码字段（并为辅助技术命名）",
      "提交表单",
      "报错：for 是遗留写法"
    ],
    "correctIndex": 1,
    "explanation": "`for`/`id` 配对免费提供可访问命名和点击标签聚焦。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "用 div 构建的滑块：按 ARIA 滑块模式的最低键盘要求：",
    "options": [
      "仅鼠标拖动",
      "仅 Tab，无方向键",
      "可聚焦（tabindex=0），方向键调整值，Left/Right/Home/End 语义配合 aria-valuenow/min/max",
      "占位符文本"
    ],
    "correctIndex": 2,
    "explanation": "自定义控件必须实现其角色的完整键盘交互模型。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "构建时编译器对没有 alt 的 `<img>` 给出可访问性警告——应视为：",
    "options": [
      "表面问题；照常发布",
      "改用 title",
      "抑制 svelte-check",
      "修复：有意义的 alt，或对装饰性图片使用 `alt=\"\"`（否则屏幕阅读器会读取文件名）"
    ],
    "correctIndex": 3,
    "explanation": "替代文本是图片的可访问名称；装饰性图片显式使用空 alt 以保持静默。",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "输入筛选 1 万行的表格时：只有匹配行的 DOM 更新——其机制是：",
    "options": [
      "细粒度副作用：只有读取了已变更筛选条件/数据的行会重新运行/打补丁",
      "整表 innerHTML 重写",
      "每次按键都必须往返服务器",
      "CSS :has 过滤"
    ],
    "correctIndex": 0,
    "explanation": "以信号为作用域的更新避免了每次按键都对整棵树做差异比较——这是核心的性能红利。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "带定时器的隐藏分析面板在 display:none 时仍持续消耗 CPU。更好的做法：隐藏时用 `{#if}` 销毁它——所接受的权衡是：",
    "options": [
      "没有权衡——CSS 隐藏时定时器会自动暂停",
      "重新打开时状态重置；换来隐藏期间释放的副作用/定时器",
      "焦点会自动保留",
      "总是更慢"
    ],
    "correctIndex": 1,
    "explanation": "挂载但隐藏的组件仍会运行副作用；销毁以重建状态为代价释放资源。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "`$effect` 中的布局抖动：\n\n```svelte\n$effect(() => { const h = el.offsetHeight; el.style.height = h + extra + 'px'; });\n```\n修复模式：",
    "options": [
      "增加更多读取",
      "包进 setTimeout",
      "先批量完成所有布局读取，再统一写入（或通过 ResizeObserver/transform 观察）",
      "禁用副作用"
    ],
    "correctIndex": 2,
    "explanation": "读写交错会迫使每个周期都同步回流；分离读写阶段即可消除抖动。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "effect-runes"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "对含输入框的 200 项列表做带 key 的重排序：key 让你免于：",
    "options": [
      "样式工作",
      "类型检查",
      "SSR",
      "按位置修补导致焦点/输入状态错位并触及每一行"
    ],
    "correctIndex": 3,
    "explanation": "按身份移动可最大限度减少 DOM 写入，并在重排序期间保留每行的焦点/状态。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "loops"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "路由分块审计：页面很小，初始 JS 却很大。可能的原因：",
    "options": [
      "重型库被整体导入（默认导入），使初始路由分块的 tree-shaking 失效",
      "作用域 CSS",
      "Svelte 运行时体积",
      "预渲染"
    ],
    "correctIndex": 0,
    "explanation": "导入形式加上 sideEffects 标志决定最终打包内容；具名 ESM 导入的摇树效果更好。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "由共享状态派生的离屏图表虽然不可见，却每个 tick 都重新计算。惰性派生的优化方式是：",
    "options": [
      "无法优化——派生值是急切的",
      "派生值只在可见的读取方拉取时才计算；隐藏面板几乎零开销",
      "改为 store（急切）",
      "改用轮询"
    ],
    "correctIndex": 1,
    "explanation": "拉取式求值：失效只是廉价的标志位，直到有人读取才计算。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "derived-runes"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "对不断增大的卡片做宽度动画（目标 60fps）会卡顿；改用 transform scale：",
    "options": [
      "会错误地改变语义",
      "需要 key",
      "把动画交给合成器（无需逐帧布局）——更流畅",
      "会禁用过渡"
    ],
    "correctIndex": 2,
    "explanation": "transform/opacity 由合成器处理而不回流；布局属性则每帧都会回流。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "transitions"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "巨型菜单中每个导航链接都悬停预加载，会触发数十次加载请求。调整方式：",
    "options": [
      "所有地方都预加载视口内内容",
      "禁用路由",
      "把所有数据内联进 HTML",
      "只对关键链接启用悬停/点击预加载；数据密集的路由关闭悬停预加载"
    ],
    "correctIndex": 3,
    "explanation": "预加载策略是按链接做预算：有收益处才预判，数据昂贵处则克制。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "视频编辑器面板在切走/切回标签页时必须保留播放头：性能上正确的选择是：",
    "options": [
      "保持挂载并在隐藏时暂停其副作用（CSS visibility）——重建成本/状态丢失超过闲置成本",
      "`{#if}` 销毁（重建很便宜）",
      "预渲染它",
      "移到服务端"
    ],
    "correctIndex": 0,
    "explanation": "有状态/昂贵的子树值得采用挂载但隐藏加暂停副作用，而不是销毁再重建。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "加入仅在设置（罕见路由）中使用的图表库后包体积增大：修复方式：",
    "options": [
      "更大的服务器",
      "路由级代码分割/动态导入，让图表分块只在设置路由加载",
      "内联进 CSS",
      "禁用 tree-shaking"
    ],
    "correctIndex": 1,
    "explanation": "按路由/动态分块可使罕见路由的权重不落在初始加载路径上。",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "静态文档站的部署配置：\n\n```js\n// svelte.config.js\nimport adapter from '@sveltejs/adapter-static';\nexport default { kit: { adapter: adapter() } };\n```\n在所有路由都可预渲染的情况下，输出是：",
    "options": [
      "Node 服务器包",
      "边缘函数",
      "可由任意静态主机/CDN 提供的静态 HTML/资源",
      "在加入 adapter-node 之前没有任何输出"
    ],
    "correctIndex": 2,
    "explanation": "当每个路由都能在构建时烘焙，adapter-static 会生成用于静态托管的文件树。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "切换到 adapter-static 后构建失败，要求路由可预渲染。原因：某个路由使用了：",
    "options": [
      "作用域 CSS",
      "代码片段（Snippets）",
      "带 key 的 each 块",
      "无法静态烘焙的、按请求产生的服务端 load/会话数据"
    ],
    "correctIndex": 3,
    "explanation": "静态输出在构建时完成：依赖请求的服务端数据必须改为客户端获取，或改用服务端适配器。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "Node 虚拟机部署演练：\n\n```bash\nnpm run build\nnode build\n```\n使用 adapter-node 时，服务器监听：",
    "options": [
      "`PORT` 环境变量（默认 3000）/ `HOST`（默认 0.0.0.0），这是构建产物的预期行为",
      "端口 5173（开发）",
      "没有端口——仅静态",
      "强制 443"
    ],
    "correctIndex": 0,
    "explanation": "adapter-node 服务器在运行时遵循 PORT/HOST 环境变量，可交由进程管理器/容器使用。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "机密通过 `$lib/config` 导入私有环境变量而泄漏进浏览器包。正确的位置是：",
    "options": [
      "重命名变量使其看起来像机密",
      "仅服务端模块（`*.server.js` / `$env/dynamic/private`）；客户端只获得带 `PUBLIC_` 前缀的值",
      "在客户端代码里做 base64 编码",
      "藏在 CSS 变量里"
    ],
    "correctIndex": 1,
    "explanation": "任何被客户端导入的内容都会发送到浏览器；私有环境变量/服务端模块才是保密边界。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "部署在 `https://user.github.io/my-game/` 下的项目站点：Kit 的 `paths.base` 应为：",
    "options": [
      "始终是 `''`",
      "完整的 URL `'https://…'`",
      "`'/my-game'`，让链接/资源在子路径下正确解析",
      "适配器会忽略它"
    ],
    "correctIndex": 2,
    "explanation": "当应用不在域名根路径时，基础路径前缀能让路由/资源正常工作。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "在未知的 CI 主机上，`adapter-auto` 只给出警告而不部署，因为：",
    "options": [
      "它坏了",
      "缺少 Node",
      "需要预渲染",
      "未检测到平台 → 回退输出并非真正的部署；应选择明确的适配器"
    ],
    "correctIndex": 3,
    "explanation": "自动检测只覆盖已知平台；在其他环境中，为了保证可复现性必须明确选择适配器。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "公开的分析密钥需要在浏览器中使用，数据库密码只应留在服务端。环境变量划分：",
    "options": [
      "客户端用 dynamic/public 提供 `PUBLIC_ANALYTICS_KEY`；数据库密码放在仅服务端的 dynamic/private",
      "两者都放在 `.env` 中随处使用",
      "两者都嵌入客户端包",
      "查询参数"
    ],
    "correctIndex": 0,
    "explanation": "PUBLIC_ 前缀就是明确的公开决定；其余一切保持仅服务端。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "`npm run dev` 无法提供的部署验证：",
    "options": [
      "HMR 速度",
      "用真实适配器执行 `npm run build` 并提供其产物（预渲染/SSR/环境变量问题才会暴露）",
      "主题颜色",
      "Lint 警告"
    ],
    "correctIndex": 1,
    "explanation": "只有适配器构建才能演练生产产物的形态及其故障模式。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "同一域名路径布局下混合静态营销页与 SSR 应用：典型的 Kit 配置使用：",
    "options": [
      "两个独立的框架",
      "全部使用 CSR",
      "按路由设置 prerender/ssr 页面选项，由平台适配器同时提供静态与动态输出",
      "不使用适配器"
    ],
    "correctIndex": 2,
    "explanation": "页面选项让烘焙路由与运行时路由共存于同一个适配器/部署之下。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "存在 `+page.server.js` 的 load，但团队选择了 adapter-static。后果是：",
    "options": [
      "会通过客户端回退自动工作",
      "机密泄漏到静态文件",
      "路由被禁用",
      "该路由的构建/预渲染会失败（服务端代码没有运行时）——改用无端点的 fetch 在客户端取数据，或选择服务端适配器"
    ],
    "correctIndex": 3,
    "explanation": "服务端 load 需要服务器；静态适配器没有服务器——架构必须与适配器能力相匹配。",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  }
];
