// Svelte questions (en), from the standalone question bank.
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
    "question": "What does the paragraph render?\n<script>\n  let name = $state(\"Ada\");\n</script>\n<p>Hello {name}!</p>",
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
    "question": "What is shown in the paragraph?\n<script>\n  let n = $state(3);\n  let double = $derived(n * 2);\n</script>\n<p>{double}</p>",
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
    "question": "What does this component log on mount?\n<script>\n  let count = $state(0);\n  $effect(() => console.log(count));\n</script>",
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
    "question": "What is rendered by this legacy component?\n<script>\n  let n = 2;\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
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
    "question": "What happens when this component is compiled?\n<script>\n  let n = $state(1);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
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
    "question": "What does Child render when used as <Child title=\"News\" />?\n<!-- Child.svelte -->\n<script>\n  let { title } = $props();\n</script>\n<h1>{title}</h1>",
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
    "question": "What value is left in the input initially?\n<!-- Field.svelte -->\n<script>\n  let { value = $bindable(\"hi\") } = $props();\n</script>\n<input bind:value />",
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
    "question": "What is the paragraph after one button click?\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Add</button>\n<p>{count}</p>",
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
    "question": "How many times does the handler run after two clicks?\n<script>\n  let n = $state(0);\n</script>\n<button on:click|once={() => n++}>Go</button>",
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
    "question": "What happens on form submission?\n<script>\n  let sent = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); sent = true; }}>\n  <button>Send</button>\n</form>\n<p>{sent}</p>",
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
    "question": "What appears in the paragraph after typing hi?\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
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
    "question": "What is assigned to el after mount?\n<script>\n  let el;\n</script>\n<input bind:this={el} />",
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
    "question": "What does this render initially?\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}",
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
    "question": "Which text is rendered when level is 2?\n<script>\n  let level = $state(2);\n</script>\n{#if level === 1}<p>Low</p>{:else if level === 2}<p>Mid</p>{:else}<p>High</p>{/if}",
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
    "question": "What does this each block output?\n<script>\n  let items = [\"a\", \"b\"];\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}",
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
    "question": "What is guaranteed by this markup?\n<script>\n  let users = $state([{ id: 1, name: \"A\" }]);\n</script>\n{#each users as user (user.id)}\n  <p>{user.name}</p>\n{/each}",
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
    "question": "What is rendered for an empty array?\n{#each [] as x}\n  <p>{x}</p>\n{:else}\n  <p>Empty</p>\n{/each}",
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
    "question": "What does <Card /> render with this legacy component?\n<!-- Card.svelte -->\n<div><slot>Default</slot></div>",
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
    "question": "What does this snippet render?\n{#snippet greeting(name)}\n  <p>Hi {name}</p>\n{/snippet}\n{@render greeting(\"Ada\")}",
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
    "question": "What does <Child><p>Hi</p></Child> render?\n<!-- Child.svelte -->\n<script>\n  let { children } = $props();\n</script>\n<section>{@render children()}</section>",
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
    "question": "Which elements receive the red rule?\n<p class=\"red\">Text</p>\n<style>\n  .red { color: red; }\n</style>",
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
    "question": "What is the effect of this style block?\n<style>\n  :global(.danger) { color: red; }\n</style>",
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
    "question": "What class list does the button have when active is true?\n<script>\n  let active = $state(true);\n</script>\n<button class=\"btn\" class:active={active}>Go</button>",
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
    "question": "What is inserted by {@html}?\n<script>\n  let markup = \"<b>Hi</b>\";\n</script>\n{@html markup}",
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
    "question": "What numbers are rendered?\n{#each [1, 2] as n}\n  {@const square = n * n}\n  <p>{square}</p>\n{/each}",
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
    "question": "What does the paragraph show initially?\n<script>\n  import { writable } from \"svelte/store\";\n  const count = writable(0);\n</script>\n<p>{$count}</p>",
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
    "question": "What does this derived store contain after count becomes 3?\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(1);\n  const double = derived(count, (v) => v * 2);\n</script>",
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
    "question": "What is shown in the paragraph?\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"key\", 42);\n  const value = getContext(\"key\");\n</script>\n<p>{value}</p>",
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
    "question": "When does the log happen?\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>",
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
    "question": "What does this action do on mount?\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />",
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
    "question": "What happens when visible becomes false?\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n{#if visible}<div transition:fade>Hi</div>{/if}",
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
    "question": "Why must this markup be inside a keyed each block?\n{#each items as item (item.id)}\n  <div animate:flip>{item.name}</div>\n{/each}",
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
    "question": "What does this element listen for?\n<script>\n  function onKey(e) { console.log(e.key); }\n</script>\n<svelte:window onkeydown={onKey} />",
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
    "question": "What prop does Child receive?\n<!-- Parent.svelte -->\n<Child {...{ title: \"Hi\" }} />",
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
    "question": "What happens after the button click?\n<script>\n  let obj = $state.raw({ n: 0 });\n</script>\n<button onclick={() => obj.n++}>{obj.n}</button>",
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
    "question": "What is the value of total?\n<script>\n  let items = [1, 2, 3];\n  let total = $derived.by(() => items.reduce((a, b) => a + b, 0));\n</script>\n<p>{total}</p>",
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
    "question": "When does this effect log?\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(n));\n</script>",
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
    "question": "What is choice after selecting the second radio?\n<script>\n  let choice = $state(\"a\");\n</script>\n<input type=\"radio\" bind:group={choice} value=\"a\" />\n<input type=\"radio\" bind:group={choice} value=\"b\" />",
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
    "question": "What inline style does the paragraph get?\n<script>\n  let color = $state(\"red\");\n</script>\n<p style:color={color}>Text</p>",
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
    "question": "What happens with this keyed each block?\n{#each [1, 1] as n (n)}\n  <p>{n}</p>\n{/each}",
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
    "question": "Where does this markup end up?\n<svelte:head>\n  <title>Page</title>\n</svelte:head>",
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
    "question": "What is shown while the promise is pending?\n<script>\n  let promise = new Promise((r) => setTimeout(() => r(\"done\"), 100));\n</script>\n{#await promise}\n  <p>Loading</p>\n{:then value}\n  <p>{value}</p>\n{/await}",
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
    "question": "What does this component log on destroy?\n<script>\n  import { onDestroy } from \"svelte\";\n  onDestroy(() => console.log(\"bye\"));\n</script>",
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
    "question": "What value is available as data.id?\nFile: +page.js at src/routes/user/[id]\nexport const load = ({ params }) => ({ id: params.id });\nURL: /user/42",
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
    "question": "Which function handles a form POST in this module?\nFile: +page.server.js\nexport const actions = {\n  default: async ({ request }) => ({ ok: true })\n};",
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
    "question": "What does this compile call generate?\nimport { compile } from \"svelte/compiler\";\nconst out = compile(source, { generate: \"server\" });",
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
    "question": "Which library renders this component in a test?\nimport { render } from \"@testing-library/svelte\";\nimport App from \"./App.svelte\";\nconst result = render(App);",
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
    "question": "Which warning does Svelte emit?\n<script>\n  function go() { console.log(\"go\"); }\n</script>\n<div onclick={go}>Click</div>",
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
    "question": "Which option is selected initially?\n<script>\n  let value = $state(\"b\");\n</script>\n<select bind:value>\n  <option value=\"a\">A</option>\n  <option value=\"b\">B</option>\n</select>",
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
    "question": "Which file extension identifies a Svelte component?",
    "options": [
      ".svelte",
      ".svlt",
      ".component",
      ".html"
    ],
    "correctIndex": 0,
    "explanation": "Svelte components are authored in .svelte files that combine script, markup and style. The compiler turns each file into a JavaScript module.",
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
    "question": "What does the paragraph show after one click?\\n<script>\\n  let n = $state(4);\\n</script>\\n<button onclick={() => n++}>Add</button>\\n<p>{n}</p>",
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
    "question": "What is rendered in the paragraph?\\n<script>\\n  let n = $state(3);\\n  let doubled = $derived(n * 2);\\n</script>\\n<p>{doubled}</p>",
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
    "question": "What is logged on mount and after one click?\\n<script>\\n  let n = $state(0);\\n  $effect(() => { console.log(n); });\\n</script>\\n<button onclick={() => n = 1}>Set</button>",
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
    "question": "What does <Card name=\"Ada\" /> render?\\n<!-- Card.svelte -->\\n<script>\\n  let { name } = $props();\\n</script>\\n<p>{name}</p>",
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
    "question": "What happens when this form is submitted?\\n<script>\\n  let done = $state(false);\\n</script>\\n<form onsubmit={(e) => { e.preventDefault(); done = true; }}>\\n  <button>Send</button>\\n</form>",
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
    "question": "What appears in the paragraph after typing hi?\\n<script>\\n  let text = $state(\"\");\\n</script>\\n<input bind:value={text} />\\n<p>{text}</p>",
    "options": [
      "An empty string",
      "undefined",
      "{text}",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "bind:value writes each input change into text. The paragraph renders the current input value.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "What is rendered initially?\\n<script>\\n  let ok = $state(false);\\n</script>\\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}",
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
    "question": "What does this render after the button click?\\n<script>\\n  let items = $state([\"a\", \"b\"]);\\n</script>\\n<button onclick={() => items = [\"b\", \"a\"]}>Flip</button>\\n{#each items as item (item)}<p>{item}</p>{/each}",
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
    "question": "What does this snippet render?\\n{#snippet label(text)}\\n  <b>{text}</b>\\n{/snippet}\\n{@render label(\"Go\")}",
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
    "question": "What does this script log?\\n<script>\\n  import { writable } from \"svelte/store\";\\n  const n = writable(2);\\n  n.subscribe((v) => console.log(v));\\n  n.set(5);\\n</script>",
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
    "question": "What does this script log?\\n<script>\\n  import { readable } from \"svelte/store\";\\n  const label = readable(\"ready\", () => {});\\n  label.subscribe((v) => console.log(v));\\n</script>",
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
    "question": "What does this script log?\\n<script>\\n  import { writable, derived } from \"svelte/store\";\\n  const n = writable(2);\\n  const squared = derived(n, ($n) => $n * $n);\\n  squared.subscribe((v) => console.log(v));\\n  n.set(3);\\n</script>",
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
    "question": "What does Child render?\\n<!-- Parent.svelte -->\\n<script>import { setContext } from \"svelte\"; setContext(\"theme\", \"dark\");</script>\\n<Child />\\n<!-- Child.svelte -->\\n<script>import { getContext } from \"svelte\"; const theme = getContext(\"theme\");</script>\\n<p>{theme}</p>",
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
    "question": "When does the log appear?\\n<script>\\n  import { onMount } from \"svelte\";\\n  onMount(() => console.log(\"mounted\"));\\n</script>\\n<p>Ready</p>",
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
    "question": "What is logged when the div is mounted and then unmounted?\\n<script>\\n  function ping(node) {\\n    console.log(\"action\");\\n    return { destroy() { console.log(\"gone\"); } };\\n  }\\n</script>\\n<div use:ping></div>",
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
    "question": "What happens when Hide is clicked?\\n<script>\\n  import { fade } from \"svelte/transition\";\\n  let visible = $state(true);\\n</script>\\n<button onclick={() => visible = false}>Hide</button>\\n{#if visible}<p transition:fade>Bye</p>{/if}",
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
    "question": "What happens when Swap is clicked?\\n<script>\\n  import { flip } from \"svelte/animate\";\\n  let items = $state([{ id: 1 }, { id: 2 }]);\\n  function swap() { items = items.slice().reverse(); }\\n</script>\\n<button onclick={swap}>Swap</button>\\n{#each items as item (item.id)}\\n  <p animate:flip>{item.id}</p>\\n{/each}",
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
    "question": "Which URL renders this component?\\n<!-- src/routes/about/+page.svelte -->\\n<h1>About</h1>",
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
    "question": "What is rendered at /blog/hello?\\n<!-- src/routes/blog/[slug]/+page.js -->\\nexport const load = ({ params }) => ({ slug: params.slug });\\n<!-- +page.svelte -->\\n<script>\\n  let { data } = $props();\\n</script>\\n<p>{data.slug}</p>",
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
    "question": "What does the page render?\\n<!-- +page.js -->\\nexport const load = () => ({ title: \"News\" });\\n<!-- +page.svelte -->\\n<script>\\n  let { data } = $props();\\n</script>\\n<h1>{data.title}</h1>",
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
    "question": "What happens on form submission?\\n<script>\\n  import { enhance } from \"$app/forms\";\\n</script>\\n<form method=\"POST\" use:enhance>\\n  <button>Save</button>\\n</form>",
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
    "question": "What does the server send for this page?\\n<!-- +page.js -->\\nexport const ssr = false;\\n<!-- +page.svelte -->\\n<script>\\n  let text = $state(\"client\");\\n</script>\\n<p>{text}</p>",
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
    "question": "What does js.code contain?\\n<script>\\n  import { compile } from \"svelte/compiler\";\\n  const { js } = compile(\"<p>Hi</p>\", { generate: \"client\" });\\n</script>",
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
    "question": "Which plugin array starts this SvelteKit app correctly?\\n// vite.config.js\\nimport { sveltekit } from \"@sveltejs/kit/vite\";\\nimport { defineConfig } from \"vite\";\\nexport default defineConfig({ plugins: [sveltekit()] });",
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
    "question": "What does svelte-check report for <Child />?\\n<!-- Child.svelte -->\\n<script lang=\"ts\">\\n  interface Props { count: number }\\n  let { count }: Props = $props();\\n</script>\\n<p>{count}</p>",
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
    "question": "After render and one click, what is button.textContent?\\n<!-- Counter.svelte -->\\n<script>\\n  let n = $state(0);\\n</script>\\n<button onclick={() => n++}>Count {n}</button>",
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
    "question": "Which DevTools view best inspects visible after a click?\\n<script>\\n  let visible = $state(false);\\n</script>\\n<button onclick={() => visible = !visible}>Toggle</button>\\n{#if visible}<p>Open</p>{/if}",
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
    "question": "Which compile warning is most likely?\\n<img src=\"cat.png\">\\n<button onclick={() => {}}>Save</button>",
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
    "question": "What does this link ask SvelteKit to do?\\n<a href=\"/docs\" data-sveltekit-preload-data=\"hover\">Docs</a>",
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
    "question": "What kind of deployment does this config target?\\n// svelte.config.js\\nimport adapter from \"@sveltejs/adapter-static\";\\nexport default { kit: { adapter: adapter() } };\\n// +layout.js\\nexport const prerender = true;",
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
    "question": "What happens when this component is compiled?\\n<script>\\n  let n = $state(0);\\n  $: doubled = n * 2;\\n</script>\\n<p>{doubled}</p>",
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
    "question": "What is shown after Mutate is clicked?\\n<script>\\n  let user = $state.raw({ name: \"Ada\" });\\n</script>\\n<button onclick={() => user.name = \"Grace\"}>Mutate</button>\\n<p>{user.name}</p>",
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
    "question": "What is plain?\\n<script>\\n  let user = $state({ name: \"Ada\" });\\n  const plain = $state.snapshot(user);\\n</script>\\n<p>{plain.name}</p>",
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
    "question": "What is rendered initially?\\n<script>\\n  let n = $state(2);\\n  let result = $derived.by(() => {\\n    const values = [];\\n    for (let i = 0; i < n; i++) values.push(i);\\n    return values;\\n  });\\n</script>\\n<p>{result.join(\",\")}</p>",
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
    "question": "What is logged after mount and one click?\\n<script>\\n  let id = $state(1);\\n  $effect(() => {\\n    console.log(\"watch\", id);\\n    return () => console.log(\"cleanup\", id);\\n  });\\n</script>\\n<button onclick={() => id = 2}>Next</button>",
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
    "question": "When does the log run?\\n<script>\\n  let n = $state(0);\\n  $effect.pre(() => console.log(\"pre\", n));\\n</script>\\n<button onclick={() => n++}>Add</button>\\n<p>{n}</p>",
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
    "question": "What is the text in server HTML and after hydration?\\n<script>\\n  import { onMount } from \"svelte\";\\n  let text = $state(\"server\");\\n  onMount(() => text = \"browser\");\\n</script>\\n<p>{text}</p>",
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
    "question": "What is logged initially and after Change is clicked?\\n<script>\\n  function mark(node, value) {\\n    console.log(value);\\n    return { update(next) { console.log(next); } };\\n  }\\n  let label = $state(\"a\");\\n</script>\\n<div use:mark={label}></div>\\n<button onclick={() => label = \"b\"}>Change</button>",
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
    "question": "What happens when Show is clicked?\\n<script>\\n  import { fly } from \"svelte/transition\";\\n  let show = $state(false);\\n</script>\\n<button onclick={() => show = true}>Show</button>\\n{#if show}<p in:fly>Hello</p>{/if}",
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
    "question": "What happens when Close is clicked?\\n<script>\\n  import { slide } from \"svelte/transition\";\\n  let open = $state(true);\\n</script>\\n<button onclick={() => open = false}>Close</button>\\n{#if open}<p out:slide>Panel</p>{/if}",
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
    "question": "What is the compile result?\\n<script>\\n  import { flip } from \"svelte/animate\";\\n  let items = $state([\"a\", \"b\"]);\\n</script>\\n{#each items as item}\\n  <p animate:flip>{item}</p>\\n{/each}",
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
    "question": "What is the paragraph when no parent sets this context?\\n<script>\\n  import { getContext } from \"svelte\";\\n  const theme = getContext(\"theme\");\\n</script>\\n<p>{theme}</p>",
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
    "question": "What is rendered after Set is clicked?\\n<script>\\n  import { writable, fromStore } from \"svelte/store\";\\n  const source = writable(1);\\n  const count = fromStore(source);\\n</script>\\n<button onclick={() => source.set(2)}>Set</button>\\n<p>{count.current}</p>",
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
    "question": "What does this log?\\n<script>\\n  import { writable } from \"svelte/store\";\\n  const n = writable(4);\\n  n.update((v) => v + 1);\\n  n.subscribe((v) => console.log(v));\\n</script>",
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
    "question": "What does this script log?\\n<script>\\n  import { readable } from \"svelte/store\";\\n  const value = readable(0, () => {\\n    console.log(\"start\");\\n    return () => console.log(\"stop\");\\n  });\\n  const unsub = value.subscribe(() => {});\\n  unsub();\\n</script>",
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
    "question": "What is logged?\\n<script>\\n  import { writable, derived } from \"svelte/store\";\\n  const a = writable(1);\\n  const b = writable(2);\\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\\n  total.subscribe((v) => console.log(v));\\n</script>",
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
    "question": "Which routes receive this markup?\\n<!-- src/routes/+layout.svelte -->\\n<script>\\n  let { children } = $props();\\n</script>\\n<nav>Nav</nav>\\n{@render children()}",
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
    "question": "Which URL renders this page?\\n<!-- src/routes/(admin)/settings/+page.svelte -->\\n<h1>Settings</h1>",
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
    "question": "What happens during server rendering?\\n<!-- +page.server.js -->\\nexport const load = () => {\\n  const width = window.innerWidth;\\n  return { width };\\n};",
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
    "question": "Which form action runs on submit?\\n<!-- +page.svelte -->\\n<form method=\"POST\" action=\"?/save\">\\n  <button>Save</button>\\n</form>\\n<!-- +page.server.js -->\\nexport const actions = { save: () => ({ saved: true }) };",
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
    "question": "Which syntax marks a legacy reactive statement in Svelte?",
    "options": [
      "@reactive",
      "::",
      "$:",
      "#reactive"
    ],
    "correctIndex": 2,
    "explanation": "A label beginning with $: reruns when its dependencies change in legacy mode. Runes mode rejects it.",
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
    "question": "Which block renders markup only when a condition is true?",
    "options": [
      "#each",
      "#if",
      "#key",
      "#await"
    ],
    "correctIndex": 1,
    "explanation": "{#if condition} renders its children when the condition is truthy. It can be paired with {:else}.",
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
    "question": "What does the paragraph render?\n<script>\n  let count = $state(2);\n  count += 3;\n</script>\n<p>{count}</p>",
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
    "question": "What is shown in the paragraph?\n<script>\n  let a = $state(4);\n  let b = $derived(a + 1);\n  a = 10;\n</script>\n<p>{b}</p>",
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
    "question": "What does this component do on mount?\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>",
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
    "question": "What does Child render when used as <Child />?\n<!-- Child.svelte -->\n<script>\n  let { label = \"Guest\" } = $props();\n</script>\n<p>{label}</p>",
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
    "question": "What happens to the paragraph as the user types?\n<script>\n  let text = $state(\"hi\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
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
    "question": "Which paragraph is rendered?\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}\n  <p>Yes</p>\n{:else}\n  <p>No</p>\n{/if}",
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
    "question": "What does this each block render?\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}",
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
    "question": "What is the initial rendered markup?\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>{n}</button>",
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
    "question": "What does the once modifier do here?\n<script>\n  let n = 0;\n</script>\n<button on:click|once={() => n++}>{n}</button>",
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
    "question": "What does the paragraph show?\n<script>\n  let x = 3;\n  $: y = x * 3;\n</script>\n<p>{y}</p>",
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
    "question": "What happens when this component is compiled?\n<script>\n  let x = $state(1);\n  $: y = x * 2;\n</script>",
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
    "question": "What markup does this snippet produce?\n{#snippet row(text)}\n  <li>{text}</li>\n{/snippet}\n<ul>{@render row(\"A\")}</ul>",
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
    "question": "What does the parent render?\n<!-- Child.svelte -->\n<div><slot /></div>\n<!-- Parent.svelte -->\n<Child>Hello</Child>",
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
    "question": "What does Svelte do with this style block?\n<p class=\"note\">Hi</p>\n<style>\n  .note { color: red; }\n</style>",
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
    "question": "What does the paragraph show?\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(1);\n</script>\n<p>{$n}</p>",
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
    "question": "What is rendered in the paragraph?\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const d = derived(n, ($n) => $n * 5);\n</script>\n<p>{$d}</p>",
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
    "question": "What does Child render?\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"theme\", \"dark\");\n</script>\n<Child />\n<script>\n  let theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>",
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
    "question": "When does the log appear?\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>",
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
    "question": "What does this action do?\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />",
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
    "question": "What happens when show becomes false?\n<script>\n  import { fade } from \"svelte/transition\";\n  let show = $state(true);\n</script>\n{#if show}\n  <p transition:fade>Hi</p>\n{/if}",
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
    "question": "What does animate:flip do here?\n<script>\n  import { flip } from \"svelte/animate\";\n  let list = $state([1, 2]);\n</script>\n{#each list as n (n)}\n  <p animate:flip>{n}</p>\n{/each}",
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
    "question": "What reaches +page.svelte at /items/42?\n// +page.server.js\nexport function load({ params }) {\n  return { id: params.id };\n}",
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
    "question": "What is the result of this load function?\n// +page.server.js\nexport function load() {\n  return { fn: () => 1 };\n}",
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
    "question": "What happens when the button is clicked?\n<!-- +page.svelte -->\n<form method=\"POST\" action=\"?/save\" use:enhance>\n  <button>Save</button>\n</form>\n<!-- +page.server.js exports save -->",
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
    "question": "What does this form action return?\n// +page.server.js\nexport async function save({ request }) {\n  const data = await request.formData();\n  return fail(400, { error: \"Missing\" });\n}",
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
    "question": "What is sent to the browser?\n// +page.js\nexport const ssr = false;\nexport const csr = true;",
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
    "question": "What happens in the browser?\n// +layout.js\nexport const csr = false;",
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
    "question": "import { compile } from \"svelte/compiler\";\nconst result = compile(\"<p>hi</p>\", { generate: \"server\" });\nconsole.log(Object.keys(result));",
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
    "question": "What does the sveltekit plugin provide?\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });",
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
    "question": "<script lang=\"ts\">\n  let count: number = $state(0);\n  count = \"x\";\n</script>",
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
    "question": "What does flushSync do here?\nimport { mount, flushSync } from \"svelte\";\nimport { expect, test } from \"vitest\";\nimport Counter from \"./Counter.svelte\";\ntest(\"counter\", () => {\n  const c = mount(Counter, { target: document.body });\n  document.querySelector(\"button\").click();\n  flushSync();\n});",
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
    "question": "What does the test do?\nimport { render, screen } from \"@testing-library/svelte\";\nimport userEvent from \"@testing-library/user-event\";\nimport { test } from \"vitest\";\ntest(\"click\", async () => {\n  const user = userEvent.setup();\n  render(Button);\n  await user.click(screen.getByRole(\"button\"));\n});",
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
    "question": "What does this tag do?\n<script>\n  let n = $state(1);\n</script>\n{@debug n}\n<p>{n}</p>",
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
    "question": "What does this command enable?\nNODE_OPTIONS=\"--inspect\" npm run dev",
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
    "question": "What does SvelteKit use this title for?\n<!-- +page.svelte -->\n<svelte:head>\n  <title>Inbox</title>\n</svelte:head>",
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
    "question": "What does the compiler report?\n<div onclick={() => count++}>Click</div>",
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
    "question": "Why set the lang attribute here?\n<!-- src/app.html -->\n<html lang=\"en\">\n  <head>%sveltekit.head%</head>\n  <body>%sveltekit.body%</body>\n</html>",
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
    "question": "What happens with this load function?\n// +page.server.js\nexport async function load() {\n  const slow = Promise.resolve(\"later\");\n  return { slow };\n}",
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
    "question": "import heavy from \"./heavy.js\";\n// heavy is only used inside an if block\n// What improves the initial bundle size?",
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
    "question": "What output is produced?\n// vite.config.js\nexport default defineConfig({\n  plugins: [sveltekit({ adapter: adapterStatic() })]\n});",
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
    "question": "<!-- Parent.svelte -->\n<script>\n  import Child from \"./Child.svelte\";\n</script>\n<Child name=\"Ada\" />",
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
    "question": "<!-- App.svelte -->\n<script>\n  let items = [1, 2];\n</script>\n{#each items as item}\n  <span>{item}</span>\n{/each}",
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
    "question": "<script>\n  let x = 5;\n</script>\n<p>Value: {x + 1}</p>",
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
    "question": "<script>\n  let n = $state(3);\n  let fact = $derived.by(() => {\n    let r = 1;\n    for (let i = 2; i <= n; i++) r *= i;\n    return r;\n  });\n</script>\n<p>{fact}</p>",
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
    "question": "<script>\n  let user = $state({ name: \"Ada\" });\n  user.name = \"Grace\";\n</script>\n<p>{user.name}</p>",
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
    "question": "<!-- Child.svelte -->\n<script>\n  let { value = $bindable(0) } = $props();\n</script>\n<input bind:value />\n<!-- Parent: <Child bind:value={n} /> -->",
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
    "question": "What renders at /blog/hello?\n// src/routes/blog/[slug]/+page.svelte\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>{page.params.slug}</p>",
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
    "question": "What happens on navigation?\n// +page.server.js\nexport function load() {\n  error(404, \"Not found\");\n}",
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
    "question": "<!-- +page.svelte -->\n<script lang=\"ts\">\n  let { count = 0 }: { count?: number } = $props();\n</script>\n<p>{count}</p>",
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
    "question": "What happens at build time?\n// +layout.js\nexport const prerender = true;\n// adapter-static is configured",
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
  }
];
