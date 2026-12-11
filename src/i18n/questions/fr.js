// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quelle extension de fichier identifie un composant Svelte ?",
    "options": [
      ".svelte",
      ".svlt",
      ".component",
      ".jsx"
    ],
    "correctIndex": 0,
    "explanation": "Les composants Svelte sont écrits dans des fichiers .svelte qui combinent script, balisage et style. Le compilateur transforme chaque fichier en module JavaScript.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Quelle rune déclare un état local réactif dans Svelte 5 ?",
    "options": [
      "$derived",
      "$state",
      "$effect",
      "$props"
    ],
    "correctIndex": 1,
    "explanation": "$state rend une valeur réactive, de sorte que le DOM se met à jour lorsqu'elle change. Elle fait partie du système de runes introduit dans Svelte 5.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Quelle rune calcule une valeur à partir de dépendances réactives ?",
    "options": [
      "$state",
      "$bindable",
      "$derived",
      "$effect"
    ],
    "correctIndex": 2,
    "explanation": "$derived se recalcule lorsque ses dépendances changent et met le résultat en cache. Utilisez $derived.by pour des calculs plus longs.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Quand un $effect s'exécute-t-il par défaut ?",
    "options": [
      "Pendant la compilation",
      "Avant l'exécution du script du composant",
      "Après la mise à jour du DOM",
      "Uniquement lorsque le serveur effectue le rendu"
    ],
    "correctIndex": 2,
    "explanation": "Svelte exécute $effect après le montage du composant et après l'application des changements d'état pertinents au DOM. Les effets ne s'exécutent pas pendant le rendu côté serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Quelle syntaxe marque une instruction réactive héritée dans Svelte ?",
    "options": [
      "@reactive",
      "#each",
      "$:",
      "::"
    ],
    "correctIndex": 2,
    "explanation": "En mode hérité, un libellé commençant par $: se réexécute chaque fois que ses dépendances changent. Le mode runes n'autorise pas cette syntaxe.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Que se passe-t-il si un composant utilisant $state contient aussi une instruction $: ?",
    "options": [
      "Il se compile avec un avertissement",
      "L'instruction est ignorée",
      "Elle est traitée comme une rune dérivée",
      "C'est une erreur de compilation en mode runes"
    ],
    "correctIndex": 3,
    "explanation": "L'utilisation d'une rune place le composant en mode runes, où les instructions réactives héritées sont interdites. Remplacez $: par $derived ou $effect.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Que fournit $props() dans un composant Svelte 5 ?",
    "options": [
      "Un store d'état global",
      "L'instance du composant parent",
      "Un objet contenant les props du composant",
      "Une référence au nœud DOM"
    ],
    "correctIndex": 2,
    "explanation": "$props renvoie les props passées au composant et peut être déstructuré au niveau supérieur. Il remplace export let en mode runes.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Quelle rune marque une prop comme pouvant être liée (bindable) en mode runes ?",
    "options": [
      "$bindable",
      "$state.raw",
      "$snapshot",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$bindable permet à un parent d'utiliser bind: avec la prop. Une valeur par défaut peut être fournie directement à $bindable.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Dans l'ancien Svelte, quel helper déclenche un événement personnalisé de composant ?",
    "options": [
      "createEvent",
      "createEventDispatcher",
      "dispatchEvent",
      "emit"
    ],
    "correctIndex": 1,
    "explanation": "createEventDispatcher renvoie une fonction qui déclenche des événements personnalisés depuis un composant. Svelte 5 privilégie plutôt les props de rappel (callback props).",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Quelle est la manière recommandée dans Svelte 5 d'écouter un clic sur un bouton ?",
    "options": [
      "on:click avec un modificateur",
      "bind:click",
      "{#on click}",
      "onclick avec une fonction"
    ],
    "correctIndex": 3,
    "explanation": "Le mode runes utilise les noms d'attributs d'événement standard tels que onclick. Les anciennes directives on: sont conservées pour la compatibilité.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Quel modificateur d'événement hérité appelle preventDefault sur l'événement ?",
    "options": [
      "|once",
      "|stopPropagation",
      "|preventDefault",
      "|capture"
    ],
    "correctIndex": 2,
    "explanation": "Le modificateur preventDefault empêche l'action par défaut du navigateur. Les modificateurs d'événement fonctionnent avec l'ancienne directive on:.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Quelle directive crée une liaison bidirectionnelle avec la valeur d'un champ de saisie ?",
    "options": [
      "bind:value",
      "on:value",
      "value={}",
      "use:value"
    ],
    "correctIndex": 0,
    "explanation": "bind:value maintient la valeur du champ et une variable synchronisées. Les liaisons exigent une variable modifiable, et non une expression constante.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Que bind:this assigne-t-il à une variable ?",
    "options": [
      "Le nom de la balise sous forme de chaîne",
      "Le nœud DOM de l'élément",
      "Un store de l'élément",
      "Les props du composant"
    ],
    "correctIndex": 1,
    "explanation": "bind:this vous donne une référence à l'élément DOM rendu ou à l'instance du composant après le montage. La variable vaut undefined avant le montage.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Quel bloc rend du balisage uniquement lorsqu'une condition est truthy ?",
    "options": [
      "{#each}",
      "{#if}",
      "{#await}",
      "{#key}"
    ],
    "correctIndex": 1,
    "explanation": "Le bloc if rend son contenu lorsque l'expression est truthy. Les branches facultatives else if et else couvrent les autres cas.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Quel bloc itère sur un tableau dans Svelte ?",
    "options": [
      "{#each}",
      "{#for}",
      "{#map}",
      "{#loop}"
    ],
    "correctIndex": 0,
    "explanation": "Le bloc each itère sur les tableaux et les itérables. Il peut exposer l'index et accepter une expression de clé.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Pourquoi ajouter une clé à un bloc each ?",
    "options": [
      "Pour trier le tableau automatiquement",
      "Pour sauter le rendu des éléments vides",
      "Pour faire correspondre les éléments aux nœuds DOM lors des mises à jour",
      "Pour rendre les éléments en lecture seule"
    ],
    "correctIndex": 2,
    "explanation": "Une clé indique à Svelte comment identifier chaque élément afin que les nœuds DOM se déplacent au lieu d'être recréés. Les clés doivent être uniques.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Dans les anciens slots, où va le contenu de repli ?",
    "options": [
      "À l'intérieur de l'élément slot",
      "À l'intérieur de la balise script",
      "Dans un bloc style",
      "Après la balise du composant"
    ],
    "correctIndex": 0,
    "explanation": "Le contenu placé entre <slot> et </slot> est affiché lorsque le parent ne passe aucun contenu de slot. Svelte 5 utilise plutôt des snippets.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Qu'est-ce qui remplace les anciens slots dans Svelte 5 ?",
    "options": [
      "Des snippets rendus avec {@render}",
      "Le bloc each",
      "La directive bind",
      "Des événements personnalisés"
    ],
    "correctIndex": 0,
    "explanation": "Les snippets définissent du balisage réutilisable et sont rendus avec {@render}. Le snippet children reçoit le contenu du parent en mode runes.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Quelle syntaxe définit un snippet nommé row ?",
    "options": [
      "{#define row}...{/define}",
      "{#snippet row}...{/snippet}",
      "<snippet name=\"row\">",
      "function row() {}"
    ],
    "correctIndex": 1,
    "explanation": "Les snippets sont déclarés avec le bloc #snippet et peuvent prendre des paramètres. Ils sont locaux au composant, sauf s'ils sont passés comme props.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Comment rendre un snippet appelé header ?",
    "options": [
      "{header}",
      "<header />",
      "{@render header()}",
      "{#include header}"
    ],
    "correctIndex": 2,
    "explanation": "La balise {@render} invoque un snippet et lui fournit ses arguments. Les snippets ne peuvent pas être rendus comme des composants ordinaires.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Comment les styles d'un bloc style de composant sont-ils appliqués par défaut ?",
    "options": [
      "Globalement à toute la page",
      "Uniquement au balisage de ce composant",
      "Uniquement lorsqu'une classe est préfixée",
      "Uniquement pendant le développement"
    ],
    "correctIndex": 1,
    "explanation": "Svelte limite la portée des styles en ajoutant une classe générée aux éléments correspondants du composant. Les sélecteurs inutilisés sont supprimés.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Quelle construction rend un sélecteur CSS global dans un bloc style Svelte ?",
    "options": [
      ":global(...)",
      "@global",
      "global()",
      "::global"
    ],
    "correctIndex": 0,
    "explanation": ":global() échappe au cloisonnement CSS de Svelte pour ce sélecteur. Elle est utile pour styliser des composants enfants ou des règles au niveau du body.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Que fait class:active={flag} ?",
    "options": [
      "Ajoute une classe active lorsque flag est true",
      "Renomme l'élément en active",
      "Définit un style en ligne",
      "Lève une erreur si flag est false"
    ],
    "correctIndex": 0,
    "explanation": "La directive class bascule une classe selon une expression truthy. Elle peut coexister avec un attribut class statique.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Dans Svelte 5, comment un parent passe-t-il du balisage à un composant enfant ?",
    "options": [
      "Via un attribut slot uniquement",
      "Via une prop snippet children",
      "Via bind:this",
      "Via un store"
    ],
    "correctIndex": 1,
    "explanation": "Le balisage du parent devient le snippet children, que l'enfant rend avec {@render children()}. Des props snippet nommées permettent plusieurs régions.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Quelle balise insère du HTML non échappé dans le DOM ?",
    "options": [
      "{@html}",
      "{@raw}",
      "<html>",
      "{@text}"
    ],
    "correctIndex": 0,
    "explanation": "{@html} injecte la chaîne comme HTML sans l'échapper. Ne l'utilisez qu'avec du contenu de confiance pour éviter l'injection de scripts.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Où {@const} peut-il être déclaré dans un template Svelte ?",
    "options": [
      "Au niveau supérieur, n'importe où",
      "Uniquement dans un module script",
      "Comme enfant immédiat d'un bloc",
      "Uniquement dans l'en-tête d'un bloc each"
    ],
    "correctIndex": 2,
    "explanation": "{@const} doit être un enfant immédiat de blocs tels que if, each ou snippet. Il déclare une constante locale au template.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Que fait le préfixe $ sur une variable de store dans un composant ?",
    "options": [
      "Il crée un nouveau store",
      "Il s'abonne automatiquement à la valeur du store",
      "Il la convertit en rune",
      "Il empêche les mises à jour"
    ],
    "correctIndex": 1,
    "explanation": "Svelte s'abonne automatiquement à un store lorsque vous le préfixez avec $ et se désabonne à la destruction. Le store doit exister avant son utilisation.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Quel type de store ne peut pas être écrit depuis l'extérieur ?",
    "options": [
      "writable",
      "readable",
      "derived",
      "custom"
    ],
    "correctIndex": 1,
    "explanation": "Un store readable n'expose que subscribe, le setter étant défini dans la fabrique du store. Les stores writable exposent set et update.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Quel helper crée un store dont la valeur provient d'autres stores ?",
    "options": [
      "derived",
      "writable",
      "readable",
      "get"
    ],
    "correctIndex": 0,
    "explanation": "derived prend un ou plusieurs stores et un rappel qui calcule la valeur. Il se met à jour chaque fois que ses sources changent.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Que fait get(store) ?",
    "options": [
      "Il s'abonne indéfiniment",
      "Il renvoie la valeur actuelle une seule fois",
      "Il crée un nouveau store",
      "Il convertit un store en rune"
    ],
    "correctIndex": 1,
    "explanation": "get s'abonne, lit la valeur actuelle et se désabonne immédiatement. Il est prévu pour des lectures ponctuelles hors contextes réactifs.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Quand setContext doit-il être appelé ?",
    "options": [
      "Pendant l'initialisation du composant",
      "Uniquement dans onMount",
      "Dans un gestionnaire d'événement",
      "Après le premier rendu"
    ],
    "correctIndex": 0,
    "explanation": "setContext et getContext doivent être appelés pendant l'instanciation du composant. Le contexte est hérité par les descendants.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Quand onMount s'exécute-t-il ?",
    "options": [
      "Avant la création du composant",
      "Après le rendu initial du DOM dans le navigateur",
      "À chaque changement d'état",
      "Uniquement pendant le rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "onMount s'exécute une fois après le premier rendu du composant dans le navigateur. Il n'est pas appelé pendant le rendu côté serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Quelle rune remplace beforeUpdate en mode runes ?",
    "options": [
      "$effect.pre",
      "$effect",
      "$derived",
      "$state"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre s'exécute avant que Svelte applique les mises à jour du DOM. En mode runes, beforeUpdate et afterUpdate sont indisponibles.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Que renvoie tick() ?",
    "options": [
      "Un nœud DOM",
      "Une promesse qui se résout après les mises à jour en attente",
      "L'instance du composant",
      "Un abonnement à un store"
    ],
    "correctIndex": 1,
    "explanation": "tick renvoie une promesse qui se résout une fois que Svelte a appliqué les changements d'état en attente. Elle permet de lire le DOM mis à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Quelle directive attache une action à un élément ?",
    "options": [
      "use:",
      "on:",
      "bind:",
      "transition:"
    ],
    "correctIndex": 0,
    "explanation": "Une action est une fonction qui reçoit le nœud DOM lorsque l'élément est monté. Elle peut renvoyer des gestionnaires update et destroy.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Quelle directive applique une transition Svelte à un élément ?",
    "options": [
      "animate:",
      "transition:",
      "use:",
      "class:"
    ],
    "correctIndex": 1,
    "explanation": "transition: applique la même transition à l'entrée et à la sortie. in: et out: les appliquent séparément.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Qu'exige animate:flip ?",
    "options": [
      "Une transition sur le même élément",
      "Un bloc each avec clés comme parent",
      "Une référence bind:this",
      "Un style global"
    ],
    "correctIndex": 1,
    "explanation": "L'animation flip doit se trouver sur un élément enfant immédiat d'un bloc each avec clés. Elle anime les changements de position.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Quel fichier définit un composant de page SvelteKit pour une route ?",
    "options": [
      "index.svelte",
      "page.js",
      "route.svelte",
      "+page.svelte"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit utilise +page.svelte comme interface utilisateur d'un répertoire de route. Les layouts utilisent +layout.svelte.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Comment déclarer un segment de route dynamique dans SvelteKit ?",
    "options": [
      "Avec un dossier nommé [id]",
      "Avec un fichier nommé id.svelte",
      "Avec un paramètre de requête",
      "Avec une prop de layout"
    ],
    "correctIndex": 0,
    "explanation": "Les noms de dossier entre crochets créent des paramètres de route dynamiques. La valeur est disponible via l'objet params dans les fonctions load.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Où vit une fonction load qui s'exécute uniquement côté serveur ?",
    "options": [
      "+page.js",
      "+page.server.js",
      "+layout.svelte",
      "+server.js uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Les fonctions load dans +page.server.js et +layout.server.js s'exécutent uniquement côté serveur. Les fonctions load de +page.js ordinaire peuvent s'exécuter des deux côtés.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Quelle action améliore progressivement un formulaire dans SvelteKit ?",
    "options": [
      "use:enhance",
      "bind:form",
      "on:submit|once",
      "transition:enhance"
    ],
    "correctIndex": 0,
    "explanation": "use:enhance s'attache à un formulaire avec une action de formulaire et intercepte la soumission avec JavaScript. Sans elle, le navigateur effectue un POST ordinaire.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Quel export désactive le rendu côté serveur pour une page ?",
    "options": [
      "export const ssr = false",
      "export const csr = false",
      "export const prerender = true",
      "export const ssr = true"
    ],
    "correctIndex": 0,
    "explanation": "Définir ssr à false dans un +page.js ou +layout.js désactive la génération du HTML côté serveur. csr contrôle le rendu côté client.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Quel package expose la fonction de compilation de Svelte ?",
    "options": [
      "svelte",
      "svelte/compiler",
      "svelte/internal",
      "svelte/runtime"
    ],
    "correctIndex": 1,
    "explanation": "La fonction compile est exportée depuis svelte/compiler. Elle accepte le texte source et des options telles que generate.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Quel plugin Vite est utilisé pour les projets SvelteKit ?",
    "options": [
      "vite-plugin-svelte-kit",
      "svelte-loader",
      "@sveltejs/vite-plugin-svelte",
      "svelte-vite"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit utilise le package officiel @sveltejs/vite-plugin-svelte. Il compile les composants Svelte dans Vite.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Quelle commande vérifie le code Svelte et TypeScript sans construire ?",
    "options": [
      "svelte-check",
      "svelte-build",
      "svelte-compile",
      "svelte-lint"
    ],
    "correctIndex": 0,
    "explanation": "svelte-check rapporte des diagnostics TypeScript et d'accessibilité pour les fichiers .svelte. Il est couramment exécuté aux côtés de tsc dans les projets.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Quel avertissement d'accessibilité apparaît pour un div avec uniquement un gestionnaire de clic ?",
    "options": [
      "Texte alternatif manquant",
      "Élément non interactif avec un gestionnaire de clic",
      "Sélecteur CSS inutilisé",
      "Clé each en double"
    ],
    "correctIndex": 1,
    "explanation": "Svelte avertit lorsque des gestionnaires de clic sont placés sur des éléments non interactifs. Ajouter un gestionnaire clavier et un rôle approprié résout le problème.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Que fait le modificateur local sur une transition ?",
    "options": [
      "Il exécute la transition uniquement au montage",
      "Il rend la transition instantanée",
      "Il limite la transition à son bloc parent",
      "Il désactive les transitions de sortie"
    ],
    "correctIndex": 2,
    "explanation": "Le modificateur local fait jouer une transition uniquement lorsque son bloc parent immédiat est créé ou détruit. Les transitions globales s'exécutent aussi lorsqu'un parent change.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Quand un composant entre-t-il en mode runes dans Svelte 5 ?",
    "options": [
      "Uniquement lorsqu'un drapeau du compilateur est défini",
      "Lorsqu'il utilise une rune telle que $state",
      "Lorsqu'il importe un store",
      "Lorsqu'il a un bloc style"
    ],
    "correctIndex": 1,
    "explanation": "L'utilisation d'une rune quelconque fait entrer le composant en mode runes. La syntaxe héritée comme export let et on: ne peut alors pas y être mélangée.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactivity"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "En quoi $state.raw diffère-t-il de $state ?",
    "options": [
      "Il ne fonctionne que dans les stores",
      "Il ne peut pas contenir d'objets",
      "Il ne se met jamais à jour",
      "Il ne proxifie pas profondément les valeurs imbriquées"
    ],
    "correctIndex": 3,
    "explanation": "$state.raw ne suit que la réassignation de la valeur entière. Les mutations des propriétés imbriquées ne déclencheront pas de mises à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Les rappels $effect s'exécutent-ils pendant le rendu côté serveur ?",
    "options": [
      "Oui, toujours",
      "Uniquement pour les valeurs dérivées",
      "Non, ils sont réservés au navigateur",
      "Uniquement avec un drapeau spécial"
    ],
    "correctIndex": 2,
    "explanation": "Les effets sont ignorés côté serveur car il n'y a pas de DOM à mettre à jour. Ils s'exécutent après le montage dans le navigateur.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Que rend le paragraphe ?\n\n```\n<script>\n  let name = $state(\"Ada\");\n</script>\n<p>Hello {name}!</p>\n```",
    "options": [
      "Hello {name}!",
      "Hello Ada!",
      "Hello name!",
      "Un paragraphe vide"
    ],
    "correctIndex": 1,
    "explanation": "L'expression est évaluée et la valeur d'état actuelle est insérée. Svelte met à jour le texte lorsque name change.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "template-syntax"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché dans le paragraphe ?\n\n```\n<script>\n  let n = $state(3);\n  let double = $derived(n * 2);\n</script>\n<p>{double}</p>\n```",
    "options": [
      "6",
      "3",
      "n * 2",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "$derived évalue l'expression et se met à jour lorsque n change. Avec n égal à 3, le résultat est 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Que journalise ce composant au montage ?",
    "options": [
      "Rien",
      "undefined",
      "0 une fois après le montage",
      "0 à chaque cycle de rendu"
    ],
    "correctIndex": 2,
    "explanation": "L'effet s'exécute une fois après le montage et journalise la valeur initiale. Il se réexécute ensuite lorsque count change.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Qu'est-ce que ce composant hérité rend ?\n\n```\n<script>\n  let n = 2;\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
    "options": [
      "4",
      "2",
      "n * 2",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "L'instruction réactive héritée assigne doubled chaque fois que n change, de sorte que le paragraphe affiche 4.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce composant est compilé ?\n\n```\n<script>\n  let n = $state(1);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
    "options": [
      "Il rend 2",
      "Il rend 1",
      "Il journalise seulement un avertissement",
      "C'est une erreur de compilation en mode runes"
    ],
    "correctIndex": 3,
    "explanation": "La rune $state active le mode runes, qui interdit les instructions réactives héritées. Utilisez plutôt $derived.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Que Child rend-il lorsqu'il est utilisé comme <Child title=\"News\" /> ?\n<!-- Child.svelte -->\n\n```\n<script>\n  let { title } = $props();\n</script>\n<h1>{title}</h1>\n```",
    "options": [
      "<h1>News</h1>",
      "<h1>title</h1>",
      "<h1>{title}</h1>",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "$props renvoie l'objet de props passé et la déstructuration lit title. La valeur News est rendue dans le titre.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Quelle valeur reste initialement dans le champ ?\n<!-- Field.svelte -->\n\n```\n<script>\n  let { value = $bindable(\"hi\") } = $props();\n</script>\n<input bind:value />\n```",
    "options": [
      "Chaîne vide",
      "hi",
      "undefined",
      "Une erreur de compilation"
    ],
    "correctIndex": 1,
    "explanation": "$bindable fournit la valeur par défaut hi lorsque le parent ne passe ni ne lie une autre valeur. Le champ démarre donc avec hi.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Quel est le paragraphe après un clic sur le bouton ?\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Add</button>\n<p>{count}</p>\n```",
    "options": [
      "count++",
      "Add",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire de clic incrémente l'état réactif, et le paragraphe se met à jour à 1.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "reactivity"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Combien de fois le gestionnaire s'exécute-t-il après deux clics ?\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button on:click|once={() => n++}>Go</button>\n```",
    "options": [
      "Deux fois",
      "Une fois",
      "Zéro fois",
      "À chaque mouvement de la souris"
    ],
    "correctIndex": 1,
    "explanation": "Le modificateur once supprime l'écouteur après sa première invocation. Les clics ultérieurs n'appellent pas le gestionnaire.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Que se passe-t-il à la soumission du formulaire ?\n\n```\n<script>\n  let sent = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); sent = true; }}>\n  <button>Send</button>\n</form>\n<p>{sent}</p>\n```",
    "options": [
      "L'action par défaut est empêchée et sent devient true",
      "La page navigue et sent reste false",
      "Une erreur de compilation survient",
      "Le bouton est désactivé"
    ],
    "correctIndex": 0,
    "explanation": "Appeler preventDefault arrête la navigation du navigateur, et le gestionnaire définit sent à true. Le paragraphe rend true.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Qu'apparaît-il dans le paragraphe après avoir tapé hi ?\n\n```\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>\n```",
    "options": [
      "hi",
      "Une chaîne vide",
      "{text}",
      "Le mot value"
    ],
    "correctIndex": 0,
    "explanation": "bind:value écrit chaque changement du champ dans la variable d'état. Le paragraphe rend le texte actuel.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Qu'est-ce qui est assigné à el après le montage ?\n\n```\n<script>\n  let el;\n</script>\n<input bind:this={el} />\n```",
    "options": [
      "La chaîne input",
      "Un store",
      "L'élément DOM input",
      "undefined pour toujours"
    ],
    "correctIndex": 2,
    "explanation": "bind:this assigne le nœud DOM rendu une fois l'élément monté. Avant le montage, la variable vaut undefined.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Qu'est-ce que ceci rend initialement ?\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}\n```",
    "options": [
      "Welcome",
      "Rien",
      "Les deux paragraphes",
      "Guest"
    ],
    "correctIndex": 3,
    "explanation": "La condition if est false initialement, donc la branche else rend Guest. Changer ok en true inverse le résultat.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Quel texte est rendu lorsque level vaut 2 ?\n\n```\n<script>\n  let level = $state(2);\n</script>\n{#if level === 1}<p>Low</p>{:else if level === 2}<p>Mid</p>{:else}<p>High</p>{/if}\n```",
    "options": [
      "High",
      "Mid",
      "Low",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "La branche else if correspondant à 2 rend Mid. Une seule branche d'une chaîne if est rendue.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Que produit ce bloc each ?\n\n```\n<script>\n  let items = [\"a\", \"b\"];\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}\n```",
    "options": [
      "0: a et 1: b",
      "1: a et 2: b",
      "a et b seulement",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "La seconde déclaration dans un bloc each est l'index basé sur zéro. Le résultat est 0: a suivi de 1: b.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Qu'est-ce que ce balisage garantit ?\n\n```\n<script>\n  let users = $state([{ id: 1, name: \"A\" }]);\n</script>\n{#each users as user (user.id)}\n  <p>{user.name}</p>\n{/each}\n```",
    "options": [
      "Les éléments sont triés par id",
      "Les id en double sont autorisés",
      "Les nœuds DOM sont appariés par id lors du réordonnancement",
      "Le tableau ne peut pas changer"
    ],
    "correctIndex": 2,
    "explanation": "L'expression de clé identifie chaque élément afin que Svelte déplace les nœuds DOM existants au lieu de les recréer. Les clés doivent être uniques.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu pour un tableau vide ?\n{#each [] as x}\n\n```\n  <p>{x}</p>\n{:else}\n  <p>Empty</p>\n{/each}\n```",
    "options": [
      "Rien",
      "Empty",
      "undefined",
      "Une erreur de compilation"
    ],
    "correctIndex": 1,
    "explanation": "La branche else d'un bloc each se rend lorsque la collection n'a aucun élément. Ici le tableau est vide, donc Empty est affiché.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Que <Card /> rend-il avec ce composant hérité ?\n<!-- Card.svelte -->\n\n```\n<div><slot>Default</slot></div>\n```",
    "options": [
      "Un div vide",
      "Le mot slot",
      "Une erreur de compilation",
      "Default dans le div"
    ],
    "correctIndex": 3,
    "explanation": "Le contenu de repli du slot est utilisé lorsque le parent ne fournit aucun contenu. Le div contient donc Default.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Que rend ce snippet ?",
    "options": [
      "Hi name",
      "Hi {name}",
      "Hi Ada",
      "Rien"
    ],
    "correctIndex": 2,
    "explanation": "Le paramètre du snippet reçoit Ada et {@render} insère le balisage du snippet. Le paragraphe affiche Hi Ada.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Que <Child><p>Hi</p></Child> rend-il ?\n<!-- Child.svelte -->\n\n```\n<script>\n  let { children } = $props();\n</script>\n<section>{@render children()}</section>\n```",
    "options": [
      "<section></section>",
      "<p>Hi</p>",
      "<section><p>Hi</p></section>",
      "Une erreur de compilation"
    ],
    "correctIndex": 2,
    "explanation": "Le balisage du parent est collecté dans le snippet children en mode runes. Le rendre place le paragraphe à l'intérieur de la section.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Quels éléments reçoivent la règle rouge ?\n\n```\n<p class=\"red\">Text</p>\n<style>\n  .red { color: red; }\n</style>\n```",
    "options": [
      "Tous les éléments .red de la page",
      "Aucun élément",
      "Uniquement l'élément body",
      "Uniquement les éléments de ce composant"
    ],
    "correctIndex": 3,
    "explanation": "Svelte limite le sélecteur aux éléments de ce composant en ajoutant une classe générée. Les styles ailleurs ne sont pas affectés.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Quel est l'effet de ce bloc style ?\n\n```\n<style>\n  :global(.danger) { color: red; }\n</style>\n```",
    "options": [
      "La règle est supprimée",
      "Seul ce composant la reçoit",
      "La règle s'applique globalement",
      "C'est une erreur de syntaxe"
    ],
    "correctIndex": 2,
    "explanation": ":global() exclut le sélecteur du cloisonnement de Svelte. Tout élément .danger de la page peut correspondre.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Quelle liste de classes le bouton a-t-il lorsque active est true ?\n\n```\n<script>\n  let active = $state(true);\n</script>\n<button class=\"btn\" class:active={active}>Go</button>\n```",
    "options": [
      "btn",
      "active",
      "btn active",
      "Aucune classe"
    ],
    "correctIndex": 2,
    "explanation": "La classe statique et la classe basculée sont combinées. Lorsque active est true, le bouton a à la fois btn et active.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Qu'est-ce que {@html} insère ?\n\n```\n<script>\n  let markup = \"<b>Hi</b>\";\n</script>\n{@html markup}\n```",
    "options": [
      "Le texte littéral <b>Hi</b>",
      "Une chaîne vide",
      "Le texte Hi en gras",
      "Une erreur de compilation"
    ],
    "correctIndex": 2,
    "explanation": "{@html} injecte la chaîne comme balisage au lieu de l'échapper. Le navigateur rend Hi en gras.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Quels nombres sont rendus ?\n{#each [1, 2] as n}\n\n```\n  {@const square = n * n}\n  <p>{square}</p>\n{/each}\n```",
    "options": [
      "1 et 2",
      "n * n deux fois",
      "Rien",
      "1 et 4"
    ],
    "correctIndex": 3,
    "explanation": "{@const} déclare une constante locale à l'intérieur du bloc each. Les carrés 1 et 4 sont rendus.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Qu'affiche le paragraphe initialement ?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const count = writable(0);\n</script>\n<p>{$count}</p>\n```",
    "options": [
      "0",
      "$count",
      "undefined",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "Le préfixe $ s'abonne automatiquement et rend la valeur actuelle du store, soit 0. Svelte se désabonne lorsque le composant est détruit.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Que contient ce store dérivé après que count devient 3 ?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(1);\n  const double = derived(count, (v) => v * 2);\n</script>\n```",
    "options": [
      "1",
      "2",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "derived se recalcule depuis sa source, donc lorsque count vaut 3, la valeur est 6. Le rappel reçoit la valeur actuelle de la source.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché dans le paragraphe ?\n\n```\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"key\", 42);\n  const value = getContext(\"key\");\n</script>\n<p>{value}</p>\n```",
    "options": [
      "undefined",
      "key",
      "Une erreur",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "Le contexte défini pendant l'initialisation est disponible pour getContext dans le même composant et ses descendants. La valeur est 42.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Quand le log a-t-il lieu ?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n```",
    "options": [
      "Pendant le rendu côté serveur",
      "À chaque mise à jour",
      "Avant l'exécution du script",
      "Après le premier rendu dans le navigateur"
    ],
    "correctIndex": 3,
    "explanation": "onMount s'exécute une fois dans le navigateur après le premier rendu du composant. Il ne s'exécute jamais pendant le rendu côté serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Que fait cette action au montage ?\n\n```\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />\n```",
    "options": [
      "Elle supprime le champ",
      "Elle donne le focus au champ",
      "Elle lie sa valeur",
      "Elle applique une transition"
    ],
    "correctIndex": 1,
    "explanation": "Une action reçoit le nœud DOM lorsque l'élément est monté. Appeler focus sur le nœud donne le focus au champ.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Que se passe-t-il lorsque visible devient false ?\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n{#if visible}<div transition:fade>Hi</div>{/if}\n```",
    "options": [
      "Le div est supprimé instantanément",
      "Le div reste dans le DOM",
      "Une erreur de compilation",
      "Le div s'estompe avant d'être retiré"
    ],
    "correctIndex": 3,
    "explanation": "Une transition sur un élément d'un bloc if joue lorsque l'élément est ajouté ou retiré. Le fondu s'exécute avant la fin du retrait.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Pourquoi ce balisage doit-il se trouver dans un bloc each avec clés ?\n\n```\n{#each items as item (item.id)}\n  <div animate:flip>{item.name}</div>\n{/each}\n```",
    "options": [
      "Flip a besoin d'un store",
      "Flip ne fonctionne qu'avec des champs de saisie",
      "Flip a besoin de nœuds DOM qu'il peut faire correspondre par clé",
      "Flip exige une transition"
    ],
    "correctIndex": 2,
    "explanation": "L'animation flip mesure les positions des nœuds avant et après une mise à jour avec clés. Les blocs each avec clés permettent à Svelte de faire correspondre les nœuds lors des réordonnancements.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Qu'est-ce que cet élément écoute ?\n\n```\n<script>\n  function onKey(e) { console.log(e.key); }\n</script>\n<svelte:window onkeydown={onKey} />\n```",
    "options": [
      "Les clics sur la fenêtre",
      "Les événements keydown sur la fenêtre",
      "Uniquement les événements de redimensionnement",
      "Rien en mode runes"
    ],
    "correctIndex": 1,
    "explanation": "svelte:window attache des écouteurs à l'objet window sans exiger d'élément DOM. Le mode runes utilise la syntaxe d'attribut onkeydown.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Quelle prop Child reçoit-il ?\n<!-- Parent.svelte -->\n\n```\n<Child {...{ title: \"Hi\" }} />\n```",
    "options": [
      "Aucune prop",
      "children uniquement",
      "Une erreur de compilation",
      "title défini à Hi"
    ],
    "correctIndex": 3,
    "explanation": "Les attributs étalés (spread) passent chaque propriété de l'objet comme une prop. L'enfant reçoit title avec la valeur Hi.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "props"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Que se passe-t-il après le clic sur le bouton ?\n\n```\n<script>\n  let obj = $state.raw({ n: 0 });\n</script>\n<button onclick={() => obj.n++}>{obj.n}</button>\n```",
    "options": [
      "Le libellé devient 1",
      "Une erreur de compilation",
      "L'objet est remplacé",
      "Le libellé reste 0"
    ],
    "correctIndex": 3,
    "explanation": "$state.raw ne proxifie pas profondément les valeurs imbriquées. Muter obj.n ne déclenche pas de mise à jour, donc le libellé rendu reste 0.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Quelle est la valeur de total ?\n\n```\n<script>\n  let items = [1, 2, 3];\n  let total = $derived.by(() => items.reduce((a, b) => a + b, 0));\n</script>\n<p>{total}</p>\n```",
    "options": [
      "0",
      "3",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "$derived.by exécute le rappel pour calculer une valeur dérivée. La somme du tableau est 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Quand cet effet journalise-t-il ?\n\n```\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(n));\n</script>\n```",
    "options": [
      "Après les mises à jour du DOM",
      "Avant les mises à jour du DOM",
      "Uniquement à la destruction",
      "Pendant la compilation"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre s'exécute avant que Svelte applique les changements du DOM. C'est l'équivalent en mode runes de beforeUpdate.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Quelle est la valeur de choice après avoir sélectionné le deuxième bouton radio ?\n\n```\n<script>\n  let choice = $state(\"a\");\n</script>\n<input type=\"radio\" bind:group={choice} value=\"a\" />\n<input type=\"radio\" bind:group={choice} value=\"b\" />\n```",
    "options": [
      "a",
      "value",
      "b",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "bind:group maintient la variable partagée synchronisée avec la valeur du bouton radio sélectionné. Sélectionner le deuxième bouton radio définit choice à b.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Quel style en ligne le paragraphe reçoit-il ?\n\n```\n<script>\n  let color = $state(\"red\");\n</script>\n<p style:color={color}>Text</p>\n```",
    "options": [
      "Aucun style",
      "color: color",
      "class=\"red\"",
      "color: red"
    ],
    "correctIndex": 3,
    "explanation": "La directive style définit la propriété CSS à la valeur de l'expression. Le paragraphe reçoit une couleur en ligne rouge.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Que se passe-t-il avec ce bloc each avec clés ?\n\n```\n{#each [1, 1] as n (n)}\n  <p>{n}</p>\n{/each}\n```",
    "options": [
      "Deux paragraphes sont rendus",
      "Un paragraphe est rendu",
      "Une erreur de clé en double",
      "Rien n'est rendu"
    ],
    "correctIndex": 2,
    "explanation": "Les clés doivent être uniques dans un bloc each. Les clés en double provoquent une erreur car Svelte ne peut pas faire correspondre les éléments de façon fiable.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Où ce balisage se retrouve-t-il ?\n\n```\n<svelte:head>\n  <title>Page</title>\n</svelte:head>\n```",
    "options": [
      "Dans le corps du composant",
      "À la fin du body du document",
      "Nulle part",
      "Dans le head du document"
    ],
    "correctIndex": 3,
    "explanation": "svelte:head place son contenu dans le head du document. Elle est couramment utilisée pour les titres et les balises meta.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "components",
      "template-syntax"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché pendant que la promesse est en attente ?\n\n```\n<script>\n  let promise = new Promise((r) => setTimeout(() => r(\"done\"), 100));\n</script>\n{#await promise}\n  <p>Loading</p>\n{:then value}\n  <p>{value}</p>\n{/await}\n```",
    "options": [
      "Loading",
      "done",
      "Rien",
      "Une erreur"
    ],
    "correctIndex": 0,
    "explanation": "La branche en attente d'un bloc await se rend jusqu'à ce que la promesse se résolve. Ensuite, la branche then affiche done.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Que journalise ce composant à la destruction ?",
    "options": [
      "À chaque mise à jour",
      "Lorsque le composant est détruit",
      "Jamais dans le navigateur",
      "Pendant le rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "onDestroy planifie un rappel pour le moment où le composant est retiré. Il s'exécute uniquement dans le navigateur.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Quel fichier définit la page pour /about ?\nsrc/routes/\n  about/\n    +page.svelte\n    +layout.svelte",
    "options": [
      "src/routes/about/+page.svelte",
      "src/routes/about.svelte",
      "src/pages/about.svelte",
      "src/routes/about/index.svelte"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit fait correspondre le chemin du répertoire à l'URL et utilise +page.svelte comme composant de cette route. Le layout l'enveloppe.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Quelle valeur est disponible comme data.id ?\nFile: +page.js at src/routes/user/[id]\n\n```\nexport const load = ({ params }) => ({ id: params.id });\nURL: /user/42\n```",
    "options": [
      "42",
      "id",
      "undefined",
      "[id]"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit fournit les paramètres de route via params dans les fonctions load. Les propriétés renvoyées deviennent data dans le composant de page.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Quelle fonction traite un POST de formulaire dans ce module ?\nFile: +page.server.js\n\n```\nexport const actions = {\n  default: async ({ request }) => ({ ok: true })\n};\n```",
    "options": [
      "load",
      "default action",
      "onSubmit",
      "GET handler"
    ],
    "correctIndex": 1,
    "explanation": "Une action de formulaire par défaut traite les soumissions POST vers la page. SvelteKit l'appelle avec un objet Request.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Que génère cet appel à compile ?\n\n```\nimport { compile } from \"svelte/compiler\";\nconst out = compile(source, { generate: \"server\" });\n```",
    "options": [
      "Du code DOM pour le navigateur",
      "Du code de rendu côté serveur",
      "Uniquement du CSS",
      "Uniquement un AST JSON"
    ],
    "correctIndex": 1,
    "explanation": "L'option generate choisit la sortie client ou serveur. Utiliser server produit du code destiné au SSR.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Quelle bibliothèque rend ce composant dans un test ?\n\n```\nimport { render } from \"@testing-library/svelte\";\nimport App from \"./App.svelte\";\nconst result = render(App);\n```",
    "options": [
      "svelte/store",
      "@testing-library/svelte",
      "svelte/transition",
      "vitest/dom"
    ],
    "correctIndex": 1,
    "explanation": "Le helper render de @testing-library/svelte monte un composant pour le tester. Il fonctionne avec des lanceurs de tests tels que Vitest.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Quel avertissement Svelte émet-il ?\n\n```\n<script>\n  function go() { console.log(\"go\"); }\n</script>\n<div onclick={go}>Click</div>\n```",
    "options": [
      "Sélecteur CSS inutilisé",
      "Clé each manquante",
      "Rune dépréciée",
      "Élément non interactif avec un gestionnaire de clic"
    ],
    "correctIndex": 3,
    "explanation": "Svelte signale les gestionnaires de clic sur les éléments non interactifs pour l'accessibilité. Utilisez un bouton ou ajoutez une gestion au clavier et un rôle.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Quelle option est sélectionnée initialement ?\n\n```\n<script>\n  let value = $state(\"b\");\n</script>\n<select bind:value>\n  <option value=\"a\">A</option>\n  <option value=\"b\">B</option>\n</select>\n```",
    "options": [
      "A",
      "Aucune",
      "Toujours la première option",
      "B"
    ],
    "correctIndex": 3,
    "explanation": "bind:value sur un select fait correspondre l'option dont la valeur est égale à la variable d'état. Puisque value vaut b, l'option B est sélectionnée.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quelle est la différence entre un bloc <script module> et le bloc <script> d'instance dans un fichier .svelte ?",
    "options": [
      "Le script de module s'exécute une seule fois et peut exporter des valeurs partagées par toutes les instances, tandis que le script d'instance s'exécute pour chaque instance du composant",
      "Le script de module s'exécute pour chaque instance, tandis que le script d'instance s'exécute une seule fois pour toute l'application",
      "Le script de module contient le balisage du composant, tandis que le script d'instance ne contient que les styles",
      "Les deux blocs s'exécutent une fois par chargement de page et aucun ne peut exporter de valeurs du composant"
    ],
    "correctIndex": 0,
    "explanation": "Un script de module est évalué une seule fois lorsque le module du composant est chargé pour la première fois, donc ses exports sont partagés. Le script d'instance s'exécute séparément pour chaque instance du composant et contient l'état propre à chaque instance.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Quelle syntaxe de balisage insère une expression JavaScript dans le DOM ?",
    "options": [
      "[[expression]]",
      "{expression}",
      "${expression}",
      "@expression"
    ],
    "correctIndex": 1,
    "explanation": "Les accolades insèrent la valeur d'une expression JavaScript dans le balisage. L'expression est réévaluée lorsque ses dépendances réactives changent.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Comment $state traite-t-il une valeur objet dans Svelte 5 ?",
    "options": [
      "Il gèle l'objet",
      "Il enveloppe l'objet dans un proxy réactif profond",
      "Il convertit chaque clé en store",
      "Il rend l'objet en lecture seule"
    ],
    "correctIndex": 1,
    "explanation": "$state proxifie profondément les objets simples et les tableaux afin que les mutations imbriquées soient suivies. Utilisez $state.raw lorsque la proxification n'est pas souhaitée.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Quelle syntaxe déclare une instruction réactive héritée dans Svelte ?",
    "options": [
      "@reactive",
      "#each",
      "$:",
      "::"
    ],
    "correctIndex": 2,
    "explanation": "Un libellé commençant par $: se réexécute en mode hérité chaque fois que ses dépendances changent. Le mode runes n'autorise pas cette syntaxe.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Quelle rune lit les props passées à un composant Svelte 5 ?",
    "options": [
      "$bindable",
      "$state",
      "$effect",
      "$props"
    ],
    "correctIndex": 3,
    "explanation": "$props renvoie l'objet de props et peut être déstructuré au niveau supérieur du composant. Il remplace export let en mode runes.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Quel attribut écoute les événements de clic en mode runes de Svelte 5 ?",
    "options": [
      "on:click=\"handler\"",
      "onclick={handler}",
      "@click=\"handler\"",
      "click={handler}"
    ],
    "correctIndex": 1,
    "explanation": "Le mode runes utilise des attributs d'événement standard tels que onclick avec une valeur fonction. La directive on: appartient à la syntaxe héritée.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Que fait le modificateur hérité |capture à un gestionnaire d'événement sur un élément parent ?",
    "options": [
      "Il empêche l'action par défaut du navigateur pour l'événement",
      "Il retire l'écouteur après le premier événement qu'il traite",
      "Il fait s'exécuter le gestionnaire pendant la phase de capture, de l'ancêtre vers la cible, avant les gestionnaires en phase de bouillonnement",
      "Il arrête l'événement après l'exécution du gestionnaire et l'empêche d'atteindre les ancêtres"
    ],
    "correctIndex": 2,
    "explanation": "Avec |capture, un gestionnaire parent se déclenche pendant que l'événement descend des ancêtres vers la cible, en phase de capture. Les gestionnaires en phase de bouillonnement s'exécutent ensuite au retour, sauf si la propagation est arrêtée.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quelle directive crée une liaison bidirectionnelle (« two way ») avec la valeur d'un champ ?",
    "options": [
      "on:value",
      "use:value",
      "value={}",
      "bind:value"
    ],
    "correctIndex": 3,
    "explanation": "bind:value maintient la valeur du champ et une variable modifiable synchronisées. Les changements dans un sens ou l'autre mettent à jour l'autre côté.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Quel bloc rend du balisage uniquement lorsqu'une condition est true ?",
    "options": [
      "{#if}",
      "{#when}",
      "{#show}",
      "{#case}"
    ],
    "correctIndex": 0,
    "explanation": "Le bloc if rend son contenu lorsque la condition est truthy. Il peut inclure des branches else if et else.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Quelle syntaxe each donne une clé stable à chaque élément dans Svelte ?",
    "options": [
      "{#each items as item key item}",
      "{#each items as item (item.id)}",
      "{#each items keyed as item}",
      "{#each items as item #id}"
    ],
    "correctIndex": 1,
    "explanation": "Une clé est placée entre parenthèses après le nom de l'élément. Les clés permettent à Svelte de préserver l'état des composants lorsqu'une liste est réordonnée.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Quelle directive remplit un slot hérité depuis un composant parent ?",
    "options": [
      "{#fill}",
      "slot={}",
      "let:",
      "{@slot}"
    ],
    "correctIndex": 1,
    "explanation": "Un parent définit l'attribut slot sur un élément pour le placer dans un slot nommé de l'enfant. Les anciens slots sont remplacés par des snippets en mode runes.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quelle paire de syntaxes définit et rend un snippet Svelte ?",
    "options": [
      "{#define} et {@use}",
      "{#part} et {@show}",
      "{#fragment} et {@insert}",
      "{#snippet} et {@render}"
    ],
    "correctIndex": 3,
    "explanation": "Un snippet est déclaré avec {#snippet name(...)} et rendu avec {@render name(...)}. Les snippets sont des morceaux de balisage réutilisables avec des paramètres délimités.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Quelle est la portée par défaut d'une règle de style dans un composant .svelte ?",
    "options": [
      "Globale à tout le document",
      "Limitée à ce composant",
      "Appliquée uniquement pendant le SSR",
      "Appliquée uniquement aux composants enfants"
    ],
    "correctIndex": 1,
    "explanation": "Svelte cloisonne le CSS du composant en ajoutant une classe générée aux éléments correspondants. Utilisez :global pour sortir du cloisonnement.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Dans Svelte 5, quelle prop reçoit les enfants passés entre les balises du composant ?",
    "options": [
      "slots",
      "children",
      "content",
      "fragment"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 passe le contenu enfant via la prop children. Un composant peut la lire avec $props et la rendre avec {@render children()}.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Quel modificateur hérité supprime un écouteur d'événement après le premier appel ?",
    "options": [
      "|preventDefault",
      "|stopPropagation",
      "|once",
      "|passive"
    ],
    "correctIndex": 2,
    "explanation": "Le modificateur once invoque le gestionnaire au plus une fois puis supprime l'écouteur. Il est disponible avec l'ancienne directive on:.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Que le contrat de store Svelte exige-t-il d'un store ?",
    "options": [
      "Une méthode set et une méthode get",
      "Une méthode subscribe qui notifie les abonnés",
      "Une propriété value et une méthode destroy",
      "Un proxy $state et une méthode update"
    ],
    "correctIndex": 1,
    "explanation": "Un store est tout objet doté d'une méthode subscribe qui appelle l'abonné avec la valeur actuelle et renvoie une fonction de désabonnement. Les stores modifiables ajoutent set et update.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Quel type de store expose une valeur mais n'a pas de méthode set publique ?",
    "options": [
      "readable",
      "writable",
      "derived",
      "mutable"
    ],
    "correctIndex": 0,
    "explanation": "Un store readable démarre avec une valeur et contrôle les mises à jour via sa fonction start. Les consommateurs peuvent s'abonner mais ne peuvent pas définir la valeur directement.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Quelle méthode de store modifiable reçoit la valeur actuelle et renvoie la suivante ?",
    "options": [
      "subscribe",
      "get",
      "update",
      "read"
    ],
    "correctIndex": 2,
    "explanation": "update appelle une fonction avec la valeur actuelle et stocke sa valeur de retour. set remplace la valeur directement.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Que renvoie le helper de store dérivé ?",
    "options": [
      "Une valeur simple",
      "Un nouveau store basé sur un ou plusieurs stores",
      "Une clé de contexte de composant",
      "Une action Svelte"
    ],
    "correctIndex": 1,
    "explanation": "derived crée un store en lecture seule dont la valeur est calculée à partir d'autres stores. Il se met à jour dès qu'une dépendance change.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quand setContext et getContext doivent-ils être appelés ?",
    "options": [
      "Après la première mise à jour du DOM",
      "Uniquement dans un gestionnaire d'événement",
      "Uniquement pendant le rendu côté serveur",
      "Pendant l'initialisation du composant"
    ],
    "correctIndex": 3,
    "explanation": "Le contexte doit être défini et lu pendant l'initialisation du composant. Une valeur de contexte n'est réactive que si elle contient une valeur réactive.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Qu'est-ce qui place un composant Svelte en mode runes ?",
    "options": [
      "L'utilisation d'une rune telle que $state ou $derived",
      "L'import de n'importe quel composant Svelte",
      "L'ajout d'un bloc style",
      "L'utilisation d'une balise script"
    ],
    "correctIndex": 0,
    "explanation": "Le mode runes est activé lorsqu'un composant utilise des runes ou lorsque le compilateur est configuré pour cela. Dans ce mode, les instructions réactives héritées sont indisponibles.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Que modifie $state.raw par rapport à $state ?",
    "options": [
      "Il rend la valeur en lecture seule",
      "Il évite la proxification profonde et ne réagit qu'à la réassignation",
      "Il convertit la valeur en store",
      "Il retarde les mises à jour jusqu'à onMount"
    ],
    "correctIndex": 1,
    "explanation": "$state.raw conserve la valeur assignée telle quelle au lieu de créer un proxy profond. Les mutations imbriquées ne sont pas suivies, la variable doit donc être réassignée.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Quel helper crée un instantané simple d'un proxy $state ?",
    "options": [
      "$state.raw",
      "$effect.tracking",
      "$state.snapshot",
      "$props.snapshot"
    ],
    "correctIndex": 2,
    "explanation": "$state.snapshot retire les proxys d'une valeur réactive et renvoie une copie simple. Il est utile avant de journaliser ou d'envoyer l'état hors du système réactif.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Quelle rune prend en charge un corps de fonction multiligne pour les valeurs calculées ?",
    "options": [
      "$derived.by",
      "$effect.pre",
      "$state.raw",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by prend une fonction et se recalcule lorsque ses dépendances réactives changent. Utilisez-la lorsqu'une expression serait trop complexe pour $derived.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Quand un $effect standard s'exécute-t-il dans le navigateur ?",
    "options": [
      "Pendant la compilation",
      "Avant l'exécution du script du composant",
      "Après la mise à jour du DOM",
      "Uniquement côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "$effect s'exécute après le montage et après l'application des changements d'état pertinents au DOM. Les effets ne s'exécutent pas pendant le rendu côté serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Quel hook de cycle de vie s'exécute uniquement dans le navigateur après le montage d'un composant ?",
    "options": [
      "onMount",
      "onDestroy",
      "setContext",
      "beforeUpdate"
    ],
    "correctIndex": 0,
    "explanation": "onMount s'exécute après le montage du composant dans le navigateur et non pendant le SSR. Il peut renvoyer une fonction de nettoyage.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Qu'une action Svelte peut-elle renvoyer depuis sa fonction d'installation ?",
    "options": [
      "Un nouveau composant",
      "Une chaîne de classe CSS",
      "Un objet avec des méthodes update et destroy",
      "Un abonnement à un store"
    ],
    "correctIndex": 2,
    "explanation": "Une action reçoit l'élément et des paramètres facultatifs, puis peut renvoyer un objet avec des hooks update et destroy. update s'exécute lorsque les paramètres changent.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Quelles directives appliquent une transition lorsqu'un élément entre dans le DOM et en sort ?",
    "options": [
      "animate: et bind:",
      "in: et out: réunis en transition:",
      "use: et on:",
      "class: et style:"
    ],
    "correctIndex": 1,
    "explanation": "transition: applique à la fois le comportement d'entrée et de sortie. in: applique uniquement l'entrée et out: uniquement la sortie.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Où une directive animate: peut-elle être utilisée ?",
    "options": [
      "Sur un enfant direct d'un bloc each avec clés",
      "Sur n'importe quel attribut HTML ordinaire",
      "Sur une prop de composant",
      "Sur l'élément body"
    ],
    "correctIndex": 0,
    "explanation": "Les animations s'appliquent aux éléments enfants directs d'un bloc each avec clés. Le helper flip anime le repositionnement lorsque la liste avec clés change.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Quel fichier SvelteKit crée l'interface utilisateur d'une route ?",
    "options": [
      "+page.js",
      "+layout.js",
      "+page.svelte",
      "+server.svelte"
    ],
    "correctIndex": 2,
    "explanation": "Un fichier +page.svelte définit le composant rendu pour cette route. Les fichiers +layout.svelte voisins enveloppent les pages enfants.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quel dossier de route SvelteKit capture un segment de chemin dynamique ?",
    "options": [
      "{slug}",
      "[slug]",
      "<slug>",
      ":slug"
    ],
    "correctIndex": 1,
    "explanation": "Un répertoire nommé [slug] correspond à un segment dynamique et expose sa valeur via params. Les paramètres rest utilisent [...rest].",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Comment une page SvelteKit reçoit-elle les données renvoyées par une fonction load ?",
    "options": [
      "Comme un store global nommé load",
      "Via getContext uniquement",
      "Via un paramètre d'action",
      "Comme la prop data"
    ],
    "correctIndex": 3,
    "explanation": "Les résultats des fonctions load sont disponibles pour la page comme la prop data. En mode runes, la page peut la lire avec $props.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Quelle directive SvelteKit améliore progressivement un formulaire ?",
    "options": [
      "use:enhance",
      "bind:form",
      "on:submit|preventDefault",
      "enhance={true}"
    ],
    "correctIndex": 0,
    "explanation": "L'action enhance de $app/forms intercepte la soumission du formulaire et utilise une action de formulaire sans rechargement complet de la page. Les formulaires fonctionnent encore avant le chargement de JavaScript.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Quelle option de page désactive le rendu côté serveur pour une page SvelteKit ?",
    "options": [
      "export const csr = false",
      "export const ssr = false",
      "export const prerender = false",
      "export const hydrate = false"
    ],
    "correctIndex": 1,
    "explanation": "Définir ssr à false empêche le rendu de la page côté serveur. Le balisage de la page est plutôt produit dans le navigateur.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Quelle propriété du résultat de compilation Svelte contient le JavaScript généré ?",
    "options": [
      "ast.code",
      "css.code",
      "js.code",
      "dom.code"
    ],
    "correctIndex": 2,
    "explanation": "Le compilateur renvoie un objet js dont la propriété code contient le module généré. La sortie CSS est renvoyée séparément sous css.code.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Quel plugin Vite active SvelteKit dans une configuration Vite ?",
    "options": [
      "svelte() de svelte/compiler",
      "compile() de svelte/compiler",
      "kit() de @sveltejs/kit",
      "sveltekit() de @sveltejs/kit/vite"
    ],
    "correctIndex": 3,
    "explanation": "Les projets SvelteKit enregistrent normalement sveltekit() dans le tableau des plugins Vite. Ce plugin relie le routage, la compilation et les outils de développement.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Quel attribut de script active TypeScript dans un composant Svelte ?",
    "options": [
      "lang=\"ts\"",
      "type=\"typescript\"",
      "ts={true}",
      "compiler=\"ts\""
    ],
    "correctIndex": 0,
    "explanation": "Un bloc script avec lang=\"ts\" est prétraité comme du TypeScript. L'outil svelte-check vérifie les types des composants.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Quel helper rend un composant dans un test unitaire Svelte typique ?",
    "options": [
      "mountComponent",
      "render",
      "createRoot",
      "compileComponent"
    ],
    "correctIndex": 1,
    "explanation": "Testing Library expose render pour monter un composant dans un DOM de test. Des requêtes telles que getByRole inspectent ensuite la sortie rendue.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Quelle capacité est la plus utile dans Svelte DevTools pendant le débogage ?",
    "options": [
      "Minifier le CSS de production",
      "Inspecter l'arbre des composants et l'état actuel",
      "Générer les types de route",
      "Compiler des composants sur un serveur"
    ],
    "correctIndex": 1,
    "explanation": "Svelte DevTools affiche la hiérarchie des composants et permet aux développeurs d'inspecter les valeurs réactives. SvelteKit documente aussi des flux de débogage dans le navigateur.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Quel balisage est le plus susceptible de produire un avertissement d'accessibilité Svelte ?",
    "options": [
      "<button type=\"button\">Save</button>",
      "<label for=\"name\">Name</label>",
      "<img src=\"cat.png\">",
      "<input id=\"name\">"
    ],
    "correctIndex": 2,
    "explanation": "Les images ont besoin d'un texte alternatif significatif, donc l'absence d'attribut alt déclenche un avertissement a11y. Svelte rapporte les problèmes d'accessibilité à la compilation.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Qu'encourage data-sveltekit-preload-data=\"hover\" SvelteKit à faire ?",
    "options": [
      "Précharger le code et les données d'un lien au survol",
      "Désactiver la navigation côté client",
      "Précharger uniquement les images",
      "Forcer un rechargement complet du document"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit peut précharger le code et les données d'un lien lorsque l'utilisateur survole celui-ci. Cela réduit la latence perçue de navigation.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "sveltekit"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Quel adaptateur émet un site entièrement statique depuis SvelteKit ?",
    "options": [
      "adapter-node",
      "adapter-auto",
      "adapter-static",
      "adapter-vercel"
    ],
    "correctIndex": 2,
    "explanation": "adapter-static prérend les routes en fichiers statiques. Il exige que les routes concernées soient prérendables.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Quel helper lit une valeur de store une fois en s'abonnant et en se désabonnant immédiatement ?",
    "options": [
      "subscribeOnce",
      "read",
      "get",
      "snapshot"
    ],
    "correctIndex": 2,
    "explanation": "get s'abonne au store, capture la valeur actuelle et se désabonne. C'est un helper de commodité de svelte/store.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Quand la fonction start d'un store readable s'exécute-t-elle ?",
    "options": [
      "À l'évaluation du module",
      "Après le retrait de chaque abonné",
      "À chaque appel à set",
      "Lorsque le premier abonné s'abonne"
    ],
    "correctIndex": 3,
    "explanation": "La fonction start s'exécute lorsque le premier abonné s'abonne. Elle peut renvoyer une fonction de démontage qui s'exécute lorsque le dernier abonné part.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Quel appel à un store dérivé surveille deux stores et combine leurs valeurs ?",
    "options": [
      "derived([a, b], ([$a, $b]) => $a + $b)",
      "derived(a, b)",
      "combine(a, b)",
      "writable([a, b])"
    ],
    "correctIndex": 0,
    "explanation": "Le premier argument de derived peut être un tableau de stores. Le rappel reçoit la valeur actuelle de chaque dépendance dans le même ordre.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Quelle fonction Svelte vérifie si une clé de contexte existe sans lire sa valeur ?",
    "options": [
      "getContext",
      "hasContext",
      "setContext",
      "readContext"
    ],
    "correctIndex": 1,
    "explanation": "hasContext renvoie un booléen pour une clé donnée. Comme setContext et getContext, elle doit être appelée pendant l'initialisation du composant.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Que fait une fonction renvoyée par $effect ?",
    "options": [
      "Elle définit la prochaine dépendance de l'effet",
      "Elle annule le montage du composant",
      "Elle nettoie l'exécution précédente de l'effet",
      "Elle convertit l'effet en valeur dérivée"
    ],
    "correctIndex": 2,
    "explanation": "Un effet peut renvoyer une fonction de nettoyage. Svelte l'appelle avant que l'effet ne s'exécute à nouveau et à la destruction du composant.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Quel hook de cycle de vie s'exécute immédiatement avant la destruction d'un composant ?",
    "options": [
      "onMount",
      "beforeUpdate",
      "afterUpdate",
      "onDestroy"
    ],
    "correctIndex": 3,
    "explanation": "onDestroy s'exécute avant le démontage et peut libérer des minuteurs ou des abonnements. Il s'exécute aussi lorsque le composant est créé pour le SSR, le nettoyage réservé au navigateur demande donc de l'attention.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Quel fichier SvelteKit enveloppe chaque page sous un répertoire de route ?",
    "options": [
      "+layout.svelte",
      "+page.js",
      "+error.svelte",
      "+app.html"
    ],
    "correctIndex": 0,
    "explanation": "Un fichier +layout.svelte rend un balisage partagé autour de ses routes enfants. Les layouts peuvent être imbriqués pour limiter une interface partagée à une partie de l'arbre des routes.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Quel module SvelteKit peut définir des fonctions load réservées au serveur et des actions de formulaire ?",
    "options": [
      "+page.js",
      "+layout.js",
      "+page.server.js",
      "+server.js"
    ],
    "correctIndex": 2,
    "explanation": "Un module +page.server.js s'exécute uniquement côté serveur. Il peut utiliser des secrets et un accès à la base de données et peut exporter des actions pour les formulaires.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Que montre le paragraphe après un clic ?\n\n```\n<script>\n  let n = $state(4);\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>\n```",
    "options": [
      "4",
      "5",
      "{n}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le gestionnaire de clic incrémente l'état réactif de 4 à 5. Le paragraphe affiche la nouvelle valeur.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Qu'affiche le paragraphe ?\n\n```\n<script>\n  let n = $state(3);\n  let doubled = $derived(n * 2);\n</script>\n<p>{doubled}</p>\n```",
    "options": [
      "6",
      "3",
      "n * 2",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "$derived évalue n * 2 avec n égal à 3. Le paragraphe affiche 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé au montage et après un clic ?\n\n```\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n<button onclick={() => n = 1}>Set</button>\n```",
    "options": [
      "1 puis 0",
      "0 puis 1",
      "0 uniquement",
      "Rien dans le navigateur"
    ],
    "correctIndex": 1,
    "explanation": "L'effet s'exécute une fois après le montage avec 0. Le passage de n à 1 déclenche une autre exécution qui journalise 1.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Que rend <Card name=\"Ada\" /> ?\n<!-- Card.svelte -->\n\n```\n<script>\n  let { name } = $props();\n</script>\n<p>{name}</p>\n```",
    "options": [
      "{name}",
      "undefined",
      "Ada",
      "name"
    ],
    "correctIndex": 2,
    "explanation": "$props renvoie l'objet des props, et la déstructuration lit name. La valeur passée Ada est affichée dans le paragraphe.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce formulaire est soumis ?\n\n```\n<script>\n  let done = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); done = true; }}>\n  <button>Send</button>\n</form>\n```",
    "options": [
      "Le navigateur navigue vers une autre page",
      "L'action par défaut est empêchée et done passe à true",
      "Une erreur de compilation se produit",
      "Le gestionnaire s'exécute deux fois"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault empêche la navigation du navigateur. Le gestionnaire définit ensuite done à true.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Que montre le paragraphe après la sélection de Mango ?\n\n```\n<script>\n  let flavor = $state(\"vanilla\");\n</script>\n<select bind:value={flavor}>\n  <option value=\"vanilla\">Vanilla</option>\n  <option value=\"mango\">Mango</option>\n  <option value=\"mint\">Mint</option>\n</select>\n<p>{flavor}</p>\n```",
    "options": [
      "vanilla",
      "Vanilla",
      "{flavor}",
      "mango"
    ],
    "correctIndex": 3,
    "explanation": "Sélectionner Mango écrit la valeur d'option mango dans flavor via bind:value. Le paragraphe rend cette valeur liée, et non le texte du libellé.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché initialement ?\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}\n```",
    "options": [
      "Guest",
      "Welcome",
      "Les deux paragraphes",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "La condition du if est fausse, donc la branche else affiche Guest. Une seule branche d'une chaîne if est affichée.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Qu'affiche ceci après le clic sur le bouton ?\n\n```\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n<button onclick={() => items = [\"b\", \"a\"]}>Flip</button>\n{#each items as item (item)}<p>{item}</p>{/each}\n```",
    "options": [
      "a puis b",
      "Rien",
      "b puis a",
      "Deux éléments vides"
    ],
    "correctIndex": 2,
    "explanation": "Le clic remplace le tableau par b suivi de a. Le bloc each avec clé affiche les éléments dans cet ordre.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Qu'affiche cet extrait ?\n\n```\n{#snippet label(text)}\n  <b>{text}</b>\n{/snippet}\n{@render label(\"Go\")}\n```",
    "options": [
      "<b>Go</b>",
      "<b>text</b>",
      "{@render label(\"Go\")}",
      "Une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "Le snippet reçoit Go comme paramètre text. Le rendu du snippet produit un élément gras contenant Go.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Qu'est-ce que ce script journalise ?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(2);\n  n.subscribe((v) => console.log(v));\n  n.set(5);\n</script>\n```",
    "options": [
      "5 uniquement",
      "2 puis 5",
      "Rien",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "L'abonnement reçoit immédiatement la valeur actuelle 2. L'appel à set notifie ensuite l'abonné avec 5.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Qu'est-ce que ce script journalise ?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const label = readable(\"ready\", () => {});\n  label.subscribe((v) => console.log(v));\n</script>\n```",
    "options": [
      "Rien",
      "ready deux fois",
      "ready",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Un store readable délivre sa valeur actuelle lors de l'abonnement. L'abonné journalise donc ready une seule fois.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Qu'est-ce que ce script journalise ?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const squared = derived(n, ($n) => $n * $n);\n  squared.subscribe((v) => console.log(v));\n  n.set(3);\n</script>\n```",
    "options": [
      "4 uniquement",
      "4 puis 9",
      "9 uniquement",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le store dérivé démarre à 4 et notifie son abonné. Définir la source à 3 recalcule et journalise 9.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Qu'affiche Child ?\n<!-- Parent.svelte -->\n\n```\n<script>import { setContext } from \"svelte\"; setContext(\"theme\", \"dark\");</script>\n<Child />\n<!-- Child.svelte -->\n<script>import { getContext } from \"svelte\"; const theme = getContext(\"theme\");</script>\n<p>{theme}</p>\n```",
    "options": [
      "undefined",
      "{theme}",
      "light",
      "dark"
    ],
    "correctIndex": 3,
    "explanation": "Le parent définit le contexte theme lors de l'initialisation. L'enfant lit la même clé et affiche dark.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Quand le journal apparaît-il ?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n<p>Ready</p>\n```",
    "options": [
      "Sur le serveur et dans le navigateur",
      "Uniquement dans le navigateur après le montage",
      "À la compilation",
      "Jamais"
    ],
    "correctIndex": 1,
    "explanation": "onMount s'exécute uniquement dans le navigateur après le montage du composant. Il ne s'exécute pas pendant le rendu côté serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé lorsque la div est montée puis démontée ?\n\n```\n<script>\n  function ping(node) {\n    console.log(\"action\");\n    return { destroy() { console.log(\"gone\"); } };\n  }\n</script>\n<div use:ping></div>\n```",
    "options": [
      "action puis gone",
      "gone uniquement",
      "action uniquement",
      "Ni l'un ni l'autre"
    ],
    "correctIndex": 0,
    "explanation": "Le corps de l'action s'exécute lorsque l'élément est monté. Son hook destroy s'exécute lorsque l'élément est supprimé.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Que se passe-t-il au clic sur Hide ?\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n<button onclick={() => visible = false}>Hide</button>\n{#if visible}<p transition:fade>Bye</p>{/if}\n```",
    "options": [
      "L'élément est supprimé instantanément",
      "L'élément s'estompe avant d'être supprimé",
      "L'élément est masqué par CSS",
      "Une erreur de compilation se produit"
    ],
    "correctIndex": 1,
    "explanation": "transition:fade applique une sortie lorsque le bloc est supprimé. Svelte conserve l'élément dans le DOM jusqu'à la fin du fondu.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Que se passe-t-il au clic sur Swap ?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([{ id: 1 }, { id: 2 }]);\n  function swap() { items = items.slice().reverse(); }\n</script>\n<button onclick={swap}>Swap</button>\n{#each items as item (item.id)}\n  <p animate:flip>{item.id}</p>\n{/each}\n```",
    "options": [
      "Une erreur de compilation se produit",
      "Rien ne bouge",
      "Les paragraphes avec clé s'animent vers leurs nouvelles positions",
      "Seul le premier élément subsiste"
    ],
    "correctIndex": 2,
    "explanation": "Le bloc each est avec clé, donc flip peut retrouver les éléments après le réordonnancement. Il anime les paragraphes vers leurs nouvelles positions.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Quelle URL affiche ce composant ?\n<!-- src/routes/about/+page.svelte -->\n\n```\n<h1>About</h1>\n```",
    "options": [
      "/src/routes/about",
      "/pages/about",
      "Rien tant qu'aucun fichier load n'existe",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit associe la structure du dossier routes aux URL. Un +page.svelte sous about est affiché pour /about.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché à /blog/hello ?\n<!-- src/routes/blog/[slug]/+page.js -->\n\n```\nexport const load = ({ params }) => ({ slug: params.slug });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<p>{data.slug}</p>\n```",
    "options": [
      "slug",
      "hello",
      "/blog/hello",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "La valeur du segment dynamique hello est disponible sous params.slug dans la fonction load. La prop data renvoyée affiche hello.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Qu'affiche la page ?\n<!-- +page.js -->\n\n```\nexport const load = () => ({ title: \"News\" });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<h1>{data.title}</h1>\n```",
    "options": [
      "title",
      "undefined",
      "{data.title}",
      "News"
    ],
    "correctIndex": 3,
    "explanation": "La fonction load renvoie title dans son objet data. La page reçoit cet objet comme data et affiche News.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Que se passe-t-il à la soumission du formulaire ?\n\n```\n<script>\n  import { enhance } from \"$app/forms\";\n</script>\n<form method=\"POST\" use:enhance>\n  <button>Save</button>\n</form>\n```",
    "options": [
      "Une navigation complète se produit toujours",
      "La soumission est prise en charge sans rechargement complet",
      "Une erreur de compilation se produit",
      "La méthode devient GET"
    ],
    "correctIndex": 1,
    "explanation": "L'action enhance intercepte le POST et le soumet via les actions de formulaire SvelteKit. La page ne se recharge pas complètement.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Qu'envoie le serveur pour cette page ?\n<!-- +page.js -->\n\n```\nexport const ssr = false;\n<!-- +page.svelte -->\n<script>\n  let text = $state(\"client\");\n</script>\n<p>{text}</p>\n```",
    "options": [
      "Le HTML contenant client",
      "Aucun balisage du composant page sur le serveur",
      "Une erreur de compilation",
      "Le HTML contenant le mot text"
    ],
    "correctIndex": 1,
    "explanation": "Avec ssr défini à false, le composant page n'est pas rendu sur le serveur. Son balisage est créé dans le navigateur.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Que contient js.code ?\n\n```\n<script>\n  import { compile } from \"svelte/compiler\";\n  const { js } = compile(\"<p>Hi</p>\", { generate: \"client\" });\n</script>\n```",
    "options": [
      "Le balisage d'origine",
      "Uniquement l'AST analysé",
      "Un module JavaScript compilé",
      "Uniquement le CSS du composant"
    ],
    "correctIndex": 2,
    "explanation": "compile renvoie un objet js dont la propriété code contient le JavaScript généré. La sortie CSS est renvoyée séparément.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Quel tableau de plugins démarre correctement cette application SvelteKit ?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });\n```",
    "options": [
      "plugins: [svelte()]",
      "Aucun plugin n'est nécessaire",
      "plugins: [compile()]",
      "plugins: [sveltekit()]"
    ],
    "correctIndex": 3,
    "explanation": "Le plugin sveltekit de @sveltejs/kit/vite fournit l'intégration de build SvelteKit requise. La configuration affichée est correcte.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Qu'est-ce que svelte-check signale pour <Child /> ?\n<!-- Child.svelte -->\n\n```\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n<p>{count}</p>\n```",
    "options": [
      "Aucune erreur",
      "Prop requise count manquante",
      "count doit être une chaîne",
      "La syntaxe de l'interface est invalide"
    ],
    "correctIndex": 1,
    "explanation": "L'interface Props exige count, mais le parent ne fournit aucune prop. svelte-check signale la prop requise manquante.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Après le rendu et un clic, que vaut button.textContent ?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>Count {n}</button>\n```",
    "options": [
      "Count 0",
      "Count 1",
      "1",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le texte initial du bouton est Count 0. Le clic incrémente n, donc le balisage réactif le met à jour en Count 1.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Quelle vue des DevTools permet le mieux d'inspecter visible après un clic ?\n\n```\n<script>\n  let visible = $state(false);\n</script>\n<button onclick={() => visible = !visible}>Toggle</button>\n{#if visible}<p>Open</p>{/if}\n```",
    "options": [
      "Les requêtes réseau",
      "L'arbre des composants et l'état",
      "Une superposition de grille CSS",
      "L'analyseur de bundle"
    ],
    "correctIndex": 1,
    "explanation": "Svelte DevTools peut afficher la hiérarchie des composants et les valeurs réactives actuelles. C'est donc adapté pour inspecter visible après interaction.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Quel avertissement de compilation est le plus probable ?\n\n```\n<img src=\"cat.png\">\n<button onclick={() => {}}>Save</button>\n```",
    "options": [
      "L'image n'a pas d'attribut alt",
      "Le bouton a besoin d'une classe",
      "L'image a besoin d'un id",
      "Aucun avertissement"
    ],
    "correctIndex": 0,
    "explanation": "Svelte avertit lorsqu'il manque un texte alternatif sur les images. Un texte alt pertinent fait partie d'un balisage accessible.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Que demande ce lien à SvelteKit de faire ?\n\n```\n<a href=\"/docs\" data-sveltekit-preload-data=\"hover\">Docs</a>\n```",
    "options": [
      "Précharger le code et les données au survol",
      "Forcer un rechargement complet de la page",
      "Précharger uniquement les images",
      "Désactiver le routage côté client"
    ],
    "correctIndex": 0,
    "explanation": "L'attribut preload data indique à SvelteKit de charger le code et les données de la route cible lorsque l'utilisateur survole le lien. Cela accélère la navigation ultérieure.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "sveltekit"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Quel type de déploiement cette configuration vise-t-elle ?\n\n```\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// +layout.js\nexport const prerender = true;\n```",
    "options": [
      "Des fichiers statiques",
      "Uniquement un serveur Node",
      "Aucune sortie de build",
      "Uniquement le rendu dynamique côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "adapter-static écrit les pages prérendues sous forme de fichiers statiques. Le paramètre prerender rend les routes éligibles à cette sortie.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce composant est compilé ?\n\n```\n<script>\n  let n = $state(0);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
    "options": [
      "Il se compile sans sortie",
      "Il ne produit qu'un avertissement",
      "C'est une erreur de compilation en mode runes",
      "doubled reste à 0"
    ],
    "correctIndex": 2,
    "explanation": "L'utilisation de $state place le composant en mode runes. Les instructions réactives héritées y sont interdites, donc la compilation échoue.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après le clic sur Mutate ?\n\n```\n<script>\n  let user = $state.raw({ name: \"Ada\" });\n</script>\n<button onclick={() => user.name = \"Grace\"}>Mutate</button>\n<p>{user.name}</p>\n```",
    "options": [
      "Grace",
      "Ada",
      "Une erreur de compilation",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "$state.raw ne crée pas de proxy pour les propriétés imbriquées, donc la mutation n'est pas suivie. Réaffecter user déclencherait une mise à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Qu'est-ce que plain ?\n\n```\n<script>\n  let user = $state({ name: \"Ada\" });\n  const plain = $state.snapshot(user);\n</script>\n<p>{plain.name}</p>\n```",
    "options": [
      "Un proxy réactif",
      "Un objet simple contenant Ada",
      "Un store",
      "Une erreur de compilation"
    ],
    "correctIndex": 1,
    "explanation": "$state.snapshot supprime la réactivité de la valeur et renvoie un instantané simple. Le paragraphe affiche Ada.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché initialement ?\n\n```\n<script>\n  let n = $state(2);\n  let result = $derived.by(() => {\n    const values = [];\n    for (let i = 0; i < n; i++) values.push(i);\n    return values;\n  });\n</script>\n<p>{result.join(\",\")}</p>\n```",
    "options": [
      "0,1",
      "0,1,2",
      "Une chaîne vide",
      "Une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by construit un tableau de 0 à n moins 1. Avec n égal à 2, la sortie jointe est 0,1.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après le montage et un clic ?\n\n```\n<script>\n  let id = $state(1);\n  $effect(() => {\n    console.log(\"watch\", id);\n    return () => console.log(\"cleanup\", id);\n  });\n</script>\n<button onclick={() => id = 2}>Next</button>\n```",
    "options": [
      "watch 1, watch 2",
      "cleanup 1, watch 2",
      "watch 1, cleanup 1, watch 2",
      "watch 2 uniquement"
    ],
    "correctIndex": 2,
    "explanation": "La première exécution journalise watch 1. Avant de réagir à 2, Svelte exécute cleanup 1, puis le nouvel effet journalise watch 2.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Quand le journal s'exécute-t-il ?\n\n```\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(\"pre\", n));\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>\n```",
    "options": [
      "Avant la mise à jour du DOM",
      "Uniquement après la mise à jour du DOM",
      "Uniquement sur le serveur",
      "Jamais"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre s'exécute avant que Svelte applique les changements d'état au DOM. Un $effect standard s'exécute après la mise à jour du DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Quel est le texte dans le HTML serveur et après l'hydratation ?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let text = $state(\"server\");\n  onMount(() => text = \"browser\");\n</script>\n<p>{text}</p>\n```",
    "options": [
      "browser puis browser",
      "server puis server",
      "server puis browser",
      "Rien puis browser"
    ],
    "correctIndex": 2,
    "explanation": "Le rendu serveur utilise la valeur initiale server. onMount change la valeur en browser après l'hydratation côté client.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé initialement et après le clic sur Change ?\n\n```\n<script>\n  function mark(node, value) {\n    console.log(value);\n    return { update(next) { console.log(next); } };\n  }\n  let label = $state(\"a\");\n</script>\n<div use:mark={label}></div>\n<button onclick={() => label = \"b\"}>Change</button>\n```",
    "options": [
      "a uniquement",
      "a puis b",
      "b uniquement",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Les actions reçoivent le paramètre initial lors du montage. Modifier le paramètre appelle update avec la nouvelle valeur.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Que se passe-t-il au clic sur Show ?\n\n```\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly>Hello</p>{/if}\n```",
    "options": [
      "Le paragraphe entre en volant",
      "Le paragraphe sort en volant",
      "Une erreur de compilation se produit",
      "Le paragraphe apparaît sans animation"
    ],
    "correctIndex": 0,
    "explanation": "La directive in: applique une transition d'entrée lorsque l'élément apparaît. La transition fly anime cette entrée.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Que se passe-t-il au clic sur Close ?\n\n```\n<script>\n  import { slide } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p out:slide>Panel</p>{/if}\n```",
    "options": [
      "Le paragraphe reste indéfiniment",
      "Le paragraphe glisse vers la sortie puis est supprimé",
      "Le paragraphe glisse vers l'intérieur",
      "Une erreur de compilation se produit"
    ],
    "correctIndex": 1,
    "explanation": "out:slide applique une transition de sortie lorsque le bloc est supprimé. Le paragraphe reste pendant l'animation puis est supprimé.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Quel est le résultat de la compilation ?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item}\n  <p animate:flip>{item}</p>\n{/each}\n```",
    "options": [
      "Cela se compile et s'anime au montage",
      "Cela échoue car le bloc each n'a pas de clé",
      "La directive est ignorée",
      "Seul un avertissement est émis"
    ],
    "correctIndex": 1,
    "explanation": "Les animations exigent un bloc each avec clé dont l'élément animé est un enfant direct. Ce bloc each n'a pas de clé.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Qu'affiche le paragraphe si aucun parent ne définit ce contexte ?\n\n```\n<script>\n  import { getContext } from \"svelte\";\n  const theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>\n```",
    "options": [
      "undefined",
      "Une erreur à l'exécution",
      "light",
      "Une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "getContext renvoie undefined lorsqu'aucun ancêtre n'a défini la clé. L'appel est valide car il a lieu pendant l'initialisation du composant.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après le clic sur Set ?\n\n```\n<script>\n  import { writable, fromStore } from \"svelte/store\";\n  const source = writable(1);\n  const count = fromStore(source);\n</script>\n<button onclick={() => source.set(2)}>Set</button>\n<p>{count.current}</p>\n```",
    "options": [
      "1 puis 2",
      "1 uniquement",
      "2 uniquement",
      "Une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "fromStore expose la valeur actuelle du store via une propriété current réactive. La mise à jour du store source modifie la valeur affichée.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "state-runes"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Qu'est-ce que ceci journalise ?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(4);\n  n.update((v) => v + 1);\n  n.subscribe((v) => console.log(v));\n</script>\n```",
    "options": [
      "4",
      "6",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update transmet 4 au callback et stocke le 5 renvoyé. S'abonner ensuite journalise immédiatement 5.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Qu'est-ce que ce script journalise ?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const value = readable(0, () => {\n    console.log(\"start\");\n    return () => console.log(\"stop\");\n  });\n  const unsub = value.subscribe(() => {});\n  unsub();\n</script>\n```",
    "options": [
      "stop puis start",
      "start uniquement",
      "start puis stop",
      "Rien"
    ],
    "correctIndex": 2,
    "explanation": "Le premier abonnement démarre le store readable et journalise start. Se désabonner du dernier abonné exécute le nettoyage et journalise stop.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n  total.subscribe((v) => console.log(v));\n</script>\n```",
    "options": [
      "12",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Le callback dérivé reçoit les deux valeurs sources et les additionne. L'abonnement journalise le total calculé 3.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Quelles routes reçoivent ce balisage ?\n<!-- src/routes/+layout.svelte -->\n\n```\n<script>\n  let { children } = $props();\n</script>\n<nav>Nav</nav>\n{@render children()}\n```",
    "options": [
      "Uniquement la route index",
      "Toutes les routes filles sous src/routes",
      "Uniquement les routes serveur",
      "Aucune route"
    ],
    "correctIndex": 1,
    "explanation": "Un layout racine enveloppe les pages de son dossier et toutes les routes imbriquées. Le snippet children affiche la route fille correspondante.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Quelle URL affiche cette page ?\n<!-- src/routes/(admin)/settings/+page.svelte -->\n\n```\n<h1>Settings</h1>\n```",
    "options": [
      "/(admin)/settings",
      "/admin/settings",
      "Aucune URL à cause des parenthèses",
      "/settings"
    ],
    "correctIndex": 3,
    "explanation": "Les groupes de routes entre parenthèses organisent les fichiers sans ajouter de segment de chemin. La page est disponible à /settings.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Que se passe-t-il pendant le rendu côté serveur ?\n<!-- +page.server.js -->\n\n```\nexport const load = () => {\n  const width = window.innerWidth;\n  return { width };\n};\n```",
    "options": [
      "Cela fonctionne et renvoie zéro",
      "Cela échoue car window n'existe pas sur le serveur",
      "SvelteKit remplace window par document",
      "Une erreur de compilation se produit"
    ],
    "correctIndex": 1,
    "explanation": "Les fonctions load serveur s'exécutent sous Node, où window n'existe pas. Les API propres au navigateur doivent être utilisées dans le code load universel protégé pour le navigateur.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Quelle action de formulaire s'exécute à la soumission ?\n<!-- +page.svelte -->\n\n```\n<form method=\"POST\" action=\"?/save\">\n  <button>Save</button>\n</form>\n<!-- +page.server.js -->\nexport const actions = { save: () => ({ saved: true }) };\n```",
    "options": [
      "L'action par défaut",
      "L'action save",
      "Aucune action car l'URL contient une requête",
      "Une erreur de compilation"
    ],
    "correctIndex": 1,
    "explanation": "La requête action sélectionne l'action nommée save dans le module serveur de la page. SvelteKit invoque cette action pour la requête POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Quelle rune de Svelte 5 remplace export let pour les props des composants ?",
    "options": [
      "$state",
      "$props",
      "$derived",
      "$bindable"
    ],
    "correctIndex": 1,
    "explanation": "En mode runes, let { ... } = $props() lit l'objet des props. export let est l'alternative héritée.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "runes"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Que permet $bindable sur une prop de composant ?",
    "options": [
      "Un accès en lecture seule",
      "Des valeurs dérivées automatiques",
      "Une liaison bidirectionnelle depuis le parent",
      "Des props réservées au serveur"
    ],
    "correctIndex": 2,
    "explanation": "$bindable permet à un parent d'utiliser bind: avec la prop. Une valeur par défaut peut être fournie dans l'appel.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Quelle rune calcule une valeur avec le corps d'une fonction comportant plusieurs instructions ?",
    "options": [
      "$derived.by",
      "$state.raw",
      "$effect.pre",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by prend une fonction et recalcule son résultat lorsque les dépendances changent. $derived est destiné à une expression unique.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Quand un callback $effect s'exécute-t-il dans Svelte 5 ?",
    "options": [
      "Pendant la compilation",
      "Avant l'exécution du script du composant",
      "Uniquement pendant le rendu côté serveur",
      "Après la mise à jour du DOM"
    ],
    "correctIndex": 3,
    "explanation": "Les effets s'exécutent après le montage et après les mises à jour du DOM dues aux changements d'état. Ils ne s'exécutent pas pendant le SSR.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Quel est l'objectif de $effect.pre ?",
    "options": [
      "Exécuter les effets une seule fois",
      "S'exécuter avant la mise à jour du DOM",
      "Remplacer $derived",
      "Désactiver la réactivité"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre s'exécute avant la mise à jour du DOM, ce qui est utile pour lire la mise en page avant un changement. Un $effect simple s'exécute ensuite.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Comment sont déterminées les dépendances d'un bloc réactif hérité tel que $: { doubled = count * 2; } ?",
    "options": [
      "Chaque variable déclarée dans le composant devient une dépendance",
      "Seule la variable assignée dans le bloc est suivie comme dépendance",
      "Les variables référencées dans le bloc sont suivies, et le bloc se réexécute lorsque l'une d'elles change",
      "Les dépendances doivent être listées explicitement après le bloc"
    ],
    "correctIndex": 2,
    "explanation": "En mode hérité, le compilateur suit les variables réactives référencées par un bloc $:. Lorsque l'une de ces valeurs change, le bloc se réexécute avant le rendu de son résultat.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Quel fichier contient une fonction load serveur propre à une page dans SvelteKit ?",
    "options": [
      "+page.server.js",
      "+page.js",
      "+layout.js",
      "+server.js"
    ],
    "correctIndex": 0,
    "explanation": "+page.server.js exporte une fonction load qui s'exécute uniquement sur le serveur. Le load de +page.js est universel.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quel type de données une fonction load serveur SvelteKit peut-elle renvoyer ?",
    "options": [
      "Uniquement des chaînes",
      "Uniquement des nombres",
      "Des fonctions et des classes",
      "Des données sérialisables"
    ],
    "correctIndex": 3,
    "explanation": "Les résultats load serveur doivent être sérialisables car ils voyagent jusqu'au navigateur. Les promesses peuvent être diffusées en flux dans un cas particulier.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Où sont définies les actions de formulaire nommées de SvelteKit ?",
    "options": [
      "+page.svelte",
      "+page.server.js",
      "+layout.js",
      "hooks.server.js"
    ],
    "correctIndex": 1,
    "explanation": "Les actions nommées sont exportées depuis +page.server.js et ciblées avec action=\"?/name\".",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Qu'ajoute use:enhance à un formulaire SvelteKit ?",
    "options": [
      "Une validation côté serveur",
      "Des jetons CSRF automatiques",
      "Une soumission côté client sans rechargement complet",
      "Un prérendu statique"
    ],
    "correctIndex": 2,
    "explanation": "use:enhance intercepte la soumission et applique le résultat de l'action sans navigation complète. Le formulaire natif fonctionne toujours lorsque l'utilisateur n'a pas JavaScript.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Quel export désactive le rendu côté client dans SvelteKit ?",
    "options": [
      "export const ssr = false",
      "export const prerender = false",
      "export const ssr = true",
      "export const csr = false"
    ],
    "correctIndex": 3,
    "explanation": "csr = false empêche l'hydratation côté client et JavaScript pour la page. ssr contrôle la génération du HTML serveur.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Quelle option de page prérend une route au moment du build ?",
    "options": [
      "export const prerender = true",
      "export const ssr = false",
      "export const csr = true",
      "export const trailingSlash = \"always\""
    ],
    "correctIndex": 0,
    "explanation": "prerender = true fait générer par SvelteKit un HTML statique pour la route pendant le build.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Quelle fonction de svelte/compiler convertit le source d'un composant en JavaScript ?",
    "options": [
      "parse",
      "preprocess",
      "compile",
      "walk"
    ],
    "correctIndex": 2,
    "explanation": "compile renvoie un objet avec js.code, css et warnings. parse ne produit qu'un AST.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Que fait generate: \"server\" dans un appel à compile ?",
    "options": [
      "Émet du code DOM pour le navigateur",
      "Émet du code prêt pour le SSR",
      "Ignore la compilation",
      "Génère uniquement le CSS"
    ],
    "correctIndex": 1,
    "explanation": "L'option generate sélectionne client (par défaut), server ou false. La sortie serveur est utilisée pour le rendu côté serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Quel module fournit le plugin Vite pour un projet SvelteKit ?",
    "options": [
      "svelte-loader",
      "vite-plugin-svelte",
      "@sveltejs/vite-plugin-svelte-kit",
      "@sveltejs/kit/vite"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit s'intègre à Vite via le plugin @sveltejs/kit/vite. Il enveloppe le plugin Vite Svelte sous-jacent.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Quel adaptateur officiel produit un site purement statique ?",
    "options": [
      "@sveltejs/adapter-static",
      "@sveltejs/adapter-node",
      "@sveltejs/adapter-vercel",
      "@sveltejs/adapter-bun"
    ],
    "correctIndex": 0,
    "explanation": "adapter-static génère des fichiers statiques pour les hôtes qui ne servent que des ressources. Les routes doivent être prérendables ou utiliser un fallback.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Quel exécuteur de tests est recommandé par la documentation Svelte pour les projets Vite ?",
    "options": [
      "Jest",
      "Mocha",
      "Vitest",
      "QUnit"
    ],
    "correctIndex": 2,
    "explanation": "Le guide de test recommande Vitest pour les projets basés sur Vite. Playwright ou Cypress sont suggérés pour les tests de bout en bout.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Quelle API de Svelte 5 monte un composant dans un test unitaire ?",
    "options": [
      "new Component()",
      "mount(Component, { target })",
      "renderComponent()",
      "createComponent()"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 exporte mount depuis le package svelte. Elle accepte le composant et des options incluant un élément cible.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Quelle commande VS Code démarre un terminal avec le débogueur activé pour SvelteKit ?",
    "options": [
      "Terminal: New Terminal",
      "Tasks: Run Task",
      "Debug: Start Debugging",
      "Debug: JavaScript Debug Terminal"
    ],
    "correctIndex": 3,
    "explanation": "Le JavaScript Debug Terminal exécute npm run dev avec des points d'arrêt dans le code client ou serveur. Il s'ouvre depuis la palette de commandes.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Qu'annonce la région live de SvelteKit après une navigation côté client ?",
    "options": [
      "Le nouveau titre de la page",
      "Tout le corps HTML",
      "Le nom de la fonction load",
      "Les paramètres de la route"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit lit le nouveau <title> pour sa région live. Chaque page doit avoir un titre descriptif unique.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Après une navigation côté client, quel élément SvelteKit met-il au focus par défaut ?",
    "options": [
      "Le premier lien",
      "L'élément <main>",
      "L'élément <body>",
      "L'élément précédemment au focus"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit met <body> au focus pour imiter un chargement complet de page. Un élément avec autofocus a la priorité.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Quelle fonctionnalité SvelteKit charge d'avance le code et les données pour une navigation possible ?",
    "options": [
      "Le hachage des ressources",
      "Le préchargement de liens",
      "La fusion de requêtes",
      "Les en-têtes Server-Timing"
    ],
    "correctIndex": 1,
    "explanation": "Les options de lien peuvent précharger le code et les données nécessaires à une navigation. Les nouvelles applications l'activent sur l'élément body.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un effet en cascade (waterfall) dans le contexte des performances SvelteKit ?",
    "options": [
      "Une animation CSS",
      "Un prérendu échoué",
      "Un adaptateur personnalisé",
      "Une séquence de requêtes dépendantes"
    ],
    "correctIndex": 3,
    "explanation": "Un effet en cascade est une chaîne de requêtes séquentielles où chacune dépend de la réponse précédente. Le préchargement et les fonctions load serveur aident à l'éviter.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Quel avertissement du compilateur se déclenche pour une div cliquable sans prise en charge du clavier ?",
    "options": [
      "a11y-no-noninteractive-element-interactions",
      "css-unused-selector",
      "state_referenced_locally",
      "a11y-missing-alt"
    ],
    "correctIndex": 0,
    "explanation": "Svelte vérifie l'accessibilité à la compilation et signale les éléments non interactifs avec des gestionnaires d'interaction. Préférez un bouton ou ajoutez des rôles et des gestionnaires clavier.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Quel attribut active TypeScript dans le script d'un composant Svelte ?",
    "options": [
      "type=\"typescript\"",
      "language=\"ts\"",
      "lang=\"ts\"",
      "ts"
    ],
    "correctIndex": 2,
    "explanation": "<script lang=\"ts\"> marque le script pour le traitement TypeScript. svelte-check valide le résultat.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Quelle commande signale les diagnostics de types et d'accessibilité dans les fichiers .svelte ?",
    "options": [
      "tsc --noEmit",
      "svelte-check",
      "svelte-build",
      "npm run lint"
    ],
    "correctIndex": 1,
    "explanation": "svelte-check analyse les composants Svelte à la recherche de problèmes TypeScript et d'accessibilité. Il complète tsc pour les fichiers TS simples.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "accessibility"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Quel hook SvelteKit peut définir la langue de la page par requête dans app.html ?",
    "options": [
      "handleError",
      "reroute",
      "load",
      "handle"
    ],
    "correctIndex": 3,
    "explanation": "Le hook handle peut utiliser transformPageChunk pour remplacer un espace réservé dans app.html. Cela permet un attribut lang basé sur la requête.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "sveltekit"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Que fait fail(400, data) dans une action de formulaire SvelteKit ?",
    "options": [
      "Renvoie data avec un statut 400",
      "Lève une erreur 500",
      "Redirige vers une autre page",
      "Arrête le JavaScript côté client"
    ],
    "correctIndex": 0,
    "explanation": "fail renvoie des données de validation avec un statut non 2xx pour que le formulaire affiche les erreurs. Il ne dépile pas la pile comme une exception.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Quelle fonction SvelteKit redirige depuis une fonction load ou une action ?",
    "options": [
      "error",
      "goto",
      "redirect",
      "invalidate"
    ],
    "correctIndex": 2,
    "explanation": "redirect lève une réponse de redirection que SvelteKit prend en charge. error lève de même une erreur HTTP.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Quel couple de fonctions transmet des valeurs dans l'arbre des composants sans props ?",
    "options": [
      "createEventDispatcher / on",
      "setContext / getContext",
      "mount / unmount",
      "goto / invalidate"
    ],
    "correctIndex": 1,
    "explanation": "setContext stocke une valeur pour les descendants et getContext la récupère. Le contexte est défini pendant l'initialisation du composant.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Que renvoie la méthode subscribe d'un store Svelte ?",
    "options": [
      "La valeur actuelle",
      "Un store dérivé",
      "Une Promise",
      "Une fonction de désabonnement"
    ],
    "correctIndex": 3,
    "explanation": "subscribe appelle immédiatement le callback avec la valeur actuelle et renvoie une fonction de désabonnement. La syntaxe $store l'utilise en interne.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Quel préfixe s'abonne automatiquement à un store dans un composant Svelte ?",
    "options": [
      "$",
      "#",
      "@",
      "&"
    ],
    "correctIndex": 0,
    "explanation": "Un store référencé comme $store est automatiquement abonné et désabonné par le compilateur. Cela fonctionne pour les variables store de premier niveau.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Quel helper de store construit une valeur à partir d'autres stores ?",
    "options": [
      "writable",
      "readable",
      "derived",
      "get"
    ],
    "correctIndex": 2,
    "explanation": "derived combine des stores et transforme leurs valeurs. Il renvoie un store readable qui se met à jour lorsque les sources changent.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Quelle directive héritée transmet un événement DOM d'un enfant à son parent ?",
    "options": [
      "onclick",
      "on:click",
      "createEventDispatcher",
      "dispatchEvent"
    ],
    "correctIndex": 1,
    "explanation": "En mode hérité, on:click sans gestionnaire transmet l'événement au parent. Svelte 5 le remplace par des props callback.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Quel modificateur hérité empêche l'action par défaut d'un événement ?",
    "options": [
      "|stopPropagation",
      "|once",
      "|passive",
      "|preventDefault"
    ],
    "correctIndex": 3,
    "explanation": "on:submit|preventDefault appelle preventDefault sur l'événement. Les modificateurs peuvent être chaînés en syntaxe héritée.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Quelle syntaxe de Svelte 5 attache un gestionnaire de clic ?",
    "options": [
      "onclick={fn}",
      "on:click={fn}",
      "click={fn}",
      "@click={fn}"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 utilise des attributs d'événement comme onclick. Les directives héritées on: fonctionnent toujours mais sont dépréciées.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Quel attribut crée une liaison bidirectionnelle pour une saisie texte ?",
    "options": [
      "value={text}",
      "on:input",
      "bind:value",
      "use:value"
    ],
    "correctIndex": 2,
    "explanation": "bind:value maintient une variable synchronisée avec la valeur de la saisie. Svelte ajoute automatiquement l'écouteur d'événement.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "En quoi le balisage dans un {#if} diffère-t-il d'un balisage identique masqué avec CSS display: none ?",
    "options": [
      "Les deux conservent le balisage dans le DOM ; {#if} ne fait que changer son style",
      "{#if} retire le balisage du DOM lorsque la condition est fausse, tandis que display:none le garde dans le DOM mais invisible",
      "Display:none retire le balisage du DOM, tandis que {#if} le masque seulement visuellement",
      "Aucune des deux approches ne modifie le DOM ; toutes deux n'affectent que le style"
    ],
    "correctIndex": 1,
    "explanation": "Un bloc if crée son contenu uniquement lorsque la condition est vraie et le détruit lorsque la condition devient fausse. Le masquage CSS laisse les éléments montés mais non affichés.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Dans un bloc each, quel est l'objectif d'une clé ?",
    "options": [
      "Trier les éléments",
      "Limiter le nombre d'éléments",
      "Appliquer des classes CSS",
      "Identifier les éléments entre les mises à jour"
    ],
    "correctIndex": 3,
    "explanation": "Une clé indique à Svelte quel élément est lequel lorsque la liste change, pour que les nœuds puissent être déplacés plutôt que recréés.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Quelle fonctionnalité de Svelte 5 fournit des blocs de balisage nommés réutilisables ?",
    "options": [
      "Les snippets",
      "Les actions",
      "Les transitions",
      "Les stores"
    ],
    "correctIndex": 0,
    "explanation": "Les snippets déclarés avec {#snippet name()} se rendent avec {@render name()}. Ils remplacent les slots hérités en mode runes.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Comment le CSS est-il limité à un seul composant Svelte ?",
    "options": [
      "En utilisant :global",
      "En ajoutant un attribut module",
      "Svelte limite automatiquement les sélecteurs",
      "En important un fichier CSS"
    ],
    "correctIndex": 2,
    "explanation": "Svelte ajoute une classe générée et réécrit les sélecteurs pour que les styles ne s'appliquent que dans le composant. :global permet de s'en affranchir.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Quel répertoire contient les fichiers de route +page.svelte dans SvelteKit ?",
    "options": [
      "src/lib",
      "src/routes",
      "static",
      "src/app.html"
    ],
    "correctIndex": 1,
    "explanation": "src/routes associe les fichiers aux chemins d'URL. +page.svelte affiche l'UI pour cette route.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Quelle fonction du cycle de vie Svelte s'exécute après le premier montage du composant ?",
    "options": [
      "onDestroy",
      "beforeUpdate",
      "afterUpdate",
      "onMount"
    ],
    "correctIndex": 3,
    "explanation": "onMount enregistre un callback qui s'exécute lorsque le composant est ajouté au DOM. Il ne s'exécute pas pendant le rendu côté serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une action Svelte utilisée avec use: ?",
    "options": [
      "Une fonction recevant le nœud DOM",
      "Une classe CSS",
      "Une prop de composant",
      "Un préfixe de store"
    ],
    "correctIndex": 0,
    "explanation": "Une action est une fonction appelée avec le nœud DOM au montage. Elle peut renvoyer des gestionnaires update et destroy.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Quelle directive applique une transition in/out à un élément ?",
    "options": [
      "animate:fade",
      "use:fade",
      "transition:fade",
      "bind:fade"
    ],
    "correctIndex": 2,
    "explanation": "transition: applique une transition lorsque l'élément entre dans ou sort du DOM. animate: sert au réordonnancement des listes avec clé.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Quelle directive anime le réordonnancement d'éléments each avec clé ?",
    "options": [
      "transition:",
      "animate:",
      "use:",
      "class:"
    ],
    "correctIndex": 1,
    "explanation": "animate: fonctionne uniquement sur un élément enfant direct d'un bloc each avec clé. Elle anime les changements de position.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Quelle balise Svelte met l'exécution en pause dans le débogueur lorsqu'une valeur change ?",
    "options": [
      "@debug",
      "@console",
      "#debug",
      "{@debug}"
    ],
    "correctIndex": 3,
    "explanation": "La balise {@debug value} agit comme une instruction debugger à chaque changement de la valeur. Elle est destinée au développement.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Que permet le démarrage de Vite avec NODE_OPTIONS=\"--inspect\" ?",
    "options": [
      "Déboguer Node.js dans Chrome DevTools",
      "Le prérendu statique",
      "La vérification de types",
      "La minification CSS"
    ],
    "correctIndex": 0,
    "explanation": "Le flag --inspect permet à Chrome ou Edge d'attacher un débogueur Node.js dédié. Des points d'arrêt peuvent être définis dans le code serveur.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Quel outil est suggéré pour trouver les plus gros packages d'un bundle ?",
    "options": [
      "svelte-check",
      "adapter-static",
      "rollup-plugin-visualizer",
      "PageSpeed Insights"
    ],
    "correctIndex": 2,
    "explanation": "rollup-plugin-visualizer rapporte la taille des modules. PageSpeed Insights analyse plutôt un site déployé.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Quelle fonctionnalité SvelteKit groupe les fetches de différentes fonctions load serveur en une seule requête ?",
    "options": [
      "Le découpage de code",
      "La fusion de requêtes",
      "Le hachage de fichiers",
      "Les en-têtes Server-Timing"
    ],
    "correctIndex": 1,
    "explanation": "La fusion de requêtes combine les fetches effectués par différentes fonctions load serveur en une seule requête navigateur. Le chargement parallèle s'applique aux fonctions load universelles.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Qu'affiche le paragraphe ?\n\n```\n<script>\n  let count = $state(2);\n  count += 3;\n</script>\n<p>{count}</p>\n```",
    "options": [
      "5",
      "2",
      "3",
      "{count}"
    ],
    "correctIndex": 0,
    "explanation": "L'affectation met à jour l'état réactif avant le rendu, donc le paragraphe affiche 5.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "template-syntax"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché dans le paragraphe ?\n\n```\n<script>\n  let a = $state(4);\n  let b = $derived(a + 1);\n  a = 10;\n</script>\n<p>{b}</p>\n```",
    "options": [
      "5",
      "10",
      "11",
      "a + 1"
    ],
    "correctIndex": 2,
    "explanation": "$derived lit la valeur actuelle de a, qui vaut 10 après l'affectation, donc b vaut 11.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Que fait ce composant au montage ?\n\n```\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n```",
    "options": [
      "Rien n'est journalisé",
      "Journalise 0 une fois après le montage",
      "Journalise 0 deux fois",
      "Journalise undefined"
    ],
    "correctIndex": 1,
    "explanation": "L'effet s'exécute une fois après le montage et journalise la valeur initiale. Il se réexécute ensuite lorsque n change.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Qu'affiche Child lorsqu'il est utilisé comme <Child /> ?\n<!-- Child.svelte -->\n\n```\n<script>\n  let { label = \"Guest\" } = $props();\n</script>\n<p>{label}</p>\n```",
    "options": [
      "undefined",
      "label",
      "Rien",
      "Guest"
    ],
    "correctIndex": 3,
    "explanation": "La déstructuration avec valeur par défaut donne à la prop une valeur de secours lorsque le parent ne passe rien.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Que devient le paragraphe au fur et à mesure de la saisie ?\n\n```\n<script>\n  let text = $state(\"hi\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>\n```",
    "options": [
      "Il commence par hi et suit la saisie",
      "Il reste vide",
      "Il reste à hi indéfiniment",
      "C'est une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "bind:value maintient text synchronisé avec l'élément de saisie, et le paragraphe lit le même état réactif.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Quel paragraphe est affiché ?\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}\n  <p>Yes</p>\n{:else}\n  <p>No</p>\n{/if}\n```",
    "options": [
      "Yes",
      "Les deux",
      "No",
      "Rien"
    ],
    "correctIndex": 2,
    "explanation": "ok est faux, donc la branche else affiche le paragraphe contenant No.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Qu'affiche ce bloc each ?\n\n```\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}\n```",
    "options": [
      "1: a et 2: b",
      "0: a et 1: b",
      "a et b",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "La variable d'index optionnelle commence à zéro, produisant 0: a et 1: b.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Quel est le balisage affiché initialement ?\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>{n}</button>\n```",
    "options": [
      "<button>1</button>",
      "<button>n</button>",
      "Rien",
      "<button>0</button>"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire ne s'est pas encore exécuté, donc le bouton affiche initialement la valeur d'état actuelle 0.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "state-runes"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Que fait le modificateur once ici ?\n\n```\n<script>\n  let n = 0;\n</script>\n<button on:click|once={() => n++}>{n}</button>\n```",
    "options": [
      "Exécute le gestionnaire au plus une fois",
      "Empêche l'action par défaut",
      "Arrête la propagation",
      "Provoque une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "En syntaxe héritée, |once supprime l'écouteur après sa première invocation.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Qu'affiche le paragraphe ?\n\n```\n<script>\n  let x = 3;\n  $: y = x * 3;\n</script>\n<p>{y}</p>\n```",
    "options": [
      "3",
      "9 uniquement après un clic",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "L'instruction réactive héritée s'exécute avec la valeur initiale de x, affectant 9 à y.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Que se passe-t-il lorsque ce composant est compilé ?\n\n```\n<script>\n  let x = $state(1);\n  $: y = x * 2;\n</script>\n```",
    "options": [
      "Il affiche 2",
      "C'est une erreur de compilation en mode runes",
      "Il ne journalise qu'un avertissement",
      "Il crée un store"
    ],
    "correctIndex": 1,
    "explanation": "L'utilisation de $state active le mode runes, qui interdit les instructions réactives héritées. Utilisez plutôt $derived.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Quel balisage ce snippet produit-il ?\n\n```\n{#snippet row(text)}\n  <li>{text}</li>\n{/snippet}\n<ul>{@render row(\"A\")}</ul>\n```",
    "options": [
      "<ul>{text}</ul>",
      "Rien",
      "Une erreur de compilation",
      "<ul><li>A</li></ul>"
    ],
    "correctIndex": 3,
    "explanation": "Le snippet est rendu avec l'argument A, produisant un élément de liste dans le ul.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Qu'affiche le parent ?\n<!-- Child.svelte -->\n\n```\n<div><slot /></div>\n<!-- Parent.svelte -->\n<Child>Hello</Child>\n```",
    "options": [
      "<div>Hello</div>",
      "<div><slot /></div>",
      "<div></div>",
      "Une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "Le contenu hérité du slot du parent remplace l'élément slot dans l'enfant.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Que fait Svelte avec ce bloc style ?\n\n```\n<p class=\"note\">Hi</p>\n<style>\n  .note { color: red; }\n</style>\n```",
    "options": [
      "Applique le rouge à chaque .note de la page",
      "Supprime le style",
      "Ajoute une classe générée pour que seul ce composant soit rouge",
      "Lève une erreur de compilation"
    ],
    "correctIndex": 2,
    "explanation": "Svelte réécrit le sélecteur avec une classe générée pour que les styles soient limités à ce composant.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Qu'affiche le paragraphe ?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(1);\n</script>\n<p>{$n}</p>\n```",
    "options": [
      "$n",
      "1",
      "undefined",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Le préfixe $ s'abonne automatiquement au store et lit sa valeur actuelle de 1.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché dans le paragraphe ?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const d = derived(n, ($n) => $n * 5);\n</script>\n<p>{$d}</p>\n```",
    "options": [
      "2",
      "$n * 5",
      "undefined",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "derived transforme la valeur 2 du store via le callback, donnant 10.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Qu'affiche Child ?\n\n```\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"theme\", \"dark\");\n</script>\n<Child />\n<script>\n  let theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>\n```",
    "options": [
      "dark",
      "theme",
      "undefined",
      "Une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "setContext rend la valeur disponible aux descendants, et getContext la récupère dans Child.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Quand le journal apparaît-il ?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n```",
    "options": [
      "Pendant le rendu côté serveur",
      "À la compilation",
      "Après le montage du composant",
      "Jamais"
    ],
    "correctIndex": 2,
    "explanation": "Les callbacks onMount s'exécutent uniquement dans le navigateur après l'ajout du composant au DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Que fait cette action ?\n\n```\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />\n```",
    "options": [
      "Masque la saisie",
      "Met le focus sur la saisie au montage",
      "Lève une erreur de compilation",
      "Lie la valeur de la saisie"
    ],
    "correctIndex": 1,
    "explanation": "Une action reçoit le nœud DOM lorsqu'il est monté, donc appeler focus place le curseur dans la saisie.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Que se passe-t-il lorsque show passe à false ?\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let show = $state(true);\n</script>\n{#if show}\n  <p transition:fade>Hi</p>\n{/if}\n```",
    "options": [
      "Rien ne change",
      "La page navigue",
      "Une erreur de compilation se produit",
      "Le paragraphe s'estompe avant d'être supprimé"
    ],
    "correctIndex": 3,
    "explanation": "Une transition sur un élément dans un bloc if se joue lorsqu'il entre dans ou sort du DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Que fait animate:flip ici ?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let list = $state([1, 2]);\n</script>\n{#each list as n (n)}\n  <p animate:flip>{n}</p>\n{/each}\n```",
    "options": [
      "Anime la position lorsque des éléments avec clé se réordonnent",
      "Fait entrer les éléments en fondu",
      "Trie la liste par ordre alphabétique",
      "Provoque une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "flip anime le déplacement des éléments each avec clé lorsque leur ordre change.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Qu'est-ce qui arrive à +page.svelte à /items/42 ?\n\n```\n// +page.server.js\nexport function load({ params }) {\n  return { id: params.id };\n}\n```",
    "options": [
      "{ params }",
      "undefined",
      "{ id: \"42\" }",
      "Une Promise"
    ],
    "correctIndex": 2,
    "explanation": "Le résultat du load serveur devient les données de la page, donc id est le paramètre de route 42.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Quel est le résultat de cette fonction load ?\n\n```\n// +page.server.js\nexport function load() {\n  return { fn: () => 1 };\n}\n```",
    "options": [
      "Elle affiche 1",
      "Une erreur car les données doivent être sérialisables",
      "Elle est ignorée",
      "Elle se compile avec un avertissement"
    ],
    "correctIndex": 1,
    "explanation": "Les données load serveur doivent être sérialisables pour voyager jusqu'au navigateur, donc les fonctions ne peuvent pas être renvoyées.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Que se passe-t-il lorsque l'on clique sur le bouton ?\n<!-- +page.svelte -->\n\n```\n<form method=\"POST\" action=\"?/save\" use:enhance>\n  <button>Save</button>\n</form>\n<!-- +page.server.js exports save -->\n```",
    "options": [
      "Un rechargement complet de la page",
      "Aucune requête n'est effectuée",
      "Une erreur de compilation se produit",
      "Une soumission côté client met à jour la page"
    ],
    "correctIndex": 3,
    "explanation": "use:enhance intercepte le POST et applique le résultat de l'action sans navigation complète.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Que renvoie cette action de formulaire ?\n\n```\n// +page.server.js\nexport async function save({ request }) {\n  const data = await request.formData();\n  return fail(400, { error: \"Missing\" });\n}\n```",
    "options": [
      "Des données de validation avec le statut 400",
      "Une erreur 500",
      "Une redirection vers la page d'accueil",
      "Uniquement un avertissement de compilation"
    ],
    "correctIndex": 0,
    "explanation": "fail renvoie des données avec un statut non 2xx pour que la page affiche le message d'erreur.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Qu'est-ce qui est envoyé au navigateur ?\n\n```\n// +page.js\nexport const ssr = false;\nexport const csr = true;\n```",
    "options": [
      "Du HTML entièrement rendu depuis le serveur",
      "Aucun HTML du tout",
      "Une coquille vide que le navigateur rend",
      "Du HTML statique prérendu"
    ],
    "correctIndex": 2,
    "explanation": "Avec ssr désactivé, le serveur envoie une coquille et le navigateur rend la page à l'aide de JavaScript côté client.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Que se passe-t-il dans le navigateur ?\n\n```\n// +layout.js\nexport const csr = false;\n```",
    "options": [
      "Aucun HTML n'est généré",
      "Aucun JavaScript côté client n'hydrate la page",
      "La page est prérendue",
      "L'hydratation a toujours lieu"
    ],
    "correctIndex": 1,
    "explanation": "csr = false empêche SvelteKit de charger le JavaScript côté client pour la page.",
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
      "code uniquement",
      "ast uniquement",
      "html uniquement",
      "js, css, warnings, metadata"
    ],
    "correctIndex": 3,
    "explanation": "compile renvoie js, css, warnings et metadata quel que soit le mode generate.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Que fournit le plugin sveltekit ?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });\n```",
    "options": [
      "La compilation Svelte et l'intégration du routage SvelteKit",
      "Uniquement la vérification de types",
      "Uniquement un générateur de site statique",
      "Uniquement la minification CSS"
    ],
    "correctIndex": 0,
    "explanation": "Le plugin relie le compilateur Svelte et le runtime SvelteKit à Vite pour le développement et le build.",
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
      "Cela s'exécute sans erreurs",
      "Cela est converti en chaîne",
      "svelte-check signale une erreur de type",
      "Cela lève une erreur à l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "Les annotations TypeScript dans un script lang=\"ts\" sont vérifiées par svelte-check, qui signale l'affectation d'une chaîne.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "state-runes"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Que fait flushSync ici ?\n\n```\nimport { mount, flushSync } from \"svelte\";\nimport { expect, test } from \"vitest\";\nimport Counter from \"./Counter.svelte\";\ntest(\"counter\", () => {\n  const c = mount(Counter, { target: document.body });\n  document.querySelector(\"button\").click();\n  flushSync();\n});\n```",
    "options": [
      "Vide le DOM sur le disque",
      "Exécute les mises à jour Svelte en attente de façon synchrone",
      "Réinitialise tous les stores",
      "Démarre le serveur de développement"
    ],
    "correctIndex": 1,
    "explanation": "Svelte groupe les mises à jour dans une microtâche ; flushSync les applique immédiatement pour que les assertions puissent s'exécuter.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Que fait le test ?\n\n```\nimport { render, screen } from \"@testing-library/svelte\";\nimport userEvent from \"@testing-library/user-event\";\nimport { test } from \"vitest\";\ntest(\"click\", async () => {\n  const user = userEvent.setup();\n  render(Button);\n  await user.click(screen.getByRole(\"button\"));\n});\n```",
    "options": [
      "Vérifie les types TypeScript",
      "Démarre Playwright",
      "Prérend la page",
      "Simule un clic utilisateur sur le bouton"
    ],
    "correctIndex": 3,
    "explanation": "userEvent.setup crée un utilisateur qui envoie des événements réalistes au composant rendu.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Que fait cette balise ?\n\n```\n<script>\n  let n = $state(1);\n</script>\n{@debug n}\n<p>{n}</p>\n```",
    "options": [
      "Met en pause dans le débogueur lorsque n change",
      "Émet un avertissement de compilation",
      "Affiche n dans le paragraphe",
      "Désactive l'hydratation"
    ],
    "correctIndex": 0,
    "explanation": "La balise {@debug} invoque le débogueur à chaque changement de son argument, pour le débogage en développement.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Que permet cette commande ?\n\n```\nNODE_OPTIONS=\"--inspect\" npm run dev\n```",
    "options": [
      "Le prérendu statique",
      "La vérification de types",
      "Le débogage Node.js dans Chrome DevTools",
      "La minification CSS"
    ],
    "correctIndex": 2,
    "explanation": "Le flag inspect ouvre un port de débogage Node.js auquel les DevTools de Chrome ou Edge peuvent se connecter.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "À quoi SvelteKit utilise-t-il ce titre ?\n<!-- +page.svelte -->\n\n```\n<svelte:head>\n  <title>Inbox</title>\n</svelte:head>\n```",
    "options": [
      "À la génération de classes CSS",
      "Aux annonces de route après navigation",
      "À la sélection de l'adaptateur",
      "Au nommage de la fonction load"
    ],
    "correctIndex": 1,
    "explanation": "La région live de SvelteKit lit le titre de la page après une navigation côté client pour que les lecteurs d'écran sachent que la page a changé.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "routing"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Que signale le compilateur ?\n\n```\n<div onclick={() => count++}>Click</div>\n```",
    "options": [
      "Une TypeError à l'exécution",
      "Une erreur TypeScript",
      "Rien",
      "Un avertissement d'accessibilité"
    ],
    "correctIndex": 3,
    "explanation": "Les vérifications d'accessibilité à la compilation de Svelte signalent les gestionnaires de clic sur les éléments non interactifs. Utilisez plutôt un bouton.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Pourquoi définir l'attribut lang ici ?\n<!-- src/app.html -->\n\n```\n<html lang=\"en\">\n  <head>%sveltekit.head%</head>\n  <body>%sveltekit.body%</body>\n</html>\n```",
    "options": [
      "Cela aide les technologies d'assistance à prononcer correctement le contenu",
      "Cela active le prérendu",
      "Cela sélectionne l'adaptateur",
      "Cela modifie le routage"
    ],
    "correctIndex": 0,
    "explanation": "La langue du document indique aux lecteurs d'écran quelles règles de prononciation utiliser.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Que se passe-t-il avec cette fonction load ?\n\n```\n// +page.server.js\nexport async function load() {\n  const slow = Promise.resolve(\"later\");\n  return { slow };\n}\n```",
    "options": [
      "La fonction load lève une erreur",
      "La page attend et affiche later",
      "Les données arrivent en flux après la navigation",
      "La Promise est sérialisée comme un objet"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctions load serveur peuvent renvoyer des promesses, dont les valeurs résolues arrivent en flux dans la page après la navigation.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "```\nimport heavy from \"./heavy.js\";\n// heavy n'est utilisé que dans un bloc if\n```\n\n// Qu'est-ce qui améliore la taille du bundle initial ?",
    "options": [
      "Ajouter plus d'imports statiques",
      "Utiliser un import() dynamique dans le if",
      "Désactiver ssr",
      "Passer à adapter-static"
    ],
    "correctIndex": 1,
    "explanation": "Les imports statiques sont bundlés de façon eager ; un import dynamique charge le module uniquement lorsque c'est nécessaire.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Quelle sortie est produite ?\n\n```\n// vite.config.js\nexport default defineConfig({\n  plugins: [sveltekit({ adapter: adapterStatic() })]\n});\n```",
    "options": [
      "Un serveur Node",
      "Un Cloudflare Worker",
      "Aucune sortie",
      "Des fichiers statiques pour un hôte statique"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static écrit le HTML prérendu et les ressources adaptés à un hébergement statique.",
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
      "Child s'affiche avec name Ada",
      "Cela lève une erreur car les props ne sont pas déclarées",
      "Rien ne s'affiche",
      "Cela crée un store"
    ],
    "correctIndex": 0,
    "explanation": "Les attributs d'un composant sont transmis comme props. Child peut lire name avec $props().",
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
      "Un span avec 1,2",
      "Une erreur de compilation",
      "Deux spans avec 1 et 2",
      "Une sortie vide"
    ],
    "correctIndex": 2,
    "explanation": "Un bloc each affiche son corps une fois par élément du tableau, produisant deux spans.",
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
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Les accolades évaluent l'expression JavaScript, donc le texte est Value: 6.",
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
    "explanation": "La boucle calcule la factorielle de 3, soit 6, et $derived.by met le résultat en cache.",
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
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "$state crée profondément un proxy des objets simples, donc les mutations imbriquées sont suivies et le paragraphe affiche Grace.",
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
      "Seul l'enfant se met à jour",
      "Une erreur de compilation se produit",
      "Le parent et l'enfant restent synchronisés",
      "Seul le parent se met à jour"
    ],
    "correctIndex": 2,
    "explanation": "$bindable permet à un parent de se lier à la prop, donc les deux partagent la même valeur.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Qu'affiche /blog/hello ?\n\n```\n// src/routes/blog/[slug]/+page.svelte\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>{page.params.slug}</p>\n```",
    "options": [
      "[slug]",
      "hello",
      "/blog/hello",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Le paramètre de route slug est lu depuis l'état de la page et vaut hello pour cette URL.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Que se passe-t-il à la navigation ?\n\n```\n// +page.server.js\nexport function load() {\n  error(404, \"Not found\");\n}\n```",
    "options": [
      "Une page vide s'affiche",
      "Cela redirige vers l'accueil",
      "Une erreur de compilation se produit",
      "La page d'erreur s'affiche avec le statut 404"
    ],
    "correctIndex": 3,
    "explanation": "error lève une erreur HTTP que SvelteKit intercepte et affiche via la page d'erreur.",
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
      "Affiche 0 lorsqu'aucune prop n'est passée",
      "Une erreur de type",
      "Affiche undefined",
      "Une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "La valeur par défaut de la déstructuration fournit 0 lorsque la prop optionnelle est manquante.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Que se passe-t-il au moment du build ?\n\n```\n// +layout.js\nexport const prerender = true;\n// adapter-static est configuré\n```",
    "options": [
      "Chaque requête est rendue côté serveur",
      "L'application devient uniquement côté client",
      "Les routes sont générées en fichiers HTML statiques",
      "Un serveur Node est requis"
    ],
    "correctIndex": 2,
    "explanation": "prerender = true fait générer par SvelteKit le HTML des routes pendant le build, qu'adapter-static écrit sur le disque.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Que produit principalement le compilateur Svelte à partir d'un fichier .svelte ?",
    "options": [
      "Un module JavaScript avec la logique du composant et les opérations sur le DOM",
      "Un fichier CSS autonome",
      "Un module WebAssembly",
      "Une page HTML ordinaire"
    ],
    "correctIndex": 0,
    "explanation": "Le compilateur transforme le balisage, le script et le style en un module JavaScript. Il peut générer du code client ou serveur, mais le résultat n'est ni du CSS seul ni du HTML statique.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Comment Svelte met-il habituellement à jour le DOM après un changement d'état ?",
    "options": [
      "En reconstruisant toute la page à chaque changement",
      "En comparant un arbre DOM virtuel",
      "En exécutant des mises à jour DOM compilées et ciblées pour les valeurs modifiées",
      "En rechargeant le module du composant"
    ],
    "correctIndex": 2,
    "explanation": "Svelte compile les expressions et les liaisons en effets précis qui touchent les textes, attributs ou nœuds concernés. Ces mises à jour ciblées évitent une comparaison générale de DOM virtuel à chaque changement.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "reactivity"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Qu'est-ce qui place un composant Svelte 5 en mode runes ?",
    "options": [
      "L'ajout d'un bloc de style",
      "L'utilisation d'une rune telle que $state ou $props",
      "L'importation d'un composant",
      "Le nom du fichier App.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Le mode runes est activé automatiquement lorsqu'un composant utilise des runes. Les blocs de style, les importations et les noms de fichiers ne décident pas du mode.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "components"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Pourquoi la modification d'une propriété imbriquée d'un objet $state met-elle l'UI à jour ?",
    "options": [
      "Parce que chaque objet est recréé automatiquement",
      "Parce que $state convertit toujours les valeurs en chaînes",
      "Parce que l'objet est gelé après sa création",
      "Parce que $state enveloppe les objets et tableaux ordinaires dans des proxies réactifs"
    ],
    "correctIndex": 3,
    "explanation": "Pour les objets et tableaux ordinaires, $state crée un proxy profond, de sorte que les lectures imbriquées sont suivies et que les écritures imbriquées notifient les dépendants. Il ne gèle pas la valeur et ne force pas sa recréation.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Quel changement d'une variable $state primitive déclenche une mise à jour ?",
    "options": [
      "La réassignation de la variable à une nouvelle valeur",
      "La lecture de la variable dans un commentaire du script",
      "La déclaration de la variable dans une fonction",
      "L'ajout du nom de la variable à une classe CSS"
    ],
    "correctIndex": 0,
    "explanation": "Les lectures effectuées dans des calculs suivis s'abonnent à l'état, et la réassignation de la variable notifie ces calculs. Les commentaires et les déclarations sans rapport ne créent pas ce lien.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Comment une instance de classe ordinaire est-elle traitée lorsqu'elle est passée à $state ?",
    "options": [
      "Elle est toujours proxifiée en profondeur comme un littéral d'objet",
      "Elle n'est pas proxifiée en profondeur ; seule la réassignation de la variable est réactive",
      "Elle devient automatiquement un store Svelte",
      "Ses méthodes cessent de fonctionner"
    ],
    "correctIndex": 1,
    "explanation": "La proxification en profondeur s'applique aux objets et tableaux ordinaires, pas aux instances de classe avec un prototype personnalisé. Modifier les champs d'une telle instance ne notifie pas à lui seul, bien que la réassignation de la variable, si.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Quand faut-il préférer $derived.by à un $derived à expression unique ?",
    "options": [
      "Lorsque les props ont besoin d'une liaison bidirectionnelle",
      "Lorsque la valeur doit être inscriptible",
      "Lorsque le calcul nécessite plusieurs instructions avant de retourner un résultat",
      "Lorsque le résultat est un élément DOM"
    ],
    "correctIndex": 2,
    "explanation": "$derived.by accepte une fonction : il convient donc aux boucles, aux branches et aux variables intermédiaires. La liaison et les éléments DOM relèvent d'autres API.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "runes"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Quelle affirmation décrit le plus exactement les dépendances de $derived ?",
    "options": [
      "Les dépendances sont les valeurs réactives lues pendant l'exécution de l'expression dérivée",
      "Les dépendances doivent être énumérées dans un argument tableau",
      "Seules les valeurs $props peuvent être des dépendances",
      "Les dépendances sont fixées à la compilation à partir des noms de variables dans les commentaires"
    ],
    "correctIndex": 0,
    "explanation": "Svelte suit dynamiquement les lectures réactives pendant l'évaluation : il n'y a donc aucun tableau de dépendances à maintenir. Ce sont les lectures, et non les commentaires ni une liste déclarée, qui décident de ce qui redéclenche la valeur.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Que permet d'accomplir le retour d'une fonction depuis un callback $effect ?",
    "options": [
      "Il fait exécuter l'effet pendant le SSR",
      "Il retourne l'élément DOM à l'appelant",
      "Il enregistre un nettoyage qui s'exécute avant la réexécution de l'effet ou le démontage du composant",
      "Il convertit l'effet en store"
    ],
    "correctIndex": 2,
    "explanation": "La fonction retournée est le nettoyage de cette exécution de l'effet. Elle s'exécute avant une réexécution et lors du démontage, ce qui est utile pour retirer des écouteurs ou annuler un travail.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Quelle est la principale différence de moment entre $effect et $effect.pre ?",
    "options": [
      "$effect.pre s'exécute avant la mise à jour du DOM pour un changement d'état",
      "$effect s'exécute avant l'exécution du script du composant",
      "$effect.pre ne s'exécute que sur le serveur",
      "Il n'y a aucune différence de moment"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre est planifié avant l'application des mises à jour du DOM, tandis qu'un $effect normal s'exécute après la mise à jour du DOM. Aucune des deux variantes ne s'exécute pendant le rendu côté serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Que fait untrack lorsqu'il est appelé dans un callback $effect ?",
    "options": [
      "Il remonte le composant",
      "Il empêche les lectures qu'il contient de devenir des dépendances de l'effet environnant",
      "Il désactive toute la réactivité du composant",
      "Il désabonne tous les stores"
    ],
    "correctIndex": 1,
    "explanation": "untrack exécute sa fonction sans enregistrer les lectures réactives pour le calcul englobant. Les autres calculs suivis ailleurs ne sont pas affectés.",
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
    "question": "Quand du code dans une fonction $derived.by peut-il lire l'état sans s'y abonner ?",
    "options": [
      "Uniquement lorsqu'il est enveloppé dans untrack",
      "Chaque fois que la fonction est longue",
      "Uniquement sur le serveur",
      "Jamais, par aucun moyen"
    ],
    "correctIndex": 0,
    "explanation": "Les lectures sont normalement suivies automatiquement. Envelopper une lecture dans untrack est le moyen explicite de ne pas s'y abonner pour cette lecture.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Que collecte une liaison rest dans une déstructuration $props ?",
    "options": [
      "Uniquement le balisage children",
      "Les props non déstructurées explicitement, dans un objet séparé",
      "Tous les attributs DOM du composant",
      "Les callbacks du cycle de vie"
    ],
    "correctIndex": 1,
    "explanation": "Une propriété rest rassemble les props passées restantes afin que le composant puisse les transférer ou les examiner. children est une prop nommée, pas la collection rest elle-même.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Pourquoi une prop déstructurée déclarée avec let peut-elle réagir à une nouvelle valeur du parent ?",
    "options": [
      "Les props sont remplacées statiquement à la compilation",
      "Parce que les props déstructurées sont toujours des constantes",
      "Parce que svelte:window les recharge",
      "Parce que les liaisons let issues de $props restent liées à la valeur de prop entrante"
    ],
    "correctIndex": 3,
    "explanation": "En mode runes, les props obtenues avec let sont réactives lorsque le parent passe une nouvelle valeur. Un const ne capturerait au contraire que la valeur initiale.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Que signifie $bindable() sans argument sur une prop ?",
    "options": [
      "La prop est en lecture seule et requise",
      "La prop peut être liée par le parent, sans valeur de repli intégrée",
      "La prop est dérivée automatiquement",
      "La prop n'est envoyée qu'au serveur"
    ],
    "correctIndex": 1,
    "explanation": "$bindable marque la prop comme liable afin qu'un parent puisse utiliser bind:. Fournir un argument donne au contraire une valeur par défaut de repli lorsque le parent ne la lie ni ne la passe.",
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
    "question": "Dans Svelte 5, quel modèle remplace createEventDispatcher pour la communication enfant-vers-parent ?",
    "options": [
      "Passer une fonction callback comme prop",
      "Émettre un événement window",
      "Écrire directement dans le nœud DOM du parent",
      "Utiliser bind:this sur le parent"
    ],
    "correctIndex": 0,
    "explanation": "Le mode runes favorise les props callback ordinaires, par exemple onclick passé du parent à l'enfant. createEventDispatcher appartient au modèle d'événements hérité.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Que fait un écouteur d'événement hérité nu tel que <Child on:save> ?",
    "options": [
      "Il lie une prop nommée save",
      "Il transmet l'événement depuis l'intérieur de Child si Child le transmet aussi",
      "Il appelle un store nommé save",
      "Il rend un slot nommé save"
    ],
    "correctIndex": 1,
    "explanation": "La transmission d'événements héritée exige que l'élément ou le composant interne transmette le même événement. L'écouteur nu seul n'invente ni n'émet aucun événement.",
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
    "question": "Quel attribut d'événement en style propriété est l'orthographe du mode runes pour un gestionnaire de clic ?",
    "options": [
      "on:click",
      "bind:click",
      "onclick",
      "use:click"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 5 utilise onclick={handler} (et des attributs similaires en minuscules) pour les événements DOM. on:click reste une syntaxe héritée et bind: sert aux liaisons bidirectionnelles.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Comment un gestionnaire de clic peut-il empêcher un clic sur un bouton de remonter jusqu'à un gestionnaire parent en mode runes ?",
    "options": [
      "En appelant event.stopPropagation() dans le gestionnaire",
      "En ajoutant |once à onclick",
      "En utilisant bind:value",
      "En retournant false depuis le composant"
    ],
    "correctIndex": 0,
    "explanation": "Le gestionnaire reçoit l'objet d'événement natif, de sorte que stopPropagation() empêche toute remontée ultérieure. Les modificateurs tels que once n'arrêtent pas la propagation.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Quand une variable bind:this est-elle assignée pour un élément DOM ?",
    "options": [
      "Pendant l'évaluation initiale du script, avant le rendu",
      "Uniquement après le montage de l'élément dans le navigateur",
      "À la compilation",
      "Uniquement pendant le rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "L'élément n'existe pas lorsque le script d'instance s'exécute pour la première fois : la variable est donc remplie une fois l'élément créé et monté. Elle est également undefined pendant le SSR.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Que fournit la liaison de clientWidth sur un élément ?",
    "options": [
      "La largeur de l'élément entre guillemets",
      "Un store inscriptible pour la largeur",
      "La largeur rendue actuelle en pixels CSS, mise à jour au redimensionnement",
      "La hauteur du viewport"
    ],
    "correctIndex": 2,
    "explanation": "bind:clientWidth rapporte la largeur rendue et la met à jour lorsque la taille change. C'est un nombre de pixels CSS, pas un store.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Pour un groupe de cases à cocher liées à une seule variable, quelle forme cette variable doit-elle avoir ?",
    "options": [
      "Une chaîne",
      "Un tableau recueillant les valeurs des cases cochées",
      "Un booléen",
      "Un élément DOM"
    ],
    "correctIndex": 1,
    "explanation": "bind:group sur des cases à cocher ajoute ou retire chaque valeur cochée d'un tableau. Un seul booléen ne peut pas représenter quelles cases parmi plusieurs sont cochées.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Quelle valeur bind:value produit-il pour un input de type number lorsque le champ est vidé ?",
    "options": [
      "La chaîne empty",
      "Un booléen false",
      "Zéro dans tous les cas",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Les inputs number convertissent le texte saisi en nombre, et un input number vidé ne fournit aucun nombre utilisable : la valeur liée devient donc undefined. Les inputs texte contiendraient au contraire une chaîne vide.",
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
    "question": "Que fait un bloc {#await} lorsque l'expression attendue change pour une nouvelle promesse ?",
    "options": [
      "Il continue d'afficher indéfiniment l'ancienne valeur résolue",
      "Il revient à la branche pending pour la nouvelle promesse",
      "Il lève une erreur de compilation",
      "Il se résout de façon synchrone"
    ],
    "correctIndex": 1,
    "explanation": "Assigner une nouvelle promesse redémarre le bloc dans son état pending jusqu'à ce que cette promesse se règle. L'ancien résultat n'est pas conservé comme valeur actuelle.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Quel est l'objectif d'un bloc {#key} ?",
    "options": [
      "Trier un bloc each",
      "Chiffrer une valeur",
      "Ajouter une classe CSS",
      "Recréer son contenu lorsque l'expression clé change"
    ],
    "correctIndex": 3,
    "explanation": "Lorsque la valeur clé change, Svelte détruit et recrée le contenu du bloc, réinitialisant l'état local à l'intérieur. Il ne trie pas les listes et n'affecte pas directement les styles.",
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
    "question": "Que rend la branche {:else} d'un bloc each ?",
    "options": [
      "Le dernier élément à nouveau",
      "Un balisage de repli lorsque l'itérable est vide",
      "Un message d'erreur automatiquement",
      "Rien, ce n'est qu'un séparateur"
    ],
    "correctIndex": 1,
    "explanation": "La branche else s'affiche lorsqu'il n'y a aucun élément à itérer. C'est un balisage de repli fourni par l'auteur, pas une erreur automatique.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Dans un bloc each avec clé, que désigne la clé entre parenthèses ?",
    "options": [
      "Une classe CSS pour la ligne",
      "L'indice de la boucle",
      "Une identité stable pour chaque élément afin que son DOM et son état puissent être réutilisés",
      "Un paramètre de route"
    ],
    "correctIndex": 2,
    "explanation": "Les clés indiquent à Svelte à quel élément chaque bloc appartient au fil des réordonnancements, ce qui lui permet de déplacer ou de réutiliser les nœuds et l'état local. Ce sont des identités, pas des accroches de style.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "component-composition"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Que se passe-t-il si deux éléments dans un bloc each avec clé produisent la même clé ?",
    "options": [
      "Svelte fusionne les éléments silencieusement",
      "Le compilateur les trie",
      "Il lève une erreur parce que les clés doivent être uniques",
      "Il utilise l'indice à la place"
    ],
    "correctIndex": 2,
    "explanation": "Les clés en double brisent le modèle d'identité : Svelte lève donc une erreur à l'exécution. Il ne retombe pas silencieusement sur les indices.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "reactivity"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Combien de fois un même snippet peut-il être rendu sur une page ?",
    "options": [
      "Une seule fois",
      "Autant de fois que nécessaire, avec des arguments différents à chaque fois",
      "Uniquement dans un composant",
      "Jamais, les snippets sont des définitions seulement"
    ],
    "correctIndex": 1,
    "explanation": "Un snippet est un modèle réutilisable de type fonction : {@render name(...)} peut donc être appelé à répétition avec des paramètres différents. Le rendu est toute la raison d'en définir un.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Quel type a un snippet sans paramètres déclarés lorsqu'il est passé implicitement comme children ?",
    "options": [
      "Il ne peut pas être passé",
      "Il doit être une chaîne",
      "C'est un snippet qui ne prend aucun argument et rend le balisage imbriqué",
      "Il devient un élément DOM"
    ],
    "correctIndex": 2,
    "explanation": "Le balisage placé entre les balises du composant devient un snippet children implicite sans paramètres. L'enfant le rend avec {@render children()}.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Comment un parent peut-il passer un snippet nommé à un enfant dans Svelte 5 ?",
    "options": [
      "Avec un attribut slot",
      "En passant le snippet comme valeur de prop",
      "En l'écrivant dans svelte:head",
      "En utilisant bind:this"
    ],
    "correctIndex": 1,
    "explanation": "Les snippets sont des valeurs : un parent peut donc en assigner un à une prop telle que header={...} ou le passer dans un attribut abrégé. Les attributs slot appartiennent au système de slots hérité.",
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
    "question": "Dans Svelte hérité, que expose let:item sur un consommateur de slot ?",
    "options": [
      "Une nouvelle variable d'état",
      "Une prop de slot passée par le composant enfant pour ce rendu",
      "La clé du composant",
      "Une variable CSS"
    ],
    "correctIndex": 1,
    "explanation": "Les enfants peuvent faire sortir des valeurs par un slot avec des directives let:, et le consommateur parent les reçoit comme variables. Elles sont limitées au contenu de ce slot.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Comment les props spread se comportent-elles lorsque la même prop est aussi écrite explicitement ensuite ?",
    "options": [
      "Le spread est ignoré",
      "Une erreur est toujours levée",
      "La prop explicite ultérieure l'emporte",
      "Le spread antérieur l'emporte toujours"
    ],
    "correctIndex": 2,
    "explanation": "Les attributs sont appliqués dans l'ordre : une prop écrite après le spread écrase la valeur du spread pour ce nom. Inverser l'ordre inverse le vainqueur.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Quelle affirmation sur les styles scopés dans un fichier .svelte est correcte ?",
    "options": [
      "Chaque sélecteur est réécrit avec une classe de portée afin de ne correspondre qu'à ce composant",
      "Les styles fuient vers tous les composants par défaut",
      "Les styles scopés ne fonctionnent que dans l'élément head",
      "Le compilateur supprime tous les styles"
    ],
    "correctIndex": 0,
    "explanation": "Svelte ajoute une classe de portée aux styles du composant et au balisage correspondant, les gardant locaux. Les styles globaux exigent un opt-in explicite tel que :global.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Que fait le compilateur d'une règle de style dont le sélecteur ne correspond à rien dans le composant ?",
    "options": [
      "Il la conserve et avertit que le sélecteur est inutilisé",
      "Il la transforme en style en ligne",
      "Il supprime le composant",
      "Il l'applique silencieusement à tout le document"
    ],
    "correctIndex": 0,
    "explanation": "Les sélecteurs inutilisés sont signalés par un avertissement et retirés du CSS généré. Ils ne sont pas appliqués silencieusement de façon globale.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Comment un parent peut-il passer la valeur d'une propriété personnalisée CSS dans un composant enfant ?",
    "options": [
      "Uniquement via des attributs de style en ligne sur la balise enfant",
      "En définissant la variable dans :root dans un autre fichier",
      "Les propriétés personnalisées CSS ne peuvent pas franchir les composants",
      "Avec une directive bind:"
    ],
    "correctIndex": 0,
    "explanation": "Écrire style=\"--accent: red\" sur la balise du composant définit la propriété personnalisée pour les éléments à l'intérieur de l'enfant qui réfèrent à var(--accent). Elle voyage par l'héritage des propriétés personnalisées.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Que {@html content} exige-t-il que le développeur garantisse ?",
    "options": [
      "Que content soit du JavaScript valide",
      "Que content soit un balisage de confiance, car il est inséré sans échappement",
      "Que content ne contienne aucune balise",
      "Que content soit un snippet"
    ],
    "correctIndex": 1,
    "explanation": "{@html} analyse et insère la chaîne comme du HTML sans l'échapper : une entrée utilisateur dangereuse pourrait donc injecter du balisage. L'assainissement des entrées non fiables relève de la responsabilité de l'application.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "accessibility"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Où une déclaration {@const} peut-elle apparaître dans le template d'un composant ?",
    "options": [
      "Uniquement dans le bloc script",
      "Comme enfant immédiat de blocs tels que if, each, snippet ou le contenu d'un composant, définissant un local pour cette portée",
      "Dans le bloc style",
      "Uniquement comme élément HTML de premier niveau"
    ],
    "correctIndex": 1,
    "explanation": "{@const} crée une constante limitée au template, disponible pour les frères suivants dans le même bloc. Ce n'est pas une déclaration de script et elle ne peut pas vivre en CSS.",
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
    "question": "Que doit retourner la méthode subscribe d'un store Svelte ?",
    "options": [
      "La valeur actuelle",
      "Une promesse",
      "Une fonction de désabonnement",
      "Le store lui-même"
    ],
    "correctIndex": 2,
    "explanation": "Le contrat du store exige que subscribe(run) retourne une fonction qui retire cet abonnement. Les appelants en dépendent pour arrêter les notifications et éviter les fuites.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Que writable.update(fn) passe-t-il à fn ?",
    "options": [
      "La prochaine valeur choisie par le store",
      "L'élément DOM",
      "La valeur actuelle, et utilise son retour comme nouvelle valeur",
      "Une fonction de désabonnement"
    ],
    "correctIndex": 2,
    "explanation": "update reçoit la valeur actuelle et stocke ce que le callback retourne. Ce modèle évite de lire d'abord une valeur périmée avec get.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Dans un store readable, comment la fonction start peut-elle publier une nouvelle valeur plus tard, par exemple à l'arrivée de données fraîches d'un capteur ?",
    "options": [
      "En appelant set sur le store depuis du code extérieur après sa création",
      "En réassignant l'argument de valeur initiale passé à readable",
      "En appelant le callback set (ou update) donné à la fonction start chaque fois qu'une nouvelle valeur est prête",
      "En s'abonnant à nouveau afin que start s'exécute pour chaque nouvelle valeur"
    ],
    "correctIndex": 2,
    "explanation": "La fonction start reçoit les callbacks set et update pour publier les valeurs en interne. Les abonnés sont notifiés de chaque nouvelle valeur, même si readable n'expose aucune méthode set publique au code extérieur.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Pour un store derived construit à partir d'un tableau de stores, que reçoit le callback ?",
    "options": [
      "Un seul objet store",
      "Un tableau des stores eux-mêmes",
      "Un tableau de leurs valeurs actuelles",
      "Les fonctions de désabonnement"
    ],
    "correctIndex": 2,
    "explanation": "derived([a, b], ([va, vb]) => ...) passe un tableau des valeurs actuelles correspondant au tableau des stores d'entrée. Le callback se recalcule lorsque n'importe quelle entrée change.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Pourquoi les fichiers .svelte.js au niveau module sont-ils utiles pour un $state partagé dans Svelte 5 ?",
    "options": [
      "Ils transforment l'état en stores automatiquement",
      "Ils permettent à un module d'exporter un état réactif et des fonctions que les composants peuvent partager",
      "Ils forcent une exécution côté serveur uniquement",
      "Ils suppriment le besoin d'importations"
    ],
    "correctIndex": 1,
    "explanation": "Un module .svelte.js peut contenir un $state et exporter des accesseurs, de sorte que plusieurs composants partagent une seule source réactive sans store. Les importations restent le moyen d'atteindre le module.",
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
    "question": "Quelle est la forme recommandée pour une clé de contexte lorsque plusieurs bibliothèques risquent d'entrer en collision ?",
    "options": [
      "Une courte chaîne numérique",
      "Le mot theme",
      "Un Symbol ou l'identité d'une classe utilisée comme clé",
      "Le nom du fichier du composant"
    ],
    "correctIndex": 2,
    "explanation": "Toute valeur peut être une clé, et un Symbol est unique, évitant les collisions accidentelles avec des clés chaînes définies par d'autre code. Les courtes chaînes telles que theme se prêtent facilement aux conflits.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Où getContext peut-il être appelé avec succès ?",
    "options": [
      "Dans onMount",
      "Pendant l'initialisation du composant, de façon synchrone dans le script du composant",
      "Dans un callback setTimeout",
      "Dans un bloc style"
    ],
    "correctIndex": 1,
    "explanation": "getContext lit la map de contexte du composant en cours d'initialisation : il doit donc s'exécuter de façon synchrone pendant la configuration. L'appeler plus tard, par exemple dans onMount, ne trouve aucun contexte de composant actuel.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Que hasContext(key) rapporte-t-il ?",
    "options": [
      "Si un ancêtre a défini une valeur pour la clé",
      "Si la clé est une propriété CSS valide",
      "Si un store est inscriptible",
      "Si le composant est monté"
    ],
    "correctIndex": 0,
    "explanation": "hasContext vérifie la présence d'une clé dans le contexte hérité sans récupérer sa valeur. Il est distinct de l'état de montage et de l'inscriptibilité d'un store.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Que $state.snapshot(value) retourne-t-il pour un objet proxifié ?",
    "options": [
      "Un store enveloppant l'objet",
      "Un clone profond ordinaire et non réactif des données actuelles",
      "Le proxy lui-même",
      "Une promesse de la valeur"
    ],
    "correctIndex": 1,
    "explanation": "snapshot retire la réactivité en clonant les données ordinaires actuelles, ce qui est utile pour les passer à des API qui attendent des objets ordinaires. L'état proxifié d'origine reste réactif.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Quelle instruction héritée est une erreur en mode runes ?",
    "options": [
      "$: doubled = count * 2",
      "let doubled = $derived(count * 2)",
      "const doubled = $derived(count * 2)",
      "let { title } = $props()"
    ],
    "correctIndex": 0,
    "explanation": "Les instructions réactives $: sont une syntaxe héritée et ne sont pas autorisées une fois le mode runes activé. $derived et $props en sont les équivalents en mode runes.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Comment une assignation réactive héritée telle que $: total = a + b se comporte-t-elle lorsque a change ?",
    "options": [
      "Elle ne se réexécute jamais",
      "Elle se réexécute avant la mise à jour du DOM qui utilise total",
      "Elle ne s'exécute qu'à la compilation",
      "Elle crée un store"
    ],
    "correctIndex": 1,
    "explanation": "Les instructions réactives héritées se réexécutent lorsque les variables qu'elles réfèrent changent, avant le rendu des dépendants. Elles ne créent pas de stores.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Quelle migration conserve le fonctionnement d'un calcul hérité $: en mode runes ?",
    "options": [
      "Le déplacer dans une règle CSS",
      "Le remplacer par une valeur $derived calculée à partir des mêmes entrées",
      "L'envelopper dans readable()",
      "L'ajouter à svelte:head"
    ],
    "correctIndex": 1,
    "explanation": "$derived est le remplacement en mode runes d'une déclaration réactive qui calcule une valeur. Les autres options changent au contraire les styles, les stores ou le contenu du head.",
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
    "question": "Que montre la liste après deux clics sur Add ?\n\n```\n<script>\n  let tags = $state([\"red\"]);\n</script>\n<button onclick={() => tags.push(\"blue\")}>Add</button>\n{#each tags as tag}<span>{tag}</span>{/each}\n```",
    "options": [
      "red, blue, blue",
      "blue, blue",
      "red seulement",
      "red, blue"
    ],
    "correctIndex": 0,
    "explanation": "push modifie le tableau $state proxifié : le bloc each se rend donc à nouveau après chaque clic. Deux clics ajoutent blue deux fois après l'élément rouge initial.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Que montre le paragraphe après un clic sur Next ?\n\n```\n<script>\n  let price = $state(20);\n  let label = $derived(price > 15 ? \"pricey\" : \"cheap\");\n</script>\n<button onclick={() => price = 10}>Next</button>\n<p>{label}</p>\n```",
    "options": [
      "pricey",
      "cheap",
      "10",
      "price > 15"
    ],
    "correctIndex": 1,
    "explanation": "Le clic fixe price à 10, la condition dérivée devient fausse et label se recalcule en cheap.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "conditionals"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé au montage, puis après un clic sur Next, dans cet ordre ?\n\n```\n<script>\n  let room = $state(\"A\");\n  $effect(() => {\n    console.log(\"enter \" + room);\n    return () => console.log(\"leave \" + room);\n  });\n</script>\n<button onclick={() => room = \"B\"}>Next</button>\n```",
    "options": [
      "enter A, leave A, enter B",
      "enter A, enter B, leave B",
      "leave A, enter A, enter B",
      "enter B seulement"
    ],
    "correctIndex": 0,
    "explanation": "L'effet s'exécute après le montage avec A, son nettoyage s'exécute avant la réexécution pour B, puis l'effet s'exécute à nouveau. Le nettoyage journalise donc leave A entre les deux lignes enter.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Quel titre Wrap rend-il pour <Wrap title=\"Reports\" page={2} /> ?\n<!-- Wrap.svelte -->\n\n```\n<script>\n  let { title, ...rest } = $props();\n</script>\n<Panel {...rest} />\n<!-- Panel rend sa prop page dans un h2 et title ne lui est pas passé -->\n```",
    "options": [
      "Reports on page 2",
      "Page 2 seulement dans Panel",
      "Reports seulement",
      "Rien, rest est vide"
    ],
    "correctIndex": 1,
    "explanation": "title est déstructuré à part : rest contient donc page et Panel reçoit page={2}. Panel ne reçoit pas title, Reports n'est donc pas affiché par Panel.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Après l'incrément de sa prop liable par l'enfant, que montre le paragraphe du parent ?\n<!-- Parent.svelte -->\n\n```\n<script>\n  let total = $state(5);\n</script>\n<Stepper bind:total />\n<p>Total {total}</p>\n<!-- Stepper.svelte -->\n<script>\n  let { total = $bindable(0) } = $props();\n</script>\n<button onclick={() => total++}>+</button>\n```",
    "options": [
      "6",
      "5",
      "0",
      "total++"
    ],
    "correctIndex": 0,
    "explanation": "La prop $bindable réécrit dans la variable liée du parent lorsqu'elle est incrémentée. Le paragraphe du parent lit le même état et affiche donc 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Que contient chosen après avoir coché Fruit et Veg et laissé Dairy décoché ?\n\n```\n<script>\n  let chosen = $state([]);\n</script>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"fruit\" /> Fruit</label>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"veg\" /> Veg</label>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"dairy\" /> Dairy</label>\n<p>{chosen.join(\"+\")}</p>\n```",
    "options": [
      "fruitvegdairy",
      "fruit+veg+dairy",
      "fruit+veg",
      "veg+fruit"
    ],
    "correctIndex": 2,
    "explanation": "Les groupes de cases à cocher maintiennent un tableau des valeurs cochées. Avec fruit et veg cochés et dairy décoché, le tableau lié contient ces deux valeurs dans l'ordre du DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Les lignes conservent leur propre texte saisi lorsque la liste est inversée. Pourquoi ce bloc each avec clé préserve-t-il le texte avec chaque ligne ?\n\n```\n{#each rows as row (row.id)}\n  <input value={row.label} />\n{/each}\n```",
    "options": [
      "Parce que value est lié de façon bidirectionnelle",
      "Parce que la clé donne à Svelte une identité stable pour déplacer le nœud DOM existant avec son élément",
      "Parce que les éléments input ne sont jamais recréés",
      "Parce que les lignes sont triées par id"
    ],
    "correctIndex": 1,
    "explanation": "Le bloc avec clé réutilise et déplace les nœuds DOM pour les clés correspondantes au lieu de les recréer par position. Un rendu sans clé par indice laisserait le texte saisi attaché à la position.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "bindings"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Qu'est-ce qui s'affiche une fois la promesse rejetée ?\n\n```\n<script>\n  let request = Promise.reject(new Error(\"offline\"));\n</script>\n{#await request}\n  <p>Waiting</p>\n{:then value}\n  <p>{value}</p>\n{:catch error}\n  <p>Failed: {error.message}</p>\n{/await}\n```",
    "options": [
      "Waiting",
      "undefined",
      "Failed: offline",
      "Un overlay non géré"
    ],
    "correctIndex": 2,
    "explanation": "Une promesse attendue rejetée sélectionne la branche catch avec la raison du rejet. Le texte pending est remplacé.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Que rend ceci ?\n\n```\n{#snippet badge(text, urgent)}\n  <span>{urgent ? \"!\" : \"\"}{text}</span>\n{/snippet}\n{@render badge(\"New\", true)}\n```",
    "options": [
      "New",
      "!New",
      "urgentNew",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Le snippet est rendu avec urgent à true : le ternaire contribue donc le point d'exclamation avant le texte.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Quel titre et quel corps Shell affiche-t-il pour <Shell><p>Body</p></Shell> si aucun snippet head n'est passé ?\n<!-- Shell.svelte -->\n\n```\n<script>\n  let { children, head } = $props();\n</script>\n<header>{@render head?.()}</header>\n<main>{@render children()}</main>\n```",
    "options": [
      "Header vide et Body dans main",
      "Body à la fois dans header et dans main",
      "Body seul en texte ordinaire",
      "Une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "Le rendu optionnel avec head?.() saute le snippet head absent sans erreur. children contient le paragraphe imbriqué et se rend dans main.",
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
    "question": "Que montre le paragraphe après un clic sur Bump ?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const score = writable(10);\n</script>\n<button onclick={() => score.update((n) => n + 5)}>Bump</button>\n<p>{$score}</p>\n```",
    "options": [
      "10",
      "15",
      "n + 5",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "update passe la valeur actuelle 10 au callback et stocke sa valeur de retour 15. Le préfixe $ lit la nouvelle valeur du store.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Combien de fois start est-il journalisé après deux abonnements et un désabonnement, si le second abonnement subsiste ?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const feed = readable(\"live\", () => { console.log(\"start\"); return () => console.log(\"stop\"); });\n  const off1 = feed.subscribe(() => {});\n  feed.subscribe(() => {});\n  off1();\n</script>\n```",
    "options": [
      "Deux fois, une fois par abonné",
      "Une fois, à l'arrivée du premier abonné ; stop ne s'est pas encore exécuté",
      "Jamais",
      "Une fois, et stop s'exécute aussi immédiatement"
    ],
    "correctIndex": 1,
    "explanation": "La fonction start s'exécute à l'arrivée du premier abonné, pas une fois par abonné. Elle s'arrête uniquement lorsque le nombre d'abonnés atteint zéro, et un abonnement subsiste ici.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Quelle valeur le paragraphe montre-t-il après l'exécution de ce script ?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a * $b);\n  a.set(4);\n</script>\n<p>{$total}</p>\n```",
    "options": [
      "2",
      "3",
      "6",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "Fixer a à 4 fait recevoir au callback derived 4 et 2 : il retourne donc leur produit 8. Une addition donnerait 6, mais le callback multiplie.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Que Child affiche-t-il lorsqu'il est rendu par ce parent ?\n<!-- Parent.svelte -->\n\n```\n<script>\n  import { setContext } from \"svelte\";\n  setContext(\"locale\", \"fr\");\n</script>\n<Child />\n<!-- Child.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  const locale = getContext(\"locale\");\n</script>\n<p>{locale}</p>\n```",
    "options": [
      "en",
      "undefined",
      "locale",
      "fr"
    ],
    "correctIndex": 3,
    "explanation": "Le parent définit le contexte locale pendant l'initialisation et l'enfant le lit pendant sa propre initialisation. La valeur rendue est fr.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "En dehors du montage, quand le nettoyage retourné depuis onMount s'exécute-t-il ?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => {\n    console.log(\"ready\");\n    return () => console.log(\"gone\");\n  });\n</script>\n```",
    "options": [
      "À chaque changement d'état",
      "Lorsque le composant est détruit",
      "Pendant le rendu côté serveur",
      "Lorsque l'onglet reprend le focus"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction retournée depuis onMount est son callback de démontage. Elle s'exécute lorsque le composant est détruit, pas à chaque mise à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Quels journaux se produisent lorsque ce composant se monte puis est retiré ?\n\n```\n<script>\n  function track(node) {\n    console.log(\"attached\");\n    return { destroy() { console.log(\"detached\"); } };\n  }\n</script>\n<div use:track></div>\n```",
    "options": [
      "attached, puis detached",
      "detached, puis attached",
      "attached seulement",
      "Rien, les actions ne peuvent pas journaliser"
    ],
    "correctIndex": 0,
    "explanation": "La configuration de l'action s'exécute lorsque l'élément est créé, journalisant attached. Sa méthode destroy s'exécute lorsque l'élément est retiré, journalisant detached.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Que se joue-t-il lorsque Open est cliqué, puis que se joue-t-il lorsque Close est cliqué ?\n\n```\n<script>\n  import { fly, fade } from \"svelte/transition\";\n  let open = $state(false);\n</script>\n<button onclick={() => open = true}>Open</button>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p in:fly={{ y: 20 }} out:fade>Panel</p>{/if}\n```",
    "options": [
      "fade à l'ouverture, fly à la fermeture",
      "Aucune transition",
      "fly à l'ouverture et fade à la fermeture",
      "Les deux transitions dans les deux sens"
    ],
    "correctIndex": 2,
    "explanation": "in:fly s'exécute lorsque l'élément entre et out:fade lorsqu'il sort. Chaque sens utilise sa propre transition nommée.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Quel effet visuel animate:flip produit-il lorsque cette liste est réordonnée ?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let order = $state([\"top\", \"mid\", \"low\"]);\n</script>\n<button onclick={() => order = [...order].reverse()}>Reverse</button>\n{#each order as name (name)}\n  <div animate:flip={{ duration: 300 }}>{name}</div>\n{/each}\n```",
    "options": [
      "Les éléments s'estompent et les nouveaux apparaissent en fondu",
      "Les éléments sautent instantanément sans mouvement",
      "Toute la liste est remontée dans une nouvelle couleur",
      "Les éléments existants s'animent en douceur de leurs anciennes positions vers les nouvelles sur 300 ms"
    ],
    "correctIndex": 3,
    "explanation": "L'identité par clé permet à flip de mesurer la position de chaque élément avant et après le réordonnancement et d'animer le delta. Le paramètre duration fixe la durée de l'animation.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Que devient le count local lorsque key passe de 1 à 2 ?\n\n```\n<script>\n  let key = $state(1);\n</script>\n<button onclick={() => key = 2}>Change key</button>\n{#key key}\n  <Counter />\n{/key}\n<!-- Counter a son propre état count local commençant à 0 -->\n```",
    "options": [
      "Counter est détruit et recréé : count repart donc de 0",
      "Counter conserve son ancien count",
      "La page se recharge",
      "Une erreur de compilation se produit"
    ],
    "correctIndex": 0,
    "explanation": "Changer la clé recrée le contenu du bloc. La nouvelle instance de Counter initialise son count local à partir de zéro.",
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
    "question": "Quel texte de note se rend pour un score de 74 ?\n\n```\n<script>\n  let score = $state(74);\n</script>\n{#if score >= 90}<p>A</p>{:else if score >= 75}<p>B</p>{:else if score >= 60}<p>C</p>{:else}<p>F</p>{/if}\n```",
    "options": [
      "A",
      "B",
      "C",
      "F"
    ],
    "correctIndex": 2,
    "explanation": "74 échoue aux seuils A et B mais satisfait le seuil C : la troisième branche se rend donc.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Quelles classes le bouton a-t-il lorsque open et large sont tous deux vrais ?\n\n```\n<script>\n  let open = $state(true);\n  let large = $state(true);\n</script>\n<button class=\"btn\" class:open class:large>Menu</button>\n```",
    "options": [
      "btn seulement",
      "open large seulement",
      "btn open large",
      "btn plus les chaînes class:open et class:large"
    ],
    "correctIndex": 2,
    "explanation": "La classe statique est toujours présente, et chaque directive de classe ajoute sa classe lorsque sa variable homonyme est truthy. Les deux directives sont vraies ici.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Quelle propriété personnalisée en ligne la carte reçoit-elle ?\n\n```\n<script>\n  let accent = $state(\"teal\");\n</script>\n<div style:--accent={accent} class=\"card\">Card</div>\n<style>.card { border-color: var(--accent); }</style>\n```",
    "options": [
      "--accent: teal comme propriété personnalisée en ligne",
      "border-color: teal directement dans le balisage",
      "Rien, les directives de style requièrent une classe",
      "accent comme nom de classe"
    ],
    "correctIndex": 0,
    "explanation": "La directive style:--accent écrit la propriété personnalisée en ligne avec la valeur d'état actuelle. La feuille de style la lit ensuite avec var(--accent).",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "state-runes"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Quels éléments texte sont rendus à partir de ces nombres ?\n{#each [2, 3] as n}\n\n```\n  {@const label = n + \"!\"}\n  <p>{label}</p>\n{/each}\n```",
    "options": [
      "2 et 3",
      "n! et n!",
      "Une erreur parce que @const requiert un script",
      "2! et 3!"
    ],
    "correctIndex": 3,
    "explanation": "{@const} est une déclaration locale au template évaluée pour chaque itération. Elle construit 2! pour le premier élément et 3! pour le second.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Que le navigateur affiche-t-il pour cette chaîne de balisage ?\n\n```\n<script>\n  let html = \"<em>Hi</em>\";\n</script>\n<p>{html}</p>\n<div>{@html html}</div>\n```",
    "options": [
      "<em>Hi</em> affiché littéralement dans le paragraphe et Hi en italique dans le div",
      "Hi en italique aux deux endroits",
      "Paragraphe vide et Hi en italique dans le div",
      "Un simple avertissement de compilation, sans aucun rendu"
    ],
    "correctIndex": 0,
    "explanation": "La sortie d'expression ordinaire échappe la chaîne comme du texte, tandis que {@html} l'interprète comme du balisage. Le paragraphe montre donc les balises littéralement et le div montre Hi en italique.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Après la saisie de 42 dans cet input number, quelle affirmation sur amount est vraie ?\n\n```\n<script>\n  let amount = $state(null);\n</script>\n<input type=\"number\" bind:value={amount} />\n<p>{typeof amount}: {amount}</p>\n```",
    "options": [
      "amount est la chaîne \"42\"",
      "amount est le nombre 42",
      "amount reste null",
      "L'input ne peut pas produire 42"
    ],
    "correctIndex": 1,
    "explanation": "Un input number convertit le texte saisi en nombre lors de la liaison à la variable d'état. L'affichage lirait donc number: 42.",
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
    "question": "Que devient le focus lorsque ce composant se monte ?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let field;\n  onMount(() => field.focus());\n</script>\n<input bind:this={field} placeholder=\"Name\" />\n```",
    "options": [
      "Rien, bind:this est toujours undefined",
      "Une erreur parce que onMount s'exécute sur le serveur",
      "L'input reçoit le focus après le montage",
      "L'input est retiré"
    ],
    "correctIndex": 2,
    "explanation": "bind:this assigne l'élément après son montage, et onMount s'exécute ensuite dans le navigateur. Appeler focus à cet endroit est donc sûr.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé lorsque Inner est cliqué alors que l'ordre de propagation des événements est la remontée normale ?\n\n```\n<script>\n  let log = [];\n  function stop(e) { log.push(\"inner\"); e.stopPropagation(); }\n</script>\n<div onclick={() => log.push(\"outer\")}>\n  <button onclick={stop}>Inner</button>\n</div>\n<p>{log.join(\",\")}</p>\n```",
    "options": [
      "inner,outer",
      "outer,inner",
      "inner seulement",
      "Rien n'est journalisé"
    ],
    "correctIndex": 2,
    "explanation": "Le gestionnaire interne s'exécute en premier dans l'ordre de remontée et appelle stopPropagation : le gestionnaire du div externe ne s'exécute donc jamais.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Que cette liaison de fenêtre maintient-elle à jour ?\n\n```\n<svelte:window bind:innerWidth />\n<p>Width {innerWidth}</p>\n```",
    "options": [
      "La largeur du composant le plus proche",
      "La largeur actuelle du viewport à chaque redimensionnement de la fenêtre",
      "La longueur du titre du document",
      "Uniquement la largeur initiale à la compilation"
    ],
    "correctIndex": 1,
    "explanation": "bind:innerWidth sur svelte:window suit réactivement la largeur du viewport lorsque la fenêtre est redimensionnée.",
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
    "question": "Quel titre Child reçoit-il de cette combinaison de spread et d'attribut explicite ?\n\n```\n<Child {...{ title: \"Spread\", size: 1 }} title=\"Explicit\" />\n```",
    "options": [
      "Explicit, parce qu'il est écrit après le spread",
      "Spread, parce que les spreads l'emportent toujours",
      "Les deux titres concaténés",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les attributs ultérieurs écrasent les antérieurs pour la même prop. Le title explicite après le spread l'emporte donc sur le title du spread.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Quelles métadonnées finissent dans le head du document depuis ce composant ?\n\n```\n<svelte:head>\n  <meta name=\"description\" content=\"Invoice tools\" />\n  <title>Invoices</title>\n</svelte:head>\n<h1>Invoices</h1>\n```",
    "options": [
      "Seul le h1 devient le titre",
      "Une meta description et le titre Invoices sont placés dans le head",
      "La balise meta se rend dans le h1",
      "Le contenu de svelte:head est ignoré"
    ],
    "correctIndex": 1,
    "explanation": "svelte:head déplace ses enfants tels que title et meta dans le head du document. Le h1 reste dans le body et n'est pas utilisé comme titre.",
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
    "question": "Quelles lignes ceci rend-il ?\n\n```\n<script>\n  let scores = { ann: 7, bo: 9 };\n</script>\n{#each Object.entries(scores) as [name, score]}\n  <p>{name}: {score}</p>\n{/each}\n```",
    "options": [
      "ann: 7 et bo: 9",
      "7: ann et 9: bo",
      "scores deux fois",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "Object.entries produit des paires [clé, valeur], et ici chaque paire rend le nom suivi de son score.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Quel est le résultat probable à l'exécution du rendu de cette liste avec clé ?\n\n```\n<script>\n  let ids = $state([5, 5]);\n</script>\n{#each ids as id (id)}<p>{id}</p>{/each}\n```",
    "options": [
      "Deux paragraphes de valeur 5",
      "Un seul paragraphe",
      "Une erreur indiquant que les clés each doivent être uniques",
      "Paragraphes triés 5 et 5"
    ],
    "correctIndex": 2,
    "explanation": "Les deux éléments produisent la clé 5, violant l'exigence d'unicité des blocs each avec clé. Svelte lève une erreur au lieu de deviner à quel élément appartient un nœud.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "reactivity"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Quel nombre ce calcul dérivé rend-il ?\n\n```\n<script>\n  let n = $state(5);\n  let total = $derived.by(() => {\n    let sum = 0;\n    for (let i = 0; i < n; i++) sum += i;\n    return sum;\n  });\n</script>\n<p>{total}</p>\n```",
    "options": [
      "15",
      "10",
      "5",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "La boucle ajoute 0, 1, 2, 3 et 4, ce qui donne 10. $derived.by recalcule ce résultat chaque fois que n change.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "loops"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Dans quel ordre les deux journaux apparaissent-ils après un clic sur Bump, en supposant que le nettoyage de l'effet s'exécute avant l'effet suivant ?\n\n```\n<script>\n  let level = $state(1);\n  $effect.pre(() => console.log(\"pre \" + level));\n  $effect(() => console.log(\"post \" + level));\n</script>\n<button onclick={() => level = 2}>Bump</button>\n<p>{level}</p>\n```",
    "options": [
      "post 2 avant que le DOM affiche 2, puis pre 2",
      "pre 2 avant la mise à jour du DOM, puis post 2 après",
      "Seul post 2, les effets pre ne se réexécutent jamais",
      "pre 1 et post 1 seulement"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre est planifié avant l'application au DOM pour le nouveau level, tandis que le $effect ordinaire s'exécute après la mise à jour du DOM. pre journalise donc avant post pour le même changement.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Combien de fois l'effet journalise-t-il après un clic sur Change ?\n\n```\n<script>\n  let watched = $state(\"a\");\n  let ignored = $state(0);\n  $effect(() => {\n    console.log(watched);\n    untrack(() => ignored++);\n  });\n</script>\n<button onclick={() => ignored++}>Change</button>\n```",
    "options": [
      "Deux fois, une fois par clic",
      "Une fois au montage seulement, parce que les lectures de ignored sont non suivies",
      "Jamais",
      "Une fois par rendu du bouton"
    ],
    "correctIndex": 1,
    "explanation": "L'effet suit watched, mais la mutation de ignored est lue dans untrack et le changement de ignored ne le redéclenche pas. Le clic incrémente seulement la variable non suivie.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "state-runes"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Après un clic sur Edit, qu'est-ce qui reste vrai de l'objet snapshot ?\n\n```\n<script>\n  let draft = $state({ text: \"one\" });\n  const saved = $state.snapshot(draft);\n  draft.text = \"two\";\n</script>\n<button onclick={() => draft.text = \"three\"}>Edit</button>\n<p>{saved.text} / {draft.text}</p>\n```",
    "options": [
      "saved.text vaut two et draft.text vaut three",
      "saved.text vaut one et draft.text vaut two avant le clic",
      "saved et draft sont le même objet",
      "saved.text suit chaque modification ultérieure de draft"
    ],
    "correctIndex": 1,
    "explanation": "snapshot a pris un clone ordinaire lorsque draft.text valait one : les mutations ultérieures de draft ne changent donc pas saved. Avant le clic, le paragraphe lirait one et two.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Que le paragraphe montre-t-il après un clic sur Move ?\n\n```\n<script>\n  class Point { constructor() { this.x = 1; } }\n  let point = $state(new Point());\n</script>\n<button onclick={() => point.x++}>Move</button>\n<p>{point.x}</p>\n```",
    "options": [
      "2, parce que l'instance de classe est profondément proxifiée",
      "1, parce que modifier un champ d'une instance de classe ne déclenche pas à lui seul la réactivité",
      "undefined",
      "Une erreur de compilation"
    ],
    "correctIndex": 1,
    "explanation": "Les instances de classe ordinaires ne sont pas profondément proxifiées par $state : modifier x ne notifie donc pas le paragraphe. Réassigner point lui-même serait la mise à jour réactive.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Qu'est-ce que cette séquence d'abonnement journalise ?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const ready = writable(false);\n  const off = ready.subscribe((v) => console.log(v));\n  ready.set(true);\n  off();\n  ready.set(false);\n</script>\n```",
    "options": [
      "false, true, false",
      "true seulement",
      "false, true",
      "false seulement"
    ],
    "correctIndex": 2,
    "explanation": "L'abonnement rapporte immédiatement false, la définition de true notifie l'abonnement actif, et le désabonnement empêche le set ultérieur de journaliser.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Quel libellé availability affiche-t-il lorsque stock vaut 4 ?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const stock = writable(4);\n  const availability = derived(stock, ($stock) => $stock > 0 ? \"in stock\" : \"sold out\");\n</script>\n<p>{$availability}</p>\n```",
    "options": [
      "sold out",
      "in stock",
      "4",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le callback derived reçoit la valeur actuelle du stock 4, et la branche greater-than-zero est vraie. Le store contient donc in stock.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "conditionals"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Que se passe-t-il à la route optionnelle de page lorsqu'aucun numéro de page n'est fourni ?\n<!-- src/routes/shop/[[page]]/+page.svelte -->\n\n```\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>Page {page.params.page ?? \"home\"}</p>\n```",
    "options": [
      "Elle correspond à /shop et affiche home",
      "Elle ne correspond à aucune URL",
      "Elle correspond littéralement à /shop/undefined",
      "Elle redirige toujours vers /shop/1"
    ],
    "correctIndex": 0,
    "explanation": "Les doubles crochets déclarent un paramètre optionnel : la route correspond donc sans le segment. L'expression de repli affiche alors home.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Que la page reçoit-elle comme data lorsque les chargements du layout et de la page retournent tous deux des valeurs ?\n\n```\n// src/routes/+layout.server.js\nexport const load = () => ({ user: \"Ada\" });\n// src/routes/account/+page.server.js\nexport const load = ({ parent }) => parent().then(({ user }) => ({ greeting: \"Hi \" + user }));\n// +page.svelte rend data.user et data.greeting\n```",
    "options": [
      "Seul greeting",
      "Seul user",
      "À la fois user du layout et greeting construit à partir de lui",
      "Ni l'un ni l'autre, les chargements s'écrasent entièrement"
    ],
    "correctIndex": 2,
    "explanation": "Les données du chargement du layout sont disponibles pour les pages enfants via parent() et leurs champs restent dans les données fusionnées de la page sauf écrasement. Le chargement de la page ajoute greeting à partir de cette valeur user.",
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
    "question": "Que la page montre-t-elle après la soumission de cette action avec un nom vide ?\n<!-- +page.svelte -->\n\n```\n<script>\n  let { form } = $props();\n</script>\n<form method=\"POST\"><input name=\"name\" /><button>Join</button></form>\n{#if form?.error}<p>{form.error}</p>{/if}\n<!-- l'action +page.server.js retourne fail(400, { error: \"Name required\" }) pour un nom vide -->\n```",
    "options": [
      "Un rechargement de page blanche sans données de formulaire",
      "Name required depuis la prop form retournée",
      "Une page d'erreur 500",
      "L'action est ignorée parce que le formulaire n'a pas de JS"
    ],
    "correctIndex": 1,
    "explanation": "fail retourne un ActionFailure dont les données sont exposées comme la prop form. Le conditionnel rend donc le message d'erreur sans erreur de page complète.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Que cet appel compile demande-t-il au compilateur de générer ?\n\n```\nimport { compile } from \"svelte/compiler\";\nconst output = compile(source, { generate: \"server\" });\n```",
    "options": [
      "Du JavaScript de rendu côté serveur pour produire du HTML sur le serveur",
      "Un point d'entrée de bundle navigateur",
      "Du CSS seulement",
      "Une configuration d'adaptateur"
    ],
    "correctIndex": 0,
    "explanation": "L'option generate sélectionne la sortie serveur, qui prépare le rendu du composant pour le HTML du SSR plutôt que le code de montage DOM client.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Que un test doit-il faire après l'invocation synchrone de ce gestionnaire de clic à l'aide de l'API de bas niveau mount, avant d'affirmer le nouveau texte ?\n\n```\nimport { mount, flushSync } from \"svelte\";\nconst app = mount(Counter, { target: document.body });\ndocument.querySelector(\"button\").click();\n// l'assertion sur le count mis à jour va ici\n```",
    "options": [
      "Appeler flushSync() pour appliquer les effets en attente et les mises à jour du DOM",
      "Appeler à nouveau compile()",
      "Redémarrer le test runner",
      "Définir ssr = false"
    ],
    "correctIndex": 0,
    "explanation": "Avec l'API de bas niveau mount, les mises à jour du DOM issues d'un clic synchrone restent en attente jusqu'à leur application. flushSync les force avant les assertions.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "effect-runes"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Quel comportement attendre de ce balisage d'image avec un attribut alt vide ?\n\n```\n<img src=\"divider.png\" alt=\"\" />\n<button aria-label=\"Close dialog\">×</button>\n```",
    "options": [
      "Svelte avertit que alt est manquant",
      "Aucun avertissement d'alt manquant pour l'image, et le bouton icône a un nom accessible",
      "Le bouton est inaccessible parce qu'il contient un symbole",
      "Les deux éléments sont retirés par le compilateur"
    ],
    "correctIndex": 1,
    "explanation": "Un alt explicitement vide marque une image décorative : aucun texte alt ne manque donc. aria-label donne au bouton à symbole seul un nom accessible.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "template-syntax"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Que SvelteKit fait-il de ce lien avant que l'utilisateur ne clique dessus ?\n\n```\n<a href=\"/settings\" data-sveltekit-preload-data=\"viewport\">Settings</a>\n```",
    "options": [
      "Il précharge le code et les données lorsque le lien entre dans le viewport",
      "Il pré-rend tout le site",
      "Il désactive la navigation cliente",
      "Il envoie la route au serveur comme un formulaire"
    ],
    "correctIndex": 0,
    "explanation": "La valeur de préchargement viewport demande à SvelteKit de commencer à charger la route liée lorsque l'ancre devient visible. C'est du préchargement, pas du pré-rendu ni une désactivation de la navigation.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Quel type de sortie cette configuration cible-t-elle ?\n\n```\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// src/routes/+layout.js\nexport const prerender = true;\n```",
    "options": [
      "Un gestionnaire de requêtes Node.js",
      "Des fichiers HTML statiques servables sans serveur SvelteKit",
      "Uniquement les routes API",
      "Une application de bureau"
    ],
    "correctIndex": 1,
    "explanation": "adapter-static avec le pré-rendu émet des pages HTML statiques au moment du build. Ces fichiers peuvent être hébergés par un simple serveur statique.",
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
    "question": "Que le balisage conscient de TypeScript dans ce composant exige-t-il du parent ?\n<!-- Editor.svelte -->\n\n```\n<script lang=\"ts\">\n  type Props = { count: number; label?: string };\n  let { count, label = \"untitled\" }: Props = $props();\n</script>\n<p>{label}: {count}</p>\n```",
    "options": [
      "Le parent doit passer count comme un nombre ; label peut être omis",
      "Le parent doit passer label et peut omettre count",
      "Le parent ne peut passer aucune des deux props",
      "Les deux props deviennent automatiquement des chaînes"
    ],
    "correctIndex": 0,
    "explanation": "Le type Props marque count comme requis et label comme optionnel avec une valeur par défaut. svelte-check fait respecter ce contrat pour l'utilisation par le parent.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Que l'activation de ce réglage Vite permet-elle aux développeurs d'inspecter pendant le débogage ?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nexport default { plugins: [sveltekit()] };\n// terminal: NODE_OPTIONS=\"--inspect\" npm run dev\n```",
    "options": [
      "Des points d'arrêt serveur et des variables dans un inspecteur Node",
      "Uniquement les tailles des bundles de production",
      "Le contenu d'une base de données",
      "Les variables CSS dans le navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Node inspect ouvre le processus serveur à un débogueur, permettant des points d'arrêt dans le code serveur tel que les fonctions load et les hooks. Il n'inspecte ni le CSS du navigateur ni les bases de données.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "vite-plugin"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Que {#key} réinitialise-t-il dans cet extrait lorsque userId change ?\n\n```\n<script>\n  import Profile from \"./Profile.svelte\";\n  let userId = $state(1);\n</script>\n<button onclick={() => userId++}>Next user</button>\n{#key userId}<Profile id={userId} />{/key}\n```",
    "options": [
      "Seul le libellé du bouton",
      "L'instance Profile est recréée pour le nouvel utilisateur",
      "La route change",
      "userId devient un store"
    ],
    "correctIndex": 1,
    "explanation": "L'expression clé change lorsque userId s'incrémente : le contenu du bloc est donc détruit et recréé. Le nouveau Profile reçoit la nouvelle prop id.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "component-composition"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "En quoi le nettoyage retourné depuis onMount diffère-t-il d'un callback onDestroy ?",
    "options": [
      "Ils sont sans rapport : le nettoyage onMount ne s'exécute qu'après les mises à jour",
      "Le nettoyage onMount s'exécute aussi lorsque le composant est détruit, car il est enregistré comme callback de démontage",
      "onDestroy s'exécute pendant le rendu côté serveur",
      "Le nettoyage onMount retourne un nœud DOM"
    ],
    "correctIndex": 1,
    "explanation": "Les deux formes prévoient un travail au moment de la destruction, onMount retournant son nettoyage dans la même phase de démontage. onDestroy est l'enregistrement hérité explicite, et ni l'un ni l'autre ne s'exécute comme hook de rendu serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "À quoi attendre tick() après un changement d'état permet-il au code suivant de se fier ?",
    "options": [
      "Au remontage du composant",
      "À l'application au DOM des changements d'état en attente",
      "À l'achèvement d'un aller-retour serveur",
      "Au désabonnement de tous les stores"
    ],
    "correctIndex": 1,
    "explanation": "tick() se résout après l'application par Svelte des mises à jour du DOM en attente. Le code après l'attente peut lire le DOM mis à jour en toute sécurité, contrairement au code qui s'exécute de façon synchrone après l'assignation.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "reactivity"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Quel mécanisme de l'ère des runes remplace le plus étroitement la lecture du DOM dans beforeUpdate ?",
    "options": [
      "$effect.pre, qui s'exécute avant l'application des mises à jour du DOM",
      "onMount, qui s'exécute une fois",
      "Les fonctions start des stores readable",
      "Une transition CSS"
    ],
    "correctIndex": 0,
    "explanation": "beforeUpdate s'exécutait avant chaque mise à jour du DOM, correspondant au moment de $effect.pre en mode runes. onMount est un hook navigateur ponctuel et ne se répète pas à chaque mise à jour.",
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
    "question": "Lorsqu'un callback afterUpdate hérité s'exécute, que vient-il de se passer ?",
    "options": [
      "Le script du composant est sur le point de s'exécuter",
      "Le DOM a été mis à jour en réponse à un changement d'état",
      "Le SSR est terminé",
      "Un store a été créé"
    ],
    "correctIndex": 1,
    "explanation": "afterUpdate s'exécute après la mise à jour du DOM causée par un changement, ce qui convient pour mesurer ou focaliser des éléments. Ce n'est ni un hook d'initialisation ni un hook serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "reactive-statements"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Qu'une action peut-elle retourner pour réagir aux changements de paramètre et au démontage ?",
    "options": [
      "Un objet avec les méthodes update et destroy",
      "Un snippet",
      "Une promesse de l'élément",
      "Une valeur de store"
    ],
    "correctIndex": 0,
    "explanation": "La configuration de l'action peut retourner update(newParam) pour les changements de paramètre et destroy() pour le retrait de l'élément. Ces hooks maintiennent le travail DOM impératif synchronisé.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Si une action définit update mais que son paramètre ne change jamais, quand update est-il appelé ?",
    "options": [
      "À chaque tick de la page",
      "Uniquement au départ, pendant la configuration",
      "Lorsque la valeur du paramètre change après la configuration",
      "Jamais, update est inutilisé"
    ],
    "correctIndex": 2,
    "explanation": "La configuration reçoit le paramètre initial. La méthode update optionnelle n'est invoquée ensuite que lorsque l'expression du paramètre change.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Qu'une fonction de transition personnalisée peut-elle retourner pour décrire une animation ?",
    "options": [
      "Uniquement un nom de classe CSS",
      "Un objet avec delay, duration, easing et des fonctions css ou tick",
      "Un élément DOM",
      "Un abonnement à un store"
    ],
    "correctIndex": 1,
    "explanation": "Une fonction de transition reçoit le nœud et les paramètres et retourne le moment et les détails d'interpolation. Une fonction css interpole une chaîne de feuille de style, tandis que tick interpole les valeurs de façon impérative.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "animations"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Quand une directive de transition exécute-t-elle son animation ?",
    "options": [
      "Lorsque l'élément est créé dans le DOM ou en est détruit, selon in, out ou les deux",
      "En continu tant qu'il est visible",
      "Uniquement à la compilation",
      "Lorsque l'onglet du navigateur se ferme"
    ],
    "correctIndex": 0,
    "explanation": "Les transitions sont liées à l'insertion et au retrait causés par des blocs tels que if ou key. La simple visibilité via CSS ne les déclenche pas.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Que le modificateur |local sur une transition restreint-il ?",
    "options": [
      "Il rend la transition globale",
      "Elle ne se joue que lorsque le bloc le plus proche crée ou détruit lui-même l'élément, pas lorsqu'un bloc ancêtre le fait",
      "Il désactive la transition sur mobile",
      "Il lie la transition à un store"
    ],
    "correctIndex": 1,
    "explanation": "Les transitions locales sautent la lecture lorsqu'un bloc englobant crée ou détruit tout l'arbre. Elles se jouent pour les changements de leur propre bloc conteneur.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Où une directive animate: peut-elle être placée ?",
    "options": [
      "Sur n'importe quel élément n'importe où",
      "Uniquement sur un enfant direct d'un bloc each avec clé",
      "Uniquement dans svelte:head",
      "Uniquement sur les inputs de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "Les animations de type flip exigent que le bloc each suive les identités et mesure les positions : animate doit donc être sur un enfant direct d'un each avec clé. Ailleurs, il n'y a aucun réordonnancement à animer.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Comment le moment d'une animation flip peut-il varier par élément ?",
    "options": [
      "En passant une fonction duration recevant le nœud, l'élément et l'indice",
      "En ajoutant un nom d'image-clé CSS",
      "En utilisant |local",
      "En liant la durée à un store"
    ],
    "correctIndex": 0,
    "explanation": "Le paramètre duration peut être une fonction du nœud, de l'élément et de l'indice, permettant aux éléments ultérieurs de retarder ou de durer plus longtemps. Les noms d'images-clés CSS et les modificateurs locaux ne fournissent pas ce calcul par élément.",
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
    "question": "À quoi svelte:element sert-il ?",
    "options": [
      "À créer un élément DOM dont la balise est choisie à l'exécution à partir d'une variable",
      "À déclarer une route",
      "À créer un store",
      "À ouvrir un snippet"
    ],
    "correctIndex": 0,
    "explanation": "svelte:element rend une balise dynamique telle que section ou article selon la prop tag. Les balises statiques ordinaires s'écrivent directement dans le balisage.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "En mode runes Svelte 5, comment un composant choisi dynamiquement se rend-il habituellement ?",
    "options": [
      "Avec svelte:component uniquement",
      "En assignant le composant à une variable et en l'utilisant comme balise",
      "Avec bind:this",
      "Avec un slot"
    ],
    "correctIndex": 1,
    "explanation": "Les composants sont des valeurs en mode runes : une variable contenant un composant peut donc être utilisée directement comme balise telle que <Current />. svelte:component est l'orthographe héritée.",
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
    "question": "Qu'y a-t-il de spécial dans les éléments tels que svelte:window et svelte:body ?",
    "options": [
      "Ils se rendent comme des éléments personnalisés littéraux",
      "Ils attachent des gestionnaires et des liaisons à des objets globaux au lieu de nœuds DOM normaux",
      "Ils ne fonctionnent qu'en CSS",
      "Ils créent des routes"
    ],
    "correctIndex": 1,
    "explanation": "Ces éléments spéciaux exposent window, document ou body pour les liaisons et les gestionnaires d'événements au lieu de créer des éléments ordinaires dans le balisage. Ce ne sont pas des définitions de route.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "events"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Que $$props contient-il dans un composant hérité ?",
    "options": [
      "Uniquement les props déclarées avec export let",
      "Toutes les props passées au composant, y compris celles non déclarées",
      "Les callbacks du cycle de vie",
      "Uniquement les propriétés personnalisées CSS"
    ],
    "correctIndex": 1,
    "explanation": "$$props est un objet réactif de toutes les props passées à un composant hérité. Les props déclarées sont aussi disponibles individuellement via export let.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "props",
      "reactive-statements"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Quel problème generics sur un script de composant résout-il ?",
    "options": [
      "Il dimensionne le bundle",
      "Il déclare un paramètre de type réutilisé par les props dans le même composant",
      "Il crée un segment de route",
      "Il stylise le composant"
    ],
    "correctIndex": 1,
    "explanation": "Un attribut generics introduit un paramètre de type tel que T que les types de props de ce composant peuvent référer. Le routage et le style se traitent ailleurs.",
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
    "question": "Quel outil rapporte les diagnostics TypeScript et Svelte sans émettre de build ?",
    "options": [
      "svelte-check",
      "vite build",
      "adapter-static",
      "l'action enhance de formulaire"
    ],
    "correctIndex": 0,
    "explanation": "svelte-check analyse les fichiers .svelte et rapporte les diagnostics de type, d'accessibilité et du compilateur. Le build avec Vite est une étape distincte.",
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
    "question": "Quel avertissement du compilateur est probable pour un élément avec un gestionnaire de clic mais sans équivalent clavier ?",
    "options": [
      "Sélecteur CSS inutilisé",
      "Un avertissement a11y indiquant que les éléments non interactifs ou cliquables requièrent le support clavier",
      "Avertissement d'adaptateur manquant",
      "Avertissement de clé en double"
    ],
    "correctIndex": 1,
    "explanation": "Svelte avertit lorsque des éléments cliquables non interactifs ne peuvent pas être utilisés au clavier. Le CSS inutilisé et les clés en double sont des diagnostics différents.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un mismatch d'hydratation ?",
    "options": [
      "Une classe CSS utilisée uniquement côté serveur",
      "Le balisage rendu côté serveur diffère du rendu initial côté client pour le même composant",
      "Un plugin Vite manquant",
      "Deux routes avec le même fichier de chemin"
    ],
    "correctIndex": 1,
    "explanation": "L'hydratation attend que les balisages initiaux client et serveur concordent. Des valeurs telles que des nombres aléatoires ou l'heure actuelle rendues différemment peuvent produire un mismatch.",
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
    "question": "Pourquoi l'accès de premier niveau à window peut-il casser le rendu côté serveur ?",
    "options": [
      "Window n'existe que dans le navigateur : y référer pendant le SSR peut donc lever une erreur",
      "Svelte retire window de tous les bundles",
      "L'accès à window crée toujours un store",
      "Les routes ne peuvent pas lire les globaux"
    ],
    "correctIndex": 0,
    "explanation": "Le rendu côté serveur s'exécute dans Node sans le global window du navigateur. Se protéger avec des vérifications browser ou déplacer l'accès dans onMount évite l'erreur.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Que définit un fichier +server.js de SvelteKit ?",
    "options": [
      "Un composant de page",
      "Les gestionnaires de requêtes pour une route endpoint",
      "Le CSS de la route",
      "Un amplificateur d'action de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "Un module +server.js exporte des gestionnaires de méthodes HTTP tels que GET ou POST pour sa route. L'UI de la page reste dans +page.svelte.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Si un segment statique et un segment dynamique pouvaient tous deux correspondre à un chemin, lequel l'emporte dans SvelteKit ?",
    "options": [
      "Le segment dynamique",
      "Le segment statique",
      "Le layout",
      "Le fichier créé en premier"
    ],
    "correctIndex": 1,
    "explanation": "La priorité de routage préfère les routes statiques plus spécifiques aux captures dynamiques. L'ordre de création des fichiers ne décide pas de la correspondance.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Que fait un groupe de routes entre parenthèses tel que (admin) à l'URL ?",
    "options": [
      "Il ajoute admin au chemin",
      "Il organise les routes sans ajouter de segment à l'URL",
      "Il rend la route privée automatiquement",
      "Il crée un paramètre dynamique"
    ],
    "correctIndex": 1,
    "explanation": "Les groupes de routes portent les layouts et l'organisation tout en étant omis des URL. Une page de paramètres dans (admin) est atteinte à /settings, par exemple.",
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
    "question": "Que rend une frontière +error.svelte ?",
    "options": [
      "Uniquement les erreurs de compilation",
      "La page d'erreur la plus proche pour les erreurs levées dans son sous-arbre, avec les informations d'erreur",
      "Une route pour /error",
      "Toutes les pages 404 de l'application"
    ],
    "correctIndex": 1,
    "explanation": "Les frontières d'erreur attrapent les erreurs de chargement et de rendu des descendants et affichent le composant +error le plus proche. Les erreurs à la compilation sont traitées par l'outillage à la place.",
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
    "question": "Quand une fonction load SvelteKit doit-elle se trouver dans +page.server.js plutôt que dans +page.js ?",
    "options": [
      "Lorsqu'elle a besoin du titre de la page",
      "Lorsqu'elle doit s'exécuter uniquement côté serveur, par exemple pour utiliser des secrets ou une base de données",
      "Lorsqu'elle retourne une chaîne",
      "Lorsque la route est dynamique"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers de chargement serveur s'exécutent uniquement sur le serveur : les secrets et les ressources côté serveur y restent donc. Le chargement universel dans +page.js peut s'exécuter sur le serveur comme sur le client.",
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
    "question": "Que la fonction depends() dans une fonction load SvelteKit déclare-t-elle ?",
    "options": [
      "Une clé de dépendance que invalidate() peut ensuite cibler pour réexécuter le chargement",
      "Un nom de champ de formulaire",
      "Une dépendance CSS",
      "Un groupe de routes"
    ],
    "correctIndex": 0,
    "explanation": "depends marque des dépendances de données avec des clés personnalisées ou des URL. Appeler invalidate avec une clé correspondante réexécute les chargements affectés pendant la navigation ou après des actions.",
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
    "question": "Comment un chargement de page peut-il lire les données retournées par le chargement de son layout ?",
    "options": [
      "Via la prop data uniquement au moment du build",
      "En appelant parent() dans load et en attendant les données fusionnées du layout",
      "En important le composant layout",
      "Via bind:this"
    ],
    "correctIndex": 1,
    "explanation": "parent() se résout vers les données de chargement du layout pour les ancêtres de la route actuelle. C'est ainsi qu'un chargement de page peut réutiliser ou étendre des valeurs telles que l'utilisateur actuel.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'une fonction load SvelteKit retourne une promesse sans l'attendre ?",
    "options": [
      "La navigation l'attend toujours avant de rendre quoi que ce soit",
      "La page peut se rendre avec une promesse en attente que le balisage attend, diffusant le résultat plus tard",
      "La promesse est jetée",
      "Elle devient une action de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "Retourner une promesse non attendue permet au SSR de diffuser d'abord la coque. Les composants attendent couramment cette promesse dans un bloc await pour afficher un contenu de repli pendant l'arrivée des données.",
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
    "question": "Comment une action de formulaire nommée telle que save se sélectionne-t-elle depuis le balisage ?",
    "options": [
      "Avec action=\"?/save\" sur un formulaire POST",
      "Avec un attribut data nommant la fonction",
      "Automatiquement par le texte du bouton",
      "Via bind:group"
    ],
    "correctIndex": 0,
    "explanation": "Les actions nommées s'adressent avec la requête ?/name dans l'attribut action du formulaire. L'action par défaut est utilisée lorsqu'aucun nom n'est précisé.",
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
    "question": "Quelles méthodes peuvent déclencher les actions de formulaire SvelteKit ?",
    "options": [
      "Les formulaires GET uniquement",
      "Les formulaires POST",
      "Les liens cliqués avec des modificateurs",
      "Les messages WebSocket"
    ],
    "correctIndex": 1,
    "explanation": "Les actions de formulaire sont conçues pour les mutations et sont invoquées par des soumissions POST. La navigation GET et les liens utilisent à la place les fonctions load et le routage.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Que l'argument result types du callback enhance distingue-t-il ?",
    "options": [
      "Les types de résultats CSS",
      "Les issues de succès, d'échec, de redirection et d'erreur de l'action",
      "Les priorités de route",
      "Les types d'abonnement aux stores"
    ],
    "correctIndex": 1,
    "explanation": "Les callbacks enhance peuvent inspecter si l'action a réussi, échoué à la validation, redirigé ou levé une erreur. Traiter chaque résultat permet à l'UI de se mettre à jour en conséquence.",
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
    "question": "Pourquoi les formulaires SvelteKit fonctionnent-ils encore lorsque JavaScript est désactivé ?",
    "options": [
      "Parce que enhance est compilé en CSS",
      "Parce qu'un POST natif vers l'endpoint d'action fonctionne sans amélioration cliente",
      "Parce que les actions s'exécutent dans le navigateur",
      "Parce que l'adaptateur envoie les données du formulaire par e-mail"
    ],
    "correctIndex": 1,
    "explanation": "L'amélioration progressive superpose du JavaScript à un formulaire ayant déjà une méthode et une action valides. Sans JS, le navigateur effectue un POST normal et reçoit la page résultante.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Quelle option de page contrôle si une route est pré-rendue au moment du build ?",
    "options": [
      "csr",
      "prerender",
      "trailingSlash",
      "ssr"
    ],
    "correctIndex": 1,
    "explanation": "prerender = true demande à SvelteKit de rendre la page pendant le build. csr, ssr et trailingSlash contrôlent au contraire le rendu client, le rendu serveur et la forme du slash d'URL.",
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
    "question": "Comment SvelteKit découvre-t-il les liens à pré-rendre lorsque l'exploration est activée ?",
    "options": [
      "Il scanne le code source des composants à la recherche de commentaires",
      "Il suit les liens rendus depuis les entrées pré-rendues pendant le build",
      "Il requiert chaque URL dans robots.txt",
      "Il lit le nom de l'adaptateur"
    ],
    "correctIndex": 1,
    "explanation": "Avec le pré-rendu et l'exploration, SvelteKit part des entrées et suit les liens trouvés dans les pages rendues. Le texte des commentaires et les noms d'adaptateurs ne pilotent pas la découverte.",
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
    "question": "Quelle sortie d'adaptateur est un serveur Node autonome ?",
    "options": [
      "adapter-static",
      "adapter-node",
      "adapter-auto dans un environnement inconnu",
      "Aucun adaptateur, le plugin Vite seul"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node construit une entrée de serveur Node qui peut écouter sur un port et traiter les requêtes. adapter-static émet des fichiers, et le plugin Vite seul ne produit aucun serveur de déploiement.",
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
    "question": "Que fait le fallback d'adapter-static pour une configuration d'application mono-page ?",
    "options": [
      "Il désactive tout le routage",
      "Il spécifie une page de repli servie pour les routes sans correspondance au lieu de pré-rendre chaque route",
      "Il transforme l'application en serveur Node",
      "Il génère des favicons"
    ],
    "correctIndex": 1,
    "explanation": "Un fallback tel que 200.html permet à un hébergeur statique de servir cette coque pour les routes côté client. Les routes individuelles ne sont pas toutes pré-rendues dans ce mode.",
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
    "question": "Quel rôle le plugin Vite sveltekit() lui-même joue-t-il ?",
    "options": [
      "Il remplace l'adaptateur",
      "Il intègre le routage, le chargement et le traitement SSR de SvelteKit dans le pipeline de développement et de build de Vite",
      "Il ne minifie que le CSS",
      "Il stocke les données de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "Le plugin relie SvelteKit à Vite pour le développement et les builds. Les adaptateurs de déploiement restent une configuration distincte dans svelte.config.js.",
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
    "question": "Quel accès à l'environnement est limité au code serveur dans SvelteKit ?",
    "options": [
      "Les variables $env/static/public",
      "L'accès $env/dynamic/private",
      "Les deux modules public et privé n'importe où",
      "import.meta.env.DEV dans le navigateur"
    ],
    "correctIndex": 1,
    "explanation": "Les modules d'environnement privés ne sont disponibles que sur le serveur, protégeant les secrets du bundle client. Les variables publiques sont celles conçues pour être exposées au code navigateur.",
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
    "question": "Quelles variables de $env/static/public sont destinées au code navigateur ?",
    "options": [
      "Les variables préfixées par PUBLIC_",
      "Les variables nommées SECRET_",
      "Toutes les variables d'environnement",
      "Aucune, les variables d'environnement sont réservées au serveur"
    ],
    "correctIndex": 0,
    "explanation": "Les variables publiques statiques doivent utiliser le préfixe PUBLIC_ configuré pour l'application. Cet opt-in explicite garde les autres valeurs d'environnement privées.",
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
    "question": "Que un hook handle SvelteKit peut-il faire pour chaque requête ?",
    "options": [
      "Définir des en-têtes ou des cookies sur la réponse et passer le contrôle avec resolve",
      "Compiler les composants",
      "Remplacer l'adaptateur à l'exécution",
      "Créer des routes"
    ],
    "correctIndex": 0,
    "explanation": "Le hook handle enveloppe le traitement des requêtes : il peut donc ajouter des en-têtes, définir des cookies ou authentifier avant d'appeler resolve(event). La compilation et le routage passent par d'autres mécanismes.",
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
    "question": "Que fait goto() dans $app/navigation ?",
    "options": [
      "Il recharge le CSS actuel",
      "Il effectue une navigation côté client vers une URL, invalidant les données au besoin",
      "Il compile la route cible",
      "Il ouvre un nouveau serveur Vite"
    ],
    "correctIndex": 1,
    "explanation": "goto navigue dans la SPA via le routage SvelteKit et exécute les fonctions load de la cible. Il ne reconstruit pas l'application et ne démarre pas de serveurs.",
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
    "question": "Comment la navigation peut-elle être annulée lorsque l'utilisateur a des modifications non enregistrées ?",
    "options": [
      "Avec beforeNavigate retournant ou appelant cancel pour cette navigation",
      "En définissant csr = false",
      "En ajoutant un bloc each avec clé",
      "En appelant untrack"
    ],
    "correctIndex": 0,
    "explanation": "beforeNavigate permet au code d'opposer un veto à une navigation en attente, par exemple lorsqu'un formulaire modifié perdrait des modifications. Les options de page et les helpers de réactivité ne bloquent pas le routage.",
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
    "question": "Que data-sveltekit-preload-code=\"hover\" contrôle-t-il ?",
    "options": [
      "Si les liens sont soumis comme des formulaires",
      "Le préchargement du JavaScript d'une route liée au survol",
      "Les cookies serveur",
      "Les entrées du pré-rendu"
    ],
    "correctIndex": 1,
    "explanation": "Le préchargement de code récupère à l'avance le chunk JavaScript de la route sans exécuter nécessairement ses données load. Les formulaires POST, les cookies et le pré-rendu sont des préoccupations distinctes.",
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
    "question": "Qu'est-ce qu'une cascade de requêtes (waterfall) dans une fonction load SvelteKit ?",
    "options": [
      "Une chaîne où chaque fetch attend le précédent, retardant le temps total",
      "Une cascade CSS pour les composants imbriqués",
      "Une exploration de pré-rendu",
      "Une séquence d'actions de formulaire"
    ],
    "correctIndex": 0,
    "explanation": "Attendre les fetchs l'un après l'autre sérialise leur temps réseau lorsqu'ils sont indépendants. Les démarrer ensemble ou diffuser les promesses évite ce retard évitable.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Comment SvelteKit traite-t-il les fetchs GET identiques répétés dans un même load ?",
    "options": [
      "Chaque appel fait toujours une requête navigateur distincte",
      "Les requêtes GET identiques dans le même load sont dédupliquées",
      "Fetch est désactivé dans load",
      "Seules les requêtes POST sont dédupliquées"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit mémoïse les fetchs GET identiques pendant un load afin que les helpers partagés ne dupliquent pas le travail réseau. Les URL indépendantes se chargent toujours séparément.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "performance"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Quelle approche DevTools met le code en pause lorsqu'une valeur $state spécifique change pendant le développement ?",
    "options": [
      "Ajouter {@debug value} au template",
      "Définir prerender = true",
      "Utiliser adapter-node",
      "Ajouter un bloc each avec clé"
    ],
    "correctIndex": 0,
    "explanation": "{@debug} journalise les valeurs changeantes pendant le développement et peut interrompre dans le débogueur selon la configuration. Le pré-rendu, les adaptateurs et les clés each ne mettent pas l'exécution en pause.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "state-runes"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Quelle requête de test est préférée pour trouver un bouton par son nom accessible ?",
    "options": [
      "getByRole(\"button\", { name: ... })",
      "querySelector par classe interne seulement",
      "getByText pour un libellé caché",
      "Lire directement les props du composant"
    ],
    "correctIndex": 0,
    "explanation": "Les requêtes par rôle correspondent à la façon dont les technologies d'assistance voient l'élément, y compris son nom accessible. Les sélecteurs de classe sont fragiles et les props sont des détails d'implémentation.",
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
    "question": "Quelle structure de titres est la plus accessible dans le balisage d'une page ?",
    "options": [
      "Des titres choisis uniquement par la taille de police, sautant des niveaux",
      "Un ordre logique des titres utilisant les éléments de titre pour la structure du document",
      "Des divs avec du texte en gras au lieu de titres",
      "Plusieurs h1 pour chaque paragraphe"
    ],
    "correctIndex": 1,
    "explanation": "Les utilisateurs de lecteurs d'écran naviguent par le plan des titres : les éléments de titre sémantiques dans l'ordre logique aident donc. La taille visuelle peut être stylée indépendamment en CSS.",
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
    "question": "Quel travail asynchrone faut-il généralement éviter de faire au premier niveau d'un composant dans les pages SvelteKit ?",
    "options": [
      "Lire la prop data passée depuis load",
      "Récupérer des données qui bloquent le rendu alors qu'elles relèvent d'une fonction load",
      "Enregistrer onMount",
      "Déclarer un $state"
    ],
    "correctIndex": 1,
    "explanation": "La récupération des données de page relève des fonctions load afin que SvelteKit puisse l'exécuter, la diffuser, la mettre en cache et la précharger correctement. La récupération de premier niveau dans les composants complique le SSR et l'hydratation.",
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
    "question": "Que le titre svelte:head apporte-t-il à l'accessibilité de la navigation côté client ?",
    "options": [
      "Rien du tout",
      "SvelteKit utilise le nouveau titre dans son annonce de zone live après la navigation",
      "Il devient le paramètre de route",
      "Il remplace le h1 dans le DOM"
    ],
    "correctIndex": 1,
    "explanation": "Après la navigation, SvelteKit annonce la nouvelle page à l'aide de son titre dans une zone live politaire. L'élément title reste dans le head du document plutôt que de remplacer les titres.",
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
    "question": "Qu'est-ce qui est journalisé lorsque ce composant est détruit après son montage ?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => {\n    console.log(\"up\");\n    return () => console.log(\"down\");\n  });\n</script>\n<p>Panel</p>\n```",
    "options": [
      "up au montage, puis down à la destruction",
      "down au montage, puis up à la destruction",
      "up seulement, le nettoyage ne s'exécute jamais",
      "Rien côté client"
    ],
    "correctIndex": 0,
    "explanation": "onMount journalise up après le montage du composant dans le navigateur. Son nettoyage retourné est le démontage : down se journalise donc lorsque le composant est détruit.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Que le gestionnaire journalise-t-il après await tick() ?\n\n```\n<script>\n  import { tick } from \"svelte\";\n  let label = $state(\"old\");\n  async function change() {\n    label = \"new\";\n    await tick();\n    console.log(document.querySelector(\"p\").textContent);\n  }\n</script>\n<button onclick={change}>Change</button>\n<p>{label}</p>\n```",
    "options": [
      "old",
      "new",
      "undefined",
      "label"
    ],
    "correctIndex": 1,
    "explanation": "Assigner label planifie une mise à jour du DOM, et attendre tick attend leur application. La lecture du DOM ensuite voit donc new.",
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
    "question": "Quelle valeur l'action journalise-t-elle initialement et après le changement du paramètre ?\n\n```\n<script>\n  function paint(node, colour) {\n    console.log(\"set \" + colour);\n    return { update(next) { console.log(\"set \" + next); } };\n  }\n  let colour = $state(\"red\");\n</script>\n<div use:paint={colour}></div>\n<button onclick={() => colour = \"blue\"}>Paint blue</button>\n```",
    "options": [
      "set red à la configuration, puis set blue depuis update après le clic",
      "set blue à la configuration seulement",
      "set red deux fois sans update",
      "Rien, les actions ne reçoivent pas de mises à jour"
    ],
    "correctIndex": 0,
    "explanation": "La configuration reçoit le paramètre initial red. Lorsque colour passe à blue, Svelte appelle la méthode update retournée avec le nouveau paramètre.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "state-runes"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Que cette transition personnalisée retourne-t-elle pour chaque image d'animation via css ?\n\n```\n<script>\n  function widen(node, { duration = 200 }) {\n    return { duration, css: (t) => `opacity: ${t}` };\n  }\n  let show = $state(false);\n</script>\n<button onclick={() => show = !show}>Toggle</button>\n{#if show}<p transition:widen>Card</p>{/if}\n```",
    "options": [
      "Une largeur de 0 à la largeur du nœud",
      "L'opacité interpolée de 0 à 1 au fur et à mesure de la transition",
      "La couleur du rouge au bleu",
      "Aucun changement visuel"
    ],
    "correctIndex": 1,
    "explanation": "Le callback css est appelé avec la progression t sur la durée. Retourner opacity: t fait apparaître l'élément en fondu à l'entrée et inverse le sens à la sortie pour une transition bidirectionnelle.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Dans quelle direction le panneau entre-t-il lorsqu'il s'affiche ?\n\n```\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly={{ x: 120, duration: 400 }}>Panel</p>{/if}\n```",
    "options": [
      "Il vole depuis la droite de 120px",
      "Il vole depuis le haut",
      "Il rétrécit seulement",
      "Il ne bouge pas"
    ],
    "correctIndex": 0,
    "explanation": "fly avec un décalage x positif démarre l'élément décalé vers la droite et l'anime vers sa position naturelle. La directive in: limite ce mouvement à l'entrée.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Que se passe-t-il uniquement au départ dans ce balisage ?\n\n```\n<script>\n  import { scale } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<div out:scale>Dialog</div>{/if}\n```",
    "options": [
      "Le div se scale à l'entrée lorsqu'il est créé",
      "Le div apparaît instantanément et se rétrécit à son retrait",
      "Le div glisse pendant sa visibilité",
      "Rien ne s'anime"
    ],
    "correctIndex": 1,
    "explanation": "out:scale sélectionne uniquement l'animation de sortie. L'entrée n'a aucune directive de transition : l'élément apparaît donc immédiatement et s'anime à sa destruction.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Que ceci rend-il lorsque kind vaut \"header\" ?\n\n```\n<script>\n  let kind = $state(\"header\");\n</script>\n<svelte:element this={kind} class=\"title\">Report</svelte:element>\n```",
    "options": [
      "Une balise littérale <svelte:element>",
      "Un élément h1",
      "Un élément header contenant Report",
      "Un composant nommé Report"
    ],
    "correctIndex": 2,
    "explanation": "svelte:element crée la balise DOM nommée par la variable this. Avec kind fixé à header, l'élément rendu est un header contenant le texte.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Qu'est-ce qui se rend lorsqu'on clique sur toggle ?\n\n```\n<script>\n  import Editor from \"./Editor.svelte\";\n  import Viewer from \"./Viewer.svelte\";\n  let editing = $state(false);\n  const Current = $derived(editing ? Editor : Viewer);\n</script>\n<button onclick={() => editing = true}>Edit</button>\n<Current text=\"Draft\" />\n```",
    "options": [
      "Viewer devient Editor en recréant le composant à la même position",
      "Les deux composants se rendent ensemble",
      "Une erreur de compilation parce que les composants ne peuvent pas être des variables",
      "Seul le texte du bouton change"
    ],
    "correctIndex": 0,
    "explanation": "En mode runes, un composant est une valeur, sélectionnée ici par une variable dérivée. Changer editing échange la valeur du composant et Svelte rend Editor au lieu de Viewer.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "derived-runes"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Quelles valeurs de nœud ce composant hérité transmet-il pour <List title=\"Games\" /> ?\n<!-- List.svelte -->\n\n```\n<script>\n  export let title;\n</script>\n<Panel {...$$props} />\n<!-- Panel rend title dans un h2 -->\n```",
    "options": [
      "Uniquement title, parce que $$props inclut les props déclarées",
      "Aucune prop, $$props est vide dans les composants enfants",
      "Un store contenant title",
      "Uniquement le balisage children"
    ],
    "correctIndex": 0,
    "explanation": "$$props contient toutes les props passées au composant hérité, y compris sa prop title déclarée ici. Le propager transmet donc title à Panel.",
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
    "question": "Que svelte-check rapporte-t-il lorsque ce parent omet la prop générique requise ?\n<!-- Picker.svelte -->\n\n```\n<script lang=\"ts\" generics=\"T\">\n  type Props = { value: T };\n  let { value }: Props = $props();\n</script>\n<p>{value}</p>\n<!-- Parent.svelte -->\n<Picker />\n```",
    "options": [
      "Aucun diagnostic, les generics rendent les props optionnelles",
      "Une erreur de type parce que value est requise par Props",
      "Un simple avertissement CSS",
      "Le parent est compilé pour utiliser Picker sans value"
    ],
    "correctIndex": 1,
    "explanation": "Le composant générique requiert toujours la prop value déclarée dans son type Props. L'omettre dans le parent est une erreur de type rapportée par svelte-check.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Que output.css.code contient-il après la compilation de ce composant ?\n\n```\nimport { compile } from \"svelte/compiler\";\nconst output = compile(\"<p class=note>Hi</p><style>.note { color: red; }</style>\");\n```",
    "options": [
      "Un CSS vide parce que Svelte jette les styles",
      "Un CSS scopé pour la règle note",
      "Un lien vers un fichier de feuille de style externe",
      "Uniquement le titre HTML"
    ],
    "correctIndex": 1,
    "explanation": "Le résultat de compilation expose le JavaScript et le CSS générés. Les styles du composant sont émis en CSS scopé dans la sortie css plutôt que jetés.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "styling"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Quelle incohérence l'hydratation peut-elle rapporter pour ce composant ?\n\n```\n<script>\n  let stamp = Date.now();\n</script>\n<p>{stamp}</p>\n```",
    "options": [
      "L'horodatage serveur et l'horodatage client ultérieur peuvent différer pour le rendu initial",
      "Rien, Date.now est gelé pendant l'hydratation",
      "Le paragraphe est retiré côté serveur",
      "Une action de formulaire s'exécute"
    ],
    "correctIndex": 0,
    "explanation": "Le serveur évalue Date.now pendant le SSR et le client l'évalue à nouveau pendant l'hydratation, pouvant produire un texte différent. Le balisage initial doit être déterministe pour éviter un mismatch.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "reactivity"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Quel est l'endroit sûr, réservé au navigateur, pour cet accès à window ?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let width = $state(0);\n  onMount(() => { width = window.innerWidth; });\n</script>\n<p>{width}</p>\n```",
    "options": [
      "Au premier niveau de tout composant rendu côté serveur",
      "Dans onMount, qui ne s'exécute que dans le navigateur après le montage",
      "Dans une règle CSS",
      "Dans setContext pendant le SSR"
    ],
    "correctIndex": 1,
    "explanation": "onMount ne s'exécute pas pendant le rendu côté serveur : window y existe donc. La valeur serveur initiale reste 0 jusqu'à ce que le navigateur remplisse la largeur réelle.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Quelle réponse cet endpoint produit-il pour une requête GET ?\n\n```\n// src/routes/api/status/+server.js\nexport function GET() {\n  return Response.json({ ok: true }, { status: 201 });\n}\n```",
    "options": [
      "Une page HTML avec le statut 201",
      "Un corps JSON {\"ok\":true} avec le statut HTTP 201",
      "Une redirection vers /api/status",
      "Un résultat d'action de formulaire"
    ],
    "correctIndex": 1,
    "explanation": "Le gestionnaire GET retourne une Response dont le corps est du JSON et dont le statut est 201. Les endpoints retournent les réponses directement plutôt que de rendre des pages.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Quelle page se rend pour GET /about lorsque les deux fichiers existent ?\n\n```\n// src/routes/[slug]/+page.svelte rend \"dynamic {params}\"\n// src/routes/about/+page.svelte rend \"About page\"\n```",
    "options": [
      "La page dynamique [slug]",
      "La page statique about",
      "Les deux pages imbriquées ensemble",
      "Une erreur 404, parce que les routes entrent en conflit"
    ],
    "correctIndex": 1,
    "explanation": "Les segments statiques ont préséance sur les segments dynamiques : /about correspond donc à la route about. La route dynamique traiterait les autres chemins à un segment.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Où l'enveloppe du layout admin s'applique-t-elle dans cet arbre ?\n\n```\n// src/routes/(admin)/+layout.svelte rend une nav admin et children\n// src/routes/(admin)/settings/+page.svelte\n// src/routes/reports/+page.svelte\n```",
    "options": [
      "Uniquement à settings, parce que (admin) est omis de l'URL mais porte son sous-arbre",
      "À reports aussi parce que les layouts sont globaux",
      "À aucune page, les groupes sont ignorés",
      "Uniquement si l'URL est /admin/settings"
    ],
    "correctIndex": 0,
    "explanation": "Le dossier de groupe porte le layout sur les routes en dessous de lui tout en ne contribuant aucun segment d'URL. Settings utilise le layout admin à /settings ; reports est hors du groupe.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "component-composition"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Que se rend-il lorsque le chargement enfant du dashboard lève error(403, \"Staff only\") ?\n<!-- src/routes/dash/+error.svelte -->\n\n```\n<script>\n  import { page } from \"$app/state\";\n</script>\n<h1>{page.status}: {page.error.message}</h1>\n<!-- le load +page.server.js de src/routes/dash/ lève l'erreur 403 ci-dessus -->\n```",
    "options": [
      "La page dashboard normale avec un titre vide",
      "La frontière d'erreur dash affichant 403 et Staff only",
      "Une page blanche en production",
      "Uniquement le layout racine, sans UI d'erreur nulle part"
    ],
    "correctIndex": 1,
    "explanation": "La frontière +error la plus proche pour le sous-arbre dash attrape l'erreur levée. Son état page expose le statut 403 et le message fourni.",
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
    "question": "Quelle valeur est disponible depuis le load universel à /books/dune ?\n\n```\n// src/routes/books/[title]/+page.js\nexport const load = async ({ params, fetch }) => {\n  const res = await fetch(\"/api/book/\" + params.title);\n  return { book: await res.json() };\n};\n// Supposons que l'API retourne { name: \"Dune\" }\n```",
    "options": [
      "page.params seulement, les données du load sont perdues",
      "data.book.name vaut Dune dans +page.svelte",
      "Un 500 parce que fetch ne peut pas s'exécuter dans un load universel",
      "L'objet Response brut comme data.book"
    ],
    "correctIndex": 1,
    "explanation": "Le load universel reçoit params et un helper fetch SvelteKit. Il attend le JSON et le retourne : le composant de page correspondant reçoit donc data.book.name.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Qu'est-ce qui s'exécute à nouveau après que l'action de formulaire appelle invalidate(\"app:cart\") ?\n\n```\n// le load +page.js appelle depends(\"app:cart\") et retourne le nombre du panier\n// l'action par défaut +page.server.js modifie le panier et appelle invalidate(\"app:cart\")\n```",
    "options": [
      "Uniquement l'action elle-même",
      "Le chargement de page dépendant de app:cart, rafraîchissant le nombre",
      "Le serveur dev Vite redémarre",
      "Tout le CSS est recompilé"
    ],
    "correctIndex": 1,
    "explanation": "depends a enregistré le load sous app:cart : invalidate cible donc et réexécute ce load. L'infrastructure sans rapport telle que le serveur dev n'est pas affectée.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Que la page journalise-t-elle en premier lorsque ce load en streaming s'exécute ?\n\n```\n// +page.server.js\nexport const load = () => {\n  console.log(\"load start\");\n  return { later: Promise.resolve(\"ready\") };\n};\n// +page.svelte utilise {#await data.later}Loading{:then value}{value}{/await}\n```",
    "options": [
      "ready avant load start",
      "load start, puis la branche pending jusqu'à la résolution de la promesse",
      "Un 500 parce que les promesses de load ne peuvent pas diffuser",
      "Loading indéfiniment, parce que les promesses sont jetées"
    ],
    "correctIndex": 1,
    "explanation": "La fonction load démarre de façon synchrone, journalise, et retourne une promesse en attente comme donnée. Le SSR peut diffuser d'abord la branche pending et appliquer ensuite la valeur résolue.",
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
    "question": "Que Card rend-il lorsque le parent ne passe aucun children ?\n<!-- Card.svelte (hérité) -->\n\n```\n<p><slot>Empty tray</slot></p>\n<!-- Utilisation par le parent : <Card /> -->\n```",
    "options": [
      "Son paragraphe englobant est omis",
      "Une erreur de compilation pour les children manquants",
      "Le texte du nom de fichier de Card",
      "Le contenu de repli du slot \"Empty tray\""
    ],
    "correctIndex": 3,
    "explanation": "Dans un composant hérité, le contenu écrit dans un élément slot est un contenu de repli. Il se rend lorsque le parent ne fournit aucun children pour ce slot.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Quelle est la valeur du paragraphe après deux soumissions de ce formulaire ?\n\n```\n<script>\n  let saves = 0;\n  function save() { saves++; }\n</script>\n<form on:submit|preventDefault|once={save}><button>Save</button></form>\n<p>{saves}</p>\n```",
    "options": [
      "2, parce que les deux soumissions exécutent le gestionnaire",
      "1, et les deux soumissions rechargent la page",
      "2, avec le rechargement empêché les deux fois",
      "1, avec le rechargement empêché lors de la soumission traitée"
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur once retire l'écouteur après le premier appel : saves ne s'incrémente donc qu'une fois. preventDefault arrête le rechargement pour cette soumission traitée.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "forms"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Que devient l'intervalle après que le seul abonné se désabonne ?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  export const clock = readable(\"start\", (set) => {\n    const id = setInterval(() => set(\"tick\"), 1000);\n    return () => clearInterval(id);\n  });\n  const off = clock.subscribe(() => {});\n  off();\n</script>\n```",
    "options": [
      "Il continue indéfiniment parce que la fonction retournée est ignorée",
      "set lève une erreur parce qu'un store readable n'a pas de setter interne",
      "L'intervalle est effacé par la fonction stop retournée : aucun tick ultérieur n'est envoyé",
      "Un nouvel abonné est créé automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "La fonction retournée depuis le callback start est la fonction stop. Svelte l'appelle lorsque le dernier abonné part, ce qui efface ici l'intervalle.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Dans un test @testing-library/svelte, que le paragraphe montre-t-il après le clic attendu ?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Bump</button>\n<p>{count}</p>\n<!-- test : render(Counter); await userEvent.click(screen.getByRole(\"button\", { name: \"Bump\" })) -->\n```",
    "options": [
      "0, parce que les gestionnaires de clic ne s'exécutent pas dans les tests jsdom",
      "Une erreur de requête, parce que les boutons ne peuvent pas être cliqués par rôle",
      "2, parce que render clique le bouton une fois pendant la configuration",
      "1, parce que le clic attendu exécute le gestionnaire et applique la mise à jour"
    ],
    "correctIndex": 3,
    "explanation": "Le clic userEvent émet le clic du bouton et la bibliothèque de test attend le tick résultant avant de rendre le contrôle. L'état count passe donc à 1.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Quelle sortie de développement cette balise ajoute-t-elle lorsque l'application tourne en mode dev ?\n\n```\n<script>\n  let count = $state(1);\n</script>\n{@debug count}\n<button onclick={() => count++}>Plus</button>\n```",
    "options": [
      "Elle rend count comme un paragraphe supplémentaire dans la page",
      "Elle téléverse count vers un endpoint d'analytique de production",
      "Elle permet aux devtools du navigateur d'inspecter les mises à jour de count via la console et l'outillage des composants",
      "Elle met l'exécution en pause comme une instruction debugger à chaque rendu"
    ],
    "correctIndex": 2,
    "explanation": "{@debug} est une aide au développement qui rapporte les valeurs énumérées aux devtools du navigateur lorsqu'elles changent. Elle ne rend aucun balisage visible et ne met pas l'exécution en pause.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "state-runes"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Que le paragraphe montre-t-il après l'exécution de cette mise à jour ?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const score = writable(2);\n  score.update((n) => n * 3);\n</script>\n<p>{$score}</p>\n```",
    "options": [
      "2, parce que update ignore le résultat de son callback",
      "undefined, parce que update ne retourne aucune valeur à afficher",
      "3, parce que le callback remplace directement la valeur stockée",
      "6, parce que update passe le 2 actuel au callback et stocke le 6 retourné"
    ],
    "correctIndex": 3,
    "explanation": "writable.update appelle le callback avec la valeur actuelle et stocke ce qu'il retourne. Multiplier 2 par 3 laisse 6 dans le store.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Quel total le paragraphe montre-t-il ?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(2);\n  const b = writable(3);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n</script>\n<p>{$total}</p>\n```",
    "options": [
      "La chaîne \"23\", parce que les valeurs du tableau sont concaténées",
      "undefined, parce que la forme tableau requiert un callback objet",
      "5, parce que les deux valeurs actuelles des stores sont passées au callback",
      "0, parce que les stores derived démarrent vides"
    ],
    "correctIndex": 2,
    "explanation": "La forme tableau de derived passe un tableau des valeurs sources au callback. Ajouter les valeurs actuelles 2 et 3 produit le total numérique 5.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Que le texte du span devient-il après le passage de label de \"Open\" à \"Close\" ?\n\n```\n<script>\n  let label = $state(\"Open\");\n  function tooltip(node, text) {\n    node.textContent = text;\n    return { update(newText) { node.textContent = newText; } };\n  }\n</script>\n<span use:tooltip={label}></span>\n<button onclick={() => label = \"Close\"}>Toggle</button>\n```",
    "options": [
      "\"Open\", parce que les paramètres d'action sont lus une seule fois",
      "Vide, parce que le span n'a pas d'enfants",
      "\"Close\" uniquement depuis le balisage des enfants du span",
      "\"Close\", parce que la méthode update de l'action reçoit le nouveau paramètre"
    ],
    "correctIndex": 3,
    "explanation": "Lorsque l'expression du paramètre change, Svelte appelle la méthode update de l'action avec la nouvelle valeur. Cette méthode écrit Close dans le textContent du nœud.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "state-runes"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Que flip fait-il pour l'élément Pen lorsque cette liste est réordonnée ?\n\n```\n<script>\n  let items = $state([\n    { id: 1, name: \"Pen\", duration: 150 },\n    { id: 2, name: \"Pad\", duration: 80 }\n  ]);\n</script>\n<button onclick={() => items.reverse()}>Reorder</button>\n<ul>{#each items as item (item.id)}<li animate:flip={{ duration: item.duration }}>{item.name}</li>{/each}</ul>\n```",
    "options": [
      "Rien, parce que flip ne s'exécute qu'au montage",
      "Il fait disparaître Pen en fondu et crée un nouveau nœud pour lui",
      "Il réordonne le tableau lui-même",
      "Il anime Pen se déplaçant vers sa nouvelle position sur 150 ms"
    ],
    "correctIndex": 3,
    "explanation": "animate:flip anime un élément avec clé existant entre ses anciennes et nouvelles positions. Le paramètre duration par élément vaut ici 150 pour Pen.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Qu'est-ce qui transforme les imports .svelte dans cette configuration Vite ordinaire ?\n\n```\n// vite.config.js\nimport { svelte } from \"@sveltejs/vite-plugin-svelte\";\nexport default { plugins: [svelte()] };\n```",
    "options": [
      "Un adaptateur SvelteKit compile les fichiers au moment du déploiement",
      "Le cœur de Vite analyse nativement les fichiers .svelte",
      "Le plugin svelte de @sveltejs/vite-plugin-svelte exécute le compilateur Svelte",
      "Le navigateur compile les composants à l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "Pour une application Vite ordinaire, @sveltejs/vite-plugin-svelte s'accroche aux transformations Vite et compile les fichiers .svelte. Les projets SvelteKit utilisent au contraire le plugin sveltekit.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Que svelte-check rapporte-t-il pour cette utilisation par le parent ?\n<!-- Child.svelte -->\n\n```\n<script generics=\"Item extends { value: number }\" lang=\"ts\">\n  type Props = { item: Item };\n  let { item }: Props = $props();\n</script>\n<p>{item.value}</p>\n<!-- Parent.svelte -->\n<Child item={{ value: \"high\" }} />\n```",
    "options": [
      "Aucun diagnostic, parce que les chaînes sont converties en nombres à l'exécution",
      "Aucun diagnostic, parce que la prop générique est optionnelle",
      "Une erreur à l'exécution uniquement dans les builds de production",
      "Une erreur de type, parce que value est une chaîne alors que la contrainte requiert un nombre"
    ],
    "correctIndex": 3,
    "explanation": "La contrainte générique requiert que Item ait une propriété value numérique. Passer une valeur chaîne viole cette contrainte : svelte-check le rapporte donc.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Que Chip affiche-t-il ?\n\n```\n// theme.js\nexport const themeKey = Symbol(\"theme\");\n<!-- Parent.svelte -->\n<script>\n  import { setContext } from \"svelte\";\n  import { themeKey } from \"./theme.js\";\n  setContext(themeKey, \"dark\");\n</script>\n<Chip />\n<!-- Chip.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  import { themeKey } from \"./theme.js\";\n  const theme = getContext(themeKey);\n</script>\n<p>{theme}</p>\n```",
    "options": [
      "undefined, parce que le contexte ne contient que des objets",
      "Une valeur Symbol rendue comme du texte",
      "\"dark\", parce que la même clé Symbol exportée retrouve la valeur de contexte du parent",
      "Une erreur de compilation, parce que les Symbols ne peuvent pas être des clés de contexte"
    ],
    "correctIndex": 2,
    "explanation": "Les deux composants importent la même instance de Symbol depuis le module partagé. getContext avec cette clé retourne la valeur définie par le parent pendant l'initialisation.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Que Layout rend-il pour cette utilisation de page ?\n<!-- Layout.svelte -->\n\n```\n<script>\n  let { header, children } = $props();\n</script>\n<header>{@render header()}</header>\n<main>{@render children()}</main>\n<!-- Utilisation par la page -->\n<Layout>{#snippet header()}<h1>Reports</h1>{/snippet}<p>Body</p></Layout>\n```",
    "options": [
      "Uniquement le paragraphe Body, parce que les snippets d'en-tête requièrent une balise slot",
      "Le h1 comme children et aucun texte Body",
      "Une erreur de compilation pour le passage implicite d'un snippet nommé",
      "Le titre Reports dans le header et Body dans l'élément main"
    ],
    "correctIndex": 3,
    "explanation": "Un snippet déclaré parmi les children est passé comme prop nommée lorsqu'il correspond à un nom de prop déstructurée. Layout rend header et children à leurs places.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé dans le paragraphe lorsque le bouton Inner est cliqué ?\n\n```\n<script>\n  let log = $state(\"\");\n</script>\n<div onclick={() => log = \"outer\"}>\n  <button onclick={(event) => { event.stopPropagation(); log = \"inner\"; }}>Inner</button>\n</div>\n<p>{log}</p>\n```",
    "options": [
      "\"outer\" seulement, parce que les gestionnaires s'exécutent du plus externe au plus interne",
      "\"inner then outer\", parce que les deux gestionnaires s'exécutent toujours",
      "Une chaîne vide, parce que stopPropagation annule le clic lui-même",
      "\"inner\" seulement, parce que stopPropagation empêche la remontée vers le gestionnaire du div"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire du bouton s'exécute en premier et appelle stopPropagation. L'événement ne remonte donc pas jusqu'au gestionnaire du div environnant, laissant log à inner.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Quelle valeur reste affichée si le seul abonné se désabonne avant l'écoulement du délai ?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const ready = readable(false, (set) => {\n    const id = setTimeout(() => set(true), 1000);\n    return () => clearTimeout(id);\n  });\n  const off = ready.subscribe(() => {});\n  off();\n</script>\n<p>{$ready}</p>\n```",
    "options": [
      "true, parce que le timeout se déclenche indépendamment des abonnés",
      "Une erreur, parce qu'un timeout readable ne peut pas être effacé",
      "false, parce que la fonction stop efface le timeout avant qu'il puisse définir true",
      "Une nouvelle valeur par défaut du prochain abonné"
    ],
    "correctIndex": 2,
    "explanation": "Désabonner le dernier abonné exécute la fonction stop retournée. clearTimeout annule le set(true) en attente : la valeur du store reste donc false.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Que le paragraphe montre-t-il après ce clic de test attendu ?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Increase</button>\n<p>{count}</p>\n<!-- test : render(Counter); const button = screen.getByRole(\"button\", { name: \"Increase\" }); await userEvent.click(button); -->\n```",
    "options": [
      "0, parce que getByRole retourne une copie qui ne peut pas être cliquée",
      "Un timeout, parce que les noms accessibles excluent le texte du bouton",
      "10, parce que userEvent clique une fois par type d'élément rendu",
      "1, parce que le gestionnaire du bouton nommé s'exécute et que le DOM s'applique avant la résolution de l'attente"
    ],
    "correctIndex": 3,
    "explanation": "getByRole trouve le bouton par son nom accessible Increase. Le cliquer incrémente l'état et le userEvent attendu laisse Svelte appliquer le nouveau texte.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Quel comportement de développement supplémentaire l'option dev active-t-elle pour ce montage ?\n\n```\nimport { mount } from \"svelte\";\nmount(Panel, { target: document.body, props: { count: 1 }, dev: true });\n<!-- Panel.svelte contient {@debug count} -->\n```",
    "options": [
      "Tous les composants sont forcés à se rendre côté serveur",
      "@debug apparaît comme du texte visible dans le corps du document",
      "Les diagnostics réservés au développement, y compris le rapport @debug, sont émis pour le composant monté",
      "Chaque composant gagne une instruction debugger de production"
    ],
    "correctIndex": 2,
    "explanation": "L'option de montage dev active le mode développement pour cet arbre de composants. La sortie réservée au développement telle que la journalisation @debug est alors produite au lieu d'être retirée.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Que vaut dataset.text après le changement de label, avant le retrait de l'élément ?\n\n```\n<script>\n  let label = $state(\"Open\");\n  function badge(node, text) {\n    node.dataset.text = text;\n    return { destroy() { console.log(\"badge gone\"); } };\n  }\n</script>\n<span use:badge={label}></span>\n<button onclick={() => label = \"Close\"}>Toggle</button>\n```",
    "options": [
      "\"Close\", parce que destroy reçoit les changements de paramètre",
      "undefined, parce que dataset est effacé à chaque changement d'état",
      "\"Close\" est rendu uniquement par les enfants du span",
      "\"Open\", parce que sans méthode update les changements ultérieurs de paramètre ne sont pas appliqués par l'action"
    ],
    "correctIndex": 3,
    "explanation": "La configuration de l'action s'exécute une fois avec le paramètre initial. Lorsque label change, Svelte cherche une méthode update, et cette action n'en définit aucune : dataset.text reste donc Open.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Que le parent rend-il depuis ce slot nommé hérité ?\n<!-- Card.svelte -->\n\n```\n<slot name=\"body\" user={{ name: \"Ada\" }}>Guest</slot>\n<!-- Parent.svelte -->\n<Card><p slot=\"body\" let:user>Hi {user.name}</p></Card>\n```",
    "options": [
      "\"Guest\", parce que les slots nommés ignorent les props de slot",
      "Un paragraphe vide, parce que user est undefined dans le parent",
      "Guest et Hi Ada ensemble",
      "\"Hi Ada\", parce que let:user reçoit l'objet prop du slot"
    ],
    "correctIndex": 3,
    "explanation": "L'élément slot passe un objet user au contenu du parent. La directive let:user lie cette prop : le paragraphe rend donc le nom fourni.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé lorsque le bouton Inner est cliqué ?\n\n```\n<script>\n  let log = \"\";\n  function inner() { log = \"inner\"; }\n  function outer() { log = \"outer\"; }\n</script>\n<div on:click={outer}>\n  <button on:click|stopPropagation={inner}>Inner</button>\n</div>\n<p>{log}</p>\n```",
    "options": [
      "\"outer\" seulement, parce que le gestionnaire du div s'exécute en premier",
      "\"inner then outer\", définissant une seule chaîne deux fois",
      "\"inner\" seulement, parce que stopPropagation empêche le clic d'atteindre le gestionnaire du div",
      "Rien, parce que stopPropagation annule aussi le gestionnaire du bouton"
    ],
    "correctIndex": 2,
    "explanation": "Le modificateur hérité stopPropagation arrête la remontée de l'événement après l'exécution du gestionnaire du bouton. Seule l'assignation interne détermine donc le paragraphe.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Que le paragraphe montre-t-il après la définition de count à 4 ?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(2);\n  const squared = derived(count, ($count) => $count * $count);\n  count.set(4);\n</script>\n<p>{$squared}</p>\n```",
    "options": [
      "2, parce que les stores derived ne capturent que la valeur initiale",
      "4, parce que la valeur source est transmise inchangée",
      "8, parce que set double les valeurs derived",
      "16, parce que le callback derived recalcule 4 fois 4"
    ],
    "correctIndex": 3,
    "explanation": "Définir count notifie le store derived, qui réexécute son callback avec 4. La valeur au carré stockée et affichée est donc 16.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Pourquoi cette configuration Vitest fonctionne-t-elle pour un test de rendu de composant ?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nexport default { plugins: [sveltekit()], test: { environment: \"jsdom\" } };\n```",
    "options": [
      "jsdom compile les fichiers .svelte en assertions de test",
      "Vitest rend les composants sans aucune implémentation du DOM",
      "L'environnement jsdom fournit les globaux document et window dont le rendu et les requêtes ont besoin",
      "Le plugin sveltekit remplace les assertions par des requêtes DOM"
    ],
    "correctIndex": 2,
    "explanation": "Le rendu de composant et les requêtes Testing Library manipulent un DOM. L'environnement de test jsdom fournit document et window afin que ces API existent pendant les tests.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Que svelte-check rapporte-t-il pour ce parent, et que se passe-t-il lors d'un clic sur le bouton ?\n<!-- Child.svelte -->\n\n```\n<script lang=\"ts\">\n  type Props = { label: string; onSave?: (id: number) => void };\n  let { label, onSave }: Props = $props();\n</script>\n<button onclick={() => onSave?.(1)}>{label}</button>\n<!-- Parent.svelte -->\n<Child label=\"Save\" />\n```",
    "options": [
      "Une erreur de type, parce que onSave est requise par Props",
      "Une erreur de type, parce que label est une prop chaîne",
      "Une erreur à l'exécution, parce qu'un callback undefined est appelé",
      "Aucun diagnostic, et le clic ne fait rien parce que le callback optionnel est undefined"
    ],
    "correctIndex": 3,
    "explanation": "Le point d'interrogation rend onSave optionnelle : l'omettre est donc valide. Le chaînage optionnel rend ensuite le gestionnaire de clic un no-op inoffensif lorsqu'aucun callback n'a été passé.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Que le compilateur rapporte-t-il pour cette liste sans clé ?\n\n```\n<script>\n  let items = $state([\"pen\", \"pad\"]);\n</script>\n<ul>{#each items as item}<li animate:flip>{item}</li>{/each}</ul>\n```",
    "options": [
      "Rien, parce que flip mesure les éléments sans clé par leur contenu texte",
      "Il retire silencieusement animate:flip et compile la liste normalement",
      "Il trie les éléments afin que flip puisse suivre les positions",
      "Une erreur indiquant que animate:flip doit se trouver sur un enfant direct d'un bloc each avec clé"
    ],
    "correctIndex": 3,
    "explanation": "flip a besoin d'une identité d'élément stable entre les rendus pour mesurer le mouvement. Svelte exige donc animate:flip dans un bloc each avec clé.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Que Leaf affiche-t-il dans cet arbre ?\n<!-- Root.svelte -->\n\n```\n<script>\n  import { setContext } from \"svelte\";\n  setContext(\"panel\", \"settings\");\n</script>\n<Middle />\n<!-- Middle.svelte rend ses children sans lire le contexte -->\n<!-- Leaf.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  const panel = getContext(\"panel\");\n</script>\n<p>{panel}</p>\n```",
    "options": [
      "undefined, parce que Middle doit transmettre le contexte manuellement",
      "Une erreur de compilation, parce que les clés chaînes ne peuvent pas franchir les composants",
      "\"settings\", parce que les descendants héritent le contexte des ancêtres",
      "Le nom du composant Middle"
    ],
    "correctIndex": 2,
    "explanation": "Le contexte s'hérite le long de l'arbre des composants, pas seulement par les enfants directs. Leaf lit donc la valeur panel définie par Root, bien que Middle ne la mentionne jamais.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Quel élément de liste cet appel de snippet rend-il ?\n\n```\n{#snippet row(item)}<li>{item}</li>{/snippet}\n<ul>{@render row(\"pen\")}</ul>\n```",
    "options": [
      "Une liste vide, parce que les snippets ne prennent aucun argument",
      "Le texte littéral row(\"pen\") dans le ul",
      "Deux éléments, un pour la définition et un pour l'appel",
      "Un seul élément li contenant pen"
    ],
    "correctIndex": 3,
    "explanation": "Appeler le snippet avec un argument lie cette valeur au paramètre item. Rendre le snippet insère un li dont le texte est pen.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Que le paragraphe montre-t-il ?\n\n```\n<script>\n  import { writable, get } from \"svelte/store\";\n  const level = writable(3);\n  level.set(7);\n  const current = get(level);\n</script>\n<p>{current}</p>\n```",
    "options": [
      "3, parce que get retourne la valeur initiale du store",
      "undefined, parce que get requiert un abonnement de composant",
      "7, parce que get lit la valeur actuelle après set",
      "Une erreur, parce que get ne fonctionne qu'avec le préfixe $"
    ],
    "correctIndex": 2,
    "explanation": "get s'abonne, capture la valeur actuelle, et se désabonne immédiatement. Après level.set(7), cette valeur actuelle est 7.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Que le modificateur nonpassive permet-il à ce gestionnaire de faire ?\n\n```\n<script>\n  function preventScroll(event) { event.preventDefault(); }\n</script>\n<div on:touchmove|nonpassive={preventScroll}>Scrollable region</div>\n```",
    "options": [
      "Il retire l'écouteur tactile après le premier toucher",
      "Il arrête la remontée de l'événement vers les parents",
      "Il convertit touchmove en événement click",
      "Il renonce au comportement d'écouteur passif par défaut afin que preventDefault puisse arrêter le défilement"
    ],
    "correctIndex": 3,
    "explanation": "Les écouteurs tactiles sont passifs par défaut pour la performance du défilement, et les écouteurs passifs ne peuvent pas appeler preventDefault. nonpassive soustrait cet écouteur afin que le gestionnaire puisse empêcher le défilement.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Que se passe-t-il dans un test qui attend screen.findByText(\"Loaded\") pour ce composant ?\n<!-- Status.svelte -->\n\n```\n<script>\n  let message = $state(\"Loading\");\n  setTimeout(() => { message = \"Loaded\"; }, 50);\n</script>\n<p>{message}</p>\n<!-- le test attend findByText(\"Loaded\") puis affirme sa présence -->\n```",
    "options": [
      "Il échoue immédiatement, parce que findByText ne vérifie qu'une fois",
      "Il retourne le paragraphe Loading comme s'il correspondait",
      "Il clique le paragraphe pour forcer l'exécution du timeout",
      "Il continue de requêter jusqu'à l'apparition de Loaded, puis se résout afin que l'assertion passe"
    ],
    "correctIndex": 3,
    "explanation": "Les requêtes findBy réessaient jusqu'à l'apparition de leur texte ou l'expiration d'un timeout. Le changement d'état à 50 ms survient d'abord : la requête attendue se résout donc avec l'élément Loaded.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Pourquoi ce composant TypeScript se compile-t-il dans une configuration Vite + Svelte ?\n\n```\n// svelte.config.js\nimport { vitePreprocess } from \"@sveltejs/vite-plugin-svelte\";\nexport default { preprocess: vitePreprocess() };\n<!-- Panel.svelte -->\n<script lang=\"ts\">\n  let { title }: { title: string } = $props();\n</script>\n<h2>{title}</h2>\n```",
    "options": [
      "Le navigateur retire les annotations TypeScript à l'exécution",
      "svelte-check remplace le compilateur pendant les builds",
      "vitePreprocess transforme le script lang=\"ts\" avant la compilation Svelte",
      "L'adaptateur SvelteKit efface les types uniquement en production"
    ],
    "correctIndex": 2,
    "explanation": "Les préprocesseurs s'exécutent avant le compilateur Svelte. vitePreprocess traite la syntaxe TypeScript dans les scripts lang=\"ts\" : le compilateur reçoit donc du JavaScript ordinaire qu'il peut traiter.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  }
];
