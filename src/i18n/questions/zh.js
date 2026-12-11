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
  }
];
