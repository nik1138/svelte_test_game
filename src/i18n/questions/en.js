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
  }
];
