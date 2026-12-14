// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Which file extension identifies a Svelte component?",
    "options": [
      ".svelte",
      ".svlt",
      ".component",
      ".jsx"
    ],
    "correctIndex": 0,
    "explanation": "Svelte components are authored in .svelte files that combine script, markup and style. The compiler turns each file into a JavaScript module.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Which rune declares reactive local state in Svelte 5?",
    "options": [
      "$derived",
      "$state",
      "$effect",
      "$props"
    ],
    "correctIndex": 1,
    "explanation": "$state makes a value reactive so the DOM updates when it changes. It is part of the runes system introduced in Svelte 5.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Which rune computes a value from reactive dependencies?",
    "options": [
      "$state",
      "$bindable",
      "$derived",
      "$effect"
    ],
    "correctIndex": 2,
    "explanation": "$derived recomputes when its dependencies change and caches the result. Use $derived.by for longer computations.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "When does a $effect run by default?",
    "options": [
      "During compilation",
      "Before the component script executes",
      "After the DOM has been updated",
      "Only when the server renders"
    ],
    "correctIndex": 2,
    "explanation": "Svelte runs $effect after the component mounts and after relevant state changes are applied to the DOM. Effects do not run during server rendering.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Which syntax marks a legacy reactive statement in Svelte?",
    "options": [
      "@reactive",
      "#each",
      "$:",
      "::"
    ],
    "correctIndex": 2,
    "explanation": "In legacy mode, a label starting with $: reruns whenever its dependencies change. Runes mode does not allow this syntax.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "What happens if a component using $state also contains a $: statement?",
    "options": [
      "It compiles with a warning",
      "The statement is ignored",
      "It is treated as a derived rune",
      "It is a compile error in runes mode"
    ],
    "correctIndex": 3,
    "explanation": "Using a rune puts the component in runes mode, where legacy reactive statements are disallowed. Replace $: with $derived or $effect.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "What does $props() provide in a Svelte 5 component?",
    "options": [
      "A store of global state",
      "The parent component instance",
      "An object of the component props",
      "A reference to the DOM node"
    ],
    "correctIndex": 2,
    "explanation": "$props returns the props passed to the component and may be destructured at the top level. It replaces export let in runes mode.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Which rune marks a prop as bindable in runes mode?",
    "options": [
      "$bindable",
      "$state.raw",
      "$snapshot",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$bindable allows a parent to use bind: with the prop. A default value can be supplied directly to $bindable.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "In legacy Svelte, which helper dispatches a custom component event?",
    "options": [
      "createEvent",
      "createEventDispatcher",
      "dispatchEvent",
      "emit"
    ],
    "correctIndex": 1,
    "explanation": "createEventDispatcher returns a function that dispatches custom events from a component. Svelte 5 prefers callback props instead.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "What is the recommended Svelte 5 way to listen for a button click?",
    "options": [
      "on:click with a modifier",
      "bind:click",
      "{#on click}",
      "onclick with a function"
    ],
    "correctIndex": 3,
    "explanation": "Runes mode uses standard event attribute names such as onclick. Legacy on: directives are kept for compatibility.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Which legacy event modifier calls preventDefault on the event?",
    "options": [
      "|once",
      "|stopPropagation",
      "|preventDefault",
      "|capture"
    ],
    "correctIndex": 2,
    "explanation": "The preventDefault modifier prevents the default browser action. Event modifiers work with the legacy on: directive.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Which directive creates a two-way binding with an input value?",
    "options": [
      "bind:value",
      "on:value",
      "value={}",
      "use:value"
    ],
    "correctIndex": 0,
    "explanation": "bind:value keeps the input value and a variable in sync. Bindings require a writable variable, not a constant expression.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "What does bind:this assign to a variable?",
    "options": [
      "The tag name as a string",
      "The element DOM node",
      "A store of the element",
      "The component props"
    ],
    "correctIndex": 1,
    "explanation": "bind:this gives you a reference to the rendered DOM element or component instance after mount. The variable is undefined before mount.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Which block renders markup only when a condition is truthy?",
    "options": [
      "{#each}",
      "{#if}",
      "{#await}",
      "{#key}"
    ],
    "correctIndex": 1,
    "explanation": "The if block renders its content when the expression is truthy. Optional else if and else branches cover other cases.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Which block iterates over an array in Svelte?",
    "options": [
      "{#each}",
      "{#for}",
      "{#map}",
      "{#loop}"
    ],
    "correctIndex": 0,
    "explanation": "The each block iterates over arrays and iterables. It can expose the index and accept a key expression.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Why add a key to an each block?",
    "options": [
      "To sort the array automatically",
      "To skip rendering empty items",
      "To match items to DOM nodes across updates",
      "To make items read-only"
    ],
    "correctIndex": 2,
    "explanation": "A key tells Svelte how to identify each item so DOM nodes move instead of being recreated. Keys must be unique.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "In legacy slots, where does fallback content go?",
    "options": [
      "Inside the slot element",
      "Inside the script tag",
      "In a style block",
      "After the component tag"
    ],
    "correctIndex": 0,
    "explanation": "Content placed between <slot> and </slot> is shown when the parent passes no slot content. Svelte 5 uses snippets instead.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "What replaces legacy slots in Svelte 5?",
    "options": [
      "Snippets rendered with {@render}",
      "The each block",
      "The bind directive",
      "Custom events"
    ],
    "correctIndex": 0,
    "explanation": "Snippets define reusable markup and are rendered with {@render}. The children snippet receives parent content in runes mode.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Which syntax defines a snippet named row?",
    "options": [
      "{#define row}...{/define}",
      "{#snippet row}...{/snippet}",
      "<snippet name=\"row\">",
      "function row() {}"
    ],
    "correctIndex": 1,
    "explanation": "Snippets are declared with the #snippet block and can take parameters. They are local to the component unless passed as props.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "How do you render a snippet called header?",
    "options": [
      "{header}",
      "<header />",
      "{@render header()}",
      "{#include header}"
    ],
    "correctIndex": 2,
    "explanation": "The {@render} tag invokes a snippet and supplies its arguments. Snippets cannot be rendered as ordinary components.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "How are styles in a component style block applied by default?",
    "options": [
      "Globally to the whole page",
      "Only to markup in that component",
      "Only when a class is prefixed",
      "Only during development"
    ],
    "correctIndex": 1,
    "explanation": "Svelte scopes styles by adding a generated class to matched elements in the component. Unused selectors are removed.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Which wrapper makes a CSS selector global in a Svelte style block?",
    "options": [
      ":global(...)",
      "@global",
      "global()",
      "::global"
    ],
    "correctIndex": 0,
    "explanation": ":global() escapes Svelte CSS scoping for that selector. It is useful for styling child components or body-level rules.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "What does class:active={flag} do?",
    "options": [
      "Adds an active class when flag is true",
      "Renames the element to active",
      "Sets an inline style",
      "Throws if flag is false"
    ],
    "correctIndex": 0,
    "explanation": "The class directive toggles a class based on a truthy expression. It can coexist with a static class attribute.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "In Svelte 5, how does a parent pass markup into a child component?",
    "options": [
      "Via a slot attribute only",
      "Via a children snippet prop",
      "Via bind:this",
      "Via a store"
    ],
    "correctIndex": 1,
    "explanation": "Parent markup becomes the children snippet, which the child renders with {@render children()}. Named snippet props allow multiple regions.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Which tag inserts unescaped HTML into the DOM?",
    "options": [
      "{@html}",
      "{@raw}",
      "<html>",
      "{@text}"
    ],
    "correctIndex": 0,
    "explanation": "{@html} injects the string as HTML without escaping. Only use it with trusted content to avoid script injection.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Where can {@const} be declared in a Svelte template?",
    "options": [
      "At the top level anywhere",
      "Only inside a script module",
      "As an immediate child of a block",
      "Only inside an each block header"
    ],
    "correctIndex": 2,
    "explanation": "{@const} must be an immediate child of blocks such as if, each or snippet. It declares a local template constant.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "What does the $ prefix on a store variable do in a component?",
    "options": [
      "Creates a new store",
      "Auto-subscribes to the store value",
      "Converts it to a rune",
      "Prevents updates"
    ],
    "correctIndex": 1,
    "explanation": "Svelte auto-subscribes to a store when you prefix it with $ and unsubscribes on destroy. The store must exist before it is used.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Which store type cannot be written to from outside?",
    "options": [
      "writable",
      "readable",
      "derived",
      "custom"
    ],
    "correctIndex": 1,
    "explanation": "A readable store exposes only subscribe, with the setter defined inside the store factory. writable stores expose set and update.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Which helper creates a store whose value comes from other stores?",
    "options": [
      "derived",
      "writable",
      "readable",
      "get"
    ],
    "correctIndex": 0,
    "explanation": "derived takes one or more stores and a callback that computes the value. It updates whenever its sources change.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "What does get(store) do?",
    "options": [
      "Subscribes forever",
      "Returns the current value once",
      "Creates a new store",
      "Converts a store to a rune"
    ],
    "correctIndex": 1,
    "explanation": "get subscribes, reads the current value and immediately unsubscribes. It is meant for one-off reads outside reactive contexts.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "When must setContext be called?",
    "options": [
      "During component initialization",
      "Inside onMount only",
      "Inside an event handler",
      "After the first render"
    ],
    "correctIndex": 0,
    "explanation": "setContext and getContext must be called while the component is being instantiated. Context is inherited by descendants.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "When does onMount run?",
    "options": [
      "Before the component is created",
      "After the initial DOM render in the browser",
      "On every state change",
      "Only during server rendering"
    ],
    "correctIndex": 1,
    "explanation": "onMount runs once after the component first renders in the browser. It is not called during server-side rendering.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Which rune is the runes-mode replacement for beforeUpdate?",
    "options": [
      "$effect.pre",
      "$effect",
      "$derived",
      "$state"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre runs before Svelte applies DOM updates. In runes mode, beforeUpdate and afterUpdate are unavailable.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "What does tick() return?",
    "options": [
      "A DOM node",
      "A promise that resolves after pending updates",
      "The component instance",
      "A store subscription"
    ],
    "correctIndex": 1,
    "explanation": "tick returns a promise that resolves once Svelte has applied pending state changes. It lets you read the updated DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Which directive attaches an action to an element?",
    "options": [
      "use:",
      "on:",
      "bind:",
      "transition:"
    ],
    "correctIndex": 0,
    "explanation": "An action is a function receiving the DOM node when the element is mounted. It may return update and destroy handlers.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Which directive applies a Svelte transition to an element?",
    "options": [
      "animate:",
      "transition:",
      "use:",
      "class:"
    ],
    "correctIndex": 1,
    "explanation": "transition: applies the same transition on intro and outro. in: and out: apply them separately.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "What does animate:flip require?",
    "options": [
      "A transition on the same element",
      "A keyed each block parent",
      "A bind:this reference",
      "A global style"
    ],
    "correctIndex": 1,
    "explanation": "The flip animation must be on an element that is an immediate child of a keyed each block. It animates position changes.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Which file defines a SvelteKit page component for a route?",
    "options": [
      "index.svelte",
      "page.js",
      "route.svelte",
      "+page.svelte"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit uses +page.svelte as the UI for a route directory. Layouts use +layout.svelte.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "How do you declare a dynamic route segment in SvelteKit?",
    "options": [
      "With a folder named [id]",
      "With a file named id.svelte",
      "With a query parameter",
      "With a layout prop"
    ],
    "correctIndex": 0,
    "explanation": "Square bracket folder names create dynamic route parameters. The value is available through the params object in load functions.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Where does a load function that runs only on the server live?",
    "options": [
      "+page.js",
      "+page.server.js",
      "+layout.svelte",
      "+server.js only"
    ],
    "correctIndex": 1,
    "explanation": "Load functions in +page.server.js and +layout.server.js run only on the server. Plain +page.js load functions can run on both sides.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Which action progressively enhances a form in SvelteKit?",
    "options": [
      "use:enhance",
      "bind:form",
      "on:submit|once",
      "transition:enhance"
    ],
    "correctIndex": 0,
    "explanation": "use:enhance attaches to a form with a form action and intercepts submission with JavaScript. Without it the browser performs a normal POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Which export disables server-side rendering for a page?",
    "options": [
      "export const ssr = false",
      "export const csr = false",
      "export const prerender = true",
      "export const ssr = true"
    ],
    "correctIndex": 0,
    "explanation": "Setting ssr to false in a +page.js or +layout.js turns off HTML generation on the server. csr controls client-side rendering.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Which package exposes the Svelte compile function?",
    "options": [
      "svelte",
      "svelte/compiler",
      "svelte/internal",
      "svelte/runtime"
    ],
    "correctIndex": 1,
    "explanation": "The compile function is exported from svelte/compiler. It accepts source text and options such as generate.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Which Vite plugin is used for SvelteKit projects?",
    "options": [
      "vite-plugin-svelte-kit",
      "svelte-loader",
      "@sveltejs/vite-plugin-svelte",
      "svelte-vite"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit uses the official @sveltejs/vite-plugin-svelte package. It compiles Svelte components inside Vite.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Which command checks Svelte and TypeScript code without building?",
    "options": [
      "svelte-check",
      "svelte-build",
      "svelte-compile",
      "svelte-lint"
    ],
    "correctIndex": 0,
    "explanation": "svelte-check reports TypeScript and accessibility diagnostics for .svelte files. It is commonly run alongside tsc in projects.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Which accessibility warning appears for a div with only a click handler?",
    "options": [
      "Missing alt text",
      "Non-interactive element with click handler",
      "Unused CSS selector",
      "Duplicate each key"
    ],
    "correctIndex": 1,
    "explanation": "Svelte warns when click handlers are placed on non-interactive elements. Adding a keyboard handler and an appropriate role resolves it.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "What does the local modifier on a transition do?",
    "options": [
      "Runs the transition only on mount",
      "Makes the transition instant",
      "Scopes the transition to its parent block",
      "Disables out transitions"
    ],
    "correctIndex": 2,
    "explanation": "The local modifier makes a transition play only when its immediate parent block is created or destroyed. Global transitions also run when a parent changes.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "When does a component enter runes mode in Svelte 5?",
    "options": [
      "Only when a compiler flag is set",
      "When it uses a rune such as $state",
      "When it imports a store",
      "When it has a style block"
    ],
    "correctIndex": 1,
    "explanation": "Using any rune opts the component into runes mode. Legacy syntax like export let and on: then cannot be mixed in that component.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactivity"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "How does $state.raw differ from $state?",
    "options": [
      "It only works in stores",
      "It cannot hold objects",
      "It never updates",
      "It does not deeply proxy nested values"
    ],
    "correctIndex": 3,
    "explanation": "$state.raw tracks only reassignment of the whole value. Mutations of nested properties will not trigger updates.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Do $effect callbacks run during server-side rendering?",
    "options": [
      "Yes, always",
      "Only for derived values",
      "No, they are browser only",
      "Only with a special flag"
    ],
    "correctIndex": 2,
    "explanation": "Effects are skipped on the server because there is no DOM to update. They run after mount in the browser.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "What does the paragraph render?\n\n```\n<script>\n  let name = $state(\"Ada\");\n</script>\n<p>Hello {name}!</p>\n```",
    "options": [
      "Hello {name}!",
      "Hello Ada!",
      "Hello name!",
      "An empty paragraph"
    ],
    "correctIndex": 1,
    "explanation": "The expression is evaluated and the current state value is inserted. Svelte updates the text when name changes.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "template-syntax"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "What is shown in the paragraph?\n\n```\n<script>\n  let n = $state(3);\n  let double = $derived(n * 2);\n</script>\n<p>{double}</p>\n```",
    "options": [
      "6",
      "3",
      "n * 2",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "$derived evaluates the expression and updates when n changes. With n equal to 3 the result is 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "What does this component log on mount?\n\n```\n<script>\n  let count = $state(0);\n  $effect(() => console.log(count));\n</script>\n```",
    "options": [
      "Nothing",
      "undefined",
      "0 once after mount",
      "0 on every render cycle"
    ],
    "correctIndex": 2,
    "explanation": "The effect runs once after mount and logs the initial value. It reruns later when count changes.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "What is rendered by this legacy component?\n\n```\n<script>\n  let n = 2;\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
    "options": [
      "4",
      "2",
      "n * 2",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "The legacy reactive statement assigns doubled whenever n changes, so the paragraph shows 4.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "What happens when this component is compiled?\n\n```\n<script>\n  let n = $state(1);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
    "options": [
      "It renders 2",
      "It renders 1",
      "It logs a warning only",
      "It is a compile error in runes mode"
    ],
    "correctIndex": 3,
    "explanation": "The $state rune enables runes mode, which disallows legacy reactive statements. Use $derived instead.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "What does Child render when used as <Child title=\"News\" />?\n<!-- Child.svelte -->\n\n```\n<script>\n  let { title } = $props();\n</script>\n<h1>{title}</h1>\n```",
    "options": [
      "<h1>News</h1>",
      "<h1>title</h1>",
      "<h1>{title}</h1>",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "$props returns the passed prop object and destructuring reads title. The value News is rendered inside the heading.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "What value is left in the input initially?\n<!-- Field.svelte -->\n\n```\n<script>\n  let { value = $bindable(\"hi\") } = $props();\n</script>\n<input bind:value />\n```",
    "options": [
      "Empty string",
      "hi",
      "undefined",
      "A compile error"
    ],
    "correctIndex": 1,
    "explanation": "$bindable provides the default hi when the parent does not pass or bind another value. The input therefore starts with hi.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "What is the paragraph after one button click?\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Add</button>\n<p>{count}</p>\n```",
    "options": [
      "count++",
      "Add",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "The click handler increments the reactive state, and the paragraph updates to 1.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "reactivity"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "How many times does the handler run after two clicks?\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button on:click|once={() => n++}>Go</button>\n```",
    "options": [
      "Twice",
      "Once",
      "Zero",
      "On every mouse move"
    ],
    "correctIndex": 1,
    "explanation": "The once modifier removes the listener after its first invocation. Further clicks do not call the handler.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "What happens on form submission?\n\n```\n<script>\n  let sent = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); sent = true; }}>\n  <button>Send</button>\n</form>\n<p>{sent}</p>\n```",
    "options": [
      "The default is prevented and sent becomes true",
      "The page navigates and sent stays false",
      "A compile error occurs",
      "The button is disabled"
    ],
    "correctIndex": 0,
    "explanation": "Calling preventDefault stops the browser navigation, and the handler sets sent to true. The paragraph renders true.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "What appears in the paragraph after typing hi?\n\n```\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>\n```",
    "options": [
      "hi",
      "An empty string",
      "{text}",
      "The word value"
    ],
    "correctIndex": 0,
    "explanation": "bind:value writes each input change into the state variable. The paragraph renders the current text.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "What is assigned to el after mount?\n\n```\n<script>\n  let el;\n</script>\n<input bind:this={el} />\n```",
    "options": [
      "The string input",
      "A store",
      "The DOM input element",
      "undefined forever"
    ],
    "correctIndex": 2,
    "explanation": "bind:this assigns the rendered DOM node once the element is mounted. Before mount the variable is undefined.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "What does this render initially?\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}\n```",
    "options": [
      "Welcome",
      "Nothing",
      "Both paragraphs",
      "Guest"
    ],
    "correctIndex": 3,
    "explanation": "The if condition is false initially, so the else branch renders Guest. Changing ok to true swaps the output.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Which text is rendered when level is 2?\n\n```\n<script>\n  let level = $state(2);\n</script>\n{#if level === 1}<p>Low</p>{:else if level === 2}<p>Mid</p>{:else}<p>High</p>{/if}\n```",
    "options": [
      "High",
      "Mid",
      "Low",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The else if branch matching 2 renders Mid. Only one branch of an if chain is rendered.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "What does this each block output?\n\n```\n<script>\n  let items = [\"a\", \"b\"];\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}\n```",
    "options": [
      "0: a and 1: b",
      "1: a and 2: b",
      "a and b only",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "The second declaration in an each block is the zero-based index. The output is 0: a followed by 1: b.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "What is guaranteed by this markup?\n\n```\n<script>\n  let users = $state([{ id: 1, name: \"A\" }]);\n</script>\n{#each users as user (user.id)}\n  <p>{user.name}</p>\n{/each}\n```",
    "options": [
      "Items are sorted by id",
      "Duplicate ids are allowed",
      "DOM nodes are matched by id on reorder",
      "The array cannot change"
    ],
    "correctIndex": 2,
    "explanation": "The key expression identifies each item so Svelte moves existing DOM nodes instead of recreating them. Keys must be unique.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "What is rendered for an empty array?\n{#each [] as x}\n\n```\n  <p>{x}</p>\n{:else}\n  <p>Empty</p>\n{/each}\n```",
    "options": [
      "Nothing",
      "Empty",
      "undefined",
      "A compile error"
    ],
    "correctIndex": 1,
    "explanation": "The else branch of an each block renders when the collection has no items. Here the array is empty, so Empty is shown.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "What does <Card /> render with this legacy component?\n<!-- Card.svelte -->\n\n```\n<div><slot>Default</slot></div>\n```",
    "options": [
      "An empty div",
      "The word slot",
      "A compile error",
      "Default inside the div"
    ],
    "correctIndex": 3,
    "explanation": "Fallback slot content is used when no content is provided by the parent. The div therefore contains Default.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "What does this snippet render?\n\n```\n{#snippet greeting(name)}\n  <p>Hi {name}</p>\n{/snippet}\n{@render greeting(\"Ada\")}\n```",
    "options": [
      "Hi name",
      "Hi {name}",
      "Hi Ada",
      "Nothing"
    ],
    "correctIndex": 2,
    "explanation": "The snippet parameter receives Ada and {@render} inserts the snippet markup. The paragraph shows Hi Ada.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "What does <Child><p>Hi</p></Child> render?\n<!-- Child.svelte -->\n\n```\n<script>\n  let { children } = $props();\n</script>\n<section>{@render children()}</section>\n```",
    "options": [
      "<section></section>",
      "<p>Hi</p>",
      "<section><p>Hi</p></section>",
      "A compile error"
    ],
    "correctIndex": 2,
    "explanation": "Parent markup is collected into the children snippet in runes mode. Rendering it places the paragraph inside the section.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Which elements receive the red rule?\n\n```\n<p class=\"red\">Text</p>\n<style>\n  .red { color: red; }\n</style>\n```",
    "options": [
      "All .red elements on the page",
      "No elements",
      "Only the body element",
      "Only elements in this component"
    ],
    "correctIndex": 3,
    "explanation": "Svelte scopes the selector to elements in this component by adding a generated class. Styles elsewhere are unaffected.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "What is the effect of this style block?\n\n```\n<style>\n  :global(.danger) { color: red; }\n</style>\n```",
    "options": [
      "The rule is removed",
      "Only this component receives it",
      "The rule applies globally",
      "It is a syntax error"
    ],
    "correctIndex": 2,
    "explanation": ":global() opts the selector out of Svelte scoping. Any .danger element on the page can match.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "What class list does the button have when active is true?\n\n```\n<script>\n  let active = $state(true);\n</script>\n<button class=\"btn\" class:active={active}>Go</button>\n```",
    "options": [
      "btn",
      "active",
      "btn active",
      "No classes"
    ],
    "correctIndex": 2,
    "explanation": "The static class and the toggled class are combined. When active is true the button has both btn and active.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "What is inserted by {@html}?\n\n```\n<script>\n  let markup = \"<b>Hi</b>\";\n</script>\n{@html markup}\n```",
    "options": [
      "The literal text <b>Hi</b>",
      "An empty string",
      "Bold Hi text",
      "A compile error"
    ],
    "correctIndex": 2,
    "explanation": "{@html} injects the string as markup instead of escaping it. The browser renders Hi in bold.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "What numbers are rendered?\n{#each [1, 2] as n}\n\n```\n  {@const square = n * n}\n  <p>{square}</p>\n{/each}\n```",
    "options": [
      "1 and 2",
      "n * n twice",
      "Nothing",
      "1 and 4"
    ],
    "correctIndex": 3,
    "explanation": "{@const} declares a local constant inside the each block. The squares 1 and 4 are rendered.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "What does the paragraph show initially?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const count = writable(0);\n</script>\n<p>{$count}</p>\n```",
    "options": [
      "0",
      "$count",
      "undefined",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "The $ prefix auto-subscribes and renders the current store value, which is 0. Svelte unsubscribes when the component is destroyed.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "What does this derived store contain after count becomes 3?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(1);\n  const double = derived(count, (v) => v * 2);\n</script>\n```",
    "options": [
      "1",
      "2",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "derived recomputes from its source, so when count is 3 the value is 6. The callback receives the current source value.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "What is shown in the paragraph?\n\n```\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"key\", 42);\n  const value = getContext(\"key\");\n</script>\n<p>{value}</p>\n```",
    "options": [
      "undefined",
      "key",
      "An error",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "Context set during initialization is available to getContext in the same component and its descendants. The value is 42.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "When does the log happen?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n```",
    "options": [
      "During server rendering",
      "On every update",
      "Before the script runs",
      "After the first browser render"
    ],
    "correctIndex": 3,
    "explanation": "onMount runs once in the browser after the component first renders. It never runs during server-side rendering.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "What does this action do on mount?\n\n```\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />\n```",
    "options": [
      "Removes the input",
      "Focuses the input",
      "Binds its value",
      "Applies a transition"
    ],
    "correctIndex": 1,
    "explanation": "An action receives the DOM node when the element is mounted. Calling focus on the node focuses the input.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "What happens when visible becomes false?\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n{#if visible}<div transition:fade>Hi</div>{/if}\n```",
    "options": [
      "The div is removed instantly",
      "The div stays in the DOM",
      "A compile error",
      "The div fades out before removal"
    ],
    "correctIndex": 3,
    "explanation": "A transition on an element in an if block plays when the element is added or removed. The fade runs before removal completes.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Why must this markup be inside a keyed each block?\n\n```\n{#each items as item (item.id)}\n  <div animate:flip>{item.name}</div>\n{/each}\n```",
    "options": [
      "Flip needs a store",
      "Flip only works with inputs",
      "Flip needs DOM nodes it can match by key",
      "Flip requires a transition"
    ],
    "correctIndex": 2,
    "explanation": "The flip animation measures node positions before and after a keyed update. Keyed each blocks let Svelte match nodes across reorders.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "What does this element listen for?\n\n```\n<script>\n  function onKey(e) { console.log(e.key); }\n</script>\n<svelte:window onkeydown={onKey} />\n```",
    "options": [
      "Clicks on the window",
      "Keydown events on the window",
      "Resize events only",
      "Nothing in runes mode"
    ],
    "correctIndex": 1,
    "explanation": "svelte:window attaches listeners to the window object without requiring a DOM element. Runes mode uses the onkeydown attribute syntax.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "What prop does Child receive?\n<!-- Parent.svelte -->\n\n```\n<Child {...{ title: \"Hi\" }} />\n```",
    "options": [
      "No props",
      "children only",
      "A compile error",
      "title set to Hi"
    ],
    "correctIndex": 3,
    "explanation": "Spread attributes pass each property of the object as a prop. The child receives title with value Hi.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "props"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "What happens after the button click?\n\n```\n<script>\n  let obj = $state.raw({ n: 0 });\n</script>\n<button onclick={() => obj.n++}>{obj.n}</button>\n```",
    "options": [
      "The label becomes 1",
      "A compile error",
      "The object is replaced",
      "The label stays 0"
    ],
    "correctIndex": 3,
    "explanation": "$state.raw does not deeply proxy nested values. Mutating obj.n does not trigger an update, so the rendered label stays 0.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "What is the value of total?\n\n```\n<script>\n  let items = [1, 2, 3];\n  let total = $derived.by(() => items.reduce((a, b) => a + b, 0));\n</script>\n<p>{total}</p>\n```",
    "options": [
      "0",
      "3",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "$derived.by runs the callback to compute a derived value. The sum of the array is 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "When does this effect log?\n\n```\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(n));\n</script>\n```",
    "options": [
      "After DOM updates",
      "Before DOM updates",
      "Only on destroy",
      "During compilation"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre runs before Svelte applies DOM changes. It is the runes-mode analogue of beforeUpdate.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "What is choice after selecting the second radio?\n\n```\n<script>\n  let choice = $state(\"a\");\n</script>\n<input type=\"radio\" bind:group={choice} value=\"a\" />\n<input type=\"radio\" bind:group={choice} value=\"b\" />\n```",
    "options": [
      "a",
      "value",
      "b",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "bind:group keeps the shared variable in sync with the selected radio value. Selecting the second radio sets choice to b.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "What inline style does the paragraph get?\n\n```\n<script>\n  let color = $state(\"red\");\n</script>\n<p style:color={color}>Text</p>\n```",
    "options": [
      "No style",
      "color: color",
      "class=\"red\"",
      "color: red"
    ],
    "correctIndex": 3,
    "explanation": "The style directive sets the CSS property to the expression value. The paragraph receives an inline color of red.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "What happens with this keyed each block?\n\n```\n{#each [1, 1] as n (n)}\n  <p>{n}</p>\n{/each}\n```",
    "options": [
      "Two paragraphs render",
      "One paragraph renders",
      "A duplicate key error",
      "Nothing renders"
    ],
    "correctIndex": 2,
    "explanation": "Keys must be unique within an each block. Duplicate keys cause an error because Svelte cannot match items reliably.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Where does this markup end up?\n\n```\n<svelte:head>\n  <title>Page</title>\n</svelte:head>\n```",
    "options": [
      "Inside the component body",
      "In the document body end",
      "Nowhere",
      "In the document head"
    ],
    "correctIndex": 3,
    "explanation": "svelte:head places its contents in the document head. It is commonly used for titles and meta tags.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "components",
      "template-syntax"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "What is shown while the promise is pending?\n\n```\n<script>\n  let promise = new Promise((r) => setTimeout(() => r(\"done\"), 100));\n</script>\n{#await promise}\n  <p>Loading</p>\n{:then value}\n  <p>{value}</p>\n{/await}\n```",
    "options": [
      "Loading",
      "done",
      "Nothing",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "The pending branch of an await block renders until the promise resolves. Afterwards the then branch shows done.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "What does this component log on destroy?\n\n```\n<script>\n  import { onDestroy } from \"svelte\";\n  onDestroy(() => console.log(\"bye\"));\n</script>\n```",
    "options": [
      "On every update",
      "When the component is destroyed",
      "Never in the browser",
      "During server rendering"
    ],
    "correctIndex": 1,
    "explanation": "onDestroy schedules a callback for when the component is removed. It runs in the browser only.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Which file defines the page for /about?\nsrc/routes/\n  about/\n    +page.svelte\n    +layout.svelte",
    "options": [
      "src/routes/about/+page.svelte",
      "src/routes/about.svelte",
      "src/pages/about.svelte",
      "src/routes/about/index.svelte"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit maps the directory path to the URL and uses +page.svelte as that route component. The layout wraps it.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "What value is available as data.id?\nFile: +page.js at src/routes/user/[id]\n\n```\nexport const load = ({ params }) => ({ id: params.id });\nURL: /user/42\n```",
    "options": [
      "42",
      "id",
      "undefined",
      "[id]"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit provides route parameters through params in load functions. Returned properties become data in the page component.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Which function handles a form POST in this module?\nFile: +page.server.js\n\n```\nexport const actions = {\n  default: async ({ request }) => ({ ok: true })\n};\n```",
    "options": [
      "load",
      "default action",
      "onSubmit",
      "GET handler"
    ],
    "correctIndex": 1,
    "explanation": "A default form action handles POST submissions to the page. SvelteKit calls it with a Request object.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "What does this compile call generate?\n\n```\nimport { compile } from \"svelte/compiler\";\nconst out = compile(source, { generate: \"server\" });\n```",
    "options": [
      "Browser DOM code",
      "Server-side rendering code",
      "CSS only",
      "A JSON AST only"
    ],
    "correctIndex": 1,
    "explanation": "The generate option selects client or server output. Using server produces code intended for SSR.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Which library renders this component in a test?\n\n```\nimport { render } from \"@testing-library/svelte\";\nimport App from \"./App.svelte\";\nconst result = render(App);\n```",
    "options": [
      "svelte/store",
      "@testing-library/svelte",
      "svelte/transition",
      "vitest/dom"
    ],
    "correctIndex": 1,
    "explanation": "The render helper from @testing-library/svelte mounts a component for testing. It works with test runners such as Vitest.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Which warning does Svelte emit?\n\n```\n<script>\n  function go() { console.log(\"go\"); }\n</script>\n<div onclick={go}>Click</div>\n```",
    "options": [
      "Unused CSS selector",
      "Missing each key",
      "Deprecated rune",
      "Non-interactive element with click handler"
    ],
    "correctIndex": 3,
    "explanation": "Svelte flags click handlers on non-interactive elements for accessibility. Use a button or add keyboard handling and a role.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Which option is selected initially?\n\n```\n<script>\n  let value = $state(\"b\");\n</script>\n<select bind:value>\n  <option value=\"a\">A</option>\n  <option value=\"b\">B</option>\n</select>\n```",
    "options": [
      "A",
      "None",
      "The first option always",
      "B"
    ],
    "correctIndex": 3,
    "explanation": "bind:value on a select matches the option whose value equals the state variable. Since value is b, option B is selected.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "What is the difference between a <script module> block and the instance <script> block in a .svelte file?",
    "options": [
      "The module script runs once and can export values shared by all instances, while the instance script runs for each component instance",
      "The module script runs for each instance, while the instance script runs only once for the whole application",
      "The module script contains the component markup, while the instance script contains only styles",
      "Both blocks run once per page load and neither can export values from the component"
    ],
    "correctIndex": 0,
    "explanation": "A module script is evaluated once when the component module is first loaded, so its exports are shared. The instance script runs separately for every component instance and holds per-instance state.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Which markup syntax inserts a JavaScript expression into the DOM?",
    "options": [
      "[[expression]]",
      "{expression}",
      "${expression}",
      "@expression"
    ],
    "correctIndex": 1,
    "explanation": "Curly braces insert the value of a JavaScript expression into markup. The expression is reevaluated when its reactive dependencies change.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "How does $state handle an object value in Svelte 5?",
    "options": [
      "It freezes the object",
      "It wraps the object in a deep reactive proxy",
      "It converts every key into a store",
      "It makes the object read only"
    ],
    "correctIndex": 1,
    "explanation": "$state deeply proxies plain objects and arrays so nested mutations are tracked. Use $state.raw when proxying is not wanted.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Which syntax declares a legacy reactive statement in Svelte?",
    "options": [
      "@reactive",
      "#each",
      "$:",
      "::"
    ],
    "correctIndex": 2,
    "explanation": "A label starting with $: reruns whenever its dependencies change in legacy mode. Runes mode does not allow this syntax.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Which rune reads the props passed to a Svelte 5 component?",
    "options": [
      "$bindable",
      "$state",
      "$effect",
      "$props"
    ],
    "correctIndex": 3,
    "explanation": "$props returns the props object and may be destructured at the top level of the component. It replaces export let in runes mode.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Which attribute listens for click events in Svelte 5 runes mode?",
    "options": [
      "on:click=\"handler\"",
      "onclick={handler}",
      "@click=\"handler\"",
      "click={handler}"
    ],
    "correctIndex": 1,
    "explanation": "Runes mode uses standard event attributes such as onclick with a function value. The on: directive belongs to legacy syntax.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "What does the legacy |capture modifier do to an event handler on a parent element?",
    "options": [
      "It prevents the browser default action for the event",
      "It removes the listener after the first event it handles",
      "It makes the handler run in the capture phase, traveling from the ancestor towards the target before bubble-phase handlers",
      "It stops the event after the handler runs and prevents it reaching ancestors"
    ],
    "correctIndex": 2,
    "explanation": "With |capture, a parent handler fires while the event travels down from ancestors to the target during capture. Bubble-phase handlers on the way back up still run afterwards unless propagation is stopped.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Which directive creates a two way binding with an input value?",
    "options": [
      "on:value",
      "use:value",
      "value={}",
      "bind:value"
    ],
    "correctIndex": 3,
    "explanation": "bind:value keeps the input value and a writable variable in sync. Changes in either direction update the other side.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Which block renders markup only when a condition is true?",
    "options": [
      "{#if}",
      "{#when}",
      "{#show}",
      "{#case}"
    ],
    "correctIndex": 0,
    "explanation": "The if block renders its contents when the condition is truthy. It can include else if and else branches.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Which each syntax gives each item a stable key in Svelte?",
    "options": [
      "{#each items as item key item}",
      "{#each items as item (item.id)}",
      "{#each items keyed as item}",
      "{#each items as item #id}"
    ],
    "correctIndex": 1,
    "explanation": "A key is placed in parentheses after the item name. Keys let Svelte preserve component state when a list is reordered.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Which directive fills a legacy slot from a parent component?",
    "options": [
      "{#fill}",
      "slot={}",
      "let:",
      "{@slot}"
    ],
    "correctIndex": 1,
    "explanation": "A parent sets the slot attribute on an element to place it in a named slot of the child. Legacy slots are replaced by snippets in runes mode.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Which pair of syntaxes defines and renders a Svelte snippet?",
    "options": [
      "{#define} and {@use}",
      "{#part} and {@show}",
      "{#fragment} and {@insert}",
      "{#snippet} and {@render}"
    ],
    "correctIndex": 3,
    "explanation": "A snippet is declared with {#snippet name(...)} and rendered with {@render name(...)}. Snippets are reusable pieces of markup with scoped parameters.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "What is the default scope of a style rule in a .svelte component?",
    "options": [
      "Global to the whole document",
      "Scoped to that component",
      "Applied only during SSR",
      "Applied only to child components"
    ],
    "correctIndex": 1,
    "explanation": "Svelte scopes component CSS by adding a generated class to matching elements. Use :global to opt out of scoping.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "In Svelte 5, which prop receives children passed between component tags?",
    "options": [
      "slots",
      "children",
      "content",
      "fragment"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 passes child content through the children prop. A component can read it with $props and render it with {@render children()}.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Which legacy modifier removes an event listener after the first call?",
    "options": [
      "|preventDefault",
      "|stopPropagation",
      "|once",
      "|passive"
    ],
    "correctIndex": 2,
    "explanation": "The once modifier invokes the handler at most once and then removes the listener. It is available with the legacy on: directive.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "What does the Svelte store contract require from a store?",
    "options": [
      "A set method and a get method",
      "A subscribe method that notifies subscribers",
      "A value property and a destroy method",
      "A $state proxy and an update method"
    ],
    "correctIndex": 1,
    "explanation": "A store is any object with a subscribe method that calls the subscriber with the current value and returns an unsubscribe function. Writable stores add set and update.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Which store type exposes a value but has no public set method?",
    "options": [
      "readable",
      "writable",
      "derived",
      "mutable"
    ],
    "correctIndex": 0,
    "explanation": "A readable store starts with a value and controls updates through its start function. Consumers can subscribe but cannot set the value directly.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Which writable store method receives the current value and returns the next value?",
    "options": [
      "subscribe",
      "get",
      "update",
      "read"
    ],
    "correctIndex": 2,
    "explanation": "update calls a function with the current value and stores its return value. set replaces the value directly.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "What does the derived store helper return?",
    "options": [
      "A plain value",
      "A new store based on one or more stores",
      "A component context key",
      "A Svelte action"
    ],
    "correctIndex": 1,
    "explanation": "derived creates a readable store whose value is computed from other stores. It updates whenever any dependency changes.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "When should setContext and getContext be called?",
    "options": [
      "After the first DOM update",
      "Inside an event handler only",
      "During server rendering only",
      "During component initialization"
    ],
    "correctIndex": 3,
    "explanation": "Context must be set and read while the component is being initialized. A context value is not reactive unless it contains a reactive value.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "What puts a Svelte component into runes mode?",
    "options": [
      "Using a rune such as $state or $derived",
      "Importing any Svelte component",
      "Adding a style block",
      "Using a script tag"
    ],
    "correctIndex": 0,
    "explanation": "Runes mode is enabled when a component uses runes or when the compiler is configured for it. In that mode legacy reactive statements are unavailable.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "What does $state.raw change compared with $state?",
    "options": [
      "It makes the value read only",
      "It avoids deep proxying and reacts only to reassignment",
      "It converts the value into a store",
      "It delays updates until onMount"
    ],
    "correctIndex": 1,
    "explanation": "$state.raw keeps the assigned value as is instead of creating a deep proxy. Nested mutations are not tracked, so the variable must be reassigned.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Which helper creates a plain snapshot of a $state proxy?",
    "options": [
      "$state.raw",
      "$effect.tracking",
      "$state.snapshot",
      "$props.snapshot"
    ],
    "correctIndex": 2,
    "explanation": "$state.snapshot strips proxies from a reactive value and returns a plain copy. It is useful before logging or sending state outside the reactive system.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Which rune supports a multiline function body for computed values?",
    "options": [
      "$derived.by",
      "$effect.pre",
      "$state.raw",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by takes a function and recomputes when its reactive dependencies change. Use it when an expression would be too complex for $derived.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "When does a standard $effect run in the browser?",
    "options": [
      "During compilation",
      "Before the component script executes",
      "After the DOM has been updated",
      "Only on the server"
    ],
    "correctIndex": 2,
    "explanation": "$effect runs after mount and after relevant state changes have been applied to the DOM. Effects do not run during server rendering.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Which lifecycle hook runs only in the browser after a component mounts?",
    "options": [
      "onMount",
      "onDestroy",
      "setContext",
      "beforeUpdate"
    ],
    "correctIndex": 0,
    "explanation": "onMount runs after the component is mounted in the browser and not during SSR. It may return a cleanup function.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What can a Svelte action return from its setup function?",
    "options": [
      "A new component",
      "A CSS class string",
      "An object with update and destroy methods",
      "A store subscription"
    ],
    "correctIndex": 2,
    "explanation": "An action receives the element and optional parameters, then may return an object with update and destroy hooks. update runs when parameters change.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Which directives apply a transition when an element enters and leaves the DOM?",
    "options": [
      "animate: and bind:",
      "in: and out: together as transition:",
      "use: and on:",
      "class: and style:"
    ],
    "correctIndex": 1,
    "explanation": "transition: applies both intro and outro behavior. in: applies only the intro and out: applies only the outro.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Where can an animate: directive be used?",
    "options": [
      "On a direct child of a keyed each block",
      "On any plain HTML attribute",
      "On a component prop",
      "On the body element"
    ],
    "correctIndex": 0,
    "explanation": "Animations apply to elements that are direct children of a keyed each block. The flip helper animates repositioning when the keyed list changes.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Which SvelteKit file creates the UI for a route?",
    "options": [
      "+page.js",
      "+layout.js",
      "+page.svelte",
      "+server.svelte"
    ],
    "correctIndex": 2,
    "explanation": "A +page.svelte file defines the component rendered for that route. Nearby +layout.svelte files wrap child pages.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Which SvelteKit route folder captures a dynamic path segment?",
    "options": [
      "{slug}",
      "[slug]",
      "<slug>",
      ":slug"
    ],
    "correctIndex": 1,
    "explanation": "A directory named [slug] matches one dynamic segment and exposes its value through params. Rest parameters use [...rest].",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "How does a SvelteKit page receive data returned by a load function?",
    "options": [
      "As a global store named load",
      "Through getContext only",
      "Through an action parameter",
      "As the data prop"
    ],
    "correctIndex": 3,
    "explanation": "Load function results are available to the page as the data prop. In runes mode the page can read it with $props.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Which SvelteKit directive progressively enhances a form?",
    "options": [
      "use:enhance",
      "bind:form",
      "on:submit|preventDefault",
      "enhance={true}"
    ],
    "correctIndex": 0,
    "explanation": "The enhance action from $app/forms intercepts form submission and uses a form action without a full page reload. Forms still work before JavaScript loads.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Which page option disables server side rendering for a SvelteKit page?",
    "options": [
      "export const csr = false",
      "export const ssr = false",
      "export const prerender = false",
      "export const hydrate = false"
    ],
    "correctIndex": 1,
    "explanation": "Setting ssr to false prevents the page from being rendered on the server. The page markup is produced in the browser instead.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Which property of the Svelte compile result contains generated JavaScript?",
    "options": [
      "ast.code",
      "css.code",
      "js.code",
      "dom.code"
    ],
    "correctIndex": 2,
    "explanation": "The compiler returns a js object whose code property holds the generated module. CSS output is returned separately under css.code.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Which Vite plugin enables SvelteKit in a Vite configuration?",
    "options": [
      "svelte() from svelte/compiler",
      "compile() from svelte/compiler",
      "kit() from @sveltejs/kit",
      "sveltekit() from @sveltejs/kit/vite"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit projects normally register sveltekit() in the Vite plugins array. That plugin wires up routing, compilation and development tooling.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Which script attribute enables TypeScript inside a Svelte component?",
    "options": [
      "lang=\"ts\"",
      "type=\"typescript\"",
      "ts={true}",
      "compiler=\"ts\""
    ],
    "correctIndex": 0,
    "explanation": "A script block with lang=\"ts\" is preprocessed as TypeScript. The svelte-check tool checks component types.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Which helper renders a component in a typical Svelte unit test?",
    "options": [
      "mountComponent",
      "render",
      "createRoot",
      "compileComponent"
    ],
    "correctIndex": 1,
    "explanation": "Testing Library exposes render for mounting a component into a test DOM. Queries such as getByRole then inspect the rendered output.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Which capability is most useful in Svelte DevTools while debugging?",
    "options": [
      "Minifying production CSS",
      "Inspecting the component tree and current state",
      "Generating route types",
      "Compiling components on a server"
    ],
    "correctIndex": 1,
    "explanation": "Svelte DevTools shows the component hierarchy and lets developers inspect reactive values. SvelteKit also documents browser debugging workflows.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Which markup is most likely to produce a Svelte accessibility warning?",
    "options": [
      "<button type=\"button\">Save</button>",
      "<label for=\"name\">Name</label>",
      "<img src=\"cat.png\">",
      "<input id=\"name\">"
    ],
    "correctIndex": 2,
    "explanation": "Images need meaningful alternative text, so a missing alt attribute triggers an a11y warning. Svelte reports accessibility issues at compile time.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "What does data-sveltekit-preload-data=\"hover\" encourage SvelteKit to do?",
    "options": [
      "Preload a link code and data on hover",
      "Disable client side navigation",
      "Prefetch only images",
      "Force a full document reload"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit can preload the code and data for a link when the user hovers. This reduces perceived navigation latency.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "sveltekit"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Which adapter emits a fully static site from SvelteKit?",
    "options": [
      "adapter-node",
      "adapter-auto",
      "adapter-static",
      "adapter-vercel"
    ],
    "correctIndex": 2,
    "explanation": "adapter-static prerenders routes into static files. It requires the relevant routes to be prerenderable.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Which helper reads a store value once by subscribing and unsubscribing immediately?",
    "options": [
      "subscribeOnce",
      "read",
      "get",
      "snapshot"
    ],
    "correctIndex": 2,
    "explanation": "get subscribes to the store, captures the current value and unsubscribes. It is a convenience helper from svelte/store.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "When does the start function of a readable store run?",
    "options": [
      "At module evaluation time",
      "After every subscriber is removed",
      "On every set call",
      "When the first subscriber subscribes"
    ],
    "correctIndex": 3,
    "explanation": "The start function runs when the first subscriber subscribes. It may return a teardown function that runs when the last subscriber leaves.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Which derived store call watches two stores and combines their values?",
    "options": [
      "derived([a, b], ([$a, $b]) => $a + $b)",
      "derived(a, b)",
      "combine(a, b)",
      "writable([a, b])"
    ],
    "correctIndex": 0,
    "explanation": "The first argument to derived may be an array of stores. The callback receives the current value of each dependency in the same order.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Which Svelte function checks whether a context key exists without reading its value?",
    "options": [
      "getContext",
      "hasContext",
      "setContext",
      "readContext"
    ],
    "correctIndex": 1,
    "explanation": "hasContext returns a boolean for a given key. Like setContext and getContext, it must be called during component initialization.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "What does a function returned from $effect do?",
    "options": [
      "Defines the next effect dependency",
      "Cancels the component mount",
      "Cleans up the previous effect run",
      "Converts the effect into a derived value"
    ],
    "correctIndex": 2,
    "explanation": "An effect may return a cleanup function. Svelte calls it before the effect runs again and when the component is destroyed.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Which lifecycle hook runs immediately before a component is destroyed?",
    "options": [
      "onMount",
      "beforeUpdate",
      "afterUpdate",
      "onDestroy"
    ],
    "correctIndex": 3,
    "explanation": "onDestroy runs before teardown and can release timers or subscriptions. It also runs when the component is created for SSR, so browser only cleanup needs care.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Which SvelteKit file wraps every page under a route directory?",
    "options": [
      "+layout.svelte",
      "+page.js",
      "+error.svelte",
      "+app.html"
    ],
    "correctIndex": 0,
    "explanation": "A +layout.svelte file renders shared markup around its child routes. Layouts can be nested to scope shared UI to part of the route tree.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Which SvelteKit module can define server only load functions and form actions?",
    "options": [
      "+page.js",
      "+layout.js",
      "+page.server.js",
      "+server.js"
    ],
    "correctIndex": 2,
    "explanation": "A +page.server.js module runs only on the server. It can use secrets and database access and can export actions for forms.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "What does the paragraph show after one click?\n\n```\n<script>\n  let n = $state(4);\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>\n```",
    "options": [
      "4",
      "5",
      "{n}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The click handler increments reactive state from 4 to 5. The paragraph reflects the new value.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "What is rendered in the paragraph?\n\n```\n<script>\n  let n = $state(3);\n  let doubled = $derived(n * 2);\n</script>\n<p>{doubled}</p>\n```",
    "options": [
      "6",
      "3",
      "n * 2",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "$derived evaluates n * 2 with n equal to 3. The paragraph renders 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "What is logged on mount and after one click?\n\n```\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n<button onclick={() => n = 1}>Set</button>\n```",
    "options": [
      "1 then 0",
      "0 then 1",
      "0 only",
      "Nothing in the browser"
    ],
    "correctIndex": 1,
    "explanation": "The effect runs once after mount with 0. Changing n to 1 schedules another run that logs 1.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "What does <Card name=\"Ada\" /> render?\n<!-- Card.svelte -->\n\n```\n<script>\n  let { name } = $props();\n</script>\n<p>{name}</p>\n```",
    "options": [
      "{name}",
      "undefined",
      "Ada",
      "name"
    ],
    "correctIndex": 2,
    "explanation": "$props returns the prop object, and destructuring reads name. The passed value Ada is rendered in the paragraph.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "What happens when this form is submitted?\n\n```\n<script>\n  let done = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); done = true; }}>\n  <button>Send</button>\n</form>\n```",
    "options": [
      "The browser navigates away",
      "The default is prevented and done becomes true",
      "A compile error occurs",
      "The handler runs twice"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault stops the browser navigation. The handler then sets done to true.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "What does the paragraph show after Mango is selected?\n\n```\n<script>\n  let flavor = $state(\"vanilla\");\n</script>\n<select bind:value={flavor}>\n  <option value=\"vanilla\">Vanilla</option>\n  <option value=\"mango\">Mango</option>\n  <option value=\"mint\">Mint</option>\n</select>\n<p>{flavor}</p>\n```",
    "options": [
      "vanilla",
      "Vanilla",
      "{flavor}",
      "mango"
    ],
    "correctIndex": 3,
    "explanation": "Selecting Mango writes the option value mango into flavor through bind:value. The paragraph renders that bound value, not the label text.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "What is rendered initially?\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}\n```",
    "options": [
      "Guest",
      "Welcome",
      "Both paragraphs",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "The if condition is false, so the else branch renders Guest. Only one branch of an if chain is rendered.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "What does this render after the button click?\n\n```\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n<button onclick={() => items = [\"b\", \"a\"]}>Flip</button>\n{#each items as item (item)}<p>{item}</p>{/each}\n```",
    "options": [
      "a then b",
      "Nothing",
      "b then a",
      "Two empty items"
    ],
    "correctIndex": 2,
    "explanation": "The click replaces the array with b followed by a. The keyed each block renders items in that order.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "What does this snippet render?\n\n```\n{#snippet label(text)}\n  <b>{text}</b>\n{/snippet}\n{@render label(\"Go\")}\n```",
    "options": [
      "<b>Go</b>",
      "<b>text</b>",
      "{@render label(\"Go\")}",
      "A compile error"
    ],
    "correctIndex": 0,
    "explanation": "The snippet receives Go as its text parameter. Rendering the snippet produces a bold element containing Go.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "What does this script log?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(2);\n  n.subscribe((v) => console.log(v));\n  n.set(5);\n</script>\n```",
    "options": [
      "5 only",
      "2 then 5",
      "Nothing",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "Subscribing immediately delivers the current value 2. Calling set then notifies the subscriber with 5.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "What does this script log?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const label = readable(\"ready\", () => {});\n  label.subscribe((v) => console.log(v));\n</script>\n```",
    "options": [
      "Nothing",
      "ready twice",
      "ready",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "A readable store delivers its current value when subscribed. The subscriber therefore logs ready once.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "What does this script log?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const squared = derived(n, ($n) => $n * $n);\n  squared.subscribe((v) => console.log(v));\n  n.set(3);\n</script>\n```",
    "options": [
      "4 only",
      "4 then 9",
      "9 only",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The derived store starts at 4 and notifies its subscriber. Setting the source to 3 recomputes and logs 9.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "What does Child render?\n<!-- Parent.svelte -->\n\n```\n<script>import { setContext } from \"svelte\"; setContext(\"theme\", \"dark\");</script>\n<Child />\n<!-- Child.svelte -->\n<script>import { getContext } from \"svelte\"; const theme = getContext(\"theme\");</script>\n<p>{theme}</p>\n```",
    "options": [
      "undefined",
      "{theme}",
      "light",
      "dark"
    ],
    "correctIndex": 3,
    "explanation": "The parent sets the theme context during initialization. The child reads the same key and renders dark.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "When does the log appear?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n<p>Ready</p>\n```",
    "options": [
      "On the server and in the browser",
      "Only in the browser after mount",
      "At compile time",
      "Never"
    ],
    "correctIndex": 1,
    "explanation": "onMount runs only in the browser after the component mounts. It does not run during server side rendering.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "What is logged when the div is mounted and then unmounted?\n\n```\n<script>\n  function ping(node) {\n    console.log(\"action\");\n    return { destroy() { console.log(\"gone\"); } };\n  }\n</script>\n<div use:ping></div>\n```",
    "options": [
      "action then gone",
      "gone only",
      "action only",
      "Neither"
    ],
    "correctIndex": 0,
    "explanation": "The action body runs when the element is mounted. Its destroy hook runs when the element is removed.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "What happens when Hide is clicked?\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n<button onclick={() => visible = false}>Hide</button>\n{#if visible}<p transition:fade>Bye</p>{/if}\n```",
    "options": [
      "The element is removed instantly",
      "The element fades out before removal",
      "The element is hidden with CSS",
      "A compile error occurs"
    ],
    "correctIndex": 1,
    "explanation": "transition:fade applies an outro when the block is removed. Svelte keeps the element in the DOM until the fade completes.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "What happens when Swap is clicked?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([{ id: 1 }, { id: 2 }]);\n  function swap() { items = items.slice().reverse(); }\n</script>\n<button onclick={swap}>Swap</button>\n{#each items as item (item.id)}\n  <p animate:flip>{item.id}</p>\n{/each}\n```",
    "options": [
      "A compile error occurs",
      "Nothing moves",
      "The keyed paragraphs animate to their new positions",
      "Only the first item remains"
    ],
    "correctIndex": 2,
    "explanation": "The each block is keyed, so flip can match elements after the reorder. It animates the paragraphs to their new positions.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Which URL renders this component?\n<!-- src/routes/about/+page.svelte -->\n\n```\n<h1>About</h1>\n```",
    "options": [
      "/src/routes/about",
      "/pages/about",
      "Nothing until a load file exists",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit maps the routes directory structure to URLs. A +page.svelte under about is rendered for /about.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "What is rendered at /blog/hello?\n<!-- src/routes/blog/[slug]/+page.js -->\n\n```\nexport const load = ({ params }) => ({ slug: params.slug });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<p>{data.slug}</p>\n```",
    "options": [
      "slug",
      "hello",
      "/blog/hello",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The dynamic segment value hello is available as params.slug in the load function. The returned data prop renders hello.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "What does the page render?\n<!-- +page.js -->\n\n```\nexport const load = () => ({ title: \"News\" });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<h1>{data.title}</h1>\n```",
    "options": [
      "title",
      "undefined",
      "{data.title}",
      "News"
    ],
    "correctIndex": 3,
    "explanation": "The load function returns title in its data object. The page receives that object as data and renders News.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "What happens on form submission?\n\n```\n<script>\n  import { enhance } from \"$app/forms\";\n</script>\n<form method=\"POST\" use:enhance>\n  <button>Save</button>\n</form>\n```",
    "options": [
      "A full navigation always occurs",
      "The submission is enhanced without a full reload",
      "A compile error occurs",
      "The method becomes GET"
    ],
    "correctIndex": 1,
    "explanation": "The enhance action intercepts the POST and submits it through SvelteKit form actions. The page does not fully reload.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "What does the server send for this page?\n<!-- +page.js -->\n\n```\nexport const ssr = false;\n<!-- +page.svelte -->\n<script>\n  let text = $state(\"client\");\n</script>\n<p>{text}</p>\n```",
    "options": [
      "HTML containing client",
      "No page component markup on the server",
      "A compile error",
      "HTML containing the word text"
    ],
    "correctIndex": 1,
    "explanation": "With ssr set to false, the page component is not rendered on the server. Its markup is created in the browser.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "What does js.code contain?\n\n```\n<script>\n  import { compile } from \"svelte/compiler\";\n  const { js } = compile(\"<p>Hi</p>\", { generate: \"client\" });\n</script>\n```",
    "options": [
      "The original markup",
      "Only the parsed AST",
      "A compiled JavaScript module",
      "Only the component CSS"
    ],
    "correctIndex": 2,
    "explanation": "compile returns a js object with generated JavaScript in its code property. CSS output is returned separately.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Which plugin array starts this SvelteKit app correctly?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });\n```",
    "options": [
      "plugins: [svelte()]",
      "No plugin is needed",
      "plugins: [compile()]",
      "plugins: [sveltekit()]"
    ],
    "correctIndex": 3,
    "explanation": "The sveltekit plugin from @sveltejs/kit/vite provides the required SvelteKit build integration. The shown configuration is correct.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "What does svelte-check report for <Child />?\n<!-- Child.svelte -->\n\n```\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n<p>{count}</p>\n```",
    "options": [
      "No error",
      "Missing required prop count",
      "count must be a string",
      "The interface syntax is invalid"
    ],
    "correctIndex": 1,
    "explanation": "The Props interface requires count, but the parent supplies no prop. svelte-check reports the missing required prop.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "After render and one click, what is button.textContent?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>Count {n}</button>\n```",
    "options": [
      "Count 0",
      "Count 1",
      "1",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "The initial button text is Count 0. Clicking increments n, so reactive markup updates it to Count 1.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Which DevTools view best inspects visible after a click?\n\n```\n<script>\n  let visible = $state(false);\n</script>\n<button onclick={() => visible = !visible}>Toggle</button>\n{#if visible}<p>Open</p>{/if}\n```",
    "options": [
      "Network requests",
      "The component tree and state",
      "A CSS grid overlay",
      "The bundle analyzer"
    ],
    "correctIndex": 1,
    "explanation": "Svelte DevTools can show the component hierarchy and current reactive values. That makes it suitable for inspecting visible after interaction.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Which compile warning is most likely?\n\n```\n<img src=\"cat.png\">\n<button onclick={() => {}}>Save</button>\n```",
    "options": [
      "The image has no alt attribute",
      "The button needs a class",
      "The image needs an id",
      "There are no warnings"
    ],
    "correctIndex": 0,
    "explanation": "Svelte warns about missing alternative text on images. Meaningful alt text is part of accessible markup.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "What does this link ask SvelteKit to do?\n\n```\n<a href=\"/docs\" data-sveltekit-preload-data=\"hover\">Docs</a>\n```",
    "options": [
      "Preload code and data on hover",
      "Force a full page reload",
      "Prefetch images only",
      "Disable client side routing"
    ],
    "correctIndex": 0,
    "explanation": "The preload data attribute tells SvelteKit to load the target route code and data when the user hovers. This speeds up the later navigation.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "sveltekit"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "What kind of deployment does this config target?\n\n```\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// +layout.js\nexport const prerender = true;\n```",
    "options": [
      "Static files",
      "A Node server only",
      "No build output",
      "Dynamic server rendering only"
    ],
    "correctIndex": 0,
    "explanation": "adapter-static writes prerendered pages as static files. The prerender setting makes routes eligible for that output.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "What happens when this component is compiled?\n\n```\n<script>\n  let n = $state(0);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
    "options": [
      "It compiles with no output",
      "It emits only a warning",
      "It is a compile error in runes mode",
      "doubled stays 0"
    ],
    "correctIndex": 2,
    "explanation": "Using $state puts the component in runes mode. Legacy reactive statements are not allowed there, so compilation fails.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "What is shown after Mutate is clicked?\n\n```\n<script>\n  let user = $state.raw({ name: \"Ada\" });\n</script>\n<button onclick={() => user.name = \"Grace\"}>Mutate</button>\n<p>{user.name}</p>\n```",
    "options": [
      "Grace",
      "Ada",
      "A compile error",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "$state.raw does not proxy nested properties, so the mutation is not tracked. Reassigning user would trigger an update.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "What is plain?\n\n```\n<script>\n  let user = $state({ name: \"Ada\" });\n  const plain = $state.snapshot(user);\n</script>\n<p>{plain.name}</p>\n```",
    "options": [
      "A reactive proxy",
      "A plain object containing Ada",
      "A store",
      "A compile error"
    ],
    "correctIndex": 1,
    "explanation": "$state.snapshot removes reactivity from the value and returns a plain snapshot. The paragraph renders Ada.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "What is rendered initially?\n\n```\n<script>\n  let n = $state(2);\n  let result = $derived.by(() => {\n    const values = [];\n    for (let i = 0; i < n; i++) values.push(i);\n    return values;\n  });\n</script>\n<p>{result.join(\",\")}</p>\n```",
    "options": [
      "0,1",
      "0,1,2",
      "An empty string",
      "A compile error"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by builds an array from 0 up to n minus 1. With n equal to 2 the joined output is 0,1.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "What is logged after mount and one click?\n\n```\n<script>\n  let id = $state(1);\n  $effect(() => {\n    console.log(\"watch\", id);\n    return () => console.log(\"cleanup\", id);\n  });\n</script>\n<button onclick={() => id = 2}>Next</button>\n```",
    "options": [
      "watch 1, watch 2",
      "cleanup 1, watch 2",
      "watch 1, cleanup 1, watch 2",
      "watch 2 only"
    ],
    "correctIndex": 2,
    "explanation": "The first run logs watch 1. Before reacting to 2, Svelte runs cleanup 1, then the new effect logs watch 2.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "When does the log run?\n\n```\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(\"pre\", n));\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>\n```",
    "options": [
      "Before the DOM is updated",
      "Only after the DOM is updated",
      "Only on the server",
      "Never"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre runs before Svelte applies state changes to the DOM. A standard $effect runs after the DOM update.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "What is the text in server HTML and after hydration?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let text = $state(\"server\");\n  onMount(() => text = \"browser\");\n</script>\n<p>{text}</p>\n```",
    "options": [
      "browser then browser",
      "server then server",
      "server then browser",
      "Nothing then browser"
    ],
    "correctIndex": 2,
    "explanation": "Server rendering uses the initial value server. onMount changes the value to browser after client hydration.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "What is logged initially and after Change is clicked?\n\n```\n<script>\n  function mark(node, value) {\n    console.log(value);\n    return { update(next) { console.log(next); } };\n  }\n  let label = $state(\"a\");\n</script>\n<div use:mark={label}></div>\n<button onclick={() => label = \"b\"}>Change</button>\n```",
    "options": [
      "a only",
      "a then b",
      "b only",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "Actions receive the initial parameter when mounted. Changing the parameter calls update with the new value.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "What happens when Show is clicked?\n\n```\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly>Hello</p>{/if}\n```",
    "options": [
      "The paragraph flies in",
      "The paragraph flies out",
      "A compile error occurs",
      "The paragraph appears with no animation"
    ],
    "correctIndex": 0,
    "explanation": "The in: directive applies an intro transition when the element enters. The fly transition animates that entrance.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "What happens when Close is clicked?\n\n```\n<script>\n  import { slide } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p out:slide>Panel</p>{/if}\n```",
    "options": [
      "The paragraph stays forever",
      "The paragraph slides out then is removed",
      "The paragraph slides in",
      "A compile error occurs"
    ],
    "correctIndex": 1,
    "explanation": "out:slide applies an outro when the block is removed. The paragraph remains during the animation and is then removed.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "What is the compile result?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item}\n  <p animate:flip>{item}</p>\n{/each}\n```",
    "options": [
      "It compiles and animates on mount",
      "It errors because the each block is not keyed",
      "The directive is ignored",
      "Only a warning is emitted"
    ],
    "correctIndex": 1,
    "explanation": "Animations require a keyed each block with the animated element as a direct child. This each block has no key.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "What is the paragraph when no parent sets this context?\n\n```\n<script>\n  import { getContext } from \"svelte\";\n  const theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>\n```",
    "options": [
      "undefined",
      "A runtime error",
      "light",
      "A compile error"
    ],
    "correctIndex": 0,
    "explanation": "getContext returns undefined when no ancestor set the key. The call is valid because it happens during component initialization.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "What is rendered after Set is clicked?\n\n```\n<script>\n  import { writable, fromStore } from \"svelte/store\";\n  const source = writable(1);\n  const count = fromStore(source);\n</script>\n<button onclick={() => source.set(2)}>Set</button>\n<p>{count.current}</p>\n```",
    "options": [
      "1 then 2",
      "1 only",
      "2 only",
      "A compile error"
    ],
    "correctIndex": 0,
    "explanation": "fromStore exposes the current store value through a reactive current property. Updating the source store changes the rendered value.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "state-runes"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "What does this log?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(4);\n  n.update((v) => v + 1);\n  n.subscribe((v) => console.log(v));\n</script>\n```",
    "options": [
      "4",
      "6",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update passes 4 to the callback and stores the returned 5. Subscribing afterward immediately logs 5.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "What does this script log?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const value = readable(0, () => {\n    console.log(\"start\");\n    return () => console.log(\"stop\");\n  });\n  const unsub = value.subscribe(() => {});\n  unsub();\n</script>\n```",
    "options": [
      "stop then start",
      "start only",
      "start then stop",
      "Nothing"
    ],
    "correctIndex": 2,
    "explanation": "The first subscription starts the readable store and logs start. Unsubscribing the last subscriber runs the teardown and logs stop.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "What is logged?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n  total.subscribe((v) => console.log(v));\n</script>\n```",
    "options": [
      "12",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "The derived callback receives both source values and adds them. Subscribing logs the computed total 3.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Which routes receive this markup?\n<!-- src/routes/+layout.svelte -->\n\n```\n<script>\n  let { children } = $props();\n</script>\n<nav>Nav</nav>\n{@render children()}\n```",
    "options": [
      "Only the index route",
      "All child routes under src/routes",
      "Only server routes",
      "No routes"
    ],
    "correctIndex": 1,
    "explanation": "A root layout wraps pages in its directory and all nested routes. The children snippet renders the matched child route.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Which URL renders this page?\n<!-- src/routes/(admin)/settings/+page.svelte -->\n\n```\n<h1>Settings</h1>\n```",
    "options": [
      "/(admin)/settings",
      "/admin/settings",
      "No URL because of the parentheses",
      "/settings"
    ],
    "correctIndex": 3,
    "explanation": "Parenthesized route groups organize files without adding a path segment. The page is available at /settings.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "What happens during server rendering?\n<!-- +page.server.js -->\n\n```\nexport const load = () => {\n  const width = window.innerWidth;\n  return { width };\n};\n```",
    "options": [
      "It works and returns zero",
      "It fails because window is unavailable on the server",
      "SvelteKit replaces window with document",
      "A compile error occurs"
    ],
    "correctIndex": 1,
    "explanation": "Server load functions run in Node, where window does not exist. Browser only APIs must be used in universal load code guarded for the browser.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Which form action runs on submit?\n<!-- +page.svelte -->\n\n```\n<form method=\"POST\" action=\"?/save\">\n  <button>Save</button>\n</form>\n<!-- +page.server.js -->\nexport const actions = { save: () => ({ saved: true }) };\n```",
    "options": [
      "The default action",
      "The save action",
      "No action because the URL has a query",
      "A compile error"
    ],
    "correctIndex": 1,
    "explanation": "The action query selects the named save action on the page server module. SvelteKit invokes that action for the POST request.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Which Svelte 5 rune replaces export let for component props?",
    "options": [
      "$state",
      "$props",
      "$derived",
      "$bindable"
    ],
    "correctIndex": 1,
    "explanation": "In runes mode, let { ... } = $props() reads the props object. export let is the legacy alternative.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "runes"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "What does $bindable enable on a component prop?",
    "options": [
      "Read-only access",
      "Automatic derived values",
      "Two-way binding from the parent",
      "Server-only props"
    ],
    "correctIndex": 2,
    "explanation": "$bindable lets a parent use bind: with the prop. A default value can be supplied in the call.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Which rune computes a value with a multi-statement function body?",
    "options": [
      "$derived.by",
      "$state.raw",
      "$effect.pre",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by takes a function and recomputes its result when dependencies change. $derived is for a single expression.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "When does a $effect callback run in Svelte 5?",
    "options": [
      "During compilation",
      "Before the component script executes",
      "Only during server rendering",
      "After the DOM has been updated"
    ],
    "correctIndex": 3,
    "explanation": "Effects run after mount and after DOM updates from state changes. They do not run during SSR.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "What is the purpose of $effect.pre?",
    "options": [
      "Running effects only once",
      "Running before the DOM is updated",
      "Replacing $derived",
      "Disabling reactivity"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre runs before the DOM is updated, which is useful for reading layout before a change. Plain $effect runs after.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "How are the dependencies of a legacy reactive block such as $: { doubled = count * 2; } determined?",
    "options": [
      "Every variable declared in the component becomes a dependency",
      "Only the variable assigned inside the block is tracked as a dependency",
      "Variables referenced inside the block are tracked, and the block reruns when any of them changes",
      "Dependencies must be listed explicitly after the block"
    ],
    "correctIndex": 2,
    "explanation": "In legacy mode the compiler tracks the reactive variables referenced by a $: block. When one of those values changes, the block reruns before its result is rendered.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Which file contains a page-specific server load function in SvelteKit?",
    "options": [
      "+page.server.js",
      "+page.js",
      "+layout.js",
      "+server.js"
    ],
    "correctIndex": 0,
    "explanation": "+page.server.js exports a load function that runs only on the server. +page.js load is universal.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "What kind of data can a SvelteKit server load function return?",
    "options": [
      "Only strings",
      "Only numbers",
      "Functions and classes",
      "Serializable data"
    ],
    "correctIndex": 3,
    "explanation": "Server load results must be serializable because they travel to the browser. Promises may be streamed as a special case.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Where are named SvelteKit form actions defined?",
    "options": [
      "+page.svelte",
      "+page.server.js",
      "+layout.js",
      "hooks.server.js"
    ],
    "correctIndex": 1,
    "explanation": "Named actions are exported from +page.server.js and targeted with action=\"?/name\".",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "What does use:enhance add to a SvelteKit form?",
    "options": [
      "Server-side validation",
      "Automatic CSRF tokens",
      "Client-side submission without a full reload",
      "Static prerendering"
    ],
    "correctIndex": 2,
    "explanation": "use:enhance intercepts submission and applies the action result without a full navigation. The native form still works when a user doesn't have JavaScript.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Which export disables client-side rendering in SvelteKit?",
    "options": [
      "export const ssr = false",
      "export const prerender = false",
      "export const ssr = true",
      "export const csr = false"
    ],
    "correctIndex": 3,
    "explanation": "csr = false prevents client hydration and JavaScript for the page. ssr controls server HTML generation.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Which page option prerenders a route at build time?",
    "options": [
      "export const prerender = true",
      "export const ssr = false",
      "export const csr = true",
      "export const trailingSlash = \"always\""
    ],
    "correctIndex": 0,
    "explanation": "prerender = true makes SvelteKit generate static HTML for the route during build.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Which function from svelte/compiler converts component source into JavaScript?",
    "options": [
      "parse",
      "preprocess",
      "compile",
      "walk"
    ],
    "correctIndex": 2,
    "explanation": "compile returns an object with js.code, css and warnings. parse only produces an AST.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What does generate: \"server\" do in a compile call?",
    "options": [
      "Emits browser DOM code",
      "Emits SSR-ready code",
      "Skips compilation",
      "Generates CSS only"
    ],
    "correctIndex": 1,
    "explanation": "The generate option selects client (default), server or false. Server output is used for server-side rendering.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Which module provides the Vite plugin for a SvelteKit project?",
    "options": [
      "svelte-loader",
      "vite-plugin-svelte",
      "@sveltejs/vite-plugin-svelte-kit",
      "@sveltejs/kit/vite"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit integrates with Vite through the @sveltejs/kit/vite plugin. It wraps the underlying Svelte Vite plugin.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Which official adapter produces a purely static site?",
    "options": [
      "@sveltejs/adapter-static",
      "@sveltejs/adapter-node",
      "@sveltejs/adapter-vercel",
      "@sveltejs/adapter-bun"
    ],
    "correctIndex": 0,
    "explanation": "adapter-static generates static files for hosts that only serve assets. Routes must be prerenderable or use a fallback.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Which test runner is recommended by the Svelte docs for Vite projects?",
    "options": [
      "Jest",
      "Mocha",
      "Vitest",
      "QUnit"
    ],
    "correctIndex": 2,
    "explanation": "The testing guide recommends Vitest for Vite-based projects. Playwright or Cypress are suggested for end-to-end tests.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Which Svelte 5 API mounts a component inside a unit test?",
    "options": [
      "new Component()",
      "mount(Component, { target })",
      "renderComponent()",
      "createComponent()"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 exports mount from the svelte package. It accepts the component and options including a target element.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Which VS Code command starts a debugger-enabled terminal for SvelteKit?",
    "options": [
      "Terminal: New Terminal",
      "Tasks: Run Task",
      "Debug: Start Debugging",
      "Debug: JavaScript Debug Terminal"
    ],
    "correctIndex": 3,
    "explanation": "The JavaScript Debug Terminal runs npm run dev with breakpoints in client or server code. It is opened from the command palette.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "What does the SvelteKit live region announce after client-side navigation?",
    "options": [
      "The new page title",
      "The full HTML body",
      "The load function name",
      "The route parameters"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit reads the new <title> for its live region. Each page should have a unique descriptive title.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "After a client-side navigation, which element does SvelteKit focus by default?",
    "options": [
      "The first link",
      "The <main> element",
      "The <body> element",
      "The previously focused element"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit focuses <body> to mimic a full page load. An element with autofocus takes precedence.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Which SvelteKit feature eagerly loads code and data for a possible navigation?",
    "options": [
      "Asset hashing",
      "Link preloading",
      "Request coalescing",
      "Server-Timing headers"
    ],
    "correctIndex": 1,
    "explanation": "Link options can preload the code and data a navigation needs. New apps enable it on the body element.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "What is a waterfall in the context of SvelteKit performance?",
    "options": [
      "A CSS animation",
      "A failed prerender",
      "A custom adapter",
      "A sequence of dependent requests"
    ],
    "correctIndex": 3,
    "explanation": "A waterfall is a chain of sequential requests where each depends on the previous response. Preloading and server load functions help avoid it.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Which compiler warning is raised for a clickable div without keyboard support?",
    "options": [
      "a11y-no-noninteractive-element-interactions",
      "css-unused-selector",
      "state_referenced_locally",
      "a11y-missing-alt"
    ],
    "correctIndex": 0,
    "explanation": "Svelte checks accessibility at compile time and flags non-interactive elements with interaction handlers. Prefer a button or add roles and keyboard handlers.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Which attribute enables TypeScript in a Svelte component script?",
    "options": [
      "type=\"typescript\"",
      "language=\"ts\"",
      "lang=\"ts\"",
      "ts"
    ],
    "correctIndex": 2,
    "explanation": "<script lang=\"ts\"> marks the script for TypeScript processing. svelte-check validates the result.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Which command reports type and accessibility diagnostics inside .svelte files?",
    "options": [
      "tsc --noEmit",
      "svelte-check",
      "svelte-build",
      "npm run lint"
    ],
    "correctIndex": 1,
    "explanation": "svelte-check analyses Svelte components for TypeScript and accessibility issues. It complements tsc for plain TS files.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "accessibility"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Which SvelteKit hook can set the page language per request in app.html?",
    "options": [
      "handleError",
      "reroute",
      "load",
      "handle"
    ],
    "correctIndex": 3,
    "explanation": "The handle hook can use transformPageChunk to replace a placeholder in app.html. That allows a language attribute based on the request.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "sveltekit"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "What does fail(400, data) do in a SvelteKit form action?",
    "options": [
      "Returns data with a 400 status",
      "Throws a 500 error",
      "Redirects to another page",
      "Stops client JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "fail returns validation data with a non-2xx status so the form can display errors. It does not unwind the stack like an exception.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Which SvelteKit function redirects from a load function or action?",
    "options": [
      "error",
      "goto",
      "redirect",
      "invalidate"
    ],
    "correctIndex": 2,
    "explanation": "redirect throws a redirect response that SvelteKit handles. error similarly throws an HTTP error.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Which pair of functions passes values down the component tree without props?",
    "options": [
      "createEventDispatcher / on",
      "setContext / getContext",
      "mount / unmount",
      "goto / invalidate"
    ],
    "correctIndex": 1,
    "explanation": "setContext stores a value for descendants and getContext retrieves it. Context is set during component initialization.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "What does the subscribe method of a Svelte store return?",
    "options": [
      "The current value",
      "A derived store",
      "A Promise",
      "An unsubscribe function"
    ],
    "correctIndex": 3,
    "explanation": "subscribe immediately calls the callback with the current value and returns an unsubscribe function. The $store syntax uses this under the hood.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Which prefix auto-subscribes to a store in a Svelte component?",
    "options": [
      "$",
      "#",
      "@",
      "&"
    ],
    "correctIndex": 0,
    "explanation": "A store referenced as $store is automatically subscribed and unsubscribed by the compiler. It works for top-level store variables.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Which store helper builds a value from other stores?",
    "options": [
      "writable",
      "readable",
      "derived",
      "get"
    ],
    "correctIndex": 2,
    "explanation": "derived combines stores and maps their values. It returns a readable store that updates when sources change.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Which legacy directive forwards a DOM event from a child to its parent?",
    "options": [
      "onclick",
      "on:click",
      "createEventDispatcher",
      "dispatchEvent"
    ],
    "correctIndex": 1,
    "explanation": "In legacy mode, on:click without a handler forwards the event to the parent. Svelte 5 replaces it with callback props.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Which legacy modifier prevents the default action of an event?",
    "options": [
      "|stopPropagation",
      "|once",
      "|passive",
      "|preventDefault"
    ],
    "correctIndex": 3,
    "explanation": "on:submit|preventDefault calls preventDefault on the event. Modifiers can be chained in legacy syntax.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Which Svelte 5 syntax attaches a click handler?",
    "options": [
      "onclick={fn}",
      "on:click={fn}",
      "click={fn}",
      "@click={fn}"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 uses event attributes such as onclick. Legacy on: directives still work but are deprecated.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Which attribute creates a two-way binding for a text input?",
    "options": [
      "value={text}",
      "on:input",
      "bind:value",
      "use:value"
    ],
    "correctIndex": 2,
    "explanation": "bind:value keeps a variable in sync with the input value. Svelte adds the event listener automatically.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "How does markup inside {#if} differ from identical markup hidden with CSS display: none?",
    "options": [
      "Both keep the markup in the DOM; {#if} only changes its styling",
      "{#if} removes the markup from the DOM when the condition is false, while display:none keeps it in the DOM but invisible",
      "Display:none removes the markup from the DOM, while {#if} only hides it visually",
      "Neither approach changes the DOM; both only affect styling"
    ],
    "correctIndex": 1,
    "explanation": "An if block creates its content only while the condition is truthy and destroys it when the condition becomes false. CSS hiding leaves the elements mounted but not displayed.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "In an each block, what is the purpose of a key?",
    "options": [
      "Sorting the items",
      "Limiting item count",
      "Applying CSS classes",
      "Identifying items across updates"
    ],
    "correctIndex": 3,
    "explanation": "A key tells Svelte which item is which when the list changes, so nodes can be moved instead of recreated.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Which Svelte 5 feature provides named reusable markup blocks?",
    "options": [
      "Snippets",
      "Actions",
      "Transitions",
      "Stores"
    ],
    "correctIndex": 0,
    "explanation": "Snippets declared with {#snippet name()} render with {@render name()}. They replace legacy slots in runes mode.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "How is CSS scoped to a single Svelte component?",
    "options": [
      "By using :global",
      "By adding a module attribute",
      "Svelte scopes selectors automatically",
      "By importing a CSS file"
    ],
    "correctIndex": 2,
    "explanation": "Svelte adds a generated class and rewrites selectors so styles apply only in the component. :global opts out.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Which directory contains +page.svelte route files in SvelteKit?",
    "options": [
      "src/lib",
      "src/routes",
      "static",
      "src/app.html"
    ],
    "correctIndex": 1,
    "explanation": "src/routes maps files to URL paths. +page.svelte renders the UI for that route.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Which Svelte lifecycle function runs after the component is first mounted?",
    "options": [
      "onDestroy",
      "beforeUpdate",
      "afterUpdate",
      "onMount"
    ],
    "correctIndex": 3,
    "explanation": "onMount registers a callback that runs when the component is added to the DOM. It does not run during server rendering.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "What is a Svelte action used with use:?",
    "options": [
      "A function receiving the DOM node",
      "A CSS class",
      "A component prop",
      "A store prefix"
    ],
    "correctIndex": 0,
    "explanation": "An action is a function called with the DOM node on mount. It may return update and destroy handlers.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Which directive applies an in/out transition to an element?",
    "options": [
      "animate:fade",
      "use:fade",
      "transition:fade",
      "bind:fade"
    ],
    "correctIndex": 2,
    "explanation": "transition: applies a transition when an element enters or leaves the DOM. animate: is for reordering keyed lists.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Which directive animates reordering of keyed each items?",
    "options": [
      "transition:",
      "animate:",
      "use:",
      "class:"
    ],
    "correctIndex": 1,
    "explanation": "animate: works only on an element that is the immediate child of a keyed each block. It animates position changes.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Which Svelte tag pauses execution in the debugger when a value changes?",
    "options": [
      "@debug",
      "@console",
      "#debug",
      "{@debug}"
    ],
    "correctIndex": 3,
    "explanation": "The {@debug value} tag acts like a debugger statement whenever the value changes. It is intended for development.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Starting Vite with NODE_OPTIONS=\"--inspect\" enables what?",
    "options": [
      "Debugging Node.js in Chrome DevTools",
      "Static prerendering",
      "Type checking",
      "CSS minification"
    ],
    "correctIndex": 0,
    "explanation": "The --inspect flag lets Chrome or Edge attach a dedicated Node.js debugger. Breakpoints can be set in server code.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Which tool is suggested to find the largest packages in a bundle?",
    "options": [
      "svelte-check",
      "adapter-static",
      "rollup-plugin-visualizer",
      "PageSpeed Insights"
    ],
    "correctIndex": 2,
    "explanation": "rollup-plugin-visualizer reports module sizes. PageSpeed Insights analyses a deployed site instead.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Which SvelteKit feature groups fetches from separate server load functions into one request?",
    "options": [
      "Code splitting",
      "Request coalescing",
      "File hashing",
      "Server-Timing headers"
    ],
    "correctIndex": 1,
    "explanation": "Request coalescing combines fetches made by separate server load functions into a single browser request. Parallel loading applies to universal load functions.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "What does the paragraph render?\n\n```\n<script>\n  let count = $state(2);\n  count += 3;\n</script>\n<p>{count}</p>\n```",
    "options": [
      "5",
      "2",
      "3",
      "{count}"
    ],
    "correctIndex": 0,
    "explanation": "The assignment updates reactive state before render, so the paragraph shows 5.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "template-syntax"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "What is shown in the paragraph?\n\n```\n<script>\n  let a = $state(4);\n  let b = $derived(a + 1);\n  a = 10;\n</script>\n<p>{b}</p>\n```",
    "options": [
      "5",
      "10",
      "11",
      "a + 1"
    ],
    "correctIndex": 2,
    "explanation": "$derived reads the current value of a, which is 10 after the assignment, so b is 11.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "What does this component do on mount?\n\n```\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n```",
    "options": [
      "Nothing is logged",
      "Logs 0 once after mount",
      "Logs 0 twice",
      "Logs undefined"
    ],
    "correctIndex": 1,
    "explanation": "The effect runs once after mount and logs the initial value. It reruns later when n changes.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "What does Child render when used as <Child />?\n<!-- Child.svelte -->\n\n```\n<script>\n  let { label = \"Guest\" } = $props();\n</script>\n<p>{label}</p>\n```",
    "options": [
      "undefined",
      "label",
      "Nothing",
      "Guest"
    ],
    "correctIndex": 3,
    "explanation": "Destructuring with a default gives the prop a fallback value when the parent passes nothing.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "What happens to the paragraph as the user types?\n\n```\n<script>\n  let text = $state(\"hi\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>\n```",
    "options": [
      "It starts as hi and tracks the input",
      "It stays empty",
      "It stays hi forever",
      "It is a compile error"
    ],
    "correctIndex": 0,
    "explanation": "bind:value keeps text in sync with the input element, and the paragraph reads the same reactive state.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Which paragraph is rendered?\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}\n  <p>Yes</p>\n{:else}\n  <p>No</p>\n{/if}\n```",
    "options": [
      "Yes",
      "Both",
      "No",
      "Nothing"
    ],
    "correctIndex": 2,
    "explanation": "ok is false, so the else branch renders the paragraph with No.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "What does this each block render?\n\n```\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}\n```",
    "options": [
      "1: a and 2: b",
      "0: a and 1: b",
      "a and b",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The optional index variable starts at zero, producing 0: a and 1: b.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "What is the initial rendered markup?\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>{n}</button>\n```",
    "options": [
      "<button>1</button>",
      "<button>n</button>",
      "Nothing",
      "<button>0</button>"
    ],
    "correctIndex": 3,
    "explanation": "The handler has not run yet, so the button initially shows the current state value 0.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "state-runes"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "What does the once modifier do here?\n\n```\n<script>\n  let n = 0;\n</script>\n<button on:click|once={() => n++}>{n}</button>\n```",
    "options": [
      "Runs the handler at most once",
      "Prevents the default action",
      "Stops propagation",
      "Causes a compile error"
    ],
    "correctIndex": 0,
    "explanation": "In legacy syntax, |once removes the listener after its first invocation.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "What does the paragraph show?\n\n```\n<script>\n  let x = 3;\n  $: y = x * 3;\n</script>\n<p>{y}</p>\n```",
    "options": [
      "3",
      "9 only after a click",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The legacy reactive statement runs with the initial value of x, assigning 9 to y.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "What happens when this component is compiled?\n\n```\n<script>\n  let x = $state(1);\n  $: y = x * 2;\n</script>\n```",
    "options": [
      "It renders 2",
      "It is a compile error in runes mode",
      "It logs a warning only",
      "It creates a store"
    ],
    "correctIndex": 1,
    "explanation": "Using $state enables runes mode, which disallows legacy reactive statements. Use $derived instead.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "What markup does this snippet produce?\n\n```\n{#snippet row(text)}\n  <li>{text}</li>\n{/snippet}\n<ul>{@render row(\"A\")}</ul>\n```",
    "options": [
      "<ul>{text}</ul>",
      "Nothing",
      "A compile error",
      "<ul><li>A</li></ul>"
    ],
    "correctIndex": 3,
    "explanation": "The snippet is rendered with the argument A, producing a list item inside the ul.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "What does the parent render?\n<!-- Child.svelte -->\n\n```\n<div><slot /></div>\n<!-- Parent.svelte -->\n<Child>Hello</Child>\n```",
    "options": [
      "<div>Hello</div>",
      "<div><slot /></div>",
      "<div></div>",
      "A compile error"
    ],
    "correctIndex": 0,
    "explanation": "Legacy slot content from the parent replaces the slot element inside the child.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "What does Svelte do with this style block?\n\n```\n<p class=\"note\">Hi</p>\n<style>\n  .note { color: red; }\n</style>\n```",
    "options": [
      "Applies red to every .note on the page",
      "Removes the style",
      "Adds a generated class so only this component is red",
      "Throws a compile error"
    ],
    "correctIndex": 2,
    "explanation": "Svelte rewrites the selector with a generated class so styles are scoped to this component.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "What does the paragraph show?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(1);\n</script>\n<p>{$n}</p>\n```",
    "options": [
      "$n",
      "1",
      "undefined",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The $ prefix auto-subscribes to the store and reads its current value of 1.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "What is rendered in the paragraph?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const d = derived(n, ($n) => $n * 5);\n</script>\n<p>{$d}</p>\n```",
    "options": [
      "2",
      "$n * 5",
      "undefined",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "derived maps the store value 2 through the callback, giving 10.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "What does Child render?\n\n```\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"theme\", \"dark\");\n</script>\n<Child />\n<script>\n  let theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>\n```",
    "options": [
      "dark",
      "theme",
      "undefined",
      "A compile error"
    ],
    "correctIndex": 0,
    "explanation": "setContext makes the value available to descendants, and getContext retrieves it in Child.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "When does the log appear?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n```",
    "options": [
      "During server rendering",
      "At compile time",
      "After the component mounts",
      "Never"
    ],
    "correctIndex": 2,
    "explanation": "onMount callbacks run only in the browser after the component is added to the DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "What does this action do?\n\n```\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />\n```",
    "options": [
      "Hides the input",
      "Focuses the input on mount",
      "Throws a compile error",
      "Binds the input value"
    ],
    "correctIndex": 1,
    "explanation": "An action receives the DOM node when it is mounted, so calling focus puts the cursor in the input.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "What happens when show becomes false?\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let show = $state(true);\n</script>\n{#if show}\n  <p transition:fade>Hi</p>\n{/if}\n```",
    "options": [
      "Nothing changes",
      "The page navigates",
      "A compile error occurs",
      "The paragraph fades out before removal"
    ],
    "correctIndex": 3,
    "explanation": "A transition on an element in an if block plays when it enters or leaves the DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "What does animate:flip do here?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let list = $state([1, 2]);\n</script>\n{#each list as n (n)}\n  <p animate:flip>{n}</p>\n{/each}\n```",
    "options": [
      "Animates position when keyed items reorder",
      "Fades items in",
      "Sorts the list alphabetically",
      "Causes a compile error"
    ],
    "correctIndex": 0,
    "explanation": "flip animates the movement of keyed each items when their order changes.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "What reaches +page.svelte at /items/42?\n\n```\n// +page.server.js\nexport function load({ params }) {\n  return { id: params.id };\n}\n```",
    "options": [
      "{ params }",
      "undefined",
      "{ id: \"42\" }",
      "A Promise"
    ],
    "correctIndex": 2,
    "explanation": "The server load result becomes page data, so id is the route parameter 42.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "What is the result of this load function?\n\n```\n// +page.server.js\nexport function load() {\n  return { fn: () => 1 };\n}\n```",
    "options": [
      "It renders 1",
      "An error because data must be serializable",
      "It is ignored",
      "It compiles with a warning"
    ],
    "correctIndex": 1,
    "explanation": "Server load data must be serializable to travel to the browser, so functions cannot be returned.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "What happens when the button is clicked?\n<!-- +page.svelte -->\n\n```\n<form method=\"POST\" action=\"?/save\" use:enhance>\n  <button>Save</button>\n</form>\n<!-- +page.server.js exports save -->\n```",
    "options": [
      "A full page reload",
      "No request is made",
      "A compile error occurs",
      "A client-side submission updates the page"
    ],
    "correctIndex": 3,
    "explanation": "use:enhance intercepts the POST and applies the action result without a full navigation.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "What does this form action return?\n\n```\n// +page.server.js\nexport async function save({ request }) {\n  const data = await request.formData();\n  return fail(400, { error: \"Missing\" });\n}\n```",
    "options": [
      "Validation data with status 400",
      "A 500 error",
      "A redirect to the home page",
      "A compile warning only"
    ],
    "correctIndex": 0,
    "explanation": "fail returns data plus a non-2xx status so the page can show the error message.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "What is sent to the browser?\n\n```\n// +page.js\nexport const ssr = false;\nexport const csr = true;\n```",
    "options": [
      "Fully rendered HTML from the server",
      "No HTML at all",
      "An empty shell that the browser renders",
      "Prerendered static HTML"
    ],
    "correctIndex": 2,
    "explanation": "With ssr disabled the server sends a shell and the browser renders the page using client JavaScript.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "What happens in the browser?\n\n```\n// +layout.js\nexport const csr = false;\n```",
    "options": [
      "No HTML is generated",
      "No client-side JavaScript hydrates the page",
      "The page is prerendered",
      "Hydration still occurs"
    ],
    "correctIndex": 1,
    "explanation": "csr = false prevents SvelteKit from loading client JavaScript for the page.",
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
      "code only",
      "ast only",
      "html only",
      "js, css, warnings, metadata"
    ],
    "correctIndex": 3,
    "explanation": "compile returns js, css, warnings and metadata regardless of the generate mode.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "What does the sveltekit plugin provide?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });\n```",
    "options": [
      "Svelte compilation and SvelteKit routing integration",
      "Type checking only",
      "A static site generator only",
      "CSS minification only"
    ],
    "correctIndex": 0,
    "explanation": "The plugin wires the Svelte compiler and SvelteKit runtime into Vite for dev and build.",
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
      "It runs without errors",
      "It is converted to a string",
      "svelte-check reports a type error",
      "It throws at runtime"
    ],
    "correctIndex": 2,
    "explanation": "TypeScript annotations in a lang=\"ts\" script are checked by svelte-check, which reports the string assignment.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "state-runes"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "What does flushSync do here?\n\n```\nimport { mount, flushSync } from \"svelte\";\nimport { expect, test } from \"vitest\";\nimport Counter from \"./Counter.svelte\";\ntest(\"counter\", () => {\n  const c = mount(Counter, { target: document.body });\n  document.querySelector(\"button\").click();\n  flushSync();\n});\n```",
    "options": [
      "Flushes the DOM to disk",
      "Runs pending Svelte updates synchronously",
      "Resets all stores",
      "Starts the dev server"
    ],
    "correctIndex": 1,
    "explanation": "Svelte batches updates in a microtask; flushSync applies them immediately so assertions can run.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "What does the test do?\n\n```\nimport { render, screen } from \"@testing-library/svelte\";\nimport userEvent from \"@testing-library/user-event\";\nimport { test } from \"vitest\";\ntest(\"click\", async () => {\n  const user = userEvent.setup();\n  render(Button);\n  await user.click(screen.getByRole(\"button\"));\n});\n```",
    "options": [
      "Checks TypeScript types",
      "Starts Playwright",
      "Prerenders the page",
      "Simulates a user click on the button"
    ],
    "correctIndex": 3,
    "explanation": "userEvent.setup creates a user that dispatches realistic events to the rendered component.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "What does this tag do?\n\n```\n<script>\n  let n = $state(1);\n</script>\n{@debug n}\n<p>{n}</p>\n```",
    "options": [
      "Pauses in the debugger when n changes",
      "Emits a compile warning",
      "Prints n into the paragraph",
      "Disables hydration"
    ],
    "correctIndex": 0,
    "explanation": "The {@debug} tag invokes the debugger whenever its argument changes, for development debugging.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "What does this command enable?\n\n```\nNODE_OPTIONS=\"--inspect\" npm run dev\n```",
    "options": [
      "Static prerendering",
      "Type checking",
      "Node.js debugging in Chrome DevTools",
      "CSS minification"
    ],
    "correctIndex": 2,
    "explanation": "The inspect flag opens a Node.js debugging port that Chrome or Edge devtools can attach to.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "What does SvelteKit use this title for?\n<!-- +page.svelte -->\n\n```\n<svelte:head>\n  <title>Inbox</title>\n</svelte:head>\n```",
    "options": [
      "CSS class generation",
      "Route announcements after navigation",
      "Adapter selection",
      "Load function naming"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit live region reads the page title after client-side navigation so screen readers know the page changed.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "routing"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "What does the compiler report?\n\n```\n<div onclick={() => count++}>Click</div>\n```",
    "options": [
      "A runtime TypeError",
      "A TypeScript error",
      "Nothing",
      "An accessibility warning"
    ],
    "correctIndex": 3,
    "explanation": "Svelte compile-time accessibility checks flag click handlers on non-interactive elements. Use a button instead.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Why set the lang attribute here?\n<!-- src/app.html -->\n\n```\n<html lang=\"en\">\n  <head>%sveltekit.head%</head>\n  <body>%sveltekit.body%</body>\n</html>\n```",
    "options": [
      "It helps assistive technology pronounce content correctly",
      "It enables prerendering",
      "It selects the adapter",
      "It changes routing"
    ],
    "correctIndex": 0,
    "explanation": "The document language tells screen readers which pronunciation rules to use.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "What happens with this load function?\n\n```\n// +page.server.js\nexport async function load() {\n  const slow = Promise.resolve(\"later\");\n  return { slow };\n}\n```",
    "options": [
      "The load function throws",
      "The page waits and shows later",
      "The data streams in after navigation",
      "The Promise is serialized as an object"
    ],
    "correctIndex": 2,
    "explanation": "Server load functions may return promises, whose resolved values stream into the page after navigation.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "```\nimport heavy from \"./heavy.js\";\n// heavy is only used inside an if block\n```\n\n// What improves the initial bundle size?",
    "options": [
      "Add more static imports",
      "Use a dynamic import() inside the if",
      "Disable ssr",
      "Switch to adapter-static"
    ],
    "correctIndex": 1,
    "explanation": "Static imports are bundled eagerly; dynamic import loads the module only when needed.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "What output is produced?\n\n```\n// vite.config.js\nexport default defineConfig({\n  plugins: [sveltekit({ adapter: adapterStatic() })]\n});\n```",
    "options": [
      "A Node server",
      "A Cloudflare Worker",
      "No output",
      "Static files for a static host"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static writes prerendered HTML and assets suitable for static hosting.",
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
      "Child renders with name Ada",
      "It throws because props are undeclared",
      "Nothing renders",
      "It creates a store"
    ],
    "correctIndex": 0,
    "explanation": "Attributes on a component are passed as props. Child can read name with $props().",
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
      "One span with 1,2",
      "A compile error",
      "Two spans with 1 and 2",
      "Empty output"
    ],
    "correctIndex": 2,
    "explanation": "An each block renders its body once per array item, producing two spans.",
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
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "Curly braces evaluate the JavaScript expression, so the text is Value: 6.",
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
    "explanation": "The loop computes 3 factorial, which is 6, and $derived.by caches the result.",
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
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "$state deeply proxies plain objects, so nested mutations are tracked and the paragraph shows Grace.",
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
      "Only the child updates",
      "A compile error occurs",
      "Parent and child stay in sync",
      "Only the parent updates"
    ],
    "correctIndex": 2,
    "explanation": "$bindable allows a parent to bind to the prop, so both share the same value.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "What renders at /blog/hello?\n\n```\n// src/routes/blog/[slug]/+page.svelte\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>{page.params.slug}</p>\n```",
    "options": [
      "[slug]",
      "hello",
      "/blog/hello",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The route parameter slug is read from the page state and equals hello for that URL.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "What happens on navigation?\n\n```\n// +page.server.js\nexport function load() {\n  error(404, \"Not found\");\n}\n```",
    "options": [
      "An empty page renders",
      "It redirects home",
      "A compile error occurs",
      "The error page renders with status 404"
    ],
    "correctIndex": 3,
    "explanation": "error throws an HTTP error that SvelteKit catches and renders through the error page.",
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
      "Renders 0 when no prop is passed",
      "A type error",
      "Renders undefined",
      "A compile error"
    ],
    "correctIndex": 0,
    "explanation": "The destructuring default supplies 0 when the optional prop is missing.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "What happens at build time?\n\n```\n// +layout.js\nexport const prerender = true;\n// adapter-static is configured\n```",
    "options": [
      "Each request is server-rendered",
      "The app becomes client-only",
      "Routes are generated as static HTML files",
      "A Node server is required"
    ],
    "correctIndex": 2,
    "explanation": "prerender = true makes SvelteKit generate HTML for routes during the build, which adapter-static writes to disk.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "What does the Svelte compiler mainly produce from a .svelte file?",
    "options": [
      "A JavaScript module with component logic and DOM operations",
      "A standalone CSS file",
      "A WebAssembly module",
      "A plain HTML page"
    ],
    "correctIndex": 0,
    "explanation": "The compiler turns markup, script and style into a JavaScript module. It can generate client or server code, but the output is not just CSS or static HTML.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "How does Svelte normally update the DOM after state changes?",
    "options": [
      "By rebuilding the whole page on every change",
      "By diffing a virtual DOM tree",
      "By running compiled, targeted DOM updates for the changed values",
      "By reloading the component module"
    ],
    "correctIndex": 2,
    "explanation": "Svelte compiles expressions and bindings into specific effects that touch the relevant text, attributes or nodes. Targeted updates avoid a general virtual-DOM diff for each change.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "reactivity"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What puts a Svelte 5 component into runes mode?",
    "options": [
      "Adding a style block",
      "Using any rune such as $state or $props",
      "Importing a component",
      "Naming the file App.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Runes mode is enabled automatically when a component uses runes. Style blocks, imports and file names do not decide the mode.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "components"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Why does mutating a nested property of a $state object update the UI?",
    "options": [
      "Because every object is re-created automatically",
      "Because $state always converts values to strings",
      "Because the object is frozen after creation",
      "Because $state wraps plain objects and arrays in reactive proxies"
    ],
    "correctIndex": 3,
    "explanation": "For plain objects and arrays, $state creates a deep proxy, so nested reads are tracked and nested writes notify dependents. It does not freeze the value or force a recreate.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Which change to a primitive $state variable triggers an update?",
    "options": [
      "Reassigning the variable to a new value",
      "Reading the variable in a script comment",
      "Declaring the variable inside a function",
      "Adding the variable name to a CSS class"
    ],
    "correctIndex": 0,
    "explanation": "Reads that happen inside tracked computations subscribe to the state, and reassigning the variable notifies those computations. Comments and unrelated declarations do not create that relationship.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "How is a plain class instance treated when passed to $state?",
    "options": [
      "It is always deep-proxied like an object literal",
      "It is not deep-proxied; only reassignment of the variable is reactive",
      "It becomes a Svelte store automatically",
      "Its methods stop working"
    ],
    "correctIndex": 1,
    "explanation": "Deep proxying applies to plain objects and arrays, not class instances with a custom prototype. Mutating fields of such an instance does not notify on its own, although reassigning the variable does.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "When should $derived.by be preferred to a single-expression $derived?",
    "options": [
      "When props need two-way binding",
      "When the value must be writable",
      "When the computation needs several statements before returning a result",
      "When the result is a DOM element"
    ],
    "correctIndex": 2,
    "explanation": "$derived.by accepts a function, so it suits loops, branches and intermediate variables. Binding and DOM element concerns belong to other APIs.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "runes"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Which statement most accurately describes $derived dependencies?",
    "options": [
      "Dependencies are whatever reactive values are read while the derived expression runs",
      "Dependencies must be listed in an array argument",
      "Only $props values can be dependencies",
      "Dependencies are fixed at compile time from variable names in comments"
    ],
    "correctIndex": 0,
    "explanation": "Svelte tracks reactive reads dynamically during evaluation, so there is no dependency array to maintain. The readings, not comments or a declared list, decide what retriggers the value.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "What does returning a function from a $effect callback accomplish?",
    "options": [
      "It makes the effect run during SSR",
      "It returns the DOM element to the caller",
      "It registers a cleanup that runs before the effect re-runs or the component unmounts",
      "It converts the effect into a store"
    ],
    "correctIndex": 2,
    "explanation": "The returned function is the cleanup for that effect run. It runs before a re-run and on teardown, which is useful for removing listeners or cancelling work.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "What is the main timing difference between $effect and $effect.pre?",
    "options": [
      "$effect.pre runs before the DOM is updated for a state change",
      "$effect runs before the component script executes",
      "$effect.pre only runs on the server",
      "There is no timing difference at all"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre is scheduled before DOM updates are flushed, while a normal $effect runs after the DOM has been updated. Neither variant runs during server rendering.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "What does untrack do when called inside a $effect callback?",
    "options": [
      "It mounts the component again",
      "It prevents reads inside it from becoming dependencies of the surrounding effect",
      "It disables all reactivity in the component",
      "It unsubscribes every store"
    ],
    "correctIndex": 1,
    "explanation": "untrack runs its function without recording reactive reads for the enclosing computation. Other tracked computations elsewhere are unaffected.",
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
    "question": "When may code inside a $derived.by function read state without subscribing?",
    "options": [
      "Only when wrapped in untrack",
      "Whenever the function is long",
      "Only on the server",
      "Never, by any means"
    ],
    "correctIndex": 0,
    "explanation": "Reads are normally tracked automatically. Wrapping a read in untrack is the explicit way to opt out of subscribing for that read.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "What does a rest binding in $props destructuring collect?",
    "options": [
      "Only children markup",
      "Props not explicitly destructured, as a separate object",
      "All DOM attributes of the component",
      "Life-cycle callbacks"
    ],
    "correctIndex": 1,
    "explanation": "A rest property gathers the remaining passed props so the component can forward or inspect them. Children are a named prop, not the rest collection itself.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Why can a destructured prop declared with let react to a new value from the parent?",
    "options": [
      "Props are statically replaced at compile time",
      "Because destructured props are always constants",
      "Because svelte:window reloads them",
      "Because let bindings from $props stay linked to the incoming prop value"
    ],
    "correctIndex": 3,
    "explanation": "In runes mode, props obtained with let are reactive when the parent passes a new value. A const would instead capture the initial value only.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "What does $bindable() with no argument mean on a prop?",
    "options": [
      "The prop is read-only and required",
      "The prop may be bound by the parent, with no built-in fallback value",
      "The prop is automatically derived",
      "The prop is sent to the server only"
    ],
    "correctIndex": 1,
    "explanation": "$bindable marks the prop as bindable so a parent can use bind:. Supplying an argument instead provides a fallback default when the parent does not bind or pass it.",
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
    "question": "In Svelte 5, which pattern replaces createEventDispatcher for child-to-parent communication?",
    "options": [
      "Passing a callback function as a prop",
      "Dispatching a window event",
      "Writing directly to the parent DOM node",
      "Using bind:this on the parent"
    ],
    "correctIndex": 0,
    "explanation": "Runes mode favours ordinary callback props, for example onclick passed from parent to child. createEventDispatcher belongs to the legacy event model.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What does a legacy bare component event listener such as <Child on:save> do?",
    "options": [
      "It binds a prop named save",
      "It forwards the event from inside Child if Child also forwards it",
      "It calls a store named save",
      "It renders a slot named save"
    ],
    "correctIndex": 1,
    "explanation": "Legacy event forwarding requires the inner element or component to forward the same event. The bare listener alone does not invent or dispatch an event.",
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
    "question": "Which property-style event attribute is the runes-mode spelling for a click handler?",
    "options": [
      "on:click",
      "bind:click",
      "onclick",
      "use:click"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 5 uses onclick={handler} (and similar lowercase attributes) for DOM events. on:click remains legacy syntax and bind: is for two-way bindings.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "How can a click handler stop a button click from bubbling to a parent handler in runes mode?",
    "options": [
      "By calling event.stopPropagation() in the handler",
      "By adding |once to onclick",
      "By using bind:value",
      "By returning false from the component"
    ],
    "correctIndex": 0,
    "explanation": "The handler receives the native event object, so stopPropagation() prevents further bubbling. Modifiers such as once do not stop propagation.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "When is a bind:this variable assigned for a DOM element?",
    "options": [
      "During initial script evaluation, before rendering",
      "Only after the element is mounted in the browser",
      "At compile time",
      "Only during server rendering"
    ],
    "correctIndex": 1,
    "explanation": "The element does not exist while the instance script first runs, so the variable is populated once the element is created and mounted. It is also undefined during SSR.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What does binding clientWidth on an element provide?",
    "options": [
      "The element width in quotes",
      "A writable store for the width",
      "The current rendered width in CSS pixels, updated on resize",
      "The viewport height"
    ],
    "correctIndex": 2,
    "explanation": "bind:clientWidth reports the rendered width and updates it when size changes. It is a number of CSS pixels, not a store.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "For a group of checkboxes bound to one variable, what shape should that variable have?",
    "options": [
      "A string",
      "An array collecting the values of checked boxes",
      "A boolean",
      "A DOM element"
    ],
    "correctIndex": 1,
    "explanation": "bind:group on checkboxes adds or removes each checked value from an array. A single boolean cannot represent which of several boxes are checked.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What value does bind:value produce for an input of type number when the field is cleared?",
    "options": [
      "The string empty",
      "A boolean false",
      "Zero in all cases",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Number inputs coerce typed text to a number, and a cleared number input does not yield a usable number, so the bound value becomes undefined. Text inputs would instead hold an empty string.",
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
    "question": "What does an {#await} block do when the awaited expression changes to a new promise?",
    "options": [
      "It keeps showing the old resolved value forever",
      "It returns to the pending branch for the new promise",
      "It throws a compile error",
      "It resolves synchronously"
    ],
    "correctIndex": 1,
    "explanation": "Assigning a new promise restarts the block in its pending state until that promise settles. The old result is not retained as the current value.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "What is the purpose of a {#key} block?",
    "options": [
      "To sort an each block",
      "To encrypt a value",
      "To add a CSS class",
      "To recreate its contents when the key expression changes"
    ],
    "correctIndex": 3,
    "explanation": "When the key value changes, Svelte destroys and recreates the block contents, resetting local state inside. It does not sort lists or affect styling directly.",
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
    "question": "What does the {:else} branch of an each block render?",
    "options": [
      "The last item again",
      "Fallback markup when the iterable is empty",
      "An error message automatically",
      "Nothing, it is only a separator"
    ],
    "correctIndex": 1,
    "explanation": "The else branch is shown when there are no items to iterate. It is author-supplied fallback markup, not an automatic error.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "In a keyed each block, what does the parenthesised key identify?",
    "options": [
      "A CSS class for the row",
      "The loop index",
      "A stable identity for each item so its DOM and state can be reused",
      "A route parameter"
    ],
    "correctIndex": 2,
    "explanation": "Keys tell Svelte which item each block belongs to across reorders, letting it move or reuse nodes and local state. They are identities, not styling hooks.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "component-composition"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "What happens if two items in a keyed each block produce the same key?",
    "options": [
      "Svelte merges the items silently",
      "The compiler sorts them",
      "It throws an error because keys must be unique",
      "It uses the index instead"
    ],
    "correctIndex": 2,
    "explanation": "Duplicate keys break the identity model, so Svelte throws an error at runtime. It does not silently fall back to indexes.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "reactivity"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "How many times can the same snippet be rendered on a page?",
    "options": [
      "Only once",
      "As many times as needed, with different arguments each time",
      "Only inside a component",
      "Never, snippets are definitions only"
    ],
    "correctIndex": 1,
    "explanation": "A snippet is a reusable function-like template, so {@render name(...)} can be called repeatedly with different parameters. Rendering is the whole point of defining one.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "What type does a snippet without declared parameters have when passed implicitly as children?",
    "options": [
      "It cannot be passed",
      "It must be a string",
      "It is a snippet that takes no arguments and renders the nested markup",
      "It becomes a DOM element"
    ],
    "correctIndex": 2,
    "explanation": "Markup placed between component tags becomes an implicit children snippet with no parameters. The child renders it with {@render children()}.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "How can a parent pass a named snippet to a child in Svelte 5?",
    "options": [
      "With a slot attribute",
      "By passing the snippet as a prop value",
      "By writing it inside svelte:head",
      "By using bind:this"
    ],
    "correctIndex": 1,
    "explanation": "Snippets are values, so a parent can assign one to a prop such as header={...} or pass it in a shorthand attribute. Slot attributes belong to the legacy slot system.",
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
    "question": "In legacy Svelte, what does let:item on a slot consumer expose?",
    "options": [
      "A new state variable",
      "A slot prop passed by the child component for that rendering",
      "The component key",
      "A CSS variable"
    ],
    "correctIndex": 1,
    "explanation": "Children can pass values out through a slot with let: directives, and the parent consumer receives them as variables. They are scoped to that slot content.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "How do spread props behave when the same prop is also written explicitly afterwards?",
    "options": [
      "The spread is ignored",
      "An error is always thrown",
      "The later explicit prop wins",
      "The earlier spread always wins"
    ],
    "correctIndex": 2,
    "explanation": "Attributes are applied in order, so a prop written after the spread overrides the spread value for that name. Reversing the order reverses the winner.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Which statement about scoped styles in a .svelte file is correct?",
    "options": [
      "Every selector is rewritten with a scope class so it only matches this component",
      "Styles leak to all components by default",
      "Scoped styles only work in the head element",
      "The compiler removes all styles"
    ],
    "correctIndex": 0,
    "explanation": "Svelte adds a scoping class to component styles and matching markup, keeping them local. Global styles require an explicit opt-in such as :global.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "What does the compiler do with a style rule whose selector matches nothing in the component?",
    "options": [
      "It keeps it and warns that the selector is unused",
      "It turns it into an inline style",
      "It deletes the component",
      "It applies it to the whole document silently"
    ],
    "correctIndex": 0,
    "explanation": "Unused selectors are reported with a warning and pruned from the generated CSS. They are not silently applied globally.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "How can a parent pass a CSS custom property value into a child component?",
    "options": [
      "Only through inline style attributes on the child tag",
      "By defining the variable in :root in another file",
      "CSS custom properties cannot cross components",
      "With a bind: directive"
    ],
    "correctIndex": 0,
    "explanation": "Writing style=\"--accent: red\" on the component tag sets the custom property for elements inside the child that reference var(--accent). It travels through the inheritance of custom properties.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "What does {@html content} require the developer to guarantee?",
    "options": [
      "That content is valid JavaScript",
      "That content is trusted markup, because it is inserted unescaped",
      "That content contains no tags",
      "That content is a snippet"
    ],
    "correctIndex": 1,
    "explanation": "{@html} parses and inserts the string as HTML without escaping, so unsafe user input could inject markup. Sanitising untrusted input is the responsibility of the application.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "accessibility"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Where may a {@const} declaration appear in a component template?",
    "options": [
      "Only inside the script block",
      "As an immediate child of blocks such as if, each, snippet or component content, defining a local for that scope",
      "In the style block",
      "As a top-level HTML element only"
    ],
    "correctIndex": 1,
    "explanation": "{@const} creates a template-scoped constant available to following siblings in the same block. It is not a script declaration and cannot live in CSS.",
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
    "question": "What must a Svelte store subscribe method return?",
    "options": [
      "The current value",
      "A promise",
      "An unsubscribe function",
      "The store itself"
    ],
    "correctIndex": 2,
    "explanation": "The store contract requires subscribe(run) to return a function that removes that subscription. Callers rely on it to stop notifications and avoid leaks.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "What does writable.update(fn) pass to fn?",
    "options": [
      "The next value chosen by the store",
      "The DOM element",
      "The current value, and uses its return as the new value",
      "An unsubscribe function"
    ],
    "correctIndex": 2,
    "explanation": "update receives the current value and stores whatever the callback returns. That pattern avoids reading a stale value with get first.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Inside a readable store, how can the start function publish a new value later, for example when fresh sensor data arrives?",
    "options": [
      "By calling set on the store from outside code after creating it",
      "By reassigning the initial value argument passed to readable",
      "By calling the set (or update) callback given to the start function whenever a new value is ready",
      "By subscribing again so that start runs for every new value"
    ],
    "correctIndex": 2,
    "explanation": "The start function receives set and update callbacks for publishing values internally. Subscribers are notified of each new value, even though readable exposes no public set method to outside code.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "For a derived store built from an array of stores, what does the callback receive?",
    "options": [
      "A single store object",
      "An array of the stores themselves",
      "An array of their current values",
      "The unsubscribe functions"
    ],
    "correctIndex": 2,
    "explanation": "derived([a, b], ([va, vb]) => ...) passes an array of current values matching the array of input stores. The callback recomputes when any input changes.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Why are module-level .svelte.js files useful for shared $state in Svelte 5?",
    "options": [
      "They turn state into stores automatically",
      "They let a module export reactive state and functions that components can share",
      "They force server-only execution",
      "They remove the need for imports"
    ],
    "correctIndex": 1,
    "explanation": "A .svelte.js module can hold $state and export accessors, so several components share one reactive source without a store. Imports are still how the module is reached.",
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
    "question": "What is the recommended form of context key when several libraries might collide?",
    "options": [
      "A short numeric string",
      "The word theme",
      "A Symbol or a class identity used as the key",
      "The component file name"
    ],
    "correctIndex": 2,
    "explanation": "Any value can be a key, and a Symbol is unique, avoiding accidental collisions with string keys set by other code. Short strings such as theme are easy to clash.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Where can getContext be called successfully?",
    "options": [
      "Inside onMount",
      "During component initialisation, synchronously in the component script",
      "Inside a setTimeout callback",
      "In a style block"
    ],
    "correctIndex": 1,
    "explanation": "getContext reads the context map of the component being initialised, so it must run synchronously during setup. Calling it later, for example in onMount, has no current component context.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "What does hasContext(key) report?",
    "options": [
      "Whether any ancestor set a value for the key",
      "Whether the key is a valid CSS property",
      "Whether a store is writable",
      "Whether the component is mounted"
    ],
    "correctIndex": 0,
    "explanation": "hasContext checks for the presence of a key in the inherited context without retrieving its value. It is separate from mount state and store writability.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "What does $state.snapshot(value) return for a proxied object?",
    "options": [
      "A store wrapping the object",
      "A plain, non-reactive deep clone of the current data",
      "The proxy itself",
      "A promise of the value"
    ],
    "correctIndex": 1,
    "explanation": "snapshot strips reactivity by cloning the current plain data, useful for passing to APIs that expect plain objects. The original proxied state stays reactive.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Which legacy statement is an error in runes mode?",
    "options": [
      "$: doubled = count * 2",
      "let doubled = $derived(count * 2)",
      "const doubled = $derived(count * 2)",
      "let { title } = $props()"
    ],
    "correctIndex": 0,
    "explanation": "Reactive $: statements are legacy syntax and are not allowed once runes mode is active. $derived and $props are the runes equivalents.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "How does a legacy reactive assignment such as $: total = a + b behave when a changes?",
    "options": [
      "It never re-runs",
      "It re-runs before the DOM update that uses total",
      "It runs only at compile time",
      "It creates a store"
    ],
    "correctIndex": 1,
    "explanation": "Legacy reactive statements re-run when their referenced variables change, before rendering dependents. They do not create stores.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Which migration keeps a legacy $: computation working in runes mode?",
    "options": [
      "Moving it into a CSS rule",
      "Replacing it with a $derived value computed from the same inputs",
      "Wrapping it in readable()",
      "Adding it to svelte:head"
    ],
    "correctIndex": 1,
    "explanation": "$derived is the runes replacement for a reactive declaration that computes a value. The other options change styling, stores or head content instead.",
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
    "question": "What does the list show after Add is clicked twice?\n\n```\n<script>\n  let tags = $state([\"red\"]);\n</script>\n<button onclick={() => tags.push(\"blue\")}>Add</button>\n{#each tags as tag}<span>{tag}</span>{/each}\n```",
    "options": [
      "red, blue, blue",
      "blue, blue",
      "red only",
      "red, blue"
    ],
    "correctIndex": 0,
    "explanation": "push mutates the proxied $state array, so the each block re-renders after each click. Two clicks append blue twice after the initial red item.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "What does the paragraph show after Next is clicked once?\n\n```\n<script>\n  let price = $state(20);\n  let label = $derived(price > 15 ? \"pricey\" : \"cheap\");\n</script>\n<button onclick={() => price = 10}>Next</button>\n<p>{label}</p>\n```",
    "options": [
      "pricey",
      "cheap",
      "10",
      "price > 15"
    ],
    "correctIndex": 1,
    "explanation": "The click sets price to 10, the derived condition becomes false, and label recomputes to cheap.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "conditionals"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "What is logged on mount, after clicking Next, in that order?\n\n```\n<script>\n  let room = $state(\"A\");\n  $effect(() => {\n    console.log(\"enter \" + room);\n    return () => console.log(\"leave \" + room);\n  });\n</script>\n<button onclick={() => room = \"B\"}>Next</button>\n```",
    "options": [
      "enter A, leave A, enter B",
      "enter A, enter B, leave B",
      "leave A, enter A, enter B",
      "enter B only"
    ],
    "correctIndex": 0,
    "explanation": "The effect runs after mount with A, its cleanup runs before the re-run for B, and then the effect runs again. Cleanup therefore logs leave A between the two enter lines.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "What heading does Wrap render for <Wrap title=\"Reports\" page={2} />?\n<!-- Wrap.svelte -->\n\n```\n<script>\n  let { title, ...rest } = $props();\n</script>\n<Panel {...rest} />\n<!-- Panel renders its page prop in an h2 and title is not passed to it -->\n```",
    "options": [
      "Reports on page 2",
      "Page 2 only inside Panel",
      "Reports only",
      "Nothing, rest is empty"
    ],
    "correctIndex": 1,
    "explanation": "title is destructured out, so rest contains page and Panel receives page={2}. Panel does not receive title, so Reports is not shown by Panel.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "After the child increments its bindable prop, what does the parent paragraph show?\n<!-- Parent.svelte -->\n\n```\n<script>\n  let total = $state(5);\n</script>\n<Stepper bind:total />\n<p>Total {total}</p>\n<!-- Stepper.svelte -->\n<script>\n  let { total = $bindable(0) } = $props();\n</script>\n<button onclick={() => total++}>+</button>\n```",
    "options": [
      "6",
      "5",
      "0",
      "total++"
    ],
    "correctIndex": 0,
    "explanation": "The $bindable prop writes back to the parent bound variable when incremented. The parent paragraph reads the same state, so it shows 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "What is in chosen after checking Fruit and Veg and leaving Dairy unchecked?\n\n```\n<script>\n  let chosen = $state([]);\n</script>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"fruit\" /> Fruit</label>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"veg\" /> Veg</label>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"dairy\" /> Dairy</label>\n<p>{chosen.join(\"+\")}</p>\n```",
    "options": [
      "fruitvegdairy",
      "fruit+veg+dairy",
      "fruit+veg",
      "veg+fruit"
    ],
    "correctIndex": 2,
    "explanation": "Checkbox groups maintain an array of checked values. With fruit and veg checked and dairy unchecked, the bound array contains those two values in DOM order.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Rows keep their own typed text when the list is reversed. Why does this keyed each block preserve the text with each row?\n\n```\n{#each rows as row (row.id)}\n  <input value={row.label} />\n{/each}\n```",
    "options": [
      "Because value is two-way bound",
      "Because the key gives Svelte a stable identity to move the existing DOM node with its item",
      "Because input elements are never recreated",
      "Because rows are sorted by id"
    ],
    "correctIndex": 1,
    "explanation": "The keyed block reuses and moves DOM nodes for matching keys instead of recreating them by position. Unkeyed rendering by index would leave typed text attached to the position.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "bindings"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "What is shown once the promise rejects?\n\n```\n<script>\n  let request = Promise.reject(new Error(\"offline\"));\n</script>\n{#await request}\n  <p>Waiting</p>\n{:then value}\n  <p>{value}</p>\n{:catch error}\n  <p>Failed: {error.message}</p>\n{/await}\n```",
    "options": [
      "Waiting",
      "undefined",
      "Failed: offline",
      "An unhandled overlay"
    ],
    "correctIndex": 2,
    "explanation": "A rejected awaited promise selects the catch branch with the rejection reason. The pending text is replaced.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "What does this render?\n\n```\n{#snippet badge(text, urgent)}\n  <span>{urgent ? \"!\" : \"\"}{text}</span>\n{/snippet}\n{@render badge(\"New\", true)}\n```",
    "options": [
      "New",
      "!New",
      "urgentNew",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The snippet is rendered with urgent true, so the ternary contributes the exclamation mark before the text.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "What title and body does Shell display for <Shell><p>Body</p></Shell> if no head snippet is passed?\n<!-- Shell.svelte -->\n\n```\n<script>\n  let { children, head } = $props();\n</script>\n<header>{@render head?.()}</header>\n<main>{@render children()}</main>\n```",
    "options": [
      "Empty header and Body in main",
      "Body in both header and main",
      "Only Body as plain text",
      "A compile error"
    ],
    "correctIndex": 0,
    "explanation": "Optional rendering with head?.() skips the absent head snippet without error. children contains the nested paragraph and renders in main.",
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
    "question": "What does the paragraph show after Bump is clicked?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const score = writable(10);\n</script>\n<button onclick={() => score.update((n) => n + 5)}>Bump</button>\n<p>{$score}</p>\n```",
    "options": [
      "10",
      "15",
      "n + 5",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "update passes the current value 10 to the callback and stores its return value 15. The $ prefix reads the new store value.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "How many times is start logged after two subscriptions and one unsubscribe, if the second subscription remains?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const feed = readable(\"live\", () => { console.log(\"start\"); return () => console.log(\"stop\"); });\n  const off1 = feed.subscribe(() => {});\n  feed.subscribe(() => {});\n  off1();\n</script>\n```",
    "options": [
      "Twice, once per subscriber",
      "Once, when the first subscriber arrives; stop has not run yet",
      "Never",
      "Once, and stop also runs immediately"
    ],
    "correctIndex": 1,
    "explanation": "The start function runs when the first subscriber arrives, not once per subscriber. It stops only when the subscriber count reaches zero, and one subscription remains here.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "What value does the paragraph show after this script runs?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a * $b);\n  a.set(4);\n</script>\n<p>{$total}</p>\n```",
    "options": [
      "2",
      "3",
      "6",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "Setting a to 4 makes the derived callback receive 4 and 2, so it returns their product 8. An addition would give 6, but the callback multiplies.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "What does Child display when rendered by this parent?\n<!-- Parent.svelte -->\n\n```\n<script>\n  import { setContext } from \"svelte\";\n  setContext(\"locale\", \"fr\");\n</script>\n<Child />\n<!-- Child.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  const locale = getContext(\"locale\");\n</script>\n<p>{locale}</p>\n```",
    "options": [
      "en",
      "undefined",
      "locale",
      "fr"
    ],
    "correctIndex": 3,
    "explanation": "The parent sets the locale context during initialisation and the child reads it during its own initialisation. The rendered value is fr.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Besides mounting, when does the cleanup returned from onMount run?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => {\n    console.log(\"ready\");\n    return () => console.log(\"gone\");\n  });\n</script>\n```",
    "options": [
      "On every state change",
      "When the component is destroyed",
      "During server rendering",
      "When the tab gains focus"
    ],
    "correctIndex": 1,
    "explanation": "A function returned from onMount is its teardown callback. It runs when the component is destroyed, not on each update.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "What logs happen when this component mounts and is then removed?\n\n```\n<script>\n  function track(node) {\n    console.log(\"attached\");\n    return { destroy() { console.log(\"detached\"); } };\n  }\n</script>\n<div use:track></div>\n```",
    "options": [
      "attached, then detached",
      "detached, then attached",
      "attached only",
      "Nothing, actions cannot log"
    ],
    "correctIndex": 0,
    "explanation": "The action setup runs when the element is created, logging attached. Its destroy method runs when the element is removed, logging detached.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "What plays when Open is clicked and then what plays when Close is clicked?\n\n```\n<script>\n  import { fly, fade } from \"svelte/transition\";\n  let open = $state(false);\n</script>\n<button onclick={() => open = true}>Open</button>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p in:fly={{ y: 20 }} out:fade>Panel</p>{/if}\n```",
    "options": [
      "fade on open, fly on close",
      "No transitions",
      "fly on open and fade on close",
      "Both transitions in both directions"
    ],
    "correctIndex": 2,
    "explanation": "in:fly runs when the element enters and out:fade runs when it leaves. Each direction uses its own named transition.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "What visual effect does animate:flip produce when this list is reordered?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let order = $state([\"top\", \"mid\", \"low\"]);\n</script>\n<button onclick={() => order = [...order].reverse()}>Reverse</button>\n{#each order as name (name)}\n  <div animate:flip={{ duration: 300 }}>{name}</div>\n{/each}\n```",
    "options": [
      "Items fade out and new ones fade in",
      "Items jump instantly with no motion",
      "The whole list is remounted in a new colour",
      "Existing items animate smoothly from their old positions to their new ones over 300ms"
    ],
    "correctIndex": 3,
    "explanation": "Keyed identity lets flip measure each element position before and after reorder and animate the delta. The duration parameter sets the animation length.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "What happens to the local count when key changes from 1 to 2?\n\n```\n<script>\n  let key = $state(1);\n</script>\n<button onclick={() => key = 2}>Change key</button>\n{#key key}\n  <Counter />\n{/key}\n<!-- Counter has its own local count state starting at 0 -->\n```",
    "options": [
      "Counter is destroyed and recreated, so count starts again at 0",
      "Counter keeps its old count",
      "The page reloads",
      "A compile error occurs"
    ],
    "correctIndex": 0,
    "explanation": "Changing the key recreates the block contents. The new Counter instance initialises its local count from scratch.",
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
    "question": "What grade text renders for score 74?\n\n```\n<script>\n  let score = $state(74);\n</script>\n{#if score >= 90}<p>A</p>{:else if score >= 75}<p>B</p>{:else if score >= 60}<p>C</p>{:else}<p>F</p>{/if}\n```",
    "options": [
      "A",
      "B",
      "C",
      "F"
    ],
    "correctIndex": 2,
    "explanation": "74 fails the A and B thresholds but satisfies the C threshold, so the third branch renders.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "What classes does the button have when both open and large are true?\n\n```\n<script>\n  let open = $state(true);\n  let large = $state(true);\n</script>\n<button class=\"btn\" class:open class:large>Menu</button>\n```",
    "options": [
      "btn only",
      "open large only",
      "btn open large",
      "btn plus the strings class:open and class:large"
    ],
    "correctIndex": 2,
    "explanation": "The static class is always present, and each class directive adds its class when its same-named variable is truthy. Both directives are true here.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "What inline custom property does the card receive?\n\n```\n<script>\n  let accent = $state(\"teal\");\n</script>\n<div style:--accent={accent} class=\"card\">Card</div>\n<style>.card { border-color: var(--accent); }</style>\n```",
    "options": [
      "--accent: teal as an inline custom property",
      "border-color: teal directly in markup",
      "Nothing, style directives need a class",
      "accent as a class name"
    ],
    "correctIndex": 0,
    "explanation": "The style:--accent directive writes the custom property inline with the current state value. The stylesheet then reads it with var(--accent).",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "state-runes"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "What text items are rendered from these numbers?\n{#each [2, 3] as n}\n\n```\n  {@const label = n + \"!\"}\n  <p>{label}</p>\n{/each}\n```",
    "options": [
      "2 and 3",
      "n! and n!",
      "An error because @const needs a script",
      "2! and 3!"
    ],
    "correctIndex": 3,
    "explanation": "{@const} is a template-local declaration evaluated for each iteration. It builds 2! for the first item and 3! for the second.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "What does the browser display for this markup string?\n\n```\n<script>\n  let html = \"<em>Hi</em>\";\n</script>\n<p>{html}</p>\n<div>{@html html}</div>\n```",
    "options": [
      "<em>Hi</em> shown literally in the paragraph and italic Hi in the div",
      "Italic Hi in both places",
      "Empty paragraph and italic Hi in the div",
      "A compile warning only, with nothing rendered"
    ],
    "correctIndex": 0,
    "explanation": "Ordinary expression output escapes the string as text, while {@html} interprets it as markup. The paragraph therefore shows the tags literally and the div shows italic Hi.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "After typing 42 into this number input, which statement about amount is true?\n\n```\n<script>\n  let amount = $state(null);\n</script>\n<input type=\"number\" bind:value={amount} />\n<p>{typeof amount}: {amount}</p>\n```",
    "options": [
      "amount is the string \"42\"",
      "amount is the number 42",
      "amount stays null",
      "The input cannot produce 42"
    ],
    "correctIndex": 1,
    "explanation": "A number input coerces entered text to a number when binding to the state variable. The display would therefore read number: 42.",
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
    "question": "What happens to focus when this component mounts?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let field;\n  onMount(() => field.focus());\n</script>\n<input bind:this={field} placeholder=\"Name\" />\n```",
    "options": [
      "Nothing, bind:this is always undefined",
      "An error because onMount runs on the server",
      "The input receives focus after mounting",
      "The input is removed"
    ],
    "correctIndex": 2,
    "explanation": "bind:this assigns the element after it is mounted, and onMount runs in the browser afterwards. Calling focus there is therefore safe.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "What is logged when Inner is clicked but the event handling order is normal bubbling?\n\n```\n<script>\n  let log = [];\n  function stop(e) { log.push(\"inner\"); e.stopPropagation(); }\n</script>\n<div onclick={() => log.push(\"outer\")}>\n  <button onclick={stop}>Inner</button>\n</div>\n<p>{log.join(\",\")}</p>\n```",
    "options": [
      "inner,outer",
      "outer,inner",
      "inner only",
      "Nothing is logged"
    ],
    "correctIndex": 2,
    "explanation": "The inner handler runs first in bubbling order and calls stopPropagation, so the outer div handler never runs.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "What does this window binding keep updated?\n\n```\n<svelte:window bind:innerWidth />\n<p>Width {innerWidth}</p>\n```",
    "options": [
      "The width of the nearest component",
      "The current viewport width whenever the window resizes",
      "The document title length",
      "Only the initial width at compile time"
    ],
    "correctIndex": 1,
    "explanation": "bind:innerWidth on svelte:window tracks the viewport width reactively as the window is resized.",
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
    "question": "Which title does Child receive from this spread and explicit attribute combination?\n\n```\n<Child {...{ title: \"Spread\", size: 1 }} title=\"Explicit\" />\n```",
    "options": [
      "Explicit, because it is written after the spread",
      "Spread, because spreads always win",
      "Both titles concatenated",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Later attributes override earlier ones for the same prop. The explicit title after the spread therefore wins over the spread title.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "What metadata ends up in the document head from this component?\n\n```\n<svelte:head>\n  <meta name=\"description\" content=\"Invoice tools\" />\n  <title>Invoices</title>\n</svelte:head>\n<h1>Invoices</h1>\n```",
    "options": [
      "Only the h1 becomes the title",
      "A meta description and the title Invoices are placed in the head",
      "The meta tag renders inside the h1",
      "svelte:head content is ignored"
    ],
    "correctIndex": 1,
    "explanation": "svelte:head moves its children such as title and meta into the document head. The h1 remains in the body and is not used as the title.",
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
    "question": "What rows does this render?\n\n```\n<script>\n  let scores = { ann: 7, bo: 9 };\n</script>\n{#each Object.entries(scores) as [name, score]}\n  <p>{name}: {score}</p>\n{/each}\n```",
    "options": [
      "ann: 7 and bo: 9",
      "7: ann and 9: bo",
      "scores twice",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "Object.entries yields [key, value] pairs, and here each pair renders the name followed by its score.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "What is the likely runtime result of rendering this keyed list?\n\n```\n<script>\n  let ids = $state([5, 5]);\n</script>\n{#each ids as id (id)}<p>{id}</p>{/each}\n```",
    "options": [
      "Two paragraphs with value 5",
      "One paragraph only",
      "An error saying each keys must be unique",
      "Sorted paragraphs 5 and 5"
    ],
    "correctIndex": 2,
    "explanation": "Both items produce key 5, violating the uniqueness requirement for keyed each blocks. Svelte throws instead of guessing which item a node belongs to.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "reactivity"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "What number is rendered by this derived computation?\n\n```\n<script>\n  let n = $state(5);\n  let total = $derived.by(() => {\n    let sum = 0;\n    for (let i = 0; i < n; i++) sum += i;\n    return sum;\n  });\n</script>\n<p>{total}</p>\n```",
    "options": [
      "15",
      "10",
      "5",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "The loop adds 0, 1, 2, 3 and 4, which sums to 10. $derived.by recomputes that result whenever n changes.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "loops"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "In which order do the two logs appear after clicking Bump, assuming the effect cleanup runs before the next effect?\n\n```\n<script>\n  let level = $state(1);\n  $effect.pre(() => console.log(\"pre \" + level));\n  $effect(() => console.log(\"post \" + level));\n</script>\n<button onclick={() => level = 2}>Bump</button>\n<p>{level}</p>\n```",
    "options": [
      "post 2 before the DOM shows 2, then pre 2",
      "pre 2 before the DOM update, then post 2 after it",
      "Only post 2, pre effects never run again",
      "pre 1 and post 1 only"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre is scheduled before the DOM flush for the new level, while the plain $effect runs after the DOM update. Pre therefore logs before post for the same change.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "How many times does the effect log after Change is clicked?\n\n```\n<script>\n  let watched = $state(\"a\");\n  let ignored = $state(0);\n  $effect(() => {\n    console.log(watched);\n    untrack(() => ignored++);\n  });\n</script>\n<button onclick={() => ignored++}>Change</button>\n```",
    "options": [
      "Twice, once per click",
      "Once on mount only, because ignored reads are untracked",
      "Never",
      "Once per render of the button"
    ],
    "correctIndex": 1,
    "explanation": "The effect tracks watched, but the ignored mutation is read inside untrack and changing ignored does not retrigger it. Clicking only increments the untracked variable.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "state-runes"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "After Edit is clicked, what is still true of the snapshot object?\n\n```\n<script>\n  let draft = $state({ text: \"one\" });\n  const saved = $state.snapshot(draft);\n  draft.text = \"two\";\n</script>\n<button onclick={() => draft.text = \"three\"}>Edit</button>\n<p>{saved.text} / {draft.text}</p>\n```",
    "options": [
      "saved.text is two and draft.text is three",
      "saved.text is one and draft.text is two before the click",
      "saved and draft are the same object",
      "saved.text follows every later draft edit"
    ],
    "correctIndex": 1,
    "explanation": "snapshot took a plain clone when draft.text was one, so later mutations of draft do not change saved. Before the click the paragraph would read one and two.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "What does the paragraph show after Move is clicked?\n\n```\n<script>\n  class Point { constructor() { this.x = 1; } }\n  let point = $state(new Point());\n</script>\n<button onclick={() => point.x++}>Move</button>\n<p>{point.x}</p>\n```",
    "options": [
      "2, because the class instance is deeply proxied",
      "1, because mutating a class instance field does not by itself trigger reactivity",
      "undefined",
      "A compile error"
    ],
    "correctIndex": 1,
    "explanation": "Plain class instances are not deep-proxied by $state, so mutating x does not notify the paragraph. Reassigning point itself would be the reactive update.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "What is logged by this subscription sequence?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const ready = writable(false);\n  const off = ready.subscribe((v) => console.log(v));\n  ready.set(true);\n  off();\n  ready.set(false);\n</script>\n```",
    "options": [
      "false, true, false",
      "true only",
      "false, true",
      "false only"
    ],
    "correctIndex": 2,
    "explanation": "Subscribing immediately reports false, setting true notifies the active subscription, and unsubscribing stops the later set from logging.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "What label does availability show when stock is 4?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const stock = writable(4);\n  const availability = derived(stock, ($stock) => $stock > 0 ? \"in stock\" : \"sold out\");\n</script>\n<p>{$availability}</p>\n```",
    "options": [
      "sold out",
      "in stock",
      "4",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The derived callback receives the current stock value 4, and the greater-than-zero branch is true. The store therefore holds in stock.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "conditionals"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "What happens at the optional page route when no page number is supplied?\n<!-- src/routes/shop/[[page]]/+page.svelte -->\n\n```\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>Page {page.params.page ?? \"home\"}</p>\n```",
    "options": [
      "It matches /shop and shows home",
      "It fails to match any URL",
      "It matches /shop/undefined literally",
      "It redirects to /shop/1 always"
    ],
    "correctIndex": 0,
    "explanation": "Double brackets declare an optional parameter, so the route matches with the segment omitted. The fallback expression then displays home.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "What does the page receive as data when layout and page loads both return values?\n\n```\n// src/routes/+layout.server.js\nexport const load = () => ({ user: \"Ada\" });\n// src/routes/account/+page.server.js\nexport const load = ({ parent }) => parent().then(({ user }) => ({ greeting: \"Hi \" + user }));\n// +page.svelte renders data.user and data.greeting\n```",
    "options": [
      "Only greeting",
      "Only user",
      "Both user from the layout and greeting built from it",
      "Neither, loads overwrite each other entirely"
    ],
    "correctIndex": 2,
    "explanation": "Layout load data is available to child pages through parent() and its fields remain part of the merged page data unless overridden. The page load adds greeting based on that user value.",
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
    "question": "What does the page show after submitting this action with an empty name?\n<!-- +page.svelte -->\n\n```\n<script>\n  let { form } = $props();\n</script>\n<form method=\"POST\"><input name=\"name\" /><button>Join</button></form>\n{#if form?.error}<p>{form.error}</p>{/if}\n<!-- +page.server.js action returns fail(400, { error: \"Name required\" }) for an empty name -->\n```",
    "options": [
      "A blank page reload with no form data",
      "Name required from the returned form prop",
      "A 500 error page",
      "The action is ignored because the form has no JS"
    ],
    "correctIndex": 1,
    "explanation": "fail returns an ActionFailure whose data is exposed as the form prop. The conditional therefore renders the error message without a full page error.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "What does this compile call ask the compiler to generate?\n\n```\nimport { compile } from \"svelte/compiler\";\nconst output = compile(source, { generate: \"server\" });\n```",
    "options": [
      "Server-rendering JavaScript for producing HTML on the server",
      "A browser bundle entry point",
      "CSS only",
      "An adapter configuration"
    ],
    "correctIndex": 0,
    "explanation": "The generate option selects server output, which marshals component rendering for SSR HTML rather than client DOM mounting code.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "What must a test do after invoking this click handler synchronously and using the low-level mount API, before asserting the new text?\n\n```\nimport { mount, flushSync } from \"svelte\";\nconst app = mount(Counter, { target: document.body });\ndocument.querySelector(\"button\").click();\n// assertion about the updated count goes here\n```",
    "options": [
      "Call flushSync() to flush pending effects and DOM updates",
      "Call compile() again",
      "Restart the test runner",
      "Set ssr = false"
    ],
    "correctIndex": 0,
    "explanation": "With the low-level mount API, DOM updates from a synchronous click are pending until flushed. flushSync forces them before assertions.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "effect-runes"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Which behaviour is expected from this image markup with an empty alt attribute?\n\n```\n<img src=\"divider.png\" alt=\"\" />\n<button aria-label=\"Close dialog\">×</button>\n```",
    "options": [
      "Svelte warns that alt is missing",
      "No missing-alt warning for the image, and the icon button has an accessible name",
      "The button is inaccessible because it contains a symbol",
      "Both elements are removed by the compiler"
    ],
    "correctIndex": 1,
    "explanation": "An explicitly empty alt marks a decorative image, so no alt text is missing. aria-label gives the symbol-only button an accessible name.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "template-syntax"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "What does SvelteKit do with this link before the user clicks it?\n\n```\n<a href=\"/settings\" data-sveltekit-preload-data=\"viewport\">Settings</a>\n```",
    "options": [
      "It preloads code and data when the link enters the viewport",
      "It prerenders the whole site",
      "It disables client navigation",
      "It sends the route to the server as a form"
    ],
    "correctIndex": 0,
    "explanation": "The viewport preload value asks SvelteKit to start loading the linked route when the anchor becomes visible. This is preloading, not prerendering or disabling navigation.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "What kind of output does this configuration target?\n\n```\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// src/routes/+layout.js\nexport const prerender = true;\n```",
    "options": [
      "A Node.js request handler",
      "Static HTML files that can be served without a SvelteKit server",
      "Only API routes",
      "A desktop application"
    ],
    "correctIndex": 1,
    "explanation": "adapter-static with prerendering emits static HTML pages at build time. Those files can be hosted by a plain static server.",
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
    "question": "What does the TypeScript-aware markup in this component require from the parent?\n<!-- Editor.svelte -->\n\n```\n<script lang=\"ts\">\n  type Props = { count: number; label?: string };\n  let { count, label = \"untitled\" }: Props = $props();\n</script>\n<p>{label}: {count}</p>\n```",
    "options": [
      "Parent must pass count as a number; label may be omitted",
      "Parent must pass label and may omit count",
      "Parent cannot pass either prop",
      "Both props become strings automatically"
    ],
    "correctIndex": 0,
    "explanation": "The Props type marks count as required and label optional with a default. svelte-check enforces that contract for parent usage.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "What does enabling this Vite setting allow developers to inspect during debugging?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nexport default { plugins: [sveltekit()] };\n// terminal: NODE_OPTIONS=\"--inspect\" npm run dev\n```",
    "options": [
      "Server breakpoints and variables in a Node inspector",
      "Only production bundle sizes",
      "Database contents",
      "CSS variables in the browser"
    ],
    "correctIndex": 0,
    "explanation": "Node inspect opens the server process to a debugger, allowing breakpoints in server code such as load functions and hooks. It does not inspect browser CSS or databases.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "vite-plugin"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "What does {#key} reset in this snippet when userId changes?\n\n```\n<script>\n  import Profile from \"./Profile.svelte\";\n  let userId = $state(1);\n</script>\n<button onclick={() => userId++}>Next user</button>\n{#key userId}<Profile id={userId} />{/key}\n```",
    "options": [
      "Only the button label",
      "The Profile instance is recreated for the new user",
      "The route changes",
      "userId becomes a store"
    ],
    "correctIndex": 1,
    "explanation": "The key expression changes when userId increments, so the block contents are destroyed and recreated. The new Profile receives the new id prop.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "component-composition"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "How does cleanup returned from onMount differ from an onDestroy callback?",
    "options": [
      "They are unrelated: onMount cleanup only runs after updates",
      "onMount cleanup runs when the component is destroyed as well, because it is registered as a teardown callback",
      "onDestroy runs during server rendering",
      "onMount cleanup returns a DOM node"
    ],
    "correctIndex": 1,
    "explanation": "Both forms arrange work at destruction time, with onMount returning its cleanup in the same teardown phase. onDestroy is the explicit legacy registration, and neither runs as a server-render hook.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "What does awaiting tick() after changing state let subsequent code rely on?",
    "options": [
      "The component being remounted",
      "Pending state changes having been flushed to the DOM",
      "A server round trip completing",
      "All stores being unsubscribed"
    ],
    "correctIndex": 1,
    "explanation": "tick() resolves after Svelte has flushed pending DOM updates. Code after the await can safely read the updated DOM, unlike code that runs synchronously after the assignment.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "reactivity"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Which runes-era mechanism most closely replaces reading the DOM in beforeUpdate?",
    "options": [
      "$effect.pre, which runs before DOM updates are applied",
      "onMount, which runs once",
      "readable store start functions",
      "A CSS transition"
    ],
    "correctIndex": 0,
    "explanation": "beforeUpdate ran before each DOM update, matching the timing of $effect.pre in runes mode. onMount is a one-time browser hook and does not repeat per update.",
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
    "question": "When a legacy afterUpdate callback runs, what has just happened?",
    "options": [
      "The component script is about to execute",
      "The DOM has been updated in response to a state change",
      "SSR has finished",
      "A store has been created"
    ],
    "correctIndex": 1,
    "explanation": "afterUpdate runs after the DOM update caused by a change, making it suited to measuring or focusing elements. It is not an initialisation or server hook.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "reactive-statements"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "What may an action return to react to parameter changes and teardown?",
    "options": [
      "An object with update and destroy methods",
      "A snippet",
      "A promise of the element",
      "A store value"
    ],
    "correctIndex": 0,
    "explanation": "The action setup can return update(newParam) for parameter changes and destroy() for element removal. Those hooks keep imperative DOM work in sync.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "If an action defines update but its parameter never changes, when is update called?",
    "options": [
      "On every tick of the page",
      "Only initially, during setup",
      "When the parameter value changes after setup",
      "Never, update is unused"
    ],
    "correctIndex": 2,
    "explanation": "Setup receives the initial parameter. The optional update method is invoked later only when the parameter expression changes.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "What can a custom transition function return to describe an animation?",
    "options": [
      "Only a CSS class name",
      "An object with delay, duration, easing and css or tick functions",
      "A DOM element",
      "A store subscription"
    ],
    "correctIndex": 1,
    "explanation": "A transition function receives the node and parameters and returns timing and interpolation details. A css function interpolates a stylesheet string, while tick interpolates values imperatively.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "animations"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "When does a transition directive run its animation?",
    "options": [
      "When the element is created in or destroyed from the DOM, depending on in, out or both",
      "Continuously while visible",
      "Only at compile time",
      "When the browser tab closes"
    ],
    "correctIndex": 0,
    "explanation": "Transitions are tied to insertion and removal caused by blocks such as if or key. Mere visibility through CSS does not trigger them.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "What does the |local modifier on a transition restrict?",
    "options": [
      "It makes the transition global",
      "It plays only when the nearest block itself creates or destroys the element, not when an ancestor block does",
      "It disables the transition on mobile",
      "It ties the transition to a store"
    ],
    "correctIndex": 1,
    "explanation": "Local transitions skip playback when an enclosing block creates or destroys the whole subtree. They play for changes to their own containing block.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Where may an animate: directive be placed?",
    "options": [
      "On any element anywhere",
      "Only on a direct child of a keyed each block",
      "Only inside svelte:head",
      "Only on form inputs"
    ],
    "correctIndex": 1,
    "explanation": "Flip-style animations need the each block to track identity and measure positions, so animate must be on a direct child of a keyed each. Elsewhere there is no reorder to animate.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "How can flip animation timing vary per item?",
    "options": [
      "By passing a duration function receiving the node, item and index",
      "By adding a CSS keyframe name",
      "By using |local",
      "By binding the duration to a store"
    ],
    "correctIndex": 0,
    "explanation": "The duration parameter may be a function of node, item and index, letting later items delay or run longer. CSS keyframe names and local modifiers do not supply that per-item calculation.",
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
    "question": "What is svelte:element used for?",
    "options": [
      "Creating a DOM element whose tag is chosen at runtime from a variable",
      "Declaring a route",
      "Creating a store",
      "Opening a snippet"
    ],
    "correctIndex": 0,
    "explanation": "svelte:element renders a dynamic tag such as section or article based on the tag prop. Ordinary static tags are written directly in markup.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "In Svelte 5 runes mode, how is a dynamically chosen component usually rendered?",
    "options": [
      "With svelte:component only",
      "By assigning the component to a variable and using it as a tag",
      "With bind:this",
      "With a slot"
    ],
    "correctIndex": 1,
    "explanation": "Components are values in runes mode, so a variable holding a component can be used directly as a tag such as <Current />. svelte:component is the legacy spelling.",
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
    "question": "What is special about elements such as svelte:window and svelte:body?",
    "options": [
      "They are rendered as literal custom elements",
      "They attach handlers and bindings to global objects instead of normal DOM nodes",
      "They only work in CSS",
      "They create routes"
    ],
    "correctIndex": 1,
    "explanation": "These special elements expose window, document or body for bindings and event handlers rather than creating ordinary elements in markup. They are not route definitions.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "events"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "What does $$props contain in a legacy component?",
    "options": [
      "Only the props declared with export let",
      "All props passed to the component, including undeclared ones",
      "Life-cycle callbacks",
      "CSS custom properties only"
    ],
    "correctIndex": 1,
    "explanation": "$$props is a reactive object of every prop passed to a legacy component. Declared props are also available individually through export let.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "props",
      "reactive-statements"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "What problem does generics on a component script solve?",
    "options": [
      "It sizes the bundle",
      "It declares a type parameter reused by props in the same component",
      "It creates a route segment",
      "It styles the component"
    ],
    "correctIndex": 1,
    "explanation": "A generics attribute introduces a type parameter such as T that prop types in that component can reference. Routing and styling are handled elsewhere.",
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
    "question": "Which tool reports TypeScript and Svelte diagnostics without emitting a build?",
    "options": [
      "svelte-check",
      "vite build",
      "adapter-static",
      "the form enhance action"
    ],
    "correctIndex": 0,
    "explanation": "svelte-check analyses .svelte files and reports type, accessibility and compiler diagnostics. Building with Vite is a separate step.",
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
    "question": "Which compiler warning is likely for an element with a click handler but no keyboard equivalent?",
    "options": [
      "Unused CSS selector",
      "A11y warning about non-interactive or clickable elements needing keyboard support",
      "Missing adapter warning",
      "Duplicate key warning"
    ],
    "correctIndex": 1,
    "explanation": "Svelte warns when clickable non-interactive elements cannot be operated from the keyboard. Unused CSS and duplicate keys are different diagnostics.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "What is a hydration mismatch?",
    "options": [
      "A CSS class used on the server only",
      "Server-rendered markup differs from the client initial render for the same component",
      "A missing Vite plugin",
      "Two routes with the same path file"
    ],
    "correctIndex": 1,
    "explanation": "Hydration expects client and server initial markup to agree. Values such as random numbers or current time rendered differently can produce a mismatch.",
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
    "question": "Why can top-level window access break server rendering?",
    "options": [
      "Window exists only in the browser, so referencing it during SSR can throw",
      "Svelte removes window from all bundles",
      "Window access always creates a store",
      "Routes cannot read globals"
    ],
    "correctIndex": 0,
    "explanation": "Server rendering runs in Node without a browser window global. Guarding with browser checks or moving access to onMount avoids the error.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "What does a SvelteKit +server.js file define?",
    "options": [
      "A page component",
      "Request handlers for an endpoint route",
      "CSS for the route",
      "A form action enhancer"
    ],
    "correctIndex": 1,
    "explanation": "A +server.js module exports HTTP method handlers such as GET or POST for its route. Page UI remains in +page.svelte.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "If both a static segment and a dynamic segment could match a path, which wins in SvelteKit?",
    "options": [
      "The dynamic segment",
      "The static segment",
      "The layout",
      "Whichever file was created first"
    ],
    "correctIndex": 1,
    "explanation": "Routing precedence prefers more specific static routes over dynamic captures. File creation order does not decide matching.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "What does a parenthesised route group such as (admin) do to the URL?",
    "options": [
      "It adds admin to the path",
      "It organises routes without adding a segment to the URL",
      "It makes the route private automatically",
      "It creates a dynamic parameter"
    ],
    "correctIndex": 1,
    "explanation": "Route groups scope layouts and organisation while being omitted from URLs. A settings page inside (admin) is reached at /settings, for example.",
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
    "question": "What does a +error.svelte boundary render?",
    "options": [
      "Only compile errors",
      "The nearest error page for errors thrown in its subtree, with error information",
      "A route for /error",
      "All 404 pages in the app"
    ],
    "correctIndex": 1,
    "explanation": "Error boundaries catch load and rendering errors from descendants and display the closest +error component. Compile-time errors are handled by tooling instead.",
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
    "question": "When must a SvelteKit load function be placed in +page.server.js rather than +page.js?",
    "options": [
      "When it needs the page title",
      "When it must run only on the server, for example to use secrets or a database",
      "When it returns a string",
      "When the route is dynamic"
    ],
    "correctIndex": 1,
    "explanation": "Server load files execute only on the server, so secrets and server-only resources stay there. Universal load in +page.js can run on both server and client.",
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
    "question": "What does the depends() function in a SvelteKit load function declare?",
    "options": [
      "A dependency key that invalidate() can later target to re-run the load",
      "A form field name",
      "A CSS dependency",
      "A route group"
    ],
    "correctIndex": 0,
    "explanation": "depends marks data dependencies with custom keys or URLs. Calling invalidate with a matching key re-runs affected loads during navigation or after actions.",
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
    "question": "How can a page load read data returned by its layout load?",
    "options": [
      "Through the data prop only at build time",
      "By calling parent() in load and awaiting the merged layout data",
      "By importing the layout component",
      "Through bind:this"
    ],
    "correctIndex": 1,
    "explanation": "parent() resolves to layout load data for ancestors of the current route. That is how a page load can reuse or extend values such as the current user.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "What happens when a SvelteKit load function returns a promise without awaiting it?",
    "options": [
      "Navigation always waits for it before rendering anything",
      "The page can render with a pending promise that the markup awaits, streaming the result later",
      "The promise is discarded",
      "It becomes a form action"
    ],
    "correctIndex": 1,
    "explanation": "Returning an unawaited promise lets SSR stream the shell first. Components commonly await that promise in an await block to show fallback content while data arrives.",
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
    "question": "How does a named form action such as save get selected from markup?",
    "options": [
      "With action=\"?/save\" on a POST form",
      "With a data attribute naming the function",
      "Automatically by button text",
      "Through bind:group"
    ],
    "correctIndex": 0,
    "explanation": "Named actions are addressed with the ?/name query in the form action attribute. The default action is used when no name is specified.",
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
    "question": "Which methods can trigger SvelteKit form actions?",
    "options": [
      "GET forms only",
      "POST forms",
      "Links clicked with modifiers",
      "WebSocket messages"
    ],
    "correctIndex": 1,
    "explanation": "Form actions are designed for mutations and are invoked by POST submissions. GET navigation and links use load functions and routing instead.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "What does the enhance callback result types argument distinguish?",
    "options": [
      "CSS result kinds",
      "Success, failure, redirect and error outcomes from the action",
      "Route priorities",
      "Store subscription kinds"
    ],
    "correctIndex": 1,
    "explanation": "enhance callbacks can inspect whether the action succeeded, failed validation, redirected or threw. Handling each result lets the UI update accordingly.",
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
    "question": "Why do SvelteKit forms still work when JavaScript is disabled?",
    "options": [
      "Because enhance is compiled into CSS",
      "Because a native POST to the action endpoint works without client enhancement",
      "Because actions run in the browser",
      "Because the adapter sends form data by email"
    ],
    "correctIndex": 1,
    "explanation": "Progressive enhancement layers JavaScript on a form that already has a valid method and action. Without JS, the browser performs a normal POST and receives the resulting page.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Which page option controls whether a route is prerendered at build time?",
    "options": [
      "csr",
      "prerender",
      "trailingSlash",
      "ssr"
    ],
    "correctIndex": 1,
    "explanation": "prerender = true asks SvelteKit to render the page during the build. csr, ssr and trailingSlash control client rendering, server rendering and URL slash shape instead.",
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
    "question": "How does SvelteKit discover links to prerender when crawling is enabled?",
    "options": [
      "It scans component source for comments",
      "It follows rendered links from prerendered entries during the build",
      "It requires every URL in robots.txt",
      "It reads the adapter name"
    ],
    "correctIndex": 1,
    "explanation": "With prerendering and crawling, SvelteKit starts from entries and follows links found in rendered pages. Comment text and adapter names do not drive discovery.",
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
    "question": "Which adapter output is a standalone Node server?",
    "options": [
      "adapter-static",
      "adapter-node",
      "adapter-auto on an unknown environment",
      "No adapter, the Vite plugin alone"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node builds a Node server entry that can listen on a port and handle requests. adapter-static emits files, and the Vite plugin alone does not produce a deployment server.",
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
    "question": "What does adapter-static fallback do for a single-page application configuration?",
    "options": [
      "It disables all routing",
      "It specifies a fallback page served for unmatched routes instead of prerendering every route",
      "It turns the app into a Node server",
      "It generates favicons"
    ],
    "correctIndex": 1,
    "explanation": "A fallback such as 200.html lets a static host serve that shell for client-side routes. Individual routes are not all prerendered in that mode.",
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
    "question": "What role does the sveltekit() Vite plugin itself play?",
    "options": [
      "It replaces the adapter",
      "It integrates SvelteKit routing, load and SSR handling into the Vite dev and build pipeline",
      "It minifies CSS only",
      "It stores form data"
    ],
    "correctIndex": 1,
    "explanation": "The plugin wires SvelteKit into Vite for development and builds. Deployment adapters remain a separate configuration in svelte.config.js.",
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
    "question": "Which environment access is limited to server code in SvelteKit?",
    "options": [
      "$env/static/public variables",
      "$env/dynamic/private access",
      "Both public and private modules anywhere",
      "import.meta.env.DEV in the browser"
    ],
    "correctIndex": 1,
    "explanation": "Private environment modules are available only on the server, protecting secrets from the client bundle. Public variables are the ones designed to be exposed to browser code.",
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
    "question": "Which variables from $env/static/public are intended for browser code?",
    "options": [
      "Variables prefixed with PUBLIC_",
      "Variables named SECRET_",
      "All environment variables",
      "None, environment variables are server-only"
    ],
    "correctIndex": 0,
    "explanation": "Static public variables must use the PUBLIC_ prefix configured for the app. That explicit opt-in keeps other environment values private.",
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
    "question": "What can a SvelteKit handle hook do for each request?",
    "options": [
      "Set headers or cookies on the response and pass control with resolve",
      "Compile components",
      "Replace the adapter at runtime",
      "Create routes"
    ],
    "correctIndex": 0,
    "explanation": "The handle hook wraps request processing, so it can add headers, set cookies or authenticate before calling resolve(event). Compilation and routing happen through other mechanisms.",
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
    "question": "What does goto() do in $app/navigation?",
    "options": [
      "It reloads the current CSS",
      "It performs client-side navigation to a URL, invalidating data as needed",
      "It compiles the target route",
      "It opens a new Vite server"
    ],
    "correctIndex": 1,
    "explanation": "goto navigates within the SPA using SvelteKit routing and runs the target load functions. It does not rebuild the app or start servers.",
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
    "question": "How can navigation be cancelled when the user has unsaved changes?",
    "options": [
      "With beforeNavigate returning or calling cancel for that navigation",
      "By setting csr = false",
      "By adding a keyed each block",
      "By calling untrack"
    ],
    "correctIndex": 0,
    "explanation": "beforeNavigate lets code veto a pending navigation, for example when a dirty form would lose edits. Page options and reactivity helpers do not block routing.",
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
    "question": "What does data-sveltekit-preload-code=\"hover\" control?",
    "options": [
      "Whether links are submitted as forms",
      "Preloading of the JavaScript for a linked route on hover",
      "Server cookies",
      "Prerender entries"
    ],
    "correctIndex": 1,
    "explanation": "Preload code fetches the route JavaScript chunk in advance without necessarily running its load data. POST forms, cookies and prerendering are separate concerns.",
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
    "question": "What is a request waterfall in a SvelteKit load function?",
    "options": [
      "A chain where each fetch waits for the previous one, delaying total time",
      "A CSS cascade for nested components",
      "A prerender crawl",
      "A sequence of form actions"
    ],
    "correctIndex": 0,
    "explanation": "Awaiting fetches one after another serialises their network time when they are independent. Starting them together or streaming promises avoids that avoidable delay.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "How does SvelteKit treat repeated identical GET fetches inside one load?",
    "options": [
      "Each call always makes a separate browser request",
      "Identical GET requests in the same load are deduplicated",
      "Fetch is disabled in load",
      "Only POST requests are deduplicated"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit memoises identical GET fetches during a load so shared helpers do not duplicate network work. Independent URLs still load separately.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "performance"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Which DevTools approach pauses code when a specific $state value changes during development?",
    "options": [
      "Adding {@debug value} to the template",
      "Setting prerender = true",
      "Using adapter-node",
      "Adding a keyed each block"
    ],
    "correctIndex": 0,
    "explanation": "{@debug} logs changing values in development and can break into the debugger depending on setup. Prerendering, adapters and each keys do not pause execution.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "state-runes"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Which testing query is preferred for finding a button by its accessible name?",
    "options": [
      "getByRole(\"button\", { name: ... })",
      "querySelector by internal class only",
      "getByText for a hidden label",
      "Reading component props directly"
    ],
    "correctIndex": 0,
    "explanation": "Role queries match how assistive technology sees the element, including its accessible name. Class selectors are brittle and props are implementation details.",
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
    "question": "Which heading structure is most accessible in page markup?",
    "options": [
      "Headings chosen only by font size, skipping levels",
      "A logical heading order using heading elements for document structure",
      "Divs with bold text instead of headings",
      "Multiple h1 elements for every paragraph"
    ],
    "correctIndex": 1,
    "explanation": "Screen reader users navigate by heading outline, so semantic heading elements in logical order help. Visual size can be styled independently with CSS.",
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
    "question": "What async work should generally be avoided doing at component top level in SvelteKit pages?",
    "options": [
      "Reading data prop passed from load",
      "Fetching data that blocks rendering when it belongs in a load function",
      "Registering onMount",
      "Declaring $state"
    ],
    "correctIndex": 1,
    "explanation": "Page data fetching belongs in load functions so SvelteKit can run, stream, cache and preload it properly. Top-level fetching in components complicates SSR and hydration.",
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
    "question": "What does the svelte:head title contribute to client-side navigation accessibility?",
    "options": [
      "Nothing at all",
      "SvelteKit uses the new title in its live-region announcement after navigation",
      "It becomes the route parameter",
      "It replaces the h1 in the DOM"
    ],
    "correctIndex": 1,
    "explanation": "After navigation SvelteKit announces the new page using its title in a polite live region. The title element remains in the document head rather than replacing headings.",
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
    "question": "What is logged when this component is destroyed after mounting?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => {\n    console.log(\"up\");\n    return () => console.log(\"down\");\n  });\n</script>\n<p>Panel</p>\n```",
    "options": [
      "up on mount, then down on destroy",
      "down on mount, then up on destroy",
      "up only, cleanup never runs",
      "Nothing on the client"
    ],
    "correctIndex": 0,
    "explanation": "onMount logs up after the component mounts in the browser. Its returned cleanup is the teardown, so down logs when the component is destroyed.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "What does the handler log after await tick()?\n\n```\n<script>\n  import { tick } from \"svelte\";\n  let label = $state(\"old\");\n  async function change() {\n    label = \"new\";\n    await tick();\n    console.log(document.querySelector(\"p\").textContent);\n  }\n</script>\n<button onclick={change}>Change</button>\n<p>{label}</p>\n```",
    "options": [
      "old",
      "new",
      "undefined",
      "label"
    ],
    "correctIndex": 1,
    "explanation": "Assigning label schedules a DOM update, and awaiting tick waits for that flush. The subsequent DOM read therefore sees new.",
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
    "question": "What value does the action log initially and after the parameter changes?\n\n```\n<script>\n  function paint(node, colour) {\n    console.log(\"set \" + colour);\n    return { update(next) { console.log(\"set \" + next); } };\n  }\n  let colour = $state(\"red\");\n</script>\n<div use:paint={colour}></div>\n<button onclick={() => colour = \"blue\"}>Paint blue</button>\n```",
    "options": [
      "set red at setup, then set blue from update after the click",
      "set blue at setup only",
      "set red twice with no update",
      "Nothing, actions do not receive updates"
    ],
    "correctIndex": 0,
    "explanation": "Setup receives the initial red parameter. When colour changes to blue, Svelte calls the returned update method with the new parameter.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "state-runes"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "What does this custom transition return for each animation frame via css?\n\n```\n<script>\n  function widen(node, { duration = 200 }) {\n    return { duration, css: (t) => `opacity: ${t}` };\n  }\n  let show = $state(false);\n</script>\n<button onclick={() => show = !show}>Toggle</button>\n{#if show}<p transition:widen>Card</p>{/if}\n```",
    "options": [
      "A width from 0 to the node width",
      "Opacity interpolated from 0 to 1 as the transition progresses",
      "Colour red to blue",
      "No visual change"
    ],
    "correctIndex": 1,
    "explanation": "The css callback is called with progress t across the duration. Returning opacity: t fades the element in during entry and reverses during exit for a bidirectional transition.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "In which direction does the panel enter when shown?\n\n```\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly={{ x: 120, duration: 400 }}>Panel</p>{/if}\n```",
    "options": [
      "It flies in from the right by 120px",
      "It flies in from above",
      "It only scales down",
      "It does not move"
    ],
    "correctIndex": 0,
    "explanation": "fly with a positive x offset starts the element shifted right and animates it to its natural position. The in: directive restricts that motion to entry.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "What happens only on the way out in this markup?\n\n```\n<script>\n  import { scale } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<div out:scale>Dialog</div>{/if}\n```",
    "options": [
      "The div scales in when created",
      "The div appears instantly and scales out when removed",
      "The div slides while visible",
      "Nothing animates"
    ],
    "correctIndex": 1,
    "explanation": "out:scale selects only the exit animation. Entry has no transition directive, so the element appears immediately and animates when destroyed.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "What does this render when kind is \"header\"?\n\n```\n<script>\n  let kind = $state(\"header\");\n</script>\n<svelte:element this={kind} class=\"title\">Report</svelte:element>\n```",
    "options": [
      "A literal <svelte:element> tag",
      "An h1 element",
      "A header element containing Report",
      "A component named Report"
    ],
    "correctIndex": 2,
    "explanation": "svelte:element creates the DOM tag named by the this variable. With kind set to header, the rendered element is a header containing the text.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "What is rendered when toggle is clicked?\n\n```\n<script>\n  import Editor from \"./Editor.svelte\";\n  import Viewer from \"./Viewer.svelte\";\n  let editing = $state(false);\n  const Current = $derived(editing ? Editor : Viewer);\n</script>\n<button onclick={() => editing = true}>Edit</button>\n<Current text=\"Draft\" />\n```",
    "options": [
      "Viewer changes to Editor by recreating the component at the same position",
      "Both components render together",
      "A compile error because components cannot be variables",
      "Only the button text changes"
    ],
    "correctIndex": 0,
    "explanation": "In runes mode a component is a value, here selected by a derived variable. Changing editing swaps the component value and Svelte renders Editor instead of Viewer.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "derived-runes"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "What node values are passed onward by this legacy component for <List title=\"Games\" />?\n<!-- List.svelte -->\n\n```\n<script>\n  export let title;\n</script>\n<Panel {...$$props} />\n<!-- Panel renders title in an h2 -->\n```",
    "options": [
      "Only title, because $$props includes declared props",
      "No props, $$props is empty in child components",
      "A store containing title",
      "Only children markup"
    ],
    "correctIndex": 0,
    "explanation": "$$props contains all props passed to the legacy component, including its declared title prop here. Spreading it therefore forwards title to Panel.",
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
    "question": "What does svelte-check report when this parent omits the required generic prop?\n<!-- Picker.svelte -->\n\n```\n<script lang=\"ts\" generics=\"T\">\n  type Props = { value: T };\n  let { value }: Props = $props();\n</script>\n<p>{value}</p>\n<!-- Parent.svelte -->\n<Picker />\n```",
    "options": [
      "No diagnostic, generics make props optional",
      "A type error because value is required by Props",
      "A CSS warning only",
      "The parent is compiled to use Picker without value"
    ],
    "correctIndex": 1,
    "explanation": "The generic component still requires the value prop declared in its Props type. Omitting it in the parent is a type error reported by svelte-check.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "What does output.css.code contain after compiling this component?\n\n```\nimport { compile } from \"svelte/compiler\";\nconst output = compile(\"<p class=note>Hi</p><style>.note { color: red; }</style>\");\n```",
    "options": [
      "Empty CSS because Svelte discards styles",
      "Scoped CSS for the note rule",
      "A link to an external stylesheet file",
      "Only the HTML title"
    ],
    "correctIndex": 1,
    "explanation": "The compile result exposes generated JavaScript and CSS. Component styles are emitted as scoped CSS in the css output rather than discarded.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "styling"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "What inconsistency can hydration report for this component?\n\n```\n<script>\n  let stamp = Date.now();\n</script>\n<p>{stamp}</p>\n```",
    "options": [
      "The server stamp and the later client stamp can differ for the initial render",
      "Nothing, Date.now is frozen during hydration",
      "The paragraph is removed on the server",
      "A form action runs"
    ],
    "correctIndex": 0,
    "explanation": "The server evaluates Date.now during SSR and the client evaluates it again during hydration, potentially producing different text. Initial markup should be deterministic to avoid a mismatch.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "reactivity"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "What is the safe browser-only place for this window access?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let width = $state(0);\n  onMount(() => { width = window.innerWidth; });\n</script>\n<p>{width}</p>\n```",
    "options": [
      "Top level of any server-rendered component",
      "Inside onMount, which runs only in the browser after mount",
      "Inside a CSS rule",
      "Inside setContext during SSR"
    ],
    "correctIndex": 1,
    "explanation": "onMount does not run during server rendering, so window exists there. The initial server value remains 0 until the browser fills in the real width.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "What response does this endpoint produce for a GET request?\n\n```\n// src/routes/api/status/+server.js\nexport function GET() {\n  return Response.json({ ok: true }, { status: 201 });\n}\n```",
    "options": [
      "An HTML page with status 201",
      "A JSON body {\"ok\":true} with HTTP status 201",
      "A redirect to /api/status",
      "A form action result"
    ],
    "correctIndex": 1,
    "explanation": "The GET handler returns a Response whose body is JSON and whose status is 201. Endpoints return responses directly rather than rendering pages.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Which page renders for GET /about when both files exist?\n\n```\n// src/routes/[slug]/+page.svelte renders \"dynamic {params}\"\n// src/routes/about/+page.svelte renders \"About page\"\n```",
    "options": [
      "The dynamic [slug] page",
      "The static about page",
      "Both pages nested together",
      "A 404 error, because routes conflict"
    ],
    "correctIndex": 1,
    "explanation": "Static segments take precedence over dynamic ones, so /about matches the about route. The dynamic route would handle other one-segment paths.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Where does the admin layout wrapper apply in this tree?\n\n```\n// src/routes/(admin)/+layout.svelte renders an admin nav and children\n// src/routes/(admin)/settings/+page.svelte\n// src/routes/reports/+page.svelte\n```",
    "options": [
      "Only to settings, because (admin) is omitted from the URL but scopes its subtree",
      "To reports as well because layouts are global",
      "To no pages, groups are ignored",
      "Only if the URL is /admin/settings"
    ],
    "correctIndex": 0,
    "explanation": "The group folder scopes the layout to routes beneath it while contributing no URL segment. Settings uses the admin layout at /settings; reports is outside the group.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "component-composition"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "What renders when the child dashboard load throws error(403, \"Staff only\")?\n<!-- src/routes/dash/+error.svelte -->\n\n```\n<script>\n  import { page } from \"$app/state\";\n</script>\n<h1>{page.status}: {page.error.message}</h1>\n<!-- src/routes/dash/+page.server.js load throws the 403 error above -->\n```",
    "options": [
      "The normal dashboard page with an empty heading",
      "The dash error boundary showing 403 and Staff only",
      "A blank white page in production",
      "The root layout only, with no error UI anywhere"
    ],
    "correctIndex": 1,
    "explanation": "The nearest +error boundary for the dash subtree catches the thrown error. Its page state exposes status 403 and the supplied message.",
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
    "question": "What value is available from the universal load at /books/dune?\n\n```\n// src/routes/books/[title]/+page.js\nexport const load = async ({ params, fetch }) => {\n  const res = await fetch(\"/api/book/\" + params.title);\n  return { book: await res.json() };\n};\n// Assume the API returns { name: \"Dune\" }\n```",
    "options": [
      "page.params only, load data is lost",
      "data.book.name is Dune in +page.svelte",
      "A 500 because fetch cannot run in universal load",
      "The raw Response object as data.book"
    ],
    "correctIndex": 1,
    "explanation": "Universal load receives params and a SvelteKit fetch helper. It awaits the JSON and returns it, so the matching page component receives data.book.name.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "What runs again after the form action calls invalidate(\"app:cart\")?\n\n```\n// +page.js load calls depends(\"app:cart\") and returns the cart count\n// +page.server.js default action mutates the cart and calls invalidate(\"app:cart\")\n```",
    "options": [
      "Only the action itself",
      "The page load depending on app:cart, refreshing the count",
      "The Vite dev server restarts",
      "All CSS is recompiled"
    ],
    "correctIndex": 1,
    "explanation": "depends registered the load under app:cart, so invalidate targets and re-runs that load. Unrelated infrastructure such as the dev server is unaffected.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "What does the page log first when this streaming load runs?\n\n```\n// +page.server.js\nexport const load = () => {\n  console.log(\"load start\");\n  return { later: Promise.resolve(\"ready\") };\n};\n// +page.svelte uses {#await data.later}Loading{:then value}{value}{/await}\n```",
    "options": [
      "ready before load start",
      "load start, then the pending branch until the promise resolves",
      "A 500 because load promises cannot stream",
      "Loading forever, because promises are discarded"
    ],
    "correctIndex": 1,
    "explanation": "The load function starts synchronously, logs, and returns a pending promise as data. SSR can stream the pending branch first and later flush the resolved value.",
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
    "question": "What does Card render when the parent passes no children?\n<!-- Card.svelte (legacy) -->\n\n```\n<p><slot>Empty tray</slot></p>\n<!-- Parent usage: <Card /> -->\n```",
    "options": [
      "Its surrounding paragraph is omitted",
      "A compile error for the missing children",
      "The text from the Card file name",
      "The fallback slot content \"Empty tray\""
    ],
    "correctIndex": 3,
    "explanation": "In a legacy component, content written inside a slot element is fallback content. It renders when the parent supplies no children for that slot.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "What is the paragraph value after this form is submitted twice?\n\n```\n<script>\n  let saves = 0;\n  function save() { saves++; }\n</script>\n<form on:submit|preventDefault|once={save}><button>Save</button></form>\n<p>{saves}</p>\n```",
    "options": [
      "2, because both submissions run the handler",
      "1, and both submissions reload the page",
      "2, with the reload prevented both times",
      "1, with the reload prevented on the handled submission"
    ],
    "correctIndex": 3,
    "explanation": "The once modifier removes the listener after the first call, so saves increments only once. preventDefault stops the reload for that handled submission.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "forms"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "What happens to the interval after the only subscriber unsubscribes?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  export const clock = readable(\"start\", (set) => {\n    const id = setInterval(() => set(\"tick\"), 1000);\n    return () => clearInterval(id);\n  });\n  const off = clock.subscribe(() => {});\n  off();\n</script>\n```",
    "options": [
      "It keeps ticking forever because the returned function is ignored",
      "set throws because a readable store has no internal setter",
      "The interval is cleared by the returned stop function, so no later ticks are sent",
      "A new subscriber is created automatically"
    ],
    "correctIndex": 2,
    "explanation": "The function returned from the start callback is the stop function. Svelte calls it when the last subscriber leaves, which here clears the interval.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "In a @testing-library/svelte test, what does the paragraph show after the awaited click?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Bump</button>\n<p>{count}</p>\n<!-- test: render(Counter); await userEvent.click(screen.getByRole(\"button\", { name: \"Bump\" })) -->\n```",
    "options": [
      "0, because click handlers do not run in jsdom tests",
      "A query error, because buttons cannot be clicked by role",
      "2, because render clicks the button once during setup",
      "1, because the awaited click runs the handler and flushes the update"
    ],
    "correctIndex": 3,
    "explanation": "userEvent click dispatches the button click and the testing library awaits the resulting tick before returning control. The count state therefore updates to 1.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "What development output does this tag add when the app runs in dev mode?\n\n```\n<script>\n  let count = $state(1);\n</script>\n{@debug count}\n<button onclick={() => count++}>Plus</button>\n```",
    "options": [
      "It renders the count as an extra paragraph in the page",
      "It uploads the count to a production analytics endpoint",
      "It lets browser devtools inspect count updates through console and component tooling",
      "It pauses execution like a debugger statement on every render"
    ],
    "correctIndex": 2,
    "explanation": "{@debug} is a development aid that reports the listed values to browser devtools when they change. It does not render visible markup or pause execution.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "state-runes"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "What does the paragraph show after this update runs?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const score = writable(2);\n  score.update((n) => n * 3);\n</script>\n<p>{$score}</p>\n```",
    "options": [
      "2, because update ignores its callback result",
      "undefined, because update returns no value to display",
      "3, because the callback replaces the stored value directly",
      "6, because update passes the current 2 to the callback and stores the returned 6"
    ],
    "correctIndex": 3,
    "explanation": "writable.update calls the callback with the current value and stores whatever it returns. Multiplying 2 by 3 leaves 6 in the store.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "What total does the paragraph show?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(2);\n  const b = writable(3);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n</script>\n<p>{$total}</p>\n```",
    "options": [
      "The string \"23\", because array values are concatenated",
      "undefined, because the array form needs an object callback",
      "5, because both current store values are passed to the callback",
      "0, because derived stores start empty"
    ],
    "correctIndex": 2,
    "explanation": "The array form of derived passes an array of the source values to the callback. Adding the current values 2 and 3 produces the numeric total 5.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "What does the span text become after label changes from \"Open\" to \"Close\"?\n\n```\n<script>\n  let label = $state(\"Open\");\n  function tooltip(node, text) {\n    node.textContent = text;\n    return { update(newText) { node.textContent = newText; } };\n  }\n</script>\n<span use:tooltip={label}></span>\n<button onclick={() => label = \"Close\"}>Toggle</button>\n```",
    "options": [
      "\"Open\", because action parameters are read only once",
      "Empty, because the span has no children",
      "\"Close\" from span children markup only",
      "\"Close\", because the action update method receives the new parameter"
    ],
    "correctIndex": 3,
    "explanation": "When the parameter expression changes, Svelte calls the action update method with the new value. That method writes Close into the node textContent.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "state-runes"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "What does flip do for the Pen item when this list is reordered?\n\n```\n<script>\n  let items = $state([\n    { id: 1, name: \"Pen\", duration: 150 },\n    { id: 2, name: \"Pad\", duration: 80 }\n  ]);\n</script>\n<button onclick={() => items.reverse()}>Reorder</button>\n<ul>{#each items as item (item.id)}<li animate:flip={{ duration: item.duration }}>{item.name}</li>{/each}</ul>\n```",
    "options": [
      "Nothing, because flip only runs on mount",
      "It fades Pen out and creates a new node for it",
      "It reorders the array by itself",
      "It animates Pen moving to its new position over 150ms"
    ],
    "correctIndex": 3,
    "explanation": "animate:flip animates an existing keyed element between its old and new positions. The per-item duration parameter here is 150 for Pen.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "What transforms .svelte imports in this plain Vite configuration?\n\n```\n// vite.config.js\nimport { svelte } from \"@sveltejs/vite-plugin-svelte\";\nexport default { plugins: [svelte()] };\n```",
    "options": [
      "A SvelteKit adapter compiles the files at deploy time",
      "Vite core parses .svelte files natively",
      "The svelte plugin from @sveltejs/vite-plugin-svelte runs the Svelte compiler",
      "The browser compiles components at runtime"
    ],
    "correctIndex": 2,
    "explanation": "For a plain Vite app, @sveltejs/vite-plugin-svelte hooks into Vite transforms and compiles .svelte files. SvelteKit projects instead use the sveltekit plugin.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "What does svelte-check report for this parent usage?\n<!-- Child.svelte -->\n\n```\n<script generics=\"Item extends { value: number }\" lang=\"ts\">\n  type Props = { item: Item };\n  let { item }: Props = $props();\n</script>\n<p>{item.value}</p>\n<!-- Parent.svelte -->\n<Child item={{ value: \"high\" }} />\n```",
    "options": [
      "No diagnostic, because strings are converted to numbers at runtime",
      "No diagnostic, because the generic prop is optional",
      "A runtime error only in production builds",
      "A type error, because value is a string but the constraint requires a number"
    ],
    "correctIndex": 3,
    "explanation": "The generic constraint requires Item to have a numeric value property. Passing a string value violates that constraint, so svelte-check reports it.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "What does Chip display?\n\n```\n// theme.js\nexport const themeKey = Symbol(\"theme\");\n<!-- Parent.svelte -->\n<script>\n  import { setContext } from \"svelte\";\n  import { themeKey } from \"./theme.js\";\n  setContext(themeKey, \"dark\");\n</script>\n<Chip />\n<!-- Chip.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  import { themeKey } from \"./theme.js\";\n  const theme = getContext(themeKey);\n</script>\n<p>{theme}</p>\n```",
    "options": [
      "undefined, because context only holds objects",
      "A Symbol value rendered as text",
      "\"dark\", because the same exported Symbol key finds the parent context value",
      "A compile error, because Symbols cannot be context keys"
    ],
    "correctIndex": 2,
    "explanation": "Both components import the same Symbol instance from the shared module. getContext with that key returns the value the parent set during initialization.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "What does Layout render for this page usage?\n<!-- Layout.svelte -->\n\n```\n<script>\n  let { header, children } = $props();\n</script>\n<header>{@render header()}</header>\n<main>{@render children()}</main>\n<!-- Page usage -->\n<Layout>{#snippet header()}<h1>Reports</h1>{/snippet}<p>Body</p></Layout>\n```",
    "options": [
      "Only the Body paragraph, because header snippets need a slot tag",
      "The h1 as children and no Body text",
      "A compile error for passing a named snippet implicitly",
      "The Reports heading in the header and Body in the main element"
    ],
    "correctIndex": 3,
    "explanation": "A snippet declared among the children is passed as a named prop when it matches a destructured prop name. Layout renders header and children in their places.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "What is logged in the paragraph when the Inner button is clicked?\n\n```\n<script>\n  let log = $state(\"\");\n</script>\n<div onclick={() => log = \"outer\"}>\n  <button onclick={(event) => { event.stopPropagation(); log = \"inner\"; }}>Inner</button>\n</div>\n<p>{log}</p>\n```",
    "options": [
      "\"outer\" only, because handlers run outermost first",
      "\"inner then outer\", because both handlers always run",
      "An empty string, because stopPropagation cancels the click itself",
      "\"inner\" only, because stopPropagation prevents bubbling to the div handler"
    ],
    "correctIndex": 3,
    "explanation": "The button handler runs first and calls stopPropagation. The event therefore does not bubble to the surrounding div handler, leaving log as inner.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "What value stays shown if the only subscriber unsubscribes before the delay elapses?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const ready = readable(false, (set) => {\n    const id = setTimeout(() => set(true), 1000);\n    return () => clearTimeout(id);\n  });\n  const off = ready.subscribe(() => {});\n  off();\n</script>\n<p>{$ready}</p>\n```",
    "options": [
      "true, because the timeout fires regardless of subscribers",
      "An error, because a readable timeout cannot be cleared",
      "false, because the stop function clears the timeout before it can set true",
      "A new default value from the next subscriber"
    ],
    "correctIndex": 2,
    "explanation": "Unsubscribing the last subscriber runs the returned stop function. clearTimeout cancels the pending set(true), so the store value remains false.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "What does the paragraph show after this awaited test click?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Increase</button>\n<p>{count}</p>\n<!-- test: render(Counter); const button = screen.getByRole(\"button\", { name: \"Increase\" }); await userEvent.click(button); -->\n```",
    "options": [
      "0, because getByRole returns a copy that cannot be clicked",
      "A timeout, because accessible names exclude button text",
      "10, because userEvent clicks once per rendered element type",
      "1, because the named button handler runs and the DOM flushes before the await resolves"
    ],
    "correctIndex": 3,
    "explanation": "getByRole finds the button by its accessible name Increase. Clicking it increments the state and the awaited userEvent lets Svelte flush the new text.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "What extra development behaviour does the dev option enable for this mount?\n\n```\nimport { mount } from \"svelte\";\nmount(Panel, { target: document.body, props: { count: 1 }, dev: true });\n<!-- Panel.svelte contains {@debug count} -->\n```",
    "options": [
      "All components are forced to render on the server",
      "@debug appears as visible text in the document body",
      "Dev-only diagnostics, including @debug reporting, are emitted for the mounted component",
      "Every component gains a production debugger statement"
    ],
    "correctIndex": 2,
    "explanation": "The dev mount option turns on development mode for that component tree. Development-only output such as @debug logging is then produced instead of being stripped.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "What is dataset.text after label changes, before the element is removed?\n\n```\n<script>\n  let label = $state(\"Open\");\n  function badge(node, text) {\n    node.dataset.text = text;\n    return { destroy() { console.log(\"badge gone\"); } };\n  }\n</script>\n<span use:badge={label}></span>\n<button onclick={() => label = \"Close\"}>Toggle</button>\n```",
    "options": [
      "\"Close\", because destroy receives parameter changes",
      "undefined, because dataset is cleared on any state change",
      "\"Close\" is rendered by the span children only",
      "\"Open\", because without an update method later parameter changes are not applied by the action"
    ],
    "correctIndex": 3,
    "explanation": "The action setup runs once with the initial parameter. When label changes, Svelte looks for an update method, and this action defines none, so dataset.text stays Open.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "What does the parent render from this legacy named slot?\n<!-- Card.svelte -->\n\n```\n<slot name=\"body\" user={{ name: \"Ada\" }}>Guest</slot>\n<!-- Parent.svelte -->\n<Card><p slot=\"body\" let:user>Hi {user.name}</p></Card>\n```",
    "options": [
      "\"Guest\", because named slots ignore slot props",
      "An empty paragraph, because user is undefined in the parent",
      "Both Guest and Hi Ada together",
      "\"Hi Ada\", because let:user receives the slot prop object"
    ],
    "correctIndex": 3,
    "explanation": "The slot element passes a user object to the parent content. The let:user directive binds that prop, so the paragraph renders the supplied name.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "What is logged when the Inner button is clicked?\n\n```\n<script>\n  let log = \"\";\n  function inner() { log = \"inner\"; }\n  function outer() { log = \"outer\"; }\n</script>\n<div on:click={outer}>\n  <button on:click|stopPropagation={inner}>Inner</button>\n</div>\n<p>{log}</p>\n```",
    "options": [
      "\"outer\" only, because the div handler runs first",
      "\"inner then outer\", setting a single string twice",
      "\"inner\" only, because stopPropagation keeps the click from reaching the div handler",
      "Nothing, because stopPropagation cancels the button handler too"
    ],
    "correctIndex": 2,
    "explanation": "The legacy stopPropagation modifier stops the event from bubbling after the button handler runs. Only the inner assignment therefore determines the paragraph.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "What does the paragraph show after count is set to 4?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(2);\n  const squared = derived(count, ($count) => $count * $count);\n  count.set(4);\n</script>\n<p>{$squared}</p>\n```",
    "options": [
      "2, because derived stores capture only the initial value",
      "4, because the source value is forwarded unchanged",
      "8, because set doubles derived values",
      "16, because the derived callback recomputes 4 times 4"
    ],
    "correctIndex": 3,
    "explanation": "Setting count notifies the derived store, which reruns its callback with 4. The squared value stored and displayed is therefore 16.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Why does this Vitest configuration work for a component render test?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nexport default { plugins: [sveltekit()], test: { environment: \"jsdom\" } };\n```",
    "options": [
      "jsdom compiles .svelte files into test assertions",
      "Vitest renders components without any DOM implementation",
      "The jsdom environment provides document and window globals that render and queries need",
      "The sveltekit plugin replaces assertions with DOM queries"
    ],
    "correctIndex": 2,
    "explanation": "Component rendering and Testing Library queries manipulate a DOM. The jsdom test environment supplies document and window so those APIs exist during tests.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "What does svelte-check report for this parent, and what happens on a button click?\n<!-- Child.svelte -->\n\n```\n<script lang=\"ts\">\n  type Props = { label: string; onSave?: (id: number) => void };\n  let { label, onSave }: Props = $props();\n</script>\n<button onclick={() => onSave?.(1)}>{label}</button>\n<!-- Parent.svelte -->\n<Child label=\"Save\" />\n```",
    "options": [
      "A type error, because onSave is required by Props",
      "A type error, because label is a string prop",
      "A runtime error, because an undefined callback is called",
      "No diagnostic, and clicking does nothing because the optional callback is undefined"
    ],
    "correctIndex": 3,
    "explanation": "The question mark makes onSave optional, so omitting it is valid. Optional chaining then makes the click handler a harmless no-op when no callback was passed.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "What does the compiler report for this unkeyed list?\n\n```\n<script>\n  let items = $state([\"pen\", \"pad\"]);\n</script>\n<ul>{#each items as item}<li animate:flip>{item}</li>{/each}</ul>\n```",
    "options": [
      "Nothing, because flip measures unkeyed items by text content",
      "It silently removes animate:flip and compiles the list normally",
      "It sorts the items so flip can track positions",
      "An error that animate:flip must be on a direct child of a keyed each block"
    ],
    "correctIndex": 3,
    "explanation": "flip needs stable element identity between renders to measure movement. Svelte therefore requires animate:flip inside a keyed each block.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "What does Leaf display in this tree?\n<!-- Root.svelte -->\n\n```\n<script>\n  import { setContext } from \"svelte\";\n  setContext(\"panel\", \"settings\");\n</script>\n<Middle />\n<!-- Middle.svelte renders its children without reading context -->\n<!-- Leaf.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  const panel = getContext(\"panel\");\n</script>\n<p>{panel}</p>\n```",
    "options": [
      "undefined, because Middle must forward context manually",
      "A compile error, because string keys cannot cross components",
      "\"settings\", because descendants inherit context from ancestors",
      "The Middle component name"
    ],
    "correctIndex": 2,
    "explanation": "Context is inherited down the component tree, not only by direct children. Leaf therefore reads the panel value that Root set, even though Middle never mentions it.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "What list item is rendered by this snippet call?\n\n```\n{#snippet row(item)}<li>{item}</li>{/snippet}\n<ul>{@render row(\"pen\")}</ul>\n```",
    "options": [
      "An empty list, because snippets take no arguments",
      "The literal text row(\"pen\") inside the ul",
      "Two items, one for the definition and one for the call",
      "A single li element containing pen"
    ],
    "correctIndex": 3,
    "explanation": "Calling the snippet with an argument binds that value to the item parameter. Rendering the snippet inserts one li whose text is pen.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "What does the paragraph show?\n\n```\n<script>\n  import { writable, get } from \"svelte/store\";\n  const level = writable(3);\n  level.set(7);\n  const current = get(level);\n</script>\n<p>{current}</p>\n```",
    "options": [
      "3, because get returns the initial store value",
      "undefined, because get needs a component subscription",
      "7, because get reads the current value after set",
      "An error, because get only works with the $ prefix"
    ],
    "correctIndex": 2,
    "explanation": "get subscribes, captures the current value, and unsubscribes immediately. After level.set(7), that current value is 7.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "What does the nonpassive modifier allow this handler to do?\n\n```\n<script>\n  function preventScroll(event) { event.preventDefault(); }\n</script>\n<div on:touchmove|nonpassive={preventScroll}>Scrollable region</div>\n```",
    "options": [
      "It removes the touch listener after the first touch",
      "It stops the event from bubbling to parents",
      "It converts touchmove into a click event",
      "It opts out of the passive listener default so preventDefault can stop scrolling"
    ],
    "correctIndex": 3,
    "explanation": "Touch listeners are passive by default for scrolling performance, and passive listeners cannot call preventDefault. nonpassive opts this listener out so the handler can prevent scrolling.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "What happens in a test that awaits screen.findByText(\"Loaded\") for this component?\n<!-- Status.svelte -->\n\n```\n<script>\n  let message = $state(\"Loading\");\n  setTimeout(() => { message = \"Loaded\"; }, 50);\n</script>\n<p>{message}</p>\n<!-- test awaits findByText(\"Loaded\") and then asserts it is present -->\n```",
    "options": [
      "It fails immediately, because findByText checks only once",
      "It returns the Loading paragraph as if it matched",
      "It clicks the paragraph to force the timeout to run",
      "It keeps querying until Loaded appears, then resolves so the assertion passes"
    ],
    "correctIndex": 3,
    "explanation": "findBy queries retry until their text appears or a timeout expires. The 50ms state change happens first, so the awaited query resolves with the Loaded element.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Why does this TypeScript component compile in a Vite + Svelte setup?\n\n```\n// svelte.config.js\nimport { vitePreprocess } from \"@sveltejs/vite-plugin-svelte\";\nexport default { preprocess: vitePreprocess() };\n<!-- Panel.svelte -->\n<script lang=\"ts\">\n  let { title }: { title: string } = $props();\n</script>\n<h2>{title}</h2>\n```",
    "options": [
      "The browser strips TypeScript annotations at runtime",
      "svelte-check replaces the compiler during builds",
      "vitePreprocess transforms the lang=\"ts\" script before Svelte compilation",
      "The SvelteKit adapter erases types in production only"
    ],
    "correctIndex": 2,
    "explanation": "Preprocessors run before the Svelte compiler. vitePreprocess handles TypeScript syntax in lang=\"ts\" scripts, so the compiler receives plain JavaScript it can process.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Why is a `.svelte.js` module different from a `.svelte` component file?",
    "options": [
      "It holds shared reactive logic but renders no markup",
      "It must contain a `<style>` block",
      "It is compiled to CSS only",
      "It can only export one constant"
    ],
    "correctIndex": 0,
    "explanation": "`.svelte.js` files use runes in plain modules for shared state/logic, but have no template, whereas a `.svelte` file defines a component's markup, script and style.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "What runs once per component instance rather than once for the whole module?",
    "options": [
      "Top-level code in a `<script module>` block",
      "Top-level code in the instance `<script>` block",
      "Code inside `<svelte:options>`",
      "The contents of a `<style>` block"
    ],
    "correctIndex": 1,
    "explanation": "The instance script executes for every component instance, while module-script top-level code is evaluated once and shared by all instances.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "runes"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Which naming convention does the Svelte compiler expect for a component used in markup?",
    "options": [
      "All lowercase with dashes",
      "ALL_CAPS_SNAKE",
      "PascalCase starting with a capital letter",
      "A name starting with a digit"
    ],
    "correctIndex": 2,
    "explanation": "Capitalised tags are treated as components and lowercase tags as HTML elements, which is how the compiler distinguishes `<Widget/>` from `<widget>`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "template-syntax"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "What does `<svelte:options customElement=\"my-card\"/>` change about a component?",
    "options": [
      "It forces server-side rendering only",
      "It removes the need for a script block",
      "It makes props read-only",
      "It turns the component into a standards-based custom element"
    ],
    "correctIndex": 3,
    "explanation": "The option registers the component as a Web Component with the given tag name, bridging props and attributes to the custom-elements lifecycle.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Can a `.svelte` file contain both a `<script module>` and a `<script>` block?",
    "options": [
      "Yes, but the module block must come first",
      "No, the compiler rejects two script blocks",
      "Yes, in any order",
      "Only if the component has props"
    ],
    "correctIndex": 0,
    "explanation": "A file may have one module script and one instance script; the module script conventionally appears first and holds shared, once-evaluated code.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "What is the practical benefit of keeping one component per `.svelte` file?",
    "options": [
      "The compiler forbids multiple components per file",
      "Imports, tooling and code navigation map filename to component unambiguously",
      "Styles are automatically shared between files",
      "It enables `$state` to work"
    ],
    "correctIndex": 1,
    "explanation": "One component per file is the convention the ecosystem assumes: imports name the file, editors jump to it, and the default export is that component.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Does the order of top-level blocks (script, markup, style) in a `.svelte` file matter to the compiler?",
    "options": [
      "Style must always be first",
      "Script must always be last",
      "Blocks can appear in any order",
      "Markup must precede the script"
    ],
    "correctIndex": 2,
    "explanation": "The compiler parses recognised top-level regions regardless of their order; the script-markup-style order is only a readability convention.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "What happens to top-level instance-script code when the same component is mounted twice?",
    "options": [
      "It runs once and both instances share its variables",
      "It never runs in the browser",
      "It runs only for the first instance",
      "It runs once per instance, so each gets its own copy of locals"
    ],
    "correctIndex": 3,
    "explanation": "Each instance executes the instance script independently, which is why local `$state` and variables are not shared between two mounts of the same component.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Which file form runs no markup but can hold `$state` shared across components?",
    "options": [
      "`.svelte.ts` reactive modules",
      "`.css` files with `@state`",
      "Plain `.json` files",
      "`.svelte` files with empty markup"
    ],
    "correctIndex": 0,
    "explanation": "A `.svelte.ts` (or `.svelte.js`) module can declare `$state` consumed by components, because runes are enabled by the file extension recognised by the compiler/plugin.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Why can't a component read another component's internal local variable directly?",
    "options": [
      "The compiler strips all variable names",
      "Locals are private to an instance; only props, bindings and context expose data",
      "Only `$state` variables can be read externally",
      "Cross-component reads require a store"
    ],
    "correctIndex": 1,
    "explanation": "Encapsulation limits access to what a component exposes via `$props`, bindable props, getters and context; other locals stay instance-private.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "What does `{@html raw}` do in Svelte markup?",
    "options": [
      "Escapes its value as plain text",
      "Strips all tags from the value",
      "Inserts the value as unescaped HTML",
      "Renders the value only on the server"
    ],
    "correctIndex": 2,
    "explanation": "`{@html}` injects markup into the DOM without escaping, so it must only receive trusted/sanitised HTML because injected script or handlers would execute.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "What is `{@const x = ...}` allowed to appear inside?",
    "options": [
      "Only inside a top-level `<script>`",
      "Directly under a component root element",
      "Inside an attribute value",
      "Inside `{#if}`, `{#each}`, `{#snippet}` and similar blocks"
    ],
    "correctIndex": 3,
    "explanation": "`{@const}` declares a block-scoped constant and is only permitted inside blocks that introduce a scope, such as if/each branches and snippets.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "How are HTML comments written in Svelte markup without confusing the parser?",
    "options": [
      "With ordinary `<!-- ... -->`, which the compiler drops by default",
      "With `{/* ... */}` inside text",
      "Only inside `<script>`",
      "With `{#comment}` blocks"
    ],
    "correctIndex": 0,
    "explanation": "Standard HTML comments are recognised by the parser and removed from output unless preserved, so they are safe anywhere markup is allowed.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "What does the `{expr}` expression tag do when `expr` is `null` or `undefined`?",
    "options": [
      "Throws a compile error",
      "Renders nothing for that node",
      "Renders the literal text 'null'",
      "Renders 'undefined'"
    ],
    "correctIndex": 1,
    "explanation": "Nullish expression values produce an empty text node, so optional values can be interpolated without guarding every occurrence.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Why must a literal `{` in text be written differently in Svelte markup?",
    "options": [
      "Braces are only valid in `<style>`",
      "The parser treats `{` as a comment opener",
      "`{` starts an expression tag, so it must be escaped as `{'{'}`",
      "Literal braces require `{@html}`"
    ],
    "correctIndex": 2,
    "explanation": "The opening brace begins an expression, so a literal brace is written as an expression such as `{'{'}` (or via an HTML entity).",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "What special tag inserts content into the document `<head>` from a component?",
    "options": [
      "`<meta>` at the component root",
      "`{@head}`",
      "`<head>`",
      "`<svelte:head>`"
    ],
    "correctIndex": 3,
    "explanation": "`<svelte:head>` is hoisted by the compiler into the document head, allowing a component to contribute title/meta tags wherever it is mounted.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "What does `{@debug a, b}` do at runtime?",
    "options": [
      "Logs the values whenever the component updates",
      "Deletes the listed variables",
      "Prints them only during compilation",
      "Throws if either value is undefined"
    ],
    "correctIndex": 0,
    "explanation": "`{@debug}` is a development aid that logs the named values to the console on updates; it is stripped in production builds.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "devtools"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Which attribute form spreads all remaining props onto an element/component?",
    "options": [
      "`{@rest}`",
      "`{...rest}`",
      "`...attrs` without braces",
      "`bind:rest`"
    ],
    "correctIndex": 1,
    "explanation": "The spread syntax `{...obj}` applies every enumerable property of the object as an attribute/prop, which is how forwarding props onward is done.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "props"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "How does Svelte treat `class:active={isOn}` differently from a plain `class` attribute?",
    "options": [
      "It only works on `<button>` elements",
      "It adds `active` permanently after first render",
      "It toggles the `active` class based on the boolean value",
      "It sets `className` instead of `class`"
    ],
    "correctIndex": 2,
    "explanation": "The `class:` directive conditionally applies that class name, merging with any static `class` attribute on the same element.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "styling"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "What is the purpose of `<svelte:element this={tag}>`?",
    "options": [
      "It declares a web component",
      "It hides conditional markup",
      "It registers a custom element with the browser",
      "It renders a dynamic element whose tag name is chosen at runtime"
    ],
    "correctIndex": 3,
    "explanation": "`<svelte:element>` creates whatever tag `this` resolves to, which enables data-driven element types the compiler could not know statically.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "In Svelte 5, which mechanism makes plain `let` reactive without a rune?",
    "options": [
      "None — plain top-level `let` is not reactive; use `$state`",
      "`let` is reactive automatically inside markup",
      "Prefix the variable with `$`",
      "Wrap it in `$derived`"
    ],
    "correctIndex": 0,
    "explanation": "Reactivity in runes mode comes from `$state`/`$props`/`$derived`; a plain `let` is just a normal variable the compiler does not instrument.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "runes"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "What is fine-grained reactivity in Svelte 5?",
    "options": [
      "Re-rendering the whole component on any change",
      "Updating only the DOM effects that read the changed value",
      "Re-running the instance script on every change",
      "Batching all changes per second"
    ],
    "correctIndex": 1,
    "explanation": "Effects track exactly which signals they read, so changing one value re-runs only the effects (and DOM updates) that depended on it — no virtual-DOM diff of the whole tree.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "When does a `$derived` value get recomputed after a dependency changes?",
    "options": [
      "Immediately at assignment time",
      "Only on the next user interaction",
      "Lazily, when something reads it (or an effect depending on it runs)",
      "Only when the component remounts"
    ],
    "correctIndex": 2,
    "explanation": "`$derived` values are lazy/pull-based: they are marked dirty on dependency change and recompute on read, avoiding wasted work for unread values.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "What does `untrack()` do inside an effect?",
    "options": [
      "Stops the effect from ever running again",
      "Unsubscribes all other effects",
      "Deletes the tracked signal",
      "Reads state without creating a dependency for that read"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` runs its callback with dependency tracking paused, so values read inside are seen but do not trigger re-runs when they change.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Which statement best describes signal-based reactivity?",
    "options": [
      "Reads register dependencies and writes notify dependents, forming a graph",
      "State lives in a central store and components subscribe manually",
      "The DOM is diffed against a virtual tree each change",
      "Only effects can read state"
    ],
    "correctIndex": 0,
    "explanation": "Signals are primitives where reads during an effect/derived execution are tracked and writes mark dependents dirty, giving precise updates without manual subscriptions.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "runes"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Why can a `$state` object be mutated deeply yet still update the UI?",
    "options": [
      "The compiler rewrites every property access into a setter",
      "`$state` wraps objects in a reactive proxy that tracks reads/writes",
      "Markup re-reads the object on every keystroke globally",
      "Mutation triggers a full page reload"
    ],
    "correctIndex": 1,
    "explanation": "`$state` proxies objects/arrays so property reads are tracked and writes notify dependents, enabling granular nested updates.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "What happens if an effect reads a signal outside any tracking context?",
    "options": [
      "It creates an implicit subscription",
      "It throws an error",
      "Nothing is tracked — reads outside effects/deriveds do not subscribe",
      "It subscribes the nearest ancestor component"
    ],
    "correctIndex": 2,
    "explanation": "Dependency tracking only happens while an effect or derived is executing; plain reads in event handlers or top-level code observe the current value without subscribing.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Which legacy mechanism coexists with runes in Svelte 5 for older components?",
    "options": [
      "`use:` actions only",
      "Compile-time macros",
      "The `each` block",
      "The `$:` reactive label and stores"
    ],
    "correctIndex": 3,
    "explanation": "Svelte 5 still supports legacy reactivity (`$:` statements and stores) in components that don't use runes, easing incremental migration.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "What does `flushSync()` from `svelte` change about updates?",
    "options": [
      "It forces pending effects/DOM updates to run synchronously before returning",
      "It disables reactivity permanently",
      "It flushes the file system",
      "It sorts pending state changes"
    ],
    "correctIndex": 0,
    "explanation": "`flushSync` runs scheduled effects immediately, useful when code must read the updated DOM right after a state change.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Why might reading the same `$derived` twice in one effect be cheap?",
    "options": [
      "Effects memoise all reads automatically",
      "Derived values are cached until a dependency changes",
      "JavaScript caches function results by default",
      "The browser caches DOM text"
    ],
    "correctIndex": 1,
    "explanation": "A derived computes once per dirty cycle and caches the result, so repeated reads within the same update return the memoised value.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "In legacy Svelte, what does a `$:` label guarantee about a statement?",
    "options": [
      "It runs once on mount",
      "It runs only during SSR",
      "It re-runs before an update whenever a referenced reactive value changes",
      "It is stripped in production"
    ],
    "correctIndex": 2,
    "explanation": "Legacy reactive statements execute before updates when their dependencies change (and once initially), giving derived-value and side-effect behaviour without runes.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Which assignment form is required for legacy reactivity to notice a variable change?",
    "options": [
      "`obj.prop = x` always suffices",
      "Calling `invalidate(obj)` manually",
      "Legacy mode tracks mutations via proxies",
      "Reassigning the variable itself (`obj = {...obj}`) in legacy mode"
    ],
    "correctIndex": 3,
    "explanation": "Legacy reactivity is assignment-based: mutating a property without reassigning the top-level variable does not trigger updates, unlike `$state` proxies.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "state-runes"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "What is the Svelte 5 replacement for a legacy `$:` derived assignment?",
    "options": [
      "`$derived`",
      "`$effect`",
      "`onMount`",
      "A store"
    ],
    "correctIndex": 0,
    "explanation": "Pure computations move to `$derived`, reserving `$effect` for side effects, which makes dependencies explicit and lazily evaluated.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "derived-runes"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "When do legacy reactive statements run relative to the DOM update?",
    "options": [
      "After the DOM has been updated",
      "Before the component updates, using the latest values",
      "Only during initial mount",
      "On a fixed timer"
    ],
    "correctIndex": 1,
    "explanation": "Reactive statements run before the update pass so derived values are correct when markup/effects read them — the same ordering `$derived` preserves lazily.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Can a legacy `$:` block contain its own `$:` declarations nested inside?",
    "options": [
      "Yes, nesting is the recommended style",
      "Only the outermost runs",
      "No — the inner label runs as a separate reactive statement of the component scope",
      "It is a compile error"
    ],
    "correctIndex": 2,
    "explanation": "Reactive labels are hoisted to component scope: a label inside a block still refers to component-level reactivity, so nesting does not create a local reactive scope.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "What is a common correctness trap in legacy `$:` side effects?",
    "options": [
      "They never run on the server",
      "They cannot read props",
      "They run after unmount",
      "They run during initial render too, so guards are needed for browser-only APIs"
    ],
    "correctIndex": 3,
    "explanation": "A `$:` statement that touches `window` executes on first render (including SSR), so it needs an `typeof window` guard or migration to `$effect`/lifecycle hooks.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "lifecycle"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "How does the compiler decide which variables a legacy `$:` statement depends on?",
    "options": [
      "By variables referenced (read) in the statement that are reactive",
      "By variables assigned inside the block",
      "By all component variables",
      "Manually via a dependency array"
    ],
    "correctIndex": 0,
    "explanation": "Referenced reactive variables become triggers; there is no dependency array, which is why reading extra values inside a `$:` block widens its trigger set.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "What is the runes replacement for a legacy `$:` statement that logs every change?",
    "options": [
      "`$derived`",
      "`$effect` with tracked reads",
      "`onDestroy`",
      "`$props`"
    ],
    "correctIndex": 1,
    "explanation": "Logging is a side effect, so it belongs in `$effect`, which re-runs when the values it reads change and can clean up between runs.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "effect-runes"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Why did Svelte 5 move away from `$:` as the primary reactive mechanism?",
    "options": [
      "`$:` was removed entirely",
      "`$:` did not work with TypeScript",
      "Its dependencies were implicit and ordering could surprise, so explicit runes replaced it",
      "`$:` only worked in SvelteKit"
    ],
    "correctIndex": 2,
    "explanation": "Runes make data flow explicit — `$derived` for values, `$effect` for side effects — avoiding hidden-trigger surprises of legacy reactive labels.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "In a mixed codebase, what marks a component as using legacy reactivity?",
    "options": [
      "Using `<script lang=\"ts\">`",
      "Importing a store",
      "Having a `<style>` block",
      "Absence of runes — plain `let`/`export let` semantics apply"
    ],
    "correctIndex": 3,
    "explanation": "A component is in legacy mode unless it uses runes; plain `let`/`export let`/`$:` then get the old assignment-based semantics.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "What does `$props()` return in Svelte 5?",
    "options": [
      "An object of the props passed to the component, reactive via its getters",
      "The component's DOM node",
      "A copy frozen at mount time",
      "Only callback props"
    ],
    "correctIndex": 0,
    "explanation": "`$props()` exposes all passed props through reactive accessors, so destructured values stay live while rest-spread snapshots those not destructured.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "When is a prop 'bindable' in Svelte 5?",
    "options": [
      "When given a default value",
      "When declared with `$bindable()` in `$props()`",
      "When it is a callback",
      "When passed with `bind:` by the parent only if also `$bindable`"
    ],
    "correctIndex": 1,
    "explanation": "Two-way binding requires the child to declare the prop with `$bindable()`; otherwise `bind:prop` in the parent is an error, keeping one-way data flow explicit.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "What does destructuring `$props()` with a renamed key do, e.g. `let { title: heading } = $props()`?",
    "options": [
      "It is not allowed",
      "It renames the attribute in the DOM",
      "It binds the `title` prop to a local variable named `heading`, still reactively",
      "It makes the prop bindable"
    ],
    "correctIndex": 2,
    "explanation": "Renaming in the destructure is plain JS destructuring over reactive getters, so `heading` tracks the `title` prop without changing the parent-facing name.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "What is the role of a default value in prop destructuring, e.g. `let { label = 'Save' } = $props()`?",
    "options": [
      "It only applies during SSR",
      "It makes the prop required",
      "It freezes the prop",
      "It supplies the value when the parent passes `undefined` (or omits the prop)"
    ],
    "correctIndex": 3,
    "explanation": "Defaults fill in when the incoming prop is `undefined`, giving components safe fallbacks while still accepting explicit values.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "How do you type props of a runes component in TypeScript?",
    "options": [
      "With an `interface`/`type` passed as generic to `$props()`",
      "With `export let` declarations",
      "Props cannot be typed",
      "Only via JSDoc on each line"
    ],
    "correctIndex": 0,
    "explanation": "`let { ... }: Props = $props()` (or the `$props<Props>()` form in modules) gives checked prop names/types without legacy `export let`.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "What does the `...rest` element of `$props()` contain?",
    "options": [
      "All props including destructured ones",
      "Props not explicitly destructured, as a reactive object",
      "Only DOM attributes",
      "A snapshot copy taken once"
    ],
    "correctIndex": 1,
    "explanation": "A rest element collects the remaining props and stays reactive, which is how wrappers forward unknown props to an inner element/component.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Can a child reassign a non-bindable prop locally?",
    "options": [
      "Yes, and the parent updates automatically",
      "The compiler makes such props constant",
      "It can reassign its local variable but the parent is unaffected and the value resets on prop change",
      "Reassigning throws a runtime error"
    ],
    "correctIndex": 2,
    "explanation": "Destructured props are variables: assignment changes only the child's local copy until the parent passes a new value, which overwrites it.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "What is a 'prop getter' pattern exposing from a component with `$props`?",
    "options": [
      "Nothing — props are read-only outside",
      "Only `$bindable` props can be getters",
      "Getters require a store",
      "A component can expose reactive getters via its props object for parents to read"
    ],
    "correctIndex": 3,
    "explanation": "Because `$props()` values are accessors, a component object/props can surface getters so parents reflect internal changes without two-way binding declarations.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Which pattern passes a callback prop idiomatically in Svelte 5?",
    "options": [
      "`onclick={handler}` attribute on the component",
      "`on:click={handler}` from parent",
      "Emitting a custom event first",
      "Only via context"
    ],
    "correctIndex": 0,
    "explanation": "Event-handler props use the `on*` attribute convention (`onclick`, `oninput`, …) matching DOM handler names, replacing legacy `on:` forwarding for components.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "What happens when a parent omits a required (no-default) prop?",
    "options": [
      "Compile error in all cases",
      "The prop is `undefined` at runtime; TypeScript flags it if typed",
      "It defaults to an empty string",
      "The component fails to mount"
    ],
    "correctIndex": 1,
    "explanation": "Without a default, an omitted prop reads as `undefined`; the type system catches it in typed code, but the runtime does not throw.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "In Svelte 5, how is an event handler attached to a DOM element?",
    "options": [
      "`on:click={fn}` only",
      "With `addEventListener` in the template",
      "`onclick={fn}` (or `on:click` legacy syntax, still supported)",
      "Via `bind:`"
    ],
    "correctIndex": 2,
    "explanation": "Runes mode uses the `on<event>` property form (`onclick`), while `on:click` remains working legacy syntax for compatibility.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "What object does a handler receive in `onclick={(e) => ...}`?",
    "options": [
      "The component instance",
      "A Svelte-wrapped event with `detail` only",
      "Nothing unless spread",
      "The native DOM `Event`/`MouseEvent` object"
    ],
    "correctIndex": 3,
    "explanation": "Handlers receive the native browser event, so `e.currentTarget`, `e.preventDefault()` and modifiers like `e.shiftKey` behave as in plain DOM code.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "How does a component communicate a custom event to its parent in runes mode?",
    "options": [
      "A callback prop such as `onsave` prop invoked by the child",
      "`dispatch('save')` from `svelte/internal`",
      "`createEventDispatcher` (legacy)",
      "Mutating the parent's variable"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 idiomatically uses callback props (`onsave={...}`), replacing event dispatchers with ordinary typed function props.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "props"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "What does `onkeydown={...}` with `e.key === 'Enter'` give you that a button click cannot?",
    "options": [
      "Nothing — keyboard handling needs a library",
      "Keyboard accessibility logic inside the same handler signature",
      "Automatic form submission",
      "Focus management"
    ],
    "correctIndex": 1,
    "explanation": "Keyboard events arrive as native events in the same `on*` system, so Enter/Escape handling is plain handler code guarding on `e.key`.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "accessibility"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "How are multiple handlers for the same element event combined in Svelte 5?",
    "options": [
      "Only one `onclick` is allowed",
      "`onclick` twice — the compiler merges them",
      "Attach one handler that calls both, or spread props objects containing handlers",
      "With `on:click|once` chains"
    ],
    "correctIndex": 2,
    "explanation": "Each `on*` attribute takes a single function, so composition is done in one handler or by spreading handler props from an object.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "What is event delegation in Svelte 5?",
    "options": [
      "Every handler is attached individually",
      "Events are forwarded to the parent component automatically",
      "Delegation only applies to custom events",
      "Handlers are attached at the nearest delegated ancestor for bubbling events to save listeners"
    ],
    "correctIndex": 3,
    "explanation": "For common bubbling events Svelte attaches one listener high in the tree and dispatches to the originating element's handlers, reducing listener count.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "performance"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Which events are NOT delegated by Svelte's delegation optimisation?",
    "options": [
      "Non-bubbling/focus-type events such as `focusin` variations Svelte attaches directly",
      "`click` and `input`",
      "All events are delegated",
      "Custom component callbacks"
    ],
    "correctIndex": 0,
    "explanation": "Events that do not bubble (or are captured) are attached directly to their element; delegation is an optimisation for bubbling events only.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "performance"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "What does the legacy `on:mouseenter` syntax still guarantee in Svelte 5?",
    "options": [
      "Nothing — it is removed",
      "It keeps working via a compatibility layer, including modifiers",
      "It only works in Svelte 4 files",
      "It requires the legacy compiler flag"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 accepts `on:event` syntax for backwards compatibility, so older components keep working without rewrites.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "How can a handler access the element it is attached to?",
    "options": [
      "Via a global `event.srcElement` only",
      "Via `this` in arrow functions",
      "Via `e.currentTarget`, which the compiler type-checks",
      "Via the parent component"
    ],
    "correctIndex": 2,
    "explanation": "`e.currentTarget` is the element hosting the handler (unlike `target`, which may be a child), and is correctly typed by the Svelte language tools.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "What happens to handlers when their element is removed from the DOM?",
    "options": [
      "They leak unless manually removed",
      "They keep firing on detached nodes",
      "The browser removes only manually added listeners",
      "Svelte removes its delegated/direct listeners during teardown automatically"
    ],
    "correctIndex": 3,
    "explanation": "The runtime cleans up listeners it attached when the effect/element is destroyed, so no manual `removeEventListener` pairing is needed for template handlers.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "lifecycle"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "What does `bind:value={text}` on an `<input>` guarantee?",
    "options": [
      "Two-way sync: typing updates `text` and changing `text` updates the input",
      "One-way display only",
      "Text is saved to localStorage",
      "The value is validated automatically"
    ],
    "correctIndex": 0,
    "explanation": "`bind:` creates a two-way link for binding-capable elements/props: user edits write back, and programmatic writes flow into the control.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Which of these can be two-way bound in Svelte 5?",
    "options": [
      "Any attribute, e.g. `bind:title` on a `<p>`",
      "`<input bind:value>`, `<select bind:value>`, `<details bind:open>` and component bindable props",
      "Only text inputs",
      "Only component props, never DOM properties"
    ],
    "correctIndex": 1,
    "explanation": "Bindings exist where the underlying property is writable and meaningful — form controls, details/media elements, dimensions — plus props declared `$bindable()`.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "What does `bind:this={el}` assign?",
    "options": [
      "The element's HTML string",
      "The element's event handlers",
      "A reference to the DOM element/component instance itself",
      "A jQuery-like wrapper"
    ],
    "correctIndex": 2,
    "explanation": "`bind:this` gives imperative access to the actual DOM node (or component instance), enabling focus(), measurements and third-party widget mounting.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "What does the group binding (`bind:group`) on radio/checkbox inputs do?",
    "options": [
      "Groups elements for styling only",
      "Submits the group as one field automatically",
      "Only the first input in the group is enabled",
      "Keeps a shared value: radios set it when checked, checkboxes toggle membership in an array"
    ],
    "correctIndex": 3,
    "explanation": "`bind:group` maintains the selected radio value or the array of checked checkbox values (compared by value), removing manual checked management.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "How does `bind:clientWidth` on a div behave?",
    "options": [
      "It is read-only and updates when the element resizes",
      "It sets a fixed width",
      "It only works during SSR",
      "It requires a resize observer polyfill manually"
    ],
    "correctIndex": 0,
    "explanation": "Dimension bindings are read-only measurements the runtime keeps current via resize observation, handy for responsive logic without manual listeners.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "performance"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Why does binding to a `$state` object property (`bind:value={user.name}`) update the UI twice-way?",
    "options": [
      "Bindings only work on top-level variables",
      "Because `bind:` writes through the reactive proxy",
      "The parent must listen for changes",
      "It requires `$bindable` on the user object"
    ],
    "correctIndex": 1,
    "explanation": "The binding assigns through the `$state` proxy path, so both the control and any reader of `user.name` see the new value reactively.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "What must a child declare for `bind:count={n}` from a parent to compile?",
    "options": [
      "Nothing — any prop is bindable",
      "A default value",
      "The prop must be declared with `$bindable()` in the child",
      "The parent must use `$state`"
    ],
    "correctIndex": 2,
    "explanation": "Opt-in bindability via `$bindable()` is what makes `bind:` legal, keeping the default data flow one-way until a component explicitly allows writes.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "props"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "What does `bind:files` on `<input type=\"file\">` provide?",
    "options": [
      "A string path",
      "Uploaded Blob data",
      "A writable file path on disk",
      "A `FileList` of selected files (or `null` when none)"
    ],
    "correctIndex": 3,
    "explanation": "File inputs expose a read-only `FileList` through `bind:files`; the browser never gives scripts a writable local path, only the selected file handles.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "How is two-way binding different from `value={x}` plus `oninput`?",
    "options": [
      "It is identical in behaviour but more concise and handles coercion (e.g. number inputs)",
      "`bind:` performs server round-trips",
      "`bind:` only works in runes mode",
      "Manual wiring cannot update the control programmatically"
    ],
    "correctIndex": 0,
    "explanation": "`bind:value` is sugar over value+input that also handles type-specific coercion (number/range/checkbox group) and programmatic sync, reducing boilerplate and bugs.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "When is `bind:this` on a component useful?",
    "options": [
      "To style the child from CSS",
      "To call imperative methods/getters exported by the child instance",
      "To pass props",
      "Never — components cannot be referenced"
    ],
    "correctIndex": 1,
    "explanation": "`bind:this` on a component yields its instance handle, through which exported functions/getters can be invoked imperatively when props alone are insufficient.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "components"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "What does `{#if cond}...{:else if other}...{/if}` guarantee about branches?",
    "options": [
      "All truthy branches render",
      "Branches render but are hidden with CSS",
      "Exactly the first truthy branch renders; others are absent from the DOM",
      "Evaluation order is undefined"
    ],
    "correctIndex": 2,
    "explanation": "If/else-if chains render a single branch and destroy the rest, so only one branch's DOM and effects exist at a time.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "In an `{#await promise}` block, which branch renders if the promise rejects?",
    "options": [
      "The `{:then}` branch with an undefined value",
      "The pending branch forever",
      "Nothing — the page crashes",
      "The `{:catch error}` branch, receiving the rejection reason"
    ],
    "correctIndex": 3,
    "explanation": "Await blocks have pending/then/catch branches; the catch branch captures rejections and receives the error as its variable (in SvelteKit, `+error.svelte` boundaries handle route-level load errors).",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "How does `{#key expr}...{/key}` differ from `{#if}` for resets?",
    "options": [
      "It recreates its subtree whenever `expr` changes (by identity/value), remounting children",
      "It hides children without destroying them",
      "It only changes a CSS key",
      "It sorts children by key"
    ],
    "correctIndex": 0,
    "explanation": "`{#key}` destroys and recreates contents when the key changes, resetting child state — the idiomatic way to remount a component per id.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "What must accompany every `{#if}` block in Svelte markup?",
    "options": [
      "An `{:else}` branch",
      "A closing `{/if}`",
      "A `bind:` attribute",
      "An `{#each}` wrapper"
    ],
    "correctIndex": 1,
    "explanation": "Blocks are balanced tags: `{#if}` requires `{/if}`, with optional `{:else}`/`{:else if}` branches in between.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "What happens to a component inside a false `{#if}` branch?",
    "options": [
      "It stays mounted but invisible",
      "It is paused but keeps state",
      "It is destroyed (effects cleaned up, state lost unless kept elsewhere)",
      "It renders into a comment node"
    ],
    "correctIndex": 2,
    "explanation": "Conditional blocks own their subtree: falsy branches unmount children, running cleanups and discarding local state, which is recreated fresh next time.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Which is the most performant way to toggle visibility every frame without remounting?",
    "options": [
      "`{#if}`",
      "`{#key}`",
      "Removing via `bind:this`",
      "CSS `hidden`/class toggling while keeping the node mounted"
    ],
    "correctIndex": 3,
    "explanation": "If the subtree is expensive to recreate or must retain state/focus, keep it mounted and toggle CSS; use `{#if}` when destruction semantics are wanted.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "performance"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "How do `{@const}` declarations interact with `{#if}` branches?",
    "options": [
      "Consts are scoped to the block that declares them",
      "A const declared before the if is visible in all branches",
      "Consts must be re-declared per branch even if identical",
      "Consts are global to the component"
    ],
    "correctIndex": 0,
    "explanation": "Block scoping means each if/each/snippet branch has its own lexical scope; outer consts are inherited, inner ones do not leak out.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "What does an empty-string condition do in `{#if ''}`?",
    "options": [
      "It is truthy because it is a string",
      "It is falsy — JavaScript truthiness applies",
      "It throws",
      "It renders the else branch only during SSR"
    ],
    "correctIndex": 1,
    "explanation": "Conditions use ordinary JavaScript truthiness, so `''`, `0`, `null` and `undefined` all select the else path.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Why prefer `{#if}` over hiding with `style=\"display:none\"` for a tab panel that should reset state?",
    "options": [
      "CSS hiding leaks memory",
      "Tabs require `{#if}` by spec",
      "`{#if}` destroys inactive panels, resetting their state and stopping effects/timers",
      "`display:none` breaks accessibility always"
    ],
    "correctIndex": 2,
    "explanation": "Destroying inactive branches frees their effects/subscriptions and resets local state — exactly what tab panels usually want — at the cost of recreation on return.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Can `{#if}` blocks nest inside `{#each}` items sharing the item variable?",
    "options": [
      "No — conditionals cannot appear in loops",
      "Only with `bind:`",
      "Only on the first iteration",
      "Yes — the item scope is inherited by nested blocks"
    ],
    "correctIndex": 3,
    "explanation": "Block nesting inherits lexical scope, so `{#if item.active}` inside an each block reads the current item just like any other expression.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "loops"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "What does the keyed form `{#each items as item (item.id)}` buy you?",
    "options": [
      "Stable DOM identity per item, so reordering moves nodes instead of recreating them",
      "Alphabetical sorting",
      "Automatic deduplication",
      "Linking to the item's route"
    ],
    "correctIndex": 0,
    "explanation": "A key ties each rendered row to a stable identity; reorders/filters then reuse DOM and preserve per-row state instead of patching by position.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "What second variable can `{#each}` expose besides the item?",
    "options": [
      "`$index`",
      "The zero-based index via `, i` in the header",
      "`@index`",
      "The loop variable `item` itself again"
    ],
    "correctIndex": 1,
    "explanation": "`{#each items as item, i}` binds `i` to the current index, useful for numbering or zebra striping within the block scope.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "What can be iterated by `{#each}` besides arrays?",
    "options": [
      "Only arrays",
      "Only objects via `Object.entries`",
      "Any iterable (Sets, generators, strings) as well as array-likes",
      "Promises"
    ],
    "correctIndex": 2,
    "explanation": "The each block accepts iterables, so a `Set` or generator works directly; plain objects must be converted with `Object.entries` first.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "What does the `{:else}` branch of an each block render?",
    "options": [
      "Always, after the items",
      "Only during SSR",
      "When the first item is falsy",
      "When the collection is empty"
    ],
    "correctIndex": 3,
    "explanation": "Each blocks support an else branch shown when there are no items (length 0 / empty iterable), the idiomatic empty-state hook.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Why should keys be unique within an each block?",
    "options": [
      "Duplicate keys make matching ambiguous and can produce incorrect DOM/state reuse",
      "To satisfy the TypeScript checker only",
      "Keys are used as CSS class names",
      "The compiler deduplicates items"
    ],
    "correctIndex": 0,
    "explanation": "Keys must uniquely identify rows; duplicates break the reconciliation assumption and may reuse the wrong DOM node/state for an item.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "performance"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "What is a good key choice for a list of user objects?",
    "options": [
      "The array index always",
      "A stable unique id from the data (e.g. `user.id`)",
      "The object's stringified JSON",
      "A random value generated per render"
    ],
    "correctIndex": 1,
    "explanation": "Stable data ids survive reordering and filtering, preserving DOM, focus and per-row state; index keys shift identity when items are inserted or removed.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "How does keyed each interact with transitions on rows?",
    "options": [
      "Keys are ignored by transitions",
      "Transitions require unkeyed blocks",
      "Keyed identity lets intro/outro transitions run on the correct row when items enter/leave",
      "Keys disable animations"
    ],
    "correctIndex": 2,
    "explanation": "Because keyed rows keep identity, the runtime can animate the specific entering/leaving row rather than patching by position.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "transitions"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "What happens to per-row component state when an unkeyed list is reordered?",
    "options": [
      "State follows the data automatically",
      "State is destroyed for all rows",
      "The compiler warns and blocks the reorder",
      "State stays with the position, so it can appear on the wrong row"
    ],
    "correctIndex": 3,
    "explanation": "Without keys, rows are matched by index: the DOM is patched in place and local state remains at its position even though different data now renders there.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "components"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Can an each block iterate a `$derived` filtered array directly?",
    "options": [
      "Yes — any expression is allowed as the collection",
      "No — derived values cannot be used in markup blocks",
      "Only variables can be iterated",
      "Only after assigning to `$state`"
    ],
    "correctIndex": 0,
    "explanation": "The collection is an ordinary expression evaluated reactively, so `{#each filtered as f}` tracks `filtered` like any other read.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "derived-runes"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "What scope do variables declared inside an each block have?",
    "options": [
      "Component-wide",
      "Block scope only — the item/index are not visible outside the block",
      "Global to the file",
      "Visible to sibling blocks"
    ],
    "correctIndex": 1,
    "explanation": "Each iteration creates a lexical scope for its header variables; they cannot be referenced after `{/each}`.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "In legacy Svelte, what does `<slot>` in a component mark?",
    "options": [
      "A named export",
      "A portal to `<body>`",
      "The place where the parent's children are rendered (lifting composition)",
      "A style placeholder"
    ],
    "correctIndex": 2,
    "explanation": "Legacy slots project parent-supplied markup into the child's layout point, separating structure (child) from content (parent).",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "What is a named slot in legacy syntax?",
    "options": [
      "A slot with a `key` attribute",
      "A slot defined in `<script>`",
      "A slot that renders only its name",
      "`<slot name=\"header\">` receiving `<div slot=\"header\">` content"
    ],
    "correctIndex": 3,
    "explanation": "Named slots let a layout expose several projection points (header/footer), with parents routing content via the `slot` attribute.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "What is slot fallback content?",
    "options": [
      "Content rendered when the parent supplies no children for that slot",
      "An error boundary",
      "The slot's name attribute",
      "Content shown only on the server"
    ],
    "correctIndex": 0,
    "explanation": "Markup written inside `<slot>...</slot>` is the default shown when the parent passes nothing, so layouts degrade gracefully.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "What are scoped slots (legacy) used for?",
    "options": [
      "Styling slots globally",
      "Passing data from child to parent-rendered content via `let:` props",
      "Hiding slots from TypeScript",
      "Rendering slots on the server only"
    ],
    "correctIndex": 1,
    "explanation": "Scoped slots expose child state to the slotted markup (`let:item={...}`), inverting control so the parent can render each item its own way.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Why does Svelte 5 prefer snippets/children props over legacy `<slot>`?",
    "options": [
      "Slots were removed entirely",
      "Slots cannot contain markup",
      "Snippets are typed, composable functions that can be passed around and rendered conditionally",
      "Snippets work only in SvelteKit"
    ],
    "correctIndex": 2,
    "explanation": "A `children` prop carrying a snippet is just a typed function prop: it can be stored, passed and rendered with `{@render}` anywhere, unlike fixed slot points.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Can legacy `<slot>`s still be used in Svelte 5 components?",
    "options": [
      "No — compilation fails",
      "Only with a compiler flag",
      "Only in `.svelte` files without scripts",
      "Yes, in components not using runes (legacy mode)"
    ],
    "correctIndex": 3,
    "explanation": "Legacy mode keeps `<slot>` working for existing code; runes-mode components use `children` snippet props instead.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "runes"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "In legacy syntax, how does a parent target a named slot?",
    "options": [
      "`<div slot=\"header\">` wrapping the content for that slot",
      "`target=\"header\"` attribute",
      "A `{#slot}` block",
      "By nesting order alone"
    ],
    "correctIndex": 0,
    "explanation": "The `slot` attribute on direct children routes them into the child's matching named slot; unmatched children fall to the default slot.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "What distinguishes a scoped slot's `let:` variable from a normal prop?",
    "options": [
      "It is global to the file",
      "It is only available inside the slotted content's scope",
      "It must be declared in `<script>`",
      "It shadows the DOM"
    ],
    "correctIndex": 1,
    "explanation": "`let:item` destructures data the child passes to that slot rendering, scoped to the projected markup — the legacy precursor of snippet parameters.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "What is the main limitation of legacy slots compared with snippets?",
    "options": [
      "Slots cannot be styled",
      "Slots are slower to compile",
      "Slot content must be rendered at the slot's fixed position and cannot be reused/passed as data",
      "Slots only work once per component"
    ],
    "correctIndex": 2,
    "explanation": "Slots are projection points, not values: you cannot store, conditionally render twice, or pass them through intermediate components without wrappers — snippets fix that.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "When a child renders a legacy slot twice, what happens to slotted content?",
    "options": [
      "It renders only in the first slot",
      "It is moved to the second",
      "Compilation fails",
      "It is duplicated in both places (same markup rendered twice)"
    ],
    "correctIndex": 3,
    "explanation": "Each `<slot>` rendering instantiates the projected content there; rendering a slot twice duplicates the subtree (and its state) accordingly.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "What is a snippet in Svelte 5?",
    "options": [
      "A reusable, parameterised chunk of markup — a function returning rendered output",
      "A CSS preprocessor chunk",
      "A JavaScript comment block",
      "A route segment"
    ],
    "correctIndex": 0,
    "explanation": "A snippet (`{#snippet name(args)}...{/snippet}`) is like a mini-component template: defined once, rendered many times via `{@render name(...)}`.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "How is a snippet invoked in markup?",
    "options": [
      "`<snippet name/>`",
      "`{@render name(args)}`",
      "`{#include name}`",
      "`{{name}}`"
    ],
    "correctIndex": 1,
    "explanation": "`{@render}` calls the snippet function with arguments and inserts its output at that point.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "What can a snippet receive as parameters that legacy slots needed scoped `let:` for?",
    "options": [
      "Only strings",
      "Only DOM nodes",
      "Any values — parameters are ordinary typed function arguments",
      "Nothing; snippets are parameterless"
    ],
    "correctIndex": 2,
    "explanation": "Snippet parameters are plain values (items, handlers, flags), so the scoped-slot use case becomes ordinary function arguments.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "What type is a `children` prop that parents fill with markup?",
    "options": [
      "`string`",
      "`Component`",
      "`HTMLElement`",
      "`Snippet` imported from `svelte`"
    ],
    "correctIndex": 3,
    "explanation": "`Snippet` is the exported type for renderable markup props; a parent's inline content against a component's `children` prop has exactly that type.",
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
    "question": "Where must a snippet be defined relative to its use?",
    "options": [
      "In markup scope, before or after use within the same block scope (hoisted within that scope)",
      "Only in the `<script>` block",
      "In a separate `.snippet` file only",
      "Only inside components"
    ],
    "correctIndex": 0,
    "explanation": "Snippets are declared in markup and are in scope throughout their containing block, so a snippet can be rendered above its textual definition in the same scope.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Can snippets be passed to other components as props?",
    "options": [
      "No — snippets are file-local only",
      "Yes — a snippet is a value that can be a prop, enabling flexible composition",
      "Only stringified",
      "Only via context"
    ],
    "correctIndex": 1,
    "explanation": "Because snippets are first-class values, a component can accept `header: Snippet` and render `{@render header()}` — the runes-era replacement for named slots.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "What does rendering the same snippet twice produce?",
    "options": [
      "A compile error",
      "One shared DOM node moved between points",
      "Two independent copies of its markup (separate DOM/state per render)",
      "The snippet's source text"
    ],
    "correctIndex": 2,
    "explanation": "Each `{@render}` instantiates fresh output, so the same snippet rendered twice yields two subtrees with independent local state.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "How does a snippet capture variables from its defining scope?",
    "options": [
      "It cannot — snippets are isolated",
      "Only via parameters",
      "Only globals",
      "Like a closure: it reads reactive values from the scope where it was defined"
    ],
    "correctIndex": 3,
    "explanation": "Snippets close over their defining scope's reactive variables, updating when those change — plus any parameters passed at render time.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "reactivity"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "What is the idiomatic fallback when an optional snippet prop is not supplied?",
    "options": [
      "`{#if header}{@render header()}{:else}...default...{/if}`",
      "Render nothing unconditionally",
      "Throw an error",
      "Render the string 'undefined'"
    ],
    "correctIndex": 0,
    "explanation": "Snippet props are optional values; components guard with `{#if}` and provide default markup in the else branch — slots' fallback, expressed explicitly.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Can a snippet be recursive (render itself)?",
    "options": [
      "Never",
      "Yes — a snippet can refer to itself, e.g. for nested trees, as long as recursion terminates",
      "Only with `bind:this`",
      "Only in `<script module>`"
    ],
    "correctIndex": 1,
    "explanation": "Self-reference is allowed because the snippet name is in scope inside its own body, enabling recursive renderers for trees/menus with a clear base case.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "How does Svelte scope `<style>` rules to a component?",
    "options": [
      "It wraps everything in a shadow root",
      "It prefixes all selectors with the filename",
      "It appends a hash class to elements and rewrites selectors to include it",
      "Styles apply globally but are lint-warned"
    ],
    "correctIndex": 2,
    "explanation": "The compiler adds a generated class to the component's elements and rewrites style selectors with it, so rules cannot leak to other components.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "What does `:global()` in a component style do?",
    "options": [
      "Makes the whole stylesheet global",
      "Imports a global stylesheet",
      "Applies the rule to every component",
      "Exempts that selector from scoping so it matches anywhere in the document"
    ],
    "correctIndex": 3,
    "explanation": "`:global(selector)` opts out of the per-component hash for that selector, for genuinely global rules like styling library-injected markup.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Why might the compiler warn 'unused selector' for a style rule?",
    "options": [
      "The rule targets markup produced by `{@html}` or a child component, which scoping cannot see",
      "CSS rules must be alphabetical",
      "The style block is too long",
      "Selectors need `!important`"
    ],
    "correctIndex": 0,
    "explanation": "Scoped selectors are only added to elements the compiler statically sees; dynamic HTML or child internals are not matched, hence the warning and the `:global` escape hatch.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "How do you pass a CSS custom property value from Svelte state to a style?",
    "options": [
      "CSS variables cannot be dynamic",
      "Only via inline `style:` directive / style attribute expressions",
      "Via `class:` directives",
      "Via `:global`"
    ],
    "correctIndex": 1,
    "explanation": "`style=\"--x: {value}\"` or the `style:--x` shorthand sets a custom property reactively, which scoped CSS can then consume with `var(--x)`.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "reactivity"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "What does the `style:` directive with a value do that a class toggle cannot easily do?",
    "options": [
      "Adds a stylesheet",
      "Applies `!important` automatically",
      "Sets an inline style property (or custom property) reactively from state",
      "Only works on `<div>`"
    ],
    "correctIndex": 2,
    "explanation": "`style:color={c}`/`style:--size={n}` writes that inline property whenever state changes, ideal for continuous values like progress or geometry.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "How can a parent style a child's root element without `:global`?",
    "options": [
      "It cannot style children at all",
      "By targeting the child's hash class directly",
      "With `::slotted` like shadow DOM",
      "Via CSS custom properties under a class the child reads with `var()`"
    ],
    "correctIndex": 3,
    "explanation": "Custom properties inherit through the tree regardless of scoping, so `--accent` set by a parent is the scoping-safe styling API between components.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "What happens to `<style>` content in a component that is never rendered?",
    "options": [
      "Unused component styles are tree-shaken/included only with the component's bundle usage",
      "It is still fully applied globally",
      "It throws at compile time",
      "It is inlined into every page"
    ],
    "correctIndex": 0,
    "explanation": "Styles ship with their component's code, so unused components do not contribute CSS — part of the per-component bundling model.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "performance"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Why does `class:active={on}` merge with a static `class=\"btn\"` instead of replacing it?",
    "options": [
      "The string is parsed and unioned by the browser only",
      "Class directives append/remove only their own class name, leaving the static classes intact",
      "Static classes are ignored when directives exist",
      "Directives replace `className` wholesale"
    ],
    "correctIndex": 1,
    "explanation": "The `class:` directive toggles exactly its named class, so static classes and multiple directives compose on the same element.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "What is the purpose of the scoped hash class in generated markup?",
    "options": [
      "Accessibility labelling",
      "Sorting styles",
      "Letting the compiler rewrite this component's selectors so they match only its elements",
      "Encrypting class names"
    ],
    "correctIndex": 2,
    "explanation": "The hash makes each component's selectors unique, which is the mechanism behind style encapsulation without shadow DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "When would `@media` rules in component CSS need `:global`?",
    "options": [
      "Never — media queries scope normally",
      "Only for print styles",
      "Media queries are not scoped at all, so `:global` is mandatory",
      "When the matched elements are outside this component (e.g. `body` layout rules)"
    ],
    "correctIndex": 3,
    "explanation": "Media queries themselves are fine scoped; `:global` is needed only when the selector inside targets elements the compiler did not generate for this component.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "What composition pattern does a `children` snippet prop enable?",
    "options": [
      "Layout/content separation: a layout component renders its chrome and lets parents supply inner markup",
      "Inheritance between components",
      "Multiple inheritance via mixins",
      "Automatic code splitting per child"
    ],
    "correctIndex": 0,
    "explanation": "The wrapper owns structure/style while parents inject content through `children`, which composes layouts without inheritance hierarchies.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "What is a 'headless' component in Svelte terms?",
    "options": [
      "A component with no `<script>`",
      "One that owns logic/state but renders little or no markup of its own, delegating UI via snippets/props",
      "An SSR-only component",
      "A component without styles (strictly) "
    ],
    "correctIndex": 1,
    "explanation": "Headless components encapsulate behaviour (keyboard, focus, state) and expose it via props/snippets, leaving presentation to the consumer.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "How is composition preferred over component inheritance in Svelte?",
    "options": [
      "By extending base components with `extends`",
      "Via prototype chains",
      "Svelte disallows inheritance; composition via props/snippets is the model",
      "Mixins in `<script module>`"
    ],
    "correctIndex": 2,
    "explanation": "Svelte has no component inheritance mechanism; small composable components wired with props, snippets and context replace class hierarchies.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "What does passing a component as a prop (render prop via snippet) allow?",
    "options": [
      "Nothing beyond normal imports",
      "Global CSS sharing",
      "Server-only rendering",
      "A parent to decide which component a layout renders in a region"
    ],
    "correctIndex": 3,
    "explanation": "First-class components/snippets as props let containers parametrise their regions (e.g. an `icon` snippet) without tight coupling to a fixed child.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Why favour many small components over one large component in Svelte?",
    "options": [
      "Fine-grained reactivity and scoped styles make small components cheap, and updates stay local",
      "Compilers require it",
      "Large components cannot use runes",
      "Browsers limit DOM size per component"
    ],
    "correctIndex": 0,
    "explanation": "Updates are scoped to the effects that read changed state, so splitting components localises re-runs, styles and lifecycle — no virtual DOM penalty for small pieces.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "performance"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "What role does context play in composition?",
    "options": [
      "It replaces props for everything",
      "It lets a subtree provider share data with deep descendants without prop drilling",
      "It is only for stores",
      "It styles descendants"
    ],
    "correctIndex": 1,
    "explanation": "Context (setContext/getContext) is the composition tool for ambient data — theme, API clients, form state — reaching descendants without threading props.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "What is the 'compound component' pattern?",
    "options": [
      "Components merged by the bundler",
      "A component with many CSS classes",
      "A parent component plus cooperating subcomponents sharing state via context (e.g. Tabs + Tab)",
      "SSR + hydration pairs"
    ],
    "correctIndex": 2,
    "explanation": "Compound components split a complex widget into composable parts coordinated through context, giving flexible APIs like `<Tabs><Tab/>` blocks.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "When is a wrapper component worth adding vs using an element directly?",
    "options": [
      "Never; wrappers add only overhead",
      "Only for animations",
      "Only when the element needs a class",
      "When it adds reuse, encapsulation of state/handlers, or a11y behaviour at a seam used repeatedly"
    ],
    "correctIndex": 3,
    "explanation": "Wrappers pay off when they centralise repeated behaviour/markup; one-off wrappers can be inlined without loss.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "How do you compose behaviour shared by several components without a base class?",
    "options": [
      "Extract it into a `.svelte.ts`/`.svelte.js` reactive class/module or a reusable action",
      "Duplicate the code in each",
      "Inheritance via `{#extends}`",
      "Global variables"
    ],
    "correctIndex": 0,
    "explanation": "Shared reactive logic lives in rune modules/classes consumed by components — composition of logic mirroring composition of markup.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "runes"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "What does `{@render children()}` in a layout component NOT do?",
    "options": [
      "Render parent-supplied markup inside the layout",
      "Compile the children into this file",
      "Evaluate the children in the parent's scope (where defined)",
      "Require the parent to pass a `children` snippet"
    ],
    "correctIndex": 1,
    "explanation": "`{@render}` instantiates the passed snippet; its code was compiled in the parent's file/scope, so lexical references resolve where the snippet was defined, not where rendered.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "What does the `preventDefault` event modifier do in Svelte?",
    "options": [
      "Stops the event from reaching other handlers",
      "Prevents the handler from running",
      "Calls `event.preventDefault()` so the default action (e.g. form submit/navigation) does not happen",
      "Removes the listener after first use"
    ],
    "correctIndex": 2,
    "explanation": "`preventDefault` (legacy `on:click|preventDefault`) suppresses the browser's default behaviour for the event while the handler still runs.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "What does `stopPropagation` do when attached to a handler?",
    "options": [
      "Prevents the default action",
      "Stops the handler itself from firing",
      "Cancels pending timers",
      "Stops the event bubbling to ancestors' handlers"
    ],
    "correctIndex": 3,
    "explanation": "`stopPropagation` calls `stopPropagation()` so ancestor handlers for the same event do not run — distinct from `preventDefault`, which suppresses the default action.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "What does the `once` modifier guarantee?",
    "options": [
      "The handler runs at most once; the listener is then removed",
      "The event fires once per second at most",
      "Only one handler may exist on the element",
      "The element mounts once"
    ],
    "correctIndex": 0,
    "explanation": "`once` (legacy `|once`) auto-removes the listener after its first invocation, e.g. for one-time dismissal or analytics handlers.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Which legacy modifier makes a handler run during the capture phase?",
    "options": [
      "`passive`",
      "`capture`",
      "`once`",
      "`self`"
    ],
    "correctIndex": 1,
    "explanation": "`capture` registers the listener with `capture: true`, so it runs on the way down the tree before target/bubble handlers.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "What does the legacy `self` modifier restrict a handler to?",
    "options": [
      "The component instance only",
      "Events fired by the user (not synthetically)",
      "Events whose target is the element itself, ignoring bubbled events from children",
      "The first child element"
    ],
    "correctIndex": 2,
    "explanation": "`self` checks `event.target === event.currentTarget`, so clicking a child does not trigger the parent handler marked `self`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "What does the `passive` modifier change about a listener?",
    "options": [
      "It makes the listener capture-phase",
      "It disables bubbling",
      "It throttles the handler",
      "It promises the handler will not call `preventDefault()`, allowing scroll optimisation"
    ],
    "correctIndex": 3,
    "explanation": "`passive: true` forbids `preventDefault()` in the handler but lets the browser scroll without waiting — the right choice for touch/wheel listeners that never prevent default.",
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
    "question": "In Svelte 5 runes mode, how are modifiers usually expressed instead of `on:click|preventDefault`?",
    "options": [
      "Modifiers were removed; call `e.preventDefault()` explicitly in the handler",
      "With the same pipe syntax, unchanged",
      "Via `bind:`",
      "Via actions only"
    ],
    "correctIndex": 0,
    "explanation": "Runes mode drops pipe modifiers in favour of explicit calls (`e.preventDefault()`, `e.stopPropagation()`) in the handler body, making behaviour visible in code.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "What is the difference between `preventDefault` and `stopPropagation` on a submit handler?",
    "options": [
      "They are synonyms",
      "`preventDefault` stops the form submitting/reloading; `stopPropagation` stops ancestor submit handlers",
      "`stopPropagation` reloads the page",
      "Neither applies to submit"
    ],
    "correctIndex": 1,
    "explanation": "Default action and propagation are independent axes: one controls the browser's built-in behaviour, the other controls which other handlers see the event.",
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
    "question": "Why combine `capture` with `stopPropagation` in a click-outside handler?",
    "options": [
      "To make it passive",
      "To fire only once",
      "To run before inner handlers and optionally halt the event reaching them",
      "To prevent the default"
    ],
    "correctIndex": 2,
    "explanation": "Capture-phase listening at a high ancestor lets a click-outside handler observe clicks before target handlers, and stop them if needed.",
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
    "question": "Which modifier combination is invalid because passive listeners cannot prevent default?",
    "options": [
      "`once` with `self`",
      "`capture` with `stopPropagation`",
      "`preventDefault` with `once`",
      "`passive` together with expecting `preventDefault()` to work"
    ],
    "correctIndex": 3,
    "explanation": "A passive listener promises never to cancel the event; calling `preventDefault()` inside one is ignored (and warns), so the two intents conflict.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "What is a Svelte store, fundamentally?",
    "options": [
      "An object with `subscribe` (and optionally `set`/`update`) that notifies subscribers of value changes",
      "A Redux-like global state library",
      "A CSS class store",
      "A browser storage wrapper"
    ],
    "correctIndex": 0,
    "explanation": "The store contract is minimal — `subscribe(run)` registers a callback invoked with the current and future values — which many tools can interoperate with.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "What does the `$store` auto-subscription prefix do in a component?",
    "options": [
      "It is a CSS selector syntax",
      "It subscribes the component to `store` and gives a reactive `$store` value, cleaned up on destroy",
      "It imports the store from '$lib'",
      "It makes the variable a prop"
    ],
    "correctIndex": 1,
    "explanation": "Prefixing a store variable with `$` auto-subscribes: the component re-renders with the latest value and unsubscribes on teardown.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "When should new code prefer runes state over stores in Svelte 5?",
    "options": [
      "Never — stores are mandatory",
      "Stores are faster in all cases",
      "For new app state, `$state` in modules/classes is the idiomatic choice; stores remain for legacy/interop",
      "Runes cannot share state across components"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 5 guidance is runes for shared reactive state; stores still integrate libraries/legacy code that expose the subscribe contract.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "runes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "What does `get(store)` from `svelte/store` do?",
    "options": [
      "Returns the store's internal object",
      "Returns a promise of the next value",
      "Creates a new store",
      "Subscribes once, returns the current value, and unsubscribes"
    ],
    "correctIndex": 3,
    "explanation": "`get` is a one-shot read: it subscribes, captures the synchronous current value, and immediately unsubscribes.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "What must `subscribe` return to satisfy the store contract?",
    "options": [
      "An unsubscribe function",
      "The current value",
      "A promise",
      "The store itself"
    ],
    "correctIndex": 0,
    "explanation": "Returning an unsubscribe function lets consumers (and `$`-auto-subscription) detach cleanly; omitting it breaks cleanup.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "How do stores interoperate with frameworks that expect observables?",
    "options": [
      "They don't — Svelte-only",
      "Any object with `subscribe` works, and Svelte stores can be consumed wherever that contract fits",
      "Only via fetch",
      "Only through `$state`"
    ],
    "correctIndex": 1,
    "explanation": "The duck-typed subscribe contract is the interop seam: libraries exposing `[Symbol.observable]`-style stores and Svelte's `$` prefix both speak it.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "What is the start/stop lifecycle of a Svelte store?",
    "options": [
      "Start runs on creation, stop on import deletion",
      "Both run on every `set`",
      "Start runs when the first subscriber arrives; stop runs when the last one leaves",
      "They are compile-time only"
    ],
    "correctIndex": 2,
    "explanation": "Stores lazily start (e.g. open a subscription/timer) for their first subscriber and clean up via stop when the subscriber count reaches zero.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Why must store modules be careful where they are imported in SSR?",
    "options": [
      "Stores cannot run on the server",
      "Stores are client-only by the compiler",
      "SSR forbids subscriptions",
      "A module-level store is shared across requests on the server, risking cross-user leakage"
    ],
    "correctIndex": 3,
    "explanation": "Server module state persists between requests, so per-request data belongs in `load`/locals, not a shared module store — a classic SSR pitfall.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "server-side-rendering"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "What does `$store` compile to in legacy components?",
    "options": [
      "A reactive declaration subscribed via the store's subscribe method, unsubscribed on destroy",
      "A prop",
      "A CSS variable",
      "Nothing — it is a comment"
    ],
    "correctIndex": 0,
    "explanation": "The `$` prefix is compiler syntax: it generates subscribe/re-subscribe-on-change bookkeeping so markup reading `$store` stays current.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "compiler"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Which of these is NOT part of the minimal store contract?",
    "options": [
      "`subscribe(run)`",
      "`set(value)` on every store",
      "Returning an unsubscribe function",
      "Notifying subscribers on change"
    ],
    "correctIndex": 1,
    "explanation": "`set` is writable-store specific; read-only/derived stores intentionally omit it so consumers cannot write.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "What does `readable(value, start)` create?",
    "options": [
      "A writable store",
      "A derived store",
      "A read-only store exposing only `subscribe`, for values that change internally (e.g. time/clock)",
      "A promise store"
    ],
    "correctIndex": 2,
    "explanation": "`readable` hides `set`: only the `start(set)` callback (run on first subscribe) can change the value, modelling sources like clocks/sensors.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "What should a readable store's `start` function return?",
    "options": [
      "The initial value",
      "A promise",
      "Nothing — cleanup is automatic",
      "A stop function that cleans up (e.g. clears its interval) when subscribers leave"
    ],
    "correctIndex": 3,
    "explanation": "`start` returning a function registers teardown: Svelte calls it when the last subscriber unsubscribes, stopping timers/listeners.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Why expose a clock as `readable` instead of `writable`?",
    "options": [
      "Consumers should not be able to set the time — only `subscribe` is exposed",
      "Writable stores cannot hold numbers",
      "Readable stores are faster",
      "Writable stores require `$state`"
    ],
    "correctIndex": 0,
    "explanation": "Readability is an API boundary: components can react to time but cannot (accidentally) overwrite it via `set`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "When does a readable store's start callback run?",
    "options": [
      "At import time always",
      "When its first subscriber subscribes (and again after dropping to zero subscribers)",
      "On every `get`",
      "Only on the server"
    ],
    "correctIndex": 1,
    "explanation": "Lazy start means an unobserved readable does no work — no interval ticks until something actually subscribes.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "What initial value does `readable(0, ...)` give subscribers before any tick?",
    "options": [
      "`undefined`",
      "An error",
      "`0` — the provided initial value is delivered on subscribe",
      "The start callback's return"
    ],
    "correctIndex": 2,
    "explanation": "Subscribers immediately receive the initial value, then updates via the `set` function handed to `start`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "How does `readable` differ from a writable store whose `set` you simply never call?",
    "options": [
      "Readable stores cannot be subscribed with `$`",
      "Writable stores update synchronously, readable asynchronously",
      "Readable stores are SSR-only",
      "No runtime difference — only the exposed API (no `set`/`update`) differs"
    ],
    "correctIndex": 3,
    "explanation": "The difference is the public surface: readable withholds `set`/`update`, turning a convention ('don't call it') into a type/API guarantee.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "What is a typical use for `readable` wrapping a browser API?",
    "options": [
      "Exposing `prefers-color-scheme`/online status as a subscribable value updated by media/query listeners",
      "Storing form field values",
      "Routing",
      "CSS variables"
    ],
    "correctIndex": 0,
    "explanation": "External event sources map naturally to readable: `start` attaches listeners and `set`s on change; stop detaches them.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "What happens if a readable's start never calls `set`?",
    "options": [
      "Subscribers wait forever for a first value",
      "Subscribers keep the initial value indefinitely",
      "The store throws",
      "It auto-unsubscribes them"
    ],
    "correctIndex": 1,
    "explanation": "`set` is the only update channel; without calls the readable simply stays at its initial value.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Can you derive a readable from a writable to hide its setter?",
    "options": [
      "No",
      "Only with `$effect`",
      "Yes — `derived(writable, …)` or re-expose via `readable` patterns is the usual read-only facade",
      "Only in `$lib`"
    ],
    "correctIndex": 2,
    "explanation": "Publication/subscription separation is done by exposing derived/readable views while keeping the writable private to its owning module.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "derived-stores"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "What cleanup should a readable's stop function perform for a `matchMedia` source?",
    "options": [
      "Reset the value to `null`",
      "Unsubscribe all stores",
      "Reload the page",
      "Call `removeEventListener` for the change listener it added in start"
    ],
    "correctIndex": 3,
    "explanation": "Symmetric teardown — whatever `start` attached, stop removes — prevents listener leaks when the last component unsubscribes.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "What methods does a writable store expose beyond `subscribe`?",
    "options": [
      "`set(value)` and `update(fn)`",
      "`push` and `pop`",
      "`emit` only",
      "`read` and `write`"
    ],
    "correctIndex": 0,
    "explanation": "`writable` adds `set` (replace value) and `update` (transform current value), notifying subscribers that are not `safe_not_equal`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "When does a writable store notify subscribers on `set`?",
    "options": [
      "Always, even for identical primitives",
      "When the new value is not `safe_not_equal` to the old (changed by reference/inequality rules)",
      "Only on the next tick",
      "Only if a component is listening with `$`"
    ],
    "correctIndex": 1,
    "explanation": "Svelte uses a safe-inequality check: same primitive values skip notification, while objects/functions/arrays are treated as potentially changed.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "What does `store.update(v => v + 1)` do step by step?",
    "options": [
      "Mutates the value in place without notifying",
      "Creates a new store",
      "Reads current value, applies the function, sets the result (with notification rules)",
      "Subscribes permanently"
    ],
    "correctIndex": 2,
    "explanation": "`update` is `set(fn(get_current))`: convenient for transforms, and it still goes through the equality/notification logic.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Why does mutating an object in a writable store without `set` fail to update UI?",
    "options": [
      "Mutations are forbidden by the compiler",
      "Objects must be `$state` proxied in stores",
      "The store is frozen",
      "Subscribers are only notified on `set`/`update`, and the safe-inequality check may even skip same-reference sets"
    ],
    "correctIndex": 3,
    "explanation": "Stores are assignment-notifying, not proxy-based: mutate-and-set-same-reference can be skipped as 'equal', so pass a new object or use `update` returning a fresh value.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "What initial value form does `writable()` without arguments take?",
    "options": [
      "`undefined`",
      "`null` forced",
      "An empty object",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "The initial value is optional; omitting it starts the store at `undefined` until the first `set`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "How does a writable store support a custom start/stop lifecycle?",
    "options": [
      "Via `$effect` only",
      "Via a second argument `start(set, update)` returning an optional stop function",
      "It cannot",
      "Via `onMount` in the creating component"
    ],
    "correctIndex": 1,
    "explanation": "`writable(value, start)` mirrors readable: start runs on first subscribe and may return cleanup for the last unsubscribe.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "readable-stores"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "What is a common bug with `update` returning the same object identity after mutation?",
    "options": [
      "None — mutation always notifies",
      "TypeScript rejects it",
      "Subscribers may not be notified because the reference compares equal",
      "It creates a derived store"
    ],
    "correctIndex": 2,
    "explanation": "Because equality is reference-based for objects, `update(o => { o.x = 1; return o; })` can be swallowed; return a new object (`{...o, x: 1}`) to guarantee notification in stores.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "In runes mode, what replaces a module-level writable store for shared state?",
    "options": [
      "Nothing can be shared",
      "Context only",
      "A global `let` in the component",
      "A `.svelte.ts` module exporting `$state` (often in a class) read directly by components"
    ],
    "correctIndex": 3,
    "explanation": "Module `$state` gives shared reactivity without subscribe plumbing — the modern equivalent of the singleton writable store.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "state-runes"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "When is subscribing manually (instead of `$store`) needed?",
    "options": [
      "In module/non-component code, effects, or when you need the unsubscribe handle explicitly",
      "Never in Svelte 5",
      "Only on the server",
      "Only for readable stores"
    ],
    "correctIndex": 0,
    "explanation": "Outside component markup there is no `$` auto-subscription, so code calls `subscribe` (or `get` for one-shot reads) and manages cleanup itself.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "What does calling `set` with the same primitive twice do to subscribers?",
    "options": [
      "Notifies twice",
      "The second call is a no-op for notification (safe equality)",
      "Throws",
      "Unsubscribes them"
    ],
    "correctIndex": 1,
    "explanation": "Identical primitives short-circuit notification, preventing redundant re-renders when a store is set to the value it already holds.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "performance"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "What does `derived(source, fn)` create?",
    "options": [
      "A writable store",
      "A promise",
      "A read-only store whose value is computed from one or more source stores",
      "A component"
    ],
    "correctIndex": 2,
    "explanation": "`derived` subscribes to its sources and re-computes/re-publishes when they change, exposing only `subscribe` to consumers.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Which signatures does the single-argument form of a derived callback take?",
    "options": [
      "`(set, update)`",
      "`(subscribe) => unsubscribe`",
      "`(value, store) => ...` only",
      "`(value) => newValue` receiving the source's snapshot"
    ],
    "correctIndex": 3,
    "explanation": "The common form `derived($src, v => ...)` publishes the return value each time sources change; other overloads use a `set` callback for async/multi-step computation.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Can `derived` take multiple source stores?",
    "options": [
      "Yes — pass an array of stores; the callback receives their values array",
      "No — exactly one",
      "Only via nesting deriveds",
      "Only two at most"
    ],
    "correctIndex": 0,
    "explanation": "`derived([a, b], ([av, bv]) => ...)` recomputes when any listed source changes, the store-era equivalent of a multi-dependency `$derived`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "When does a derived store subscribe to its sources?",
    "options": [
      "Eagerly at creation, forever",
      "Lazily while it has subscribers; it unsubscribes upstream when its own count hits zero",
      "Only on the server",
      "Only when `get` is called"
    ],
    "correctIndex": 1,
    "explanation": "Derived stores are lazy: no upstream subscriptions (or recomputation) happen until someone subscribes downstream.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "performance"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Why expose state as `derived` instead of the writable itself?",
    "options": [
      "Derived stores are writable behind the scenes",
      "Derived values recompute synchronously always",
      "To publish a computed/read-only view (e.g. filtered list, total) without exposing the setter",
      "Writables cannot be imported"
    ],
    "correctIndex": 2,
    "explanation": "The derived facade enforces one-way flow: sources are written by owners, the outside world only observes the computed view.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "What is the runes replacement for a simple derived store?",
    "options": [
      "`$effect`",
      "`readable`",
      "A writable with manual sync",
      "`$derived` computed from `$state`"
    ],
    "correctIndex": 3,
    "explanation": "In runes mode the same computation is a `$derived` expression/value — lazy, cached, dependency-tracked without store plumbing.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "derived-runes"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "What does the callback form `derived(src, ($v, set) => { ... })` enable that the return-value form does not?",
    "options": [
      "Async/multi-step publishing: call `set` whenever ready, and return a cleanup function",
      "Nothing; they are identical",
      "Two-way binding",
      "SSR safety"
    ],
    "correctIndex": 0,
    "explanation": "The `set`-callback overload supports asynchronous derivations (fetch-then-publish) and returning teardown for in-flight work.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "What happens downstream when a derived computation returns an equal primitive?",
    "options": [
      "Subscribers are forced to re-run anyway",
      "Safe-equality can skip downstream notification, avoiding cascades",
      "The source unsubscribes",
      "An error is thrown"
    ],
    "correctIndex": 1,
    "explanation": "Derived stores publish through the same equality gate, so unchanged results (e.g. same boolean) do not churn downstream subscribers.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Which pattern keeps a derived total in sync when the source list itself is replaced?",
    "options": [
      "Polling with `setInterval`",
      "Reading once with `get` at startup",
      "Subscribing via `derived(list, $list => $list.reduce(...))` — replacement notifies subscribers",
      "Mutating the array and calling `set` with the same reference"
    ],
    "correctIndex": 2,
    "explanation": "Replacement publishes a new reference, the derived recomputes, and consumers update — the assignment-based reactivity stores were built on.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Can a derived store be used on the source side of another `derived`?",
    "options": [
      "No — sources must be writable",
      "Only with `$` prefix",
      "Only in components",
      "Yes — deriveds chain, each subscribing upstream lazily"
    ],
    "correctIndex": 3,
    "explanation": "Anything with `subscribe` can be a source, so chains like `derived(derived(a, …), …)` build computation graphs over stores.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "What do `setContext`/`getContext` from `svelte` do?",
    "options": [
      "Pass data down the component tree by key without prop drilling, scoped to descendants",
      "Persist state to localStorage",
      "Create a store automatically",
      "Replace the DOM tree"
    ],
    "correctIndex": 0,
    "explanation": "Context is a per-tree map: an ancestor `setContext(key, value)` is retrievable by `getContext(key)` in descendants during component initialisation.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "When must `getContext` be called?",
    "options": [
      "Any time, even in event handlers",
      "Synchronously during component initialisation (top level of the instance script)",
      "Only in `$effect`",
      "In `<script module>`"
    ],
    "correctIndex": 1,
    "explanation": "`getContext` reads the current component's context map, which only exists during init; calling it later (handlers/effects) has no owning component and fails.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "What key types are recommended for context in typed code?",
    "options": [
      "Only strings",
      "Only numbers",
      "Any value; symbols or unique objects make collision-proof typed keys",
      "Component references only"
    ],
    "correctIndex": 2,
    "explanation": "Context keys are `Map` keys: a module-scope `Symbol()` or object prevents collisions between libraries and gives a place to attach the value's type.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "svelte-typescript"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "If a descendant calls `setContext` with the same key as an ancestor, who sees what?",
    "options": [
      "The ancestor's value is overwritten everywhere",
      "It throws on duplicate keys",
      "Context is global so everyone sees the last set",
      "Descendants of that component see the nearer value; siblings/ancestors are unaffected"
    ],
    "correctIndex": 3,
    "explanation": "Context is inherited by copy/prototype down the tree: shadowing a key affects only that subtree, which is how nested providers override theme endpoints.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "How do you make context values reactive in runes mode?",
    "options": [
      "Store `$state`/a reactive class (or a store) in the context and read it in descendants",
      "By calling `setContext` repeatedly",
      "Context is reactive automatically for plain objects",
      "Only via `bind:`"
    ],
    "correctIndex": 0,
    "explanation": "Context transports a reference; reactivity comes from what you put in it — a `$state` object/class instance (or a legacy store) updates descendants naturally.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "What does `hasContext(key)` check?",
    "options": [
      "Whether any value exists in localStorage",
      "Whether the current component's inherited context contains the key",
      "Whether the DOM has the element",
      "Whether a store is writable"
    ],
    "correctIndex": 1,
    "explanation": "`hasContext` lets optional providers be detected gracefully, so descendants can fall back to defaults when no ancestor set the key.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Which components can access a value set by `setContext` in a parent?",
    "options": [
      "Only direct children",
      "Siblings of the ancestor",
      "All descendants (children, grandchildren, …) during their initialisation",
      "The parent itself after setting"
    ],
    "correctIndex": 2,
    "explanation": "Inheritance flows strictly downward: the whole subtree below the provider can retrieve the value, while ancestors/siblings cannot.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "What is a typical context use besides theme?",
    "options": [
      "Routing table only",
      "CSS-in-JS class names",
      "Server sessions",
      "Providing an API client, form state, or wizard step data to a whole subtree"
    ],
    "correctIndex": 3,
    "explanation": "Any ambient capability shared by a subtree — clients, navigation, multi-step form state — fits context better than drilling props through intermediaries.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Why is mutating a context-stored plain object not reactive by itself?",
    "options": [
      "Context is just transport; without `$state`/store wrapping, reads do not track mutations",
      "Context freezes values",
      "Descendants copy values by value",
      "Context values are strings only"
    ],
    "correctIndex": 0,
    "explanation": "Plain-object context values are static references; wrap state in `$state` (or a store) before setting context if descendants must react.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "reactivity"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "How does context differ from a module-level singleton export?",
    "options": [
      "They are identical",
      "Context is scoped per component tree/instance (multi-instance safe and SSR-isolated), a module export is shared process-wide",
      "Context works only on the server",
      "Module exports cannot hold functions"
    ],
    "correctIndex": 1,
    "explanation": "Per-tree scoping is the point: two mounts (or two SSR requests) each get their own context values, unlike shared module state.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "server-side-rendering"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "What exactly are 'runes' in Svelte 5?",
    "options": [
      "CSS classes added by the compiler",
      "HTML attributes",
      "Compiler-recognised functions (`$state`, `$props`, `$derived`, `$effect`, …) that opt code into reactivity",
      "Build plugins"
    ],
    "correctIndex": 2,
    "explanation": "Runes are not a runtime library API so much as compiler magic: the compiler recognises `$`-prefixed calls and rewires them to signals/effects.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Do runes need to be imported?",
    "options": [
      "Yes — `import { $state } from 'svelte'`",
      "Only `$effect` needs importing",
      "Via a Vite plugin import",
      "No — they are compiler-recognised globals in `.svelte`/`.svelte.ts` files"
    ],
    "correctIndex": 3,
    "explanation": "Runes are recognised syntactically by the Svelte compiler in rune-enabled files; nothing is imported to use `$state` & friends.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "In which files are runes recognised?",
    "options": [
      "`.svelte` files and `.svelte.js`/`.svelte.ts` modules",
      "Any `.js` file automatically",
      "Only `.ts` files",
      "Inside `<style>` blocks"
    ],
    "correctIndex": 0,
    "explanation": "The compiler treats `.svelte` components and rune modules (`.svelte.*`) specially; plain `.js` has no `$state` magic.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "components"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "What happens if you use `$state` in a plain `.ts` file (not `.svelte.ts`)?",
    "options": [
      "It works identically",
      "It is treated as an ordinary identifier/error — no reactivity wiring",
      "The bundler converts it automatically",
      "It becomes a CSS variable"
    ],
    "correctIndex": 1,
    "explanation": "Rune recognition is file-type based: helpers shared across components that need `$state` must live in `.svelte.ts` modules.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "svelte-typescript"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Which rune pair replaces the legacy 'props down, events up' manual wiring most directly?",
    "options": [
      "`$state` + `$effect`",
      "`$derived` + `$inspect`",
      "`$props` (incl. `$bindable`) + callback props",
      "`$effect.root` + `untrack`"
    ],
    "correctIndex": 2,
    "explanation": "`$props` receives inputs (optionally bindable) and callback props emit upward — the documented runes data-flow core.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "props"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "What is `$inspect` used for?",
    "options": [
      "Production telemetry",
      "Type inspection",
      "DOM querying",
      "Deep-logging reactive values during development (like a reactive `console.log`)"
    ],
    "correctIndex": 3,
    "explanation": "`$inspect(value)` logs the (deeply reactive) value whenever it changes — a debugging rune that is removed from production builds.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "devtools"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Why are runes called 'compiler magic' rather than a library?",
    "options": [
      "They are implemented by transforming your `$`-calls into signal/effect wiring at compile time",
      "They use browser extensions",
      "They are written in WebAssembly",
      "They require a Babel plugin"
    ],
    "correctIndex": 0,
    "explanation": "The compiler rewrites rune calls into reactive primitives, which is why runes only work in files it processes as Svelte/rune modules.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Can a component mix runes and legacy `$:` reactivity?",
    "options": [
      "Yes freely in one component",
      "No — a component is either runes mode or legacy mode (using runes switches it)",
      "Only if `$props` is avoided",
      "Only in SvelteKit routes"
    ],
    "correctIndex": 1,
    "explanation": "Mode is per-component: using any rune opts the component into runes semantics, where plain `let` is not reactive and `$:` is not the model.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactive-statements"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "What does `$effect.root(...)` provide?",
    "options": [
      "A server entry point",
      "A root CSS class",
      "An effect scope usable outside components (e.g. in a `.svelte.ts` class/module) with manual disposal",
      "A route guard"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.root` creates a detached reactive root so effects can run in modules/classes, returning a teardown function the owner must call.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Which statement about runes and SSR is correct?",
    "options": [
      "Runes are client-only; SSR components cannot use them",
      "SSR disables `$derived`",
      "Runes require hydration to compile",
      "Runes work in SSR; server rendering uses the same reactive declarations without effects firing the same way"
    ],
    "correctIndex": 3,
    "explanation": "Runes mode is the current model for both server and client rendering; effects simply do not run during SSR the way they do on mount.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "What does `$state` return for an object argument?",
    "options": [
      "A deeply reactive proxy wrapping it (plain objects/arrays/class instances are proxified)",
      "The same object untouched",
      "A frozen copy",
      "A store"
    ],
    "correctIndex": 0,
    "explanation": "`$state(obj)` proxies objects so nested reads/writes track/notify, while primitives become signal-backed variables.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "When would `$state.raw` be preferable to `$state` for an array?",
    "options": [
      "Never — `.raw` is deprecated",
      "When deep mutation tracking is unnecessary and only reassignment should trigger updates (e.g. large/external data)",
      "For all arrays by default",
      "Only on the server"
    ],
    "correctIndex": 1,
    "explanation": "`$state.raw` makes only reassignment reactive, avoiding proxy overhead for values treated immutably or managed elsewhere.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "What does `$state.snapshot(proxy)` produce?",
    "options": [
      "A live proxy view",
      "A store",
      "A plain deep-unproxied clone of the current values, detached from reactivity",
      "The object's class prototype"
    ],
    "correctIndex": 2,
    "explanation": "Snapshot strips proxies into ordinary data — essential before sending state to APIs, storage, or `structuredClone`-style boundaries.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "How does `$state` treat a class instance with methods?",
    "options": [
      "Methods become unusable",
      "Instances are converted to plain objects",
      "Only static fields are reactive",
      "Own enumerable properties are made reactive; methods keep working and can read/write tracked fields"
    ],
    "correctIndex": 3,
    "explanation": "Proxied class instances retain their prototype/methods while field access is tracked, enabling reactive classes used directly as component state.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "What is the correct pattern for shared `$state` between components?",
    "options": [
      "Declare `$state` in a `.svelte.ts` module (often exported from a class instance) and import it",
      "Export a `let` from a component file",
      "Use `window` globals",
      "Copy values via props every render"
    ],
    "correctIndex": 0,
    "explanation": "Reactive modules are the runes-era singleton: importing the same `$state` binding everywhere shares one reactive source.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "context"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "Does reassigning a `$state` primitive to an equal value notify dependents?",
    "options": [
      "Always",
      "No — same-value writes are skipped (safe equality)",
      "Only on the client",
      "Only for numbers"
    ],
    "correctIndex": 1,
    "explanation": "As with stores, writing an equal primitive does not dirty dependents, preventing useless effect re-runs.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "What happens to nested `$state` proxies inside `structuredClone`?",
    "options": [
      "They clone fine as proxies",
      "`structuredClone` unwraps them automatically",
      "Proxies cannot be cloned — snapshot first with `$state.snapshot`",
      "It throws only in dev"
    ],
    "correctIndex": 2,
    "explanation": "Native cloning/serialisation chokes on proxies, hence the explicit snapshot step before structured clone, JSON to storage, or postMessage.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "How do you initialise `$state` from a prop so local edits do not fight prop updates?",
    "options": [
      "`let local = $state(prop)` then never touch prop again — it snapshots once, later prop changes do not sync",
      "Use `$effect` to copy every prop change into local state",
      "Declare the prop `$bindable` instead",
      "Wrap prop in `$derived` for a read-only mirror; local editable copies need explicit sync logic"
    ],
    "correctIndex": 3,
    "explanation": "`$state(prop)` captures the initial value only. Editable mirrors are an anti-pattern unless you deliberately sync (effect) or make the prop bindable — read-only mirrors should be `$derived`.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "props"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "What does `let items = $state([])` enable that plain `let items = []` does not?",
    "options": [
      "`items.push(...)` in markup handlers reactively adds rows, because the array is proxied",
      "Autosorting",
      "JSON persistence",
      "Server rendering"
    ],
    "correctIndex": 0,
    "explanation": "The proxied array tracks length/index reads, so push/splice updates `{#each}` and deriveds without reassignment.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "When is `$state` on a class field the right choice?",
    "options": [
      "Never — fields cannot be reactive",
      "When modelling a reusable reactive object (timer, cart, player) shared by components via its instance",
      "Only for primitives",
      "Only during SSR"
    ],
    "correctIndex": 1,
    "explanation": "Reactive classes encapsulate state+behaviour in `.svelte.ts` modules; components hold an instance and template reads stay tracked.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "What dependency set does a `$derived` expression track?",
    "options": [
      "Only variables declared with `$state`",
      "Variables listed in an array argument",
      "Every reactive value read synchronously during its evaluation (props/state/other deriveds)",
      "All props always"
    ],
    "correctIndex": 2,
    "explanation": "Tracking is dynamic: whatever signals are read while the derived computes become its dependencies until the next recomputation.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "Can a `$derived` depend on another `$derived` (chaining)?",
    "options": [
      "No — only `$state` sources",
      "Only two levels deep",
      "Only via `$effect`",
      "Yes — deriveds form chains/graphs, recomputing downstream lazily"
    ],
    "correctIndex": 3,
    "explanation": "Derived-of-derived is normal signal-graph usage: changing the root dirties the chain, and reads pull fresh values through it.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "What does `$derived.by(fn)` add over `$derived(expr)`?",
    "options": [
      "A function body for multi-statement/looping computations, with the same lazy/cached semantics",
      "Nothing",
      "Automatic `$effect` execution",
      "Two-way binding"
    ],
    "correctIndex": 0,
    "explanation": "`$derived.by` exists for computations that need statements (accumulation, branching) rather than a single expression.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Is a `$derived` value allowed to be written to (reassigned)?",
    "options": [
      "Yes like `$state`",
      "No — deriveds are read-only computed values; assign the underlying state instead",
      "Only with `$bindable`",
      "Only in effects"
    ],
    "correctIndex": 1,
    "explanation": "Deriveds are pure projections: writing them would fight their recomputation, so the compiler/runtime treats them as read-only.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "When is a derived recomputed if nobody reads it after a dependency changes?",
    "options": [
      "Immediately, always",
      "On the next animation frame regardless",
      "Not until read (or an effect depending on it needs it) — laziness is the point",
      "Only at unmount"
    ],
    "correctIndex": 2,
    "explanation": "Pull-based evaluation means unread deriveds cost nothing after invalidation; they recompute on demand.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "What breaks if a `$derived.by` callback writes to the very `$state` it reads?",
    "options": [
      "Nothing — writes are ignored",
      "TypeScript forbids all writes in deriveds",
      "It becomes `$state.raw`",
      "It can loop: write dirties the derived/effect which recomputes and writes again"
    ],
    "correctIndex": 3,
    "explanation": "Deriveds must be pure functions of their inputs; side-effecting writes create feedback loops (the compiler may warn/error on state-owned writes).",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "How does `untrack` change a derived's dependencies?",
    "options": [
      "Reads inside `untrack(...)` are not recorded as dependencies of that derived",
      "It adds all reads as dependencies",
      "It disables the derived",
      "It makes the derived eager"
    ],
    "correctIndex": 0,
    "explanation": "Wrapping a read in `untrack` lets a derived peek at a value (initial/default) without subscribing to its future changes.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "What is a 'diamond dependency' problem in derived graphs and how do signals avoid glitches?",
    "options": [
      "Diamonds are CSS shapes",
      "Two paths to one value cause inconsistent intermediate reads; signal graphs propagate in topological order avoiding glitch states",
      "They cause duplicate DOM nodes only",
      "Signals cannot form diamonds"
    ],
    "correctIndex": 1,
    "explanation": "When A feeds B and C which both feed D, naive push systems can expose mixed old/new values; Svelte's push-pull signals settle consistently before effects run.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "Must `$derived` callbacks be synchronous?",
    "options": [
      "No — they can await",
      "Only with `.by`",
      "Yes — deriveds are sync computations; async work belongs in effects/promise state",
      "Only on the client"
    ],
    "correctIndex": 2,
    "explanation": "A derived returns a value now; asynchronous results need an effect writing `$state` (or an await block), not an async derived.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "What does caching mean for a derived read twice in one tick?",
    "options": [
      "It recomputes twice",
      "It returns `undefined` the second time",
      "Caching only applies to props",
      "The second read returns the memoised result computed on the first"
    ],
    "correctIndex": 3,
    "explanation": "Per dirty-cycle memoisation means one computation serves all readers until a dependency actually changes.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "When does an `$effect` first run in a mounted component?",
    "options": [
      "After mount, once initial DOM/effects setup completes (not during initial render)",
      "During SSR",
      "Never automatically",
      "Only after first click"
    ],
    "correctIndex": 0,
    "explanation": "`$effect` runs after the component mounts on the client; on the server effects do not run, which is why browser-only work belongs there or in actions.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "What does returning a function from `$effect` do?",
    "options": [
      "Returns the effect's value",
      "Registers cleanup run before the next effect run and on unmount",
      "Makes the effect async",
      "Unsubscribes the component"
    ],
    "correctIndex": 1,
    "explanation": "The returned function is teardown: between re-runs and at destroy, so intervals/listeners/subscriptions each run can be released.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "What distinguishes `$effect.pre` from a plain `$effect`?",
    "options": [
      "`.pre` runs on the server",
      "`.pre` is for props only",
      "`.pre` runs before DOM updates (synchronously with the state change), plain `$effect` after DOM has updated",
      "Plain `$effect` never runs"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.pre` executes before the DOM is flushed, for measuring/logging pre-update state; normal effects observe the post-update world.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "What does `$effect.tracking()` report?",
    "options": [
      "How many effects exist",
      "The component's DOM node",
      "Whether tracking is enabled globally forever",
      "Whether code is currently inside a tracked scope (effect/derived/SSR render context)"
    ],
    "correctIndex": 3,
    "explanation": "It answers 'am I being tracked right now?' — used to decide whether to `untrack` or to subscribe conditionally in library code.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "Why should effects avoid writing state they also read?",
    "options": [
      "It creates runaway loops (read → write → dirty → re-run → write …) unless guarded by equality/conditions",
      "They cannot write state at all",
      "Effects are read-only by the compiler",
      "Writes are silently dropped"
    ],
    "correctIndex": 0,
    "explanation": "Self-triggering effects are the classic loop bug; guard with a condition, `untrack` the write-side read, or move the logic to `$derived`/handlers.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "What is the purpose of `$effect.root(fn)` outside components?",
    "options": [
      "To render a root route",
      "To create a standalone reactive scope whose effects run until the returned teardown is called",
      "To replace `onMount` in components",
      "To hydrate SSR HTML"
    ],
    "correctIndex": 1,
    "explanation": "Module/class code that needs effects (syncing a store, watching state) wraps them in a root and owns its disposal.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "runes"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "How are dependencies of an `$effect` determined?",
    "options": [
      "A dependency array argument",
      "Every `$state` in the component",
      "Dynamically: signals read synchronously during the effect's execution",
      "Only props"
    ],
    "correctIndex": 2,
    "explanation": "Like deriveds, effects track reads made while running each time — conditional reads subscribe conditionally, no array needed.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "What does `untrack(() => someState)` inside an effect achieve?",
    "options": [
      "Unsubscribes the effect from everything",
      "Pauses the component",
      "Deletes the state",
      "Reads the current value without making future changes re-run this effect"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` peeks: the effect can use the latest value at run time without counted it among its triggers.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "When is `$effect` the wrong tool and `$derived` right?",
    "options": [
      "For any computation of a value from state (pure transformation)",
      "For fetch calls",
      "For DOM measurement after paint",
      "For logging"
    ],
    "correctIndex": 0,
    "explanation": "Effects are for side effects (external sync, logging, subscriptions); deriving a value is `$derived`'s job — using effects to copy state invites loops and extra cycles.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "derived-runes"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "What happens to an `$effect`'s subscriptions when its component unmounts?",
    "options": [
      "They persist until page reload",
      "Cleanup functions run and the effect is disposed automatically",
      "Effects become global",
      "Only `.pre` effects dispose"
    ],
    "correctIndex": 1,
    "explanation": "Component-owned effects are scoped to the component lifetime: unmount runs their cleanups and stops re-runs.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "What does `onMount` guarantee about timing?",
    "options": [
      "It runs during SSR before render",
      "It runs before props are evaluated",
      "The callback runs after the component is first rendered to the DOM (client only)",
      "It runs on every update"
    ],
    "correctIndex": 2,
    "explanation": "`onMount` fires once after initial DOM insertion on the client, so DOM measurements/focus and browser APIs are safe there (not on the server).",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "What may `onMount` return?",
    "options": [
      "A promise that blocks rendering",
      "New props",
      "Nothing — returns are ignored",
      "A cleanup function run on unmount"
    ],
    "correctIndex": 3,
    "explanation": "Returning a function from `onMount` registers teardown executed when the component unmounts — legacy equivalent of an `$effect` cleanup.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "What does `onDestroy` do in Svelte 5?",
    "options": [
      "It runs when the component is unmounted, including in legacy components",
      "It is the recommended place for new cleanup (prefer `$effect` return)",
      "It runs on every update",
      "It prevents unmounting"
    ],
    "correctIndex": 0,
    "explanation": "`onDestroy` still works for teardown; modern runes code usually returns cleanup from `$effect` instead, which also handles re-runs between updates.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "When do `beforeUpdate`/`afterUpdate` (legacy) run relative to DOM changes?",
    "options": [
      "Only on mount",
      "`beforeUpdate` right before DOM patching, `afterUpdate` right after — both on every reactive update",
      "Before compile",
      "On the server only"
    ],
    "correctIndex": 1,
    "explanation": "Legacy update hooks bracket the DOM patch phase each update; in runes mode `$effect.pre`/`$effect` cover these needs at finer granularity.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Why must context/lifecycle registration happen during component init rather than in `onMount`?",
    "options": [
      "Functions cannot be called later",
      "The compiler strips them",
      "`onMount` callbacks run after init-phase registration (hooks/context) is closed",
      "They would run on the server"
    ],
    "correctIndex": 2,
    "explanation": "Hook/context registration is tied to the initializing component; by mount time that window is closed, so `getContext`/`setContext`/`onMount` calls belong at the top level of the instance script.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "context"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "What is the runes-era replacement for most `onMount`+cleanup patterns?",
    "options": [
      "`onDestroy` always",
      "`beforeUpdate`",
      "A store subscription",
      "`$effect` returning a cleanup function"
    ],
    "correctIndex": 3,
    "explanation": "`$effect` covers mount-time setup (it runs after mount) plus re-run cleanup, subsuming the common onMount/teardown pair.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "Does `onMount` run during server-side rendering?",
    "options": [
      "No — SSR renders markup without mounting; mount hooks are client-only",
      "Yes, before HTML is sent",
      "Only for islands",
      "Only with hydration"
    ],
    "correctIndex": 0,
    "explanation": "SSR produces HTML strings without a DOM lifecycle, so `onMount` (and `$effect`) browser work must be guarded to the client/hydration phase.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "server-side-rendering"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "What ordering guarantee exists between parent and child `onMount` callbacks?",
    "options": [
      "Parent first, then children",
      "Children mount (and their `onMount` runs) before the parent's",
      "Random order",
      "Only the root's runs"
    ],
    "correctIndex": 1,
    "explanation": "Mounting completes bottom-up: deepest children finish first, then ancestors — so a parent's `onMount` sees a fully mounted subtree.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "component-composition"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "What should a fetch-in-`onMount` component do about unmount races?",
    "options": [
      "Nothing — requests auto-cancel",
      "Refetch on unmount",
      "Ignore/track results after unmount (AbortController or mounted flag) to avoid writing dead state",
      "Block unmount until resolved"
    ],
    "correctIndex": 2,
    "explanation": "Unmounting does not cancel promises; guarding stale completions prevents updates to destroyed components and wasted work.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "How does the tick/`await tick()` relate to lifecycle?",
    "options": [
      "It waits one second",
      "It forces a remount",
      "It runs only on the server",
      "It waits for pending state/DOM updates to flush (microtask), useful after mutating state before measuring DOM"
    ],
    "correctIndex": 3,
    "explanation": "`tick()` from `svelte` resolves after scheduled effects/DOM updates, bridging imperative code that must observe post-update layout.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "What is a Svelte action (`use:`)?",
    "options": [
      "A function called with an element (and params) when the element mounts, for imperative DOM behaviour",
      "A Redux action",
      "A CSS animation shorthand",
      "A route handler"
    ],
    "correctIndex": 0,
    "explanation": "Actions are the escape hatch for element lifecycle work libraries need: `use:tooltip` calls your function with the node, and its returned `update`/`destroy` hooks keep it current.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "What may an action return?",
    "options": [
      "Only a cleanup function",
      "An object with optional `update(newParam)` and `destroy()` methods",
      "A component",
      "A promise that blocks mount"
    ],
    "correctIndex": 1,
    "explanation": "`update` runs when the parameter changes; `destroy` runs at unmount — together they give actions a full reactive lifecycle.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "When does an action's `destroy` run?",
    "options": [
      "On every parameter change",
      "At compile time",
      "When the element is removed/unmounted",
      "Never — actions leak listeners"
    ],
    "correctIndex": 2,
    "explanation": "Teardown symmetry is the action contract: whatever the setup attached (listeners, observers, third-party widgets), `destroy` releases at element removal.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "How does an action receive changing parameters?",
    "options": [
      "By re-calling the action on the element",
      "Via `bind:` only",
      "Parameters are captured once forever",
      "The runtime calls its returned `update` with the new parameter value"
    ],
    "correctIndex": 3,
    "explanation": "`use:tip={text}` re-invokes `update` when `text` changes, so long-lived imperative setups stay in sync without remounting.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "Why would you wrap click-outside detection in an action rather than an `$effect`?",
    "options": [
      "The action owns the element's lifetime directly (setup/update/destroy per node) without component-level plumbing",
      "Effects cannot add listeners",
      "Actions run on the server",
      "Effects are deprecated"
    ],
    "correctIndex": 0,
    "explanation": "Element-scoped external behaviour (outside click, observers, third-party widgets) maps exactly onto the action lifecycle.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "events"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "What is the first argument an action function receives?",
    "options": [
      "The component instance",
      "The DOM element it is attached to",
      "The event object",
      "Its parameter value"
    ],
    "correctIndex": 1,
    "explanation": "`function tip(node, param) {...}` — the node comes first, the `use:` expression value second.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Can one element use multiple actions?",
    "options": [
      "No — only one `use:` per element",
      "Only with spread",
      "Yes — `use:a use:b` applies each independently",
      "Only on components"
    ],
    "correctIndex": 2,
    "explanation": "Actions compose per element like independent behaviours; each gets its own update/destroy lifecycle.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "component-composition"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "What do actions give you that `$effect` + `bind:this` cannot as cleanly?",
    "options": [
      "Server rendering",
      "Access to private state",
      "CSS scoping",
      "Reusability per element with parameter updates and guaranteed per-element teardown, without exposing the node through each component"
    ],
    "correctIndex": 3,
    "explanation": "Packaging node behaviour as a reusable, parameterised unit with lifecycle hooks is precisely the action abstraction over manual bind:this+effect wiring.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "bindings"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "Do actions run during SSR?",
    "options": [
      "No — actions are client-side DOM effects; SSR renders without them",
      "Yes — markup depends on them",
      "Only `destroy` runs",
      "Only in SvelteKit layouts"
    ],
    "correctIndex": 0,
    "explanation": "There is no DOM on the server, so action setup is skipped during SSR and runs after mount on the client.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "server-side-rendering"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "What should an action do if its parameter is `undefined`/disabled?",
    "options": [
      "Throw",
      "No-op gracefully (and remove its effects in `update`) so callers can toggle it declaratively",
      "Mount anyway",
      "Render fallback markup"
    ],
    "correctIndex": 1,
    "explanation": "Toggleable actions check their parameter in setup/update and tear down their effects when disabled — the declarative use: idiom.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "What does `transition:fade` do to an element in an `{#if}` block?",
    "options": [
      "Permanently hides it with opacity 0",
      "Only applies CSS animations",
      "Fades it in on mount and out on removal, keeping it in the DOM during the outro",
      "Skips rendering entirely"
    ],
    "correctIndex": 2,
    "explanation": "Transitions create intro on insertion and outro on removal; outro delays actual DOM removal until the transition completes.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "What parameters can built-in transitions like `fade`/`fly`/`scale` take?",
    "options": [
      "Only `duration`",
      "CSS class names",
      "Offsets in pixels only",
      "Options such as `duration`, `delay`, and easing — direction-specific ones like `x`/`y` for fly"
    ],
    "correctIndex": 3,
    "explanation": "Transition functions receive an options object; `fly` adds `x`/`y`, `scale` start/end scales, all sharing duration/delay/easing.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "What does the `|local` modifier on a transition restrict?",
    "options": [
      "It limits the transition to the block that directly owns the element (does not bubble to ancestor blocks)",
      "It disables outros",
      "It makes it server-only",
      "It reduces duration"
    ],
    "correctIndex": 0,
    "explanation": "`|local` stops a transition from playing when an ancestor block (not its own) causes insertion/removal, enabling fine-grained control in nested lists.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "How does a custom transition function communicate styles?",
    "options": [
      "It must directly manipulate the DOM",
      "It returns `{ duration, css: t => ... }` (and optionally `tick`), evaluated over progress `t`",
      "Only via CSS classes",
      "It returns HTML"
    ],
    "correctIndex": 1,
    "explanation": "Custom transitions return `duration` plus a css(t) interpolator (t: 0→1), optionally a `tick` for non-CSS work — the same protocol built-ins use.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "What is the difference between `in:`/`out:` and `transition:`?",
    "options": [
      "Identical",
      "`transition:` is CSS-only",
      "`in:` plays only on insertion, `out:` only on removal, `transition:` both directions with reversed playback",
      "`in:`/`out:` are deprecated"
    ],
    "correctIndex": 2,
    "explanation": "Directional directives let entrances and exits differ (slide-in panel, quick fade-out), while `transition:` reuses one definition both ways.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "What does `delay` in a transition option do?",
    "options": [
      "Postpones navigation",
      "Adds server latency",
      "Staggers keyed list items automatically (with per-item computed delays)",
      "Defers the transition start by that many ms after insertion/removal begins"
    ],
    "correctIndex": 3,
    "explanation": "Delay shifts the animation timeline; list staggering is achieved by computing per-item delays (e.g. `delay: i * 50`) in the directive arguments.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "loops"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "How do transitions interact with `prefers-reduced-motion`?",
    "options": [
      "You should offer/guard with media queries or settings and avoid vestibular triggers like long fly distances",
      "Svelte disables them automatically for all users",
      "Transitions throw under reduced motion",
      "Reduced motion only affects CSS files"
    ],
    "correctIndex": 0,
    "explanation": "The framework plays transitions as defined; respecting reduced-motion is an app responsibility (shorter/gentler or instant swaps).",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "accessibility"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "What happens if an outro-ing element is re-inserted before finishing?",
    "options": [
      "It is destroyed regardless",
      "The transition reverses/continues from current progress where supported",
      "A duplicate element remains",
      "It errors"
    ],
    "correctIndex": 1,
    "explanation": "Bidirectional transitions are reversible mid-flight, so rapidly toggling a condition animates smoothly rather than popping.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "What does the `css` function in a custom transition receive?",
    "options": [
      "Raw pixel values",
      "The full event object",
      "A normalised progress `t` (and inverted `u = 1 - t`) to interpolate styles",
      "Only the element"
    ],
    "correctIndex": 2,
    "explanation": "`css: (t, u) => ...` maps progress to declarative styles; `tick` handles imperative per-frame work when CSS interpolation is insufficient.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "Why prefer built-in transitions over hand-rolled opacity timers?",
    "options": [
      "They are shorter to write only",
      "Timers are forbidden",
      "Built-ins run on the server",
      "They integrate with block lifecycles (outro delays removal), reversible playback and easing without manual DOM bookkeeping"
    ],
    "correctIndex": 3,
    "explanation": "The runtime owns insertion/removal timing, so transitions compose correctly with `{#if}`/`{#each}` exits instead of the element vanishing mid-animation.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "What does the `animate:` directive do (e.g. `animate:flip`)?",
    "options": [
      "Animates an element's position when its keyed order in an `{#each}` changes (FLIP technique)",
      "Plays a CSS keyframe animation",
      "Animates page navigation",
      "Starts a timer"
    ],
    "correctIndex": 0,
    "explanation": "`animate:flip` measures before/after positions on reorder and transforms through the delta, giving smooth list reordering without manual layout math.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Why does `animate:` require a keyed each block?",
    "options": [
      "It doesn't",
      "It needs stable identity to know which element moved where",
      "Keys are CSS selectors",
      "Only for sorting"
    ],
    "correctIndex": 1,
    "explanation": "FLIP matching is by key: without identity the runtime cannot tell a moved row from a patched one.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "What options does `flip` accept?",
    "options": [
      "`x` and `y` offsets",
      "Only CSS classes",
      "`duration`, `delay`, `easing` (like transitions)",
      "A keyframe name"
    ],
    "correctIndex": 2,
    "explanation": "Custom flip functions follow the transition protocol: `{ duration, css }` with easing/delay, applied to the positional delta.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "What is FLIP in animation terminology?",
    "options": [
      "Fast Linear Interpolation Protocol",
      "A CSS preprocessor",
      "Frame-by-frame layout inversion",
      "First, Last, Invert, Play — record positions, apply inverse transform, then animate to identity"
    ],
    "correctIndex": 3,
    "explanation": "FLIP keeps layout cheap: jump to final layout, invert with a transform, then play the transform to zero — GPU-friendly smooth reordering.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "How is `animate:` different from `transition:`?",
    "options": [
      "`animate:` responds to position/order changes of existing elements; `transition:` handles insertion/removal",
      "They are synonyms",
      "`animate:` is CSS-only",
      "`transition:` works on reordering"
    ],
    "correctIndex": 0,
    "explanation": "Two different animation axes: lifecycle entrances/exits vs spatial rearrangement of persistent elements.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Can a custom animate function use easing?",
    "options": [
      "No",
      "Yes — return `{ duration, css }` where css receives eased progress",
      "Only built-in flip eases",
      "Easing is CSS-only"
    ],
    "correctIndex": 1,
    "explanation": "Custom animations follow the transition options shape, including easing functions applied to progress.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "What accessibility consideration applies to list reorder animations?",
    "options": [
      "None",
      "Animations must be longest possible",
      "Respect reduced-motion: reorder instantly or gently, since large motion can disorient",
      "FLIP is exempt from motion preferences"
    ],
    "correctIndex": 2,
    "explanation": "Spatial movement is exactly what reduced-motion settings target; gate duration/distance accordingly.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "What happens visually when flip duration is 0?",
    "options": [
      "It errors",
      "It uses the CSS default",
      "Animations stack",
      "Elements jump instantly (no interpolation)"
    ],
    "correctIndex": 3,
    "explanation": "Zero duration collapses the invert/play phases, which is also the reduced-motion-friendly configuration.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "Why transform-based (FLIP) animation over animating `top`/`left`?",
    "options": [
      "Transforms composite on the GPU without triggering layout each frame",
      "Top/left are unsupported",
      "Transforms change semantics",
      "Layout animation is always faster"
    ],
    "correctIndex": 0,
    "explanation": "Animating transforms avoids layout thrash on every frame — critical for long lists animating many rows at once.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Which scenario is `animate:flip` designed for?",
    "options": [
      "Page transitions between routes",
      "A board/list where dragging or sorting reorders cards",
      "Modal entrances",
      "Loading spinners"
    ],
    "correctIndex": 1,
    "explanation": "Reorderable keyed lists (kanban columns, sortable results) are the canonical flip scenario — moved items glide to their new slots.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "What is SvelteKit, in one sentence?",
    "options": [
      "A CSS framework",
      "A state library",
      "The official application framework on Svelte: file-based routing, SSR, data loading and server endpoints",
      "A test runner"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit adds the app layer Svelte components alone lack: routes, load functions, form actions, endpoints and adapters.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Which directory defines a SvelteKit app's routes?",
    "options": [
      "`src/pages`",
      "`src/components`",
      "`static/`",
      "`src/routes`"
    ],
    "correctIndex": 3,
    "explanation": "File-based routing lives under `src/routes`: folders are URL segments, `+page.svelte` renders, `+layout.svelte` wraps nested segments.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "What does an adapter do for a SvelteKit app?",
    "options": [
      "Configures how the built app runs in a target environment (Node, static, edge…)",
      "Compiles components",
      "Optimises images",
      "Generates routes"
    ],
    "correctIndex": 0,
    "explanation": "Adapters turn the app output into a deployable server/static bundle per platform — choosing one is a deployment decision, not app code.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "What is the role of `+layout.svelte` vs `+page.svelte`?",
    "options": [
      "Layouts are the 404 page",
      "Layout wraps all pages in its segment (shared chrome persists across navigations); page is the leaf content",
      "Pages wrap layouts",
      "They are interchangeable"
    ],
    "correctIndex": 1,
    "explanation": "Layouts form the persistent shell hierarchy; pages swap per route while ancestor layouts stay mounted during client navigation.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "What does SvelteKit's dev server provide beyond Vite component HMR?",
    "options": [
      "Nothing",
      "A database",
      "SSR, routing, load-function execution and endpoint handling against the same file conventions as production",
      "Type generation only"
    ],
    "correctIndex": 2,
    "explanation": "Dev runs the full request pipeline (routing/load/SSR) so behaviour matches production builds from the first change.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "vite-plugin"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "What is `enhance` used for in SvelteKit forms?",
    "options": [
      "Styling forms",
      "Validating HTML5 constraints",
      "Encrypting payloads",
      "Progressively enhancing a form action: AJAX submission with callbacks instead of full-page navigation"
    ],
    "correctIndex": 3,
    "explanation": "`use:enhance` intercepts native form posts to the action, runs it via fetch, and applies results without reload — while no-JS still works natively.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "forms"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "What does the `$app/navigation` module provide?",
    "options": [
      "Programmatic navigation helpers (`goto`, `invalidate`, `beforeNavigate`, `afterNavigate`)",
      "CSS transitions",
      "Store factories",
      "SEO tags"
    ],
    "correctIndex": 0,
    "explanation": "Navigation primitives live with the app runtime: `goto` for imperative routing, `invalidate` to refresh load data, guards via before/afterNavigate.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "Why does SvelteKit separate `+server.js` endpoint files from page loads?",
    "options": [
      "Endpoints are for CSS",
      "Endpoints return raw `Response`s (APIs/webhooks) whereas loads return data for pages — different contracts, same routing tree",
      "Endpoints replace components",
      "Loads cannot fetch"
    ],
    "correctIndex": 1,
    "explanation": "Route files come in flavours: `+page` (UI), `+layout` (shell), `+server` (HTTP endpoints) — flavour determines the handler signature and return type.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "What does hydration mean in a SvelteKit app?",
    "options": [
      "Uploading data to the server",
      "Database migration",
      "Client JS taking over server-rendered HTML, attaching behaviour/reactivity without replacing markup",
      "Image optimisation"
    ],
    "correctIndex": 2,
    "explanation": "SSR sends complete HTML; hydration binds the component tree to it in the browser so interactions work without a re-render flash.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "server-side-rendering"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "What is the `$lib` alias conventionally for?",
    "options": [
      "A CSS library",
      "Static assets",
      "The database",
      "App code importable as `$lib/...` (helpers, components, stores) outside the routes folder"
    ],
    "correctIndex": 3,
    "explanation": "`$lib` is the configured alias for shared app code, keeping route folders reserved for routing files while utilities live elsewhere.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "How does SvelteKit represent a dynamic segment like `/blog/[slug]`?",
    "options": [
      "A folder named `[slug]` whose params are readable in load/page via `params`",
      "A file `blog/$slug.svelte`",
      "A query string convention",
      "A route config object"
    ],
    "correctIndex": 0,
    "explanation": "Bracket folders are dynamic segments: `[slug]` captures one path part into `params.slug` for loads and pages.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "What does a rest parameter `[...path]` match?",
    "options": [
      "Exactly one segment",
      "Zero or more remaining segments as an array/string splat",
      "Only the root",
      "Query parameters"
    ],
    "correctIndex": 1,
    "explanation": "Spread routes capture the rest of the path, enabling catch-all pages (docs trees, proxies) under one route file.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "How do optional parameters work in SvelteKit routing?",
    "options": [
      "`?param` folders",
      "They don't exist",
      "`[[param]]` folder — segment may be present or absent",
      "Via `+page.js` only"
    ],
    "correctIndex": 2,
    "explanation": "Double-bracket segments make that path part optional, so `/[[lang]]/about` serves both `/about` and `/en/about`.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "What are route groups `(marketing)` used for?",
    "options": [
      "Access control",
      "Parallel data fetching",
      "CSS scoping",
      "Organising routes without affecting the URL (parentheses segment is omitted from the path)"
    ],
    "correctIndex": 3,
    "explanation": "Groups let unrelated folder branches share naming/layouts tooling while keeping URLs clean — `(app)` vs `(marketing)` shells, for example.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "What does `+error.svelte` in a segment do?",
    "options": [
      "Renders as the error boundary for errors in that segment and below (instead of the root error page)",
      "Logs errors",
      "Handles 404 forms",
      "Validates params"
    ],
    "correctIndex": 0,
    "explanation": "Error files are segment boundaries: thrown errors (load/page) bubble to the nearest `+error.svelte`, root being the fallback.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "How is a route's precedence decided between static and dynamic siblings?",
    "options": [
      "Registration order in a config",
      "Static segments win over dynamic, dynamic over rest/spread — specificity ordering",
      "Alphabetical always",
      "Whichever file is larger"
    ],
    "correctIndex": 1,
    "explanation": "The router sorts by specificity: literal > `[param]` > `[[optional]]` > `[...rest]`, so `/blog/new` beats `/blog/[slug]`.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "What is `matchers` for in SvelteKit (`src/params`)?",
    "options": [
      "Styling params",
      "Form validation",
      "Custom predicates deciding whether a `[param]` value matches a route (e.g. only integers)",
      "Cache keys"
    ],
    "correctIndex": 2,
    "explanation": "Param matchers (`[id=int]`) constrain dynamic segments, letting routes fall through to siblings when the value doesn't satisfy the predicate.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "What does a `+layout.js` load provide to nested pages?",
    "options": [
      "Nothing — layouts have no data",
      "CSS",
      "Form actions",
      "Shared data merged into descendant pages' `data` prop (streaming/layout-level fetching)"
    ],
    "correctIndex": 3,
    "explanation": "Layout loads run for the whole subtree and their returned data is available in nested pages/layouts, enabling shared fetching (session, nav).",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "How does client-side navigation differ from a full page load in SvelteKit?",
    "options": [
      "Only changed segments re-render; persistent layouts stay mounted and load functions re-run selectively",
      "It always reloads JS from the server",
      "It is identical to SSR",
      "It disables hydration"
    ],
    "correctIndex": 0,
    "explanation": "The router diffs the route tree: shared layouts persist, only the changed leaf (and its loads) refresh — the SPA-within-MPA model.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "What does `data-sveltekit-preload-data` on an anchor control?",
    "options": [
      "SEO",
      "Whether hovering/tapping the link preloads its load data",
      "Analytics",
      "OpenGraph tags"
    ],
    "correctIndex": 1,
    "explanation": "Preload attributes tune ahead-of-navigation data fetching (off/hover/viewport/tap) trading bandwidth for perceived speed per link.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "performance"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "What does a `load` function return and where does it land?",
    "options": [
      "HTML markup into the page",
      "A DOM node",
      "Serializable data becoming the page/layout component's `data` prop",
      "CSS"
    ],
    "correctIndex": 2,
    "explanation": "`load` (in `+page.js`/`+layout.js`) runs before render and its return value is passed as `data` — universal loads run on server then client navigations.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "What is the difference between universal (`+page.js`) and server (`+page.server.js`) loads?",
    "options": [
      "None",
      "Server loads are faster always",
      "Universal loads cannot fetch",
      "Server loads run only on the server (secrets/DB/response headers); universal loads run server-then-client and can also run in browser"
    ],
    "correctIndex": 3,
    "explanation": "The `.server` suffix is a security boundary: code there never ships to the client, and its data is serialised into the page props.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "What can `load` access via its event argument?",
    "options": [
      "`params`, `url`, `fetch`, `parent()`, `depends()`, `setHeaders`, `locals` (server) among others",
      "Only `params`",
      "The DOM",
      "Component state"
    ],
    "correctIndex": 0,
    "explanation": "The load event is the data-layer toolkit: routing params, URL/search, a fetch that forwards cookies, parent-data access and dependency declaration.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "What does `depends(key)` inside a load enable?",
    "options": [
      "CSS dependencies",
      "Selective invalidation: `invalidate(key)`/`invalidateAll()` can target exactly this load",
      "Parent data merging",
      "Streaming"
    ],
    "correctIndex": 1,
    "explanation": "Declaring a dependency string lets mutations invalidate just the loads that used that key, avoiding blanket refetches.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "How does streaming work from a load function?",
    "options": [
      "Loads block until all promises settle",
      "Only websockets can stream",
      "Return un-awaited promises in the data object; the shell renders immediately and promises resolve via `<Suspense>`-like await blocks/streamed chunks",
      "Streaming requires adapters"
    ],
    "correctIndex": 2,
    "explanation": "Returning pending promises lets SvelteKit flush the page shell first and stream resolved values in — perceived performance without blocking.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "What does `error(status, message)` from `@sveltejs/kit` thrown in load do?",
    "options": [
      "Logs to console only",
      "Retries the load",
      "Redirects home",
      "Aborts rendering and shows the nearest `+error.svelte` with that status/message"
    ],
    "correctIndex": 3,
    "explanation": "Throwing `error()` is the controlled way to produce HTTP errors mapped to error boundaries, not arbitrary exceptions.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "What does `redirect(status, location)` in load accomplish?",
    "options": [
      "Short-circuits to an HTTP redirect response (3xx) instead of rendering",
      "CSS redirect",
      "Updates the URL silently",
      "Preloads the target"
    ],
    "correctIndex": 0,
    "explanation": "`redirect` throws a special control-flow signal: server loads emit a real redirect; client navigations follow it via the router.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "When does a universal load re-run during client-side navigation?",
    "options": [
      "Never after first load",
      "When its dependencies/params/parent data change, or when invalidated",
      "On every click anywhere",
      "Only on full reload"
    ],
    "correctIndex": 1,
    "explanation": "Navigation diffing re-runs loads whose inputs changed (new params, invalidated keys, parent changes) and reuses the rest.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Why must load return values be serialisable?",
    "options": [
      "For TypeScript only",
      "CSS needs it",
      "Server load results cross the wire to the client (devalue serialisation) — functions/class instances with behaviour do not survive",
      "They are stored in localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Data produced on the server is shipped to the browser in the page payload, so only serialisable shapes (incl. Dates via devalue) can round-trip.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "What does `fetch` inside a (server) load do differently from global fetch?",
    "options": [
      "Nothing",
      "It is faster by magic",
      "It disables caching",
      "It resolves relative URLs against the origin, forwards cookies/headers, and can call internal endpoints directly without HTTP round-trip"
    ],
    "correctIndex": 3,
    "explanation": "Kit's load `fetch` is origin-aware and cookie-forwarding, and same-origin endpoint calls are handled internally — the idiomatic data-fetching tool.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "What is a SvelteKit form action?",
    "options": [
      "A server function (`default` or named) receiving the submitted `FormData` for a page's form",
      "A client-side submit handler",
      "An HTML form attribute",
      "A CSS animation"
    ],
    "correctIndex": 0,
    "explanation": "Actions in `+page.server.js` process POSTs server-side and return data/`fail()` results to the page — progressive enhancement with or without JS.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "What does returning `fail(400, { error })` from an action do?",
    "options": [
      "Throws a server crash",
      "Returns a 4xx response whose data lands in the page's `form` prop for inline validation display",
      "Redirects to /error",
      "Logs the error only"
    ],
    "correctIndex": 1,
    "explanation": "`fail` is the validation channel: status + field errors travel back as `form` data, rendering messages under inputs without an error page.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "How does a named action get invoked from markup?",
    "options": [
      "`action=\"/publish\"`",
      "Via `onclick` only",
      "`action=\"?/publish\"` on the form (or enhance target)",
      "Actions are always default-named"
    ],
    "correctIndex": 2,
    "explanation": "Query-style action URLs (`?/name`) select among multiple exported actions on the same page route.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "What does `use:enhance` change about a form submission with JS enabled?",
    "options": [
      "Nothing — it breaks no-JS",
      "It disables server validation",
      "It stores the form in localStorage",
      "It submits via fetch, applies the action result to `form`, and exposes lifecycle callbacks (submit/progress/update)"
    ],
    "correctIndex": 3,
    "explanation": "Enhance layers SPA-like UX (pending states, optimistic updates, result handling) over the same action endpoint that works natively without JS.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "Where do form actions live relative to loads?",
    "options": [
      "`+page.server.js` alongside (not inside) `load`, exported as `actions`",
      "In `+page.svelte` markup",
      "In `+layout.js` only",
      "In API routes only"
    ],
    "correctIndex": 0,
    "explanation": "Actions are server-only handlers exported from the page's server module; loads read, actions mutate — the read/write split of the route.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "What does the page's `form` prop contain after an action runs?",
    "options": [
      "The raw FormData object",
      "The action's returned data (or `fail` payload), or `null` before any submission",
      "All cookies",
      "The request URL"
    ],
    "correctIndex": 1,
    "explanation": "`form` mirrors the last action result into the page component, typed like load `data`, enabling server-driven validation UX.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "How do you read a file upload in an action?",
    "options": [
      "Via `bind:files` on the server",
      "File uploads are impossible in actions",
      "`formData.get('avatar')` returns a `File`/`Blob` to store/process server-side",
      "Only via cookies"
    ],
    "correctIndex": 2,
    "explanation": "Multipart posts arrive as FormData on the server; the File entry is read there, while `bind:files` is purely the client's selection mirror.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "bindings"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "Why validate form input again on the server even with client checks?",
    "options": [
      "Server validation is redundant",
      "TypeScript requires it",
      "Actions strip client data",
      "Client checks are UX only; attackers/bypassed JS can post anything, so the server must re-validate and sanitise"
    ],
    "correctIndex": 3,
    "explanation": "Progressive enhancement means actions must be correct for raw HTTP; server-side validation/sanitisation is the security boundary.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "What should happen to dependent load data after a successful mutating action?",
    "options": [
      "Invalidate the affected loads (depends keys / invalidateAll) or rely on action-triggered revalidation so lists reflect the mutation",
      "Nothing — stale forever",
      "Hard reload the page",
      "Cache forever"
    ],
    "correctIndex": 0,
    "explanation": "Mutations must reconcile reads: declaring `depends` keys and invalidating them (or returning fresh data) keeps the UI truthful after enhance submits.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "Can an action request a redirect after success (e.g. post/redirect/get)?",
    "options": [
      "No",
      "Yes — `redirect(303, '/thank-you')` after POST avoids resubmission on refresh",
      "Only via client JS",
      "Only in endpoints"
    ],
    "correctIndex": 1,
    "explanation": "The PRG pattern: mutate, then 303-redirect to a GET page, so refreshes never re-POST the form.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "What does SSR mean in a SvelteKit context?",
    "options": [
      "CSS-in-JS rendering",
      "Only static sites",
      "Pages are rendered to HTML on the server per request (or prerendered), then hydrated on the client",
      "Server-only components with no JS ever"
    ],
    "correctIndex": 2,
    "explanation": "SSR delivers complete HTML for first paint/SEO, then hydration attaches interactivity — page options (`ssr`, `prerender`, `csr`) tune each route.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "What does `export const prerender = true` in a route module do?",
    "options": [
      "Disables SSR",
      "Enables CSR",
      "Adds a service worker",
      "Prerenders the page at build time to static HTML (with its load data)"
    ],
    "correctIndex": 3,
    "explanation": "Prerendering bakes routes to static files during build — ideal when data does not depend on the request.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "What breaks if component code touches `window` at top level during SSR?",
    "options": [
      "SSR throws ReferenceError; guard with `browser` from `$app/environment` or move to `$effect`/`onMount`",
      "Nothing — window exists on the server",
      "It silently uses jsdom",
      "Hydration fixes it later"
    ],
    "correctIndex": 0,
    "explanation": "The server has no DOM globals; init/<script> top-level browser access must be client-guarded, which is what `browser` checks exist for.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "What is hydration mismatch and a common cause?",
    "options": [
      "Slow first paint",
      "Server HTML differs from client's first render (e.g. random/Date.now in markup), causing re-render warnings/flashes",
      "Missing CSS",
      "Double JS download"
    ],
    "correctIndex": 1,
    "explanation": "Hydration expects to adopt server markup; nondeterministic render output (timestamps, random ids) breaks that assumption — render deterministically or defer to mount.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "What does `export const ssr = false` opt a route into?",
    "options": [
      "Prerendering",
      "Endpoint-only",
      "CSR-only: an empty shell served, app rendered entirely in the browser (SPA mode)",
      "Static adapter requirement"
    ],
    "correctIndex": 2,
    "explanation": "Disabling SSR skips server markup for that route (the shell still serves), trading first-paint/SEO for a pure client app segment.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "How does streaming SSR improve perceived performance?",
    "options": [
      "It compresses HTML",
      "It disables hydration",
      "It caches everything",
      "Shell/layout HTML flushes immediately while slow data promises stream in later, so first paint precedes full data"
    ],
    "correctIndex": 3,
    "explanation": "Chunked responses render chrome instantly and fill async regions as loads resolve — same technique as load streaming, at the HTTP layer.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "What belongs in `locals` (server) vs module globals for per-request data?",
    "options": [
      "Per-request data (user/session) belongs in `event.locals`; module globals are shared across requests (unsafe for user data)",
      "`locals` only for CSS",
      "Module globals are per-request too",
      "Neither — use cookies only"
    ],
    "correctIndex": 0,
    "explanation": "The server process outlives requests: `locals` is created per request (safe for session/user), module state is shared (leak risk).",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "What does the `trailingSlash` page option control?",
    "options": [
      "Font loading",
      "Whether URLs end with `/` (redirect/normalisation strategy per app)",
      "Animation easing",
      "Route grouping"
    ],
    "correctIndex": 1,
    "explanation": "`trailingSlash: 'always' | 'never' | 'ignore'` normalises URL forms so links/redirects/canonical tags stay consistent.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "routing"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "Why is prerendering inappropriate for a page showing the logged-in user's inbox?",
    "options": [
      "It disables CSS",
      "Inboxes cannot be data",
      "Prerendered HTML is static/build-time — it would bake one (or no) user's data for everyone",
      "Prerender requires SSR off"
    ],
    "correctIndex": 2,
    "explanation": "Build-time output cannot vary per request/user, so request-dependent pages must be SSR'd (or CSR) instead of prerendered.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "What does `csr = false` on a route achieve that `ssr = false` does not?",
    "options": [
      "They are identical",
      "Both disable prerender",
      "Neither exists",
      "`csr=false` renders server HTML with no client JS/hydration for that route (content-only pages), `ssr=false` does the opposite"
    ],
    "correctIndex": 3,
    "explanation": "The two switches are independent axes: SSR controls initial HTML, CSR controls shipping hydration JS interactivity.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "What does the Svelte compiler output for a `.svelte` file?",
    "options": [
      "JavaScript that creates/updates DOM via the runtime (plus scoped CSS)",
      "HTML directly",
      "A WebAssembly module",
      "Only TypeScript types"
    ],
    "correctIndex": 0,
    "explanation": "Compilation turns declarations into imperative DOM/effect code — no virtual DOM reconciliation at runtime, hence the small footprint.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "What can the Svelte compiler API (`svelte/compiler`) do with options like `css: 'external'`?",
    "options": [
      "Nothing",
      "Emit the component CSS to a separate file/string instead of injecting it with the JS",
      "Enable SSR",
      "Minify JS"
    ],
    "correctIndex": 1,
    "explanation": "Compiler options control output shape (css inlined/external/none, `dev` warnings, runes forced) for tooling that compiles files themselves (SSR loaders, tests).",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Why does Svelte compile to imperative code instead of a virtual DOM?",
    "options": [
      "Virtual DOM is impossible",
      "Browsers prefer it",
      "Static knowledge of the template lets the compiler emit targeted DOM updates, removing diffing cost/runtime size",
      "SSR requires it"
    ],
    "correctIndex": 2,
    "explanation": "Because structure is known at compile time, updates can be surgical: only the nodes/effects depending on changed state run.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "What do compiler warnings (e.g. unused CSS selector, a11y) indicate?",
    "options": [
      "Fatal errors",
      "Type errors",
      "Slow builds",
      "Likely bugs/dead code the compiler can statically detect — worth fixing, not suppressing by default"
    ],
    "correctIndex": 3,
    "explanation": "Warnings flag semantics the compiler understands (unreachable styles, missing labels, legacy patterns) — CI often treats them as failures for that reason.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "accessibility"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "What does compiling with `dev: true` add?",
    "options": [
      "Runtime checks (ownership warnings, strict equality assertions) and richer errors, at a size/perf cost",
      "Production minification",
      "SSR only",
      "Source maps only"
    ],
    "correctIndex": 0,
    "explanation": "Dev mode enables assertions that catch mutation-of-props and effect-loop mistakes during development while staying off in production bundles.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "devtools"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "How does the compiler react to unbalanced blocks like `{#if}` without `{/if}`?",
    "options": [
      "It auto-closes them",
      "Compile error with location — blocks must be balanced explicitly",
      "It warns only",
      "It treats text afterwards as the branch"
    ],
    "correctIndex": 1,
    "explanation": "Block tags are structural: mismatched open/close is a parse error, unlike HTML's forgiving end-tag inference.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "template-syntax"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "What is `compile()` from `svelte/compiler` used for?",
    "options": [
      "Running the dev server",
      "Installing Svelte",
      "Programmatically compiling source strings (tooling, REPLs, custom loaders) into JS/CSS code",
      "Generating routes"
    ],
    "correctIndex": 2,
    "explanation": "The compiler package is a library: `compile(source, options)` yields code/css/(warnings) — the same engine Vite plugins call per file.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "Why can the compiler prune unused imports/branches in components?",
    "options": [
      "It cannot optimise",
      "Only minifiers can",
      "Tree-shaking is automatic everywhere",
      "Static analysis of the template/script scope knows which bindings are referenced, enabling dead-code elimination with the bundler"
    ],
    "correctIndex": 3,
    "explanation": "Known-at-compile-time usage lets bundlers drop unreachable component code/branches, shrinking shipped JS.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "What does the `runes` compiler option force?",
    "options": [
      "Treating components as runes-mode even without rune usage (strict mode for migrations)",
      "SSR",
      "Legacy mode",
      "CSS external"
    ],
    "correctIndex": 0,
    "explanation": "`runes: true` opts every component into runes semantics — useful when codemodding a codebase incrementally.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "runes"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "How are Svelte files special compared to plain JS for a bundler?",
    "options": [
      "They are plain JS already",
      "A plugin must invoke the Svelte compiler per `.svelte` file before bundling (Vite/SvelteKit handle this)",
      "Bundlers compile them natively",
      "Only browsers can parse them"
    ],
    "correctIndex": 1,
    "explanation": "`.svelte` is not JS: the build pipeline transforms each file via the compiler (through the Vite plugin) into modules the bundler understands.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "What does the Svelte Vite plugin (`@sveltejs/vite-plugin-svelte`) do in a plain Vite Svelte app?",
    "options": [
      "Nothing — Vite handles `.svelte` natively",
      "Replaces the Svelte compiler",
      "Compiles `.svelte` files, provides HMR for components/styles, and integrates with SvelteKit-less setups",
      "Generates routes"
    ],
    "correctIndex": 2,
    "explanation": "Without the plugin Vite cannot parse `.svelte`; the plugin wires compilation + HMR boundaries so editing a component hot-updates without losing state where possible.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "What is `vite-plugin-svelte`'s role inside SvelteKit specifically?",
    "options": [
      "It is unused; Kit has its own compiler",
      "It minifies only",
      "It replaces adapters",
      "SvelteKit builds on Vite: the plugin compiles components/routes while Kit's plugin layer adds routing/SSR/load handling"
    ],
    "correctIndex": 3,
    "explanation": "Kit is itself a Vite plugin stack; plugin-svelte still owns `.svelte` compilation/HMR underneath the framework features.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "Which Vite mechanism gives Svelte components fast HMR?",
    "options": [
      "Plugin-registered HMR boundaries that re-render changed components in place",
      "Full page reload per change",
      "Browser cache busting",
      "Source-map remapping only"
    ],
    "correctIndex": 0,
    "explanation": "The plugin defines update boundaries per component so Vite swaps the module and Svelte re-renders that subtree without a reload.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "What does `sveltePreprocess` (in `svelte.config.js`) enable?",
    "options": [
      "Routing",
      "Transforming `<script lang=\"ts\">`/SCSS/etc. before the Svelte compiler sees the file",
      "SSR",
      "Image optimisation"
    ],
    "correctIndex": 1,
    "explanation": "Preprocessors run markup/script/style transformers ahead of compilation — the standard way to add TypeScript/SCSS support in plain Vite setups.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Why might HMR state reset when editing a component's `<script module>` block?",
    "options": [
      "HMR is broken for module scripts",
      "Vite forbids module scripts",
      "Module code runs once per load; changing it re-evaluates the module and dependent instances remount",
      "It never resets"
    ],
    "correctIndex": 2,
    "explanation": "Shared module-level state lives outside any component instance, so hot-swapping it necessarily reinitialises that state — expected, not a bug.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "components"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "What does adding the Svelte plugin to `vite.config` require besides the plugin import?",
    "options": [
      "A webpack loader",
      "Setting `base` manually",
      "Nothing else — import side-effects suffice",
      "Listing `plugins: [svelte()]` so Vite processes `.svelte` imports through it"
    ],
    "correctIndex": 3,
    "explanation": "Vite plugins only act when registered in the `plugins` array; the import alone does nothing.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "How do Vite `optimizeDeps` settings interact with Svelte libraries shipping `.svelte` source?",
    "options": [
      "Prebundling exclusions/inclusions matter: source-shipping component libraries may need exclusion so the plugin compiles them",
      "They are ignored",
      "Vite handles `.svelte` in deps natively",
      "Libraries cannot ship source"
    ],
    "correctIndex": 0,
    "explanation": "Esbuild prebundling cannot compile `.svelte`, so libraries shipping Svelte source rely on plugin processing of their files rather than prebundled deps.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "performance"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "What does `vite build` produce for a SvelteKit app vs the plugin alone?",
    "options": [
      "Identical output",
      "Kit additionally applies its adapter/deployment output, SSR bundles and prerendering steps beyond component compilation",
      "Plugin-only builds include routing",
      "Neither produces bundles"
    ],
    "correctIndex": 1,
    "explanation": "The plugin compiles components; SvelteKit's build layers routing/SSR/adapter output on top of Vite's bundling.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "deployment"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "What is a common cause of 'Failed to parse source' for a `.svelte` file in Vite?",
    "options": [
      "CSS is too long",
      "TypeScript is enabled",
      "The Svelte plugin is not registered (or file outside its include)",
      "The file has a `<style>` block"
    ],
    "correctIndex": 2,
    "explanation": "Without the plugin in the pipeline, Vite treats `.svelte` as JS and fails — registration/include fixes it.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "Does `vite-plugin-svelte` handle TypeScript inside components by itself?",
    "options": [
      "Fully — no other tooling needed",
      "It never touches TS",
      "Only with SvelteKit",
      "It strips types via esbuild for speed but type-checking still needs `svelte-check`/tsc and preprocess setup for full fidelity"
    ],
    "correctIndex": 3,
    "explanation": "Fast dev transpilation removes types without checking them; real type safety comes from the language tools (`svelte-check`) in editor/CI.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "How does TypeScript work inside a `.svelte` file's `<script lang=\"ts\">`?",
    "options": [
      "The Svelte language tools type-check props/state/markup expressions against your `tsconfig`",
      "Types are documentation only, erased without checking",
      "TS compiles to separate JS files per component",
      "Only JSDoc is supported"
    ],
    "correctIndex": 0,
    "explanation": "`lang=\"ts\"` plus svelte-check/VS Code tooling gives full checking: prop types, event handlers, and template expressions are all typed.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "What does `svelte-check` do that `tsc` alone cannot?",
    "options": [
      "Nothing — tsc covers `.svelte`",
      "It type-checks inside `.svelte` files (script + template) using the Svelte language tooling",
      "It compiles CSS",
      "It runs tests"
    ],
    "correctIndex": 1,
    "explanation": "Plain `tsc` cannot parse Svelte markup; `svelte-check` generates a virtual TS model of each component and reports diagnostics in both script and template.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "How are component props typed in runes-mode TS?",
    "options": [
      "Legacy `export let` annotations",
      "Via separate `.d.ts` only",
      "An interface/type annotating the `$props()` destructure",
      "Props cannot be typed in TS Svelte"
    ],
    "correctIndex": 2,
    "explanation": "`let { title, count }: Props = $props()` ties the runtime props object to a checked shape — names, optionality and defaults included.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "What type do event handler parameters get in typed Svelte markup?",
    "options": [
      "`any` always",
      "Only `Event`",
      "They must be annotated manually everywhere",
      "The specific DOM event type (e.g. `MouseEvent`) inferred from the attribute"
    ],
    "correctIndex": 3,
    "explanation": "The language tools know `onclick` expects a mouse handler, so `(e)` is contextually typed without annotation (explicit annotations also work).",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "events"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "What is the purpose of `generics` on `<script generics=\"T\">`?",
    "options": [
      "Declaring type parameters so props/callbacks can be generic over a caller-chosen type",
      "CSS variables",
      "Route params",
      "Performance hints"
    ],
    "correctIndex": 0,
    "explanation": "Generic components (`<script generics=\"T\">` + `item: T`) let reusable components (lists, selects) infer element types at each usage site.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "components"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "In `.svelte.ts` modules, what does the extension buy a TS file?",
    "options": [
      "Nothing",
      "Rune recognition ($state/$derived/$effect) with full TypeScript types",
      "Automatic JSX",
      "CSS modules"
    ],
    "correctIndex": 1,
    "explanation": "`.svelte.ts` is the typed home for reactive logic: classes/modules using runes keep static types across component boundaries.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "runes"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "Why does `$props()` typing catch parent mistakes at compile time?",
    "options": [
      "Runtime validation",
      "It fetches the child at runtime",
      "The parent's attribute names/types are checked against the child's declared Props interface by the language tools",
      "Vite validates props"
    ],
    "correctIndex": 2,
    "explanation": "Cross-component checking is a language-tools feature: passing `count=\"x\"` to a `count: number` prop is a diagnostic before runtime.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "What does `Snippet<[...params]>` typing buy for snippet props?",
    "options": [
      "Nothing",
      "CSS scoping",
      "SSR safety",
      "Checked parameter lists when rendering `{@render row(item)}` — wrong arity/types are errors"
    ],
    "correctIndex": 3,
    "explanation": "Snippet types are function types: `Snippet<[Item]>` means renderable with one Item argument, checked at definition and call sites.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "snippets"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "What happens to TS types at runtime in Svelte?",
    "options": [
      "They are erased — types are compile-time only, no runtime cost or checks",
      "They become validators",
      "They serialise into props",
      "They affect bundle size proportionally"
    ],
    "correctIndex": 0,
    "explanation": "Like all TS, annotations vanish after transpile; runtime safety still needs explicit guards for untrusted data.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "compiler"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Why run `svelte-check` in CI rather than relying on editor diagnostics alone?",
    "options": [
      "Editor diagnostics are not persistent/reviewable",
      "CI catches type errors across the whole project (including files not open) as a build gate",
      "It is faster than the editor",
      "Editors cannot type-check"
    ],
    "correctIndex": 1,
    "explanation": "A headless whole-project check in CI guarantees the committed tree type-checks, not just whichever files a developer had open.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "Which library is the standard way to unit-test Svelte components in a DOM environment?",
    "options": [
      "Enzyme",
      "Chai only",
      "Svelte Testing Library (`@testing-library/svelte`) on Vitest/jsdom",
      "Cypress component testing only"
    ],
    "correctIndex": 2,
    "explanation": "Testing Library renders real components and queries by role/label/text (user-centric queries), with Vitest+jsdom as the usual runner.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "What does `render(Component, { props })` from Testing Library return?",
    "options": [
      "Just the DOM node",
      "A promise only",
      "The compiled code",
      "Queries plus `container`/`unmount` handles for assertions and user-event simulation"
    ],
    "correctIndex": 3,
    "explanation": "Render mounts the component and hands back bound queries (getByRole etc.), the container element, and cleanup controls.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Why query by role/label over test ids in Testing Library philosophy?",
    "options": [
      "Role/label queries reflect how users/accessible tech perceive the UI, so tests also guard accessibility",
      "Test ids are forbidden",
      "They are shorter",
      "CSS selectors are unsupported"
    ],
    "correctIndex": 0,
    "explanation": "User-centric queries double as a11y checks: if `getByLabelText` can't find the field, screen-reader users likely can't either.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "What does `@testing-library/user-event` add over raw `fireEvent`?",
    "options": [
      "Nothing",
      "Realistic interaction sequences (type/click with focus/keys) closer to browser behaviour than dispatching single events",
      "Server rendering",
      "Snapshot merging"
    ],
    "correctIndex": 1,
    "explanation": "User-event simulates the full input pipeline (focus, keystrokes, selection), catching bugs that synthetic single events miss.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "When is Playwright/Cypress (browser e2e) preferred over jsdom component tests?",
    "options": [
      "Never",
      "For every unit test",
      "For real-browser behaviour: navigation, hydration, network, real layout/scroll — things jsdom cannot model",
      "Only on the server"
    ],
    "correctIndex": 2,
    "explanation": "Component tests verify logic/DOM cheaply; e2e in a real browser verifies whole flows (routing, SSR/hydration, actions) end to end.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "sveltekit"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "What must a Vitest+jsdom setup include to compile `.svelte` in tests?",
    "options": [
      "Nothing — Vitest parses Svelte",
      "A webpack loader",
      "Happy-dom polyfills only",
      "The Svelte Vite plugin (same as app builds) so imports of `.svelte` compile"
    ],
    "correctIndex": 3,
    "explanation": "Tests run through Vite: without plugin-svelte, component imports fail the same way they would in an unconfigured app build.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "What does `screen.getByRole('button', { name: /save/i })` assert indirectly?",
    "options": [
      "An accessible button exists with accessible name matching — covering semantics + labelling",
      "Only the tag name",
      "Its CSS class",
      "Its pixel position"
    ],
    "correctIndex": 0,
    "explanation": "Role+name queries traverse the accessibility tree, so the assertion fails if the element isn't a real button or lacks label text.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "Why call `cleanup()`/auto-cleanup between component tests?",
    "options": [
      "To speed up transforms",
      "Mounted components/DOM from a prior test would leak into the next test's queries",
      "To reset the compiler",
      "It is optional cosmetic"
    ],
    "correctIndex": 1,
    "explanation": "Isolation requires unmounting rendered components (or Testing Library's auto-cleanup) so each test starts from an empty document.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "How do you test a SvelteKit load function in isolation?",
    "options": [
      "Only via browser e2e",
      "Render the page first",
      "Call it with a mock event ({ params, fetch, parent, url }) and assert returned data / thrown error-redirect signals",
      "It cannot be unit tested"
    ],
    "correctIndex": 2,
    "explanation": "Loads are plain async functions of their event, so stubbing `fetch`/`parent` makes them unit-testable without a server.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "What is a snapshot test good/bad at for Svelte components?",
    "options": [
      "Always sufficient alone",
      "Only for CSS",
      "It executes the component",
      "Good at catching unintended markup drift; bad at expressing behaviour — pair with behavioural queries"
    ],
    "correctIndex": 3,
    "explanation": "Snapshots pin output shape (useful for regressions) but say nothing about interaction correctness, so they complement rather than replace behavioural tests.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "What does the Svelte Devtools browser extension let you inspect?",
    "options": [
      "The component tree with live props/state editing during development",
      "Only CSS variables",
      "Server logs",
      "Build bundles"
    ],
    "correctIndex": 0,
    "explanation": "Devtools mounts a component-tree inspector tied into the dev runtime: you can view/edit reactive state and trace why a subtree re-renders.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "What is `$inspect`'s role in debugging vs Devtools?",
    "options": [
      "They are identical",
      "`$inspect` logs reactive values to console from code (dev-stripped); Devtools manipulates state live in the browser UI",
      "Devtools logs to console only",
      "`$inspect` edits state in the UI"
    ],
    "correctIndex": 1,
    "explanation": "Code-side `$inspect`/`{@debug}` traces values over time; Devtools is interactive state surgery — complementary debugging surfaces.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "runes"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "Why does Devtools require the app to run a dev build?",
    "options": [
      "It doesn't — works in prod",
      "Extensions block prod",
      "The dev runtime emits the instrumentation (component tree/metadata) Devtools reads; production strips it",
      "It needs source maps only"
    ],
    "correctIndex": 2,
    "explanation": "Inspection hooks are dev-only compiler/runtime output, keeping production bundles lean and free of state-editing backdoors.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "What does the SvelteKit debugging output in dev (route/load logging) help diagnose?",
    "options": [
      "CSS",
      "Images",
      "Font loading",
      "Which loads ran, their timings/data, and routing decisions per request (via the dev overlay/logging)"
    ],
    "correctIndex": 3,
    "explanation": "Kit's dev tooling surfaces per-request load execution so 'why did this data not update?' can be answered from the console/overlay.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "load-functions"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "What does `console.trace` inside an `$effect` help identify?",
    "options": [
      "Which code path/change triggered the effect re-run (stack context)",
      "Bundle size",
      "DOM order",
      "SEO issues"
    ],
    "correctIndex": 0,
    "explanation": "Effects re-run for tracked reasons that are not printed by default; tracing/logging in the effect reveals the triggering call chain.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "Why keep `console.log`/`$inspect` out of production considerations?",
    "options": [
      "They slow typing",
      "Dev compiler strips `$inspect`/`{@debug}` in prod; stray console logs still ship unless linted/removed",
      "They break SSR",
      "They are illegal"
    ],
    "correctIndex": 1,
    "explanation": "Svelte-specific debug helpers are removed from prod builds automatically, but plain console statements remain your responsibility.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "What does a hydration mismatch warning in dev tell you?",
    "options": [
      "CSS failed to load",
      "The database is down",
      "Client's first render differs from server HTML — find nondeterministic render output",
      "Routing is disabled"
    ],
    "correctIndex": 2,
    "explanation": "The dev overlay diffs expected vs actual hydration output, pointing at the exact node whose server/client renders diverged.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "server-side-rendering"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "How can browser Performance tools complement Svelte Devtools for effect loops?",
    "options": [
      "They can't",
      "Performance tools edit state",
      "Loop detection is automatic in Chrome",
      "Devtools shows state causality; Performance traces show frame cost/long tasks — together they separate logic loops from layout thrash"
    ],
    "correctIndex": 3,
    "explanation": "State tooling explains why updates happen; performance traces explain what they cost — loop diagnosis usually needs both views.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "What does editing state in Devtools NOT prove?",
    "options": [
      "That the app's event flow sets that state correctly — manual edits bypass handlers/invariants",
      "That a bug exists",
      "Anything visual",
      "Component identity"
    ],
    "correctIndex": 0,
    "explanation": "Live editing is for hypothesis testing ('if this were X, would Y render?'); the real fix must make application code produce X through its own paths.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Which SvelteKit environment variable controls verbose dev logging of server requests?",
    "options": [
      "`NODE_ENV=production` enables it",
      "`DEBUG` affects SvelteKit's internal logging in development (alongside normal console output)",
      "There is no logging",
      "Only via Devtools"
    ],
    "correctIndex": 1,
    "explanation": "Kit logs requests/loads in dev to the terminal; toggling debug verbosity there (instead of guessing) speeds up load/routing mysteries.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "sveltekit"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "What does Svelte's a11y compiler warning catch at build time?",
    "options": [
      "Slow CSS",
      "Bundle size",
      "Patterns like click handlers on non-interactive elements, missing alt text/labels, invalid ARIA usage",
      "Type errors"
    ],
    "correctIndex": 2,
    "explanation": "The compiler statically flags common accessibility mistakes (interactive semantics missing, labels absent) so they are fixed at authoring time.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Why should a clickable `<div>` be a `<button>` instead in Svelte apps?",
    "options": [
      "Buttons are styled better",
      "Divs cannot have handlers",
      "Svelte forbids div clicks",
      "Real buttons get keyboard focus/activation, roles and disabled semantics for free — divs need all of it hand-built"
    ],
    "correctIndex": 3,
    "explanation": "Native interactive elements carry the accessibility contract (tabbable, Enter/Space, role) that custom divs must painstakingly recreate and usually miss.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "What minimum does keyboard operability require of a custom widget?",
    "options": [
      "Focusability, visible focus, and activation/ navigation keys matching its role (arrows for sliders/lists, Esc to dismiss)",
      "Mouse support only",
      "Only Tab order",
      "Only screen-reader names"
    ],
    "correctIndex": 0,
    "explanation": "Keyboard users need the full interaction model: reachable, visible focus and role-appropriate keys (WAI-ARIA practices), not just a click handler.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "What is `aria-live` for?",
    "options": [
      "Styling live regions",
      "Announcing dynamic content changes (toasts, results) to assistive tech without moving focus",
      "Server-sent events",
      "Animation pausing"
    ],
    "correctIndex": 1,
    "explanation": "Live regions let async updates (search results, saved confirmations) be spoken by screen readers while focus stays put.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "How should form errors be associated with inputs for accessibility?",
    "options": [
      "Colour only",
      "Only via placeholder",
      "With `aria-describedby`/`aria-invalid` pointing at the error text, plus a text label per field",
      "Announcing globally only"
    ],
    "correctIndex": 2,
    "explanation": "Programmatic association (label for=`id`, describedby for errors, invalid state) makes errors findable by AT and keyboard users, not just sighted ones.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "What does `prefers-reduced-motion` media query protect against when honoured?",
    "options": [
      "Slow networks",
      "Colour blindness",
      "SEO penalties",
      "Vestibular discomfort from large/long animations, parallax and auto-playing movement"
    ],
    "correctIndex": 3,
    "explanation": "Shortening/disabling motion for users who request it prevents dizziness/nausea triggers from fly/fade-heavy interfaces.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "transitions"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Why is focus visibility (`:focus-visible`) an accessibility requirement, not a nicety?",
    "options": [
      "Keyboard users navigate by the focus indicator; hiding it (outline:none without replacement) makes position unknowable",
      "It looks modern",
      "Browsers require it for clicks",
      "It improves SEO"
    ],
    "correctIndex": 0,
    "explanation": "A visible focus ring is the keyboard user's cursor. Removing outlines without a styled replacement strands them.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "styling"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "What does a proper `<label for>` association buy a form control?",
    "options": [
      "Styling only",
      "Clicking the label focuses/clicks the control, and its accessible name comes from the label text automatically",
      "Validation",
      "Submission"
    ],
    "correctIndex": 1,
    "explanation": "Explicit label association gives free accessible naming and a larger hit target — the cheapest a11y win in forms.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "When a modal opens, what focus management does accessibility expect?",
    "options": [
      "Focus stays on the background trigger",
      "Focus is hidden entirely",
      "Focus moves into the dialog, is trapped while open, and returns to the trigger on close",
      "Tab cycles the whole page"
    ],
    "correctIndex": 2,
    "explanation": "Dialog pattern: initial focus inside, containment while open, restoration on close — plus Esc dismissal and labelled dialog semantics.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "component-composition"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "What is the accessible name of an icon-only button?",
    "options": [
      "Its SVG title only",
      "Its file name",
      "Nothing is needed",
      "Text from `aria-label` (or visually-hidden text), since the icon itself conveys no name"
    ],
    "correctIndex": 3,
    "explanation": "Icon-only controls need an explicit name (`aria-label=\"Close\"`) or screen readers announce a meaningless 'button'.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "testing"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Why is Svelte's compiled output relatively small compared with virtual-DOM frameworks?",
    "options": [
      "No virtual-DOM runtime/diffing ships; per-component imperative code is framework-light",
      "It inlines the DOM in HTML",
      "CSS is excluded",
      "Components are server-only"
    ],
    "correctIndex": 0,
    "explanation": "The compiler moves diffing knowledge to build time, so the runtime is just signals/effects plus targeted DOM code — less JS to download and execute.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "compiler"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "What is the main performance benefit of fine-grained reactivity for large lists?",
    "options": [
      "Lists render on the server only",
      "Only rows/effects reading changed data re-run, instead of diffing the whole list/tree",
      "Lists need no keys",
      "DOM nodes are reused from cache"
    ],
    "correctIndex": 1,
    "explanation": "Signal tracking scopes updates to dependents of the changed value, so one row's edit does not re-render siblings.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "How does code-splitting by route help initial load in SvelteKit?",
    "options": [
      "It doesn't",
      "All routes preload always",
      "Only the visited route's components/load JS ship initially; other routes lazy-load on navigation/preload",
      "Splitting disables SSR"
    ],
    "correctIndex": 2,
    "explanation": "Per-route chunks keep first paint small; `data-sveltekit-preload-*` then fetches likely next routes during idle/hover.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "What is a common cause of jank: effects that read/write layout properties each frame?",
    "options": [
      "Too much CSS",
      "Compiler optimisation",
      "Scoped styles",
      "Layout thrash: read (offsetHeight) → write → forced reflow repeatedly in one frame"
    ],
    "correctIndex": 3,
    "explanation": "Interleaving layout reads and writes forces synchronous reflows; batch reads first, then writes (or use transform/ResizeObserver).",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "effect-runes"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "Why prefer keyed each blocks in long, frequently reordered lists?",
    "options": [
      "Rows keep DOM identity, so reorder/filter touches only moved nodes instead of patching all positions",
      "Keys are stylistic",
      "Keys sort automatically",
      "Unkeyed lists cannot animate"
    ],
    "correctIndex": 0,
    "explanation": "Stable identity minimises DOM churn (and preserves focus/state) — the performance and correctness win compound as lists grow.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "loops"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "What does `will-change`/transform animation buy over animating width/height?",
    "options": [
      "Nothing",
      "Compositor-thread animation without per-frame layout/paint — smoother 60fps motion",
      "Bigger elements",
      "Server rendering"
    ],
    "correctIndex": 1,
    "explanation": "Transforms/opacity animate on the compositor; layout properties reflow the page each frame and drop frames on busy pages.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "animations"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "How does lazy `$derived` evaluation save work in dashboards?",
    "options": [
      "It skips type checking",
      "It caches to disk",
      "Expensive computations for hidden/unread panels cost nothing until displayed/read",
      "It preloads data"
    ],
    "correctIndex": 2,
    "explanation": "Pull-based deriveds only compute when a visible effect/DOM node reads them — off-screen widgets don't burn CPU on every state change.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "derived-runes"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "What is the performance trade-off of keeping a hidden panel mounted (CSS visibility) vs `{#if}`-destroying it?",
    "options": [
      "No trade-off",
      "Destroying is always faster",
      "CSS hiding pauses JS automatically",
      "Mounted keeps state/focus and instant re-show but pays effects/timers while hidden; destroyed saves resources but must recreate state"
    ],
    "correctIndex": 3,
    "explanation": "Choosing per panel: cheap/stateless content → destroy; expensive/stateful (video, canvas, editor) → keep mounted and pause its effects when hidden.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "Why audit bundle imports for heavy libraries in Svelte apps?",
    "options": [
      "Named imports from ESM packages let bundlers drop unused code; default-importing a whole lib can ship everything",
      "Svelte cannot tree-shake",
      "Libraries are server-only",
      "CSS dominates"
    ],
    "correctIndex": 0,
    "explanation": "Tree-shaking depends on import shape and package sideEffects flags — importing only what you use keeps route chunks lean.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "What does the `preload-data` viewport/hover strategy trade off?",
    "options": [
      "SEO for speed",
      "Bandwidth/CPU spent prefetching likely next routes vs faster perceived navigation when predictions hit",
      "CSS correctness",
      "SSR entirely"
    ],
    "correctIndex": 1,
    "explanation": "Preloading moves load latency to idle moments; the cost is speculative requests that may be wasted on misprediction.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "What is a SvelteKit adapter's responsibility at deploy time?",
    "options": [
      "Writing components",
      "Minifying CSS",
      "Adapting the build output to a hosting target (Node server, static files, Vercel/Netlify/Cloudflare functions…)",
      "Generating types"
    ],
    "correctIndex": 2,
    "explanation": "One codebase, many runtimes: the adapter emits the server/preset/static output each platform expects, configured in `svelte.config.js`.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "Which adapter suits a fully static site with no server endpoints/loads?",
    "options": [
      "adapter-node",
      "adapter-auto always",
      "No adapter needed",
      "adapter-static (all routes prerenderable)"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static emits prerendered HTML/assets for any static host when every route can be built ahead — no server runtime required.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "What breaks a static deployment: a `+page.server.js` load fetching per-request data?",
    "options": [
      "Static output is build-time; request-dependent server loads cannot be prerendered for anonymous static hosting",
      "Nothing",
      "CSS breaks",
      "Routing breaks"
    ],
    "correctIndex": 0,
    "explanation": "Per-request secrets/session data require a running server (or platform functions via the right adapter) — static files serve one baked response to everyone.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "What does adapter-node produce?",
    "options": [
      "A static folder only",
      "A standalone Node.js server (`build/`) you run with `node build` (with env `PORT`/`HOST`)",
      "A Docker image automatically",
      "Edge functions"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node bundles a self-contained server for VMs/containers, configured via PORT/HOST/ORIGIN-style env at runtime.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "What is `adapter-auto` doing when no platform is detected?",
    "options": [
      "Guesses Vercel",
      "Installs Node",
      "Falls back (with a warning) to no-op/static-ish output and prompts you to pick a specific adapter",
      "Disables SSR"
    ],
    "correctIndex": 2,
    "explanation": "Auto-detection covers known platforms; elsewhere it warns rather than silently assuming — pick an explicit adapter for reproducible deploys.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "How do environment variables differ between server code and client-exposed config in SvelteKit?",
    "options": [
      "All env is public",
      "Client env is compiled in, server env is runtime — same exposure",
      "There is no env system",
      "`$env/dynamic/private` is server-only; only `PUBLIC_`-prefixed vars (via `$env/dynamic/public`) reach the browser"
    ],
    "correctIndex": 3,
    "explanation": "The private/public split is the secrecy boundary: API keys in server modules/env, publishable config explicitly prefixed for the client.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "What does `paths.base` in config solve for project-site deploys (e.g. GitHub Pages under a subpath)?",
    "options": [
      "Prefixing all asset/link URLs with the subpath so the app works when served from `/<repo>/`",
      "SEO",
      "Routing params",
      "CSS hashing"
    ],
    "correctIndex": 0,
    "explanation": "When an app is mounted under a subpath instead of the domain root, `paths.base` (and relative asset paths) keeps URLs resolving correctly.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "Why must secrets never live in `$lib` client-imported modules?",
    "options": [
      "TypeScript forbids strings there",
      "Anything imported by client code is bundled/shipped to browsers — secrets in it are public",
      "They are stripped automatically",
      "Dev-only files are safe"
    ],
    "correctIndex": 1,
    "explanation": "Bundling is exposure: credentials belong in server-only modules (`*.server.js`/private env), never in code the browser downloads.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "What must be true of every route for adapter-static to succeed?",
    "options": [
      "Routes use server loads freely",
      "SSR must be disabled globally",
      "Every page/endpoint must be prerenderable at build time (no per-request server data)",
      "The app needs a database"
    ],
    "correctIndex": 2,
    "explanation": "Static adapters bake responses at build: any route needing request-time data (sessions, live DB) fails or must be redesigned to fetch client-side.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "What verification step proves a SvelteKit build is deployable before pushing?",
    "options": [
      "Only `npm run dev` looking right",
      "Checking git status",
      "Opening the editor",
      "`npm run build` with the chosen adapter succeeds and (for node) `node build` serves / (for static) the output folder serves correctly"
    ],
    "correctIndex": 3,
    "explanation": "Dev mode masks deployment issues (SSR/prerender/env); building with the real adapter and serving its output is the deploy rehearsal.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 901,
    "type": "practical",
    "question": "Two instances of this component are mounted. What does each `<p>` show after the first instance's button is clicked?\n\n```svelte\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>+</button><p>{count}</p>\n```",
    "options": [
      "First shows 1, second still shows 0 (per-instance state)",
      "Both show 1 (module-shared state)",
      "Both stay 0",
      "Second shows 1 after a delay"
    ],
    "correctIndex": 0,
    "explanation": "Instance-script `$state` is created per instance, so clicking one button mutates only that instance's count; the other instance's DOM/effects never depended on it.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 902,
    "type": "practical",
    "question": "A counter uses module state instead. What happens when the second button increments?\n\n```svelte\n<script module>\n  let total = $state(0);\n</script>\n<script>\n  export const inc = () => total++;\n</script>\n<button onclick={inc}>+</button><p>{total}</p>\n```",
    "options": [
      "Each instance keeps its own total",
      "Both instances share one `total` and both paragraphs update together",
      "Module variables cannot be reactive",
      "Only the clicked instance updates"
    ],
    "correctIndex": 1,
    "explanation": "`<script module>` top-level code is evaluated once per module load, so the `$state` there is a single shared source every instance reads.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 903,
    "type": "practical",
    "question": "Which import works for this component file in a Vite app?\n\n```svelte\n<!-- src/lib/Card.svelte -->\n<script>let { title } = $props();</script><h2>{title}</h2>\n```",
    "options": [
      "`import Card from './Card.js'`",
      "`import { Card } from './Card.svelte'`",
      "`import Card from './Card.svelte'`",
      "`require('./Card')`"
    ],
    "correctIndex": 2,
    "explanation": "A `.svelte` component's default export is the component constructor (compiled by the Vite plugin), so the import path must include the `.svelte` extension and default-import it.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "vite-plugin"
    ]
  },
  {
    "id": 904,
    "type": "practical",
    "question": "Styles after mount: which element gets the scoped style `h2 { color: red }` from this file?\n\n```svelte\n<h2>Hi</h2>\n<style>h2 { color: red; }</style>\n```\nused inside a parent that also renders an `<h2>` of its own.",
    "options": [
      "Both the child's and parent's `<h2>`",
      "Neither — style blocks are inert",
      "Only when the parent imports the style",
      "Only the `<h2>` authored in this component (the compiler hashes its selectors to its own elements)"
    ],
    "correctIndex": 3,
    "explanation": "The hash class is only added to elements this component's markup creates; a parent's own `<h2>` has a different scope and is untouched.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "components",
      "styling"
    ]
  },
  {
    "id": 905,
    "type": "practical",
    "question": "A layout component has children markup that reads a variable only the parent defines. What completes the snippet below so it compiles?\n\n```svelte\n<!-- Layout.svelte -->\n<script>let { children } = $props();</script>\n<main>{@render children()}</main>\n<!-- Parent: -->\n<Layout><p>{user.name}</p></Layout>\n```",
    "options": [
      "Nothing — it works as written, snippet resolves in parent scope",
      "Add `user` as a prop to Layout",
      "Wrap children in a store",
      "Use `<slot>` instead"
    ],
    "correctIndex": 0,
    "explanation": "Snippets are closures over their defining (parent) scope, so `user` resolves where the markup was written even though Layout renders it.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "components",
      "snippets"
    ]
  },
  {
    "id": 906,
    "type": "practical",
    "question": "This component is used as `<Badge text=\"New\"/>` twice. What renders?\n\n```svelte\n<script>let n = 0; let { text } = $props(); n++;</script>\n<span>{text} #{n}</span>\n```",
    "options": [
      "First `#1`, second `#2` (shared)",
      "Two spans both ending `#1` (instance script runs per instance, starting from 0 each time)",
      "Both `#2`",
      "A compile error for mutating during init"
    ],
    "correctIndex": 1,
    "explanation": "Each mount re-runs the instance script from scratch: `n` starts 0, increments to 1, in both instances independently.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 907,
    "type": "practical",
    "question": "A `.svelte.ts` counter module is imported by two components. Both buttons call `counter.inc()`. After two clicks (one per component), a shared `<p>` in each shows:\n\n```svelte\n// counter.svelte.ts\nexport const counter = { n: $state(0), inc() { this.n++; } };\n```",
    "options": [
      "0 in both (modules do not share state)",
      "1 in each",
      "2 in both (same reactive module instance)",
      "Depends on import order"
    ],
    "correctIndex": 2,
    "explanation": "Module singletons are evaluated once: both components import the same `counter` object whose `$state` field is one shared reactive source.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 908,
    "type": "practical",
    "question": "Which snippet correctly registers this as a custom element usable as `<my-widget>` in plain HTML?\n\n```svelte\n<svelte:options customElement=\"my-widget\"/>\n<script>let { label = 'Hi' } = $props();</script><span>{label}</span>\n```",
    "options": [
      "It only works after adding `tagName` by hand",
      "Custom elements need a wrapper `.js` file",
      "It becomes `<MyWidget>` instead",
      "It already works — `<my-widget>` is the custom element tag"
    ],
    "correctIndex": 3,
    "explanation": "The `customElement` option tells the compiler to wrap the component as a Web Component registered under that tag name.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 909,
    "type": "practical",
    "question": "A parent passes a snippet prop explicitly. What renders inside `Wrap`?\n\n```svelte\n<!-- Parent -->\n{#snippet footer()}<small>bye</small>{/snippet}\n<WrapTODO {footer} />\n<!-- Wrap -->\n<script>let { footer } = $props();</script><div>{@render footer()}</div>\n```",
    "options": [
      "`<small>bye</small>` rendered where Wrap calls it",
      "The literal text 'bye' unstyled",
      "Nothing — snippets cannot be props",
      "An error: footer is not a component"
    ],
    "correctIndex": 0,
    "explanation": "Snippet values are first-class props; Wrap renders the parent-defined snippet at its chosen location.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "components",
      "snippets"
    ]
  },
  {
    "id": 910,
    "type": "practical",
    "question": "Reordering blocks in this file errors only if...\n\n```svelte\n<style>p{color:blue}</style>\n<p>text</p>\n<script>let x = 1;</script>\n```",
    "options": [
      "Script must be first",
      "Never — block order is free, this compiles and renders blue 'text'",
      "Style must be last",
      "Markup must come first"
    ],
    "correctIndex": 1,
    "explanation": "The compiler recognises top-level regions in any order; script-after-markup still initialises before render in the compiled output.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 911,
    "type": "practical",
    "question": "What does this paragraph contain at runtime?\n\n```svelte\n<script>let html = '<b>Bold</b>';</script>\n<p>{@html html}</p>\n```",
    "options": [
      "The literal text `<b>Bold</b>`",
      "The text 'undefined'",
      "Bold rendered text (tags parsed as HTML)",
      "An escaped `&lt;b&gt;` string"
    ],
    "correctIndex": 2,
    "explanation": "`{@html}` inserts the string as markup rather than text, so `<b>` creates a real bold element — trusted input only.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "Inside an each block, what does `{@const label}` make available in the snippet below?\n\n```svelte\n{#each users as u}\n  {@const label = u.name.toUpperCase()}\n  <li>{label}</li>\n{/each}\n```",
    "options": [
      "`label` for the whole component after the loop",
      "Nothing — `@const` is script-only",
      "A global constant",
      "`label` only within that iteration's block scope"
    ],
    "correctIndex": 3,
    "explanation": "`{@const}` is block-scoped, recomputed per iteration — the loop-local derived name idiom.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "What text is written for a JSON snippet shown to users?\n\n```svelte\n<p>Use {'{'} \"key\": 1 {'}'}</p>\n```",
    "options": [
      "`Use { \"key\": 1 }` with literal braces",
      "A compile error",
      "Nothing after 'Use'",
      "`Use undefined`"
    ],
    "correctIndex": 0,
    "explanation": "Brace expressions `{'{'}` emit literal braces, the standard escape when showing JSON/code braces in prose.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "Which element gets the `active` class when `tab` is 'settings'?\n\n```svelte\n<script>let tab = $state('settings');</script>\n<button class=\"tab\" class:active={tab === 'settings'}>Settings</button>\n```",
    "options": [
      "No element — class directives replace static classes",
      "The button (static 'tab' plus conditional 'active')",
      "Only if tab is truthy string 'settings' fails",
      "A compile error for mixing"
    ],
    "correctIndex": 1,
    "explanation": "`class:` toggles only its own class, composing with the static `class=\"tab\"` already present.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "styling"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "A component contributes a page title via markup. What is the correct tag?\n\n```svelte\n<svelte:head><title>Dashboard</title></svelte:head>\n<main>...</main>\n```",
    "options": [
      "It renders an invisible `<title>` inside `<main>`",
      "Head content is dropped in components",
      "This hoists `<title>` into the document head wherever the component mounts",
      "It needs `bind:` on the title"
    ],
    "correctIndex": 2,
    "explanation": "`<svelte:head>` content is relocated to the real document head by the compiler/runtime, so any mounted component can contribute head tags.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "Forwarding unknown attributes to a button: which markup achieves it?\n\n```svelte\n<script>let { label, ...rest } = $props();</script>\n<button {...rest}>{label}</button>\n```",
    "options": [
      "`bind:rest` two-way binds them",
      "`{rest}` renders the object as text",
      "Nothing — rest cannot be used in markup",
      "`{...rest}` spreads remaining props as attributes"
    ],
    "correctIndex": 3,
    "explanation": "Spread applies each rest property as an attribute/prop, the standard wrapper-component forwarding pattern.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "props"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "Data-driven tag: `kind` is 'section'. What element renders?\n\n```svelte\n<script>let { kind } = $props();</script>\n<svelte:element this={kind} class=\"box\">Hi</svelte:element>\n```",
    "options": [
      "A `<section class=\"box\">` element",
      "A `<svelte:element>` literal tag in the DOM",
      "Nothing — dynamic tags are unsupported",
      "A comment placeholder"
    ],
    "correctIndex": 0,
    "explanation": "`<svelte:element this={kind}>` creates the element whose name `kind` resolves to at runtime.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "What does this render when `maybe` is `undefined`?\n\n```svelte\n<script>let maybe;</script>\n<p>[{maybe}]</p>\n```",
    "options": [
      "`[undefined]`",
      "`[]` — nullish interpolates as empty",
      "`[null]`",
      "A runtime error"
    ],
    "correctIndex": 1,
    "explanation": "Nullish expression values produce an empty text node between the brackets.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "```\n{@debug pair}\n```\n\nis added under a counter. When does the console log update?",
    "options": [
      "Once at compile time",
      "On every click anywhere",
      "Whenever the component updates while `pair` changes (dev only, stripped in prod)",
      "Never — debug tags are inert"
    ],
    "correctIndex": 2,
    "explanation": "`{@debug}` logs named values on updates in development builds and is removed for production.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "devtools"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "A comment\n\n```\n<!-- draft -->\n```\n\nin markup: what ships to the browser?",
    "options": [
      "The comment is preserved verbatim always",
      "It becomes a text node 'draft'",
      "It breaks the parser",
      "The compiler drops HTML comments by default (unless preserved by options)"
    ],
    "correctIndex": 3,
    "explanation": "Markup comments are consumed by the parser and not emitted by default, keeping production HTML clean.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "compiler"
    ]
  },
  {
    "id": 921,
    "type": "practical",
    "question": "What renders after the button is clicked once?\n\n```svelte\n<script>\n  let n = $state(1);\n  let doubled = $derived(n * 2);\n</script>\n<button onclick={() => n++}>inc</button>\n<p>{n}/{doubled}</p>\n```",
    "options": [
      "`2/4` — derived recomputes lazily for the paragraph effect",
      "`1/2` — derived is computed once at creation only",
      "`2/2`",
      "Doubled shows 'undefined'"
    ],
    "correctIndex": 0,
    "explanation": "The paragraph effect reads both signals after the click; `n` is 2 and the dirty derived recomputes to 4 on read.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 922,
    "type": "practical",
    "question": "Inside an effect, `untrack()` wraps a read of `theme`. What happens when only `theme` changes?\n\n```svelte\n<script>\n  let theme = $state('light'); let clicks = $state(0);\n  $effect(() => { clicks; untrack(() => theme); log(theme); });\n</script>\n```",
    "options": [
      "Effect re-runs (theme is tracked implicitly)",
      "Effect does NOT re-run for theme alone — the untracked read subscribes nothing",
      "Effect never runs again at all",
      "Theme becomes non-reactive globally"
    ],
    "correctIndex": 1,
    "explanation": "`untrack` peeks at theme's current value without registering a dependency, so only `clicks` (tracked) can retrigger.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "A `$state` array is mutated with `push`. Which output updates reactively?\n\n```svelte\n<script>let items = $state(['a']);</script>\n<button onclick={() => items.push('b')}>add</button>\n{#each items as i}<span>{i}</span>{/each}\n```",
    "options": [
      "Neither span exists until reassign",
      "Only after navigation",
      "A second span 'b' appears (proxied array notifies length/index readers)",
      "The each block errors on push"
    ],
    "correctIndex": 2,
    "explanation": "The `$state` proxy tracks length/indices, so push notifies the each block's effect which appends the new row.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "Diamond dependency check: what does the paragraph show after `a` becomes 10?\n\n```svelte\n<script>\n  let a = $state(1);\n  let b = $derived(a + 1);\n  let c = $derived(a * 10);\n  let d = $derived(b + c);\n</script>\n<button onclick={() => a = 10}>go</button><p>{d}</p>\n```",
    "options": [
      "`12` (one stale branch: 11 + 1)",
      "`101`",
      "`11`",
      "`111` (b=11, c=100, settled consistently)"
    ],
    "correctIndex": 3,
    "explanation": "Push-pull signals settle the whole graph before effects run: b and c both reflect a=10, so d is 11+100=111 with no glitch state.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 925,
    "type": "practical",
    "question": "Calling `flushSync(() => count++)` then immediately reading the DOM paragraph gives:\n\n```svelte\n<script>let count = $state(0);</script>\n<button onclick={() => { flushSync(() => count++); seen = para.textContent; }}>x</button>\n<p bind:this={para}>{count}</p>\n```",
    "options": [
      "The new value '1' — flushSync forced effects/DOM before returning",
      "The old value '0' (flush is async)",
      "An error: flushSync is server-only",
      "`seen` stays undefined"
    ],
    "correctIndex": 0,
    "explanation": "`flushSync` drains pending effects synchronously, so subsequent DOM reads observe the post-update text.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "An effect logs only on mount despite `price` changing in markup reads. Why?\n\n```svelte\n<script>\n  let price = $state(5);\n  $effect(() => { console.log(untrack(() => price)); });\n</script>\n<button onclick={() => price++}>up</button><p>{price}</p>\n```",
    "options": [
      "Effects cannot read $state",
      "The only read is inside `untrack`, so the effect subscribes to nothing and runs once",
      "Price is not reactive inside effects",
      "Console.log is stripped"
    ],
    "correctIndex": 1,
    "explanation": "With no tracked reads, the effect has zero dependencies: it runs its initial post-mount pass and never again.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "A derived is read in two effects after one change. How many times does its function run?\n\n```svelte\n<script>\n  let n = $state(2);\n  let expensive = $derived.by(() => { runs++; return n * 100; });\n</script>\n```",
    "options": [
      "Once per effect reader",
      "Never — deriveds are lazy forever",
      "Once per run cycle (cached), not once per reader",
      "Once per render of the whole app"
    ],
    "correctIndex": 2,
    "explanation": "Memoised per dirty cycle: the first reader recomputes and caches; the second reader reuses it until a dependency changes.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "Legacy `$:` version of 'double display': what shows after `n` becomes 5?\n\n```svelte\n<script>\n  let n = 1;\n  $: doubled = n * 2;\n</script>\n<button onclick={() => n = 5}>set</button><p>{doubled}</p>\n```",
    "options": [
      "`2` — legacy labels run once",
      "`undefined` in legacy mode",
      "A compile error mixing modes",
      "`10` — reactive statement re-runs before update when n is reassigned"
    ],
    "correctIndex": 3,
    "explanation": "Assignment to `n` triggers the `$:` statement before the update pass, so markup sees doubled=10.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "Same legacy component but the handler mutates instead of reassigning:\n\n```\nonclick={() => obj.x++}\n```\n\nwith plain `let obj = {x:1}` and `$: doubled = obj.x*2`. What happens?",
    "options": [
      "Nothing updates — legacy reactivity is assignment-based; `obj` never reassigned",
      "Doubled updates to 4 (legacy proxies objects)",
      "It throws at compile time",
      "Doubled updates after a tick"
    ],
    "correctIndex": 0,
    "explanation": "Without reassignment the compiler's invalidation never fires; legacy code must reassign (`obj = {...obj}`) — unlike `$state` proxies.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "Inside a handler, reading `$state` directly in a `console.log` after +1: what value is logged?\n\n```svelte\n<script>let n = $state(0);</script>\n<button onclick={() => { n++; console.log(n); }}>x</button>\n```",
    "options": [
      "Always the previous value (state updates async view only)",
      "`1` — the variable itself is updated synchronously; only DOM effects are scheduled",
      "undefined outside effects",
      "A stale snapshot from mount"
    ],
    "correctIndex": 1,
    "explanation": "Writes update the signal value immediately; scheduling affects DOM effects, not the variable's readable current value.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 931,
    "type": "practical",
    "question": "This legacy block runs when?\n\n```svelte\n<script>\n  let count = 0;\n  $: console.log('count is', count);\n</script>\n<button on:click={() => count++}>+</button>\n```",
    "options": [
      "Only at mount",
      "Never — console is stripped",
      "At mount and before every update after `count` is reassigned",
      "Only during SSR"
    ],
    "correctIndex": 2,
    "explanation": "Reactive statements run initially and whenever a referenced reactive variable is reassigned, before the DOM update.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "After clicking twice, the paragraph shows:\n\n```svelte\n<script>\n  let items = [1];\n  $: doubled = items.map(i => i * 2);\n</script>\n<button on:click={() => items.push(2)}>add</button>\n<p>{doubled}</p>\n```",
    "options": [
      "`[2,4]` — push is tracked",
      "An error",
      "`undefined`",
      "`[2]` — mutation does not trigger legacy reactivity"
    ],
    "correctIndex": 3,
    "explanation": "`items` is never reassigned, so the `$:` block never re-runs; fixing requires `items = [...items, 2]` (or migration to `$state`).",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "state-runes"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "Migrating the block below to runes, which is the correct equivalent for a pure derived value?\n\n```svelte\n<script>\n  let price = $state(10); let qty = $state(3);\n  $: total = price * qty;\n</script>\n```",
    "options": [
      "`let total = $derived(price * qty)`",
      "`$effect(() => { total = price * qty; })`",
      "`let total = $state(price * qty)`",
      "`$: total = price * qty` unchanged"
    ],
    "correctIndex": 0,
    "explanation": "Pure computations belong in `$derived`; `$state(initial)` would freeze the first product, and effect-copies add cycles.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactive-statements",
      "derived-runes"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "A legacy `$:` block reads `window.innerWidth`. During SSR it will:\n\n```svelte\n<script>\n  $: w = typeof window !== 'undefined' ? window.innerWidth : 0;\n</script>\n```",
    "options": [
      "Crash because `$:` never runs on server",
      "Run during server render with the guard yielding 0, then update on client resize handlers",
      "Access `window` automatically polyfilled",
      "Strip the block entirely"
    ],
    "correctIndex": 1,
    "explanation": "The guard is exactly the SSR survival pattern: `$:` executes during initial server render too, so browser globals must be guarded.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "server-side-rendering"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "Order check: legacy derived `full` used in markup. After `first` changes, what is `full` when the paragraph effect runs?",
    "options": [
      "Stale (previous first name)",
      "Undefined until next tick",
      "Fresh — `$:` statements run before the DOM update pass",
      "Depends on declaration order panic"
    ],
    "correctIndex": 2,
    "explanation": "Reactive statements are ordered before rendering, which is their contract: derived values are correct when markup/effects read them.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "This `$:` block's trigger set includes which variables?\n\n```svelte\n<script>\n  let a = 1; let b = 2; let c = 3;\n  $: doubled = a * 2;\n</script>\n```\n(clicking reassigns `b` or `c` only)",
    "options": [
      "`a`, `b`, and `c` (all component vars)",
      "`doubled` itself",
      "None — labels need arrays",
      "Only `a` — reads define dependencies"
    ],
    "correctIndex": 3,
    "explanation": "Referenced reactive reads (`a`) are the triggers; unrelated reassignments do not re-run the block.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "Converting a legacy logging `$:` to runes — correct form:\n\n```svelte\n<script>\n  let name = $state('Ada');\n  // was: $: console.log(name);\n</script>\n```",
    "options": [
      "`$effect(() => { console.log(name); })`",
      "`let logged = $derived(console.log(name))`",
      "`$state(() => console.log(name))`",
      "Keep `$:` — logging needs legacy"
    ],
    "correctIndex": 0,
    "explanation": "Side effects (logging) go in `$effect`, which re-runs tracking `name`; `$derived` is for pure values.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactive-statements",
      "effect-runes"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "A component mixes\n\n```\nlet x = $state(0)\n```\n\nwith a `$:` label. What is true?",
    "options": [
      "Both systems work together in one component",
      "Using a rune puts the component in runes mode — plain `let` is not reactive and `$:` is not the model",
      "The `$:` wins and runes are ignored",
      "It compiles to legacy with warnings only"
    ],
    "correctIndex": 1,
    "explanation": "Mode is per component: any rune usage opts into runes semantics wholesale.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "Legacy guard pattern: stop a `$:` side effect from running on first render. Which snippet is idiomatic?\n\n```svelte\n<script>\n  let started = false;\n  $: if (started) { /* run */ }\n</script>\n```",
    "options": [
      "Delete the `$:` label",
      "Move it into markup",
      "Wrap the body in `if (started)` and set `started`/value appropriately",
      "Use `untrack`"
    ],
    "correctIndex": 2,
    "explanation": "Since reactive statements run at initialisation too, a started-flag (or first-run skip variable) is the standard guard for mount-only effects.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "lifecycle"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "After `user = { name: 'Grace' }` reassignment in legacy mode,\n\n```\n$: greeting = 'Hi ' + user.name\n```\n\nyields:",
    "options": [
      "`Hi <old>` forever (objects by value)",
      "Compile error: nested mutation",
      "Empty string",
      "`Hi Grace` at next update (reassignment triggers)"
    ],
    "correctIndex": 3,
    "explanation": "Reassignment invalidates `user`, re-running the block before update with the new object's name.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 941,
    "type": "practical",
    "question": "Parent passes no `label`. What renders?\n\n```svelte\n<!-- Child -->\n<script>let { label = 'Save' } = $props();</script>\n<button>{label}</button>\n<!-- Parent: <Child/> -->\n```",
    "options": [
      "A button reading 'Save' (default for undefined prop)",
      "An empty button",
      "'undefined'",
      "A compile error"
    ],
    "correctIndex": 0,
    "explanation": "Destructuring defaults apply when the prop is omitted/undefined, giving the button its fallback text.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "Why does the parent's `bind:count` fail to compile here?\n\n```svelte\n<!-- Child -->\n<script>let { count } = $props();</script>\n<!-- Parent: <Child bind:count={n}/> -->\n```",
    "options": [
      "Parents cannot bind numbers",
      "`count` is not declared `$bindable()`, so child-to-parent writes are disallowed",
      "Bind needs `$state` in parent first",
      "Syntax should be `bind-count`"
    ],
    "correctIndex": 1,
    "explanation": "Two-way binding is opt-in on the child side via `$bindable()`; without it `bind:` is a compile error by design.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "With `let { title: heading } = $props()`, parent updates `title` from 'A' to 'B'. The child heading shows:",
    "options": [
      "'A' forever (rename copies once)",
      "An empty heading",
      "'B' — destructured props stay reactive via getters",
      "Both A and B"
    ],
    "correctIndex": 2,
    "explanation": "Renaming is just a local alias; the underlying prop accessor remains live, so new values flow through.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 944,
    "type": "practical",
    "question": "Wrapper forwarding: which child receives `data-testid` passed to the wrapper?\n\n```svelte\n<script>let { label, ...rest } = $props();</script>\n<button {...rest}>{label}</button>\n<!-- <Wrap label=\"Go\" data-testid=\"go-btn\"/> -->\n```",
    "options": [
      "Nobody — extra attrs are dropped",
      "The wrapper's root text node",
      "A compile error for unknown prop",
      "The inner `<button>` gets `data-testid=\"go-btn\"` via rest spread"
    ],
    "correctIndex": 3,
    "explanation": "`...rest` collects undeclared props and spread applies them as attributes to the button.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "template-syntax"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "Child increments its non-bindable prop locally. Parent value after click:\n\n```svelte\n<!-- Child -->\n<script>let { count } = $props();</script>\n<button onclick={() => count++}>{count}</button>\n<!-- Parent: n = 5, <Child count={n}/> -->\n```",
    "options": [
      "Parent stays 5; only child's local copy shows 6 until parent passes a new value",
      "Parent `n` becomes 6 automatically",
      "Compile error: props are const",
      "Child and parent both reset to 0"
    ],
    "correctIndex": 0,
    "explanation": "Non-bindable props are one-way: local reassignment affects only the child's variable, overwritten on next parent render with a changed prop.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "Typed props: which declaration makes `count=\"many\"` a type error in the parent?\n\n```svelte\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n```",
    "options": [
      "None — runtime coerces strings",
      "This one: language tools check parent attributes against Props (string ≠ number)",
      "Only with JSDoc",
      "Props are never checked cross-file"
    ],
    "correctIndex": 1,
    "explanation": "The Props interface is the contract the language tools enforce at every usage site.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "Parent omits a no-default typed required prop. Runtime behaviour:",
    "options": [
      "Throws at mount",
      "Defaults to empty string",
      "Prop reads `undefined`; TS flags the call site, runtime does not throw",
      "Component is skipped"
    ],
    "correctIndex": 2,
    "explanation": "Required-ness is a type-level contract; absent at runtime it is simply `undefined` (and markup renders empty).",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "Callback prop wiring: which parent code correctly handles the child's save?\n\n```svelte\n<!-- Child: let { onsave } = $props(); ... onsave(data) -->\n```",
    "options": [
      "`<Child on:save={save} />` only (runes removed it)",
      "`<Child bind:onsave={save} />`",
      "`<Child save={save} />` (name must match) ",
      "`<Child onsave={(d) => save(d)} />`"
    ],
    "correctIndex": 3,
    "explanation": "Callback props are ordinary function props: parent supplies `onsave`, child invokes it — the `on*` naming is convention, not directive syntax.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "A `$bindable` prop with default: parent omits it and later sets it programmatically. Child sees:",
    "options": [
      "Default initially, then the parent's new value when passed (bindable is still a normal prop inbound)",
      "Error on omission",
      "Nothing until user edits it",
      "The default forever"
    ],
    "correctIndex": 0,
    "explanation": "`$bindable()` only adds write-back permission; inbound flow/defaults behave like any prop.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "Rest props reactivity: parent changes `theme` which child only forwards via `...rest` to a div. The div's `data-theme`:",
    "options": [
      "Stays at mount value (rest is a snapshot)",
      "Updates — rest object stays reactive through its getters",
      "Becomes undefined",
      "Requires `$bindable`"
    ],
    "correctIndex": 1,
    "explanation": "Undestructured rest remains a live props view, so forwarded attributes track parent changes.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "Clicking the inner span bubbles to the outer div. What logs?\n\n```svelte\n<div onclick={() => console.log('outer')}>\n  <span onclick={(e) => { console.log('inner'); }} x>hi</span>\n</div>\n```",
    "options": [
      "Only 'inner'",
      "'outer' then 'inner'",
      "'inner' then 'outer' (bubbling, unless stopped)",
      "Neither — nested handlers conflict"
    ],
    "correctIndex": 2,
    "explanation": "DOM bubbling runs target handlers first, then ancestors — Svelte passes the native event through, so `e.stopPropagation()` is the way to halt it.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "Same markup with `e.stopPropagation()` added in the inner handler. Clicking span logs:",
    "options": [
      "'inner', 'outer'",
      "Only 'outer'",
      "Nothing",
      "Only 'inner'"
    ],
    "correctIndex": 3,
    "explanation": "Stopping propagation prevents ancestor handlers for the same event from running after the target handler.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "Enter key in this input triggers submit logic. What completes it?\n\n```svelte\n<input\n  onkeydown={(e) => { if (e.key === 'Enter') submit(); }}\n  placeholder=\"Name\" />\n```",
    "options": [
      "It already works — native KeyboardEvent in the handler",
      "Needs a keypress library",
      "`e.key` is always 'Enter' for inputs",
      "Must use `on:key` directive"
    ],
    "correctIndex": 0,
    "explanation": "Keyboard events arrive natively with `e.key`; Enter-guard in the handler is the complete pattern.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "accessibility"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "Reading the clicked list item's dataset in a delegated handler:\n\n```svelte\n<ul onclick={(e) => open(e.currentTarget.dataset.id)}>\n  <li data-id=\"42\">Answer</li>\n</ul>\n```\n(clicking the `<li>`)",
    "options": [
      "Logs id of the `<ul>` (currentTarget is the handler host)",
      "`e.currentTarget` is the `<ul>`, so you need `e.target` (the li) for 42",
      "Dataset is unavailable on delegated events",
      "It errors: currentTarget is null in Svelte"
    ],
    "correctIndex": 1,
    "explanation": "`currentTarget` is where the handler is attached (the ul), while `target` is the actual clicked li carrying `data-id`.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "Legacy child dispatch migrated to runes: which parent/child pair is correct?",
    "options": [
      "Child: `createEventDispatcher`; parent: `on:save`",
      "Child sets `window.dispatchEvent`; parent listens globally",
      "Child prop `onsave` called with data; parent passes `onsave={(d) => ...}`",
      "Parent reads child via `bind:this` and polls"
    ],
    "correctIndex": 2,
    "explanation": "Runes idiom is callback props named `on*`, replacing dispatcher helpers with typed function props.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "props"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "A button inside a form with `onclick` handler that should NOT submit: which addition prevents submission?",
    "options": [
      "`preventDefault` modifier syntax `|preventDefault` in runes mode",
      "Nothing — onclick always cancels submit",
      "Wrap it in a `<div>`",
      "`type=\"button\"` on the button (default type in forms is submit)"
    ],
    "correctIndex": 3,
    "explanation": "Buttons default to `type=\"submit\"` inside forms; explicit `type=\"button\"` (or preventDefault in handler) stops the submission.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "Two handlers needed on one click. Which composition is valid Svelte 5?",
    "options": [
      "One handler calling both: `onclick={() => { a(); b(); }}`, or spreading a props object containing handlers",
      "`onclick={a} onclick={b}` (compiler merges)",
      "Legacy `on:click|once` chains",
      "Impossible — use addEventListener"
    ],
    "correctIndex": 0,
    "explanation": "A single `on*` attribute holds one function; composing is done inside it or via spread handler objects.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "A global keydown listener added in an `$effect` with cleanup — correct pattern:\n\n```svelte\n$effect(() => {\n  const h = (e) => { if (e.key === 'Escape') close(); };\n  window.addEventListener('keydown', h);\n  return () => window.removeEventListener('keydown', h);\n});\n```",
    "options": [
      "Leaks: removeEventListener needs the same reference (it has it)",
      "Works — cleanup removes the listener on re-run/unmount",
      "Cleanup runs never",
      "Effects cannot touch window"
    ],
    "correctIndex": 1,
    "explanation": "Same-reference removal in the effect's returned teardown is the correct imperative-listener lifecycle.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "events",
      "effect-runes"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "Shift-click detection in a row handler: which property distinguishes it?",
    "options": [
      "`e.detail.shift`",
      "A Svelte `|shift` modifier",
      "`e.shiftKey === true` on the native MouseEvent",
      "CSS `:shift`"
    ],
    "correctIndex": 2,
    "explanation": "Modifier keys are standard MouseEvent properties (`shiftKey`, `ctrlKey`, `altKey`, `metaKey`) available in the native handler event.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "After unmounting a list, clicking where a row was (now a different element) does not fire the old row handler because:",
    "options": [
      "Handlers persist on detached nodes and fire anyway",
      "The browser deletes inline handlers only",
      "Handlers need manual removal in onDestroy",
      "Svelte tears down listeners (delegated/direct) with the element's effects"
    ],
    "correctIndex": 3,
    "explanation": "Template-attached listeners are owned by the runtime's effect teardown — no manual DOM listener bookkeeping.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "lifecycle"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "Type 'Grace' then clear the input programmatically (`name = ''` in a button). The field shows:\n\n```svelte\n<script>let name = $state('Ada');</script>\n<input bind:value={name} />\n<button onclick={() => name = ''}>clear</button>\n```",
    "options": [
      "Empty — two-way binding syncs programmatic writes into the control",
      "'Grace' stuck in the field",
      "Only updates after remount",
      "Typed text overwritten by 'Ada'"
    ],
    "correctIndex": 0,
    "explanation": "`bind:value` flows both ways: user typing writes `name`, and assigning `name` writes the input's value.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "Checkbox group with `bind:group={sizes}`, values 'S'/'M'/'L'. Checking M then S makes `sizes` equal:",
    "options": [
      "`'M'` (last checked only)",
      "An array containing 'M' and 'S' in check order (group toggles array membership)",
      "Always `['S','M','L']` sorted",
      "`null`"
    ],
    "correctIndex": 1,
    "explanation": "Checkbox groups maintain an array of checked values; radios with the same binding instead hold a single value.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "Radio group\n\n```\nbind:group={plan}\n```\n\noptions basic/pro/team. Clicking 'team' sets `plan` to:",
    "options": [
      "`['team']` array",
      "The radio's DOM node",
      "`'team'` (single selected value)",
      "Nothing until submit"
    ],
    "correctIndex": 2,
    "explanation": "Radios share one value through the group binding — checking one sets it, unchecking others implicitly.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "Number input coercion: typing `42` into\n\n```\n<input type=\"number\" bind:value={qty}>\n```\n\nmakes `qty`:",
    "options": [
      "String '42'",
      "NaN always",
      "Undefined until blur",
      "Number `42` (binding coerces by input type)"
    ],
    "correctIndex": 3,
    "explanation": "Number/range bindings coerce the string to a number, so arithmetic in templates/handlers works without manual parsing.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "Measuring a resizable div: `bind:clientWidth` updates when:",
    "options": [
      "The element's width changes (ResizeObserver-backed, read-only)",
      "Only on window resize events you add manually",
      "Never — dimensions are static",
      "You assign to it"
    ],
    "correctIndex": 0,
    "explanation": "Dimension bindings are runtime-maintained read-only measurements, current whenever layout changes the box.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "performance"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "Focusing an input on mount via binding:\n\n```svelte\n<script>let el;</script>\n<input bind:this={el} />\n```\ncorrect imperative completion is:",
    "options": [
      "`el.focus()` called during initial script top-level (DOM not ready)",
      "`onMount(() => el.focus())` or an action/effect after mount",
      "`el.focus` referenced in markup expression",
      "Impossible — bind:this is read-only"
    ],
    "correctIndex": 1,
    "explanation": "`bind:this` assigns after the element exists; focus must wait for mount (onMount/$effect/action), when `el` is the real input.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "Select binding with object options: which marks the right `<option>` selected?\n\n```svelte\n<script>let picked = $state(options[1]);</script>\n<select bind:value={picked}>\n  {#each options as o}<option value={o}>{o.label}</option>{/each}\n</select>\n```",
    "options": [
      "None — objects can't be option values",
      "Needs `selected={o === picked}` additionally",
      "`value={o}` passes the object itself; equality picks the same reference",
      "Only string values bind"
    ],
    "correctIndex": 2,
    "explanation": "Option values can be any JS value; the select matches by identity, so object identity round-trips correctly.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "File input: user picks two files. `bind:files` yields:",
    "options": [
      "An array of File objects",
      "A single File",
      "`null` until submit",
      "A `FileList` (indexable, `.length`, iterable) — not writable to set paths"
    ],
    "correctIndex": 3,
    "explanation": "The browser exposes selections as a read-only FileList; iterate/copy it if you need an array.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "Binding a nested `$state` field from a child input: parent\n\n```\n<input bind:value={user.name}>\n```\n\ntyping updates:",
    "options": [
      "Both the input and every reader of `user.name` (binding writes through the proxy)",
      "Only the input's internal value",
      "Nothing — nested paths cannot bind",
      "A copy, parent unchanged"
    ],
    "correctIndex": 0,
    "explanation": "The binding assigns via the reactive proxy path, so `user.name` dependents update just like a top-level variable.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "```\n<details bind:open={isOpen}>\n```\n\nplus a button toggling `isOpen`: clicking the summary toggles and syncs because:",
    "options": [
      "You must call `details.open = !isOpen` manually",
      "`open` is a bindable DOM property for details elements",
      "Summary clicks are stopPropagation'd",
      "Bindings only work on inputs"
    ],
    "correctIndex": 1,
    "explanation": "`bind:open` links the details element's open state both ways, like form-control bindings.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "Conditional chain: `state` is 'loading'. What renders?\n\n```svelte\n{#if state === 'error'}<p>Oops</p>\n{:else if state === 'loading'}<p>Wait…</p>\n{:else}<p>Done</p>{/if}\n```",
    "options": [
      "'Oops'",
      "'Done'",
      "'Wait…' (else-if branch, first truthy wins)",
      "All three stacked"
    ],
    "correctIndex": 2,
    "explanation": "Branches evaluate in order; 'loading' matches the else-if, and only that branch's DOM exists.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "A text input inside\n\n```\n{#if show}\n```\n\nloses its typed value when `show` toggles false→true. Why, and what preserves it?",
    "options": [
      "Inputs always persist — bug elsewhere",
      "Svelte clears inputs on toggle",
      "Bind:this needed",
      "The branch unmounts (DOM destroyed); keep value in `$state` above the if, or keep it mounted with CSS hiding"
    ],
    "correctIndex": 3,
    "explanation": "False branches destroy their subtree including uncontrolled DOM state; hoisting the value to component `$state` (bind:value) survives remounts.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "bindings"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "```\n{#key userId}\n```\n\nwraps an editor. User switches account (userId changes). The editor:",
    "options": [
      "Remounts fresh (old subtree destroyed, new instance created)",
      "Keeps draft state, updates userId prop",
      "Hides until next render",
      "Errors: keys are list-only"
    ],
    "correctIndex": 0,
    "explanation": "`{#key}` recreates its subtree on key change, resetting internal state — the remount-per-id idiom.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "Empty-string guard:\n\n```\n{#if query}\n```\n\nwith `query = ''` after clearing search renders:",
    "options": [
      "The truthy branch (string exists)",
      "The else branch/nothing — '' is falsy",
      "An error",
      "Both branches"
    ],
    "correctIndex": 1,
    "explanation": "JavaScript truthiness applies: the empty string selects the else path, the classic 'show results only when searching' pattern.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "Await block states: promise pending → resolved value 7 → rejected scenario. Correct markup?\n\n```svelte\n{#await load()}\n  <p>Loading…</p>\n{:then n}<p>Got {n}</p>\n{:catch e}<p>Failed: {e.message}</p>\n{/await}\n```",
    "options": [
      "Catch must come before then",
      "`{#await}` needs `bind:`",
      "This is correct: pending, then, catch branches in order",
      "Promises cannot be awaited in markup"
    ],
    "correctIndex": 2,
    "explanation": "Await blocks sequence pending → then(value) / catch(error) exactly as written.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "A modal that must keep a playing `<video>` paused-but-mounted uses which technique instead of `{#if}`?",
    "options": [
      "`{#key}` per toggle",
      "`{#if}` — video state survives anyway",
      "Remove via bind:this.remove()",
      "Keep mounted, toggle `hidden`/class (and pause playback explicitly)"
    ],
    "correctIndex": 3,
    "explanation": "DOM destruction is the point of `{#if}`; media elements that must retain position/state stay mounted and are visually hidden/paused.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "performance"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "Nested scope: inside `{#each items as item}`,\n\n```\n{#if item.done}\n```\n\nworks because:",
    "options": [
      "Nested blocks inherit the enclosing lexical scope (item is in scope)",
      "Each blocks share globals",
      "You must redeclare item",
      "Conditionals reset scope"
    ],
    "correctIndex": 0,
    "explanation": "Block nesting inherits scope, so the iteration variable reads naturally inside deeper blocks.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "loops"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "```\n{@const isBig = total > 100}\n```\n\nplaced at the top of an `{#if}` branch — where is `isBig` visible?",
    "options": [
      "Whole component",
      "Only inside that branch's scope (and nested blocks)",
      "Only until first update",
      "In sibling branches too"
    ],
    "correctIndex": 1,
    "explanation": "Consts are block-scoped; declare in the common ancestor if multiple branches need it.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "Tab panel with a heavy editor that should reset on tab switch: use `{#if}` because:",
    "options": [
      "Editors require conditionals",
      "CSS hiding forbids editors",
      "Inactive branch destruction stops its effects/timers and discards its state, recreating fresh next visit",
      "Tabs need key remounts"
    ],
    "correctIndex": 2,
    "explanation": "Destruction semantics (cleanup + fresh state) are usually what tab panels want; switch to CSS hiding only when preservation is required.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "Condition on a `$derived` flag:\n\n```\n{#if canSubmit}\n```\n\nwhere `canSubmit = $derived(formValid && dirty)`. Clearing dirty makes the button area:",
    "options": [
      "Stay until manually toggled",
      "Error: deriveds can't drive blocks",
      "Render both branches",
      "Disappear next update — derived dirties the if's effect"
    ],
    "correctIndex": 3,
    "explanation": "The if block's condition is an effect reading the derived; invalidation re-runs it and swaps branches.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "derived-runes"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "Reordering `[a,b,c]` to `[c,a,b]` with keys `(item.id)`: DOM rows:",
    "options": [
      "Moved: existing nodes (and their state/focus) travel with their items",
      "All recreated in place (patched by position)",
      "Deleted and re-rendered from scratch",
      "Sorted alphabetically regardless"
    ],
    "correctIndex": 0,
    "explanation": "Keyed reconciliation matches by id, so reorder is node moves — preserving per-row state like open editors and transitions.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "Same reorder WITHOUT keys, rows hold `$state` text inputs (uncontrolled values). Result:",
    "options": [
      "Inputs follow their data to new positions",
      "Inputs keep position values — data now renders at wrong rows (state stuck to index)",
      "Compile error",
      "Inputs clear on reorder"
    ],
    "correctIndex": 1,
    "explanation": "Unkeyed matching is positional: DOM/state stay put while new data patches in, misassociating row state with items.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "state-runes"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "Index usage: numbering rows 1..n in markup is done by:",
    "options": [
      "`$index` magic variable",
      "A global counter incremented in markup",
      "`{#each items as item, i}` then `{i + 1}`",
      "Array.prototype.indexOf in text"
    ],
    "correctIndex": 2,
    "explanation": "The second header variable binds the zero-based index for the current iteration's scope.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "Empty collection handling:\n\n```\n{#each tags as t}...{:else}<em>No tags</em>{/each}\n```\n\nwith `tags=[]` renders:",
    "options": [
      "Nothing",
      "An error",
      "One empty row",
      "No tags (else branch for empty collections)"
    ],
    "correctIndex": 3,
    "explanation": "Each blocks support an else branch rendered when the collection is empty — the empty-state hook.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "Iterating a Set of ids directly:\n\n```\n{#each new Set(ids) as id}\n```\n\n— valid?",
    "options": [
      "Yes — any iterable works (Sets, generators, strings)",
      "No — each requires arrays",
      "Only with Object.entries",
      "Only after Array.from in script"
    ],
    "correctIndex": 0,
    "explanation": "Each accepts iterables natively; plain objects are the exception needing entries conversion.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "Duplicate keys `(item)` where two items are equal strings 'x':",
    "options": [
      "Works fine, deduplicates",
      "Ambiguous matching — avoid; keys must be unique per block",
      "Compiler auto-numbers them",
      "Runtime sorts them"
    ],
    "correctIndex": 1,
    "explanation": "Non-unique keys break identity matching; use a unique id field for row identity.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "performance"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "Filtered list from a derived: in the snippet below, what happens when an item's `done` flips?\n\n```svelte\nlet filtered = $derived(items.filter(i => i.done));\n{#each filtered as item (item.id)}<li>{item.label}</li>{/each}\n```",
    "options": [
      "Compile error: deriveds can't be iterated",
      "Nothing until items is reassigned manually",
      "The row leaves the list — the derived array changes and the keyed block diffs it",
      "Needs bind:this on the ul"
    ],
    "correctIndex": 2,
    "explanation": "Any reactive expression can be the collection; the flipped item drops out of `filtered`, dirtying the derived and re-running the keyed block.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "derived-runes"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "Enter/leave animations on rows removed from a keyed list work because:",
    "options": [
      "CSS handles removals",
      "Transitions are global",
      "Keys disable outros",
      "Keyed identity tells the runtime which row left, so its outro transition plays before removal"
    ],
    "correctIndex": 3,
    "explanation": "Identity-based diffing knows exactly which node exited, enabling per-row outro animations.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "transitions"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "Referencing the loop variable after `{/each}`:",
    "options": [
      "Compile error — item/index are block-scoped to the each body",
      "Works (block vars leak)",
      "Works only for the last item",
      "Needs `bind:`"
    ],
    "correctIndex": 0,
    "explanation": "Iteration variables live only inside the block; accumulate results in outer state if needed afterwards.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "Object list to rows: converting `{a:1,b:2}` for each: correct collection is:",
    "options": [
      "`{#each obj as v}` directly",
      "`{#each Object.entries(obj) as [k,v]}` destructuring pairs",
      "`{#each obj.keys()}` (undefined method)",
      "Impossible without a store"
    ],
    "correctIndex": 1,
    "explanation": "Plain objects iterate via entries; destructured `[k, v]` gives key and value per row.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "Legacy layout with default slot: parent content appears where?\n\n```svelte\n<!-- Layout (legacy) -->\n<header>Top</header><main><slot /></main>\n<!-- Parent: <Layout><p>Body</p></Layout> -->\n```",
    "options": [
      "At the end of `<body>`",
      "Replacing `<header>`",
      "Inside `<main>` (the slot's position)",
      "Nowhere — slots need runes"
    ],
    "correctIndex": 2,
    "explanation": "The `<slot>` marks the projection point; parent children render exactly there inside Layout's structure.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "Named slot routing:\n\n```\n<div slot=\"footer\">\n```\n\ninside a legacy parent goes to:",
    "options": [
      "The default slot",
      "A compile error (slot attr is runes-only)",
      "Nowhere visible",
      "The child's `<slot name=\"footer\">`"
    ],
    "correctIndex": 3,
    "explanation": "The `slot` attribute on direct children targets the matching named slot in the child component.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "No children passed:\n\n```\n<slot><p>Empty</p></slot>\n```\n\nrenders:",
    "options": [
      "The fallback `<p>Empty</p>`",
      "Nothing",
      "An error",
      "The word 'slot'"
    ],
    "correctIndex": 0,
    "explanation": "Slot inner markup is fallback content shown only when the parent supplies nothing for that slot.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "Scoped slot data flow (legacy): child passes `let:item` — the parent markup can:",
    "options": [
      "Only receive static children",
      "Render each item differently using the exposed `item` value",
      "Mutate the child's internal array directly",
      "Access the child's script scope"
    ],
    "correctIndex": 1,
    "explanation": "`let:item={...}` destructures slot props into the projected content's scope — inverted rendering control.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "Rendering the same legacy `<slot/>` twice in a child duplicates:",
    "options": [
      "Nothing — second slot is dropped",
      "A compile error",
      "The projected content in both places (two subtrees)",
      "The slot's fallback only"
    ],
    "correctIndex": 2,
    "explanation": "Each slot element instantiates the projected markup at its position; two slots means two rendered copies.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "Migrating this layout to runes: the `<slot/>` becomes:",
    "options": [
      "`<svelte:component>` special tag",
      "A `bind:children` binding",
      "An `{#each}` over props",
      "A `children` snippet prop rendered with `{@render children()}`"
    ],
    "correctIndex": 3,
    "explanation": "Runes composition types children as a Snippet prop — Layout declares `children` and renders it where the slot was.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "Legacy slot inside a runes parent: what happens?",
    "options": [
      "Legacy child still projects slots; parent children markup works (interoperable at boundaries)",
      "Parent fails to compile",
      "Slots silently render empty",
      "Svelte 5 removed slots entirely"
    ],
    "correctIndex": 0,
    "explanation": "Legacy-mode components keep slot semantics; mixing modes at component boundaries is supported during migration.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "runes"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "A child renders\n\n```\n<slot name=\"header\" items={list}>\n```\n\n(legacy scoped). Parent receives items via:",
    "options": [
      "A prop named items on the child",
      "`let:items` on the projected element/block",
      "Context only",
      "It cannot — scoped data needs snippets"
    ],
    "correctIndex": 1,
    "explanation": "Legacy scoped slots pass data as slot props, destructured with `let:` in the parent's projected markup.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "Why can't a legacy slot be rendered conditionally twice-or-never like a snippet?",
    "options": [
      "It can — identical",
      "Slots are CSS-only",
      "Slots are positions, not values: you can't store/pass them or choose render count freely like first-class snippets",
      "Conditionals forbid slots"
    ],
    "correctIndex": 2,
    "explanation": "Projection points are fixed in the child's markup; snippets as values remove that rigidity.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "Children passed to a legacy component with only named slots (no default): unmatched children render:",
    "options": [
      "Into the first named slot",
      "At the top",
      "An error always",
      "Nowhere/not rendered (no default projection point)"
    ],
    "correctIndex": 3,
    "explanation": "Content without a matching slot (and no default slot) is not rendered — a common 'my markup vanished' legacy bug.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "What renders for each user?\n\n```svelte\n{#snippet row(u)}<li>{u.name}</li>{/snippet}\n<ul>{#each users as u}{@render row(u)}{/each}</ul>\n```",
    "options": [
      "One `<li>` per user with their name (snippet called per iteration)",
      "The snippet's source text once",
      "A compile error: snippets can't take args",
      "Only the first user"
    ],
    "correctIndex": 0,
    "explanation": "`{@render row(u)}` invokes the snippet function per iteration, passing the current user as its parameter.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "Optional snippet prop `header` not supplied: safe render pattern is:",
    "options": [
      "`{@render header()}` unguarded",
      "`{#if header}{@render header()}{/if}` with optional-chaining semantics",
      "It always exists (default empty snippet injected)",
      "Throw if absent"
    ],
    "correctIndex": 1,
    "explanation": "Snippet props can be undefined; guard with `{#if}` (supplying default markup in `:else` if desired).",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "Passing a row renderer to a table component: correct prop type (TS) is:",
    "options": [
      "`string`",
      "`Component` only",
      "`Snippet<[Row]>` from 'svelte'",
      "`HTMLElement`"
    ],
    "correctIndex": 2,
    "explanation": "Snippet props are typed as `Snippet<[...params]>`, checking table's `{@render row(item)}` calls.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "svelte-typescript"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "Snippet defined in a parent reads parent `$state` `query`; rendered inside child layout. Typing in parent updates the snippet because:",
    "options": [
      "Child re-compiles parent code",
      "Context syncs automatically",
      "It doesn't — snapshots at pass time only",
      "Snippets close over their defining scope's reactive values"
    ],
    "correctIndex": 3,
    "explanation": "Closure semantics: the snippet's effects track `query` where defined, regardless of where rendered.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "reactivity"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "Same snippet rendered twice under different params — DOM/state:",
    "options": [
      "Two independent subtrees with separate local state",
      "Shared single DOM node moved",
      "Compile error",
      "Second render ignored"
    ],
    "correctIndex": 0,
    "explanation": "Each `{@render}` instantiates fresh output; parameters distinguish the copies, state does not leak between them.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "Recursive tree snippet:\n\n```\n{@render node(child)}\n```\n\ninside itself works when:",
    "options": [
      "Never",
      "The snippet name is in scope in its own body and data recursion terminates (base case at leaves)",
      "Only with bind:this",
      "Only in script module"
    ],
    "correctIndex": 1,
    "explanation": "Self-reference is in scope like a recursive function; guard leaves to terminate.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "A card component accepts `children` and `footer` snippets. Parent writes:\n\n```svelte\n<Card>\n  <p>Body</p>\n  {#snippet footer()}<button>OK</button>{/snippet}\n</Card>\n```\nWhat is the `footer` prop's value?",
    "options": [
      "`undefined` — snippets in children are ignored",
      "The `<p>Body</p>` element",
      "The snippet defined in the children block, passed as named prop",
      "A compile error"
    ],
    "correctIndex": 2,
    "explanation": "Named snippet declarations inside component children become props of that component — the runes replacement for named slots.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "```\n{@render children()}\n```\n\nwhere parent passed no children and child has an else-default: result is:",
    "options": [
      "Error",
      "Empty text always — defaults need slots",
      "The string 'children'",
      "Guarded default markup (the `{#if children}` else pattern)"
    ],
    "correctIndex": 3,
    "explanation": "Optional snippet props are guarded explicitly; children absence is a normal case handled by the if/else pattern.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "Snippet parameter defaults:\n\n```\n{#snippet badge(text = 'New')}\n```\n\nrendered as `{@render badge()}` shows:",
    "options": [
      "'New' — parameter defaults apply like JS function defaults",
      "'undefined'",
      "Compile error bare call",
      "An empty badge element error"
    ],
    "correctIndex": 0,
    "explanation": "Snippet parameters support JS defaults, so omitting an argument uses the declared fallback.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "Moving a snippet definition below its `{@render}` in the same block:",
    "options": [
      "Breaks (TDZ error)",
      "Still works — snippets are hoisted within their scope",
      "Only works at top level of file",
      "Requires script module"
    ],
    "correctIndex": 1,
    "explanation": "Snippet declarations are scoped/hoisted within their containing block, so textual order relative to use does not matter there.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "Parent and child both style `p`. Parent `<p>` after child mounts:\n\n```svelte\n<!-- Child --><p>inner</p><style>p{color:red}</style>\n<!-- Parent --><p>outer</p><style>p{color:blue}</style>\n```",
    "options": [
      "Both red (last stylesheet wins globally)",
      "Both blue",
      "Inner red, outer blue (scoped selectors only match own elements)",
      "Neither — styles conflict errors"
    ],
    "correctIndex": 2,
    "explanation": "Hash-scoped selectors partition elements by owning component, so identical tag selectors coexist safely.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "Styling markup injected with `{@html}`: the scoped rule `p { ... }` in the same component:",
    "options": [
      "Applies (compiler sees runtime HTML)",
      "Applies only to first paragraph",
      "Errors at compile time hard",
      "Warns unused selector and does not match — use `:global(p)` deliberately for injected markup"
    ],
    "correctIndex": 3,
    "explanation": "Compiler-scoped selectors need statically-present elements; `@html` content is runtime-created, hence `:global` escape hatch.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "Reactive bar width via custom property:\n\n```svelte\n<script>let pct = $state(40);</script>\n<div class=\"bar\" style=\"--w:{pct}%\">x</div>\n<style>.bar{width:var(--w)}</style>\n```\nSetting pct=70 makes the div:",
    "options": [
      "70% wide — inline custom property updates reactively, scoped rule consumes var()",
      "Stay 40% (CSS variables are static)",
      "Get class '70'",
      "Lose its styles"
    ],
    "correctIndex": 0,
    "explanation": "`style=\"--w:{pct}%\"` writes a live custom property; the scoped rule reads it each style recalc.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "reactivity"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "```\nclass:selected={i === sel}\n```\n\non each row plus static `class=\"row\"`: selected row's class attribute is effectively:",
    "options": [
      "`selected` only (static replaced)",
      "`row selected` (directive toggles only its own class)",
      "`row` only",
      "Error for mixing forms"
    ],
    "correctIndex": 1,
    "explanation": "Directives compose with static classes: the named class is toggled, others untouched.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "Parent wants to theme a child via CSS variable the child reads (`color: var(--accent, black)`). Parent sets on wrapper: `<div style=\"--accent: teal\">`. Child text:",
    "options": [
      "Stays black (variables don't cross components)",
      "Errors: unknown variable",
      "Teal — custom properties inherit through the DOM tree regardless of scoping",
      "Only works with :global"
    ],
    "correctIndex": 2,
    "explanation": "CSS custom property inheritance is the sanctioned cross-component styling channel.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "A\n\n```\n:global(body) { margin: 0 }\n```\n\nrule in a component affects:",
    "options": [
      "Only this component's `<body>` (none)",
      "Nothing until imported",
      "Only during SSR",
      "The document body globally (scoping opted out for that selector)"
    ],
    "correctIndex": 3,
    "explanation": "`:global` removes the hash for that selector, so it matches document-wide elements as written.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "Unused-selector warning for `.card p` where `<p>` is inside a child component: fix is:",
    "options": [
      "Style via child's own CSS/classes or custom properties; `:global` only if truly intended",
      "Add `!important`",
      "Disable warnings globally",
      "Rename class to `#card`"
    ],
    "correctIndex": 0,
    "explanation": "Scoped selectors can't reach child-owned elements — expose styling hooks (props/classes/vars) instead of global reach-through.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "```\nstyle:opacity={dimmed ? 0.4 : 1}\n```\n\non a muted card: the directive:",
    "options": [
      "Toggles a class named opacity",
      "Sets inline opacity style property reactively from state",
      "Applies a transition automatically",
      "Only works for custom properties"
    ],
    "correctIndex": 1,
    "explanation": "`style:` directives write individual inline properties (including `--vars`) driven by expressions.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "Component never imported/rendered in the bundle: its `<style>` rules:",
    "options": [
      "Ship globally anyway",
      "Break other components' styles",
      "Are not included (styles travel with the component's chunk/code)",
      "Always inline into `<head>`"
    ],
    "correctIndex": 2,
    "explanation": "Per-component CSS is tied to component inclusion — unreferenced components contribute no CSS.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "performance"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "Media query inside scoped style targeting component elements (`@media (max-width:600px){ .box{...} }`):",
    "options": [
      "Needs :global on the media query",
      "Media queries disable scoping entirely",
      "Only works at top level",
      "Scopes normally — the selector inside is hashed as usual"
    ],
    "correctIndex": 3,
    "explanation": "At-rules compose with scoping: inner selectors get the component hash, media conditions unchanged.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "Layout composition: which parent usage fills the layout's `children` region?\n\n```svelte\n<!-- Layout: <main>{@render children()}</main> -->\n<Layout><h1>Home</h1><p>Welcome</p></Layout>\n```",
    "options": [
      "Both elements render inside `<main>` as the children snippet",
      "Only the `<h1>` (first child wins)",
      "Nothing — children must be passed explicitly",
      "A compile error for multiple roots"
    ],
    "correctIndex": 0,
    "explanation": "Inline content between component tags becomes its `children` snippet, rendered wherever the layout calls it.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "Headless logic reuse: a `useSortable` class in `.svelte.ts` is consumed by two list components via:",
    "options": [
      "Inheritance (`extends`)",
      "Importing/instantiating the reactive class and reading its `$state` fields in markup",
      "Copy-pasting its script",
      "Context defaults"
    ],
    "correctIndex": 1,
    "explanation": "Reactive modules/classes are Svelte's behaviour-composition unit — no component inheritance needed.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "runes"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "Compound Tabs: `<Tabs><Tab>...` parts coordinate via:",
    "options": [
      "Global variables",
      "Prop drilling through every Tab",
      "Context: Tabs provides selection state; Tab children consume it",
      "CSS `:has` selectors"
    ],
    "correctIndex": 2,
    "explanation": "Compound components share state down the subtree with context while keeping a declarative part-based API.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "A wrapper that only forwards props to a button and adds an icon snippet region demonstrates:",
    "options": [
      "Inheritance",
      "A store",
      "SSR",
      "Composition via props/snippets at a reuse seam"
    ],
    "correctIndex": 3,
    "explanation": "Thin wrappers earn their keep at repeated seams (a11y defaults, icon+label layout) without subclassing anything.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "props"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "Deep descendant needs `api` client; intermediates shouldn't know it. Idiomatic Svelte composition:",
    "options": [
      "Root `setContext('api', client)`; leaf `getContext('api')` at init",
      "Thread `api` prop through every layer",
      "Window global",
      "Module singleton (shared across instances/SSR)"
    ],
    "correctIndex": 0,
    "explanation": "Context is designed for this: ambient subtree data without prop drilling, scoped per tree.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "Parametrising a layout region with caller-chosen component (`icon` snippet prop): Layout renders it via:",
    "options": [
      "`<svelte:component this={icon}/>` only choice",
      "`{@render icon()}` — snippet props are renderable values",
      "Importing icon statically inside Layout",
      "Impossible without slots"
    ],
    "correctIndex": 1,
    "explanation": "First-class snippet props let layouts accept caller-defined regions and render them in place.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "Splitting a giant dashboard component: the performance rationale in Svelte is:",
    "options": [
      "Browsers cap component size",
      "Required by the compiler",
      "Finer components localise effect scopes, styles and updates; paying no virtual-DOM diff tax for small pieces",
      "Only for SSR"
    ],
    "correctIndex": 2,
    "explanation": "Granular reactivity makes small components the natural unit: updates touch only readers of changed state.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "performance"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "Children snippet reads a parent-only variable but Layout also declares same-named local —\n\n```\n{@render children()}\n```\n\nresolves the name to:",
    "options": [
      "Layout's variable (render-site scope)",
      "Error: ambiguous",
      "Global window lookup",
      "Parent's variable (definition-site closure scope)"
    ],
    "correctIndex": 3,
    "explanation": "Snippets are closures: identifiers resolve where the snippet was defined (parent), not rendered (Layout).",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "Two layouts (app shell, marketing shell) chosen by route group demonstrate:",
    "options": [
      "Composition: different wrapper components around the same page content via layouts",
      "Route inheritance",
      "CSS frameworks",
      "Store providers"
    ],
    "correctIndex": 0,
    "explanation": "Shells are just wrapper components; route groups/layouts select which composition wraps a page.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "routing"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "A component exposes imperative `focus()` for parents. Runes-era exposure is:",
    "options": [
      "`export function focus` legacy style only",
      "Exported functions/getters on the component instance (via bind:this) or bindable props",
      "Impossible in runes mode",
      "DOM querying by class"
    ],
    "correctIndex": 1,
    "explanation": "Instance handles (bind:this) surface exported functions/getters — imperative escape hatch alongside declarative props.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "bindings"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "Legacy modifier completes this so the form does not reload the page on submit click:\n\n```svelte\n<form on:submit|preventDefault={save}>...</form>\n```",
    "options": [
      "`preventDefault` stops other submit handlers instead",
      "It removes the form from DOM",
      "It already does — preventDefault suppresses the default submission",
      "No effect in Svelte 5 legacy syntax"
    ],
    "correctIndex": 2,
    "explanation": "`|preventDefault` calls `preventDefault()` so the browser's native submit (navigation/reload) is cancelled while `save` runs.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "forms"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "Runes rewrite of the submit handler above:",
    "options": [
      "`onsubmit|preventDefault={save}` (pipes still work in runes)",
      "`bind:onsubmit={save}`",
      "Modifiers are required, explicit calls unsupported",
      "`onsubmit={(e) => { e.preventDefault(); save(); }}`"
    ],
    "correctIndex": 3,
    "explanation": "Runes mode expresses modifiers explicitly in the handler body with the native event API.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "Inner button `onclick|stopPropagation` inside a clickable card: clicking button logs:",
    "options": [
      "Button handler only (propagation stopped)",
      "Button handler, then card handler",
      "Card handler only",
      "Neither"
    ],
    "correctIndex": 0,
    "explanation": "`stopPropagation` halts bubbling so ancestor click handlers (the card) do not fire for inner-button clicks.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "`onclick|once` on a 'Dismiss' button: second click:",
    "options": [
      "Fires handler again",
      "Does nothing — listener removed after first invocation",
      "Fires only in legacy mode",
      "Throws after removal"
    ],
    "correctIndex": 1,
    "explanation": "`once` auto-removes the listener after its first run.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "Overlay click-to-close distinguishing overlay vs its panel child clicks: legacy `|self` on overlay handler achieves:",
    "options": [
      "Handler fires for panel clicks bubbled up too",
      "Handler becomes capture-phase",
      "Handler fires only when target is the overlay itself (backdrop), not bubbled child clicks",
      "Handler prevented default"
    ],
    "correctIndex": 2,
    "explanation": "`self` filters to `target === currentTarget`, so panel clicks bubbling through don't close the modal.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "Touch drag listener that never prevents default should use `|passive` because:",
    "options": [
      "Passive makes it capture",
      "Passive stops propagation",
      "Passive fires once",
      "It promises no preventDefault, letting the browser pan without waiting for JS (no scroll jank)"
    ],
    "correctIndex": 3,
    "explanation": "Passive listeners unblock scrolling; they're only valid when the handler never calls preventDefault.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "performance"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "Capture handler on a wrapper logging before inner button's bubble handler: use:",
    "options": [
      "`|capture` so it runs on the way down",
      "`|once`",
      "`|self`",
      "`|passive`"
    ],
    "correctIndex": 0,
    "explanation": "Capture-phase listeners run ancestor-first during descent, before target/bubble handlers.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "Combining intents wrongly: `|passive` listener whose handler calls `e.preventDefault()` on wheel — result:",
    "options": [
      "PreventDefault works normally",
      "Call is ignored (passive promise) — page scrolls anyway; remove passive if you must cancel",
      "Compile error always",
      "Event stops propagating"
    ],
    "correctIndex": 1,
    "explanation": "Passive and preventDefault contradict: the browser ignores cancellation from passive listeners.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "A runes-mode replacement for `|stopPropagation` in a nested menu item:",
    "options": [
      "`onclick|stopPropagation={itemClick}` (pipes in runes)",
      "Nothing — menus can't stop bubbling",
      "`onclick={(e) => { e.stopPropagation(); itemClick(); }}`",
      "`bind:onclick`"
    ],
    "correctIndex": 2,
    "explanation": "Explicit native calls in the handler replace pipe modifiers in runes mode.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "Submit handler calling both intents distinctly:\n\n```svelte\nonsubmit={(e) => { e.preventDefault(); /* no reload */ save(); }}\n```\nAncestor form handler still fires because:",
    "options": [
      "preventDefault also stops propagation",
      "Submit doesn't bubble",
      "Svelte blocks ancestors for submit",
      "preventDefault and stopPropagation are independent — bubbling continues unless stopped"
    ],
    "correctIndex": 3,
    "explanation": "Cancelling the default action does not stop other handlers; use `stopPropagation()` if ancestors must not see it.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "Component reads a store with the `$` prefix. What does `$cart` hold?\n\n```svelte\n<script>import { cart } from './stores.js';</script>\n<p>{$cart.length} items</p>\n```",
    "options": [
      "The store's current value (auto-subscribed, reactive)",
      "The store object itself",
      "A subscription function",
      "An unsubscribe handle"
    ],
    "correctIndex": 0,
    "explanation": "The `$` prefix auto-subscribes: `$cart` is the latest value, updated on notifications and cleaned up on destroy.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "One-shot read in a handler without subscribing permanently:\n\n```svelte\nimport { get } from 'svelte/store';\nimport { settings } from './stores.js';\nfunction apply() { return get(settings).theme; }\n```\n`get` here:",
    "options": [
      "Subscribes forever",
      "Subscribes, captures current value synchronously, unsubscribes",
      "Returns a promise of next set",
      "Creates a derived store"
    ],
    "correctIndex": 1,
    "explanation": "`get(store)` is the imperative one-shot read — subscribe/capture/unsubscribe in one call.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "Manual subscribe in module code must return/store what to avoid leaks?",
    "options": [
      "Nothing",
      "A promise",
      "The unsubscribe function returned by `subscribe`, called when done",
      "The store reference"
    ],
    "correctIndex": 2,
    "explanation": "The contract's return value is the teardown handle; discarding it leaves the subscription (and its callbacks) alive.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "A store's start function creates a `setInterval`. It stops when:",
    "options": [
      "The module is reloaded",
      "The first `set` occurs",
      "Never — intervals are forever",
      "Subscriber count drops to zero (stop runs)"
    ],
    "correctIndex": 3,
    "explanation": "Lazy lifecycle: start on first subscriber, stop (clearing the interval) on last unsubscribe.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "readable-stores"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "SSR leak scenario: module-level `writable(user)` set during a request's load. Next request from another user sees:",
    "options": [
      "The previous user's value (server modules are shared) — use `locals`/per-request data instead",
      "A fresh store per request automatically",
      "Nothing — stores are client-only",
      "Only cookies survive"
    ],
    "correctIndex": 0,
    "explanation": "Server module state persists across requests; per-request data belongs in Kit `locals`, not shared module stores.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "server-side-rendering"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "Which object satisfies the store contract for `$` auto-subscription?",
    "options": [
      "`{ value: 1 }` plain object",
      "`{ subscribe(run) { run(1); return () => {}; } }`",
      "`{ set(v) {} }` alone",
      "A Promise"
    ],
    "correctIndex": 1,
    "explanation": "`subscribe(run)` invoking run with the value and returning unsubscribe is the whole contract.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "Re-subscription on store identity change (`$current` where `current` is reassigned to a different store): the compiler-generated code:",
    "options": [
      "Keeps old subscription",
      "Errors",
      "Unsubscribes old, subscribes new, updates value",
      "Merges both stores"
    ],
    "correctIndex": 2,
    "explanation": "Auto-subscription tracks the store variable: swapping stores re-wires subscription and value reactively.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "Converting a shared module store to runes (Svelte 5 idiom): replace `writable` singleton with:",
    "options": [
      "A plain exported `let`",
      "Context everywhere",
      "A cookie",
      "A `.svelte.ts` module exporting `$state` (often `export const cart = $state([...])` or a class instance)"
    ],
    "correctIndex": 3,
    "explanation": "Rune modules are the modern shared-state home: same singleton semantics without subscribe plumbing.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "state-runes"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "A third-party observable with `subscribe(next) => unsubscribe`: Svelte components consume its current value via:",
    "options": [
      "The `$store` auto-subscription (duck-typed contract fits)",
      "Nothing — incompatible",
      "`bind:`",
      "Only `$effect` + manual subscribe (also valid imperative style)"
    ],
    "correctIndex": 0,
    "explanation": "Any subscribe-contract object works with `$` prefix — interop is the contract's purpose (manual subscribe is the fallback).",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "Two components both use `$user`. One unmounts. The other's subscription:",
    "options": [
      "Is cancelled too (shared unsubscribe)",
      "Stays alive — each auto-subscription unsubscribes independently on its own destroy",
      "Both re-subscribe from scratch",
      "Throws"
    ],
    "correctIndex": 1,
    "explanation": "Subscriber counting is per-subscription teardown; remaining components keep receiving values.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "Clock store: what does it tick/do on subscribe?\n\n```svelte\nimport { readable } from 'svelte/store';\nexport const now = readable(new Date(), (set) => {\n  const id = setInterval(() => set(new Date()), 1000);\n  return () => clearInterval(id);\n});\n```",
    "options": [
      "Ticks from module load forever",
      "Requires `$` prefix to start",
      "Interval starts on first subscriber, cleans up on last unsubscribe; subscribers get `new Date()` immediately",
      "Cannot be read with `get`"
    ],
    "correctIndex": 2,
    "explanation": "Lazy start + returned teardown over a `setInterval` is the canonical readable-store lifecycle.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "Consumer tries `time.set(...)` on `readable` output. Result:\n\n```svelte\nexport const time = readable(0, (set) => { /*...*/ });\n```",
    "options": [
      "Works — set is hidden only by convention",
      "It creates a writable copy",
      "It sets silently ignored",
      "Type/runtime error: readable exposes only `subscribe` (no set/update)"
    ],
    "correctIndex": 3,
    "explanation": "Withholding setters is the point of readable: the type surface has no `set`, enforced at compile time.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "`prefers-reduced-motion` as a readable: start should attach and teardown:",
    "options": [
      "A `matchMedia` change listener; stop removes it",
      "Nothing — media queries are static",
      "A resize observer on body",
      "An interval polling"
    ],
    "correctIndex": 0,
    "explanation": "Event-source stores attach in start and detach in stop — symmetric media-query listener lifecycle.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "accessibility"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "Subscriber count goes 1→0→1 on this readable. Start/stop invocations:",
    "options": [
      "Start once at creation",
      "Start, stop, start again (fresh interval/listener each first-subscriber epoch)",
      "Start twice without stop",
      "Stop only at page unload"
    ],
    "correctIndex": 1,
    "explanation": "Each zero-crossing tears down and re-arms: epochs are independent.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "Initial value before any `set` call: `readable('idle', start)` subscribers first receive:",
    "options": [
      "Nothing until start calls set",
      "`undefined`",
      "'idle' immediately on subscribe",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "The provided initial value is the first pushed value; `set` in start drives subsequent changes.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "Exposing only a derived view of a private writable: correct facade uses:",
    "options": [
      "Export the writable (trust consumers)",
      "`bind:` two-way",
      "Freeze the object",
      "`derived(privateStore, ...)` / readable-style read-only export"
    ],
    "correctIndex": 3,
    "explanation": "Publish/subscribe split: owners keep the writable private, consumers subscribe to the read-only derived.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "derived-stores"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "Online-status readable never updates after going offline. Likely bug:",
    "options": [
      "The `online`/`offline` listeners attached in start call set with wrong event/object, or were never attached",
      "Start returned no cleanup (irrelevant to updates)",
      "Readable stores can't listen",
      "Initial value blocks updates"
    ],
    "correctIndex": 0,
    "explanation": "Updates depend entirely on start's event wiring calling `set`; missing/wrong listeners freeze the value.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "events"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "Cleanup symmetry: start adds `window.addEventListener('resize', h)`. Stop must:",
    "options": [
      "Clear all window listeners",
      "Call `removeEventListener('resize', h)` with the same handler reference",
      "Reload listeners next epoch automatically re-adds duplicates (fine)",
      "Nothing — GC handles it"
    ],
    "correctIndex": 1,
    "explanation": "Same-reference removal prevents accumulating listeners across subscribe epochs.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "Which use fits `readable` over `writable`?",
    "options": [
      "Shopping cart edited by many components",
      "Form field state",
      "Geolocation watch feeding components that must not fabricate positions",
      "Theme toggle set by user clicks"
    ],
    "correctIndex": 2,
    "explanation": "One-way external sources (geo, clock, connection) are readable-shaped: observe, don't write.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "`get(now)` on a readable with no other subscribers:",
    "options": [
      "Returns initial without starting",
      "Throws: readable needs `$`",
      "Starts interval permanently",
      "Transiently subscribes (start runs), reads, unsubscribes (stop runs)"
    ],
    "correctIndex": 3,
    "explanation": "`get` still goes through subscribe/unsubscribe, briefly arming then tearing down the source.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "Counter store updates: after\n\n```\ncount.update(n => n + 1)\n```\n\ntwice from 0, `$count` in markup reads:",
    "options": [
      "`2` (each update sets transformed value)",
      "`0` (update doesn't notify)",
      "`1`",
      "`undefined`"
    ],
    "correctIndex": 0,
    "explanation": "`update(fn)` applies fn to current value and sets/notifies — two increments land at 2.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "Bug hunt: UI doesn't refresh after `cart.update(c => { c.push(item); return c; })`. Cause and fix:",
    "options": [
      "update is broken for arrays",
      "Same reference returns → safe-equality skips notification; return a new array (`[...c, item]`) or use `$state`",
      "Need `$effect` to subscribe",
      "push is forbidden on stores"
    ],
    "correctIndex": 1,
    "explanation": "Reference-equality gate swallows same-object sets; immutable replacement guarantees notification in store-land.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "`theme.set('dark')` twice in a row: subscribers notified:",
    "options": [
      "Twice",
      "Never",
      "Once effectively — second identical primitive set is equality-skipped",
      "Only on unmount"
    ],
    "correctIndex": 2,
    "explanation": "Safe equality short-circuits identical primitives, avoiding redundant downstream work.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "performance"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "Cart replacement style: `cart.set([...$cart, item])` vs pushing — with stores you must:",
    "options": [
      "Push is fine with `$` subscription",
      "Call `invalidate`",
      "Use readable instead",
      "Replace with a new reference so notification fires (or the equality gate may skip)"
    ],
    "correctIndex": 3,
    "explanation": "Stores notify on set-with-change; new references are the reliable trigger for object/array state.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "`writable()` with no initial value: `$settings` before first set is:",
    "options": [
      "`undefined`",
      "`null` forced",
      "`{}`",
      "An error node"
    ],
    "correctIndex": 0,
    "explanation": "The initial value is optional and defaults to `undefined` until set.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "Writable with start:\n\n```\nwritable(0, (set) => { const id = setInterval(() => set(0), 5000); return () => clearInterval(id); })\n```\n\n— start/stop follow:",
    "options": [
      "Every set call",
      "Readable rules (first subscribe/last unsubscribe)",
      "Import time only",
      "Never runs"
    ],
    "correctIndex": 1,
    "explanation": "Writables accept the same optional start/stop lifecycle for lazy external sync.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "readable-stores"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "Runes replacement for this cart store in a new Svelte 5 module:\n\n```svelte\n// cart.svelte.ts pattern\nexport const cart = $state({ items: [] });\n```\nPushing `cart.items.push(x)` then:",
    "options": [
      "Needs reassign like stores",
      "Throws (proxies read-only)",
      "Updates reactively — proxied array notifies readers",
      "Only works in components"
    ],
    "correctIndex": 2,
    "explanation": "Migration changes the mutation contract: `$state` proxies make push notify, unlike store references.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "writable-stores",
      "state-runes"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "Manual subscription cleanup in a component effect:\n\n```svelte\n$effect(() => {\n  const unsub = settings.subscribe(v => last = v);\n  return unsub;\n});\n```\nEffect return here:",
    "options": [
      "Is ignored",
      "Stores the value",
      "Makes settings derived",
      "Runs `unsub()` before re-run/unmount — correct teardown"
    ],
    "correctIndex": 3,
    "explanation": "Returning the unsubscribe as effect cleanup pairs subscription lifetime with the effect's.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "effect-runes"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "```\nupdate(o => ({ ...o, theme: 'dark' }))\n```\n\nnotifies UI because:",
    "options": [
      "New object reference fails safe-equality (treated changed), subscribers run",
      "Spread forces deep notify",
      "update always notifies regardless",
      "Objects bypass equality"
    ],
    "correctIndex": 0,
    "explanation": "Fresh reference = changed by store rules, so subscribers receive the new object.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "Setting a store from an event handler in markup:\n\n```\nonclick={() => count.set($count + 1)}\n```\n\n— the `$count` read is:",
    "options": [
      "Stale by one (async)",
      "Current value via auto-subscription snapshot at click time",
      "Undefined outside markup",
      "Forbidden — use update"
    ],
    "correctIndex": 1,
    "explanation": "`$store` reflects the latest notified value synchronously for reads; `update` is the race-free alternative under concurrency.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "events"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "Derived total:\n\n```\nderived(cart, $c => $c.reduce(...))\n```\n\n— when cart is set to a new array, `$total`:",
    "options": [
      "Stale until remount",
      "Throws: derived needs $state",
      "Recomputes and publishes the new total to subscribers",
      "Only updates on get()"
    ],
    "correctIndex": 2,
    "explanation": "Derived subscribes upstream; source change recomputes and notifies downstream with the new total.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "Multi-source derived syntax:\n\n```svelte\nconst summary = derived([price, qty], ([p, q]) => p * q);\n```\nChanging either store:",
    "options": [
      "Never recomputes (needs manual get)",
      "Errors — arrays unsupported",
      "Only first source matters",
      "Recomputes with both latest values"
    ],
    "correctIndex": 3,
    "explanation": "Array sources deliver a values array; any source change re-runs the callback.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "Laziness check: `derived` created but never subscribed — upstream subscriptions:",
    "options": [
      "None — subscribes only while it has subscribers",
      "Active from creation",
      "Active on server only",
      "Created per get() call permanently"
    ],
    "correctIndex": 0,
    "explanation": "Deriveds are lazy graphs: no upstream work until downstream interest exists.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "performance"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "Async derived with callback form: correct shape is:",
    "options": [
      "`derived(src, async (v) => ...)` returning promise as value",
      "`derived(src, (v, set) => { fetch(...).then(r => set(r)); return () => {/*cancel*/}; })`",
      "`derived(src, (v) => { set(v); })` without set param",
      "Deriveds can't be async at all"
    ],
    "correctIndex": 1,
    "explanation": "The `(value, set)` overload publishes whenever ready and can return cleanup for in-flight work.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "Chain: `derived(derived(a, ...), ...)` works because:",
    "options": [
      "It doesn't — sources must be writable",
      "Only two levels allowed",
      "Any subscribe-able store can be a source, deriveds included",
      "Needs `$` prefix on sources"
    ],
    "correctIndex": 2,
    "explanation": "Derived-of-derived chains subscribe lazily through each layer.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "Boolean derived\n\n```\nderived(n, n => n > 10)\n```\n\ntoggling 11→12: downstream subscribers:",
    "options": [
      "Notified each change regardless",
      "Unsubscribed",
      "Receive 12 raw",
      "May skip notification — result still `true` (safe equality)"
    ],
    "correctIndex": 3,
    "explanation": "Equal primitive results are gated, preventing downstream churn when the computed value didn't change.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "Runes equivalent of `derived(list, $l => $l.length)`:",
    "options": [
      "`let len = $derived(list.length)` over `$state` list",
      "`$effect` copying length",
      "`readable(list.length)`",
      "Manual subscribe in onMount"
    ],
    "correctIndex": 0,
    "explanation": "Same lazy computation, runes-flavoured: a `$derived` over reactive state.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-stores",
      "derived-runes"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "Exposing filtered view without setter leak: export:",
    "options": [
      "The source writable (trust)",
      "`derived(source, v => v.filter(...))` — read-only computed facade",
      "`get(source)` snapshot",
      "A `$state` copy synced by polling"
    ],
    "correctIndex": 1,
    "explanation": "Derived facades enforce one-way flow for computed views.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "Source replaced with equal-content new array: derived filtering recomputes and:",
    "options": [
      "Skips (deep equal check)",
      "Throws duplicate key",
      "Recomputes; downstream notified if result reference/value changed by equality rules",
      "Unsubscribes upstream"
    ],
    "correctIndex": 2,
    "explanation": "Stores gate on reference/primitive equality, not deep equality — a new filtered array publishes onward.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "reactivity"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "Wrong derived usage: consumer calls `.set()` on derived result to force a value. Correct response:",
    "options": [
      "Works — deriveds are writable",
      "Creates a new writable",
      "Silently ignored at runtime only in prod",
      "Type error: derived stores expose only subscribe; write to the source instead"
    ],
    "correctIndex": 3,
    "explanation": "Deriveds are projections of their sources; changing the output means changing inputs.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "Provider/consumer wiring: which code shares `theme` with all descendants?\n\n```svelte\n<!-- Provider -->\n<script>\n  import { setContext } from 'svelte';\n  setContext('theme', $state({ dark: false }));\n</script>\n<!-- Consumer (deep child) -->\n<script>\n  import { getContext } from 'svelte';\n  const theme = getContext('theme');\n</script>\n```",
    "options": [
      "This works — set/get pair with a reactive object in context",
      "getContext must be inside a handler",
      "Context keys must be props",
      "setContext belongs in onMount"
    ],
    "correctIndex": 0,
    "explanation": "Init-time set/get with a shared `$state` object gives descendants a live reactive reference without prop drilling.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "Calling `getContext('theme')` inside `onclick` handler instead of top level:",
    "options": [
      "Works identically",
      "Fails/returns nothing meaningful — context requires an initializing component",
      "Returns the root context",
      "Auto-creates the key"
    ],
    "correctIndex": 1,
    "explanation": "getContext is init-only API: handlers/effects have no current component to inherit from.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "Nested providers set same key 'api': a leaf under the inner provider gets:",
    "options": [
      "Outer provider's value (globals merge)",
      "An error on duplicate set",
      "Inner (nearest ancestor) value — shadowing by subtree",
      "Both values as array"
    ],
    "correctIndex": 2,
    "explanation": "Context inheritance shadows per-subtree: nearest provider wins for its descendants only.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "Sibling access: Provider A sets 'x'; sibling component B (not descendant) calls getContext('x'):",
    "options": [
      "Gets A's value (global map)",
      "Gets a copy from A",
      "Throws duplicate-key error",
      "`undefined`/missing — context flows down, not sideways/up"
    ],
    "correctIndex": 3,
    "explanation": "Inheritance is strictly ancestor→descendant; siblings share nothing via context.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "Optional context with fallback:\n\n```svelte\nconst cfg = hasContext('cfg') ? getContext('cfg') : defaults;\n```\nIf no ancestor set it, `cfg` is:",
    "options": [
      "`defaults` (hasContext guards the get)",
      "Error",
      "`undefined` typed as defaults",
      "A fresh empty context"
    ],
    "correctIndex": 0,
    "explanation": "`hasContext` enables graceful optional providers with local fallbacks.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "Plain object in context mutated by provider (`cfg.theme = 'dark'`): consumer markup:",
    "options": [
      "Updates automatically",
      "Does not update — plain objects aren't reactive; wrap in `$state` (or a store) before setContext",
      "Updates on next mount only",
      "Throws mutation error"
    ],
    "correctIndex": 1,
    "explanation": "Context transports references; reactivity must come from `$state`/stores inside the transported value.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "reactivity"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "Typed context key pattern avoiding collisions between libraries:",
    "options": [
      "String 'data' everywhere",
      "Numeric keys 1,2,3",
      "Module-scoped `Symbol` (or unique object) key exported with its value type",
      "Component class names as strings"
    ],
    "correctIndex": 2,
    "explanation": "Unique symbol/object keys prevent cross-library collisions and carry the value's type contract.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "svelte-typescript"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "Wizard state shared via context: provider stores a reactive class instance. Steps read `wizard.current` — updates flow because:",
    "options": [
      "Context re-renders descendants on set",
      "setContext is called per step change",
      "Props are drilled by the framework",
      "The transported instance's `$state` fields are tracked by readers"
    ],
    "correctIndex": 3,
    "explanation": "Context carries the reference once; the instance's own rune reactivity drives all readers.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "Two instances of the same provider component on one page (two trees): context values are:",
    "options": [
      "Isolated per tree/instance — each subtree gets its provider's value",
      "Shared (module map)",
      "Last-mounted wins globally",
      "Error: duplicate providers"
    ],
    "correctIndex": 0,
    "explanation": "Per-tree scoping is context's core property — mount two providers, get two independent values.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "components"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "`setContext` called in `onMount` callback:",
    "options": [
      "Works, descendants read later",
      "Too late — init window closed; descendants already initialised without it",
      "Works only for later-mounted children",
      "Auto hoisted to init"
    ],
    "correctIndex": 1,
    "explanation": "Registration APIs belong in the synchronous init phase; onMount is after the tree built its context maps.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "This shared counter module fails to be reactive in plain TS. Fix:\n\n```ts\n// counter.ts\nexport let n = $state(0);\nexport function inc() { n++; }\n```",
    "options": [
      "Import from 'svelte'",
      "Wrap in a store",
      "Rename to `counter.svelte.ts` so the compiler recognises `$state`",
      "Add `// @rune` comment"
    ],
    "correctIndex": 2,
    "explanation": "Rune recognition is by filename: shared reactive logic must live in `.svelte.js`/`.svelte.ts` modules.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "No-import check: which line needs an import added to work?\n\n```svelte\n<script>\n  let count = $state(0);\n  let double = $derived(count * 2);\n</script>\n```",
    "options": [
      "`$state` needs importing",
      "`$derived` only",
      "All runes need a plugin import",
      "None — runes are compiler globals in `.svelte` files"
    ],
    "correctIndex": 3,
    "explanation": "Runes are recognised syntactically by the Svelte compiler; nothing is imported to use them in component/module files.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "Component uses `$state` but its sibling file uses `$:` with plain `let` reactivity. Per-file results:",
    "options": [
      "First is runes-mode; second is legacy-mode — mode is per component",
      "Both reactive styles merge globally",
      "Build error on mixing in one project",
      "Second becomes runes automatically"
    ],
    "correctIndex": 0,
    "explanation": "Mode is decided per component by rune usage, so migrated and legacy files coexist during incremental migration.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactive-statements"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "`$inspect(state)` in a component: in production build, the call:",
    "options": [
      "Logs to an analytics endpoint",
      "Is stripped (dev-only debugging rune)",
      "Throws in prod",
      "Becomes a no-op runtime function shipped anyway"
    ],
    "correctIndex": 1,
    "explanation": "`$inspect` is a development aid removed from production output by the compiler.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "devtools"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "Module-level effect outside any component needs a scope: use:",
    "options": [
      "`$effect` bare in `.svelte.ts` (auto-tied to nearest component)",
      "`onMount` in the module",
      "`$effect.root(() => { $effect(...) })` with returned teardown owned by the module/class",
      "Impossible outside components"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.root` creates a detached reactive scope for modules/classes; the owner must call its teardown.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "Plain `let` in a runes component mutated by a button — markup does NOT update because:",
    "options": [
      "Buttons can't mutate let",
      "Handlers need $effect",
      "let is const in runes",
      "Plain let lacks `$state` wiring; the compiler doesn't instrument it in runes mode"
    ],
    "correctIndex": 3,
    "explanation": "Runes mode requires explicit `$state`/`$props`; plain variables are ordinary JS with no tracking.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "Reactive class pattern in `.svelte.ts`:\n\n```ts\nexport class Timer {\n  seconds = $state(0);\n  tick() { this.seconds++; }\n}\n```\nComponent holds `const t = new Timer()`; after `t.tick()`, `{t.seconds}`:",
    "options": [
      "Updates — field is a tracked signal on the instance",
      "Stale (class fields aren't reactive)",
      "Only if passed as prop",
      "Requires $state wrapping instance"
    ],
    "correctIndex": 0,
    "explanation": "Class fields can be signals in rune modules; readers of the instance field track it like any `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "SSR render of a runes component using `$derived` on server data:",
    "options": [
      "Deriveds skipped on server",
      "Derived computes during SSR render for the HTML output (sync pure computation)",
      "Error: runes client-only",
      "Deriveds become promises"
    ],
    "correctIndex": 1,
    "explanation": "Runes work in SSR; pure derivations evaluate for server HTML just as on the client.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "`$effect.root` teardown forgotten in a module singleton that creates roots per call: consequence is:",
    "options": [
      "None — GC collects effects",
      "Compiler warns hard error",
      "Leaked effects keep re-running/retaining closures after owners are gone",
      "Effects auto-dispose on tick"
    ],
    "correctIndex": 2,
    "explanation": "Detached roots live until their teardown runs; forgetting it leaks subscriptions and retains state.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "Deciding where shared logic lives: a `useMediaQuery` helper needing `$state` belongs in:",
    "options": [
      "Plain `media.ts`",
      "Inside `<style>`",
      "A store file (only option) ",
      "`media.svelte.ts` returning a reactive object/class"
    ],
    "correctIndex": 3,
    "explanation": "Rune-using helpers need rune-enabled modules (`.svelte.ts`); plain `.ts` has no `$state` magic.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "svelte-typescript"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "Deep mutation updates UI here because:\n\n```svelte\n<script>let user = $state({ name: 'Ada' });</script>\n<button onclick={() => user.name = 'Grace'}>edit</button>\n<p>{user.name}</p>\n```",
    "options": [
      "`$state` object is a proxy; property writes notify readers of that property",
      "Assignment to user.name reassigns user (compiler rewrite)",
      "Markup polls user.name each frame",
      "It doesn't — need reassignment"
    ],
    "correctIndex": 0,
    "explanation": "Proxied nested writes are tracked per-property, so `{user.name}` re-renders without replacing the object.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "With `$state.raw`, the same button `user.name = 'Grace'`:",
    "options": [
      "Updates UI identically",
      "Does not notify (only reassignment triggers) — paragraph keeps old name",
      "Errors: raw objects frozen",
      "Updates after tick automatically"
    ],
    "correctIndex": 1,
    "explanation": "`.raw` opts out of deep proxying: mutations are invisible to reactivity until the variable is reassigned.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "Sending state to an API: which value is safe for `JSON.stringify`/`fetch` body?\n\n```svelte\nlet draft = $state({ text: 'hi' });\nconst saved = $state.snapshot(draft);\n```",
    "options": [
      "`draft` proxy directly (throws on clone/serialise edge cases)",
      "Either — proxies serialise transparently everywhere",
      "`saved` plain snapshot detached from proxies",
      "Only via `structuredClone(draft)`"
    ],
    "correctIndex": 2,
    "explanation": "Snapshot unproxies to plain data for serialisation/clone boundaries; proxies can break structuredClone and identity checks.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "Snapshot detachment: after `const saved = $state.snapshot(draft)`, editing `draft.text` makes `saved.text`:",
    "options": [
      "Update live (snapshot is a view)",
      "Become undefined",
      "Sync via proxy",
      "Stay at snapshot-time value (plain clone)"
    ],
    "correctIndex": 3,
    "explanation": "Snapshot is a point-in-time plain copy; later proxy edits don't reach it.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "Class instance state:\n\n```svelte\n<script>\n  class Counter { n = 0; inc() { this.n++; } }\n  let c = $state(new Counter());\n</script>\n<button onclick={() => c.inc()}>{c.n}</button>\n```\nAfter click, button label shows:",
    "options": [
      "'1' — instance fields proxied, methods retained",
      "'undefined' (methods lost)",
      "Still '0'",
      "An error calling inc"
    ],
    "correctIndex": 0,
    "explanation": "`$state` proxies class instances preserving prototype methods while making own fields reactive.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "Shared module state pattern:\n\n```svelte\n// theme.svelte.ts\nexport const theme = $state({ dark: false });\n```\nTwo components toggling `theme.dark` see each other's changes because:",
    "options": [
      "They copy via props",
      "Same imported reactive singleton is tracked by all readers",
      "CSS variables sync them",
      "It doesn't share — each import clones"
    ],
    "correctIndex": 1,
    "explanation": "Module evaluation is singleton: one `$state` object, many tracked readers across components.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "context"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "Prop-mirror trap:\n\n```svelte\n<script>let { value } = $props(); let local = $state(value);</script>\n```\nParent later changes `value` 1→9. `local` becomes:",
    "options": [
      "9 automatically (props flow into $state)",
      "Compile error",
      "Stays 1 — `$state(value)` captured initial only; sync needs effect/bindable/derived choices",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "`$state(prop)` is a one-time seed, not a subscription — the classic stale-mirror bug; use `$derived` for read-only mirrors or `$bindable` for editable ones.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "props"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "List editing: `tags.push('new')` on `$state` array in a handler updates\n\n```\n{#each tags}\n```\n\nbecause:",
    "options": [
      "each re-checks length per frame",
      "Push reassigns automatically",
      "It needs `tags = tags` after push",
      "Proxied array push notifies length/index readers"
    ],
    "correctIndex": 3,
    "explanation": "Array proxy traps length/index writes, dirtying the each block's readers.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "Equal-value write:\n\n```\ncount = $state(5)\n```\n\nalready 5; effect reading count on reassign to 5:",
    "options": [
      "Skipped — safe equality prevents dirtying",
      "Re-runs (any write notifies)",
      "Runs only in dev",
      "Throws equal-set error"
    ],
    "correctIndex": 0,
    "explanation": "Writing an equal primitive doesn't invalidate dependents, avoiding needless effect cycles.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "Large external dataset treated immutably: prefer:",
    "options": [
      "`$state(data)` deep-proxied",
      "`$state.raw(data)` — only reassignment triggers, no per-property proxy overhead",
      "Plain let + manual tick",
      "Store with mutation"
    ],
    "correctIndex": 1,
    "explanation": "`.raw` matches immutable-replacement workflows and avoids proxying huge/foreign structures.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "performance"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "What does the paragraph show after clicking 'dec' once (from 3)?\n\n```svelte\n<script>\n  let n = $state(3);\n  let label = $derived(n > 2 ? 'big' : 'small');\n</script>\n<button onclick={() => n--}>dec</button><p>{label}</p>\n```",
    "options": [
      "'big' (derived frozen at creation)",
      "'undefined'",
      "'small' (n=2, derived recomputes on read)",
      "Still 'big' until remount"
    ],
    "correctIndex": 2,
    "explanation": "Invalidation marks the derived dirty; the paragraph's read recomputes with n=2 → 'small'.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "Multi-statement computation belongs in:\n\n```svelte\nlet stats = $derived.by(() => {\n  let sum = 0; for (const v of values) sum += v;\n  return { sum, avg: sum / values.length };\n});\n```\nUsing plain `$derived(sum...)` expression instead would:",
    "options": [
      "Work identically (expressions vs statements irrelevant)",
      "Become eager",
      "Auto-create an effect",
      "Fail/awkward — `.by` exists for block bodies; expression form is a single expression"
    ],
    "correctIndex": 3,
    "explanation": "`$derived.by` is the multiline variant with identical lazy/cached semantics.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "Chained deriveds: a→b→c, only `a` changes, nobody reads `c` yet. `b`'s function runs:",
    "options": [
      "Not until c (or another reader) pulls through b",
      "Immediately on a change",
      "Never again",
      "Only in dev"
    ],
    "correctIndex": 0,
    "explanation": "Pull-based graphs keep unread chains idle: dirtiness propagates as flags, computation on demand.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "Diamond settle check: a=2 → b=a+1=3, c=a*2=4, d=b+c. Paragraph `{d}` after a becomes 5:",
    "options": [
      "`8` (stale c)",
      "`16` (b=6, c=10, consistent)",
      "`11` (a+... mixed)",
      "`6`"
    ],
    "correctIndex": 1,
    "explanation": "Topological push-pull avoids glitch reads: d sees both branches at a=5 → 6+10=16.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "Attempting `total = 5` where `total` is `$derived(...)` to override a filter:",
    "options": [
      "Overrides until next dependency change",
      "Becomes `$state` retroactively",
      "Invalid — deriveds are read-only; change the underlying state/filter inputs",
      "Silently ignored in prod only"
    ],
    "correctIndex": 2,
    "explanation": "Derived values are projections; user overrides belong in separate `$state` the derived doesn't own (or manual mode flags).",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "Peeking without subscribing inside a derived:\n\n```svelte\nlet fallback = $derived(untrack(() => defaults.theme) ?? 'light');\n```\nWhen `defaults.theme` changes later, `fallback`:",
    "options": [
      "Updates (untrack still tracks reads)",
      "Errors",
      "Updates only on remount anyway",
      "Does NOT recompute for that change — untracked read"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` reads current value without dependency registration — intentional stale-default semantics.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "Async work mistakenly placed in `$derived.by(async () => fetch(...))`: the derived value becomes:",
    "options": [
      "A Promise object as the value — deriveds are sync; use `$effect`→`$state` or `{#await}`",
      "The awaited data (deriveds await)",
      "Auto-unwrapped like React Suspense",
      "An error at compile always"
    ],
    "correctIndex": 0,
    "explanation": "Deriveds return values synchronously; async belongs in effects writing state or await blocks in markup.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "Impure derived bug: `.by` increments a run counter AND writes it back to the `$state` it reads. Symptom:",
    "options": [
      "None — writes are deduped",
      "Feedback loop of recomputations (bounded only by equality guards)",
      "TypeScript forbids function bodies",
      "Derived becomes eager"
    ],
    "correctIndex": 1,
    "explanation": "Writing read-state inside a derived dirties it again — the loop the purity rule exists to prevent.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "Two effects read same derived in one cycle; body logs run count. After one source change + flush, runs increased by:",
    "options": [
      "2 (once per reader)",
      "0 (deriveds never re-run)",
      "1 (cached per dirty cycle)",
      "Unbounded"
    ],
    "correctIndex": 2,
    "explanation": "Memoisation: first reader recomputes, subsequent readers reuse until next invalidation.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "Conditional dependencies: `$derived(flag ? a : b)` — when flag flips branch, dependency set becomes:",
    "options": [
      "Both a and b forever",
      "None — conditionals untrack",
      "All $state always",
      "Only the branch actually read in the latest computation (dynamic tracking)"
    ],
    "correctIndex": 3,
    "explanation": "Tracking follows executed reads; flipping branches re-subscribes to the newly-read signals.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "Interval effect with cleanup:\n\n```svelte\n<script>\n  let secs = $state(0);\n  $effect(() => {\n    const id = setInterval(() => secs++, 1000);\n    return () => clearInterval(id);\n  });\n</script>\n```\nOn unmount, the interval:",
    "options": [
      "Is cleared by the returned teardown",
      "Keeps running (effect cleanup is mount-only)",
      "Throws",
      "Restarts"
    ],
    "correctIndex": 0,
    "explanation": "Returned function is effect teardown: runs before re-runs and at unmount, stopping the interval.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "Effect reading no tracked state (only `untrack` reads): run count after mount + 3 clicks changing that state:",
    "options": [
      "4 (initial + per click)",
      "1 (no dependencies to retrigger)",
      "0 — untrack blocks initial run",
      "Depends on click speed"
    ],
    "correctIndex": 1,
    "explanation": "Zero tracked reads ⇒ only the initial post-mount execution ever happens.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "`$effect.pre` logging old DOM height before an update vs `$effect` after: `.pre` runs:",
    "options": [
      "After DOM flushed (same as plain)",
      "Only on server",
      "Before DOM update, synchronously with the state change",
      "On unmount"
    ],
    "correctIndex": 2,
    "explanation": "`.pre` effects execute pre-flush for pre-update observations; plain effects wait until DOM settles.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "Loop bug: effect reads `items` and pushes to it unconditionally. Symptom/fix:",
    "options": [
      "None — push is untracked",
      "Compile error always",
      "Effect auto-throttles",
      "Infinite re-runs (write dirties own dependency); guard condition or move mutation to handler/derived"
    ],
    "correctIndex": 3,
    "explanation": "Self-triggering effects loop by construction; break the cycle with conditions/`untrack` on the write side or restructure.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "Syncing external API in effect (analytics): correct dependency discipline is:",
    "options": [
      "Read only the values the sync depends on; `untrack` incidental peeks",
      "Read everything (wide triggers)",
      "Read nothing, poll",
      "Use `$derived` to call the API"
    ],
    "correctIndex": 0,
    "explanation": "Effects track exactly what they read — keep the read set = the sync's true inputs.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "Module watcher:\n\n```svelte\n// watcher.svelte.ts\nexport function watch(onChange) {\n  return $effect.root(() => {\n    $effect(() => { onChange(state.value); });\n  });\n}\n```\nCaller must:",
    "options": [
      "Nothing — roots self-dispose",
      "Call the returned teardown when watcher no longer needed",
      "Call it in onMount only",
      "Pass it to a store"
    ],
    "correctIndex": 1,
    "explanation": "Detached roots outlive their creator unless disposed; the returned function is the owner's responsibility.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "runes"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "`$effect.tracking()` inside a plain handler returns:",
    "options": [
      "True (handlers are tracked)",
      "The component instance",
      "False — no effect/derived scope is active there",
      "Number of subscribers"
    ],
    "correctIndex": 2,
    "explanation": "Tracking exists only while effects/deriveds execute; ordinary reads observe without subscribing.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "Derived-copy anti-pattern fixed: replacing\n\n```\n$effect(() => { full = first + last; })\n```\n\nwith:",
    "options": [
      "Another effect with untrack",
      "`$state(first + last)`",
      "onMount assignment",
      "`let full = $derived(first + ' ' + last)`"
    ],
    "correctIndex": 3,
    "explanation": "Pure copying is derivation, not a side effect: `$derived` is lazy, cached, loop-free.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "effect-runes",
      "derived-runes"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "Effect re-run cleanup order when deps change A→B:",
    "options": [
      "Old cleanup first, then new run",
      "New run, then old cleanup",
      "Both setups, no cleanup",
      "Cleanup only at unmount"
    ],
    "correctIndex": 0,
    "explanation": "Teardown precedes re-execution so resources (listeners/timers) never double up between runs.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "Fetch-in-effect with abort:\n\n```svelte\n$effect(() => {\n  const ctrl = new AbortController();\n  fetch(url, { signal: ctrl.signal }).then(/*set state*/);\n  return () => ctrl.abort();\n});\n```\n`url` changing mid-flight:",
    "options": [
      "Both responses race to set state",
      "First request aborted by cleanup; only latest completes into state",
      "Second fetch blocked",
      "Effect errors"
    ],
    "correctIndex": 1,
    "explanation": "Cleanup-abort is the race guard: stale requests cancel before the new effect run starts.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "DOM measurement after mount belongs in `onMount` because at instance-script top level the element:",
    "options": [
      "Exists already in SSR",
      "Is the server document",
      "Does not exist yet (init precedes DOM insertion)",
      "Needs bind:this only"
    ],
    "correctIndex": 2,
    "explanation": "Top level runs before rendering; `onMount` fires after DOM insertion — measurements/focus belong there (or effects).",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "```\nonMount(() => { const id = setInterval(tick, 1000); return () => clearInterval(id); })\n```\n\n— on unmount:",
    "options": [
      "Interval leaks (return ignored)",
      "Component remounts",
      "onMount returns are compile errors",
      "Cleanup clears the interval"
    ],
    "correctIndex": 3,
    "explanation": "Returned teardown from onMount runs at unmount — the legacy pairing for subscriptions/timers.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "Parent/child mount order log: child `onMount` vs parent `onMount` — who logs first?",
    "options": [
      "Child (mount completes bottom-up, then ancestors)",
      "Parent (top-down)",
      "Random each render",
      "Only root logs"
    ],
    "correctIndex": 0,
    "explanation": "Children finish mounting before parents' onMount callbacks run.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "component-composition"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "SSR page using `onMount(() => window.addEventListener(...))`: server render:",
    "options": [
      "Crashes: window accessed",
      "Skips onMount entirely (client-only hook); listener attaches after hydration",
      "Attaches to server window shim",
      "Runs onMount during prerender"
    ],
    "correctIndex": 1,
    "explanation": "`onMount`/`$effect` browser work is client-phase; SSR never mounts, so no server-side window access occurs.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "server-side-rendering"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "Post-update DOM read in a handler: correct sequencing is:",
    "options": [
      "Read DOM immediately after state write (sync flush guaranteed)",
      "onMount again",
      "`await tick()` (or flushSync) then measure the updated DOM",
      "setTimeout 0 always required"
    ],
    "correctIndex": 2,
    "explanation": "State writes schedule effects/DOM async by default; `tick()` waits for that flush before measuring.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "Legacy `afterUpdate` flashing logs each `count++` click because it runs:",
    "options": [
      "Once on mount",
      "Before compile",
      "On unmount only",
      "After every DOM update pass"
    ],
    "correctIndex": 3,
    "explanation": "afterUpdate brackets each update cycle — in runes mode a plain `$effect` covers the post-update observation.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "Fetch started in `onMount`, component unmounts before resolve, then `.then` sets `$state`: consequence without guard:",
    "options": [
      "Writes to a destroyed component's state (wasted/harmless-ish but may warn) — guard with abort/mounted flag",
      "Auto-cancelled by framework",
      "Remounts component",
      "Throws TypeError always"
    ],
    "correctIndex": 0,
    "explanation": "Promises outlive components; AbortController/flag checks prevent dead writes and leaked work.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "Replacing `onMount`+cleanup subscription with runes: the idiomatic single construct is:",
    "options": [
      "`onDestroy` alone",
      "`$effect(() => { const unsub = x.subscribe(...); return unsub; })`",
      "`beforeUpdate`",
      "`$derived` subscription"
    ],
    "correctIndex": 1,
    "explanation": "`$effect` runs after mount and its cleanup handles both re-runs and unmount — subsuming the pair.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "Registering `setContext` inside `onMount` — descendants get:",
    "options": [
      "Value (late registration read lazily)",
      "Value only after remount",
      "Nothing — they initialised earlier without the key",
      "An error thrown"
    ],
    "correctIndex": 2,
    "explanation": "Context maps are built during init; onMount-time sets miss already-initialised descendants.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "context"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "`await tick()` after `open = true` then focusing menu first item: tick ensures:",
    "options": [
      "Server finished",
      "Animation completed fully",
      "Component remounted",
      "Pending DOM update (menu inserted) flushed before querying/focusing it"
    ],
    "correctIndex": 3,
    "explanation": "tick bridges the async flush: conditional DOM exists by the time focus code runs.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "conditionals"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "Tooltip action lifecycle:\n\n```svelte\nfunction tip(node, text) {\n  node.title = text ?? '';\n  return { update(t) { node.title = t ?? ''; } };\n}\n<span use:tip={label}>?</span>\n```\nWhen `label` changes, `update` runs with the new text. ✓ correct — what else must it return for unmount safety?",
    "options": [
      "A `destroy` removing its listeners/DOM artefacts (none here beyond attribute, but the contract)",
      "A promise",
      "The node",
      "Nothing ever"
    ],
    "correctIndex": 0,
    "explanation": "Actions may return `update` and/or `destroy`; destroy is where listeners/widgets attached in setup are released at unmount.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "Click-outside action (abridged): listeners added in setup, removed in returned `destroy`. If conditional\n\n```\n{#if open}\n```\n\nmounts/unmounts the panel, destroy:",
    "options": [
      "Never runs (leaks)",
      "Runs when the element is removed — listener detached",
      "Runs on every param change",
      "Runs at compile time"
    ],
    "correctIndex": 1,
    "explanation": "Element removal triggers destroy, symmetrically detaching what setup attached.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "events"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "Param toggle:\n\n```\nuse:highlight={enabled}\n```\n\nwhere update(false) should remove highlight styles. Correct action shape:",
    "options": [
      "Capture `enabled` once at setup (stale)",
      "Re-mount element on toggle",
      "In `update(newVal)`, apply/remove styles based on newVal",
      "Ignore params after mount"
    ],
    "correctIndex": 2,
    "explanation": "`update` exists precisely for reactive params diverging from setup-time values.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "Two actions on one element `use:focusTrap use:analytics`: behaviour:",
    "options": [
      "Compile error (one use: per element)",
      "Second replaces first",
      "Only first runs",
      "Both applied independently, each with own update/destroy"
    ],
    "correctIndex": 3,
    "explanation": "Multiple `use:` directives compose as independent per-element behaviours.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "Third-party widget action mounting an editor instance on a div: the instance is created in setup and destroyed in:",
    "options": [
      "Returned `destroy()` at element removal",
      "`update` (wrong — destroys on param change)",
      "A `$effect` in parent (no node access)",
      "Never — widgets self-clean"
    ],
    "correctIndex": 0,
    "explanation": "Imperative widget lifetime maps 1:1 onto action setup/destroy per element.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "SSR: a page using `use:tip` — server HTML:",
    "options": [
      "Includes tooltip behaviour",
      "Renders element without action setup (client-mount only)",
      "Errors on unknown action",
      "Runs destroy on server"
    ],
    "correctIndex": 1,
    "explanation": "Actions are DOM effects: skipped during SSR, attached after hydration/mount.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "Action argument order:\n\n```\nuse:drag={{ axis: 'x' }}\n```\n\n— the function receives:",
    "options": [
      "`(params, node)`",
      "Only params",
      "`(node, params)` — element first, expression value second",
      "An event object"
    ],
    "correctIndex": 2,
    "explanation": "Signature is `(node, parameter)`; the element is always first.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "Intersection-based lazy reveal action using IntersectionObserver: proper teardown in `destroy`:",
    "options": [
      "Leave observing (browser GC)",
      "Call `update`",
      "Remove the element manually",
      "`observer.disconnect()`"
    ],
    "correctIndex": 3,
    "explanation": "Observers are external resources: disconnect in destroy stops callbacks for removed elements.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "Why not implement click-outside with `bind:this` + `$effect` per component instead of an action?",
    "options": [
      "Action packages per-element setup/update/destroy reusably without exposing node plumbing in every consumer",
      "Effects can't add listeners",
      "bind:this is deprecated",
      "Actions run on server"
    ],
    "correctIndex": 0,
    "explanation": "Reusability + guaranteed per-node teardown is the action abstraction over hand-wired effects.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "bindings"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "Disabled action param (`use:tip={undefined}`): robust action behaviour in setup/update is:",
    "options": [
      "Throw on undefined",
      "No-op / remove effects so callers toggle declaratively",
      "Mount with empty text forced",
      "Skip destroy registration"
    ],
    "correctIndex": 1,
    "explanation": "Toggleable actions treat falsy params as 'off', cleaning up in update — the declarative use: idiom.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "Panel enters/exits with fade:\n\n```svelte\n{#if open}<div transition:fade={{ duration: 200 }}>Hi</div>{/if}\n```\nClosing `open`: the div:",
    "options": [
      "Vanishes instantly (transition is intro-only)",
      "Stays hidden in DOM forever",
      "Fades out over 200ms, then is removed from DOM (outro delays removal)",
      "Errors: outro needs in:/out:"
    ],
    "correctIndex": 2,
    "explanation": "`transition:` plays both directions; removal is deferred until the outro completes.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "Different entrance vs exit (slide in, quick fade out): correct directives:",
    "options": [
      "`transition:fly` both ways",
      "`animate:` directives",
      "CSS classes only",
      "`in:fly` + `out:fade={{ duration: 100 }}`"
    ],
    "correctIndex": 3,
    "explanation": "`in:`/`out:` specialise directions; `transition:` reuses one definition reversed.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "Staggered list entrance (50ms apart): per-item delay computed as:",
    "options": [
      "`transition:fly={{ delay: i * 50 }}` using each-block index i",
      "A global delay on the `<ul>`",
      "CSS `transition-delay` on parent only",
      "SetTimeout per row in markup"
    ],
    "correctIndex": 0,
    "explanation": "Delay is a transition option; passing `i * 50` from the each index staggers intros.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "loops"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "`|local` on a row's outro inside a collapsible parent: it prevents the row transition from playing when:",
    "options": [
      "The row itself is removed (intended local removal)",
      "An ancestor block (parent collapse) removes the subtree — local transitions don't bubble to ancestor causes",
      "Any update occurs",
      "Reduced motion is on"
    ],
    "correctIndex": 1,
    "explanation": "`|local` scopes transitions to their owning block: ancestor-driven removal skips them (avoiding cascades).",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "Custom transition returning css interpolation:\n\n```svelte\nfunction zoom(node, { duration = 300 }) {\n  return { duration, css: (t) => `transform: scale(${t})` };\n}\n<div transition:zoom>in</div>\n```\n`t` during intro goes:",
    "options": [
      "1 → 0 (outro direction always)",
      "Pixels of scale",
      "0 → 1 (progress), reversed on outro",
      "Duration in ms"
    ],
    "correctIndex": 2,
    "explanation": "Progress t interpolates 0→1 on intro (1→0 outro); css(t) maps it to styles.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "Rapid toggle mid-outro (reopen before fade completes): the element:",
    "options": [
      "Is destroyed mid-animation then recreated popping",
      "Errors",
      "Duplicates",
      "Reverses/continues from current progress smoothly"
    ],
    "correctIndex": 3,
    "explanation": "Bidirectional transitions are reversible mid-flight in Svelte's runtime.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "Reduced-motion respect for a fly-in drawer: appropriate adaptation is:",
    "options": [
      "Shorten/remove travel (opacity only or instant) under `prefers-reduced-motion` via media/settings",
      "Framework auto-disables (nothing to do)",
      "Increase duration for smoothness",
      "Use `|local`"
    ],
    "correctIndex": 0,
    "explanation": "Honouring reduced-motion is app-level: gentler/no spatial motion for users who request it.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "accessibility"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "```\nfly={{ y: 20, duration: 300 }}\n```\n\non a toast: it enters:",
    "options": [
      "From scale 0",
      "Offset 20px below, settling to place while fading (fly combines translate+opacity)",
      "Only fading (y ignored)",
      "From left edge always"
    ],
    "correctIndex": 1,
    "explanation": "`fly` translates from (x,y) offset to rest with opacity, per its options.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "Why does hand-rolled opacity-via-`$effect`+timeout break with `{#if}` removals while `transition:` doesn't?",
    "options": [
      "Timeouts are banned",
      "Effects can't set styles",
      "Runtime outro keeps the node alive until animation ends; manual code races the actual DOM removal",
      "CSS can't fade"
    ],
    "correctIndex": 2,
    "explanation": "Lifecycle-integrated transitions own removal timing — manual timers don't.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "effect-runes"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "A `tick` (not css) in a custom transition is used when the animation needs:",
    "options": [
      "Only colours",
      "Server rendering",
      "Easier naming",
      "Imperative per-frame work CSS interpolation can't express (canvas, measurements)"
    ],
    "correctIndex": 3,
    "explanation": "`tick(t, u)` runs JS per frame for non-CSS effects; `css` interpolator covers declarative styles.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "Sortable column reorder:\n\n```svelte\n{#each cards as card (card.id)}\n  <div animate:flip={{ duration: 250 }}>{card.title}</div>\n{/each}\n```\nDragging a card to a new position:",
    "options": [
      "Glides card (and displaced neighbours) via transform delta interpolation",
      "Snaps instantly (flip is CSS keyframes)",
      "Removes/recreates all cards",
      "Errors without transition:"
    ],
    "correctIndex": 0,
    "explanation": "`animate:flip` FLIPs moved keyed elements: final layout first, inverted transform, animated to identity.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "Removing keys from that each block breaks flip because:",
    "options": [
      "Keys are styling hooks",
      "Identity matching is how moved elements are tracked; unkeyed patching can't tell moves from edits",
      "Flip requires ids in data",
      "Compiler forbids animate without keys (any key works, unstable keys still degrade)"
    ],
    "correctIndex": 1,
    "explanation": "FLIP needs stable identity per element; positional patching defeats move detection.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "Custom flip easing/duration:\n\n```\nanimate:flip={{ duration: 300, easing: quintOut }}\n```\n\n— the options shape mirrors:",
    "options": [
      "CSS keyframe names",
      "Only class names",
      "Transition options (duration/delay/easing + css protocol)",
      "Route timings"
    ],
    "correctIndex": 2,
    "explanation": "Animate functions share the transition options protocol, easing included.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "Reduced-motion reorder: setting flip `duration: 0` results in:",
    "options": [
      "Compile error",
      "Longer glide",
      "Element hidden",
      "Instant jump to final position (no interpolation) — the motion-safe setting"
    ],
    "correctIndex": 3,
    "explanation": "Zero duration collapses invert/play phases — instant repositioning.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "Entrance of a modal vs reorder of its list items — directives respectively:",
    "options": [
      "`transition:scale` (entrance) / `animate:flip` (reorder)",
      "`animate:flip` / `transition:fade`",
      "Both `in:` only",
      "CSS only"
    ],
    "correctIndex": 0,
    "explanation": "Lifecycle entrances use transitions; spatial reordering of persistent items uses animate.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "FLIP phases for a moved row: (1) record First position, (2)... correct sequence:",
    "options": [
      "Fade, Slide, Bounce",
      "First, Last (new layout), Invert (transform back), Play (animate transform to none)",
      "Measure, Paint, Composite only",
      "Animate top/left per frame"
    ],
    "correctIndex": 1,
    "explanation": "FLIP = First/Last/Invert/Play — transform-based, no per-frame layout.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "Long list (500 rows) sorting with flip on all rows: performance relies on:",
    "options": [
      "Layout animation per row (top/left)",
      "Disabling keys",
      "Compositor transforms only — no layout thrash per frame",
      "Server sorting"
    ],
    "correctIndex": 2,
    "explanation": "Transform FLIP keeps animation on the compositor even when many rows move.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "Kanban card dropped in a new column (different each block) — flip alone:",
    "options": [
      "Animates across containers automatically",
      "Errors hard",
      "Moves DOM node for you",
      "Doesn't cross block boundaries — use transitions/layout animations for cross-container moves"
    ],
    "correctIndex": 3,
    "explanation": "`animate:` tracks order within one keyed block; cross-container moves need enter/exit transitions or shared-element techniques.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "Shuffle button randomising array order with flip present: rows:",
    "options": [
      "Animate to new slots along transformed paths",
      "Stay (order change ignored)",
      "Each recreate (state lost)",
      "Sort alphabetically instead"
    ],
    "correctIndex": 0,
    "explanation": "Any keyed reorder triggers flip interpolation for moved rows.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "A custom animate function must return:",
    "options": [
      "HTML string",
      "`{ duration, css: (t, u) => ... }` like transitions",
      "A CSS class name",
      "Nothing — animate is attribute-only"
    ],
    "correctIndex": 1,
    "explanation": "Custom animations follow the transition return protocol over the positional delta.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "Route files for `/settings/profile` page with shared settings shell:\n\n```\nsrc/routes/settings/+layout.svelte\nsrc/routes/settings/profile/+page.svelte\n```\nNavigating profile→billing (both under settings):",
    "options": [
      "Layout remounts, page swaps",
      "Full reload always",
      "Settings layout stays mounted; only the leaf page swaps (client nav diffing)",
      "Both remount"
    ],
    "correctIndex": 2,
    "explanation": "Persistent layouts are the client-navigation optimisation: shared ancestors don't remount between sibling routes.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "Shared utils import path in routes:\n\n```\nimport { formatDate } from '$lib/utils'\n```\n\nresolves via:",
    "options": [
      "Node package named $lib",
      "A CSS preprocessor",
      "Relative traversal magic",
      "SvelteKit's `$lib` alias to your lib directory (src/lib by default)"
    ],
    "correctIndex": 3,
    "explanation": "`$lib` is the configured alias for shared app code outside the routes tree.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "Programmatic navigation after save:\n\n```svelte\nimport { goto } from '$app/navigation';\nawait goto('/dashboard');\n```",
    "options": [
      "Client-side navigates (loads run, layout diff applies)",
      "Forces full reload",
      "Only works in load functions",
      "Requires form action"
    ],
    "correctIndex": 0,
    "explanation": "`goto` is the imperative router API with the same load/layout diffing as link clicks.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "Form without JS (progressive enhancement):\n\n```\n<form method=\"POST\">\n```\n\nto an action — what makes it work unenhanced?",
    "options": [
      "Nothing — actions need JS",
      "Native POST to the action endpoint; server responds and page re-renders with `form` data",
      "It falls back to GET reload",
      "Enhance polyfill required"
    ],
    "correctIndex": 1,
    "explanation": "Actions are plain HTTP handlers: no-JS posts natively, `use:enhance` merely upgrades UX.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "sveltekit",
      "forms"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "Choosing adapter for a Node VM deployment: config picks `adapter-node`, then `npm run build` + run:",
    "options": [
      "`npm run preview` in prod",
      "Static file server on dist",
      "`node build` (adapter output server, PORT/HOST env)",
      "Dev server"
    ],
    "correctIndex": 2,
    "explanation": "adapter-node emits a runnable server bundle started with `node build` under your process manager.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "Hydration check: SSR HTML shows user greeting; after JS loads it flashes to a different greeting. Likely cause:",
    "options": [
      "Adapter misconfiguration",
      "CSS order",
      "Missing adapter",
      "Hydration mismatch — client first render differs (nondeterministic markup e.g. Date/random)"
    ],
    "correctIndex": 3,
    "explanation": "Deterministic-first-render rule violated: something rendered differently server vs client initial pass.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "server-side-rendering"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "`+server.js` endpoint for webhooks vs `+page.server.js` load: endpoint file exports:",
    "options": [
      "HTTP handlers (`GET`/`POST`...) returning `Response` objects",
      "`load` returning data props",
      "Components",
      "Form actions only"
    ],
    "correctIndex": 0,
    "explanation": "Server route files answer raw HTTP (APIs/webhooks), returning Responses — a different contract from page data loads.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "Invalidating after mutation to refresh lists:\n\n```js\nimport { invalidateAll } from '$app/navigation';\nawait invalidateAll();\n```",
    "options": [
      "Reloads full page",
      "Re-runs active loads so UI reflects server state after the mutation",
      "Clears localStorage",
      "Restarts dev server"
    ],
    "correctIndex": 1,
    "explanation": "`invalidateAll` revalidates load data post-mutation (targeted `invalidate(key)` for depends-registered loads).",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "Guard before leaving a dirty form:\n\n```js\nbeforeNavigate(({ cancel }) => { if (dirty) cancel(); });\n```\nThis uses:",
    "options": [
      "CSS :has",
      "A form action",
      "Navigation lifecycle hook preventing the route change when dirty",
      "Middleware"
    ],
    "correctIndex": 2,
    "explanation": "`beforeNavigate` can cancel pending navigations — the unsaved-changes guard idiom.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "Static marketing section + dynamic app section in one project: typical setup is:",
    "options": [
      "Two frameworks",
      "CSR everywhere mandatory",
      "Separate repos required",
      "Static adapter prerenders marketing routes; app routes use SSR via platform adapter/page options as needed"
    ],
    "correctIndex": 3,
    "explanation": "Per-route prerender/ssr options + the right adapter blend static marketing with dynamic app pages.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "URL `/blog/hello-world` with folders `blog/[slug]/+page.svelte`: inside load, `params.slug` is:",
    "options": [
      "`'hello-world'`",
      "`undefined` (params need query parsing)",
      "`'[slug]'` literal",
      "The full path"
    ],
    "correctIndex": 0,
    "explanation": "Bracket segment captures one path part into `params` by name.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "Both `/blog/new` (static file) and `/blog/[slug]` exist. Visiting `/blog/new` renders:",
    "options": [
      "Dynamic page with slug='new'",
      "Static 'new' page — specificity: literal beats dynamic",
      "Error: ambiguous",
      "Whichever loads faster"
    ],
    "correctIndex": 1,
    "explanation": "Route precedence sorts static > dynamic > rest, so literals win over param siblings.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "Catch-all docs: `docs/[...path]` visited at `/docs/a/b/c` gives rest param:",
    "options": [
      "Only 'a'",
      "Query object",
      "'a/b/c' (remaining segments as splat)",
      "`undefined`"
    ],
    "correctIndex": 2,
    "explanation": "Spread segments capture the entire remaining path for catch-all routes.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "Optional locale: `[[lang]]/about` serves both `/about` and `/fr/about` because:",
    "options": [
      "Redirects rewrite /about",
      "Query fallback",
      "Middleware required",
      "Double-bracket segment is optional in the route pattern"
    ],
    "correctIndex": 3,
    "explanation": "`[[param]]` makes that segment omittable while still capturing it when present.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "Route groups: `(marketing)/pricing` + `(app)/pricing` — URLs:",
    "options": [
      "Group segment omitted from URL; only one can own /pricing at a time (choose group by layout need, not duplicate paths)",
      "Both '/pricing' ambiguous error",
      "URL includes '(marketing)'",
      "Groups add query params"
    ],
    "correctIndex": 0,
    "explanation": "Parenthesised folders organise without URL impact — duplicate final paths still collide, so groups differentiate shells not URLs.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "Integer-only ids: `[id=int]` with a matcher rejecting non-numbers — `/users/abc`:",
    "options": [
      "Matches with id='abc'",
      "Falls through to sibling/rest routes or 404 if matcher rejects",
      "Coerces to NaN then matches",
      "Throws build error"
    ],
    "correctIndex": 1,
    "explanation": "Param matchers gate segment matching; rejection passes to next candidate route.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "Error boundary placement: segment `dashboard/+error.svelte` catches errors thrown in:",
    "options": [
      "Only root layout",
      "Sibling segments",
      "That segment and its children (pages/loads below dashboard)",
      "Endpoints globally"
    ],
    "correctIndex": 2,
    "explanation": "Error files bubble to nearest ancestor boundary — dashboard errors stay inside the dashboard shell.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "Layout load data availability: `+layout.js` returns `{ user }`; nested page component receives it in:",
    "options": [
      "Nowhere — layout data is private",
      "Only via context manually",
      "Query string",
      "Page `data` prop (merged layout+page data) and parent() in loads"
    ],
    "correctIndex": 3,
    "explanation": "Layout loads feed descendants' `data` — shared fetching (session/nav) lives there.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "Link preloading tuned per-link:\n\n```\ndata-sveltekit-preload-code=\"viewport\"\n```\n\non an anchor means:",
    "options": [
      "Starts fetching that route's code/data when it enters viewport",
      "Preloads CSS only",
      "Disables preloading",
      "Forces full reload"
    ],
    "correctIndex": 0,
    "explanation": "Per-link preload strategies (off/hover/tap/viewport) trade speculation vs instant nav per link.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "performance"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "Client nav from `/items/1` to `/items/2` (same [id] route, new param):",
    "options": [
      "No load re-run (same component)",
      "Load re-runs with new params; page updates with new data (component may be reused)",
      "Full reload required",
      "Error: same-route nav blocked"
    ],
    "correctIndex": 1,
    "explanation": "Param changes invalidate that route's load inputs, refetching while the leaf component persists/reconciles.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "Page data landing:\n\n```js\n// +page.js\nexport const load = async ({ params }) => ({ post: await getPost(params.slug) });\n```\n```svelte\n<script>let { data } = $props();</script><h1>{data.post.title}</h1>\n```\nComponent receives:",
    "options": [
      "`params` directly",
      "A promise to await manually",
      "`data.post` populated by load before render",
      "Nothing until onMount fetch"
    ],
    "correctIndex": 2,
    "explanation": "Load return value becomes the page's `data` prop, available at first render (SSR or client nav).",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "Secret API key needed in load: correct file is:",
    "options": [
      "`+page.js` (universal, ships code to client)",
      "Anywhere — bundler strips secrets",
      "`+layout.svelte` script",
      "`+page.server.js` server load (code never leaves server)"
    ],
    "correctIndex": 3,
    "explanation": "`.server` suffix is the secrecy boundary: server loads run only on the server, data serialised back.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "Missing post handling in load:\n\n```js\nif (!post) error(404, 'No such post');\n```\nVisiting renders:",
    "options": [
      "Nearest `+error.svelte` with status 404 and message",
      "Page with empty data",
      "Kit dev overlay only",
      "Redirect to home silently"
    ],
    "correctIndex": 0,
    "explanation": "Thrown `error()` aborts to the error boundary with its status — controlled HTTP semantics.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "Auth gate redirect in server load:\n\n```js\nif (!locals.user) redirect(302, '/login?next=' + url.pathname);\n```",
    "options": [
      "Renders login inline",
      "HTTP redirect short-circuits the request; client nav follows to /login",
      "Throws 500",
      "Logs only"
    ],
    "correctIndex": 1,
    "explanation": "`redirect()` is control flow: server emits 3xx, router follows on client transitions.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "Slow secondary widget data shouldn't block hero paint. Streaming load shape:\n\n```js\nexport const load = async () => {\n  const hero = await getHero();           // awaited (blocks shell briefly)\n  return { hero, widget: getWidget() };    // NOT awaited → streams\n};\n```\nPage renders hero immediately, widget via `{#await data.widget}` when resolved.",
    "options": [
      "Wrong — must await everything in load",
      "Needs websockets",
      "Correct pattern — unawaited promises stream in",
      "Widget never arrives"
    ],
    "correctIndex": 2,
    "explanation": "Returning pending promises streams: shell flushes, promise values fill in as they settle.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "Targeted refresh after editing one item (others cached): load declared `depends('app:item')`; mutation completes with:",
    "options": [
      "`invalidateAll()` only option",
      "Location.reload()",
      "Nothing — loads are static",
      "`invalidate('app:item')` re-runs just dependent loads"
    ],
    "correctIndex": 3,
    "explanation": "Dependency keys scope invalidation to affected loads instead of refetching the world.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "Server load returning a class instance with methods for the client page:",
    "options": [
      "Fails serialisation (functions/methods don't cross) — return plain data, reconstruct client-side",
      "Works — devalue clones prototypes",
      "Methods become bound remotely",
      "Only connect error in dev"
    ],
    "correctIndex": 0,
    "explanation": "Load results cross the wire as data; behaviour must be rehydrated client-side from plain shapes.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "Calling internal API from server load correctly:\n\n```js\nexport const load = ({ fetch }) => fetch('/api/cart').then(r => r.json());\n```\nKit's `fetch` here:",
    "options": [
      "Is global fetch (relative URL fails)",
      "Resolves relative to origin, forwards cookies, handles same-origin internally",
      "Requires absolute URL always",
      "Is disabled in loads"
    ],
    "correctIndex": 1,
    "explanation": "Load-event fetch is origin/cookie-aware and optimised for same-app endpoints.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "Universal load re-run on client nav: navigating away and back to same route with unchanged params/parents:",
    "options": [
      "Always refetches",
      "Errors",
      "Reuses cached load result (inputs unchanged, no invalidation)",
      "Needs invalidateAll manually each time"
    ],
    "correctIndex": 2,
    "explanation": "Load caching keys on inputs; unchanged inputs reuse, invalidations/param changes refetch.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "Layout+page data merge conflict (same key from both loads): page's `data` gets:",
    "options": [
      "Layout value wins (defined later conceptually)",
      "Both as array",
      "Compile error",
      "Page load's value for same-named keys (closest wins in merge order)"
    ],
    "correctIndex": 3,
    "explanation": "Data merges root→leaf with leaf overriding — page-specific keys shadow layout defaults.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "Action + inline validation:\n\n```js\n// +page.server.js\nexport const actions = {\n  default: async ({ request }) => {\n    const data = await request.formData();\n    const email = data.get('email');\n    if (!email?.includes('@')) return fail(400, { email, error: 'Invalid email' });\n    return { success: true };\n  }\n};\n```\nPage reads failures from:",
    "options": [
      "`form` prop: `form.error` shown under the field, status 400",
      "Thrown error page",
      "Console only",
      "Query param"
    ],
    "correctIndex": 0,
    "explanation": "`fail(status, data)` returns field errors as the page's `form` prop — validation UX without error pages.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "Two submit buttons (Save draft / Publish) on one form — named actions wiring:\n\n```svelte\n<form method=\"POST\" action=\"?/publish\">...</form>\n```",
    "options": [
      "Impossible — one action per page",
      "Export both `save` and `publish` actions; forms select via `?/name` action attribute",
      "Duplicate forms with different page routes",
      "Client onclick only"
    ],
    "correctIndex": 1,
    "explanation": "Multiple exported actions per page are addressed by query-style action URLs.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "Enhanced submit with pending state:\n\n```svelte\n<form method=\"POST\" use:enhance={({ submitting }) => { saving = submitting; return async ({ update }) => { await update(); }; }}>...\n```",
    "options": [
      "Enhance breaks server actions",
      "Needs JavaScript framework routing",
      "Works — enhance exposes submitting lifecycle and update applies result",
      "Submitting is always false"
    ],
    "correctIndex": 2,
    "explanation": "`use:enhance` intercepts POSTs via fetch, surfaces lifecycle state, and applies action results without reload.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "Post/Redirect/Get after create-comment action to prevent refresh-resubmit:",
    "options": [
      "Return `{success}` and stay (refresh reposts)",
      "Disable F5",
      "Client-side history replace only",
      "After mutation `redirect(303, '/posts/1#comment-5')` — refresh re-GETs"
    ],
    "correctIndex": 3,
    "explanation": "303-after-POST (PRG) makes refresh safe: the browser re-GETs the landing page instead of re-POSTing.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "Avatar upload action reading the file:\n\n```js\nconst file = formData.get('avatar');\nif (file instanceof File) await saveAvatar(userId, file);\n```\nFile arrives server-side as:",
    "options": [
      "A `File`/`Blob` entry in FormData (multipart)",
      "A path string from bind:files",
      "Base64 automatically",
      "Nothing — uploads need endpoints only"
    ],
    "correctIndex": 0,
    "explanation": "Multipart bodies parse into FormData on the server; the File entry is read/validated/stored there.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "bindings"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "Client validation passed but attacker posts raw curl bypassing JS. Server must:",
    "options": [
      "Trust the post (client checked)",
      "Re-validate/sanitise server-side — actions are the security boundary",
      "Reject non-enhanced posts",
      "Require enhance"
    ],
    "correctIndex": 1,
    "explanation": "Progressive enhancement's corollary: server actions must be correct for arbitrary HTTP, JS or not.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "After enhanced delete-action succeeds, list still shows item. Missing step:",
    "options": [
      "CSS refresh",
      "Hard reload the browser",
      "Invalidate the list load (`depends` key/`invalidateAll`) or return updated data so reads reconcile",
      "Clear $state manually"
    ],
    "correctIndex": 2,
    "explanation": "Mutations must invalidate dependent reads; otherwise cached load data keeps showing stale rows.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "Reading multi-select values in an action: `formData.getAll('tags')` returns:",
    "options": [
      "Single comma string only",
      "`null` always",
      "Keys of the form",
      "Array of all submitted `tags` values (one per checked option)"
    ],
    "correctIndex": 3,
    "explanation": "Repeated field names collect via `getAll` — the standard multi-value FormData read.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "`form` prop before any submission on page load is:",
    "options": [
      "`null` (guard `{#if form}`)",
      "`{}` empty object",
      "Last session's result from localStorage",
      "Full FormData"
    ],
    "correctIndex": 0,
    "explanation": "No action run yet ⇒ `form` is null; templates guard before reading fields.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "Optimistic enhance update (show row instantly, reconcile on result): enhance callback's returned `update` hook should:",
    "options": [
      "Be avoided — optimistic is impossible",
      "Apply optimistic local change before awaiting, then `await update()` to merge server result/rollback",
      "Disable the action",
      "Reload page"
    ],
    "correctIndex": 1,
    "explanation": "Enhance callbacks can mutate local UI optimistically, then apply the server outcome via update().",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "Prerendered route config:\n\n```js\n// +page.js\nexport const prerender = true;\n```\nAt build time SvelteKit:",
    "options": [
      "Skips the route",
      "Defers all data to client",
      "Renders it (with its load) to static HTML in the output",
      "Requires adapter-node"
    ],
    "correctIndex": 2,
    "explanation": "Prerender bakes the route at build — correct when data doesn't depend on the request.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "Top-level `window` access crashing SSR:\n\n```svelte\n<script>const w = window.innerWidth;</script>\n```\nCorrect fix:",
    "options": [
      "Wrap whole app in try/catch",
      "Add jsdom dependency",
      "Set ssr=false always",
      "Guard with `browser` from `$app/environment` or defer to `$effect`/`onMount`"
    ],
    "correctIndex": 3,
    "explanation": "Server has no window: init-time browser access must be client-gated or mount-deferred.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "Hydration mismatch from\n\n```\n<p>{new Date().getFullYear()}</p>\n```\n\nvs client year boundary: symptom is:",
    "options": [
      "Dev warning + potential re-render flash because server/client first renders differ",
      "Faster load",
      "SEO loss only",
      "CSS breakage"
    ],
    "correctIndex": 0,
    "explanation": "Nondeterministic render output breaks adopt-server-HTML; compute deterministically or set after mount.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "SPA-only route segment:\n\n```\nexport const ssr = false;\n```\n\nin its layout makes:",
    "options": [
      "Prerender it",
      "Empty shell served; app renders entirely client-side (no SSR HTML for that subtree)",
      "Endpoints only",
      "Static adapter required"
    ],
    "correctIndex": 1,
    "explanation": "`ssr=false` opts the subtree into CSR shells — trading SEO/first paint for pure client rendering.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "Per-request user in server load: correct carrier is:",
    "options": [
      "Module-level `let currentUser`",
      "A writable store module",
      "`event.locals.user` set by hooks (per-request object)",
      "URL query always"
    ],
    "correctIndex": 2,
    "explanation": "`locals` is created per request — safe for user/session; module globals leak across requests.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "Content-only docs page with zero interactivity:\n\n```\nexport const csr = false\n```\n\ngives:",
    "options": [
      "No HTML at all",
      "CSR shell (opposite)",
      "Prerender error",
      "Server HTML with no hydration JS shipped for that route (lighter page)"
    ],
    "correctIndex": 3,
    "explanation": "`csr=false` renders server HTML without client JS interactivity — ideal for static text pages.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "performance"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "Streaming shell: layout+hero render instantly while slow comments load streams: mechanism is:",
    "options": [
      "Unawaited promise in load data + `{#await}` blocks, flushed as chunks",
      "Websocket push",
      "Client polling",
      "Service worker"
    ],
    "correctIndex": 0,
    "explanation": "Streaming SSR flushes resolved shell first; pending regions fill in over the same response.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "Trailing slash canonicalisation\n\n```\nexport const trailingSlash = 'always';\n```\n\naffects:",
    "options": [
      "Font display",
      "Whether route URLs end with `/` (redirects/links normalised accordingly)",
      "Animation duration",
      "Image sizes"
    ],
    "correctIndex": 1,
    "explanation": "The option normalises URL form so links/redirects/canonicals stay consistent site-wide.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "routing"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "Prerendering a personalised inbox page (per-user data) would:",
    "options": [
      "Work — build has user tokens",
      "Fail only in dev",
      "Bake one/no user's HTML for everyone (wrong/leaky) — must SSR per request instead",
      "Auto-personalise at edge"
    ],
    "correctIndex": 2,
    "explanation": "Build-time output can't vary per visitor; request-dependent pages need runtime SSR.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "`window.matchMedia` read inside `$effect` (not top level): SSR behaviour is:",
    "options": [
      "Crashes server",
      "Runs during SSR after render",
      "Needs ssr=false globally",
      "Effect doesn't run on server; runs after mount on client — safe pattern"
    ],
    "correctIndex": 3,
    "explanation": "Effects are client-phase: browser APIs inside them never execute during SSR.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "effect-runes"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "Given a `.svelte` file, `compile(source)` from `svelte/compiler` returns:",
    "options": [
      "Compiled JS code (+ css/warnings metadata) for bundlers/tooling",
      "Rendered HTML string",
      "A running component",
      "TypeScript types"
    ],
    "correctIndex": 0,
    "explanation": "The compiler API transforms source into JS/CSS modules — the engine Vite plugins invoke per file.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "Unbalanced block bug:\n\n```svelte\n{#if ready}<p>Go</p>\n<p>After</p>\n```\n(missing `{/if}`) — compiler:",
    "options": [
      "Auto-closes at EOF silently",
      "Hard parse error pointing at the unclosed block",
      "Warning only",
      "Renders After outside conditionally"
    ],
    "correctIndex": 1,
    "explanation": "Block tags must balance explicitly; missing closes are parse errors with location info.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "template-syntax"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "`css: 'external'` compile option changes output so:",
    "options": [
      "Styles are dropped",
      "SSR disabled",
      "Component CSS emitted separately for the bundler to collect/link",
      "JS inlined into HTML"
    ],
    "correctIndex": 2,
    "explanation": "External CSS mode lets build pipelines extract per-component stylesheets instead of JS-injected styles.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "Dev-mode compile (`dev: true`) adds value when a child mutates a prop:",
    "options": [
      "Nothing in prod or dev",
      "Faster builds",
      "Automatic fixes applied",
      "Runtime ownership warnings catching prop mutation mistakes during development"
    ],
    "correctIndex": 3,
    "explanation": "Dev assertions surface data-flow violations (mutating props, effect loops) that prod strips for size/speed.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "devtools"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "Unused CSS selector `.ghost` warning: most likely cause is:",
    "options": [
      "No element with class ghost exists in this component's static markup (maybe @html/child content)",
      "CSS is minified",
      "Specificity too low",
      "File too large"
    ],
    "correctIndex": 0,
    "explanation": "Warnings mean selectors match nothing the compiler generated — dead rule or wrong scoping assumption.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "styling"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "Forcing runes semantics project-wide during codemod: compile option:",
    "options": [
      "`ssr: true`",
      "`runes: true` treats all components as runes-mode",
      "`css: 'none'`",
      "`dev: false`"
    ],
    "correctIndex": 1,
    "explanation": "The runes compiler flag opts every component in — migration scaffolding for incremental rewrites.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "runes"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "A11y warning 'click handler on div without keyboard handler' should be fixed by:",
    "options": [
      "Suppressing compiler warnings",
      "Inline `onclick` via addEventListener",
      "Using a real `<button>` (or adding role/tabindex/keyboard handling per ARIA practices)",
      "Renaming the div"
    ],
    "correctIndex": 2,
    "explanation": "Warnings encode accessibility contracts; the fix is semantic elements/keyboard support, not suppression.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "accessibility"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "Why does editing template structure not need a virtual-DOM diff at runtime? Because:",
    "options": [
      "Browsers cache DOM",
      "Svelte re-renders innerHTML",
      "SSR pre-renders everything",
      "Compiler emitted targeted updates per binding/effect at build time"
    ],
    "correctIndex": 3,
    "explanation": "Static template knowledge becomes surgical DOM code — no runtime tree reconciliation.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "Plain Vite app suddenly fails parsing `.svelte` imports after refactor. First check:",
    "options": [
      "Svelte plugin still registered in `vite.config` plugins array",
      "CSS file",
      "Node version",
      "Browser cache"
    ],
    "correctIndex": 0,
    "explanation": "Without plugin-svelte registered, Vite treats `.svelte` as JS and parse-errors ensue.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "Dead branch pruning example:\n\n```\n{#if false}\n```\n\nsubtree in a component — bundler/compiler outcome:",
    "options": [
      "Always shipped",
      "Statically-false branches can be eliminated from output (with minifier)",
      "Runtime error",
      "Forced SSR"
    ],
    "correctIndex": 1,
    "explanation": "Compile-time knowledge + tree-shaking/minification removes unreachable component code.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "Minimal Vite+Svelte config:\n\n```js\nimport { defineConfig } from 'vite';\nimport { svelte } from '@sveltejs/vite-plugin-svelte';\nexport default defineConfig({ plugins: [svelte()] });\n```\nRemoving `svelte()` from plugins array causes:",
    "options": [
      "Only HMR loss",
      "Faster builds, same output",
      "`'.svelte'` imports fail to parse/compile (plugin does compilation)",
      "Routing breaks only"
    ],
    "correctIndex": 2,
    "explanation": "The plugin is the `.svelte` compilation+HMR pipeline in Vite; registration is what activates it.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "TypeScript in components with plain Vite: setup needs (besides plugin):",
    "options": [
      "Nothing — plugin type-checks fully",
      "Webpack",
      "Babel only",
      "`sveltePreprocess`/lang=\"ts\" handling for transpile, plus svelte-check for real checking"
    ],
    "correctIndex": 3,
    "explanation": "Fast transpile strips types; preprocessing + svelte-check provide the checked experience.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "Editing a component's markup in dev: HMR should:",
    "options": [
      "Hot-swap that component subtree in place (state preserved where feasible)",
      "Reload page and lose all state always",
      "Require rebuild",
      "Only update CSS"
    ],
    "correctIndex": 0,
    "explanation": "Plugin HMR boundaries re-render changed components without full reloads.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "Hot-editing `<script module>` shared state: HMR result for module variables:",
    "options": [
      "Preserved magically",
      "Module re-evaluates — shared state reinitialises (expected boundary)",
      "Compile error",
      "Ignored edits"
    ],
    "correctIndex": 1,
    "explanation": "Module-level state lives outside instances; swapping the module resets it by construction.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "components"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "Library shipping `.svelte` source consumed by Vite app: prebundling (optimizeDeps) may need:",
    "options": [
      "Nothing ever",
      "Forced SSR",
      "Exclusion so plugin compiles its files rather than esbuild prebundling them as JS",
      "CSS extraction only"
    ],
    "correctIndex": 2,
    "explanation": "Esbuild can't compile `.svelte`; source-shipping libs rely on plugin processing in the dep graph.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "performance"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "SCSS inside `<style lang=\"scss\">` fails to compile in Vite+Svelte: missing piece is:",
    "options": [
      "Adapter",
      "A store",
      "Route config",
      "Preprocessor wiring (sveltePreprocess + sass) so style transforms run before Svelte compiles"
    ],
    "correctIndex": 3,
    "explanation": "Non-CSS style languages need preprocessor transforms ahead of the Svelte compiler.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "styling"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "In SvelteKit, who compiles `.svelte` files — Kit's plugin or plugin-svelte?",
    "options": [
      "Kit stacks on Vite; plugin-svelte still handles component compilation/HMR underneath",
      "Kit alone (plugin-svelte unused)",
      "Browser at runtime",
      "Adapter"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit is a Vite-plugin framework; component compilation remains plugin-svelte's job.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "`npm run build` (plugin-only app) vs Kit build difference:",
    "options": [
      "Identical",
      "Kit adds routing/SSR/adapter output beyond component bundling",
      "Plugin build includes adapters",
      "Neither bundles"
    ],
    "correctIndex": 1,
    "explanation": "The plugin compiles components; Kit layers app-framework build steps on top.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "deployment"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "Types stripped but errors invisible in dev until CI: because Vite transpile:",
    "options": [
      "Type-checks fully (CI redundant)",
      "Emits JS with types embedded",
      "Esbuild strips types without checking — run `svelte-check` in CI/editor for diagnostics",
      "Fails on any type error"
    ],
    "correctIndex": 2,
    "explanation": "Speed-first transpilation ≠ checking; svelte-check is the gate.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "Config audit: `plugins: [svelte()]` imported but `vite.config` also lists a second stale svelte plugin instance — likely outcome:",
    "options": [
      "Faster HMR",
      "SSR auto-enabled",
      "Nothing, harmless always",
      "Duplicate processing/conflicts — keep one registration"
    ],
    "correctIndex": 3,
    "explanation": "Double registration double-processes files; one plugin instance per pipeline is the contract.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "Typed props catch this parent mistake at compile time:\n\n```svelte\n<!-- Child: interface Props { count: number; label?: string } -->\n<Child count=\"three\" />\n```",
    "options": [
      "svelte-check error: string not assignable to number",
      "Runtime shows 'three'",
      "Silent coercion to 3",
      "Warning only in prod"
    ],
    "correctIndex": 0,
    "explanation": "Cross-component prop checking is a language-tools feature — wrong attribute types fail before runtime.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "Handler param typing without annotation:\n\n```svelte\n<button onclick={(e) => save(e.currentTarget.dataset.id)}>x</button>\n```\n`e` is inferred as:",
    "options": [
      "`any`",
      "`MouseEvent` with typed currentTarget (HTMLElement)",
      "`Event` only, dataset unknown",
      "`undefined`"
    ],
    "correctIndex": 1,
    "explanation": "Attribute-context typing infers the specific DOM event type and its target element.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "events"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "Generic list component:\n\n```svelte\n<script generics=\"T\">\n  let { items }: { items: T[] } = $props();\n</script>\n```\nParent passes `string[]`: inside, `items[0]` typed:",
    "options": [
      "`any`",
      "Error: generics need explicit param",
      "`string` (inferred from usage)",
      "`unknown`"
    ],
    "correctIndex": 2,
    "explanation": "`<script generics>` makes the component polymorphic over the caller's element type.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "components"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "`svelte-check` in CI fails but `npm run build` passes. Explanation:",
    "options": [
      "Build type-checks (bug in CI)",
      "CI misconfigured necessarily",
      "Types affect runtime bundle",
      "Vite/esbuild strips types without checking; svelte-check is the separate gate that found real errors"
    ],
    "correctIndex": 3,
    "explanation": "Green build ≠ type-correct: transpilation skips checking by design.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "Snippet prop typing: `row: Snippet<[Item]>` — calling\n\n```\n{@render row()}\n```\n\n(no arg) is:",
    "options": [
      "Type error: Snippet<[Item]> requires one Item argument",
      "Fine (undefined passed)",
      "Runtime-only warning",
      "Auto-filled with default Item"
    ],
    "correctIndex": 0,
    "explanation": "Snippet types are function signatures; arity/types checked at render call sites.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "snippets"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "Reactive logic typed across files:\n\n```ts\n// cart.svelte.ts\nexport class Cart { items = $state<Item[]>([]); }\n```\nA `.ts` (non-svelte) helper importing Cart:",
    "options": [
      "Loses runes (Cart file handles it)",
      "Works — runes live in the `.svelte.ts` definition; importers just use the typed class",
      "Must also be `.svelte.ts` to import",
      "Types erased at boundary"
    ],
    "correctIndex": 1,
    "explanation": "Only rune-declaring files need the extension; consumers import normally-typed modules.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "runes"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "Untrusted API JSON assigned to a typed `$state<Item[]>` without guards is:",
    "options": [
      "Safe (types validate runtime)",
      "Checked by svelte-check at runtime",
      "Unsafe — types erase; validate/sanitise external data at runtime regardless of annotations",
      "Impossible to assign"
    ],
    "correctIndex": 2,
    "explanation": "TS is compile-time only: boundary data needs runtime validation.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "Required vs optional prop in interface: `label?: string` parent omits it — child\n\n```\nlet { label = 'Save' }\n```\n\ngets:",
    "options": [
      "Type error at child",
      "`undefined` stringified",
      "Both",
      "'Save' (default fills undefined)"
    ],
    "correctIndex": 3,
    "explanation": "Optional props + destructuring defaults compose into safe fallbacks.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "Editor shows squiggle in template expression `{user.name}` where `user: User | undefined`: meaning:",
    "options": [
      "Strict null checks flag possible undefined — guard or optional-chain",
      "Runtime crash imminent",
      "CSS issue",
      "Ignore — templates unchecked"
    ],
    "correctIndex": 0,
    "explanation": "Template expressions are type-checked too; strict-null diagnostics catch unguarded optional reads.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "template-syntax"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "Callback prop signature safety:\n\n```svelte\n<!-- Child Props: onsave: (id: number) => void -->\n<!-- Parent: onsave={(id) => select(id)} where select expects string -->\n```",
    "options": [
      "Fine — callbacks unchecked",
      "Type error at parent: handler param/return mismatch vs declared signature",
      "Runtime coercion number→string",
      "Warning suppressed automatically"
    ],
    "correctIndex": 1,
    "explanation": "Function prop types are checked contravariantly at usage sites by the language tools.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "Component test setup:\n\n```js\nimport { render, screen } from '@testing-library/svelte';\nimport Counter from './Counter.svelte';\ntest('increments', async () => {\n  render(Counter);\n  await userEvent.click(screen.getByRole('button', { name: /increment/i }));\n  expect(screen.getByText('1')).toBeInTheDocument();\n});\n```\nThis test needs in Vitest config:",
    "options": [
      "Nothing (Vitest parses .svelte)",
      "Cypress runner",
      "jsdom environment + svelte Vite plugin to compile imports",
      "Server running"
    ],
    "correctIndex": 2,
    "explanation": "Tests compile through Vite: plugin-svelte + a DOM environment (jsdom) make component rendering possible.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "Query choice for a labelled email field: most user-centric is:",
    "options": [
      "`container.querySelector('input[name=email]')`",
      "`getByTestId('email-input')` required",
      "`getByPlaceholderText` only",
      "`screen.getByLabelText(/email/i)` — also verifies accessible name"
    ],
    "correctIndex": 3,
    "explanation": "Label queries traverse the accessibility tree — the test fails exactly when AT users would struggle.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "```\ngetByRole('button', { name: 'Save' })\n```\n\nfails though a `<button>Save</button>` exists. Likely cause:",
    "options": [
      "Accessible name isn't 'Save' (e.g. aria-label overrides, nested hidden text, or wrong element rendered)",
      "Role queries don't match text buttons",
      "Testing Library bans role queries",
      "Button needs data-testid"
    ],
    "correctIndex": 0,
    "explanation": "Name computation follows accName rules: aria-label wins, hidden subtrees excluded — debug the accessible name, not the tag.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "Typing simulation fidelity: `userEvent.type(input, 'Ada')` vs `fireEvent.input(...)` — former also exercises:",
    "options": [
      "Nothing extra",
      "Focus, keydown/keypress/input sequencing and selection — closer to real typing bugs",
      "Server round-trip",
      "SSR"
    ],
    "correctIndex": 1,
    "explanation": "User-event models the full input pipeline, catching handler bugs single-event dispatches miss.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "Test isolation failure: second test finds first test's Counter still in DOM. Fix:",
    "options": [
      "Increase timeout",
      "Reorder tests",
      "Enable auto-cleanup / call cleanup() (unmount) between tests",
      "Use snapshots"
    ],
    "correctIndex": 2,
    "explanation": "Rendered components persist in jsdom unless unmounted — cleanup restores isolation.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "Unit-testing a load function (no server):\n\n```js\nconst data = await load({ params: { id: '1' }, fetch: mockFetch, parent: async () => ({}), url: new URL('http://x/items/1') });\n```",
    "options": [
      "Impossible without dev server",
      "Must render page first",
      "Needs e2e only",
      "Works — stub the event's fetch/parent and assert data/errors"
    ],
    "correctIndex": 3,
    "explanation": "Loads are pure-ish async functions of their event: stubbing makes them unit-testable.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "E2E (Playwright) vs jsdom component test for hydration flash bugs:",
    "options": [
      "Real browser e2e — hydration/network/layout realities jsdom can't model",
      "jsdom catches layout flashes better",
      "Both identical",
      "Snapshots catch flashes"
    ],
    "correctIndex": 0,
    "explanation": "Subsecond paint/hydration behaviour needs a real browser engine.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "server-side-rendering"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "Snapshot-only suite for a wizard passes while steps are broken. Reason:",
    "options": [
      "Snapshots execute logic",
      "Snapshots pin markup shape, not behaviour — interaction assertions missing",
      "Wizard can't be tested",
      "jsdom limitation only"
    ],
    "correctIndex": 1,
    "explanation": "Shape-pinning without behavioural queries lets broken flows render familiar-looking corpses.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "Async update assertion flake (`findBy` vs `getBy`): after click, result arrives via fetch. Correct query style:",
    "options": [
      "`getByText` immediately (sync)",
      "SetTimeout sleep 2000",
      "`await screen.findByText(...)` waits for async appearance",
      "Retry render manually"
    ],
    "correctIndex": 2,
    "explanation": "`findBy*` async queries retry until timeout — the non-flaky pattern for async UI.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "A11y regression caught by tests: icon-only button without label fails `getByRole('button', {name})`. Fix in component:",
    "options": [
      "Add data-testid",
      "Wrap in div with title attr only",
      "Change role to link",
      "Add `aria-label` (accessible name) to the icon button"
    ],
    "correctIndex": 3,
    "explanation": "Role+name queries enforce accessible naming — the test is doing a11y review for free.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "Debugging a stale derived in dev: fastest code-side tool is:",
    "options": [
      "Temporarily adding `$inspect(derivedValue)` (auto-stripped in prod) to log its changes",
      "Commenting out halves of app",
      "Rebuilding prod repeatedly",
      "Adding window globals"
    ],
    "correctIndex": 0,
    "explanation": "`$inspect` traces reactive values over time in dev and disappears from production output.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "runes"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "Devtools extension shows nothing for a production build because:",
    "options": [
      "Extension is broken",
      "Instrumentation (component tree/state hooks) is dev-build only; prod strips it",
      "Browser blocks prod",
      "App code opts out per component"
    ],
    "correctIndex": 1,
    "explanation": "Inspection hooks ship only in dev compiler output — by design, for size and safety.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "Live-editing a value in Devtools shows correct render, but real flow still broken. Next step:",
    "options": [
      "Ship manual editinginstructions to users",
      "Disable Devtools",
      "Trace which handler/code path should produce that value and fix it there",
      "Freeze state in prod"
    ],
    "correctIndex": 2,
    "explanation": "Manual edits test hypotheses ('would X render?'), not the production path — fix the producer.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "Hydration mismatch overlay in dev points at a `<span>` with different text server vs client. Inspect for:",
    "options": [
      "CSS specificity",
      "Missing adapter",
      "Bundle size",
      "Nondeterministic render (Date.now/random/locale) differing between passes"
    ],
    "correctIndex": 3,
    "explanation": "The overlay diffs hydration nodes — find the first divergent text/attr and its nondeterministic source.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "server-side-rendering"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "```\n{@debug draft, saved}\n```\n\nleft in a component: production bundle impact:",
    "options": [
      "Stripped by compiler in prod (dev-only aid) — but remove habitually regardless",
      "Logs user data to console in prod",
      "Breaks SSR",
      "Doubles bundle"
    ],
    "correctIndex": 0,
    "explanation": "Debug tags are dev-stripped; plain console.logs are not — know which helper you're using.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "template-syntax"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "Effect loop hunt: effect re-runs without clicks. Efficient trace:",
    "options": [
      "Guess dependencies",
      "`console.trace` in effect + Devtools state watch to see which write retriggers it",
      "Disable effects globally",
      "Add sleeps"
    ],
    "correctIndex": 1,
    "explanation": "Stack traces reveal the triggering write chain that cleared the effect's read set.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "Kit dev terminal shows load timings per request. A page's data didn't update after mutation — check there for:",
    "options": [
      "Fonts",
      "CSS order",
      "Whether the load re-ran or was served from cache/invalidation missed",
      "Image formats"
    ],
    "correctIndex": 2,
    "explanation": "Request/load logging answers 'did it refetch?' instantly vs guessing at invalidation.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "load-functions"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "Stray `console.log` shipped to prod leaks form values. Prevention pair:",
    "options": [
      "Devtools solves it",
      "SSR stripping",
      "Minifier removes logs (not reliably)",
      "Lint rule against console + code review; `$inspect`/`{@debug}` auto-strip but console.* don't"
    ],
    "correctIndex": 3,
    "explanation": "Know the strip boundary: Svelte debug helpers vanish in prod, raw console statements remain.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "Performance panel shows long tasks during list filter typing, Devtools shows correct state. Diagnosis split:",
    "options": [
      "Cost bug (reflow/render work) — profile/layout-thrash territory, distinct from causality",
      "State bug (Devtools would show stale)",
      "Compiler bug",
      "Adapter bug"
    ],
    "correctIndex": 0,
    "explanation": "Correct-but-slow ≠ incorrect: traces separate update causality from per-frame cost.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "Before filing 'effect runs twice' mystery, dev-mode double-check is:",
    "options": [
      "Assume framework bug",
      "Verify actual runs with counters/logs in dev (StrictMode-style double-invocation expectations differ; Svelte dev effects follow mount semantics)",
      "Disable warnings",
      "Upgrade blindly"
    ],
    "correctIndex": 1,
    "explanation": "Measure first: counters distinguish real double-runs from logging/HMR artefacts before blaming the runtime.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "Clickable card implemented as `<div onclick>` draws a11y warning + keyboard dead-end. Correct conversion:",
    "options": [
      "Add tabindex only",
      "Add title attribute",
      "Use `<button>`/`<a>` semantics (or full ARIA widget pattern with keyboard handling) — native elements carry the contract",
      "Suppress warning"
    ],
    "correctIndex": 2,
    "explanation": "Native interactive elements provide focus/activation/role; a div must recreate all of it (usually better to switch element).",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "Icon-only delete button needs screen-reader name. Minimal correct markup:",
    "options": [
      "`<button><svg…/></button>` (icon descriptive enough)",
      "`<button title=\"Delete\">` alone suffices everywhere",
      "Alt text on button",
      "`<button aria-label=\"Delete item\"><svg aria-hidden=\"true\">…</button>`"
    ],
    "correctIndex": 3,
    "explanation": "Icon-only controls need explicit accessible names; decorative SVGs are hidden from AT.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "Search results update asynchronously; screen-reader users hear nothing. Fix:",
    "options": [
      "Wrap results count/list in `aria-live=\"polite\"` region announcing changes without focus theft",
      "Move focus to results each keystroke",
      "Increase font size",
      "Auto-refresh page"
    ],
    "correctIndex": 0,
    "explanation": "Live regions announce dynamic changes while keyboard focus stays in the search field.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "Field error association:\n\n```svelte\n<input id=\"email\" aria-invalid={!!error} aria-describedby={error ? 'email-err' : undefined}>\n{#if error}<p id=\"email-err\">{error}</p>{/if}\n```",
    "options": [
      "Colour-only error (red border) suffices",
      "This pattern: describedby+invalid ties message to field for AT",
      "Placeholder shows error",
      "Alert() popup"
    ],
    "correctIndex": 1,
    "explanation": "Programmatic error association makes validation perceivable beyond colour.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "Modal focus flow bug: opens but Tab escapes to background page. Required pattern:",
    "options": [
      "`position:fixed` is enough",
      "Autofocus close button only",
      "Focus into dialog on open, trap Tab within, restore focus to trigger on close, Esc dismisses",
      "Inert background is optional garnish"
    ],
    "correctIndex": 2,
    "explanation": "Dialog keyboard contract: entry focus, containment, restoration — visual overlay alone doesn't provide it.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "component-composition"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "`outline: none` global reset with no replacement: keyboard users lose:",
    "options": [
      "Nothing (mouse unaffected)",
      "Tab order itself",
      "Click handlers",
      "Visible focus position — navigation becomes blind"
    ],
    "correctIndex": 3,
    "explanation": "Focus visibility is the keyboard cursor; removing outlines demands a styled replacement (`:focus-visible`).",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "styling"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "Fly-in drawer triggers vestibular complaints. Respecting `prefers-reduced-motion` means:",
    "options": [
      "Under the media query, swap spatial fly for instant/fade-only transitions",
      "Disable all CSS",
      "Remove the drawer",
      "Increase duration"
    ],
    "correctIndex": 0,
    "explanation": "Reduced-motion users get non-spatial or instant transitions instead of travel animations.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "transitions"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "Label association win:\n\n```svelte\n<label for=\"pw\">Password</label><input id=\"pw\" type=\"password\">\n```\nClicking the label text:",
    "options": [
      "Does nothing special",
      "Focuses the password field (and names it for AT)",
      "Submits the form",
      "Errors: for is legacy"
    ],
    "correctIndex": 1,
    "explanation": "`for`/`id` pairing gives accessible naming + label-click focusing free.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "Slider built from divs: keyboard minimum per ARIA slider pattern:",
    "options": [
      "Mouse drag only",
      "Tab only, no arrows",
      "Focusable (tabindex=0), arrow keys adjust value, Left/Right/Home/End semantics with aria-valuenow/min/max",
      "Placeholder text"
    ],
    "correctIndex": 2,
    "explanation": "Custom widgets must implement their role's full keyboard interaction model.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "Compiler a11y warning on `<img>` without alt during build — treat as:",
    "options": [
      "Cosmetic; ship it",
      "Add title instead",
      "Suppress svelte-check",
      "Fix: meaningful alt or `alt=\"\"` for decorative images (screen readers read filename otherwise)"
    ],
    "correctIndex": 3,
    "explanation": "Alt text is the image's accessible name; decorative images explicitly empty-alt to stay silent.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "Filtering a 10k-row table by typing: only matching rows' DOM updates — mechanism is:",
    "options": [
      "Fine-grained effects: only rows reading changed filter/data re-run/patch",
      "Whole-table innerHTML rewrite",
      "Server round-trip per keystroke required",
      "CSS :has filtering"
    ],
    "correctIndex": 0,
    "explanation": "Signal-scoped updates avoid diffing the entire tree per keystroke — the core perf dividend.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "Hidden analytics panel with timers keeps burning CPU while display:none. Better: `{#if}` destroy it when hidden — trade-off accepted:",
    "options": [
      "None — timers pause under CSS hiding",
      "State resets on reopen; gains freed effects/timers while hidden",
      "Focus kept automatically",
      "Always slower"
    ],
    "correctIndex": 1,
    "explanation": "Mounted-hidden still runs effects; destruction frees resources at the cost of recreating state.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "Layout thrash in an `$effect`:\n\n```svelte\n$effect(() => { const h = el.offsetHeight; el.style.height = h + extra + 'px'; });\n```\nFix pattern:",
    "options": [
      "Add more reads",
      "Wrap in setTimeout",
      "Batch all layout reads first, then writes (or observe via ResizeObserver/transforms)",
      "Disable effects"
    ],
    "correctIndex": 2,
    "explanation": "Interleaved read→write forces synchronous reflow per cycle; separating phases eliminates thrash.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "effect-runes"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "Keyed list reorder of 200 items with inputs: keys save you from:",
    "options": [
      "Styling work",
      "Type checking",
      "SSR",
      "Repaired-by-position patching that misplaces focus/input state and touches every row"
    ],
    "correctIndex": 3,
    "explanation": "Identity moves minimise DOM writes and preserve per-row focus/state during reorders.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "loops"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "Route chunk audit: initial JS huge despite small page. Likely cause:",
    "options": [
      "Heavy lib imported wholesale (default import) defeating tree-shaking on the initial route chunk",
      "Scoped CSS",
      "Svelte runtime size",
      "Prerendering"
    ],
    "correctIndex": 0,
    "explanation": "Import shape + sideEffects flags determine what ships; named ESM imports shake better.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "Offscreen chart derived from shared state recomputes on every tick though invisible. Lazy-derived optimisation:",
    "options": [
      "Nothing — deriveds are eager",
      "Derived only computes when a visible reader pulls it; hidden panels cost ~0",
      "Convert to store (eager)",
      "Poll instead"
    ],
    "correctIndex": 1,
    "explanation": "Pull-based evaluation: invalidation is cheap flags until someone reads.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "derived-runes"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "Animating width on a growing card (60fps target) janks; switching to transform scale:",
    "options": [
      "Changes semantics wrongly",
      "Requires keys",
      "Moves animation to compositor (no per-frame layout) — smoother",
      "Disables transitions"
    ],
    "correctIndex": 2,
    "explanation": "Transforms/opacity composite without reflow; layout properties reflow every frame.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "transitions"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "Hover-preload on every nav link fires dozens of load fetches on a mega-menu. Tuning:",
    "options": [
      "Preload viewport everywhere",
      "Disable routing",
      "Inline all data in HTML",
      "Restrict strategic links to hover/tap preload; keep data-heavy routes off/hover"
    ],
    "correctIndex": 3,
    "explanation": "Preload strategy is per-link budgeting: speculation where it pays, restraint where data is pricey.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "Video editor panel must retain playhead when tabbing away/back: perf-correct choice is:",
    "options": [
      "Keep mounted + pause its effects when hidden (CSS visibility) — recreate cost/state loss outweighs idle cost",
      "`{#if}` destroy (recreate cheap)",
      "Prerender it",
      "Move to server"
    ],
    "correctIndex": 0,
    "explanation": "Stateful/expensive subtrees justify mounted-hidden with effect pausing over destroy/recreate.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "Bundle grew after adding a chart library only used in settings (rare route): fix via:",
    "options": [
      "Bigger server",
      "Route-level code-splitting/dynamic import so chart chunk loads only on settings route",
      "Inlining into CSS",
      "Disabling tree-shaking"
    ],
    "correctIndex": 1,
    "explanation": "Per-route/dynamic chunks keep rare-route weight off the initial path.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "Static docs site deploy config:\n\n```js\n// svelte.config.js\nimport adapter from '@sveltejs/adapter-static';\nexport default { kit: { adapter: adapter() } };\n```\nWith all routes prerenderable, output is:",
    "options": [
      "A Node server bundle",
      "Edge functions",
      "Static HTML/assets servable by any static host/CDN",
      "Nothing until adapter-node added"
    ],
    "correctIndex": 2,
    "explanation": "adapter-static emits a file tree for static hosting when every route can be baked at build.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "Build fails demanding prerenderable routes after switching to adapter-static. Cause: a route uses:",
    "options": [
      "Scoped CSS",
      "Snippets",
      "Keyed each blocks",
      "Per-request server load/session data that can't be baked statically"
    ],
    "correctIndex": 3,
    "explanation": "Static output is build-time: request-dependent server data must move to client fetching or a server adapter.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "Node VM deploy rehearsal:\n\n```bash\nnpm run build\nnode build\n```\nWith adapter-node, the server listens on:",
    "options": [
      "`PORT` env (default 3000) / `HOST` (default 0.0.0.0) from build output expectation",
      "Port 5173 (dev)",
      "No port — static only",
      "443 forced"
    ],
    "correctIndex": 0,
    "explanation": "adapter-node servers honour PORT/HOST env at runtime, ready for process managers/containers.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "Secret leaked into browser bundle via `$lib/config` importing a private env var. Correct placement:",
    "options": [
      "Rename variable to look secret",
      "Server-only module (`*.server.js` / `$env/dynamic/private`); client gets only `PUBLIC_`-prefixed values",
      "Encode base64 in client code",
      "Hide in CSS variables"
    ],
    "correctIndex": 1,
    "explanation": "Anything client-imported ships to browsers; private env/server modules are the secrecy boundary.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "Project site under `https://user.github.io/my-game/`: Kit `paths.base` should be:",
    "options": [
      "`''` always",
      "`'https://…'` full URL",
      "`'/my-game'` so links/assets resolve under the subpath",
      "Ignored by adapters"
    ],
    "correctIndex": 2,
    "explanation": "Base path prefixing makes routing/assets work when the app isn't at the domain root.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "`adapter-auto` on an unknown CI host warns instead of deploying because:",
    "options": [
      "It is broken",
      "Node missing",
      "Prerender required",
      "No platform detected → fallback output isn't a real deployment; choose an explicit adapter"
    ],
    "correctIndex": 3,
    "explanation": "Auto-detection covers known platforms; elsewhere explicit adapter choice is required for reproducibility.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "Public analytics key needed in browser, DB password only server-side. Env split:",
    "options": [
      "`PUBLIC_ANALYTICS_KEY` via dynamic/public for client; DB password in dynamic/private server-only",
      "Both in `.env` used anywhere",
      "Embed both in client bundle",
      "Query params"
    ],
    "correctIndex": 0,
    "explanation": "The PUBLIC_ prefix is the explicit publish decision; everything else stays server-only.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "Deploy verification that `npm run dev` can't give you:",
    "options": [
      "HMR speed",
      "`npm run build` with the real adapter + serving its output (prerender/SSR/env issues surface)",
      "Theme colours",
      "Lint warnings"
    ],
    "correctIndex": 1,
    "explanation": "Only the adapter build rehearses production output shapes and their failure modes.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "Mixed static marketing + SSR app on one domain path layout: typical Kit setup uses:",
    "options": [
      "Two separate frameworks",
      "CSR for everything",
      "Per-route prerender/ssr page options with the platform adapter serving both static and dynamic output",
      "No adapter"
    ],
    "correctIndex": 2,
    "explanation": "Page options blend baked and runtime routes under one adapter/deployment.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "A `+page.server.js` load exists but team picks adapter-static. Consequence:",
    "options": [
      "Works via client fallback automatically",
      "Secret leaks to static files",
      "Routing disabled",
      "Build/prerender fails for that route (server code has no runtime) — move data client-side via endpoint-free fetch or pick a server adapter"
    ],
    "correctIndex": 3,
    "explanation": "Server loads need a server; static adapters have none — architecture must match adapter capabilities.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  },
];
