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
    "question": "Que journalise ce composant au montage ?\n\n```\n<script>\n  let count = $state(0);\n  $effect(() => console.log(count));\n</script>\n```",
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
    "question": "Que rend ce snippet ?\n\n```\n{#snippet greeting(name)}\n  <p>Hi {name}</p>\n{/snippet}\n{@render greeting(\"Ada\")}\n```",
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
    "question": "Que journalise ce composant à la destruction ?\n\n```\n<script>\n  import { onDestroy } from \"svelte\";\n  onDestroy(() => console.log(\"bye\"));\n</script>\n```",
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
    "question": "```\nimport heavy from \"./heavy.js\";\n// heavy is only used inside an if block\n```\n\n// Qu'est-ce qui améliore la taille du bundle initial ?",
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
    "question": "Que se passe-t-il au moment du build ?\n\n```\n// +layout.js\nexport const prerender = true;\n// adapter-static is configured\n```",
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
    "question": "Quel titre Wrap rend-il pour <Wrap title=\"Reports\" page={2} /> ?\n<!-- Wrap.svelte -->\n\n```\n<script>\n  let { title, ...rest } = $props();\n</script>\n<Panel {...rest} />\n<!-- Panel renders its page prop in an h2 and title is not passed to it -->\n```",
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
    "question": "Que devient le count local lorsque key passe de 1 à 2 ?\n\n```\n<script>\n  let key = $state(1);\n</script>\n<button onclick={() => key = 2}>Change key</button>\n{#key key}\n  <Counter />\n{/key}\n<!-- Counter has its own local count state starting at 0 -->\n```",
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
    "question": "Que la page reçoit-elle comme data lorsque les chargements du layout et de la page retournent tous deux des valeurs ?\n\n```\n// src/routes/+layout.server.js\nexport const load = () => ({ user: \"Ada\" });\n// src/routes/account/+page.server.js\nexport const load = ({ parent }) => parent().then(({ user }) => ({ greeting: \"Hi \" + user }));\n// +page.svelte renders data.user and data.greeting\n```",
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
    "question": "Que la page montre-t-elle après la soumission de cette action avec un nom vide ?\n<!-- +page.svelte -->\n\n```\n<script>\n  let { form } = $props();\n</script>\n<form method=\"POST\"><input name=\"name\" /><button>Join</button></form>\n{#if form?.error}<p>{form.error}</p>{/if}\n<!-- +page.server.js action returns fail(400, { error: \"Name required\" }) for an empty name -->\n```",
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
    "question": "Que un test doit-il faire après l'invocation synchrone de ce gestionnaire de clic à l'aide de l'API de bas niveau mount, avant d'affirmer le nouveau texte ?\n\n```\nimport { mount, flushSync } from \"svelte\";\nconst app = mount(Counter, { target: document.body });\ndocument.querySelector(\"button\").click();\n// assertion about the updated count goes here\n```",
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
    "question": "Quelles valeurs de nœud ce composant hérité transmet-il pour <List title=\"Games\" /> ?\n<!-- List.svelte -->\n\n```\n<script>\n  export let title;\n</script>\n<Panel {...$$props} />\n<!-- Panel renders title in an h2 -->\n```",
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
    "question": "Quelle page se rend pour GET /about lorsque les deux fichiers existent ?\n\n```\n// src/routes/[slug]/+page.svelte renders \"dynamic {params}\"\n// src/routes/about/+page.svelte renders \"About page\"\n```",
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
    "question": "Où l'enveloppe du layout admin s'applique-t-elle dans cet arbre ?\n\n```\n// src/routes/(admin)/+layout.svelte renders an admin nav and children\n// src/routes/(admin)/settings/+page.svelte\n// src/routes/reports/+page.svelte\n```",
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
    "question": "Que se rend-il lorsque le chargement enfant du dashboard lève error(403, \"Staff only\") ?\n<!-- src/routes/dash/+error.svelte -->\n\n```\n<script>\n  import { page } from \"$app/state\";\n</script>\n<h1>{page.status}: {page.error.message}</h1>\n<!-- src/routes/dash/+page.server.js load throws the 403 error above -->\n```",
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
    "question": "Quelle valeur est disponible depuis le load universel à /books/dune ?\n\n```\n// src/routes/books/[title]/+page.js\nexport const load = async ({ params, fetch }) => {\n  const res = await fetch(\"/api/book/\" + params.title);\n  return { book: await res.json() };\n};\n// Assume the API returns { name: \"Dune\" }\n```",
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
    "question": "Qu'est-ce qui s'exécute à nouveau après que l'action de formulaire appelle invalidate(\"app:cart\") ?\n\n```\n// +page.js load calls depends(\"app:cart\") and returns the cart count\n// +page.server.js default action mutates the cart and calls invalidate(\"app:cart\")\n```",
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
    "question": "Que la page journalise-t-elle en premier lorsque ce load en streaming s'exécute ?\n\n```\n// +page.server.js\nexport const load = () => {\n  console.log(\"load start\");\n  return { later: Promise.resolve(\"ready\") };\n};\n// +page.svelte uses {#await data.later}Loading{:then value}{value}{/await}\n```",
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
    "question": "Que Card rend-il lorsque le parent ne passe aucun children ?\n<!-- Card.svelte (hérité) -->\n\n```\n<p><slot>Empty tray</slot></p>\n<!-- Parent usage: <Card /> -->\n```",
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
    "question": "Dans un test @testing-library/svelte, que le paragraphe montre-t-il après le clic attendu ?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Bump</button>\n<p>{count}</p>\n<!-- test: render(Counter); await userEvent.click(screen.getByRole(\"button\", { name: \"Bump\" })) -->\n```",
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
    "question": "Que Layout rend-il pour cette utilisation de page ?\n<!-- Layout.svelte -->\n\n```\n<script>\n  let { header, children } = $props();\n</script>\n<header>{@render header()}</header>\n<main>{@render children()}</main>\n<!-- Page usage -->\n<Layout>{#snippet header()}<h1>Reports</h1>{/snippet}<p>Body</p></Layout>\n```",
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
    "question": "Que le paragraphe montre-t-il après ce clic de test attendu ?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Increase</button>\n<p>{count}</p>\n<!-- test: render(Counter); const button = screen.getByRole(\"button\", { name: \"Increase\" }); await userEvent.click(button); -->\n```",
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
    "question": "Quel comportement de développement supplémentaire l'option dev active-t-elle pour ce montage ?\n\n```\nimport { mount } from \"svelte\";\nmount(Panel, { target: document.body, props: { count: 1 }, dev: true });\n<!-- Panel.svelte contains {@debug count} -->\n```",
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
    "question": "Que Leaf affiche-t-il dans cet arbre ?\n<!-- Root.svelte -->\n\n```\n<script>\n  import { setContext } from \"svelte\";\n  setContext(\"panel\", \"settings\");\n</script>\n<Middle />\n<!-- Middle.svelte renders its children without reading context -->\n<!-- Leaf.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  const panel = getContext(\"panel\");\n</script>\n<p>{panel}</p>\n```",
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
    "question": "Que se passe-t-il dans un test qui attend screen.findByText(\"Loaded\") pour ce composant ?\n<!-- Status.svelte -->\n\n```\n<script>\n  let message = $state(\"Loading\");\n  setTimeout(() => { message = \"Loaded\"; }, 50);\n</script>\n<p>{message}</p>\n<!-- test awaits findByText(\"Loaded\") and then asserts it is present -->\n```",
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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Pourquoi un module `.svelte.js` est-il différent d'un fichier composant `.svelte` ?",
    "options": [
      "Il contient une logique réactive partagée mais ne rend aucun balisage",
      "Il doit contenir un bloc `<style>`",
      "Il est compilé uniquement en CSS",
      "Il ne peut exporter qu'une seule constante"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers `.svelte.js` utilisent les runes dans des modules ordinaires pour un état et une logique partagés, mais n'ont pas de template, alors qu'un fichier `.svelte` définit le balisage, le script et le style d'un composant.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Qu'est-ce qui s'exécute une fois par instance de composant plutôt qu'une fois pour tout le module ?",
    "options": [
      "Le code de niveau supérieur dans un bloc `<script module>`",
      "Le code de niveau supérieur dans le bloc d'instance `<script>`",
      "Le code à l'intérieur de `<svelte:options>`",
      "Le contenu d'un bloc `<style>`"
    ],
    "correctIndex": 1,
    "explanation": "Le script d'instance s'exécute pour chaque instance de composant, tandis que le code de niveau supérieur du script de module est évalué une fois et partagé par toutes les instances.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "runes"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Quelle convention de nommage le compilateur Svelte attend-il pour un composant utilisé dans le balisage ?",
    "options": [
      "Tout en minuscules avec des tirets",
      "ALL_CAPS_SNAKE",
      "PascalCase commençant par une majuscule",
      "Un nom commençant par un chiffre"
    ],
    "correctIndex": 2,
    "explanation": "Les balises avec majuscule sont traitées comme des composants et les balises en minuscules comme des éléments HTML, ce qui permet au compilateur de distinguer `<Widget/>` de `<widget>`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "template-syntax"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Que change `<svelte:options customElement=\"my-card\"/>` pour un composant ?",
    "options": [
      "Il force uniquement le rendu côté serveur",
      "Il supprime le besoin d'un bloc script",
      "Il rend les props en lecture seule",
      "Il transforme le composant en élément personnalisé conforme aux standards"
    ],
    "correctIndex": 3,
    "explanation": "L'option enregistre le composant comme Web Component sous le nom de balise donné, reliant les props et les attributs au cycle de vie des éléments personnalisés.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Un fichier `.svelte` peut-il contenir à la fois un bloc `<script module>` et un bloc `<script>` ?",
    "options": [
      "Oui, mais le bloc de module doit venir en premier",
      "Non, le compilateur rejette deux blocs script",
      "Oui, dans n'importe quel ordre",
      "Uniquement si le composant a des props"
    ],
    "correctIndex": 0,
    "explanation": "Un fichier peut contenir un script de module et un script d'instance ; le script de module apparaît par convention en premier et contient le code partagé évalué une fois.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Quel est l'avantage pratique de garder un composant par fichier `.svelte` ?",
    "options": [
      "Le compilateur interdit plusieurs composants par fichier",
      "Les imports, l'outillage et la navigation dans le code associent le nom de fichier au composant sans ambiguïté",
      "Les styles sont automatiquement partagés entre fichiers",
      "Cela permet à `$state` de fonctionner"
    ],
    "correctIndex": 1,
    "explanation": "Un composant par fichier est la convention que suppose l'écosystème : les imports nomment le fichier, les éditeurs y sautent, et l'export par défaut est ce composant.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "L'ordre des blocs de niveau supérieur (script, balisage, style) dans un fichier `.svelte` compte-t-il pour le compilateur ?",
    "options": [
      "Le style doit toujours venir en premier",
      "Le script doit toujours venir en dernier",
      "Les blocs peuvent apparaître dans n'importe quel ordre",
      "Le balisage doit précéder le script"
    ],
    "correctIndex": 2,
    "explanation": "Le compilateur analyse les régions de niveau supérieur reconnues quel que soit leur ordre ; l'ordre script-balisage-style n'est qu'une convention de lisibilité.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Que devient le code de niveau supérieur du script d'instance lorsque le même composant est monté deux fois ?",
    "options": [
      "Il s'exécute une fois et les deux instances partagent ses variables",
      "Il ne s'exécute jamais dans le navigateur",
      "Il ne s'exécute que pour la première instance",
      "Il s'exécute une fois par instance, chacune reçoit donc sa propre copie des variables locales"
    ],
    "correctIndex": 3,
    "explanation": "Chaque instance exécute le script d'instance indépendamment, ce qui explique pourquoi les `$state` locaux et les variables ne sont pas partagés entre deux montages du même composant.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Quelle forme de fichier n'exécute aucun balisage mais peut contenir un `$state` partagé entre composants ?",
    "options": [
      "Les modules réactifs `.svelte.ts`",
      "Les fichiers `.css` avec `@state`",
      "Les fichiers `.json` ordinaires",
      "Les fichiers `.svelte` avec un balisage vide"
    ],
    "correctIndex": 0,
    "explanation": "Un module `.svelte.ts` (ou `.svelte.js`) peut déclarer un `$state` consommé par les composants, car les runes sont activées par l'extension de fichier reconnue par le compilateur et le plugin.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Pourquoi un composant ne peut-il pas lire directement une variable locale interne d'un autre composant ?",
    "options": [
      "Le compilateur supprime tous les noms de variables",
      "Les variables locales sont privées à une instance ; seules les props, les liaisons et le contexte exposent des données",
      "Seules les variables `$state` peuvent être lues de l'extérieur",
      "Les lectures entre composants requièrent un store"
    ],
    "correctIndex": 1,
    "explanation": "L'encapsulation limite l'accès à ce qu'un composant expose via `$props`, les props liables, les getters et le contexte ; les autres variables locales restent privées à l'instance.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Que fait `{@html raw}` dans le balisage Svelte ?",
    "options": [
      "Il échappe sa valeur en texte brut",
      "Il retire toutes les balises de la valeur",
      "Il insère la valeur comme du HTML non échappé",
      "Il rend la valeur uniquement côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "`{@html}` injecte du balisage dans le DOM sans échappement, il ne doit donc recevoir que du HTML de confiance et assaini, car un script ou un gestionnaire injecté s'exécuterait.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Dans quoi `{@const x = ...}` peut-il apparaître ?",
    "options": [
      "Uniquement dans un `<script>` de niveau supérieur",
      "Directement sous un élément racine de composant",
      "Dans une valeur d'attribut",
      "Dans `{#if}`, `{#each}`, `{#snippet}` et les blocs similaires"
    ],
    "correctIndex": 3,
    "explanation": "`{@const}` déclare une constante limitée au bloc et n'est autorisé que dans les blocs qui introduisent une portée, tels que les branches if/each et les snippets.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Comment écrit-on les commentaires HTML dans le balisage Svelte sans perturber l'analyseur ?",
    "options": [
      "Avec `<!-- ... -->` ordinaires, que le compilateur supprime par défaut",
      "Avec `{/* ... */}` dans le texte",
      "Uniquement dans `<script>`",
      "Avec des blocs `{#comment}`"
    ],
    "correctIndex": 0,
    "explanation": "Les commentaires HTML standards sont reconnus par l'analyseur et retirés du résultat sauf s'ils sont préservés ; ils sont donc sûrs partout où le balisage est autorisé.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Que fait la balise d'expression `{expr}` lorsque `expr` vaut `null` ou `undefined` ?",
    "options": [
      "Elle lève une erreur de compilation",
      "Elle ne rend rien pour ce nœud",
      "Elle rend le texte littéral 'null'",
      "Elle rend 'undefined'"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs nullish produisent un nœud texte vide, de sorte que les valeurs optionnelles peuvent être interpolées sans protéger chaque occurrence.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Pourquoi un `{` littéral dans le texte doit-il s'écrire différemment dans le balisage Svelte ?",
    "options": [
      "Les accolades ne sont valides que dans `<style>`",
      "L'analyseur traite `{` comme l'ouverture d'un commentaire",
      "`{` commence une balise d'expression, il doit donc être échappé en `{'{'}`",
      "Les accolades littérales requièrent `{@html}`"
    ],
    "correctIndex": 2,
    "explanation": "L'accolade ouvrante commence une expression, un `{` littéral s'écrit donc sous forme d'expression telle que `{'{'}` (ou via une entité HTML).",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Quelle balise spéciale insère du contenu dans le `<head>` du document depuis un composant ?",
    "options": [
      "`<meta>` à la racine du composant",
      "`{@head}`",
      "`<head>`",
      "`<svelte:head>`"
    ],
    "correctIndex": 3,
    "explanation": "`<svelte:head>` est relevé par le compilateur dans le head du document, ce qui permet à un composant de contribuer des balises title/meta où qu'il soit monté.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Que fait `{@debug a, b}` à l'exécution ?",
    "options": [
      "Il journalise les valeurs à chaque mise à jour du composant",
      "Il supprime les variables listées",
      "Il les affiche uniquement pendant la compilation",
      "Il lève une erreur si l'une des valeurs est undefined"
    ],
    "correctIndex": 0,
    "explanation": "`{@debug}` est un outil de développement qui journalise les valeurs nommées dans la console lors des mises à jour ; il est supprimé dans les builds de production.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "devtools"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Quelle forme d'attribut propage toutes les props restantes sur un élément ou un composant ?",
    "options": [
      "`{@rest}`",
      "`{...rest}`",
      "`...attrs` sans accolades",
      "`bind:rest`"
    ],
    "correctIndex": 1,
    "explanation": "La syntaxe de propagation `{...obj}` applique chaque propriété énumérable de l'objet comme attribut ou prop, ce qui permet de transmettre les props plus loin.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "props"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "En quoi `class:active={isOn}` diffère-t-il d'un attribut `class` ordinaire ?",
    "options": [
      "Il ne fonctionne que sur les éléments `<button>`",
      "Il ajoute `active` définitivement après le premier rendu",
      "Il bascule la classe `active` selon la valeur booléenne",
      "Il définit `className` au lieu de `class`"
    ],
    "correctIndex": 2,
    "explanation": "La directive `class:` applique conditionnellement ce nom de classe, en le fusionnant avec tout attribut `class` statique du même élément.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "styling"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "À quoi sert `<svelte:element this={tag}>` ?",
    "options": [
      "À déclarer un composant web",
      "À masquer du balisage conditionnel",
      "À enregistrer un élément personnalisé auprès du navigateur",
      "À rendre un élément dynamique dont le nom de balise est choisi à l'exécution"
    ],
    "correctIndex": 3,
    "explanation": "`<svelte:element>` crée la balise vers laquelle `this` se résout, ce qui permet des types d'éléments pilotés par les données que le compilateur ne pouvait pas connaître statiquement.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Dans Svelte 5, quel mécanisme rend un `let` ordinaire réactif sans rune ?",
    "options": [
      "Aucun — un `let` de niveau supérieur ordinaire n'est pas réactif ; utilisez `$state`",
      "`let` est automatiquement réactif dans le balisage",
      "Préfixez la variable avec `$`",
      "Enveloppez-la dans `$derived`"
    ],
    "correctIndex": 0,
    "explanation": "La réactivité en mode runes vient de `$state`/`$props`/`$derived` ; un `let` ordinaire n'est qu'une variable normale que le compilateur n'instrumente pas.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "runes"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Qu'est-ce que la réactivité fine dans Svelte 5 ?",
    "options": [
      "Re-rendre tout le composant à chaque changement",
      "Ne mettre à jour que les effets du DOM qui ont lu la valeur modifiée",
      "Réexécuter le script d'instance à chaque changement",
      "Regrouper tous les changements par seconde"
    ],
    "correctIndex": 1,
    "explanation": "Les effets suivent exactement les signaux qu'ils lisent, de sorte que changer une valeur réexécute seulement les effets (et mises à jour du DOM) qui en dépendaient — sans diff du DOM virtuel de tout l'arbre.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Quand une valeur `$derived` est-elle recalculée après le changement d'une dépendance ?",
    "options": [
      "Immédiatement au moment de l'assignation",
      "Uniquement à la prochaine interaction de l'utilisateur",
      "Paresseusement, lorsqu'on la lit (ou qu'un effet qui en dépend s'exécute)",
      "Uniquement lorsque le composant est remonté"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs `$derived` sont paresseuses et fondées sur la lecture : elles sont marquées sales au changement de dépendance et recalculées à la lecture, ce qui évite un travail inutile pour les valeurs non lues.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Que fait `untrack()` à l'intérieur d'un effet ?",
    "options": [
      "Il empêche l'effet de jamais s'exécuter à nouveau",
      "Il désabonne tous les autres effets",
      "Il supprime le signal suivi",
      "Il lit l'état sans créer de dépendance pour cette lecture"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` exécute son callback avec le suivi de dépendances en pause, de sorte que les valeurs lues à l'intérieur sont vues mais ne déclenchent pas de réexécution lorsqu'elles changent.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Quel énoncé décrit le mieux la réactivité fondée sur les signaux ?",
    "options": [
      "Les lectures enregistrent des dépendances et les écritures notifient les dépendants, formant un graphe",
      "L'état vit dans un store central et les composants s'abonnent manuellement",
      "Le DOM est comparé à un arbre virtuel à chaque changement",
      "Seuls les effets peuvent lire l'état"
    ],
    "correctIndex": 0,
    "explanation": "Les signaux sont des primitives où les lectures pendant l'exécution d'un effet ou d'un dérivé sont suivies et où les écritures marquent les dépendants comme sales, donnant des mises à jour précises sans abonnements manuels.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "runes"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Pourquoi un objet `$state` peut-il être muté en profondeur tout en mettant à jour l'UI ?",
    "options": [
      "Le compilateur réécrit chaque accès à une propriété en setter",
      "`$state` enveloppe les objets dans un proxy réactif qui suit lectures et écritures",
      "Le balisage relit l'objet à chaque frappe au clavier globalement",
      "La mutation déclenche un rechargement complet de la page"
    ],
    "correctIndex": 1,
    "explanation": "`$state` met les objets et tableaux sous proxy afin que les lectures de propriétés soient suivies et que les écritures notifient les dépendants, permettant des mises à jour imbriquées granulaires.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Que se passe-t-il si un effet lit un signal hors de tout contexte de suivi ?",
    "options": [
      "Cela crée un abonnement implicite",
      "Cela lève une erreur",
      "Rien n'est suivi — les lectures hors effets ou dérivés ne créent pas d'abonnement",
      "Cela abonne le composant ancêtre le plus proche"
    ],
    "correctIndex": 2,
    "explanation": "Le suivi de dépendances n'a lieu que pendant l'exécution d'un effet ou d'un dérivé ; les lectures ordinaires dans les gestionnaires d'événements ou le code de niveau supérieur observent la valeur actuelle sans s'abonner.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Quel mécanisme hérité coexiste avec les runes dans Svelte 5 pour les anciens composants ?",
    "options": [
      "Uniquement les actions `use:`",
      "Les macros à la compilation",
      "Le bloc `each`",
      "Le libellé réactif `$:` et les stores"
    ],
    "correctIndex": 3,
    "explanation": "Svelte 5 prend encore en charge la réactivité héritée (instructions `$:` et stores) dans les composants qui n'utilisent pas les runes, facilitant une migration progressive.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Que change `flushSync()` de `svelte` aux mises à jour ?",
    "options": [
      "Il force les effets et mises à jour du DOM en attente à s'exécuter de façon synchrone avant le retour",
      "Il désactive définitivement la réactivité",
      "Il vide le système de fichiers",
      "Il trie les changements d'état en attente"
    ],
    "correctIndex": 0,
    "explanation": "`flushSync` exécute immédiatement les effets planifiés, ce qui est utile lorsqu'un code doit lire le DOM mis à jour juste après un changement d'état.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Pourquoi lire le même `$derived` deux fois dans un même effet peut-il être peu coûteux ?",
    "options": [
      "Les effets mémoïsent automatiquement toutes les lectures",
      "Les valeurs dérivées sont mises en cache jusqu'au changement d'une dépendance",
      "JavaScript met par défaut les résultats de fonctions en cache",
      "Le navigateur met en cache le texte du DOM"
    ],
    "correctIndex": 1,
    "explanation": "Un dérivé se calcule une fois par cycle de salissure et met le résultat en cache, de sorte que les lectures répétées dans la même mise à jour retournent la valeur mémoïsée.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Dans Svelte hérité, que garantit un libellé `$:` sur une instruction ?",
    "options": [
      "Elle s'exécute une fois au montage",
      "Elle ne s'exécute que pendant le SSR",
      "Elle se réexécute avant une mise à jour chaque fois qu'une valeur réactive référencée change",
      "Elle est supprimée en production"
    ],
    "correctIndex": 2,
    "explanation": "Les instructions réactives héritées s'exécutent avant les mises à jour lorsque leurs dépendances changent (et une fois initialement), donnant un comportement de valeur dérivée et d'effet secondaire sans les runes.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Quelle forme d'assignation faut-il pour que la réactivité héritée remarque le changement d'une variable ?",
    "options": [
      "`obj.prop = x` suffit toujours",
      "Appeler manuellement `invalidate(obj)`",
      "Le mode hérité suit les mutations via des proxies",
      "Réassigner la variable elle-même (`obj = {...obj}`) en mode hérité"
    ],
    "correctIndex": 3,
    "explanation": "La réactivité héritée repose sur l'assignation : muter une propriété sans réassigner la variable de niveau supérieur ne déclenche pas de mises à jour, contrairement aux proxies `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "state-runes"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Quel est le remplacement en Svelte 5 d'une assignation dérivée héritée `$:` ?",
    "options": [
      "`$derived`",
      "`$effect`",
      "`onMount`",
      "Un store"
    ],
    "correctIndex": 0,
    "explanation": "Les calculs purs passent à `$derived`, en réservant `$effect` aux effets secondaires, ce qui rend les dépendances explicites et évaluées paresseusement.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "derived-runes"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Quand les instructions réactives héritées s'exécutent-elles par rapport à la mise à jour du DOM ?",
    "options": [
      "Après la mise à jour du DOM",
      "Avant la mise à jour du composant, avec les dernières valeurs",
      "Uniquement au montage initial",
      "Sur un chronomètre fixe"
    ],
    "correctIndex": 1,
    "explanation": "Les instructions réactives s'exécutent avant la passe de mise à jour afin que les valeurs dérivées soient correctes lorsque le balisage et les effets les lisent — le même ordre que `$derived` préserve paresseusement.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Un bloc hérité `$:` peut-il contenir ses propres déclarations `$:` imbriquées ?",
    "options": [
      "Oui, l'imbrication est le style recommandé",
      "Seule la plus externe s'exécute",
      "Non — le libellé interne s'exécute comme une instruction réactive distincte dans la portée du composant",
      "C'est une erreur de compilation"
    ],
    "correctIndex": 2,
    "explanation": "Les libellés réactifs sont relevés dans la portée du composant : un libellé à l'intérieur d'un bloc renvoie toujours à la réactivité de niveau composant, l'imbrication ne crée donc pas de portée réactive locale.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Quel est un piège de correction courant dans les effets secondaires hérités `$:` ?",
    "options": [
      "Ils ne s'exécutent jamais sur le serveur",
      "Ils ne peuvent pas lire les props",
      "Ils s'exécutent après le démontage",
      "Ils s'exécutent aussi au rendu initial, des gardes sont donc nécessaires pour les API réservées au navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Une instruction `$:` qui touche `window` s'exécute au premier rendu (y compris en SSR), elle a donc besoin d'une garde `typeof window` ou d'une migration vers `$effect` ou les hooks de cycle de vie.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "lifecycle"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Comment le compilateur décide-t-il des variables dont dépend une instruction héritée `$:` ?",
    "options": [
      "Par les variables référencées (lues) dans l'instruction qui sont réactives",
      "Par les variables assignées à l'intérieur du bloc",
      "Par toutes les variables du composant",
      "Manuellement via un tableau de dépendances"
    ],
    "correctIndex": 0,
    "explanation": "Les variables réactives référencées deviennent les déclencheurs ; il n'y a pas de tableau de dépendances, et lire des valeurs supplémentaires dans un bloc `$:` élargit donc son ensemble de déclencheurs.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Quel est le remplacement par les runes d'une instruction héritée `$:` qui journalise chaque changement ?",
    "options": [
      "`$derived`",
      "`$effect` avec des lectures suivies",
      "`onDestroy`",
      "`$props`"
    ],
    "correctIndex": 1,
    "explanation": "La journalisation est un effet secondaire, elle appartient donc à `$effect`, qui se réexécute lorsque les valeurs lues changent et peut nettoyer entre les exécutions.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "effect-runes"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Pourquoi Svelte 5 a-t-il abandonné `$:` comme mécanisme réactif principal ?",
    "options": [
      "`$:` a été entièrement supprimé",
      "`$:` ne fonctionnait pas avec TypeScript",
      "Ses dépendances étaient implicites et son ordre pouvait surprendre, les runes explicites l'ont donc remplacé",
      "`$:` ne fonctionnait que dans SvelteKit"
    ],
    "correctIndex": 2,
    "explanation": "Les runes rendent le flux de données explicite — `$derived` pour les valeurs, `$effect` pour les effets secondaires — évitant les surprises de déclencheurs cachés des libellés réactifs hérités.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Dans une base de code mixte, qu'est-ce qui marque un composant comme utilisant la réactivité héritée ?",
    "options": [
      "L'utilisation de `<script lang=\"ts\">`",
      "L'import d'un store",
      "La présence d'un bloc `<style>`",
      "L'absence de runes — la sémantique ordinaire `let`/`export let` s'applique"
    ],
    "correctIndex": 3,
    "explanation": "Un composant est en mode hérité sauf s'il utilise des runes ; `let`, `export let` et `$:` ordinaires prennent alors l'ancienne sémantique fondée sur l'assignation.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Que retourne `$props()` dans Svelte 5 ?",
    "options": [
      "Un objet des props passées au composant, réactif via ses getters",
      "Le nœud DOM du composant",
      "Une copie figée au montage",
      "Uniquement les props de callback"
    ],
    "correctIndex": 0,
    "explanation": "`$props()` expose toutes les props passées via des accesseurs réactifs, de sorte que les valeurs déstructurées restent vivantes tandis que le reste figé capture celles qui ne sont pas déstructurées.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Quand une prop est-elle « bindable » dans Svelte 5 ?",
    "options": [
      "Lorsqu'elle reçoit une valeur par défaut",
      "Lorsqu'elle est déclarée avec `$bindable()` dans `$props()`",
      "Lorsqu'il s'agit d'un callback",
      "Lorsqu'elle est passée avec `bind:` par le parent uniquement si elle est aussi `$bindable`"
    ],
    "correctIndex": 1,
    "explanation": "La liaison bidirectionnelle exige que l'enfant déclare la prop avec `$bindable()` ; sinon `bind:prop` chez le parent est une erreur, gardant le flux de données unidirectionnel explicite.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Que fait la déstructuration de `$props()` avec une clé renommée, par ex. `let { title: heading } = $props()` ?",
    "options": [
      "Elle n'est pas autorisée",
      "Elle renomme l'attribut dans le DOM",
      "Elle lie la prop `title` à une variable locale nommée `heading`, toujours de façon réactive",
      "Elle rend la prop bindable"
    ],
    "correctIndex": 2,
    "explanation": "Le renommage dans la déstructuration est une simple déstructuration JS sur des getters réactifs, `heading` suit donc la prop `title` sans changer le nom vu par le parent.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "À quoi sert une valeur par défaut dans la déstructuration de props, par ex. `let { label = 'Save' } = $props()` ?",
    "options": [
      "Elle ne s'applique que pendant le SSR",
      "Elle rend la prop requise",
      "Elle fige la prop",
      "Elle fournit la valeur lorsque le parent passe `undefined` (ou omet la prop)"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs par défaut remplissent lorsque la prop entrante vaut `undefined`, donnant aux composants des replis sûrs tout en acceptant des valeurs explicites.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Comment type-t-on les props d'un composant runes en TypeScript ?",
    "options": [
      "Avec une `interface`/`type` passée en générique à `$props()`",
      "Avec des déclarations `export let`",
      "Les props ne peuvent pas être typées",
      "Uniquement via JSDoc sur chaque ligne"
    ],
    "correctIndex": 0,
    "explanation": "`let { ... }: Props = $props()` (ou la forme `$props<Props>()` dans les modules) donne des noms et types de props vérifiés sans les anciens `export let`.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Que contient l'élément `...rest` de `$props()` ?",
    "options": [
      "Toutes les props, y compris celles déstructurées",
      "Les props non déstructurées explicitement, sous forme d'objet réactif",
      "Uniquement les attributs DOM",
      "Une copie prise une seule fois"
    ],
    "correctIndex": 1,
    "explanation": "Un élément rest collecte les props restantes et reste réactif, ce qui permet aux encapsuleurs de transmettre les props inconnues à un élément ou composant interne.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Un enfant peut-il réassigner localement une prop non bindable ?",
    "options": [
      "Oui, et le parent se met à jour automatiquement",
      "Le compilateur rend ces props constantes",
      "Il peut réassigner sa variable locale mais le parent n'est pas affecté et la valeur se réinitialise au changement de prop",
      "La réassignation lève une erreur à l'exécution"
    ],
    "correctIndex": 2,
    "explanation": "Les props déstructurées sont des variables : l'assignation ne change que la copie locale de l'enfant jusqu'à ce que le parent passe une nouvelle valeur, qui l'écrase.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un « prop getter » exposant depuis un composant avec `$props` ?",
    "options": [
      "Rien — les props sont en lecture seule de l'extérieur",
      "Seules les props `$bindable` peuvent être des getters",
      "Les getters requièrent un store",
      "Un composant peut exposer des getters réactifs via son objet de props que les parents lisent"
    ],
    "correctIndex": 3,
    "explanation": "Parce que les valeurs de `$props()` sont des accesseurs, un objet composant ou de props peut exposer des getters afin que les parents reflètent les changements internes sans déclarations de liaison bidirectionnelle.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Quel motif passe idiomatiquement une prop de callback dans Svelte 5 ?",
    "options": [
      "L'attribut `onclick={handler}` sur le composant",
      "`on:click={handler}` depuis le parent",
      "Émettre d'abord un événement personnalisé",
      "Uniquement via le contexte"
    ],
    "correctIndex": 0,
    "explanation": "Les props de gestionnaires d'événements utilisent la convention d'attributs `on*` (`onclick`, `oninput`, …) correspondant aux noms de gestionnaires du DOM, remplaçant la transmission héritée `on:` pour les composants.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'un parent omet une prop requise (sans valeur par défaut) ?",
    "options": [
      "Une erreur de compilation dans tous les cas",
      "La prop vaut `undefined` à l'exécution ; TypeScript la signale si elle est typée",
      "Elle prend par défaut une chaîne vide",
      "Le composant échoue au montage"
    ],
    "correctIndex": 1,
    "explanation": "Sans valeur par défaut, une prop omise se lit comme `undefined` ; le système de types la détecte dans le code typé, mais l'exécution ne lève pas d'erreur.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Dans Svelte 5, comment attache-t-on un gestionnaire d'événement à un élément du DOM ?",
    "options": [
      "Uniquement `on:click={fn}`",
      "Avec `addEventListener` dans le template",
      "`onclick={fn}` (ou la syntaxe héritée `on:click`, toujours prise en charge)",
      "Via `bind:`"
    ],
    "correctIndex": 2,
    "explanation": "Le mode runes utilise la forme de propriété `on<event>` (`onclick`), tandis que `on:click` reste une syntaxe héritée fonctionnelle par compatibilité.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Quel objet un gestionnaire reçoit-il dans `onclick={(e) => ...}` ?",
    "options": [
      "L'instance du composant",
      "Un événement enveloppé par Svelte avec uniquement `detail`",
      "Rien, sauf propagation",
      "L'objet natif du DOM `Event`/`MouseEvent`"
    ],
    "correctIndex": 3,
    "explanation": "Les gestionnaires reçoivent l'événement natif du navigateur, de sorte que `e.currentTarget`, `e.preventDefault()` et des modificateurs comme `e.shiftKey` se comportent comme dans le code DOM ordinaire.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Comment un composant communique-t-il un événement personnalisé à son parent en mode runes ?",
    "options": [
      "Une prop de callback telle que `onsave` invoquée par l'enfant",
      "`dispatch('save')` depuis `svelte/internal`",
      "`createEventDispatcher` (hérité)",
      "En mutant la variable du parent"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 utilise idiomatiquement des props de callback (`onsave={...}`), remplaçant les répartiteurs d'événements par des fonctions typées ordinaires.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "props"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Que donne `onkeydown={...}` avec `e.key === 'Enter'` qu'un clic sur un bouton ne peut pas donner ?",
    "options": [
      "Rien — la gestion du clavier requiert une bibliothèque",
      "Une logique d'accessibilité au clavier dans la même signature de gestionnaire",
      "Une soumission automatique de formulaire",
      "La gestion du focus"
    ],
    "correctIndex": 1,
    "explanation": "Les événements clavier arrivent comme des événements natifs dans le même système `on*`, la gestion d'Entrée/Échap est donc du code de gestionnaire ordinaire gardé sur `e.key`.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "accessibility"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Comment combine-t-on plusieurs gestionnaires pour le même événement d'élément dans Svelte 5 ?",
    "options": [
      "Un seul `onclick` est autorisé",
      "`onclick` deux fois — le compilateur les fusionne",
      "Attachez un gestionnaire qui appelle les deux, ou propagez des objets de props contenant des gestionnaires",
      "Avec des chaînes `on:click|once`"
    ],
    "correctIndex": 2,
    "explanation": "Chaque attribut `on*` prend une seule fonction, la composition se fait donc dans un gestionnaire ou en propageant des props de gestionnaires depuis un objet.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Qu'est-ce que la délégation d'événements dans Svelte 5 ?",
    "options": [
      "Chaque gestionnaire est attaché individuellement",
      "Les événements sont automatiquement transmis au composant parent",
      "La délégation ne s'applique qu'aux événements personnalisés",
      "Les gestionnaires sont attachés au plus proche ancêtre délégué pour les événements remontants afin d'économiser les écouteurs"
    ],
    "correctIndex": 3,
    "explanation": "Pour les événements remontants courants, Svelte attache un écouteur haut dans l'arbre et répartit vers les gestionnaires de l'élément d'origine, réduisant le nombre d'écouteurs.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "performance"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Quels événements ne sont PAS délégués par l'optimisation de délégation de Svelte ?",
    "options": [
      "Les événements non remontants ou de type focus tels que les variantes `focusin` que Svelte attache directement",
      "`click` et `input`",
      "Tous les événements sont délégués",
      "Les callbacks de composants personnalisés"
    ],
    "correctIndex": 0,
    "explanation": "Les événements qui ne remontent pas (ou sont capturés) sont attachés directement à leur élément ; la délégation n'est qu'une optimisation pour les événements remontants.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "performance"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Que garantit encore la syntaxe héritée `on:mouseenter` dans Svelte 5 ?",
    "options": [
      "Rien — elle est supprimée",
      "Elle continue de fonctionner via une couche de compatibilité, y compris les modificateurs",
      "Elle ne fonctionne que dans les fichiers Svelte 4",
      "Elle requiert le drapeau de compilateur hérité"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 accepte la syntaxe `on:event` par rétrocompatibilité, les anciens composants continuent donc de fonctionner sans réécriture.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Comment un gestionnaire peut-il accéder à l'élément auquel il est attaché ?",
    "options": [
      "Uniquement via un global `event.srcElement`",
      "Via `this` dans les fonctions fléchées",
      "Via `e.currentTarget`, que le compilateur vérifie par les types",
      "Via le composant parent"
    ],
    "correctIndex": 2,
    "explanation": "`e.currentTarget` est l'élément qui héberge le gestionnaire (contrairement à `target`, qui peut être un enfant), et il est correctement typé par les outils de langage Svelte.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Que deviennent les gestionnaires lorsque leur élément est retiré du DOM ?",
    "options": [
      "Ils fuient sauf retrait manuel",
      "Ils continuent de se déclencher sur des nœuds détachés",
      "Le navigateur ne retire que les écouteurs ajoutés manuellement",
      "Svelte retire automatiquement ses écouteurs délégués ou directs lors du démontage"
    ],
    "correctIndex": 3,
    "explanation": "Le runtime nettoie les écouteurs qu'il a attachés lorsque l'effet ou l'élément est détruit, aucun appariement manuel `removeEventListener` n'est donc nécessaire pour les gestionnaires du template.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "lifecycle"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Que garantit `bind:value={text}` sur un `<input>` ?",
    "options": [
      "Une synchronisation bidirectionnelle : taper met à jour `text` et changer `text` met à jour l'input",
      "Un affichage unidirectionnel seulement",
      "Le texte est enregistré dans localStorage",
      "La valeur est validée automatiquement"
    ],
    "correctIndex": 0,
    "explanation": "`bind:` crée un lien bidirectionnel pour les éléments et props liables : les modifications de l'utilisateur écrivent en retour, et les écritures programmatiques alimentent le contrôle.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Lequel de ces éléments peut être lié de façon bidirectionnelle dans Svelte 5 ?",
    "options": [
      "N'importe quel attribut, par ex. `bind:title` sur un `<p>`",
      "`<input bind:value>`, `<select bind:value>`, `<details bind:open>` et les props bindable des composants",
      "Uniquement les champs texte",
      "Uniquement les props de composants, jamais les propriétés du DOM"
    ],
    "correctIndex": 1,
    "explanation": "Les liaisons existent là où la propriété sous-jacente est inscriptible et significative — contrôles de formulaire, éléments details et médias, dimensions — plus les props déclarées `$bindable()`.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Que `bind:this={el}` assigne-t-il ?",
    "options": [
      "La chaîne HTML de l'élément",
      "Les gestionnaires d'événements de l'élément",
      "Une référence à l'élément du DOM ou à l'instance du composant lui-même",
      "Un enveloppeur de type jQuery"
    ],
    "correctIndex": 2,
    "explanation": "`bind:this` donne un accès impératif au nœud DOM réel (ou à l'instance du composant), permettant focus(), des mesures et le montage de widgets tiers.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Que fait la liaison de groupe (`bind:group`) sur les inputs radio et case à cocher ?",
    "options": [
      "Elle groupe les éléments pour le style seulement",
      "Elle soumet automatiquement le groupe comme un seul champ",
      "Seul le premier input du groupe est activé",
      "Elle maintient une valeur partagée : les radios la définissent lorsqu'ils sont cochés, les cases à cocher basculent l'appartenance dans un tableau"
    ],
    "correctIndex": 3,
    "explanation": "`bind:group` maintient la valeur radio sélectionnée ou le tableau des valeurs de cases cochées (comparées par valeur), supprimant la gestion manuelle des états cochés.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Comment se comporte `bind:clientWidth` sur un div ?",
    "options": [
      "Il est en lecture seule et se met à jour lorsque l'élément se redimensionne",
      "Il définit une largeur fixe",
      "Il ne fonctionne que pendant le SSR",
      "Il requiert manuellement un polyfill de resize observer"
    ],
    "correctIndex": 0,
    "explanation": "Les liaisons de dimensions sont des mesures en lecture seule que le runtime maintient à jour via l'observation du redimensionnement, pratiques pour une logique responsive sans écouteurs manuels.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "performance"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Pourquoi la liaison à une propriété d'objet `$state` (`bind:value={user.name}`) met-elle à jour l'UI de façon bidirectionnelle ?",
    "options": [
      "Les liaisons ne fonctionnent que sur les variables de niveau supérieur",
      "Parce que `bind:` écrit via le proxy réactif",
      "Le parent doit écouter les changements",
      "Cela requiert `$bindable` sur l'objet user"
    ],
    "correctIndex": 1,
    "explanation": "La liaison assigne via le chemin du proxy `$state`, de sorte que le contrôle et tout lecteur de `user.name` voient la nouvelle valeur de façon réactive.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Qu'un enfant doit-il déclarer pour que `bind:count={n}` depuis un parent se compile ?",
    "options": [
      "Rien — toute prop est bindable",
      "Une valeur par défaut",
      "La prop doit être déclarée avec `$bindable()` dans l'enfant",
      "Le parent doit utiliser `$state`"
    ],
    "correctIndex": 2,
    "explanation": "La bindabilité opt-in via `$bindable()` est ce qui rend `bind:` légal, gardant le flux de données par défaut unidirectionnel jusqu'à ce qu'un composant autorise explicitement les écritures.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "props"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Que fournit `bind:files` sur `<input type=\"file\">` ?",
    "options": [
      "Un chemin sous forme de chaîne",
      "Les données Blob téléversées",
      "Un chemin de fichier inscriptible sur le disque",
      "Une `FileList` des fichiers sélectionnés (ou `null` si aucun)"
    ],
    "correctIndex": 3,
    "explanation": "Les inputs de fichier exposent une `FileList` en lecture seule via `bind:files` ; le navigateur ne donne jamais aux scripts un chemin local inscriptible, uniquement les handles des fichiers sélectionnés.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "En quoi la liaison bidirectionnelle diffère-t-elle de `value={x}` plus `oninput` ?",
    "options": [
      "Elle est identique en comportement mais plus concise et gère la coercition (par ex. les inputs nombre)",
      "`bind:` effectue des allers-retours serveur",
      "`bind:` ne fonctionne qu'en mode runes",
      "Le câblage manuel ne peut pas mettre à jour le contrôle par programme"
    ],
    "correctIndex": 0,
    "explanation": "`bind:value` est un sucre syntaxique de valeur plus input qui gère aussi la coercition propre au type (nombre, plage, groupe de cases) et la synchronisation programmatique, réduisant le code répétitif et les erreurs.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Quand `bind:this` sur un composant est-il utile ?",
    "options": [
      "Pour styler l'enfant depuis le CSS",
      "Pour appeler des méthodes et getters impératifs exportés par l'instance enfant",
      "Pour passer des props",
      "Jamais — les composants ne peuvent pas être référencés"
    ],
    "correctIndex": 1,
    "explanation": "`bind:this` sur un composant donne son handle d'instance, via lequel les fonctions et getters exportés peuvent être invoqués impérativement lorsque les props ne suffisent pas.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "components"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Que garantit `{#if cond}...{:else if other}...{/if}` sur les branches ?",
    "options": [
      "Toutes les branches vraies se rendent",
      "Les branches se rendent mais sont masquées en CSS",
      "Exactement la première branche vraie se rend ; les autres sont absentes du DOM",
      "L'ordre d'évaluation est indéfini"
    ],
    "correctIndex": 2,
    "explanation": "Les chaînes if/else-if rendent une seule branche et détruisent les autres, un seul DOM et ensemble d'effets de branche existent donc à la fois.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Dans un bloc `{#await promise}`, quelle branche se rend si la promesse est rejetée ?",
    "options": [
      "La branche `{:then}` avec une valeur undefined",
      "La branche en attente indéfiniment",
      "Rien — la page plante",
      "La branche `{:catch error}`, qui reçoit la raison du rejet"
    ],
    "correctIndex": 3,
    "explanation": "Les blocs await ont des branches pending, then et catch ; la branche catch capture les rejets et reçoit l'erreur comme variable (dans SvelteKit, les frontières `+error.svelte` gèrent les erreurs de chargement au niveau des routes).",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "En quoi `{#key expr}...{/key}` diffère-t-il de `{#if}` pour les réinitialisations ?",
    "options": [
      "Il recrée son sous-arbre à chaque changement de `expr` (par identité ou valeur), remontant les enfants",
      "Il masque les enfants sans les détruire",
      "Il ne change qu'une clé CSS",
      "Il trie les enfants par clé"
    ],
    "correctIndex": 0,
    "explanation": "`{#key}` détruit et recrée le contenu lorsque la clé change, réinitialisant l'état des enfants — la façon idiomatique de remonter un composant par identifiant.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Qu'est-ce qui doit accompagner chaque bloc `{#if}` dans le balisage Svelte ?",
    "options": [
      "Une branche `{:else}`",
      "Une fermeture `{/if}`",
      "Un attribut `bind:`",
      "Un encapsuleur `{#each}`"
    ],
    "correctIndex": 1,
    "explanation": "Les blocs sont des balises équilibrées : `{#if}` exige `{/if}`, avec des branches `{:else}` ou `{:else if}` optionnelles entre les deux.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Que devient un composant à l'intérieur d'une branche `{#if}` fausse ?",
    "options": [
      "Il reste monté mais invisible",
      "Il est mis en pause mais conserve son état",
      "Il est détruit (effets nettoyés, état perdu sauf s'il est conservé ailleurs)",
      "Il se rend dans un nœud commentaire"
    ],
    "correctIndex": 2,
    "explanation": "Les blocs conditionnels possèdent leur sous-arbre : les branches fausses démontent les enfants, exécutent les nettoyages et jettent l'état local, qui est recréé frais la fois suivante.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Quel est le moyen le plus performant de basculer la visibilité à chaque frame sans remontage ?",
    "options": [
      "`{#if}`",
      "`{#key}`",
      "Le retrait via `bind:this`",
      "Le basculement CSS `hidden` ou de classe en gardant le nœud monté"
    ],
    "correctIndex": 3,
    "explanation": "Si le sous-arbre coûte cher à recréer ou doit conserver état et focus, gardez-le monté et basculez le CSS ; utilisez `{#if}` lorsque la destruction est recherchée.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "performance"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Comment les déclarations `{@const}` interagissent-elles avec les branches `{#if}` ?",
    "options": [
      "Les consts sont limitées au bloc qui les déclare",
      "Un const déclaré avant le if est visible dans toutes les branches",
      "Les consts doivent être redéclarés par branche même identiques",
      "Les consts sont globaux au composant"
    ],
    "correctIndex": 0,
    "explanation": "La portée par bloc signifie que chaque branche if/each/snippet a sa propre portée lexicale ; les consts externes sont hérités, ceux internes ne fuient pas.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Que fait une condition de chaîne vide dans `{#if ''}` ?",
    "options": [
      "Elle est vraie parce que c'est une chaîne",
      "Elle est fausse — la véracité JavaScript s'applique",
      "Elle lève une erreur",
      "Elle rend la branche else uniquement pendant le SSR"
    ],
    "correctIndex": 1,
    "explanation": "Les conditions utilisent la véracité JavaScript ordinaire, `''`, `0`, `null` et `undefined` sélectionnent donc tous le chemin else.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Pourquoi préférer `{#if}` au masquage avec `style=\"display:none\"` pour un panneau d'onglet qui doit réinitialiser son état ?",
    "options": [
      "Le masquage CSS fuit de la mémoire",
      "Les onglets exigent `{#if}` par spécification",
      "`{#if}` détruit les panneaux inactifs, réinitialisant leur état et arrêtant effets et minuteurs",
      "`display:none` brise toujours l'accessibilité"
    ],
    "correctIndex": 2,
    "explanation": "Détruire les branches inactives libère leurs effets et abonnements et réinitialise l'état local — exactement ce que veulent habituellement les panneaux d'onglets — au prix d'une recréation au retour.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Les blocs `{#if}` peuvent-ils s'imbriquer dans des éléments `{#each}` en partageant la variable d'élément ?",
    "options": [
      "Non — les conditionnels ne peuvent pas apparaître dans les boucles",
      "Uniquement avec `bind:`",
      "Uniquement à la première itération",
      "Oui — la portée de l'élément est héritée par les blocs imbriqués"
    ],
    "correctIndex": 3,
    "explanation": "L'imbrication de blocs hérite de la portée lexicale, `{#if item.active}` à l'intérieur d'un bloc each lit donc l'élément courant comme toute autre expression.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "loops"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Qu'apporte la forme avec clé `{#each items as item (item.id)}` ?",
    "options": [
      "Une identité DOM stable par élément, le réordonnancement déplace donc les nœuds au lieu de les recréer",
      "Un tri alphabétique",
      "Une déduplication automatique",
      "Une liaison à la route de l'élément"
    ],
    "correctIndex": 0,
    "explanation": "Une clé relie chaque ligne rendue à une identité stable ; les réordonnancements et filtrages réutilisent alors le DOM et préservent l'état par ligne au lieu de corriger par position.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Quelle seconde variable `{#each}` peut-il exposer en plus de l'élément ?",
    "options": [
      "`$index`",
      "L'indice de base zéro via `, i` dans l'en-tête",
      "`@index`",
      "La variable de boucle `item` elle-même à nouveau"
    ],
    "correctIndex": 1,
    "explanation": "`{#each items as item, i}` lie `i` à l'indice courant, utile pour la numérotation ou les rayures zébrées dans la portée du bloc.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Qu'est-ce que `{#each}` peut itérer en plus des tableaux ?",
    "options": [
      "Uniquement les tableaux",
      "Uniquement les objets via `Object.entries`",
      "Tout itérable (Sets, générateurs, chaînes) ainsi que les objets de type tableau",
      "Les promesses"
    ],
    "correctIndex": 2,
    "explanation": "Le bloc each accepte les itérables, un `Set` ou un générateur fonctionne donc directement ; les objets ordinaires doivent d'abord être convertis avec `Object.entries`.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Que rend la branche `{:else}` d'un bloc each ?",
    "options": [
      "Toujours, après les éléments",
      "Uniquement pendant le SSR",
      "Lorsque le premier élément est faux",
      "Lorsque la collection est vide"
    ],
    "correctIndex": 3,
    "explanation": "Les blocs each prennent en charge une branche else affichée lorsqu'il n'y a aucun élément (longueur 0 ou itérable vide), le crochet idiomatique pour l'état vide.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Pourquoi les clés doivent-elles être uniques dans un bloc each ?",
    "options": [
      "Les clés en double rendent l'appariement ambigu et peuvent produire une réutilisation incorrecte du DOM et de l'état",
      "Uniquement pour satisfaire le vérificateur TypeScript",
      "Les clés servent de noms de classes CSS",
      "Le compilateur déduplique les éléments"
    ],
    "correctIndex": 0,
    "explanation": "Les clés doivent identifier les lignes de façon unique ; les doublons brisent l'hypothèse de réconciliation et peuvent réutiliser le mauvais nœud DOM ou état pour un élément.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "performance"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Quel est un bon choix de clé pour une liste d'objets utilisateur ?",
    "options": [
      "Toujours l'indice du tableau",
      "Un identifiant stable et unique issu des données (par ex. `user.id`)",
      "Le JSON sérialisé de l'objet",
      "Une valeur aléatoire générée à chaque rendu"
    ],
    "correctIndex": 1,
    "explanation": "Les identifiants de données stables survivent au réordonnancement et au filtrage, préservant DOM, focus et état par ligne ; les clés d'indice décalent l'identité lors d'insertions ou de retraits.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Comment each avec clé interagit-il avec les transitions sur les lignes ?",
    "options": [
      "Les transitions ignorent les clés",
      "Les transitions requièrent des blocs sans clé",
      "L'identité par clé permet aux transitions d'entrée et de sortie de s'exécuter sur la bonne ligne lorsque des éléments entrent ou sortent",
      "Les clés désactivent les animations"
    ],
    "correctIndex": 2,
    "explanation": "Parce que les lignes avec clé conservent leur identité, le runtime peut animer la ligne entrante ou sortante précise plutôt que de corriger par position.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "transitions"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Que devient l'état de composant par ligne lorsqu'une liste sans clé est réordonnée ?",
    "options": [
      "L'état suit automatiquement les données",
      "L'état est détruit pour toutes les lignes",
      "Le compilateur avertit et bloque le réordonnancement",
      "L'état reste à la position, il peut donc apparaître sur la mauvaise ligne"
    ],
    "correctIndex": 3,
    "explanation": "Sans clés, les lignes sont appariées par indice : le DOM est corrigé sur place et l'état local reste à sa position bien que des données différentes s'y rendent maintenant.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "components"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Un bloc each peut-il itérer directement un tableau filtré `$derived` ?",
    "options": [
      "Oui — toute expression est autorisée comme collection",
      "Non — les valeurs dérivées ne peuvent pas être utilisées dans les blocs de balisage",
      "Seules les variables peuvent être itérées",
      "Uniquement après assignation à `$state`"
    ],
    "correctIndex": 0,
    "explanation": "La collection est une expression ordinaire évaluée de façon réactive, `{#each filtered as f}` suit donc `filtered` comme toute autre lecture.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "derived-runes"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Quelle portée ont les variables déclarées à l'intérieur d'un bloc each ?",
    "options": [
      "Toute la portée du composant",
      "La seule portée du bloc — l'élément et l'indice ne sont pas visibles hors du bloc",
      "Globale au fichier",
      "Visible par les blocs voisins"
    ],
    "correctIndex": 1,
    "explanation": "Chaque itération crée une portée lexicale pour ses variables d'en-tête ; elles ne peuvent pas être référencées après `{/each}`.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Dans Svelte hérité, que marque `<slot>` dans un composant ?",
    "options": [
      "Un export nommé",
      "Un portail vers `<body>`",
      "L'emplacement où les enfants du parent sont rendus (composition par projection)",
      "Un substitut de style"
    ],
    "correctIndex": 2,
    "explanation": "Les slots hérités projettent le balisage fourni par le parent dans le point de mise en page de l'enfant, séparant structure (enfant) et contenu (parent).",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un slot nommé en syntaxe héritée ?",
    "options": [
      "Un slot avec un attribut `key`",
      "Un slot défini dans `<script>`",
      "Un slot qui ne rend que son nom",
      "Un `<slot name=\"header\">` recevant le contenu `<div slot=\"header\">`"
    ],
    "correctIndex": 3,
    "explanation": "Les slots nommés permettent à une mise en page d'exposer plusieurs points de projection (header et footer), les parents acheminant le contenu via l'attribut `slot`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Qu'est-ce que le contenu de repli d'un slot ?",
    "options": [
      "Le contenu rendu lorsque le parent ne fournit aucun enfant pour ce slot",
      "Une frontière d'erreur",
      "L'attribut name du slot",
      "Un contenu affiché uniquement côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Le balisage écrit dans `<slot>...</slot>` est le contenu par défaut montré lorsque le parent ne passe rien, les mises en page se dégradent donc proprement.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "À quoi servent les slots scopés (hérité) ?",
    "options": [
      "À styler les slots globalement",
      "À passer des données de l'enfant au contenu rendu par le parent via les props `let:`",
      "À masquer les slots à TypeScript",
      "À rendre les slots uniquement côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les slots scopés exposent l'état de l'enfant au balisage projeté (`let:item={...}`), inversant le contrôle pour que le parent rende chaque élément à sa façon.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Pourquoi Svelte 5 préfère-t-il les snippets et props enfants aux anciens `<slot>` ?",
    "options": [
      "Les slots ont été entièrement supprimés",
      "Les slots ne peuvent pas contenir de balisage",
      "Les snippets sont des fonctions typées et composables qui peuvent être transmises et rendues conditionnellement",
      "Les snippets ne fonctionnent que dans SvelteKit"
    ],
    "correctIndex": 2,
    "explanation": "Une prop `children` portant un snippet n'est qu'une fonction typée : elle peut être stockée, transmise et rendue avec `{@render}` partout, contrairement aux points de slot fixes.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Les anciens `<slot>` peuvent-ils encore être utilisés dans les composants Svelte 5 ?",
    "options": [
      "Non — la compilation échoue",
      "Uniquement avec un drapeau de compilation",
      "Uniquement dans les fichiers `.svelte` sans script",
      "Oui, dans les composants qui n'utilisent pas les runes (mode hérité)"
    ],
    "correctIndex": 3,
    "explanation": "Le mode hérité maintient `<slot>` fonctionnel pour le code existant ; les composants en mode runes utilisent plutôt une prop snippet `children`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "runes"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "En syntaxe héritée, comment un parent cible-t-il un slot nommé ?",
    "options": [
      "`<div slot=\"header\">` enveloppant le contenu de ce slot",
      "Un attribut `target=\"header\"`",
      "Un bloc `{#slot}`",
      "Uniquement par l'ordre d'imbrication"
    ],
    "correctIndex": 0,
    "explanation": "L'attribut `slot` sur les enfants directs les achemine vers le slot nommé correspondant de l'enfant ; les enfants sans correspondance tombent dans le slot par défaut.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Qu'est-ce qui distingue la variable `let:` d'un slot scopé d'une prop normale ?",
    "options": [
      "Elle est globale au fichier",
      "Elle n'est disponible que dans la portée du contenu projeté",
      "Elle doit être déclarée dans `<script>`",
      "Elle masque le DOM"
    ],
    "correctIndex": 1,
    "explanation": "`let:item` déstructure les données que l'enfant passe au rendu de ce slot, limitée au balisage projeté — le précurseur hérité des paramètres de snippet.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Quelle est la principale limitation des slots hérités par rapport aux snippets ?",
    "options": [
      "Les slots ne peuvent pas être stylés",
      "Les slots compilent plus lentement",
      "Le contenu de slot doit être rendu à la position fixe du slot et ne peut pas être réutilisé ou transmis comme donnée",
      "Les slots ne fonctionnent qu'une fois par composant"
    ],
    "correctIndex": 2,
    "explanation": "Les slots sont des points de projection, pas des valeurs : on ne peut pas les stocker, les rendre deux fois conditionnellement ni les passer par des composants intermédiaires sans encapsuleurs — les snippets corrigent cela.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Lorsqu'un enfant rend un slot hérité deux fois, que devient le contenu projeté ?",
    "options": [
      "Il ne se rend que dans le premier slot",
      "Il est déplacé vers le second",
      "La compilation échoue",
      "Il est dupliqué aux deux endroits (même balisage rendu deux fois)"
    ],
    "correctIndex": 3,
    "explanation": "Chaque rendu de `<slot>` instancie le contenu projeté à cet endroit ; rendre un slot deux fois duplique donc le sous-arbre (et son état) en conséquence.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un snippet dans Svelte 5 ?",
    "options": [
      "Un morceau de balisage réutilisable et paramétré — une fonction retournant du contenu rendu",
      "Un morceau de préprocesseur CSS",
      "Un bloc de commentaire JavaScript",
      "Un segment de route"
    ],
    "correctIndex": 0,
    "explanation": "Un snippet (`{#snippet name(args)}...{/snippet}`) est comme le template d'un mini-composant : défini une fois, rendu plusieurs fois via `{@render name(...)}`.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Comment invoque-t-on un snippet dans le balisage ?",
    "options": [
      "`<snippet name/>`",
      "`{@render name(args)}`",
      "`{#include name}`",
      "`{{name}}`"
    ],
    "correctIndex": 1,
    "explanation": "`{@render}` appelle la fonction snippet avec des arguments et insère son résultat à cet endroit.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Que peut recevoir un snippet comme paramètres, ce pour quoi les anciens slots avaient besoin de `let:` scopé ?",
    "options": [
      "Uniquement des chaînes",
      "Uniquement des nœuds DOM",
      "N'importe quelles valeurs — les paramètres sont des arguments de fonction typés ordinaires",
      "Rien ; les snippets n'ont pas de paramètres"
    ],
    "correctIndex": 2,
    "explanation": "Les paramètres de snippet sont des valeurs ordinaires (éléments, gestionnaires, drapeaux), le cas d'usage des slots scopés devient donc de simples arguments de fonction.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Quel type a une prop `children` que les parents remplissent de balisage ?",
    "options": [
      "`string`",
      "`Component`",
      "`HTMLElement`",
      "`Snippet` importé depuis `svelte`"
    ],
    "correctIndex": 3,
    "explanation": "`Snippet` est le type exporté pour les props de balisage rendable ; le contenu en ligne d'un parent contre la prop `children` d'un composant a exactement ce type.",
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
    "question": "Où un snippet doit-il être défini par rapport à son usage ?",
    "options": [
      "Dans la portée du balisage, avant ou après l'usage dans la même portée de bloc (relevé dans cette portée)",
      "Uniquement dans le bloc `<script>`",
      "Uniquement dans un fichier `.snippet` séparé",
      "Uniquement à l'intérieur des composants"
    ],
    "correctIndex": 0,
    "explanation": "Les snippets sont déclarés dans le balisage et sont en portée dans tout leur bloc contenant ; un snippet peut donc être rendu au-dessus de sa définition textuelle dans la même portée.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Les snippets peuvent-ils être passés à d'autres composants comme props ?",
    "options": [
      "Non — les snippets sont locaux au fichier seulement",
      "Oui — un snippet est une valeur qui peut être une prop, permettant une composition flexible",
      "Uniquement sérialisés en chaîne",
      "Uniquement via le contexte"
    ],
    "correctIndex": 1,
    "explanation": "Parce que les snippets sont des valeurs de première classe, un composant peut accepter `header: Snippet` et rendre `{@render header()}` — le remplacement de l'époque runes pour les slots nommés.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Que produit le rendu du même snippet deux fois ?",
    "options": [
      "Une erreur de compilation",
      "Un seul nœud DOM partagé déplacé entre les points",
      "Deux copies indépendantes de son balisage (DOM et état distincts par rendu)",
      "Le texte source du snippet"
    ],
    "correctIndex": 2,
    "explanation": "Chaque `{@render}` instancie un nouveau résultat, le même snippet rendu deux fois donne donc deux sous-arbres à état local indépendant.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Comment un snippet capture-t-il des variables de sa portée de définition ?",
    "options": [
      "Il ne le peut pas — les snippets sont isolés",
      "Uniquement via des paramètres",
      "Uniquement via des globaux",
      "Comme une fermeture : il lit les valeurs réactives de la portée où il a été défini"
    ],
    "correctIndex": 3,
    "explanation": "Les snippets ferment sur les variables réactives de leur portée de définition, se mettant à jour lorsqu'elles changent — plus les paramètres passés au rendu.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "reactivity"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Quel est le repli idiomatique lorsqu'une prop snippet optionnelle n'est pas fournie ?",
    "options": [
      "`{#if header}{@render header()}{:else}...default...{/if}`",
      "Ne rien rendre inconditionnellement",
      "Lever une erreur",
      "Rendre la chaîne 'undefined'"
    ],
    "correctIndex": 0,
    "explanation": "Les props snippet sont des valeurs optionnelles ; les composants gardent avec `{#if}` et fournissent un balisage par défaut dans la branche else — le repli des slots, exprimé explicitement.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Un snippet peut-il être récursif (se rendre lui-même) ?",
    "options": [
      "Jamais",
      "Oui — un snippet peut se référencer lui-même, par ex. pour des arbres imbriqués, tant que la récursion se termine",
      "Uniquement avec `bind:this`",
      "Uniquement dans `<script module>`"
    ],
    "correctIndex": 1,
    "explanation": "L'auto-référence est autorisée parce que le nom du snippet est en portée dans son propre corps, permettant des rendus récursifs pour arbres et menus avec un cas de base clair.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Comment Svelte limite-t-il les règles `<style>` à un composant ?",
    "options": [
      "Il enveloppe tout dans un shadow root",
      "Il préfixe tous les sélecteurs par le nom de fichier",
      "Il ajoute une classe hachée aux éléments et réécrit les sélecteurs pour l'inclure",
      "Les styles s'appliquent globalement mais sont signalés par le linter"
    ],
    "correctIndex": 2,
    "explanation": "Le compilateur ajoute une classe générée aux éléments du composant et réécrit les sélecteurs de style avec elle, les règles ne peuvent donc pas fuiter vers d'autres composants.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Que fait `:global()` dans le style d'un composant ?",
    "options": [
      "Il rend toute la feuille de style globale",
      "Il importe une feuille de style globale",
      "Il applique la règle à chaque composant",
      "Il exempte ce sélecteur de la limitation pour qu'il corresponde partout dans le document"
    ],
    "correctIndex": 3,
    "explanation": "`:global(selector)` exclut ce sélecteur du hachage par composant, pour les règles vraiment globales comme styler un balisage injecté par une bibliothèque.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Pourquoi le compilateur peut-il avertir « unused selector » pour une règle de style ?",
    "options": [
      "La règle cible un balisage produit par `{@html}` ou un composant enfant, que la limitation ne peut pas voir",
      "Les règles CSS doivent être alphabétiques",
      "Le bloc de style est trop long",
      "Les sélecteurs ont besoin de `!important`"
    ],
    "correctIndex": 0,
    "explanation": "Les sélecteurs scopés ne sont ajoutés qu'aux éléments que le compilateur voit statiquement ; le HTML dynamique ou les internes d'un enfant ne correspondent pas, d'où l'avertissement et l'échappatoire `:global`.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Comment passer une valeur de propriété personnalisée CSS depuis l'état Svelte vers un style ?",
    "options": [
      "Les variables CSS ne peuvent pas être dynamiques",
      "Uniquement via la directive `style:` en ligne ou les expressions d'attribut style",
      "Via les directives `class:`",
      "Via `:global`"
    ],
    "correctIndex": 1,
    "explanation": "`style=\"--x: {value}\"` ou le raccourci `style:--x` définit une propriété personnalisée de façon réactive, que le CSS scopé consomme ensuite avec `var(--x)`.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "reactivity"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Que fait la directive `style:` avec une valeur qu'un basculement de classe ne peut pas facilement faire ?",
    "options": [
      "Ajouter une feuille de style",
      "Appliquer automatiquement `!important`",
      "Définir une propriété de style en ligne (ou personnalisée) de façon réactive depuis l'état",
      "Fonctionner uniquement sur `<div>`"
    ],
    "correctIndex": 2,
    "explanation": "`style:color={c}` ou `style:--size={n}` écrit cette propriété en ligne à chaque changement d'état, idéal pour des valeurs continues comme la progression ou la géométrie.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Comment un parent peut-il styler l'élément racine d'un enfant sans `:global` ?",
    "options": [
      "Il ne peut pas du tout styler les enfants",
      "En ciblant directement la classe hachée de l'enfant",
      "Avec `::slotted` comme le shadow DOM",
      "Via des propriétés personnalisées CSS sous une classe que l'enfant lit avec `var()`"
    ],
    "correctIndex": 3,
    "explanation": "Les propriétés personnalisées héritent dans l'arbre indépendamment de la limitation, `--accent` défini par un parent est donc l'API de style sûre vis-à-vis de la limitation entre composants.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Que devient le contenu `<style>` d'un composant jamais rendu ?",
    "options": [
      "Les styles de composants inutilisés sont éliminés ou inclus uniquement avec l'usage du composant dans le bundle",
      "Il est encore appliqué globalement en entier",
      "Il lève une erreur à la compilation",
      "Il est intégré en ligne dans chaque page"
    ],
    "correctIndex": 0,
    "explanation": "Les styles accompagnent le code de leur composant, les composants inutilisés ne contribuent donc pas de CSS — partie du modèle de bundle par composant.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "performance"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Pourquoi `class:active={on}` se fusionne-t-il avec un `class=\"btn\"` statique au lieu de le remplacer ?",
    "options": [
      "La chaîne est analysée et réunie uniquement par le navigateur",
      "Les directives de classe ajoutent ou retirent seulement leur propre nom de classe, laissant les classes statiques intactes",
      "Les classes statiques sont ignorées lorsqu'il y a des directives",
      "Les directives remplacent `className` en entier"
    ],
    "correctIndex": 1,
    "explanation": "La directive `class:` bascule exactement sa classe nommée, les classes statiques et plusieurs directives se composent donc sur le même élément.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "À quoi sert la classe hachée scopée dans le balisage généré ?",
    "options": [
      "À l'étiquetage d'accessibilité",
      "Au tri des styles",
      "À permettre au compilateur de réécrire les sélecteurs de ce composant pour qu'ils ne correspondent qu'à ses éléments",
      "À chiffrer les noms de classes"
    ],
    "correctIndex": 2,
    "explanation": "Le hachage rend les sélecteurs de chaque composant uniques, ce qui est le mécanisme derrière l'encapsulation des styles sans shadow DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Quand les règles `@media` du CSS d'un composant auraient-elles besoin de `:global` ?",
    "options": [
      "Jamais — les media queries se scopent normalement",
      "Uniquement pour les styles d'impression",
      "Les media queries ne sont pas scopées du tout, `:global` est donc obligatoire",
      "Lorsque les éléments correspondants sont hors de ce composant (par ex. les règles de mise en page `body`)"
    ],
    "correctIndex": 3,
    "explanation": "Les media queries elles-mêmes se scopent bien ; `:global` n'est nécessaire que lorsque le sélecteur à l'intérieur cible des éléments que le compilateur n'a pas générés pour ce composant.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Quel motif de composition une prop snippet `children` permet-elle ?",
    "options": [
      "La séparation mise en page et contenu : un composant de mise en page rend son cadre et laisse les parents fournir le balisage interne",
      "L'héritage entre composants",
      "L'héritage multiple via des mixins",
      "Le découpage automatique du code par enfant"
    ],
    "correctIndex": 0,
    "explanation": "L'encapsuleur possède structure et style tandis que les parents injectent le contenu via `children`, ce qui compose les mises en page sans hiérarchies d'héritage.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un composant « headless » en termes Svelte ?",
    "options": [
      "Un composant sans `<script>`",
      "Un composant qui détient la logique et l'état mais rend peu ou pas de balisage propre, déléguant l'UI via snippets et props",
      "Un composant réservé au SSR",
      "Un composant sans styles (au sens strict)"
    ],
    "correctIndex": 1,
    "explanation": "Les composants headless encapsulent le comportement (clavier, focus, état) et l'exposent via props et snippets, laissant la présentation au consommateur.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Comment la composition est-elle préférée à l'héritage de composants dans Svelte ?",
    "options": [
      "En étendant des composants de base avec `extends`",
      "Via des chaînes de prototypes",
      "Svelte interdit l'héritage ; la composition via props et snippets est le modèle",
      "Des mixins dans `<script module>`"
    ],
    "correctIndex": 2,
    "explanation": "Svelte n'a aucun mécanisme d'héritage de composants ; les petits composants composables reliés par props, snippets et contexte remplacent les hiérarchies de classes.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Que permet de passer un composant comme prop (render prop via snippet) ?",
    "options": [
      "Rien au-delà des imports ordinaires",
      "Le partage de CSS global",
      "Un rendu uniquement côté serveur",
      "À un parent de décider quel composant une mise en page rend dans une région"
    ],
    "correctIndex": 3,
    "explanation": "Les composants et snippets de première classe comme props permettent aux conteneurs de paramétrer leurs régions (par ex. un snippet `icon`) sans couplage fort à un enfant fixe.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Pourquoi privilégier beaucoup de petits composants à un seul gros composant dans Svelte ?",
    "options": [
      "La réactivité fine et les styles scopés rendent les petits composants peu coûteux, et les mises à jour restent locales",
      "Les compilateurs l'exigent",
      "Les gros composants ne peuvent pas utiliser les runes",
      "Les navigateurs limitent la taille du DOM par composant"
    ],
    "correctIndex": 0,
    "explanation": "Les mises à jour sont limitées aux effets qui ont lu l'état modifié, découper en composants localise donc réexécutions, styles et cycle de vie — sans pénalité de DOM virtuel pour les petites pièces.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "performance"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Quel rôle le contexte joue-t-il dans la composition ?",
    "options": [
      "Il remplace les props pour tout",
      "Il permet à un fournisseur de sous-arbre de partager des données avec des descendants profonds sans prop drilling",
      "Il ne sert qu'aux stores",
      "Il style les descendants"
    ],
    "correctIndex": 1,
    "explanation": "Le contexte (setContext et getContext) est l'outil de composition pour les données ambiantes — thème, clients API, état de formulaire — atteignant les descendants sans faire transiter les props.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Qu'est-ce que le motif « composant composé » ?",
    "options": [
      "Des composants fusionnés par le bundler",
      "Un composant avec beaucoup de classes CSS",
      "Un composant parent plus des sous-composants coopérants partageant l'état via le contexte (par ex. Tabs et Tab)",
      "Des paires SSR et hydratation"
    ],
    "correctIndex": 2,
    "explanation": "Les composants composés découpent un widget complexe en parties composables coordonnées par le contexte, donnant des API flexibles comme les blocs `<Tabs><Tab/>`.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Quand vaut-il la peine d'ajouter un composant encapsuleur plutôt que d'utiliser un élément directement ?",
    "options": [
      "Jamais ; les encapsuleurs n'ajoutent que de la surcharge",
      "Uniquement pour les animations",
      "Uniquement lorsque l'élément a besoin d'une classe",
      "Lorsqu'il ajoute réutilisation, encapsulation d'état et de gestionnaires, ou comportement d'accessibilité à une couture utilisée de façon répétée"
    ],
    "correctIndex": 3,
    "explanation": "Les encapsuleurs sont rentables lorsqu'ils centralisent un comportement ou un balisage répété ; les encapsuleurs ponctuels peuvent être intégrés sans perte.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Comment composer un comportement partagé par plusieurs composants sans classe de base ?",
    "options": [
      "L'extraire dans une classe ou un module réactif `.svelte.ts`/`.svelte.js` ou une action réutilisable",
      "Dupliquer le code dans chacun",
      "L'héritage via `{#extends}`",
      "Des variables globales"
    ],
    "correctIndex": 0,
    "explanation": "La logique réactive partagée vit dans des modules ou classes de runes consommés par les composants — composition de la logique reflétant la composition du balisage.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "runes"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Que ne fait PAS `{@render children()}` dans un composant de mise en page ?",
    "options": [
      "Rendre le balisage fourni par le parent à l'intérieur de la mise en page",
      "Compiler les enfants dans ce fichier",
      "Évaluer les enfants dans la portée du parent (là où ils sont définis)",
      "Exiger que le parent passe un snippet `children`"
    ],
    "correctIndex": 1,
    "explanation": "`{@render}` instancie le snippet passé ; son code a été compilé dans le fichier et la portée du parent, les références lexicales se résolvent donc là où le snippet a été défini, pas là où il est rendu.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Que fait le modificateur d'événement `preventDefault` dans Svelte ?",
    "options": [
      "Il empêche l'événement d'atteindre d'autres gestionnaires",
      "Il empêche le gestionnaire de s'exécuter",
      "Il appelle `event.preventDefault()` afin que l'action par défaut (par ex. soumission de formulaire ou navigation) n'ait pas lieu",
      "Il retire l'écouteur après la première utilisation"
    ],
    "correctIndex": 2,
    "explanation": "`preventDefault` (l'ancien `on:click|preventDefault`) supprime le comportement par défaut du navigateur pour l'événement tandis que le gestionnaire s'exécute toujours.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Que fait `stopPropagation` lorsqu'il est attaché à un gestionnaire ?",
    "options": [
      "Il empêche l'action par défaut",
      "Il empêche le gestionnaire lui-même de se déclencher",
      "Il annule les minuteurs en attente",
      "Il arrête la remontée de l'événement vers les gestionnaires des ancêtres"
    ],
    "correctIndex": 3,
    "explanation": "`stopPropagation` appelle `stopPropagation()` afin que les gestionnaires ancêtres du même événement ne s'exécutent pas — distinct de `preventDefault`, qui supprime l'action par défaut.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Que garantit le modificateur `once` ?",
    "options": [
      "Le gestionnaire s'exécute au plus une fois ; l'écouteur est ensuite retiré",
      "L'événement se déclenche au plus une fois par seconde",
      "Un seul gestionnaire peut exister sur l'élément",
      "L'élément se monte une fois"
    ],
    "correctIndex": 0,
    "explanation": "`once` (l'ancien `|once`) retire automatiquement l'écouteur après sa première invocation, par ex. pour un rejet ponctuel ou des gestionnaires d'analyse.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Quel modificateur hérité fait s'exécuter un gestionnaire pendant la phase de capture ?",
    "options": [
      "`passive`",
      "`capture`",
      "`once`",
      "`self`"
    ],
    "correctIndex": 1,
    "explanation": "`capture` enregistre l'écouteur avec `capture: true`, il s'exécute donc à la descente dans l'arbre avant les gestionnaires cible et remontants.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "À quoi le modificateur hérité `self` restreint-il un gestionnaire ?",
    "options": [
      "À la seule instance du composant",
      "Aux événements déclenchés par l'utilisateur (pas synthétiquement)",
      "Aux événements dont la cible est l'élément lui-même, ignorant les événements remontés des enfants",
      "Au premier élément enfant"
    ],
    "correctIndex": 2,
    "explanation": "`self` vérifie `event.target === event.currentTarget`, cliquer un enfant ne déclenche donc pas le gestionnaire parent marqué `self`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Que change le modificateur `passive` à un écouteur ?",
    "options": [
      "Il met l'écouteur en phase de capture",
      "Il désactive la remontée",
      "Il limite le gestionnaire",
      "Il promet que le gestionnaire n'appellera pas `preventDefault()`, permettant l'optimisation du défilement"
    ],
    "correctIndex": 3,
    "explanation": "`passive: true` interdit `preventDefault()` dans le gestionnaire mais laisse le navigateur défiler sans attendre — le bon choix pour les écouteurs tactiles ou de molette qui n'empêchent jamais l'action par défaut.",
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
    "question": "En mode runes Svelte 5, comment les modificateurs s'expriment-ils habituellement à la place de `on:click|preventDefault` ?",
    "options": [
      "Les modificateurs ont été supprimés ; appelez explicitement `e.preventDefault()` dans le gestionnaire",
      "Avec la même syntaxe par barre verticale, inchangée",
      "Via `bind:`",
      "Uniquement via des actions"
    ],
    "correctIndex": 0,
    "explanation": "Le mode runes abandonne les modificateurs par barre verticale au profit d'appels explicites (`e.preventDefault()`, `e.stopPropagation()`) dans le corps du gestionnaire, rendant le comportement visible dans le code.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Quelle est la différence entre `preventDefault` et `stopPropagation` sur un gestionnaire de soumission ?",
    "options": [
      "Ce sont des synonymes",
      "`preventDefault` empêche la soumission et le rechargement du formulaire ; `stopPropagation` arrête les gestionnaires de soumission ancêtres",
      "`stopPropagation` recharge la page",
      "Aucun ne s'applique à submit"
    ],
    "correctIndex": 1,
    "explanation": "L'action par défaut et la propagation sont des axes indépendants : l'un contrôle le comportement intégré du navigateur, l'autre quels autres gestionnaires voient l'événement.",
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
    "question": "Pourquoi combiner `capture` et `stopPropagation` dans un gestionnaire de clic à l'extérieur ?",
    "options": [
      "Pour le rendre passif",
      "Pour ne se déclencher qu'une fois",
      "Pour s'exécuter avant les gestionnaires internes et éventuellement arrêter l'événement avant qu'il ne les atteigne",
      "Pour empêcher l'action par défaut"
    ],
    "correctIndex": 2,
    "explanation": "L'écoute en phase de capture sur un ancêtre haut permet à un gestionnaire de clic à l'extérieur d'observer les clics avant les gestionnaires cible, et de les arrêter si besoin.",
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
    "question": "Quelle combinaison de modificateurs est invalide parce que les écouteurs passifs ne peuvent pas empêcher l'action par défaut ?",
    "options": [
      "`once` avec `self`",
      "`capture` avec `stopPropagation`",
      "`preventDefault` avec `once`",
      "`passive` combiné à l'attente que `preventDefault()` fonctionne"
    ],
    "correctIndex": 3,
    "explanation": "Un écouteur passif promet de ne jamais annuler l'événement ; appeler `preventDefault()` à l'intérieur est ignoré (et avertit), les deux intentions entrent donc en conflit.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un store Svelte, fondamentalement ?",
    "options": [
      "Un objet avec `subscribe` (et éventuellement `set`/`update`) qui notifie les abonnés des changements de valeur",
      "Une bibliothèque d'état global à la Redux",
      "Un store de classes CSS",
      "Une enveloppe autour du stockage du navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Le contrat de store est minimal — `subscribe(run)` enregistre un callback invoqué avec la valeur courante puis les suivantes — ce avec quoi de nombreux outils peuvent interopérer.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Que fait le préfixe d'auto-abonnement `$store` dans un composant ?",
    "options": [
      "C'est une syntaxe de sélecteur CSS",
      "Il abonne le composant à `store` et fournit une valeur réactive `$store`, nettoyée à la destruction",
      "Il importe le store depuis '$lib'",
      "Il transforme la variable en prop"
    ],
    "correctIndex": 1,
    "explanation": "Préfixer une variable de store par `$` l'abonne automatiquement : le composant se re-rend avec la dernière valeur et se désabonne au démontage.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Quand le nouveau code devrait-il préférer l'état par runes aux stores dans Svelte 5 ?",
    "options": [
      "Jamais — les stores sont obligatoires",
      "Les stores sont plus rapides dans tous les cas",
      "Pour l'état applicatif nouveau, `$state` dans des modules/classes est le choix idiomatique ; les stores restent pour l'hérité et l'interop",
      "Les runes ne peuvent pas partager d'état entre composants"
    ],
    "correctIndex": 2,
    "explanation": "La recommandation de Svelte 5 est d'utiliser les runes pour l'état réactif partagé ; les stores restent le point d'intégration des bibliothèques et du code hérité qui exposent le contrat subscribe.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "runes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Que fait `get(store)` de `svelte/store` ?",
    "options": [
      "Il renvoie l'objet interne du store",
      "Il renvoie une promesse de la prochaine valeur",
      "Il crée un nouveau store",
      "Il s'abonne une fois, renvoie la valeur courante puis se désabonne"
    ],
    "correctIndex": 3,
    "explanation": "`get` est une lecture ponctuelle : il s'abonne, capture la valeur courante de façon synchrone, puis se désabonne immédiatement.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Que doit renvoyer `subscribe` pour satisfaire le contrat de store ?",
    "options": [
      "Une fonction de désabonnement",
      "La valeur courante",
      "Une promesse",
      "Le store lui-même"
    ],
    "correctIndex": 0,
    "explanation": "Renvoyer une fonction de désabonnement permet aux consommateurs (et à l'auto-abonnement `$`) de se détacher proprement ; l'omettre casse le nettoyage.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Comment les stores interopèrent-ils avec des frameworks qui attendent des observables ?",
    "options": [
      "Ils ne le font pas — c'est réservé à Svelte",
      "Tout objet avec `subscribe` convient, et les stores Svelte peuvent être consommés partout où ce contrat s'applique",
      "Uniquement via fetch",
      "Uniquement via `$state`"
    ],
    "correctIndex": 1,
    "explanation": "Le contrat subscribe, défini par sa structure (duck typing), est la couture d'interopérabilité : les bibliothèques qui exposent des stores façon `[Symbol.observable]` et le préfixe `$` de Svelte parlent tous deux ce langage.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Quel est le cycle de vie start/stop d'un store Svelte ?",
    "options": [
      "Start s'exécute à la création, stop à la suppression de l'import",
      "Les deux s'exécutent à chaque `set`",
      "Start s'exécute à l'arrivée du premier abonné ; stop quand le dernier part",
      "Ils n'existent qu'à la compilation"
    ],
    "correctIndex": 2,
    "explanation": "Les stores démarrent paresseusement (par exemple ouvrent un abonnement ou un minuteur) pour leur premier abonné et se nettoient via stop quand le nombre d'abonnés retombe à zéro.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Pourquoi les modules de stores doivent-ils faire attention à l'endroit où ils sont importés en SSR ?",
    "options": [
      "Les stores ne peuvent pas fonctionner sur le serveur",
      "Les stores sont réservés au client par le compilateur",
      "Le SSR interdit les abonnements",
      "Un store au niveau du module est partagé entre les requêtes sur le serveur, avec un risque de fuite entre utilisateurs"
    ],
    "correctIndex": 3,
    "explanation": "L'état des modules du serveur persiste entre les requêtes ; les données propres à une requête vont donc dans `load` ou les locals, pas dans un store de module partagé — piège classique du SSR.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "server-side-rendering"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "En quoi `$store` est-il compilé dans les composants hérités ?",
    "options": [
      "En une déclaration réactive abonnée via la méthode subscribe du store, désabonnée à la destruction",
      "En une prop",
      "En une variable CSS",
      "En rien — c'est un commentaire"
    ],
    "correctIndex": 0,
    "explanation": "Le préfixe `$` est une syntaxe du compilateur : il génère la gestion abonnement/réabonnement pour que le balisage lisant `$store` reste à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "compiler"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Lequel de ces éléments ne fait PAS partie du contrat de store minimal ?",
    "options": [
      "`subscribe(run)`",
      "`set(value)` sur chaque store",
      "Renvoyer une fonction de désabonnement",
      "Notifier les abonnés lors d'un changement"
    ],
    "correctIndex": 1,
    "explanation": "`set` est propre aux stores accessibles en écriture ; les stores en lecture seule ou dérivés l'omettent volontairement pour empêcher toute écriture.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Que crée `readable(value, start)` ?",
    "options": [
      "Un store accessible en écriture",
      "Un store dérivé",
      "Un store en lecture seule n'exposant que `subscribe`, pour des valeurs qui changent en interne (heure/horloge par exemple)",
      "Un store de promesses"
    ],
    "correctIndex": 2,
    "explanation": "`readable` masque `set` : seul le callback `start(set)` (exécuté au premier abonnement) peut changer la valeur, ce qui modélise des sources comme les horloges ou les capteurs.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Que doit renvoyer la fonction `start` d'un store readable ?",
    "options": [
      "La valeur initiale",
      "Une promesse",
      "Rien — le nettoyage est automatique",
      "Une fonction stop qui nettoie (par exemple efface son intervalle) quand les abonnés partent"
    ],
    "correctIndex": 3,
    "explanation": "Si `start` renvoie une fonction, elle est enregistrée comme nettoyage : Svelte l'appelle quand le dernier abonné se désabonne, ce qui arrête minuteurs et écouteurs.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Pourquoi exposer une horloge en `readable` plutôt qu'en `writable` ?",
    "options": [
      "Les consommateurs ne doivent pas pouvoir régler l'heure — seul `subscribe` est exposé",
      "Les stores writable ne peuvent pas contenir de nombres",
      "Les stores readable sont plus rapides",
      "Les stores writable exigent `$state`"
    ],
    "correctIndex": 0,
    "explanation": "La lecture seule est une frontière d'API : les composants peuvent réagir à l'heure sans pouvoir l'écraser (accidentellement) via `set`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Quand le callback start d'un store readable s'exécute-t-il ?",
    "options": [
      "Toujours à l'import",
      "Quand son premier abonné s'abonne (et de nouveau après retombée à zéro abonné)",
      "À chaque `get`",
      "Uniquement sur le serveur"
    ],
    "correctIndex": 1,
    "explanation": "Le démarrage paresseux signifie qu'un readable non observé ne fait aucun travail — aucun tick d'intervalle tant que rien ne s'abonne réellement.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Quelle valeur initiale `readable(0, ...)` donne-t-il aux abonnés avant tout tick ?",
    "options": [
      "`undefined`",
      "Une erreur",
      "`0` — la valeur initiale fournie est livrée à l'abonnement",
      "Le retour du callback start"
    ],
    "correctIndex": 2,
    "explanation": "Les abonnés reçoivent immédiatement la valeur initiale, puis les mises à jour via la fonction `set` passée à `start`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "En quoi `readable` diffère-t-il d'un store writable dont on n'appelle jamais `set` ?",
    "options": [
      "Les stores readable ne peuvent pas être abonnés avec `$`",
      "Les stores writable se mettent à jour de façon synchrone, les readable de façon asynchrone",
      "Les stores readable sont réservés au SSR",
      "Aucune différence à l'exécution — seule l'API exposée (sans `set`/`update`) change"
    ],
    "correctIndex": 3,
    "explanation": "La différence est la surface publique : readable retire `set`/`update`, transformant une convention (« ne l'appelle pas ») en garantie d'API.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Quel est un usage typique de `readable` pour envelopper une API du navigateur ?",
    "options": [
      "Exposer `prefers-color-scheme` ou l'état en ligne comme valeur abonnable, mise à jour par des écouteurs media/requête",
      "Stocker les valeurs des champs de formulaire",
      "Le routage",
      "Les variables CSS"
    ],
    "correctIndex": 0,
    "explanation": "Les sources d'événements externes correspondent naturellement à readable : `start` attache les écouteurs et appelle `set` à chaque changement ; stop les détache.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Que se passe-t-il si le start d'un readable n'appelle jamais `set` ?",
    "options": [
      "Les abonnés attendent indéfiniment une première valeur",
      "Les abonnés conservent la valeur initiale indéfiniment",
      "Le store lève une erreur",
      "Il les désabonne automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "`set` est l'unique canal de mise à jour ; sans appel, le readable reste simplement à sa valeur initiale.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Peut-on dériver un readable d'un writable pour masquer son setter ?",
    "options": [
      "Non",
      "Uniquement avec `$effect`",
      "Oui — `derived(writable, …)` ou une réexposition via des motifs `readable` constitue la façade en lecture seule habituelle",
      "Uniquement dans `$lib`"
    ],
    "correctIndex": 2,
    "explanation": "La séparation publication/abonnement se fait en exposant des vues dérivées ou readable tout en gardant le writable privé à son module propriétaire.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "derived-stores"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Quel nettoyage la fonction stop d'un readable doit-elle faire pour une source `matchMedia` ?",
    "options": [
      "Remettre la valeur à `null`",
      "Désabonner tous les stores",
      "Recharger la page",
      "Appeler `removeEventListener` pour l'écouteur de changement ajouté dans start"
    ],
    "correctIndex": 3,
    "explanation": "Un démontage symétrique — stop retire ce que `start` a attaché — évite les fuites d'écouteurs quand le dernier composant se désabonne.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Quelles méthodes un store writable expose-t-il en plus de `subscribe` ?",
    "options": [
      "`set(value)` et `update(fn)`",
      "`push` et `pop`",
      "`emit` uniquement",
      "`read` et `write`"
    ],
    "correctIndex": 0,
    "explanation": "`writable` ajoute `set` (remplacer la valeur) et `update` (transformer la valeur courante) et notifie les abonnés que le test de safe-inequality considère comme concernés.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Quand un store writable notifie-t-il les abonnés lors d'un `set` ?",
    "options": [
      "Toujours, même pour des primitives identiques",
      "Quand la nouvelle valeur n'est pas `safe_not_equal` à l'ancienne (selon les règles de référence/inégalité)",
      "Uniquement au tick suivant",
      "Uniquement si un composant écoute avec `$`"
    ],
    "correctIndex": 1,
    "explanation": "Svelte utilise un test d'inégalité sûr : des primitives identiques sautent la notification, tandis que les objets, fonctions et tableaux sont considérés comme potentiellement modifiés.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Que fait `store.update(v => v + 1)` étape par étape ?",
    "options": [
      "Modifie la valeur sur place sans notifier",
      "Crée un nouveau store",
      "Lit la valeur courante, applique la fonction, définit le résultat (selon les règles de notification)",
      "S'abonne définitivement"
    ],
    "correctIndex": 2,
    "explanation": "`update` est `set(fn(valeur_courante))` : pratique pour les transformations, il passe lui aussi par la logique d'égalité et de notification.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Pourquoi muter un objet dans un store writable sans `set` n'actualise-t-il pas l'interface ?",
    "options": [
      "Les mutations sont interdites par le compilateur",
      "Les objets doivent être proxifiés par `$state` dans les stores",
      "Le store est gelé",
      "Les abonnés ne sont notifiés que sur `set`/`update`, et le test de safe-inequality peut même ignorer un set sur la même référence"
    ],
    "correctIndex": 3,
    "explanation": "Les stores notifient sur affectation et ne reposent pas sur un proxy : muter puis définir la même référence peut être ignoré comme « égal » ; passez plutôt un nouvel objet ou utilisez `update` en renvoyant une valeur neuve.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Quelle valeur initiale `writable()` prend-il sans argument ?",
    "options": [
      "`undefined`",
      "`null` imposé",
      "Un objet vide",
      "Une erreur"
    ],
    "correctIndex": 0,
    "explanation": "La valeur initiale est facultative ; l'omettre démarre le store à `undefined` jusqu'au premier `set`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Comment un store writable prend-il en charge un cycle start/stop personnalisé ?",
    "options": [
      "Uniquement via `$effect`",
      "Via un second argument `start(set, update)` renvoyant une fonction stop facultative",
      "Il ne le peut pas",
      "Via `onMount` dans le composant créateur"
    ],
    "correctIndex": 1,
    "explanation": "`writable(value, start)` fonctionne comme readable : start s'exécute au premier abonnement et peut renvoyer un nettoyage pour le dernier désabonnement.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "readable-stores"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Quel bug courant survient quand `update` renvoie la même identité d'objet après mutation ?",
    "options": [
      "Aucun — une mutation notifie toujours",
      "TypeScript le rejette",
      "Les abonnés peuvent ne pas être notifiés car la référence est jugée égale",
      "Cela crée un store dérivé"
    ],
    "correctIndex": 2,
    "explanation": "L'égalité étant basée sur la référence pour les objets, `update(o => { o.x = 1; return o; })` peut être absorbé ; renvoyez un nouvel objet (`{...o, x: 1}`) pour garantir la notification dans les stores.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "En mode runes, qu'est-ce qui remplace un store writable au niveau du module pour l'état partagé ?",
    "options": [
      "Rien ne peut être partagé",
      "Uniquement le contexte",
      "Un `let` global dans le composant",
      "Un module `.svelte.ts` exportant un `$state` (souvent dans une classe) lu directement par les composants"
    ],
    "correctIndex": 3,
    "explanation": "Un `$state` de module offre une réactivité partagée sans plomberie d'abonnement — l'équivalent moderne du singleton writable.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "state-runes"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Quand faut-il s'abonner manuellement (au lieu de `$store`) ?",
    "options": [
      "Dans le code de module ou hors composant, dans les effets, ou quand il faut explicitement la poignée de désabonnement",
      "Jamais dans Svelte 5",
      "Uniquement sur le serveur",
      "Uniquement pour les stores readable"
    ],
    "correctIndex": 0,
    "explanation": "En dehors du balisage d'un composant il n'y a pas d'auto-abonnement `$` : le code appelle `subscribe` (ou `get` pour une lecture ponctuelle) et gère lui-même le nettoyage.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Que fait un second `set` avec la même primitive sur les abonnés ?",
    "options": [
      "Il notifie deux fois",
      "Le second appel ne notifie pas (égalité sûre)",
      "Il lève une exception",
      "Il les désabonne"
    ],
    "correctIndex": 1,
    "explanation": "Des primitives identiques court-circuitent la notification, ce qui évite des re-rendus superflus quand un store reçoit la valeur qu'il détient déjà.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "performance"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Que crée `derived(source, fn)` ?",
    "options": [
      "Un store accessible en écriture",
      "Une promesse",
      "Un store en lecture seule dont la valeur est calculée à partir d'un ou plusieurs stores sources",
      "Un composant"
    ],
    "correctIndex": 2,
    "explanation": "`derived` s'abonne à ses sources et recalcule puis republie quand elles changent, en n'exposant que `subscribe` aux consommateurs.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Quelle signature prend la forme à un argument du callback d'un store dérivé ?",
    "options": [
      "`(set, update)`",
      "`(subscribe) => unsubscribe`",
      "`(value, store) => ...` uniquement",
      "`(value) => newValue` recevant l'instantané de la source"
    ],
    "correctIndex": 3,
    "explanation": "La forme courante `derived($src, v => ...)` publie la valeur renvoyée à chaque changement des sources ; d'autres surcharges utilisent un callback `set` pour un calcul asynchrone ou en plusieurs étapes.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "`derived` peut-il prendre plusieurs stores sources ?",
    "options": [
      "Oui — passez un tableau de stores ; le callback reçoit le tableau de leurs valeurs",
      "Non — exactement un",
      "Uniquement en imbriquant des derived",
      "Deux au maximum"
    ],
    "correctIndex": 0,
    "explanation": "`derived([a, b], ([av, bv]) => ...)` recalcule quand l'une des sources listées change : l'équivalent, à l'ère des stores, d'un `$derived` à plusieurs dépendances.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Quand un store dérivé s'abonne-t-il à ses sources ?",
    "options": [
      "Immédiatement à la création, pour toujours",
      "Paresseusement tant qu'il a des abonnés ; il se désabonne en amont quand son propre compteur tombe à zéro",
      "Uniquement sur le serveur",
      "Uniquement quand `get` est appelé"
    ],
    "correctIndex": 1,
    "explanation": "Les stores dérivés sont paresseux : aucun abonnement en amont (ni aucun recalcul) n'a lieu tant que personne ne s'abonne en aval.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "performance"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Pourquoi exposer un état via `derived` plutôt que le writable lui-même ?",
    "options": [
      "Les stores dérivés sont modifiables en coulisses",
      "Les valeurs dérivées se recalculent toujours de façon synchrone",
      "Pour publier une vue calculée en lecture seule (liste filtrée, total, etc.) sans exposer le setter",
      "Les writables ne peuvent pas être importés"
    ],
    "correctIndex": 2,
    "explanation": "La façade dérivée impose un flux à sens unique : les sources sont écrites par leurs propriétaires, l'extérieur ne fait qu'observer la vue calculée.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Quel est le remplaçant par runes d'un store dérivé simple ?",
    "options": [
      "`$effect`",
      "`readable`",
      "Un writable synchronisé à la main",
      "Un `$derived` calculé à partir de `$state`"
    ],
    "correctIndex": 3,
    "explanation": "En mode runes, le même calcul est une expression ou une valeur `$derived` — paresseuse, mise en cache et suivant ses dépendances sans plomberie de store.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "derived-runes"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Qu'active la forme callback `derived(src, ($v, set) => { ... })` que la forme à valeur de retour n'offre pas ?",
    "options": [
      "Une publication asynchrone ou en plusieurs étapes : appeler `set` quand le résultat est prêt et renvoyer une fonction de nettoyage",
      "Rien ; elles sont identiques",
      "La liaison bidirectionnelle",
      "La sûreté SSR"
    ],
    "correctIndex": 0,
    "explanation": "La surcharge à callback `set` permet des dérivations asynchrones (requête puis publication) et le renvoi d'un démontage pour le travail en cours.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Que se passe-t-il en aval quand un calcul dérivé renvoie une primitive égale ?",
    "options": [
      "Les abonnés sont forcés de se réexécuter quand même",
      "Le test d'égalité sûr peut sauter la notification en aval, ce qui évite les cascades",
      "La source se désabonne",
      "Une erreur est levée"
    ],
    "correctIndex": 1,
    "explanation": "Les stores dérivés publient via le même filtre d'égalité, donc un résultat inchangé (le même booléen par exemple) ne fait pas tourner les abonnés en aval.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Quel motif garde un total dérivé synchronisé quand la liste source elle-même est remplacée ?",
    "options": [
      "Un sondage avec `setInterval`",
      "Une lecture unique avec `get` au démarrage",
      "S'abonner via `derived(list, $list => $list.reduce(...))` — le remplacement notifie les abonnés",
      "Muter le tableau puis appeler `set` avec la même référence"
    ],
    "correctIndex": 2,
    "explanation": "Le remplacement publie une nouvelle référence, le dérivé recalcule et les consommateurs se mettent à jour — la réactivité fondée sur l'affectation pour laquelle les stores ont été conçus.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Un store dérivé peut-il servir de source à un autre `derived` ?",
    "options": [
      "Non — les sources doivent être modifiables",
      "Uniquement avec le préfixe `$`",
      "Uniquement dans les composants",
      "Oui — les dérivés se chaînent, chacun s'abonnant paresseusement en amont"
    ],
    "correctIndex": 3,
    "explanation": "Tout ce qui possède `subscribe` peut servir de source : des chaînes comme `derived(derived(a, …), …)` construisent donc des graphes de calcul sur les stores.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Que font `setContext`/`getContext` de `svelte` ?",
    "options": [
      "Passer des données dans l'arbre des composants par clé sans prop drilling, limité aux descendants",
      "Persister l'état dans localStorage",
      "Créer un store automatiquement",
      "Remplacer l'arbre DOM"
    ],
    "correctIndex": 0,
    "explanation": "Le contexte est une map par arbre : un `setContext(key, value)` d'un ancêtre est récupérable par `getContext(key)` dans les descendants pendant l'initialisation du composant.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Quand `getContext` doit-il être appelé ?",
    "options": [
      "À tout moment, même dans les gestionnaires d'événements",
      "De manière synchrone pendant l'initialisation du composant (au niveau supérieur du script d'instance)",
      "Uniquement dans `$effect`",
      "Dans `<script module>`"
    ],
    "correctIndex": 1,
    "explanation": "`getContext` lit la map de contexte du composant actuel, qui n'existe que pendant l'init ; l'appeler plus tard (gestionnaires/effets) n'a aucun composant propriétaire et échoue.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Quels types de clés sont recommandés pour le contexte dans du code typé ?",
    "options": [
      "Uniquement des chaînes",
      "Uniquement des nombres",
      "Toute valeur ; les symboles ou les objets uniques créent des clés typées à l'abri des collisions",
      "Uniquement des références de composants"
    ],
    "correctIndex": 2,
    "explanation": "Les clés de contexte sont des clés de `Map` : un `Symbol()` ou un objet au niveau du module évite les collisions entre bibliothèques et offre un endroit pour attacher le type de la valeur.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "svelte-typescript"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Si un descendant appelle `setContext` avec la même clé qu'un ancêtre, qui voit quoi ?",
    "options": [
      "La valeur de l'ancêtre est écrasée partout",
      "Cela lève une erreur sur les clés dupliquées",
      "Le contexte est global, donc tout le monde voit la dernière valeur définie",
      "Les descendants de ce composant voient la valeur la plus proche ; frères et ancêtres ne sont pas affectés"
    ],
    "correctIndex": 3,
    "explanation": "Le contexte est hérité par copie/prototype le long de l'arbre : masquer une clé n'affecte que ce sous-arbre, ce qui permet aux fournisseurs imbriqués de remplacer les points de terminaison de thème.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Comment rendre les valeurs de contexte réactives en mode runes ?",
    "options": [
      "Stocker `$state`/une classe réactive (ou un store) dans le contexte et le lire dans les descendants",
      "En appelant `setContext` à répétition",
      "Le contexte est automatiquement réactif pour les objets ordinaires",
      "Uniquement via `bind:`"
    ],
    "correctIndex": 0,
    "explanation": "Le contexte transporte une référence ; la réactivité vient de ce que vous y placez — un objet/classe `$state` (ou un store hérité) met naturellement à jour les descendants.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Que vérifie `hasContext(key)` ?",
    "options": [
      "Si une valeur existe dans localStorage",
      "Si le contexte hérité du composant actuel contient la clé",
      "Si le DOM contient l'élément",
      "Si un store est inscriptible"
    ],
    "correctIndex": 1,
    "explanation": "`hasContext` permet de détecter gracieusement les fournisseurs optionnels, de sorte que les descendants peuvent revenir à des valeurs par défaut lorsqu'aucun ancêtre n'a défini la clé.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Quels composants peuvent accéder à une valeur définie par `setContext` dans un parent ?",
    "options": [
      "Uniquement les enfants directs",
      "Les frères de l'ancêtre",
      "Tous les descendants (enfants, petits-enfants, …) pendant leur initialisation",
      "Le parent lui-même après la définition"
    ],
    "correctIndex": 2,
    "explanation": "L'héritage coule strictement vers le bas : tout le sous-arbre sous le fournisseur peut récupérer la valeur, tandis que les ancêtres/frères ne le peuvent pas.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Quel est un cas d'utilisation typique du contexte en dehors du thème ?",
    "options": [
      "Uniquement une table de routage",
      "Des noms de classes CSS-in-JS",
      "Des sessions serveur",
      "Fournir un client API, un état de formulaire ou des données d'étapes d'assistant à tout un sous-arbre"
    ],
    "correctIndex": 3,
    "explanation": "Toute capacité ambiante partagée par un sous-arbre — clients, navigation, état de formulaire en plusieurs étapes — convient mieux au contexte qu'au prop drilling à travers les intermédiaires.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Pourquoi muter un objet ordinaire stocké dans le contexte n'est-il pas réactif en soi ?",
    "options": [
      "Le contexte n'est que du transport ; sans enveloppe `$state`/store, les lectures ne suivent pas les mutations",
      "Le contexte gèle les valeurs",
      "Les descendants copient les valeurs par valeur",
      "Les valeurs de contexte sont uniquement des chaînes"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs de contexte sous forme d'objets ordinaires sont des références statiques ; enveloppez l'état dans `$state` (ou un store) avant de définir le contexte si les descendants doivent réagir.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "reactivity"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "En quoi le contexte diffère-t-il d'un export singleton au niveau du module ?",
    "options": [
      "Ils sont identiques",
      "Le contexte est limité à un arbre/une instance de composant (sûr pour plusieurs instances et isolé en SSR), un export de module est partagé dans tout le processus",
      "Le contexte ne fonctionne que côté serveur",
      "Les exports de module ne peuvent pas contenir de fonctions"
    ],
    "correctIndex": 1,
    "explanation": "Le périmètre par arbre est le point essentiel : deux montages (ou deux requêtes SSR) reçoivent chacun leurs propres valeurs de contexte, contrairement à l'état partagé du module.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "server-side-rendering"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Que sont exactement les « runes » dans Svelte 5 ?",
    "options": [
      "Des classes CSS ajoutées par le compilateur",
      "Des attributs HTML",
      "Des fonctions reconnues par le compilateur (`$state`, `$props`, `$derived`, `$effect`, …) qui optent le code pour la réactivité",
      "Des plugins de build"
    ],
    "correctIndex": 2,
    "explanation": "Les runes ne sont pas tant une API de bibliothèque à l'exécution que de la magie du compilateur : le compilateur reconnaît les appels préfixés par `$` et les recâble vers des signaux/effets.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Les runes doivent-elles être importées ?",
    "options": [
      "Oui — `import { $state } from 'svelte'`",
      "Seul `$effect` doit être importé",
      "Via un import de plugin Vite",
      "Non — ce sont des globaux reconnus par le compilateur dans les fichiers `.svelte`/`.svelte.ts`"
    ],
    "correctIndex": 3,
    "explanation": "Les runes sont reconnues syntaxiquement par le compilateur Svelte dans les fichiers compatibles runes ; rien n'est importé pour utiliser `$state` et ses semblables.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Dans quels fichiers les runes sont-elles reconnues ?",
    "options": [
      "Les fichiers `.svelte` et les modules `.svelte.js`/`.svelte.ts`",
      "N'importe quel fichier `.js` automatiquement",
      "Uniquement les fichiers `.ts`",
      "À l'intérieur des blocs `<style>`"
    ],
    "correctIndex": 0,
    "explanation": "Le compilateur traite spécialement les composants `.svelte` et les modules de runes (`.svelte.*`) ; un `.js` ordinaire n'a pas de magie `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "components"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Que se passe-t-il si vous utilisez `$state` dans un fichier `.ts` ordinaire (pas `.svelte.ts`) ?",
    "options": [
      "Cela fonctionne à l'identique",
      "C'est traité comme un identifiant ordinaire/une erreur — aucun câblage de réactivité",
      "Le bundler le convertit automatiquement",
      "Cela devient une variable CSS"
    ],
    "correctIndex": 1,
    "explanation": "La reconnaissance des runes dépend du type de fichier : les helpers partagés entre composants qui ont besoin de `$state` doivent vivre dans des modules `.svelte.ts`.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "svelte-typescript"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Quelle paire de runes remplace le plus directement le câblage manuel hérité « props vers le bas, événements vers le haut » ?",
    "options": [
      "`$state` + `$effect`",
      "`$derived` + `$inspect`",
      "`$props` (y compris `$bindable`) + les props callback",
      "`$effect.root` + `untrack`"
    ],
    "correctIndex": 2,
    "explanation": "`$props` reçoit les entrées (éventuellement liables) et les props callback émettent vers le haut — le cœur documenté du flux de données des runes.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "props"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "À quoi sert `$inspect` ?",
    "options": [
      "À la télémétrie de production",
      "À l'inspection de types",
      "À interroger le DOM",
      "À journaliser en profondeur des valeurs réactives pendant le développement (comme un `console.log` réactif)"
    ],
    "correctIndex": 3,
    "explanation": "`$inspect(value)` journalise la valeur (profondément réactive) à chaque changement — une rune de débogage retirée des builds de production.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "devtools"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Pourquoi les runes sont-elles appelées « magie du compilateur » plutôt qu'une bibliothèque ?",
    "options": [
      "Elles sont mises en œuvre en transformant vos appels `$` en câblage signal/effet à la compilation",
      "Elles utilisent des extensions de navigateur",
      "Elles sont écrites en WebAssembly",
      "Elles requièrent un plugin Babel"
    ],
    "correctIndex": 0,
    "explanation": "Le compilateur réécrit les appels de runes en primitives réactives, ce qui explique pourquoi les runes ne fonctionnent que dans les fichiers qu'il traite comme des modules Svelte/de runes.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Un composant peut-il mélanger runes et réactivité héritée `$:` ?",
    "options": [
      "Oui, librement dans un même composant",
      "Non — un composant est soit en mode runes, soit en mode hérité (l'utilisation de runes le bascule)",
      "Uniquement si `$props` est évité",
      "Uniquement dans les routes SvelteKit"
    ],
    "correctIndex": 1,
    "explanation": "Le mode est par composant : utiliser une rune quelconque opte le composant pour la sémantique des runes, où un `let` ordinaire n'est pas réactif et `$:` n'est pas le modèle.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactive-statements"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Que fournit `$effect.root(...)` ?",
    "options": [
      "Un point d'entrée serveur",
      "Une classe CSS racine",
      "Une portée d'effets utilisable hors composants (par ex. dans une classe/un module `.svelte.ts`) avec suppression manuelle",
      "Un garde de route"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.root` crée une racine réactive détachée afin que les effets puissent s'exécuter dans des modules/classes, retournant une fonction de nettoyage que le propriétaire doit appeler.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Quelle affirmation sur les runes et le SSR est correcte ?",
    "options": [
      "Les runes sont uniquement côté client ; les composants SSR ne peuvent pas les utiliser",
      "Le SSR désactive `$derived`",
      "Les runes requièrent l'hydratation pour être compilées",
      "Les runes fonctionnent en SSR ; le rendu serveur utilise les mêmes déclarations réactives sans que les effets se déclenchent de la même façon"
    ],
    "correctIndex": 3,
    "explanation": "Le mode runes est le modèle actuel pour le rendu serveur comme client ; les effets ne s'exécutent simplement pas pendant le SSR comme ils le font au montage.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "Que retourne `$state` pour un argument objet ?",
    "options": [
      "Un proxy profondément réactif l'enveloppant (les objets ordinaires/tableaux/instances de classe sont proxifiés)",
      "Le même objet inchangé",
      "Une copie gelée",
      "Un store"
    ],
    "correctIndex": 0,
    "explanation": "`$state(obj)` proxifie les objets afin que les lectures/écritures imbriquées soient suivies/notifiées, tandis que les primitives deviennent des variables adossées à des signaux.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "Quand `$state.raw` serait-il préférable à `$state` pour un tableau ?",
    "options": [
      "Jamais — `.raw` est déprécié",
      "Lorsque le suivi des mutations profondes est inutile et que seule la réassignation doit déclencher les mises à jour (par ex. des données volumineuses/externes)",
      "Pour tous les tableaux par défaut",
      "Uniquement côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "`$state.raw` ne rend réactive que la réassignation, évitant la surcharge du proxy pour les valeurs traitées de manière immuable ou gérées ailleurs.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Que produit `$state.snapshot(proxy)` ?",
    "options": [
      "Une vue proxy vivante",
      "Un store",
      "Un clone ordinaire dépourvu de proxy des valeurs actuelles, détaché de la réactivité",
      "Le prototype de classe de l'objet"
    ],
    "correctIndex": 2,
    "explanation": "Le snapshot dénude les proxies en données ordinaires — essentiel avant d'envoyer l'état à des API, au stockage ou à des frontières de type `structuredClone`.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Comment `$state` traite-t-il une instance de classe avec des méthodes ?",
    "options": [
      "Les méthodes deviennent inutilisables",
      "Les instances sont converties en objets ordinaires",
      "Seuls les champs statiques sont réactifs",
      "Les propriétés propres énumérables sont rendues réactives ; les méthodes continuent de fonctionner et peuvent lire/écrire les champs suivis"
    ],
    "correctIndex": 3,
    "explanation": "Les instances de classe proxifiées conservent leur prototype/leurs méthodes tandis que l'accès aux champs est suivi, ce qui permet des classes réactives utilisées directement comme état de composant.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "Quel est le motif correct pour un `$state` partagé entre composants ?",
    "options": [
      "Déclarer `$state` dans un module `.svelte.ts` (souvent exporté depuis une instance de classe) et l'importer",
      "Exporter un `let` depuis un fichier de composant",
      "Utiliser des globaux `window`",
      "Copier les valeurs via les props à chaque rendu"
    ],
    "correctIndex": 0,
    "explanation": "Les modules réactifs sont le singleton de l'ère des runes : importer la même liaison `$state` partout partage une seule source réactive.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "context"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "Réassigner une primitive `$state` à une valeur égale notifie-t-il les dépendants ?",
    "options": [
      "Toujours",
      "Non — les écritures de même valeur sont ignorées (égalité sûre)",
      "Uniquement côté client",
      "Uniquement pour les nombres"
    ],
    "correctIndex": 1,
    "explanation": "Comme pour les stores, écrire une primitive égale ne salit pas les dépendants, ce qui évite des réexécutions d'effets inutiles.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "Que deviennent les proxys `$state` imbriqués dans `structuredClone` ?",
    "options": [
      "Ils se clonent bien comme proxys",
      "`structuredClone` les dénude automatiquement",
      "Les proxys ne peuvent pas être clonés — faites d'abord un snapshot avec `$state.snapshot`",
      "Cela lève une erreur uniquement en dev"
    ],
    "correctIndex": 2,
    "explanation": "Le clonage/la sérialisation natifs échouent sur les proxys, d'où l'étape explicite de snapshot avant le clone structuré, le JSON vers le stockage ou postMessage.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "Comment initialiser `$state` à partir d'une prop pour que les modifications locales ne combattent pas les mises à jour de prop ?",
    "options": [
      "`let local = $state(prop)` puis ne jamais toucher à nouveau à prop — cela fait un snapshot unique, les changements ultérieurs de prop ne se synchronisent pas",
      "Utiliser `$effect` pour copier chaque changement de prop dans l'état local",
      "Déclarer plutôt la prop `$bindable`",
      "Envelopper la prop dans `$derived` pour un miroir en lecture seule ; les copies locales modifiables requièrent une logique de synchronisation explicite"
    ],
    "correctIndex": 3,
    "explanation": "`$state(prop)` ne capture que la valeur initiale. Les miroirs modifiables sont un anti-motif sauf si vous synchronisez délibérément (effet) ou rendez la prop liables — les miroirs en lecture seule devraient être `$derived`..",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "props"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "Que permet `let items = $state([])` que `let items = []` ordinaire ne permet pas ?",
    "options": [
      "`items.push(...)` dans les gestionnaires de balisage ajoute réactivement des lignes, car le tableau est proxifié",
      "Le tri automatique",
      "La persistance JSON",
      "Le rendu serveur"
    ],
    "correctIndex": 0,
    "explanation": "Le tableau proxifié suit les lectures de longueur/d'index, de sorte que push/splice mettent à jour `{#each}` et les dérivés sans réassignation.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "Quand `$state` sur un champ de classe est-il le bon choix ?",
    "options": [
      "Jamais — les champs ne peuvent pas être réactifs",
      "Lors de la modélisation d'un objet réactif réutilisable (timer, panier, lecteur) partagé par les composants via son instance",
      "Uniquement pour les primitives",
      "Uniquement pendant le SSR"
    ],
    "correctIndex": 1,
    "explanation": "Les classes réactives encapsulent l'état et le comportement dans des modules `.svelte.ts` ; les composants détiennent une instance et les lectures du template restent suivies.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Quel ensemble de dépendances une expression `$derived` suit-elle ?",
    "options": [
      "Uniquement les variables déclarées avec `$state`",
      "Les variables listées dans un argument tableau",
      "Toute valeur réactive lue de manière synchrone pendant son évaluation (props/état/autres dérivés)",
      "Toutes les props toujours"
    ],
    "correctIndex": 2,
    "explanation": "Le suivi est dynamique : les signaux lus pendant le calcul du dérivé deviennent ses dépendances jusqu'au prochain recalcul.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "Un `$derived` peut-il dépendre d'un autre `$derived` (enchaînement) ?",
    "options": [
      "Non — uniquement des sources `$state`",
      "Uniquement sur deux niveaux de profondeur",
      "Uniquement via `$effect`",
      "Oui — les dérivés forment des chaînes/graphes, recalculant en aval paresseusement"
    ],
    "correctIndex": 3,
    "explanation": "Le dérivé de dérivé est un usage normal de graphe de signaux : changer la racine salit la chaîne, et les lectures tirent des valeurs fraîches à travers elle.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "Qu'ajoute `$derived.by(fn)` par rapport à `$derived(expr)` ?",
    "options": [
      "Un corps de fonction pour des calculs à plusieurs instructions/en boucle, avec la même sémantique paresseuse/en cache",
      "Rien",
      "L'exécution automatique de `$effect`",
      "La liaison bidirectionnelle"
    ],
    "correctIndex": 0,
    "explanation": "`$derived.by` existe pour les calculs qui requièrent des instructions (accumulation, branchements) plutôt qu'une seule expression.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Peut-on écrire dans une valeur `$derived` (la réassigner) ?",
    "options": [
      "Oui, comme `$state`",
      "Non — les dérivés sont des valeurs calculées en lecture seule ; assignez plutôt l'état sous-jacent",
      "Uniquement avec `$bindable`",
      "Uniquement dans les effets"
    ],
    "correctIndex": 1,
    "explanation": "Les dérivés sont des projections pures : y écrire combattrait leur recalcul, le compilateur/l'exécution les traitent donc comme en lecture seule.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "Quand un dérivé est-il recalculé si personne ne le lit après le changement d'une dépendance ?",
    "options": [
      "Immédiatement, toujours",
      "À la prochaine trame d'animation quoi qu'il arrive",
      "Pas avant sa lecture (ou qu'un effet qui en dépend en ait besoin) — la paresse est le point essentiel",
      "Uniquement au démontage"
    ],
    "correctIndex": 2,
    "explanation": "L'évaluation par tirage signifie que les dérivés non lus ne coûtent rien après invalidation ; ils se recalculent à la demande.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "Que casse une écriture d'un callback `$derived.by` vers le `$state` même qu'il lit ?",
    "options": [
      "Rien — les écritures sont ignorées",
      "TypeScript interdit toutes les écritures dans les dérivés",
      "Cela devient `$state.raw`",
      "Cela peut boucler : l'écriture salit le dérivé/effet qui se recalcule et écrit à nouveau"
    ],
    "correctIndex": 3,
    "explanation": "Les dérivés doivent être des fonctions pures de leurs entrées ; les écritures à effets de bord créent des boucles de rétroaction (le compilateur peut avertir/lever une erreur sur les écritures possédant l'état).",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "Comment `untrack` modifie-t-il les dépendances d'un dérivé ?",
    "options": [
      "Les lectures à l'intérieur de `untrack(...)` ne sont pas enregistrées comme dépendances de ce dérivé",
      "Cela ajoute toutes les lectures comme dépendances",
      "Cela désactive le dérivé",
      "Cela rend le dérivé eager"
    ],
    "correctIndex": 0,
    "explanation": "Envelopper une lecture dans `untrack` permet à un dérivé d'observer une valeur (initiale/par défaut) sans s'abonner à ses changements futurs.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un problème de « dépendance en losange » dans les graphes de dérivés et comment les signaux évitent-ils les glitchs ?",
    "options": [
      "Les losanges sont des formes CSS",
      "Deux chemins vers une valeur causent des lectures intermédiaires incohérentes ; les graphes de signaux se propagent en ordre topologique, évitant les états glitch",
      "Ils ne causent que des nœuds DOM dupliqués",
      "Les signaux ne peuvent pas former de losanges"
    ],
    "correctIndex": 1,
    "explanation": "Lorsque A alimente B et C qui alimentent tous deux D, des systèmes push naïfs peuvent exposer des valeurs anciennes/nouvelles mélangées ; les signaux push-pull de Svelte se stabilisent de manière cohérente avant l'exécution des effets.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "Les callbacks `$derived` doivent-ils être synchrones ?",
    "options": [
      "Non — ils peuvent utiliser await",
      "Uniquement avec `.by`",
      "Oui — les dérivés sont des calculs synchrones ; le travail asynchrone appartient aux effets/à l'état de promesse",
      "Uniquement côté client"
    ],
    "correctIndex": 2,
    "explanation": "Un dérivé retourne une valeur maintenant ; les résultats asynchrones requièrent un effet écrivant dans `$state` (ou un bloc await), pas un dérivé asynchrone.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "Que signifie la mise en cache pour un dérivé lu deux fois dans un même tick ?",
    "options": [
      "Il se recalcule deux fois",
      "Il retourne `undefined` la deuxième fois",
      "Le cache ne s'applique qu'aux props",
      "La deuxième lecture retourne le résultat mémorisé calculé lors de la première"
    ],
    "correctIndex": 3,
    "explanation": "La mémorisation par cycle sale signifie qu'un seul calcul sert tous les lecteurs jusqu'à ce qu'une dépendance change réellement.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "Quand un `$effect` s'exécute-t-il pour la première fois dans un composant monté ?",
    "options": [
      "Après le montage, une fois la configuration initiale du DOM/des effets terminée (pas pendant le rendu initial)",
      "Pendant le SSR",
      "Jamais automatiquement",
      "Uniquement après le premier clic"
    ],
    "correctIndex": 0,
    "explanation": "`$effect` s'exécute après le montage du composant côté client ; côté serveur les effets ne s'exécutent pas, c'est pourquoi le travail réservé au navigateur y appartient ou dans les actions.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "Que fait le retour d'une fonction depuis `$effect` ?",
    "options": [
      "Retourne la valeur de l'effet",
      "Enregistre un nettoyage exécuté avant la prochaine exécution de l'effet et au démontage",
      "Rend l'effet asynchrone",
      "Désabonne le composant"
    ],
    "correctIndex": 1,
    "explanation": "La fonction retournée est le nettoyage : entre les réexécutions et à la destruction, afin que chaque exécution puisse libérer intervalles/écouteurs/abonnements.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "Qu'est-ce qui distingue `$effect.pre` d'un `$effect` ordinaire ?",
    "options": [
      "`.pre` s'exécute côté serveur",
      "`.pre` ne concerne que les props",
      "`.pre` s'exécute avant les mises à jour du DOM (de manière synchrone avec le changement d'état), un `$effect` ordinaire après la mise à jour du DOM",
      "Un `$effect` ordinaire ne s'exécute jamais"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.pre` s'exécute avant le flush du DOM, pour mesurer/journaliser l'état avant mise à jour ; les effets normaux observent le monde post-mise à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "Que rapporte `$effect.tracking()` ?",
    "options": [
      "Combien d'effets existent",
      "Le nœud DOM du composant",
      "Si le suivi est activé globalement pour toujours",
      "Si le code se trouve actuellement dans une portée suivie (effet/dérivé/contexte de rendu SSR)"
    ],
    "correctIndex": 3,
    "explanation": "Cela répond à « suis-je suivi maintenant ? » — utilisé pour décider d'appliquer `untrack` ou de s'abonner conditionnellement dans du code de bibliothèque.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "Pourquoi les effets devraient-ils éviter d'écrire l'état qu'ils lisent aussi ?",
    "options": [
      "Cela crée des boucles incontrôlées (lecture → écriture → salissure → réexécution → écriture …) sauf garde par égalité/conditions",
      "Ils ne peuvent pas écrire l'état du tout",
      "Les effets sont en lecture seule selon le compilateur",
      "Les écritures sont silencieusement abandonnées"
    ],
    "correctIndex": 0,
    "explanation": "Les effets auto-déclenchés sont le bug de boucle classique ; protégez par une condition, faites `untrack` de la lecture côté écriture, ou déplacez la logique dans `$derived`/les gestionnaires.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "Quel est le but de `$effect.root(fn)` hors composants ?",
    "options": [
      "Rendre une route racine",
      "Créer une portée réactive autonome dont les effets s'exécutent jusqu'à l'appel du nettoyage retourné",
      "Remplacer `onMount` dans les composants",
      "Hydrater le HTML SSR"
    ],
    "correctIndex": 1,
    "explanation": "Le code de module/classe qui a besoin d'effets (synchroniser un store, surveiller l'état) les enveloppe dans une racine et possède sa destruction.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "runes"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "Comment les dépendances d'un `$effect` sont-elles déterminées ?",
    "options": [
      "Un argument tableau de dépendances",
      "Chaque `$state` du composant",
      "Dynamiquement : les signaux lus de manière synchrone pendant l'exécution de l'effet",
      "Uniquement les props"
    ],
    "correctIndex": 2,
    "explanation": "Comme les dérivés, les effets suivent les lectures effectuées à chaque exécution — les lectures conditionnelles s'abonnent conditionnellement, sans tableau nécessaire.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "Que réalise `untrack(() => someState)` à l'intérieur d'un effet ?",
    "options": [
      "Désabonne l'effet de tout",
      "Met le composant en pause",
      "Supprime l'état",
      "Lit la valeur actuelle sans faire réexécuter cet effet lors des changements futurs"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` observe en douceur : l'effet peut utiliser la dernière valeur à l'exécution sans la compter parmi ses déclencheurs.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Quand `$effect` est-il le mauvais outil et `$derived` le bon ?",
    "options": [
      "Pour tout calcul d'une valeur à partir de l'état (transformation pure)",
      "Pour les appels fetch",
      "Pour mesurer le DOM après le paint",
      "Pour la journalisation"
    ],
    "correctIndex": 0,
    "explanation": "Les effets servent aux effets de bord (synchronisation externe, journalisation, abonnements) ; dériver une valeur est le travail de `$derived` — utiliser des effets pour copier l'état invite aux boucles et aux cycles supplémentaires.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "derived-runes"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "Que deviennent les abonnements d'un `$effect` lorsque son composant se démonte ?",
    "options": [
      "Ils persistent jusqu'au rechargement de la page",
      "Les fonctions de nettoyage s'exécutent et l'effet est automatiquement détruit",
      "Les effets deviennent globaux",
      "Seuls les effets `.pre` se détruisent"
    ],
    "correctIndex": 1,
    "explanation": "Les effets possédés par le composant sont limités à la durée de vie du composant : le démontage exécute leurs nettoyages et arrête les réexécutions.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "Que garantit `onMount` quant au moment d'exécution ?",
    "options": [
      "Il s'exécute pendant le SSR avant le rendu",
      "Il s'exécute avant l'évaluation des props",
      "Le callback s'exécute après le premier rendu du composant dans le DOM (client uniquement)",
      "Il s'exécute à chaque mise à jour"
    ],
    "correctIndex": 2,
    "explanation": "`onMount` se déclenche une fois après l'insertion initiale dans le DOM côté client, de sorte que les mesures DOM/le focus et les API du navigateur y sont sûrs (pas côté serveur).",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Que peut retourner `onMount` ?",
    "options": [
      "Une promesse qui bloque le rendu",
      "De nouvelles props",
      "Rien — les retours sont ignorés",
      "Une fonction de nettoyage exécutée au démontage"
    ],
    "correctIndex": 3,
    "explanation": "Retourner une fonction depuis `onMount` enregistre un nettoyage exécuté au démontage du composant — l'équivalent hérité d'un nettoyage `$effect`.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "Que fait `onDestroy` dans Svelte 5 ?",
    "options": [
      "Il s'exécute au démontage du composant, y compris dans les composants hérités",
      "C'est l'endroit recommandé pour le nouveau nettoyage (préférez le retour de `$effect`)",
      "Il s'exécute à chaque mise à jour",
      "Il empêche le démontage"
    ],
    "correctIndex": 0,
    "explanation": "`onDestroy` fonctionne toujours pour le nettoyage ; le code moderne en runes retourne généralement un nettoyage depuis `$effect`, qui gère aussi les réexécutions entre mises à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "Quand `beforeUpdate`/`afterUpdate` (hérités) s'exécutent-ils par rapport aux changements du DOM ?",
    "options": [
      "Uniquement au montage",
      "`beforeUpdate` juste avant le patch du DOM, `afterUpdate` juste après — tous deux à chaque mise à jour réactive",
      "Avant la compilation",
      "Uniquement côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks de mise à jour hérités encadrent la phase de patch du DOM à chaque mise à jour ; en mode runes, `$effect.pre`/`$effect` couvrent ces besoins à une granularité plus fine.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Pourquoi l'enregistrement du contexte/du cycle de vie doit-il avoir lieu pendant l'initialisation du composant plutôt que dans `onMount` ?",
    "options": [
      "Les fonctions ne peuvent pas être appelées plus tard",
      "Le compilateur les supprime",
      "Les callbacks `onMount` s'exécutent après la fermeture de l'enregistrement en phase d'init (hooks/contexte)",
      "Ils s'exécuteraient côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "L'enregistrement des hooks/du contexte est lié au composant en cours d'initialisation ; au moment du montage cette fenêtre est fermée, les appels `getContext`/`setContext`/`onMount` appartiennent donc au niveau supérieur du script d'instance.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "context"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "Quel est le remplacement de l'ère des runes pour la plupart des motifs `onMount`+nettoyage ?",
    "options": [
      "`onDestroy` toujours",
      "`beforeUpdate`",
      "Un abonnement à un store",
      "`$effect` retournant une fonction de nettoyage"
    ],
    "correctIndex": 3,
    "explanation": "`$effect` couvre la configuration au montage (il s'exécute après le montage) ainsi que le nettoyage à la réexécution, absorbant la paire courante onMount/nettoyage.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "`onMount` s'exécute-t-il pendant le rendu côté serveur ?",
    "options": [
      "Non — le SSR rend du balisage sans montage ; les hooks de montage sont réservés au client",
      "Oui, avant l'envoi du HTML",
      "Uniquement pour les îlots",
      "Uniquement avec l'hydratation"
    ],
    "correctIndex": 0,
    "explanation": "Le SSR produit des chaînes HTML sans cycle de vie DOM, le travail navigateur de `onMount` (et de `$effect`) doit donc être limité au client/à la phase d'hydratation.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "server-side-rendering"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "Quelle garantie d'ordre existe entre les callbacks `onMount` parent et enfant ?",
    "options": [
      "Le parent d'abord, puis les enfants",
      "Les enfants se montent (et leur `onMount` s'exécute) avant le parent",
      "Un ordre aléatoire",
      "Seul celui de la racine s'exécute"
    ],
    "correctIndex": 1,
    "explanation": "Le montage se termine de bas en haut : les enfants les plus profonds finissent en premier, puis les ancêtres — le `onMount` d'un parent voit donc un sous-arbre entièrement monté.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "component-composition"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "Que doit faire un composant qui fetch dans `onMount` face aux courses au démontage ?",
    "options": [
      "Rien — les requêtes s'annulent automatiquement",
      "Refetch au démontage",
      "Ignorer/suivre les résultats après démontage (AbortController ou drapeau monté) pour éviter d'écrire un état mort",
      "Bloquer le démontage jusqu'à résolution"
    ],
    "correctIndex": 2,
    "explanation": "Le démontage n'annule pas les promesses ; protéger les achèvements périmés évite les mises à jour de composants détruits et le travail gaspillé.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "Comment le tick/`await tick()` se rattache-t-il au cycle de vie ?",
    "options": [
      "Il attend une seconde",
      "Il force un remontage",
      "Il ne s'exécute que côté serveur",
      "Il attend le flush des mises à jour d'état/DOM en attente (microtâche), utile après mutation de l'état avant de mesurer le DOM"
    ],
    "correctIndex": 3,
    "explanation": "`tick()` de `svelte` se résout après les effets/mises à jour DOM planifiés, faisant le pont avec le code impératif qui doit observer la mise en page post-mise à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une action Svelte (`use:`) ?",
    "options": [
      "Une fonction appelée avec un élément (et ses paramètres) lorsque l'élément se monte, pour un comportement DOM impératif",
      "Une action Redux",
      "Un raccourci d'animation CSS",
      "Un gestionnaire de route"
    ],
    "correctIndex": 0,
    "explanation": "Les actions sont l'échappatoire pour le travail de cycle de vie d'élément dont les bibliothèques ont besoin : `use:tooltip` appelle votre fonction avec le nœud, et ses hooks `update`/`destroy` retournés le maintiennent à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "Que peut retourner une action ?",
    "options": [
      "Uniquement une fonction de nettoyage",
      "Un objet avec des méthodes optionnelles `update(newParam)` et `destroy()`",
      "Un composant",
      "Une promesse qui bloque le montage"
    ],
    "correctIndex": 1,
    "explanation": "`update` s'exécute lorsque le paramètre change ; `destroy` au démontage — ensemble ils donnent aux actions un cycle de vie réactif complet.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "Quand le `destroy` d'une action s'exécute-t-il ?",
    "options": [
      "À chaque changement de paramètre",
      "À la compilation",
      "Lorsque l'élément est retiré/démonté",
      "Jamais — les actions fuient les écouteurs"
    ],
    "correctIndex": 2,
    "explanation": "La symétrie de nettoyage est le contrat des actions : ce que la configuration a attaché (écouteurs, observateurs, widgets tiers), `destroy` le libère au retrait de l'élément.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "Comment une action reçoit-elle des paramètres changeants ?",
    "options": [
      "En rappelant l'action sur l'élément",
      "Uniquement via `bind:`",
      "Les paramètres sont capturés une fois pour toujours",
      "L'exécution appelle son `update` retourné avec la nouvelle valeur de paramètre"
    ],
    "correctIndex": 3,
    "explanation": "`use:tip={text}` réinvoque `update` lorsque `text` change, de sorte que les configurations impératives durables restent synchronisées sans remontage.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "Pourquoi envelopper la détection de clic extérieur dans une action plutôt que dans un `$effect` ?",
    "options": [
      "L'action possède directement la durée de vie de l'élément (setup/update/destroy par nœud) sans tuyauterie au niveau du composant",
      "Les effets ne peuvent pas ajouter d'écouteurs",
      "Les actions s'exécutent côté serveur",
      "Les effets sont dépréciés"
    ],
    "correctIndex": 0,
    "explanation": "Le comportement externe limité à l'élément (clic extérieur, observateurs, widgets tiers) correspond exactement au cycle de vie des actions.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "events"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "Quel est le premier argument qu'une fonction d'action reçoit ?",
    "options": [
      "L'instance du composant",
      "L'élément DOM auquel elle est attachée",
      "L'objet événement",
      "Sa valeur de paramètre"
    ],
    "correctIndex": 1,
    "explanation": "`function tip(node, param) {...}` — le nœud vient en premier, la valeur de l'expression `use:` en second.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Un même élément peut-il utiliser plusieurs actions ?",
    "options": [
      "Non — un seul `use:` par élément",
      "Uniquement avec le spread",
      "Oui — `use:a use:b` applique chacune indépendamment",
      "Uniquement sur les composants"
    ],
    "correctIndex": 2,
    "explanation": "Les actions se composent par élément comme des comportements indépendants ; chacune reçoit son propre cycle de vie update/destroy.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "component-composition"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Que donnent les actions que `$effect` + `bind:this` ne peuvent pas donner aussi proprement ?",
    "options": [
      "Le rendu serveur",
      "L'accès à l'état privé",
      "Le scopage CSS",
      "La réutilisabilité par élément avec mises à jour de paramètres et nettoyage garanti par élément, sans exposer le nœud à travers chaque composant"
    ],
    "correctIndex": 3,
    "explanation": "Empaqueter le comportement d'un nœud comme unité réutilisable et paramétrée avec des hooks de cycle de vie est précisément l'abstraction d'action par-dessus le câblage manuel bind:this+effet.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "bindings"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "Les actions s'exécutent-elles pendant le SSR ?",
    "options": [
      "Non — les actions sont des effets DOM côté client ; le SSR rend sans elles",
      "Oui — le balisage en dépend",
      "Seul `destroy` s'exécute",
      "Uniquement dans les layouts SvelteKit"
    ],
    "correctIndex": 0,
    "explanation": "Il n'y a pas de DOM côté serveur, la configuration des actions est donc ignorée pendant le SSR et s'exécute après le montage côté client.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "server-side-rendering"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "Que doit faire une action si son paramètre est `undefined`/désactivé ?",
    "options": [
      "Lever une erreur",
      "Ne rien faire gracieusement (et retirer ses effets dans `update`) afin que les appelants puissent la basculer de manière déclarative",
      "Se monter quand même",
      "Rendre un balisage de repli"
    ],
    "correctIndex": 1,
    "explanation": "Les actions basculables vérifient leur paramètre dans setup/update et démontent leurs effets lorsqu'elles sont désactivées — l'idiome déclaratif use:.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "Que fait `transition:fade` à un élément dans un bloc `{#if}` ?",
    "options": [
      "Le masque définitivement avec une opacité de 0",
      "Applique uniquement des animations CSS",
      "Lui fait un fondu à l'entrée et en sortie au retrait, en le maintenant dans le DOM pendant l'outro",
      "Ignore complètement le rendu"
    ],
    "correctIndex": 2,
    "explanation": "Les transitions créent une intro à l'insertion et une outro au retrait ; l'outro retarde le retrait réel du DOM jusqu'à la fin de la transition.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "Quels paramètres les transitions intégrées comme `fade`/`fly`/`scale` peuvent-elles prendre ?",
    "options": [
      "Uniquement `duration`",
      "Des noms de classes CSS",
      "Uniquement des décalages en pixels",
      "Des options comme `duration`, `delay` et l'easing — spécifiques à la direction comme `x`/`y` pour fly"
    ],
    "correctIndex": 3,
    "explanation": "Les fonctions de transition reçoivent un objet d'options ; `fly` ajoute `x`/`y`, `scale` des échelles de début/fin, tous partageant duration/delay/easing.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "Que restreint le modificateur `|local` sur une transition ?",
    "options": [
      "Il limite la transition au bloc qui possède directement l'élément (pas de remontée aux blocs ancêtres)",
      "Il désactive les outros",
      "Il la rend réservée au serveur",
      "Il réduit la durée"
    ],
    "correctIndex": 0,
    "explanation": "`|local` empêche une transition de se jouer lorsqu'un bloc ancêtre (pas le sien) provoque l'insertion/le retrait, permettant un contrôle fin dans les listes imbriquées.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "Comment une fonction de transition personnalisée communique-t-elle les styles ?",
    "options": [
      "Elle doit manipuler directement le DOM",
      "Elle retourne `{ duration, css: t => ... }` (et optionnellement `tick`), évalué sur la progression `t`",
      "Uniquement via des classes CSS",
      "Elle retourne du HTML"
    ],
    "correctIndex": 1,
    "explanation": "Les transitions personnalisées retournent `duration` plus un interpolateur css(t) (t : 0→1), optionnellement un `tick` pour le travail non-CSS — le même protocole que les intégrées.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "Quelle est la différence entre `in:`/`out:` et `transition:` ?",
    "options": [
      "Identiques",
      "`transition:` est uniquement CSS",
      "`in:` se joue uniquement à l'insertion, `out:` uniquement au retrait, `transition:` dans les deux sens avec lecture inversée",
      "`in:`/`out:` sont dépréciés"
    ],
    "correctIndex": 2,
    "explanation": "Les directives directionnelles permettent des entrées et sorties différentes (panneau qui glisse, fondu de sortie rapide), tandis que `transition:` réutilise une définition dans les deux sens.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "Que fait `delay` dans une option de transition ?",
    "options": [
      "Retarde la navigation",
      "Ajoute une latence serveur",
      "Échelonne automatiquement les éléments de liste avec clé (avec des délais calculés par élément)",
      "Diffère le début de la transition de ce nombre de ms après le début de l'insertion/du retrait"
    ],
    "correctIndex": 3,
    "explanation": "Le délai décale la chronologie d'animation ; l'échelonnage de liste s'obtient en calculant des délais par élément (par ex. `delay: i * 50`) dans les arguments de la directive.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "loops"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Comment les transitions interagissent-elles avec `prefers-reduced-motion` ?",
    "options": [
      "Vous devriez proposer/appliquer avec des media queries ou des réglages et éviter les déclencheurs vestibulaires comme de longues distances fly",
      "Svelte les désactive automatiquement pour tous les utilisateurs",
      "Les transitions lèvent une erreur en réduit-motion",
      "Le reduced motion n'affecte que les fichiers CSS"
    ],
    "correctIndex": 0,
    "explanation": "Le framework joue les transitions telles que définies ; respecter le reduced-motion est la responsabilité de l'application (échanges plus courts/plus doux ou instantanés).",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "accessibility"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "Que se passe-t-il si un élément en outro est réinséré avant la fin ?",
    "options": [
      "Il est détruit quoi qu'il arrive",
      "La transition s'inverse/se poursuit depuis la progression actuelle lorsque c'est pris en charge",
      "Un élément dupliqué subsiste",
      "Cela lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Les transitions bidirectionnelles sont réversibles en cours de vol, de sorte que basculer rapidement une condition anime en douceur plutôt que par à-coups.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "Que reçoit la fonction `css` dans une transition personnalisée ?",
    "options": [
      "Des valeurs brutes en pixels",
      "L'objet événement complet",
      "Une progression normalisée `t` (et l'inverse `u = 1 - t`) pour interpoler les styles",
      "Uniquement l'élément"
    ],
    "correctIndex": 2,
    "explanation": "`css: (t, u) => ...` mappe la progression vers des styles déclaratifs ; `tick` gère le travail impératif par trame lorsque l'interpolation CSS ne suffit pas.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "Pourquoi préférer les transitions intégrées aux timers d'opacité faits main ?",
    "options": [
      "Elles sont seulement plus courtes à écrire",
      "Les timers sont interdits",
      "Les intégrées s'exécutent côté serveur",
      "Elles s'intègrent aux cycles de vie des blocs (l'outro retarde le retrait), à la lecture réversible et à l'easing sans comptabilité manuelle du DOM"
    ],
    "correctIndex": 3,
    "explanation": "L'exécution possède le calendrier d'insertion/retrait, les transitions se composent donc correctement avec les sorties `{#if}`/`{#each}` au lieu que l'élément disparaisse en pleine animation.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "Que fait la directive `animate:` (par ex. `animate:flip`) ?",
    "options": [
      "Anime la position d'un élément lorsque son ordre avec clé dans un `{#each}` change (technique FLIP)",
      "Joue une animation CSS par keyframes",
      "Anime la navigation de page",
      "Démarre un timer"
    ],
    "correctIndex": 0,
    "explanation": "`animate:flip` mesure les positions avant/après lors d'un réordonnancement et transforme à travers le delta, donnant un réordonnancement de liste fluide sans calculs manuels de mise en page.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Pourquoi `animate:` requiert-il un bloc each avec clé ?",
    "options": [
      "Ce n'est pas le cas",
      "Il a besoin d'une identité stable pour savoir quel élément a bougé où",
      "Les clés sont des sélecteurs CSS",
      "Uniquement pour le tri"
    ],
    "correctIndex": 1,
    "explanation": "L'appariement FLIP se fait par clé : sans identité, l'exécution ne peut pas distinguer une ligne déplacée d'une ligne patchée.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "Quelles options `flip` accepte-t-il ?",
    "options": [
      "Des décalages `x` et `y`",
      "Uniquement des classes CSS",
      "`duration`, `delay`, `easing` (comme les transitions)",
      "Un nom de keyframe"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctions flip personnalisées suivent le protocole de transition : `{ duration, css }` avec easing/delay, appliqué au delta positionnel.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "Qu'est-ce que FLIP dans la terminologie d'animation ?",
    "options": [
      "Fast Linear Interpolation Protocol",
      "Un préprocesseur CSS",
      "Une inversion de mise en page image par image",
      "First, Last, Invert, Play — enregistrer les positions, appliquer la transformation inverse, puis animer vers l'identité"
    ],
    "correctIndex": 3,
    "explanation": "FLIP garde la mise en page économique : sauter à la mise en page finale, inverser avec une transformation, puis jouer la transformation vers zéro — un réordonnancement fluide favorable au GPU.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "En quoi `animate:` diffère-t-il de `transition:` ?",
    "options": [
      "`animate:` répond aux changements de position/d'ordre d'éléments existants ; `transition:` gère l'insertion/le retrait",
      "Ce sont des synonymes",
      "`animate:` est uniquement CSS",
      "`transition:` fonctionne sur le réordonnancement"
    ],
    "correctIndex": 0,
    "explanation": "Deux axes d'animation différents : entrées/sorties de cycle de vie contre réarrangement spatial d'éléments persistants.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Une fonction animate personnalisée peut-elle utiliser l'easing ?",
    "options": [
      "Non",
      "Oui — retourner `{ duration, css }` où css reçoit la progression easeée",
      "Seul le flip intégré ease",
      "L'easing est uniquement CSS"
    ],
    "correctIndex": 1,
    "explanation": "Les animations personnalisées suivent la forme des options de transition, y compris les fonctions d'easing appliquées à la progression.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "Quelle considération d'accessibilité s'applique aux animations de réordonnancement de liste ?",
    "options": [
      "Aucune",
      "Les animations doivent être les plus longues possibles",
      "Respecter le reduced-motion : réordonner instantanément ou doucement, car un grand mouvement peut désorienter",
      "FLIP est exempt des préférences de mouvement"
    ],
    "correctIndex": 2,
    "explanation": "Le mouvement spatial est exactement ce que visent les réglages reduced-motion ; limitez la durée/la distance en conséquence.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "Que se passe-t-il visuellement lorsque la durée de flip vaut 0 ?",
    "options": [
      "Cela lève une erreur",
      "Cela utilise la valeur par défaut CSS",
      "Les animations s'empilent",
      "Les éléments sautent instantanément (aucune interpolation)"
    ],
    "correctIndex": 3,
    "explanation": "Une durée de zéro effondre les phases invert/play, ce qui est aussi la configuration favorable au reduced-motion.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "Pourquoi une animation fondée sur les transformations (FLIP) plutôt qu'animer `top`/`left` ?",
    "options": [
      "Les transformations se composent sur le GPU sans déclencher de mise en page à chaque trame",
      "Top/left ne sont pas pris en charge",
      "Les transformations changent la sémantique",
      "L'animation de mise en page est toujours plus rapide"
    ],
    "correctIndex": 0,
    "explanation": "Animer des transformations évite un thrash de mise en page à chaque trame — crucial pour de longues listes animant de nombreuses lignes à la fois.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Pour quel scénario `animate:flip` est-il conçu ?",
    "options": [
      "Des transitions de page entre routes",
      "Un tableau/liste où le glisser ou le tri réordonne les cartes",
      "Des entrées de modale",
      "Des spinners de chargement"
    ],
    "correctIndex": 1,
    "explanation": "Les listes avec clé réordonnables (colonnes kanban, résultats triables) sont le scénario flip canonique — les éléments déplacés glissent vers leurs nouveaux emplacements.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "Qu'est-ce que SvelteKit, en une phrase ?",
    "options": [
      "Un framework CSS",
      "Une bibliothèque d'état",
      "Le framework d'application officiel sur Svelte : routage fondé sur les fichiers, SSR, chargement de données et points de terminaison serveur",
      "Un test runner"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit ajoute la couche d'application que les composants Svelte seuls n'ont pas : routes, fonctions load, actions de formulaire, endpoints et adaptateurs.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Quel répertoire définit les routes d'une application SvelteKit ?",
    "options": [
      "`src/pages`",
      "`src/components`",
      "`static/`",
      "`src/routes`"
    ],
    "correctIndex": 3,
    "explanation": "Le routage fondé sur les fichiers vit sous `src/routes` : les dossiers sont des segments d'URL, `+page.svelte` rend, `+layout.svelte` enveloppe les segments imbriqués.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "Que fait un adaptateur pour une application SvelteKit ?",
    "options": [
      "Configure la façon dont l'application construite s'exécute dans un environnement cible (Node, statique, edge…)",
      "Compile les composants",
      "Optimise les images",
      "Génère les routes"
    ],
    "correctIndex": 0,
    "explanation": "Les adaptateurs transforment la sortie de l'application en bundle serveur/statique déployable par plateforme — en choisir un est une décision de déploiement, pas du code d'application.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "Quel est le rôle de `+layout.svelte` par rapport à `+page.svelte` ?",
    "options": [
      "Les layouts sont la page 404",
      "Le layout enveloppe toutes les pages de son segment (le chrome partagé persiste lors des navigations) ; la page est le contenu feuille",
      "Les pages enveloppent les layouts",
      "Ils sont interchangeables"
    ],
    "correctIndex": 1,
    "explanation": "Les layouts forment la hiérarchie de coque persistante ; les pages changent par route tandis que les layouts ancêtres restent montés pendant la navigation côté client.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "Que fournit le serveur de développement de SvelteKit au-delà du HMR de composants Vite ?",
    "options": [
      "Rien",
      "Une base de données",
      "Le SSR, le routage, l'exécution des fonctions load et la gestion des endpoints selon les mêmes conventions de fichiers qu'en production",
      "Uniquement la génération de types"
    ],
    "correctIndex": 2,
    "explanation": "Le dev exécute le pipeline de requêtes complet (routage/load/SSR) afin que le comportement corresponde aux builds de production dès le premier changement.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "vite-plugin"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "À quoi sert `enhance` dans les formulaires SvelteKit ?",
    "options": [
      "À styliser les formulaires",
      "À valider les contraintes HTML5",
      "À chiffrer les payloads",
      "À améliorer progressivement une action de formulaire : soumission AJAX avec callbacks au lieu d'une navigation pleine page"
    ],
    "correctIndex": 3,
    "explanation": "`use:enhance` intercepte les posts natifs de formulaire vers l'action, l'exécute via fetch et applique les résultats sans rechargement — tandis que le sans-JS fonctionne toujours nativement.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "forms"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "Que fournit le module `$app/navigation` ?",
    "options": [
      "Des helpers de navigation programmatique (`goto`, `invalidate`, `beforeNavigate`, `afterNavigate`)",
      "Des transitions CSS",
      "Des factories de stores",
      "Des balises SEO"
    ],
    "correctIndex": 0,
    "explanation": "Les primitives de navigation vivent avec l'exécution de l'application : `goto` pour le routage impératif, `invalidate` pour rafraîchir les données load, les gardes via before/afterNavigate.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "Pourquoi SvelteKit sépare-t-il les fichiers endpoint `+server.js` des loads de page ?",
    "options": [
      "Les endpoints servent au CSS",
      "Les endpoints retournent des `Response` brutes (API/webhooks) alors que les loads retournent des données pour les pages — contrats différents, même arbre de routage",
      "Les endpoints remplacent les composants",
      "Les loads ne peuvent pas fetch"
    ],
    "correctIndex": 1,
    "explanation": "Les fichiers de route ont des saveurs : `+page` (UI), `+layout` (coque), `+server` (endpoints HTTP) — la saveur détermine la signature du handler et le type de retour.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "Que signifie l'hydratation dans une application SvelteKit ?",
    "options": [
      "Téléverser des données vers le serveur",
      "Une migration de base de données",
      "Le JS client prenant le relais du HTML rendu côté serveur, attachant comportement/réactivité sans remplacer le balisage",
      "L'optimisation d'images"
    ],
    "correctIndex": 2,
    "explanation": "Le SSR envoie un HTML complet ; l'hydratation lie l'arbre de composants à celui-ci dans le navigateur afin que les interactions fonctionnent sans flash de re-rendu.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "server-side-rendering"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "À quoi sert conventionnellement l'alias `$lib` ?",
    "options": [
      "À une bibliothèque CSS",
      "Aux actifs statiques",
      "À la base de données",
      "Au code d'application importable comme `$lib/...` (helpers, composants, stores) hors du dossier des routes"
    ],
    "correctIndex": 3,
    "explanation": "`$lib` est l'alias configuré pour le code d'application partagé, gardant les dossiers de routes réservés aux fichiers de routage tandis que les utilitaires vivent ailleurs.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "Comment SvelteKit représente-t-il un segment dynamique comme `/blog/[slug]` ?",
    "options": [
      "Un dossier nommé `[slug]` dont les params sont lisibles dans load/page via `params`",
      "Un fichier `blog/$slug.svelte`",
      "Une convention de chaîne de requête",
      "Un objet de configuration de route"
    ],
    "correctIndex": 0,
    "explanation": "Les dossiers entre crochets sont des segments dynamiques : `[slug]` capture une partie du chemin dans `params.slug` pour les loads et les pages.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "Que correspond un paramètre rest `[...path]` ?",
    "options": [
      "Exactement un segment",
      "Zéro ou plusieurs segments restants comme un splat tableau/chaîne",
      "Uniquement la racine",
      "Les paramètres de requête"
    ],
    "correctIndex": 1,
    "explanation": "Les routes spread capturent le reste du chemin, permettant des pages catch-all (arbres de documentation, proxys) sous un seul fichier de route.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Comment fonctionnent les paramètres optionnels dans le routage SvelteKit ?",
    "options": [
      "Des dossiers `?param`",
      "Ils n'existent pas",
      "Un dossier `[[param]]` — le segment peut être présent ou absent",
      "Uniquement via `+page.js`"
    ],
    "correctIndex": 2,
    "explanation": "Les segments à double crochet rendent cette partie du chemin optionnelle, de sorte que `/[[lang]]/about` sert à la fois `/about` et `/en/about`.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "À quoi servent les groupes de routes `(marketing)` ?",
    "options": [
      "Au contrôle d'accès",
      "Au fetch de données parallèle",
      "Au scopage CSS",
      "À organiser les routes sans affecter l'URL (le segment entre parenthèses est omis du chemin)"
    ],
    "correctIndex": 3,
    "explanation": "Les groupes permettent à des branches de dossiers sans rapport de partager nommage/outillage de layouts tout en gardant des URL propres — coques `(app)` contre `(marketing)`, par exemple.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "Que fait `+error.svelte` dans un segment ?",
    "options": [
      "Se rend comme la frontière d'erreur pour les erreurs de ce segment et en dessous (au lieu de la page d'erreur racine)",
      "Journalise les erreurs",
      "Gère les formulaires 404",
      "Valide les params"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers d'erreur sont des frontières de segment : les erreurs levées (load/page) remontent au `+error.svelte` le plus proche, la racine étant le repli.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "Comment la précédence entre frères statiques et dynamiques d'une route est-elle décidée ?",
    "options": [
      "Par l'ordre d'enregistrement dans une configuration",
      "Les segments statiques l'emportent sur les dynamiques, les dynamiques sur rest/spread — ordre de spécificité",
      "Toujours par ordre alphabétique",
      "Le fichier le plus volumineux"
    ],
    "correctIndex": 1,
    "explanation": "Le routeur trie par spécificité : littéral > `[param]` > `[[optional]]` > `[...rest]`, de sorte que `/blog/new` bat `/blog/[slug]`.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "À quoi sert `matchers` dans SvelteKit (`src/params`) ?",
    "options": [
      "À styliser les params",
      "À la validation de formulaires",
      "À des prédicats personnalisés décidant si une valeur `[param]` correspond à une route (par ex. uniquement des entiers)",
      "Aux clés de cache"
    ],
    "correctIndex": 2,
    "explanation": "Les matchers de params (`[id=int]`) contraignent les segments dynamiques, laissant les routes retomber sur des frères lorsque la valeur ne satisfait pas le prédicat.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "Que fournit un load `+layout.js` aux pages imbriquées ?",
    "options": [
      "Rien — les layouts n'ont pas de données",
      "Du CSS",
      "Des actions de formulaire",
      "Des données partagées fusionnées dans la prop `data` des pages descendantes (fetch au niveau layout/streaming)"
    ],
    "correctIndex": 3,
    "explanation": "Les loads de layout s'exécutent pour tout le sous-arbre et leurs données retournées sont disponibles dans les pages/layouts imbriqués, permettant un fetch partagé (session, navigation).",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "En quoi la navigation côté client diffère-t-elle d'un chargement de page complet dans SvelteKit ?",
    "options": [
      "Seuls les segments modifiés se re-rendent ; les layouts persistants restent montés et les fonctions load se réexécutent sélectivement",
      "Elle recharge toujours le JS depuis le serveur",
      "Elle est identique au SSR",
      "Elle désactive l'hydratation"
    ],
    "correctIndex": 0,
    "explanation": "Le routeur diffère l'arbre de routes : les layouts partagés persistent, seule la feuille modifiée (et ses loads) se rafraîchit — le modèle SPA-dans-MPA.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "Que contrôle `data-sveltekit-preload-data` sur une ancre ?",
    "options": [
      "Le SEO",
      "Si le survol/tap du lien précharge ses données de load",
      "Les analytiques",
      "Les balises OpenGraph"
    ],
    "correctIndex": 1,
    "explanation": "Les attributs de preload règlent le fetch de données avant navigation (off/hover/viewport/tap), échangeant la bande passante contre la vitesse perçue par lien.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "performance"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "Que retourne une fonction `load` et où atterrit-elle ?",
    "options": [
      "Du balisage HTML dans la page",
      "Un nœud DOM",
      "Des données sérialisables devenant la prop `data` du composant page/layout",
      "Du CSS"
    ],
    "correctIndex": 2,
    "explanation": "`load` (dans `+page.js`/`+layout.js`) s'exécute avant le rendu et sa valeur de retour est passée comme `data` — les loads universels s'exécutent côté serveur puis lors des navigations client.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "Quelle est la différence entre les loads universels (`+page.js`) et serveur (`+page.server.js`) ?",
    "options": [
      "Aucune",
      "Les loads serveur sont toujours plus rapides",
      "Les loads universels ne peuvent pas fetch",
      "Les loads serveur s'exécutent uniquement côté serveur (secrets/BD/en-têtes de réponse) ; les loads universels s'exécutent serveur puis client et peuvent aussi s'exécuter dans le navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Le suffixe `.server` est une frontière de sécurité : le code qui s'y trouve n'atteint jamais le client, et ses données sont sérialisées dans les props de la page.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "À quoi `load` peut-il accéder via son argument événement ?",
    "options": [
      "`params`, `url`, `fetch`, `parent()`, `depends()`, `setHeaders`, `locals` (serveur) entre autres",
      "Uniquement `params`",
      "Le DOM",
      "L'état du composant"
    ],
    "correctIndex": 0,
    "explanation": "L'événement de load est la boîte à outils de la couche de données : params de routage, URL/recherche, un fetch qui transmet les cookies, l'accès aux données parentes et la déclaration de dépendances.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "Que permet `depends(key)` dans un load ?",
    "options": [
      "Des dépendances CSS",
      "Une invalidation sélective : `invalidate(key)`/`invalidateAll()` peuvent cibler exactement ce load",
      "La fusion de données parentes",
      "Le streaming"
    ],
    "correctIndex": 1,
    "explanation": "Déclarer une chaîne de dépendance permet aux mutations d'invalider uniquement les loads qui ont utilisé cette clé, évitant les refetchs globaux.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "Comment le streaming fonctionne-t-il depuis une fonction load ?",
    "options": [
      "Les loads bloquent jusqu'à ce que toutes les promesses se règlent",
      "Seuls les websockets peuvent streamer",
      "Retourner des promesses non attendues dans l'objet de données ; la coque se rend immédiatement et les promesses se résolvent via des blocs await type `<Suspense>`/des chunks streamés",
      "Le streaming requiert des adaptateurs"
    ],
    "correctIndex": 2,
    "explanation": "Retourner des promesses en attente permet à SvelteKit de flusher d'abord la coque de la page et de streamer les valeurs résolues — performance perçue sans blocage.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Que fait `error(status, message)` de `@sveltejs/kit` levé dans load ?",
    "options": [
      "Journalise uniquement dans la console",
      "Réessaie le load",
      "Redirige vers l'accueil",
      "Avorte le rendu et montre le `+error.svelte` le plus proche avec ce statut/message"
    ],
    "correctIndex": 3,
    "explanation": "Lever `error()` est le moyen contrôlé de produire des erreurs HTTP mappées vers les frontières d'erreur, pas des exceptions arbitraires.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "Qu'accomplit `redirect(status, location)` dans load ?",
    "options": [
      "Court-circuite vers une réponse de redirection HTTP (3xx) au lieu de rendre",
      "Une redirection CSS",
      "Met à jour l'URL silencieusement",
      "Précharge la cible"
    ],
    "correctIndex": 0,
    "explanation": "`redirect` lève un signal spécial de contrôle de flux : les loads serveur émettent une vraie redirection ; les navigations client la suivent via le routeur.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "Quand un load universel se réexécute-t-il pendant une navigation côté client ?",
    "options": [
      "Jamais après le premier load",
      "Lorsque ses dépendances/params/données parentes changent, ou lorsqu'il est invalidé",
      "À chaque clic n'importe où",
      "Uniquement lors d'un rechargement complet"
    ],
    "correctIndex": 1,
    "explanation": "Le diff de navigation réexécute les loads dont les entrées ont changé (nouveaux params, clés invalidées, changements parents) et réutilise les autres.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Pourquoi les valeurs de retour des loads doivent-elles être sérialisables ?",
    "options": [
      "Pour TypeScript uniquement",
      "Le CSS en a besoin",
      "Les résultats des loads serveur traversent le réseau vers le client (sérialisation devalue) — les fonctions/instances de classe à comportement ne survivent pas",
      "Elles sont stockées dans localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Les données produites côté serveur sont expédiées au navigateur dans le payload de la page, seules les formes sérialisables (y compris les Dates via devalue) peuvent donc faire l'aller-retour.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "Que fait `fetch` dans un load (serveur) de différent du fetch global ?",
    "options": [
      "Rien",
      "Il est plus rapide par magie",
      "Il désactive le cache",
      "Il résout les URL relatives par rapport à l'origine, transmet cookies/en-têtes, et peut appeler des endpoints internes directement sans aller-retour HTTP"
    ],
    "correctIndex": 3,
    "explanation": "Le `fetch` de load de Kit est conscient de l'origine et transmet les cookies, les appels d'endpoints de même origine sont gérés en interne — l'outil de fetch idiomatique.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une action de formulaire SvelteKit ?",
    "options": [
      "Une fonction serveur (`default` ou nommée) recevant le `FormData` soumis pour le formulaire d'une page",
      "Un gestionnaire de soumission côté client",
      "Un attribut de formulaire HTML",
      "Une animation CSS"
    ],
    "correctIndex": 0,
    "explanation": "Les actions dans `+page.server.js` traitent les POST côté serveur et retournent des données/résultats `fail()` à la page — amélioration progressive avec ou sans JS.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "Que fait le retour de `fail(400, { error })` depuis une action ?",
    "options": [
      "Provoque un crash serveur",
      "Retourne une réponse 4xx dont les données atterrissent dans la prop `form` de la page pour un affichage de validation en ligne",
      "Redirige vers /error",
      "Journalise uniquement l'erreur"
    ],
    "correctIndex": 1,
    "explanation": "`fail` est le canal de validation : statut + erreurs de champ reviennent comme données `form`, rendant les messages sous les entrées sans page d'erreur.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "Comment invoque-t-on une action nommée depuis le balisage ?",
    "options": [
      "`action=\"/publish\"`",
      "Uniquement via `onclick`",
      "`action=\"?/publish\"` sur le formulaire (ou cible enhance)",
      "Les actions sont toujours nommées default"
    ],
    "correctIndex": 2,
    "explanation": "Les URL d'action de type requête (`?/name`) sélectionnent parmi plusieurs actions exportées sur la même route de page.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "Que change `use:enhance` à une soumission de formulaire avec JS activé ?",
    "options": [
      "Rien — il casse le sans-JS",
      "Il désactive la validation serveur",
      "Il stocke le formulaire dans localStorage",
      "Il soumet via fetch, applique le résultat de l'action à `form`, et expose des callbacks de cycle de vie (submit/progress/update)"
    ],
    "correctIndex": 3,
    "explanation": "Enhance superpose une UX type SPA (états en attente, mises à jour optimistes, gestion des résultats) au même endpoint d'action qui fonctionne nativement sans JS.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "Où vivent les actions de formulaire par rapport aux loads ?",
    "options": [
      "`+page.server.js` à côté (pas à l'intérieur) de `load`, exportées comme `actions`",
      "Dans le balisage `+page.svelte`",
      "Uniquement dans `+layout.js`",
      "Uniquement dans les routes API"
    ],
    "correctIndex": 0,
    "explanation": "Les actions sont des handlers réservés au serveur exportés depuis le module serveur de la page ; les loads lisent, les actions mutent — la séparation lecture/écriture de la route.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "Que contient la prop `form` de la page après l'exécution d'une action ?",
    "options": [
      "L'objet FormData brut",
      "Les données retournées par l'action (ou le payload `fail`), ou `null` avant toute soumission",
      "Tous les cookies",
      "L'URL de la requête"
    ],
    "correctIndex": 1,
    "explanation": "`form` reflète le dernier résultat d'action dans le composant page, typé comme les `data` de load, permettant une UX de validation pilotée par le serveur.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "Comment lire un fichier téléversé dans une action ?",
    "options": [
      "Via `bind:files` côté serveur",
      "Les téléversements de fichiers sont impossibles dans les actions",
      "`formData.get('avatar')` retourne un `File`/`Blob` à stocker/traiter côté serveur",
      "Uniquement via les cookies"
    ],
    "correctIndex": 2,
    "explanation": "Les posts multipart arrivent comme FormData côté serveur ; l'entrée File y est lue, tandis que `bind:files` est purement le miroir de sélection du client.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "bindings"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "Pourquoi valider à nouveau l'entrée de formulaire côté serveur même avec des vérifications côté client ?",
    "options": [
      "La validation serveur est redondante",
      "TypeScript l'exige",
      "Les actions dépouillent les données client",
      "Les vérifications côté client ne sont que de l'UX ; les attaquants/un JS contourné peuvent poster n'importe quoi, le serveur doit donc revalider et assainir"
    ],
    "correctIndex": 3,
    "explanation": "L'amélioration progressive signifie que les actions doivent être correctes pour le HTTP brut ; la validation/l'assainissement côté serveur est la frontière de sécurité.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "Que doit-il advenir des données de load dépendantes après une action de mutation réussie ?",
    "options": [
      "Invalider les loads affectés (clés depends / invalidateAll) ou compter sur la revalidation déclenchée par l'action afin que les listes reflètent la mutation",
      "Rien — périmé pour toujours",
      "Recharger complètement la page",
      "Cacher pour toujours"
    ],
    "correctIndex": 0,
    "explanation": "Les mutations doivent réconcilier les lectures : déclarer des clés `depends` et les invalider (ou retourner des données fraîches) garde l'UI véridique après les soumissions enhance.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "Une action peut-elle demander une redirection après succès (par ex. post/redirect/get) ?",
    "options": [
      "Non",
      "Oui — `redirect(303, '/thank-you')` après POST évite la resoumission lors d'un rafraîchissement",
      "Uniquement via le JS client",
      "Uniquement dans les endpoints"
    ],
    "correctIndex": 1,
    "explanation": "Le motif PRG : muter, puis rediriger en 303 vers une page GET, afin que les rafraîchissements ne re-POSTent jamais le formulaire.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "Que signifie SSR dans un contexte SvelteKit ?",
    "options": [
      "Le rendu CSS-in-JS",
      "Uniquement des sites statiques",
      "Les pages sont rendues en HTML côté serveur à chaque requête (ou pré-rendues), puis hydratées côté client",
      "Des composants réservés au serveur sans jamais de JS"
    ],
    "correctIndex": 2,
    "explanation": "Le SSR livre un HTML complet pour le premier paint/le SEO, puis l'hydratation attache l'interactivité — les options de page (`ssr`, `prerender`, `csr`) règlent chaque route.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "Que fait `export const prerender = true` dans un module de route ?",
    "options": [
      "Désactive le SSR",
      "Active le CSR",
      "Ajoute un service worker",
      "Pré-rend la page au moment du build en HTML statique (avec ses données de load)"
    ],
    "correctIndex": 3,
    "explanation": "Le pré-rendu cuit les routes en fichiers statiques pendant le build — idéal lorsque les données ne dépendent pas de la requête.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "Que casse le code de composant touchant `window` au niveau supérieur pendant le SSR ?",
    "options": [
      "Le SSR lève une ReferenceError ; protégez avec `browser` de `$app/environment` ou déplacez dans `$effect`/`onMount`",
      "Rien — window existe côté serveur",
      "Cela utilise silencieusement jsdom",
      "L'hydratation corrige plus tard"
    ],
    "correctIndex": 0,
    "explanation": "Le serveur n'a pas de globaux DOM ; l'accès navigateur au niveau supérieur d'init/<script> doit être protégé côté client, ce à quoi servent les vérifications `browser`.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un mismatch d'hydratation et une cause courante ?",
    "options": [
      "Un premier paint lent",
      "Le HTML serveur diffère du premier rendu du client (par ex. random/Date.now dans le balisage), causant avertissements/flashs de re-rendu",
      "Un CSS manquant",
      "Un double téléchargement JS"
    ],
    "correctIndex": 1,
    "explanation": "L'hydratation s'attend à adopter le balisage serveur ; une sortie de rendu non déterministe (horodatages, ids aléatoires) brise cette hypothèse — rendez de manière déterministe ou différez au montage.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "Dans quoi `export const ssr = false` opte-t-il une route ?",
    "options": [
      "Le pré-rendu",
      "Endpoint uniquement",
      "CSR uniquement : une coque vide servie, l'application rendue entièrement dans le navigateur (mode SPA)",
      "Une exigence d'adaptateur statique"
    ],
    "correctIndex": 2,
    "explanation": "Désactiver le SSR ignore le balisage serveur pour cette route (la coque est toujours servie), échangeant premier paint/SEO contre un segment d'application purement client.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "Comment le SSR en streaming améliore-t-il la performance perçue ?",
    "options": [
      "Il compresse le HTML",
      "Il désactive l'hydratation",
      "Il met tout en cache",
      "Le HTML de coque/layout flushe immédiatement tandis que les promesses de données lentes arrivent en streaming plus tard, le premier paint précède donc les données complètes"
    ],
    "correctIndex": 3,
    "explanation": "Les réponses chunkées rendent le chrome instantanément et remplissent les régions asynchrones à mesure que les loads se résolvent — même technique que le streaming de load, à la couche HTTP.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "Que appartient à `locals` (serveur) plutôt qu'aux globaux de module pour des données par requête ?",
    "options": [
      "Les données par requête (utilisateur/session) appartiennent à `event.locals` ; les globaux de module sont partagés entre requêtes (dangereux pour les données utilisateur)",
      "`locals` uniquement pour le CSS",
      "Les globaux de module sont aussi par requête",
      "Ni l'un ni l'autre — utilisez uniquement les cookies"
    ],
    "correctIndex": 0,
    "explanation": "Le processus serveur survit aux requêtes : `locals` est créé par requête (sûr pour session/utilisateur), l'état de module est partagé (risque de fuite).",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "Que contrôle l'option de page `trailingSlash` ?",
    "options": [
      "Le chargement des polices",
      "Si les URL se terminent par `/` (stratégie de redirection/normalisation par application)",
      "L'easing d'animation",
      "Le regroupement de routes"
    ],
    "correctIndex": 1,
    "explanation": "`trailingSlash: 'always' | 'never' | 'ignore'` normalise les formes d'URL afin que liens/redirections/balises canoniques restent cohérents.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "routing"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "Pourquoi le pré-rendu est-il inapproprié pour une page affichant la boîte de réception de l'utilisateur connecté ?",
    "options": [
      "Il désactive le CSS",
      "Les boîtes de réception ne peuvent pas être des données",
      "Le HTML pré-rendu est statique/au moment du build — il cuirait les données d'un (ou aucun) utilisateur pour tout le monde",
      "Le pré-rendu requiert le SSR désactivé"
    ],
    "correctIndex": 2,
    "explanation": "La sortie au moment du build ne peut pas varier par requête/utilisateur, les pages dépendantes de la requête doivent donc être SSR (ou CSR) plutôt que pré-rendues.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "Que réalise `csr = false` sur une route que `ssr = false` ne réalise pas ?",
    "options": [
      "Ils sont identiques",
      "Les deux désactivent le pré-rendu",
      "Aucun n'existe",
      "`csr=false` rend du HTML serveur sans JS client/hydratation pour cette route (pages de contenu uniquement), `ssr=false` fait l'inverse"
    ],
    "correctIndex": 3,
    "explanation": "Les deux interrupteurs sont des axes indépendants : SSR contrôle le HTML initial, CSR contrôle l'envoi du JS d'hydratation/interactivité.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "Que produit le compilateur Svelte pour un fichier `.svelte` ?",
    "options": [
      "Du JavaScript qui crée/met à jour le DOM via l'exécution (plus le CSS scopé)",
      "Du HTML directement",
      "Un module WebAssembly",
      "Uniquement des types TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "La compilation transforme les déclarations en code impératif DOM/effets — aucune réconciliation de DOM virtuel à l'exécution, d'où la petite empreinte.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "Que peut faire l'API du compilateur Svelte (`svelte/compiler`) avec des options comme `css: 'external'` ?",
    "options": [
      "Rien",
      "Émettre le CSS du composant vers un fichier/une chaîne séparé au lieu de l'injecter avec le JS",
      "Activer le SSR",
      "Minifier le JS"
    ],
    "correctIndex": 1,
    "explanation": "Les options du compilateur contrôlent la forme de sortie (css inline/externe/aucun, avertissements `dev`, runes forcées) pour l'outillage qui compile les fichiers lui-même (loaders SSR, tests).",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Pourquoi Svelte compile-t-il vers du code impératif plutôt que vers un DOM virtuel ?",
    "options": [
      "Le DOM virtuel est impossible",
      "Les navigateurs le préfèrent",
      "La connaissance statique du template permet au compilateur d'émettre des mises à jour DOM ciblées, supprimant le coût du diff et la taille à l'exécution",
      "Le SSR l'exige"
    ],
    "correctIndex": 2,
    "explanation": "La structure étant connue à la compilation, les mises à jour peuvent être chirurgicales : seuls les nœuds/effets dépendant de l'état modifié s'exécutent.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "Qu'indiquent les avertissements du compilateur (par ex. sélecteur CSS inutilisé, a11y) ?",
    "options": [
      "Des erreurs fatales",
      "Des erreurs de type",
      "Des builds lents",
      "Des bugs probables/du code mort que le compilateur peut détecter statiquement — à corriger, pas à supprimer par défaut"
    ],
    "correctIndex": 3,
    "explanation": "Les avertissements signalent une sémantique que le compilateur comprend (styles inaccessibles, labels manquants, motifs hérités) — la CI les traite souvent comme des échecs pour cette raison.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "accessibility"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "Qu'ajoute la compilation avec `dev: true` ?",
    "options": [
      "Des vérifications à l'exécution (avertissements d'appartenance, assertions d'égalité stricte) et des erreurs plus riches, au prix de la taille/perf",
      "La minification de production",
      "Uniquement le SSR",
      "Uniquement les source maps"
    ],
    "correctIndex": 0,
    "explanation": "Le mode dev active des assertions qui attrapent les erreurs de mutation de props et de boucles d'effets pendant le développement, tout en restant désactivé dans les bundles de production.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "devtools"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "Comment le compilateur réagit-il à des blocs déséquilibrés comme `{#if}` sans `{/if}` ?",
    "options": [
      "Il les ferme automatiquement",
      "Erreur de compilation avec emplacement — les blocs doivent être équilibrés explicitement",
      "Il avertit uniquement",
      "Il traite le texte suivant comme la branche"
    ],
    "correctIndex": 1,
    "explanation": "Les balises de blocs sont structurelles : un appariement ouverture/fermeture incorrect est une erreur d'analyse, contrairement à l'inférence indulgente des balises de fin du HTML.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "template-syntax"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "À quoi sert `compile()` de `svelte/compiler` ?",
    "options": [
      "À exécuter le serveur de dev",
      "À installer Svelte",
      "À compiler programmatiquement des chaînes source (outillage, REPL, loaders personnalisés) en code JS/CSS",
      "À générer les routes"
    ],
    "correctIndex": 2,
    "explanation": "Le package du compilateur est une bibliothèque : `compile(source, options)` produit code/css/(avertissements) — le même moteur que les plugins Vite appellent par fichier.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "Pourquoi le compilateur peut-il élaguer les imports/branches inutilisés dans les composants ?",
    "options": [
      "Il ne peut pas optimiser",
      "Seuls les minifieurs le peuvent",
      "Le tree-shaking est automatique partout",
      "L'analyse statique de la portée template/script sait quelles liaisons sont référencées, permettant l'élimination du code mort avec le bundler"
    ],
    "correctIndex": 3,
    "explanation": "L'utilisation connue à la compilation permet aux bundlers d'abandonner le code/les branches de composants inaccessibles, réduisant le JS expédié.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "Que force l'option de compilateur `runes` ?",
    "options": [
      "Traiter les composants comme en mode runes même sans utilisation de runes (mode strict pour les migrations)",
      "Le SSR",
      "Le mode hérité",
      "Le CSS externe"
    ],
    "correctIndex": 0,
    "explanation": "`runes: true` opte chaque composant pour la sémantique des runes — utile lors d'un codemod incrémental d'une base de code.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "runes"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "En quoi les fichiers Svelte sont-ils spéciaux par rapport au JS ordinaire pour un bundler ?",
    "options": [
      "Ce sont déjà du JS ordinaire",
      "Un plugin doit invoquer le compilateur Svelte par fichier `.svelte` avant le bundling (Vite/SvelteKit s'en chargent)",
      "Les bundlers les compilent nativement",
      "Seuls les navigateurs peuvent les analyser"
    ],
    "correctIndex": 1,
    "explanation": "`.svelte` n'est pas du JS : le pipeline de build transforme chaque fichier via le compilateur (à travers le plugin Vite) en modules que le bundler comprend.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "Que fait le plugin Vite Svelte (`@sveltejs/vite-plugin-svelte`) dans une application Svelte Vite ordinaire ?",
    "options": [
      "Rien — Vite gère `.svelte` nativement",
      "Remplace le compilateur Svelte",
      "Compile les fichiers `.svelte`, fournit le HMR des composants/styles, et s'intègre aux configurations sans SvelteKit",
      "Génère les routes"
    ],
    "correctIndex": 2,
    "explanation": "Sans le plugin, Vite ne peut pas analyser `.svelte` ; le plugin câble la compilation + les frontières HMR afin que l'édition d'un composant se mette à jour à chaud sans perdre l'état lorsque c'est possible.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "Quel est le rôle de `vite-plugin-svelte` à l'intérieur de SvelteKit spécifiquement ?",
    "options": [
      "Il est inutilisé ; Kit a son propre compilateur",
      "Il minifie uniquement",
      "Il remplace les adaptateurs",
      "SvelteKit repose sur Vite : le plugin compile les composants/routes tandis que la couche plugin de Kit ajoute routage/SSR/handlers de load"
    ],
    "correctIndex": 3,
    "explanation": "Kit est lui-même une pile de plugins Vite ; plugin-svelte possède toujours la compilation/HMR `.svelte` sous les fonctionnalités du framework.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "Quel mécanisme Vite donne aux composants Svelte un HMR rapide ?",
    "options": [
      "Des frontières HMR enregistrées par le plugin qui re-rendent les composants modifiés sur place",
      "Un rechargement complet de page à chaque changement",
      "Un busting du cache navigateur",
      "Uniquement un remapping de source maps"
    ],
    "correctIndex": 0,
    "explanation": "Le plugin définit des frontières de mise à jour par composant afin que Vite échange le module et que Svelte re-rende ce sous-arbre sans rechargement.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "Que permet `sveltePreprocess` (dans `svelte.config.js`) ?",
    "options": [
      "Le routage",
      "Transformer `<script lang=\"ts\">`/SCSS/etc. avant que le compilateur Svelte ne voie le fichier",
      "Le SSR",
      "L'optimisation d'images"
    ],
    "correctIndex": 1,
    "explanation": "Les préprocesseurs exécutent des transformateurs balisage/script/style avant la compilation — la façon standard d'ajouter le support TypeScript/SCSS dans les configurations Vite ordinaires.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Pourquoi l'état HMR peut-il se réinitialiser lors de l'édition du bloc `<script module>` d'un composant ?",
    "options": [
      "Le HMR est cassé pour les scripts de module",
      "Vite interdit les scripts de module",
      "Le code de module s'exécute une fois par chargement ; le modifier réévalue le module et les instances dépendantes se remontent",
      "Il ne se réinitialise jamais"
    ],
    "correctIndex": 2,
    "explanation": "L'état partagé au niveau du module vit hors de toute instance de composant, échanger ce code à chaud réinitialise donc nécessairement cet état — attendu, pas un bug.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "components"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "Qu'exige l'ajout du plugin Svelte à `vite.config` en dehors de l'import du plugin ?",
    "options": [
      "Un loader webpack",
      "La définition manuelle de `base`",
      "Rien d'autre — les effets de bord de l'import suffisent",
      "Lister `plugins: [svelte()]` afin que Vite traite les imports `.svelte` à travers lui"
    ],
    "correctIndex": 3,
    "explanation": "Les plugins Vite n'agissent que lorsqu'ils sont enregistrés dans le tableau `plugins` ; l'import seul ne fait rien.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Comment les réglages `optimizeDeps` de Vite interagissent-ils avec les bibliothèques Svelte livrant du source `.svelte` ?",
    "options": [
      "Les exclusions/inclusions de prébundling comptent : les bibliothèques de composants livrant du source peuvent devoir être exclues afin que le plugin les compile",
      "Ils sont ignorés",
      "Vite gère `.svelte` dans les dépendances nativement",
      "Les bibliothèques ne peuvent pas livrer du source"
    ],
    "correctIndex": 0,
    "explanation": "Le prébundling esbuild ne peut pas compiler `.svelte`, les bibliothèques livrant du source Svelte comptent donc sur le traitement par le plugin de leurs fichiers plutôt que sur des dépendances prébundlées.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "performance"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Que produit `vite build` pour une application SvelteKit par rapport au plugin seul ?",
    "options": [
      "Une sortie identique",
      "Kit applique en plus sa sortie d'adaptateur/déploiement, des bundles SSR et des étapes de pré-rendu au-delà de la compilation des composants",
      "Les builds avec plugin seul incluent le routage",
      "Aucun ne produit de bundles"
    ],
    "correctIndex": 1,
    "explanation": "Le plugin compile les composants ; le build de SvelteKit superpose la sortie routage/SSR/adaptateur au bundling de Vite.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "deployment"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "Quelle est une cause courante de « Failed to parse source » pour un fichier `.svelte` dans Vite ?",
    "options": [
      "Le CSS est trop long",
      "TypeScript est activé",
      "Le plugin Svelte n'est pas enregistré (ou le fichier est hors de son include)",
      "Le fichier a un bloc `<style>`"
    ],
    "correctIndex": 2,
    "explanation": "Sans le plugin dans le pipeline, Vite traite `.svelte` comme du JS et échoue — l'enregistrement/include corrige cela.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "`vite-plugin-svelte` gère-t-il le TypeScript à l'intérieur des composants tout seul ?",
    "options": [
      "Entièrement — aucun autre outillage nécessaire",
      "Il ne touche jamais au TS",
      "Uniquement avec SvelteKit",
      "Il retire les types via esbuild pour la vitesse mais le contrôle de types requiert toujours `svelte-check`/tsc et une configuration de preprocess pour une fidélité complète"
    ],
    "correctIndex": 3,
    "explanation": "La transpilación rapide en dev retire les types sans les vérifier ; la vraie sécurité de types vient des outils de langage (`svelte-check`) dans l'éditeur/la CI.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "Comment TypeScript fonctionne-t-il à l'intérieur d'un fichier `.svelte`, dans son `<script lang=\"ts\">` ?",
    "options": [
      "Les outils de langage Svelte vérifient les types des props/état/expressions de balisage par rapport à votre `tsconfig`",
      "Les types ne sont que de la documentation, effacés sans vérification",
      "TS compile en fichiers JS séparés par composant",
      "Seul le JSDoc est pris en charge"
    ],
    "correctIndex": 0,
    "explanation": "`lang=\"ts\"` plus l'outillage svelte-check/VS Code donne une vérification complète : les types de props, gestionnaires d'événements et expressions de template sont tous typés.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "Que fait `svelte-check` que `tsc` seul ne peut pas faire ?",
    "options": [
      "Rien — tsc couvre `.svelte`",
      "Il vérifie les types à l'intérieur des fichiers `.svelte` (script + template) en utilisant l'outillage de langage Svelte",
      "Il compile le CSS",
      "Il exécute les tests"
    ],
    "correctIndex": 1,
    "explanation": "Un `tsc` ordinaire ne peut pas analyser le balisage Svelte ; `svelte-check` génère un modèle TS virtuel de chaque composant et rapporte des diagnostics dans le script comme dans le template.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "Comment les props de composant sont-elles typées en TS mode runes ?",
    "options": [
      "Des annotations héritées `export let`",
      "Uniquement via un `.d.ts` séparé",
      "Une interface/un type annotant la déstructuration `$props()`",
      "Les props ne peuvent pas être typées en Svelte TS"
    ],
    "correctIndex": 2,
    "explanation": "`let { title, count }: Props = $props()` lie l'objet de props à l'exécution à une forme vérifiée — noms, caractère optionnel et valeurs par défaut inclus.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "Quel type reçoivent les paramètres de gestionnaires d'événements dans un balisage Svelte typé ?",
    "options": [
      "`any` toujours",
      "Uniquement `Event`",
      "Ils doivent être annotés manuellement partout",
      "Le type d'événement DOM spécifique (par ex. `MouseEvent`) inféré de l'attribut"
    ],
    "correctIndex": 3,
    "explanation": "Les outils de langage savent que `onclick` attend un gestionnaire de souris, `(e)` est donc typé contextuellement sans annotation (les annotations explicites fonctionnent aussi).",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "events"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "Quel est le but de `generics` sur `<script generics=\"T\">` ?",
    "options": [
      "Déclarer des paramètres de type afin que les props/callbacks puissent être génériques sur un type choisi par l'appelant",
      "Des variables CSS",
      "Des params de route",
      "Des indications de performance"
    ],
    "correctIndex": 0,
    "explanation": "Les composants génériques (`<script generics=\"T\">` + `item: T`) permettent aux composants réutilisables (listes, selects) d'inférer les types d'éléments à chaque site d'utilisation.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "components"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "Dans les modules `.svelte.ts`, qu'apporte l'extension à un fichier TS ?",
    "options": [
      "Rien",
      "La reconnaissance des runes ($state/$derived/$effect) avec des types TypeScript complets",
      "Le JSX automatique",
      "Les modules CSS"
    ],
    "correctIndex": 1,
    "explanation": "`.svelte.ts` est le foyer typé de la logique réactive : les classes/modules utilisant les runes conservent des types statiques à travers les frontières de composants.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "runes"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "Pourquoi le typage de `$props()` attrape-t-il les erreurs du parent à la compilation ?",
    "options": [
      "Une validation à l'exécution",
      "Cela fetch l'enfant à l'exécution",
      "Les noms/types d'attributs du parent sont vérifiés par rapport à l'interface Props déclarée de l'enfant par les outils de langage",
      "Vite valide les props"
    ],
    "correctIndex": 2,
    "explanation": "La vérification inter-composants est une fonctionnalité des outils de langage : passer `count=\"x\"` à une prop `count: number` est un diagnostic avant l'exécution.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "Que donne le typage `Snippet<[...params]>` pour les props snippet ?",
    "options": [
      "Rien",
      "Le scopage CSS",
      "La sûreté SSR",
      "Des listes de paramètres vérifiées lors du rendu `{@render row(item)}` — une mauvaise arité/des mauvais types sont des erreurs"
    ],
    "correctIndex": 3,
    "explanation": "Les types de snippet sont des types de fonction : `Snippet<[Item]>` signifie rendable avec un argument Item, vérifié aux sites de définition et d'appel.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "snippets"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Que deviennent les types TS à l'exécution dans Svelte ?",
    "options": [
      "Ils sont effacés — les types ne sont qu'à la compilation, aucun coût ni vérification à l'exécution",
      "Ils deviennent des validateurs",
      "Ils se sérialisent dans les props",
      "Ils affectent la taille du bundle proportionnellement"
    ],
    "correctIndex": 0,
    "explanation": "Comme tout TS, les annotations disparaissent après transpilación ; la sûreté à l'exécution requiert toujours des gardes explicites pour les données non fiables.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "compiler"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Pourquoi exécuter `svelte-check` en CI plutôt que de compter uniquement sur les diagnostics de l'éditeur ?",
    "options": [
      "Les diagnostics de l'éditeur ne sont ni persistants ni révisables",
      "La CI attrape les erreurs de type dans tout le projet (y compris les fichiers non ouverts) comme barrière de build",
      "C'est plus rapide que l'éditeur",
      "Les éditeurs ne peuvent pas vérifier les types"
    ],
    "correctIndex": 1,
    "explanation": "Une vérification headless de tout le projet en CI garantit que l'arbre committé vérifie les types, pas seulement les fichiers qu'un développeur avait ouverts.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "Quelle bibliothèque est la façon standard de tester unitairement des composants Svelte dans un environnement DOM ?",
    "options": [
      "Enzyme",
      "Chai uniquement",
      "Svelte Testing Library (`@testing-library/svelte`) sur Vitest/jsdom",
      "Uniquement les tests de composants Cypress"
    ],
    "correctIndex": 2,
    "explanation": "Testing Library rend de vrais composants et interroge par rôle/label/texte (requêtes centrées utilisateur), avec Vitest+jsdom comme exécuteur habituel.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "Que retourne `render(Component, { props })` de Testing Library ?",
    "options": [
      "Juste le nœud DOM",
      "Uniquement une promesse",
      "Le code compilé",
      "Des requêtes plus des poignées `container`/`unmount` pour les assertions et la simulation d'événements utilisateur"
    ],
    "correctIndex": 3,
    "explanation": "Render monte le composant et retourne des requêtes liées (getByRole etc.), l'élément container et des contrôles de nettoyage.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Pourquoi interroger par rôle/label plutôt que par test ids dans la philosophie Testing Library ?",
    "options": [
      "Les requêtes rôle/label reflètent la perception de l'UI par les utilisateurs/technologies d'assistance, les tests gardent donc aussi l'accessibilité",
      "Les test ids sont interdits",
      "Elles sont plus courtes",
      "Les sélecteurs CSS ne sont pas pris en charge"
    ],
    "correctIndex": 0,
    "explanation": "Les requêtes centrées utilisateur doublent comme vérifications a11y : si `getByLabelText` ne trouve pas le champ, les utilisateurs de lecteurs d'écran ne le peuvent probablement pas non plus.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Qu'ajoute `@testing-library/user-event` par rapport à `fireEvent` brut ?",
    "options": [
      "Rien",
      "Des séquences d'interaction réalistes (frappe/clic avec focus/touches) plus proches du comportement navigateur que l'envoi d'événements isolés",
      "Le rendu serveur",
      "La fusion de snapshots"
    ],
    "correctIndex": 1,
    "explanation": "User-event simule le pipeline d'entrée complet (focus, frappes, sélection), attrapant des bugs que les événements synthétiques isolés manquent.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "Quand Playwright/Cypress (e2e navigateur) est-il préféré aux tests de composants jsdom ?",
    "options": [
      "Jamais",
      "Pour chaque test unitaire",
      "Pour le comportement dans un vrai navigateur : navigation, hydratation, réseau, vraie mise en page/défilement — ce que jsdom ne peut pas modéliser",
      "Uniquement côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les tests de composants vérifient la logique/le DOM à bas coût ; l'e2e dans un vrai navigateur vérifie des flux complets (routage, SSR/hydratation, actions) de bout en bout.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "sveltekit"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Que doit inclure une configuration Vitest+jsdom pour compiler `.svelte` dans les tests ?",
    "options": [
      "Rien — Vitest analyse Svelte",
      "Un loader webpack",
      "Uniquement des polyfills happy-dom",
      "Le plugin Vite Svelte (comme pour les builds d'application) afin que les imports de `.svelte` se compilent"
    ],
    "correctIndex": 3,
    "explanation": "Les tests passent par Vite : sans plugin-svelte, les imports de composants échouent de la même façon que dans un build d'application non configuré.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Qu'asserte indirectement `screen.getByRole('button', { name: /save/i })` ?",
    "options": [
      "Qu'un bouton accessible existe avec un nom accessible correspondant — couvrant sémantique + étiquetage",
      "Uniquement le nom de balise",
      "Sa classe CSS",
      "Sa position en pixels"
    ],
    "correctIndex": 0,
    "explanation": "Les requêtes rôle+nom traversent l'arbre d'accessibilité, l'assertion échoue donc si l'élément n'est pas un vrai bouton ou n'a pas de texte de label.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "Pourquoi appeler `cleanup()`/le nettoyage automatique entre les tests de composants ?",
    "options": [
      "Pour accélérer les transformations",
      "Les composants montés/le DOM d'un test précédent fuiraient dans les requêtes du test suivant",
      "Pour réinitialiser le compilateur",
      "C'est un cosmétique optionnel"
    ],
    "correctIndex": 1,
    "explanation": "L'isolation requiert de démonter les composants rendus (ou le nettoyage automatique de Testing Library) afin que chaque test parte d'un document vide.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "Comment tester une fonction load SvelteKit isolément ?",
    "options": [
      "Uniquement via l'e2e navigateur",
      "Rendre d'abord la page",
      "L'appeler avec un événement simulé ({ params, fetch, parent, url }) et asserter les données retournées / les signaux error-redirect levés",
      "Elle ne peut pas être testée unitairement"
    ],
    "correctIndex": 2,
    "explanation": "Les loads sont des fonctions async ordinaires de leur événement, simuler `fetch`/`parent` les rend testables unitairement sans serveur.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "À quoi un test snapshot est-il bon/mauvais pour les composants Svelte ?",
    "options": [
      "Toujours suffisant seul",
      "Uniquement pour le CSS",
      "Il exécute le composant",
      "Bon pour attraper une dérive de balisage involontaire ; mauvais pour exprimer le comportement — associez-le à des requêtes comportementales"
    ],
    "correctIndex": 3,
    "explanation": "Les snapshots figent la forme de sortie (utiles pour les régressions) mais ne disent rien sur la correction des interactions, ils complètent donc plutôt que remplacent les tests comportementaux.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "Que permet d'inspecter l'extension navigateur Svelte Devtools ?",
    "options": [
      "L'arbre des composants avec édition en direct des props/état pendant le développement",
      "Uniquement les variables CSS",
      "Les logs serveur",
      "Les bundles de build"
    ],
    "correctIndex": 0,
    "explanation": "Devtools monte un inspecteur d'arbre de composants lié à l'exécution dev : vous pouvez voir/éditer l'état réactif et tracer pourquoi un sous-arbre se re-rend.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "Quel est le rôle de `$inspect` dans le débogage par rapport à Devtools ?",
    "options": [
      "Ils sont identiques",
      "`$inspect` journalise des valeurs réactives dans la console depuis le code (retiré en dev) ; Devtools manipule l'état en direct dans l'UI du navigateur",
      "Devtools journalise uniquement dans la console",
      "`$inspect` édite l'état dans l'UI"
    ],
    "correctIndex": 1,
    "explanation": "Côté code, `$inspect`/`{@debug}` tracent les valeurs dans le temps ; Devtools est une chirurgie interactive de l'état — des surfaces de débogage complémentaires.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "runes"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "Pourquoi Devtools requiert-il que l'application exécute un build dev ?",
    "options": [
      "Ce n'est pas le cas — fonctionne en prod",
      "Les extensions bloquent la prod",
      "L'exécution dev émet l'instrumentation (arbre de composants/métadonnées) que Devtools lit ; la production la retire",
      "Il n'a besoin que des source maps"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks d'inspection sont une sortie compilateur/exécution réservée au dev, gardant les bundles de production légers et sans portes dérobées d'édition d'état.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "À diagnostiquer quoi aide la sortie de débogage SvelteKit en dev (journalisation route/load) ?",
    "options": [
      "Le CSS",
      "Les images",
      "Le chargement des polices",
      "Quels loads se sont exécutés, leurs timings/données, et les décisions de routage par requête (via l'overlay dev/la journalisation)"
    ],
    "correctIndex": 3,
    "explanation": "L'outillage dev de Kit surface l'exécution des loads par requête afin de répondre à « pourquoi ces données ne se sont-elles pas mises à jour ? » depuis la console/l'overlay.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "load-functions"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "À identifier quoi aide `console.trace` à l'intérieur d'un `$effect` ?",
    "options": [
      "Quel chemin de code/changement a déclenché la réexécution de l'effet (contexte de pile)",
      "La taille du bundle",
      "L'ordre du DOM",
      "Les problèmes SEO"
    ],
    "correctIndex": 0,
    "explanation": "Les effets se réexécutent pour des raisons suivies qui ne sont pas affichées par défaut ; tracer/journaliser dans l'effet révèle la chaîne d'appels déclenchante.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "Pourquoi garder `console.log`/`$inspect` hors des considérations de production ?",
    "options": [
      "Ils ralentissent la frappe",
      "Le compilateur dev retire `$inspect`/`{@debug}` en prod ; les console logs épars sont toujours expédiés sauf lint/retrait",
      "Ils cassent le SSR",
      "Ils sont illégaux"
    ],
    "correctIndex": 1,
    "explanation": "Les helpers de débogage spécifiques à Svelte sont retirés des builds prod automatiquement, mais les instructions console ordinaires restent votre responsabilité.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "Que vous dit un avertissement de mismatch d'hydratation en dev ?",
    "options": [
      "Le CSS n'a pas pu se charger",
      "La base de données est down",
      "Le premier rendu du client diffère du HTML serveur — trouvez la sortie de rendu non déterministe",
      "Le routage est désactivé"
    ],
    "correctIndex": 2,
    "explanation": "L'overlay dev diffère la sortie d'hydratation attendue et réelle, pointant le nœud exact dont les rendus serveur/client ont divergé.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "server-side-rendering"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "Comment les outils Performance du navigateur peuvent-ils compléter Svelte Devtools pour les boucles d'effets ?",
    "options": [
      "Ils ne le peuvent pas",
      "Les outils Performance éditent l'état",
      "La détection de boucles est automatique dans Chrome",
      "Devtools montre la causalité d'état ; les traces Performance montrent le coût par trame/les tâches longues — ensemble ils séparent boucles logiques et thrash de mise en page"
    ],
    "correctIndex": 3,
    "explanation": "L'outillage d'état explique pourquoi les mises à jour surviennent ; les traces de performance expliquent ce qu'elles coûtent — le diagnostic de boucle requiert généralement les deux vues.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "Qu'est-ce que l'édition d'état dans Devtools ne prouve PAS ?",
    "options": [
      "Que le flux d'événements de l'application définit cet état correctement — les éditions manuelles contournent handlers/invariants",
      "Qu'un bug existe",
      "Quoi que ce soit de visuel",
      "L'identité du composant"
    ],
    "correctIndex": 0,
    "explanation": "L'édition en direct sert aux tests d'hypothèses (« si ceci valait X, Y se rendrait-il ? ») ; le vrai correctif doit amener le code de l'application à produire X par ses propres chemins.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Quelle variable d'environnement SvelteKit contrôle la journalisation dev verbeuse des requêtes serveur ?",
    "options": [
      "`NODE_ENV=production` l'active",
      "`DEBUG` affecte la journalisation interne de SvelteKit en développement (en plus de la sortie console normale)",
      "Il n'y a pas de journalisation",
      "Uniquement via Devtools"
    ],
    "correctIndex": 1,
    "explanation": "Kit journalise requêtes/loads en dev dans le terminal ; basculer la verbosité debug à cet endroit (au lieu de deviner) accélère les mystères de load/routage.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "sveltekit"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "Qu'attrape l'avertissement a11y du compilateur Svelte au moment du build ?",
    "options": [
      "Un CSS lent",
      "La taille du bundle",
      "Des motifs comme des gestionnaires de clic sur des éléments non interactifs, des textes alt/labels manquants, un usage ARIA invalide",
      "Des erreurs de type"
    ],
    "correctIndex": 2,
    "explanation": "Le compilateur signale statiquement les erreurs d'accessibilité courantes (sémantique interactive manquante, labels absents) afin qu'elles soient corrigées à l'écriture.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Pourquoi un `<div>` cliquable devrait-il plutôt être un `<button>` dans les applications Svelte ?",
    "options": [
      "Les boutons sont mieux stylés",
      "Les divs ne peuvent pas avoir de gestionnaires",
      "Svelte interdit les clics sur div",
      "Les vrais boutons obtiennent gratuitement focus clavier/activation, rôles et sémantique disabled — les divs requièrent tout cela construit à la main"
    ],
    "correctIndex": 3,
    "explanation": "Les éléments interactifs natifs portent le contrat d'accessibilité (tabbable, Entrée/Espace, rôle) que les divs personnalisés doivent recréer péniblement et manquent généralement.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "Quel minimum l'opérabilité au clavier exige-t-elle d'un widget personnalisé ?",
    "options": [
      "La focusabilité, un focus visible, et des touches d'activation/navigation correspondant à son rôle (flèches pour curseurs/listes, Échap pour fermer)",
      "Uniquement le support de la souris",
      "Uniquement l'ordre de Tab",
      "Uniquement les noms de lecteur d'écran"
    ],
    "correctIndex": 0,
    "explanation": "Les utilisateurs clavier ont besoin du modèle d'interaction complet : focus atteignable et visible et touches adaptées au rôle (pratiques WAI-ARIA), pas juste un gestionnaire de clic.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "À quoi sert `aria-live` ?",
    "options": [
      "À styliser les régions live",
      "À annoncer les changements de contenu dynamique (toasts, résultats) aux technologies d'assistance sans déplacer le focus",
      "Aux événements envoyés par le serveur",
      "À mettre les animations en pause"
    ],
    "correctIndex": 1,
    "explanation": "Les régions live permettent aux mises à jour asynchrones (résultats de recherche, confirmations d'enregistrement) d'être prononcées par les lecteurs d'écran tandis que le focus reste en place.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "Comment les erreurs de formulaire devraient-elles être associées aux entrées pour l'accessibilité ?",
    "options": [
      "Par la couleur uniquement",
      "Uniquement via le placeholder",
      "Avec `aria-describedby`/`aria-invalid` pointant vers le texte d'erreur, plus un label textuel par champ",
      "Uniquement par annonce globale"
    ],
    "correctIndex": 2,
    "explanation": "L'association programmatique (label for=`id`, describedby pour les erreurs, état invalide) rend les erreurs trouvables par les TA et les utilisateurs clavier, pas seulement les voyants.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "De quoi la media query `prefers-reduced-motion` protège-t-elle lorsqu'elle est respectée ?",
    "options": [
      "Des réseaux lents",
      "Du daltonisme",
      "Des pénalités SEO",
      "De l'inconfort vestibulaire causé par de grandes animations longues, la parallaxe et les mouvements auto-joués"
    ],
    "correctIndex": 3,
    "explanation": "Réduire/désactiver le mouvement pour les utilisateurs qui le demandent évite des déclencheurs de vertiges/nausées provenant d'interfaces à fort fly/fade.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "transitions"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Pourquoi la visibilité du focus (`:focus-visible`) est-elle une exigence d'accessibilité, pas un raffinement ?",
    "options": [
      "Les utilisateurs clavier naviguent grâce à l'indicateur de focus ; le masquer (outline:none sans remplacement) rend la position inconnaissable",
      "Cela a l'air moderne",
      "Les navigateurs l'exigent pour les clics",
      "Cela améliore le SEO"
    ],
    "correctIndex": 0,
    "explanation": "Un anneau de focus visible est le curseur de l'utilisateur clavier. Retirer les outlines sans remplacement stylé les laisse bloqués.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "styling"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "Que donne une association `<label for>` correcte à un contrôle de formulaire ?",
    "options": [
      "Uniquement du style",
      "Cliquer le label focus/clique le contrôle, et son nom accessible vient automatiquement du texte du label",
      "La validation",
      "La soumission"
    ],
    "correctIndex": 1,
    "explanation": "L'association explicite de label donne un nom accessible gratuit et une cible de clic plus grande — le gain a11y le moins cher dans les formulaires.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "Lorsqu'une modale s'ouvre, quelle gestion du focus l'accessibilité attend-elle ?",
    "options": [
      "Le focus reste sur le déclencheur d'arrière-plan",
      "Le focus est entièrement masqué",
      "Le focus entre dans le dialogue, y est piégé tant qu'il est ouvert, et retourne au déclencheur à la fermeture",
      "Tab cycle dans toute la page"
    ],
    "correctIndex": 2,
    "explanation": "Motif dialogue : focus initial à l'intérieur, confinement tant qu'il est ouvert, restauration à la fermeture — plus fermeture par Échap et sémantique de dialogue étiquetée.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "component-composition"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "Quel est le nom accessible d'un bouton avec icône seule ?",
    "options": [
      "Uniquement le titre de son SVG",
      "Son nom de fichier",
      "Rien n'est nécessaire",
      "Le texte de `aria-label` (ou un texte visuellement masqué), car l'icône elle-même ne transmet aucun nom"
    ],
    "correctIndex": 3,
    "explanation": "Les contrôles à icône seule ont besoin d'un nom explicite (`aria-label=\"Close\"`) sinon les lecteurs d'écran annoncent un « button » sans signification.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "testing"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Pourquoi la sortie compilée de Svelte est-elle relativement petite par rapport aux frameworks à DOM virtuel ?",
    "options": [
      "Aucun runtime/diff de DOM virtuel n'est expédié ; le code impératif par composant est léger en framework",
      "Elle inline le DOM dans le HTML",
      "Le CSS est exclu",
      "Les composants sont réservés au serveur"
    ],
    "correctIndex": 0,
    "explanation": "Le compilateur déplace la connaissance du diff au moment du build, l'exécution n'est donc que signaux/effets plus du code DOM ciblé — moins de JS à télécharger et exécuter.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "compiler"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "Quel est le principal bénéfice de performance de la réactivité fine pour les grandes listes ?",
    "options": [
      "Les listes ne se rendent que côté serveur",
      "Seules les lignes/effets lisant les données modifiées se réexécutent, au lieu de différ tout la liste/l'arbre",
      "Les listes n'ont pas besoin de clés",
      "Les nœuds DOM sont réutilisés depuis le cache"
    ],
    "correctIndex": 1,
    "explanation": "Le suivi de signaux limite les mises à jour aux dépendants de la valeur modifiée, l'édition d'une ligne ne re-rend donc pas ses frères.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Comment le code-splitting par route aide-t-il le chargement initial dans SvelteKit ?",
    "options": [
      "Il n'aide pas",
      "Toutes les routes se préchargent toujours",
      "Seuls les composants/JS de load de la route visitée sont expédiés initialement ; les autres routes se chargent paresseusement à la navigation/au preload",
      "Le splitting désactive le SSR"
    ],
    "correctIndex": 2,
    "explanation": "Les chunks par route gardent le premier paint petit ; `data-sveltekit-preload-*` récupère ensuite les routes suivantes probables pendant l'inactivité/le survol.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "Quelle est une cause courante de jank : des effets lisant/écrivant des propriétés de mise en page à chaque trame ?",
    "options": [
      "Trop de CSS",
      "L'optimisation du compilateur",
      "Les styles scopés",
      "Le layout thrash : lecture (offsetHeight) → écriture → reflow forcé répété dans une même trame"
    ],
    "correctIndex": 3,
    "explanation": "Entrelacer lectures et écritures de mise en page force des reflows synchrones ; regroupez les lectures d'abord, puis les écritures (ou utilisez transform/ResizeObserver).",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "effect-runes"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "Pourquoi préférer des blocs each avec clé dans de longues listes fréquemment réordonnées ?",
    "options": [
      "Les lignes conservent leur identité DOM, le réordonnancement/filtre ne touche donc que les nœuds déplacés au lieu de patcher toutes les positions",
      "Les clés sont stylistiques",
      "Les clés trient automatiquement",
      "Les listes sans clé ne peuvent pas animer"
    ],
    "correctIndex": 0,
    "explanation": "Une identité stable minimise le churn DOM (et préserve focus/état) — le gain de performance et de correction se cumule à mesure que les listes grandissent.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "loops"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "Que donne l'animation `will-change`/transform par rapport à l'animation de width/height ?",
    "options": [
      "Rien",
      "Une animation sur le thread du compositeur sans mise en page/paint par trame — un mouvement 60fps plus fluide",
      "Des éléments plus grands",
      "Le rendu serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les transformations/opacité animent sur le compositeur ; les propriétés de mise en page reflowent la page à chaque trame et perdent des trames sur des pages chargées.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "animations"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "Comment l'évaluation paresseuse `$derived` économise-t-elle le travail dans les tableaux de bord ?",
    "options": [
      "Elle ignore la vérification de types",
      "Elle met en cache sur disque",
      "Les calculs coûteux pour des panneaux masqués/non lus ne coûtent rien avant leur affichage/lecture",
      "Elle précharge les données"
    ],
    "correctIndex": 2,
    "explanation": "Les dérivés par tirage ne calculent que lorsqu'un effet/nœud DOM visible les lit — les widgets hors écran ne brûlent pas de CPU à chaque changement d'état.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "derived-runes"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "Quel est le compromis de performance entre garder un panneau masqué monté (visibilité CSS) et le détruire avec `{#if}` ?",
    "options": [
      "Aucun compromis",
      "Détruire est toujours plus rapide",
      "Le masquage CSS met le JS en pause automatiquement",
      "Monté garde état/focus et un réaffichage instantané mais paie effets/timers pendant le masquage ; détruit économise les ressources mais doit recréer l'état"
    ],
    "correctIndex": 3,
    "explanation": "Choisissez par panneau : contenu peu coûteux/sans état → détruire ; coûteux/avec état (vidéo, canvas, éditeur) → garder monté et mettre ses effets en pause lorsqu'il est masqué.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "Pourquoi auditer les imports de bundle pour des bibliothèques lourdes dans les applications Svelte ?",
    "options": [
      "Les imports nommés depuis des packages ESM permettent aux bundlers d'abandonner le code inutilisé ; importer par défaut toute une lib peut tout expédier",
      "Svelte ne peut pas faire de tree-shaking",
      "Les bibliothèques sont réservées au serveur",
      "Le CSS domine"
    ],
    "correctIndex": 0,
    "explanation": "Le tree-shaking dépend de la forme d'import et des drapeaux sideEffects des packages — importer uniquement ce que vous utilisez garde les chunks de route légers.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "Que échange la stratégie viewport/hover de `preload-data` ?",
    "options": [
      "Le SEO contre la vitesse",
      "La bande passante/CPU dépensés à préfetcher les routes suivantes probables contre une navigation perçue plus rapide lorsque les prédictions réussissent",
      "La correction CSS",
      "Entièrement le SSR"
    ],
    "correctIndex": 1,
    "explanation": "Le preload déplace la latence de load vers les moments d'inactivité ; le coût est des requêtes spéculatives potentiellement gaspillées en cas de mauvaise prédiction.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "Quelle est la responsabilité d'un adaptateur SvelteKit au moment du déploiement ?",
    "options": [
      "Écrire les composants",
      "Minifier le CSS",
      "Adapter la sortie du build à une cible d'hébergement (serveur Node, fichiers statiques, fonctions Vercel/Netlify/Cloudflare…)",
      "Générer les types"
    ],
    "correctIndex": 2,
    "explanation": "Une base de code, de nombreux runtimes : l'adaptateur émet la sortie serveur/preset/statique attendue par chaque plateforme, configurée dans `svelte.config.js`.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "Quel adaptateur convient à un site entièrement statique sans endpoints/loads serveur ?",
    "options": [
      "adapter-node",
      "adapter-auto toujours",
      "Aucun adaptateur nécessaire",
      "adapter-static (toutes les routes pré-rendables)"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static émet du HTML/assets pré-rendus pour tout hébergeur statique lorsque chaque route peut être construite à l'avance — aucun runtime serveur requis.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "Qu'est-ce qui casse un déploiement statique : un load `+page.server.js` récupérant des données par requête ?",
    "options": [
      "La sortie statique est au moment du build ; les loads serveur dépendants de la requête ne peuvent pas être pré-rendus pour un hébergement statique anonyme",
      "Rien",
      "Le CSS casse",
      "Le routage casse"
    ],
    "correctIndex": 0,
    "explanation": "Les secrets/données de session par requête requièrent un serveur en marche (ou des fonctions de plateforme via le bon adaptateur) — les fichiers statiques servent une réponse cuite unique à tout le monde.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "Que produit adapter-node ?",
    "options": [
      "Uniquement un dossier statique",
      "Un serveur Node.js autonome (`build/`) que vous lancez avec `node build` (avec les env `PORT`/`HOST`)",
      "Automatiquement une image Docker",
      "Des fonctions edge"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node bundle un serveur autonome pour VM/conteneurs, configuré via les env PORT/HOST/ORIGIN au moment de l'exécution.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "Que fait `adapter-auto` lorsqu'aucune plateforme n'est détectée ?",
    "options": [
      "Devine Vercel",
      "Installe Node",
      "Retombe (avec un avertissement) sur une sortie no-op/statique et vous invite à choisir un adaptateur spécifique",
      "Désactive le SSR"
    ],
    "correctIndex": 2,
    "explanation": "La détection automatique couvre les plateformes connues ; ailleurs elle avertit plutôt que de supposer silencieusement — choisissez un adaptateur explicite pour des déploiements reproductibles.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "Comment les variables d'environnement diffèrent-elles entre le code serveur et la configuration exposée au client dans SvelteKit ?",
    "options": [
      "Tout l'env est public",
      "L'env client est compilé, l'env serveur est à l'exécution — même exposition",
      "Il n'y a pas de système d'env",
      "`$env/dynamic/private` est réservé au serveur ; seules les variables préfixées `PUBLIC_` (via `$env/dynamic/public`) atteignent le navigateur"
    ],
    "correctIndex": 3,
    "explanation": "La séparation privé/public est la frontière du secret : clés API dans les modules/env serveur, configuration publiable explicitement préfixée pour le client.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "Que résout `paths.base` dans la configuration pour des déploiements de site-projet (par ex. GitHub Pages sous un sous-chemin) ?",
    "options": [
      "Préfixer toutes les URL d'assets/liens avec le sous-chemin afin que l'application fonctionne lorsqu'elle est servie depuis `/<repo>/`",
      "Le SEO",
      "Les params de routage",
      "Le hashing CSS"
    ],
    "correctIndex": 0,
    "explanation": "Lorsqu'une application est montée sous un sous-chemin plutôt qu'à la racine du domaine, `paths.base` (et des chemins d'assets relatifs) garde les URL résolues correctement.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "Pourquoi les secrets ne doivent-ils jamais vivre dans des modules `$lib` importés côté client ?",
    "options": [
      "TypeScript interdit les chaînes à cet endroit",
      "Tout ce qui est importé par du code client est bundlé/expédié aux navigateurs — les secrets qui s'y trouvent sont publics",
      "Ils sont automatiquement retirés",
      "Les fichiers réservés au dev sont sûrs"
    ],
    "correctIndex": 1,
    "explanation": "Le bundling est une exposition : les identifiants appartiennent à des modules réservés au serveur (`*.server.js`/env privé), jamais au code que le navigateur télécharge.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "Que doit-il être vrai de chaque route pour qu'adapter-static réussisse ?",
    "options": [
      "Les routes utilisent librement des loads serveur",
      "Le SSR doit être désactivé globalement",
      "Chaque page/endpoint doit être pré-rendable au moment du build (pas de données serveur par requête)",
      "L'application a besoin d'une base de données"
    ],
    "correctIndex": 2,
    "explanation": "Les adaptateurs statiques cuisent les réponses au build : toute route requérant des données au moment de la requête (sessions, BD en direct) échoue ou doit être repensée pour fetch côté client.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "Quelle étape de vérification prouve qu'un build SvelteKit est déployable avant le push ?",
    "options": [
      "Uniquement `npm run dev` ayant l'air correct",
      "Vérifier git status",
      "Ouvrir l'éditeur",
      "`npm run build` avec l'adaptateur choisi réussit et (pour node) `node build` sert / (pour statique) le dossier de sortie sert correctement"
    ],
    "correctIndex": 3,
    "explanation": "Le mode dev masque les problèmes de déploiement (SSR/pré-rendu/env) ; construire avec le vrai adaptateur et servir sa sortie est la répétition du déploiement.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 901,
    "type": "practical",
    "question": "Deux instances de ce composant sont montées. Que montre chaque `<p>` après le clic sur le bouton de la première instance ?\n\n```svelte\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>+</button><p>{count}</p>\n```",
    "options": [
      "La première montre 1, la seconde montre toujours 0 (état par instance)",
      "Les deux montrent 1 (état partagé par le module)",
      "Les deux restent à 0",
      "La seconde montre 1 après un délai"
    ],
    "correctIndex": 0,
    "explanation": "Le `$state` du script d'instance est créé par instance, cliquer un bouton ne mute donc que le count de cette instance ; le DOM/les effets de l'autre instance n'en dépendaient jamais.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 902,
    "type": "practical",
    "question": "Un compteur utilise plutôt l'état de module. Que se passe-t-il lorsque le second bouton incrémente ?\n\n```svelte\n<script module>\n  let total = $state(0);\n</script>\n<script>\n  export const inc = () => total++;\n</script>\n<button onclick={inc}>+</button><p>{total}</p>\n```",
    "options": [
      "Chaque instance garde son propre total",
      "Les deux instances partagent un même `total` et les deux paragraphes se mettent à jour ensemble",
      "Les variables de module ne peuvent pas être réactives",
      "Seule l'instance cliquée se met à jour"
    ],
    "correctIndex": 1,
    "explanation": "Le code de niveau supérieur de `<script module>` est évalué une fois par chargement de module, le `$state` qui s'y trouve est donc une source partagée unique que chaque instance lit.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 903,
    "type": "practical",
    "question": "Quel import fonctionne pour ce fichier de composant dans une application Vite ?\n\n```svelte\n<!-- src/lib/Card.svelte -->\n<script>let { title } = $props();</script><h2>{title}</h2>\n```",
    "options": [
      "`import Card from './Card.js'`",
      "`import { Card } from './Card.svelte'`",
      "`import Card from './Card.svelte'`",
      "`require('./Card')`"
    ],
    "correctIndex": 2,
    "explanation": "L'export par défaut d'un composant `.svelte` est le constructeur du composant (compilé par le plugin Vite), le chemin d'import doit donc inclure l'extension `.svelte` et l'importer par défaut.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "vite-plugin"
    ]
  },
  {
    "id": 904,
    "type": "practical",
    "question": "Styles après montage : quel élément reçoit le style scopé `h2 { color: red }` de ce fichier ?\n\n```svelte\n<h2>Hi</h2>\n<style>h2 { color: red; }</style>\n```\nutilisé à l'intérieur d'un parent qui rend aussi son propre `<h2>`.",
    "options": [
      "Les `<h2>` de l'enfant et du parent",
      "Aucun — les blocs style sont inertes",
      "Uniquement lorsque le parent importe le style",
      "Uniquement le `<h2>` écrit dans ce composant (le compilateur hashe ses sélecteurs vers ses propres éléments)"
    ],
    "correctIndex": 3,
    "explanation": "La classe de hash n'est ajoutée qu'aux éléments que le balisage de ce composant crée ; le propre `<h2>` d'un parent a une portée différente et n'est pas touché.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "components",
      "styling"
    ]
  },
  {
    "id": 905,
    "type": "practical",
    "question": "Un composant layout a un balisage children qui lit une variable que seul le parent définit. Que complète le snippet ci-dessous pour qu'il compile ?\n\n```svelte\n<!-- Layout.svelte -->\n<script>let { children } = $props();</script>\n<main>{@render children()}</main>\n<!-- Parent: -->\n<Layout><p>{user.name}</p></Layout>\n```",
    "options": [
      "Rien — cela fonctionne tel quel, le snippet se résout dans la portée du parent",
      "Ajouter `user` comme prop à Layout",
      "Envelopper les children dans un store",
      "Utiliser `<slot>` à la place"
    ],
    "correctIndex": 0,
    "explanation": "Les snippets sont des fermetures sur leur portée définissante (parent), `user` se résout donc là où le balisage a été écrit bien que Layout le rende.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "components",
      "snippets"
    ]
  },
  {
    "id": 906,
    "type": "practical",
    "question": "Ce composant est utilisé comme `<Badge text=\"New\"/>` deux fois. Que se rend-il ?\n\n```svelte\n<script>let n = 0; let { text } = $props(); n++;</script>\n<span>{text} #{n}</span>\n```",
    "options": [
      "Le premier `#1`, le second `#2` (partagé)",
      "Deux spans se terminant tous deux par `#1` (le script d'instance s'exécute par instance, en partant de 0 à chaque fois)",
      "Les deux `#2`",
      "Une erreur de compilation pour mutation pendant l'init"
    ],
    "correctIndex": 1,
    "explanation": "Chaque montage réexécute le script d'instance à partir de zéro : `n` part de 0, s'incrémente à 1, dans les deux instances indépendamment.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 907,
    "type": "practical",
    "question": "Un module compteur `.svelte.ts` est importé par deux composants. Les deux boutons appellent `counter.inc()`. Après deux clics (un par composant), un `<p>` partagé dans chacun montre :\n\n```svelte\n// counter.svelte.ts\nexport const counter = { n: $state(0), inc() { this.n++; } };\n```",
    "options": [
      "0 dans les deux (les modules ne partagent pas l'état)",
      "1 dans chacun",
      "2 dans les deux (même instance de module réactif)",
      "Cela dépend de l'ordre d'import"
    ],
    "correctIndex": 2,
    "explanation": "Les singletons de module sont évalués une fois : les deux composants importent le même objet `counter` dont le champ `$state` est une source réactive partagée unique.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 908,
    "type": "practical",
    "question": "Quel snippet enregistre correctement ceci comme un élément personnalisé utilisable comme `<my-widget>` en HTML ordinaire ?\n\n```svelte\n<svelte:options customElement=\"my-widget\"/>\n<script>let { label = 'Hi' } = $props();</script><span>{label}</span>\n```",
    "options": [
      "Cela ne fonctionne qu'après l'ajout manuel de `tagName`",
      "Les éléments personnalisés requièrent un fichier wrapper `.js`",
      "Cela devient `<MyWidget>` à la place",
      "Cela fonctionne déjà — `<my-widget>` est la balise d'élément personnalisé"
    ],
    "correctIndex": 3,
    "explanation": "L'option `customElement` dit au compilateur d'envelopper le composant comme un Web Component enregistré sous ce nom de balise.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 909,
    "type": "practical",
    "question": "Un parent passe explicitement une prop snippet. Que se rend-il à l'intérieur de `Wrap` ?\n\n```svelte\n<!-- Parent -->\n{#snippet footer()}<small>bye</small>{/snippet}\n<WrapTODO {footer} />\n<!-- Wrap -->\n<script>let { footer } = $props();</script><div>{@render footer()}</div>\n```",
    "options": [
      "`<small>bye</small>` rendu là où Wrap l'appelle",
      "Le texte littéral 'bye' sans style",
      "Rien — les snippets ne peuvent pas être des props",
      "Une erreur : footer n'est pas un composant"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs de snippet sont des props de première classe ; Wrap rend le snippet défini par le parent à l'emplacement qu'il choisit.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "components",
      "snippets"
    ]
  },
  {
    "id": 910,
    "type": "practical",
    "question": "Réordonner les blocs dans ce fichier ne provoque une erreur que si...\n\n```svelte\n<style>p{color:blue}</style>\n<p>text</p>\n<script>let x = 1;</script>\n```",
    "options": [
      "Le script doit être en premier",
      "Jamais — l'ordre des blocs est libre, ceci compile et rend 'text' en bleu",
      "Le style doit être en dernier",
      "Le balisage doit venir en premier"
    ],
    "correctIndex": 1,
    "explanation": "Le compilateur reconnaît les régions de niveau supérieur dans n'importe quel ordre ; un script après le balisage s'initialise toujours avant le rendu dans la sortie compilée.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 911,
    "type": "practical",
    "question": "Que contient ce paragraphe à l'exécution ?\n\n```svelte\n<script>let html = '<b>Bold</b>';</script>\n<p>{@html html}</p>\n```",
    "options": [
      "Le texte littéral `<b>Bold</b>`",
      "Le texte 'undefined'",
      "Du texte gras rendu (balises analysées comme HTML)",
      "Une chaîne échappée `&lt;b&gt;`"
    ],
    "correctIndex": 2,
    "explanation": "`{@html}` insère la chaîne comme du balisage plutôt que du texte, `<b>` crée donc un vrai élément gras — entrée de confiance uniquement.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "Dans un bloc each, que rend `{@const label}` disponible dans le snippet ci-dessous ?\n\n```svelte\n{#each users as u}\n  {@const label = u.name.toUpperCase()}\n  <li>{label}</li>\n{/each}\n```",
    "options": [
      "`label` pour tout le composant après la boucle",
      "Rien — `@const` est réservé au script",
      "Une constante globale",
      "`label` uniquement dans la portée du bloc de cette itération"
    ],
    "correctIndex": 3,
    "explanation": "`{@const}` est limité au bloc, recalculé par itération — l'idiome de nom dérivé local à la boucle.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "Quel texte est écrit pour un snippet JSON montré aux utilisateurs ?\n\n```svelte\n<p>Use {'{'} \"key\": 1 {'}'}</p>\n```",
    "options": [
      "`Use { \"key\": 1 }` avec des accolades littérales",
      "Une erreur de compilation",
      "Rien après 'Use'",
      "`Use undefined`"
    ],
    "correctIndex": 0,
    "explanation": "Les expressions d'accolades `{'{'}` émettent des accolades littérales, l'échappement standard pour montrer des accolades JSON/code dans la prose.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "Quel élément reçoit la classe `active` lorsque `tab` vaut 'settings' ?\n\n```svelte\n<script>let tab = $state('settings');</script>\n<button class=\"tab\" class:active={tab === 'settings'}>Settings</button>\n```",
    "options": [
      "Aucun élément — les directives de classe remplacent les classes statiques",
      "Le bouton (statique 'tab' plus 'active' conditionnel)",
      "Uniquement si tab est une chaîne truthy 'settings' échoue",
      "Une erreur de compilation pour mélange"
    ],
    "correctIndex": 1,
    "explanation": "`class:` bascule uniquement sa propre classe, en se composant avec le `class=\"tab\"` statique déjà présent.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "styling"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "Un composant contribue un titre de page via son balisage. Quelle est la balise correcte ?\n\n```svelte\n<svelte:head><title>Dashboard</title></svelte:head>\n<main>...</main>\n```",
    "options": [
      "Elle rend un `<title>` invisible dans `<main>`",
      "Le contenu head est abandonné dans les composants",
      "Ceci hisse `<title>` dans le head du document où que le composant soit monté",
      "Il requiert `bind:` sur le titre"
    ],
    "correctIndex": 2,
    "explanation": "Le contenu de `<svelte:head>` est relocalisé dans le vrai head du document par le compilateur/l'exécution, tout composant monté peut donc contribuer des balises head.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "Transmettre des attributs inconnus à un bouton : quel balisage y parvient ?\n\n```svelte\n<script>let { label, ...rest } = $props();</script>\n<button {...rest}>{label}</button>\n```",
    "options": [
      "`bind:rest` les lie bidirectionnellement",
      "`{rest}` rend l'objet comme du texte",
      "Rien — rest ne peut pas être utilisé dans le balisage",
      "`{...rest}` propage les props restantes comme attributs"
    ],
    "correctIndex": 3,
    "explanation": "Le spread applique chaque propriété de rest comme un attribut/prop, le motif standard de transmission de composant wrapper.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "props"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "Balise pilotée par les données : `kind` vaut 'section'. Quel élément se rend-il ?\n\n```svelte\n<script>let { kind } = $props();</script>\n<svelte:element this={kind} class=\"box\">Hi</svelte:element>\n```",
    "options": [
      "Un élément `<section class=\"box\">`",
      "Une balise littérale `<svelte:element>` dans le DOM",
      "Rien — les balises dynamiques ne sont pas prises en charge",
      "Un placeholder de commentaire"
    ],
    "correctIndex": 0,
    "explanation": "`<svelte:element this={kind}>` crée l'élément dont le nom se résout à `kind` à l'exécution.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "Que rend ceci lorsque `maybe` vaut `undefined` ?\n\n```svelte\n<script>let maybe;</script>\n<p>[{maybe}]</p>\n```",
    "options": [
      "`[undefined]`",
      "`[]` — une valeur nullish s'interpole en vide",
      "`[null]`",
      "Une erreur à l'exécution"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs d'expression nullish produisent un nœud texte vide entre les crochets.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "```\n{@debug pair}\n```\n\nest ajouté sous un compteur. Quand le log console se met-il à jour ?",
    "options": [
      "Une fois à la compilation",
      "À chaque clic n'importe où",
      "Chaque fois que le composant se met à jour pendant que `pair` change (dev uniquement, retiré en prod)",
      "Jamais — les balises debug sont inertes"
    ],
    "correctIndex": 2,
    "explanation": "`{@debug}` journalise les valeurs nommées lors des mises à jour dans les builds de développement et est retiré pour la production.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "devtools"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "Un commentaire\n\n```\n<!-- draft -->\n```\n\ndans le balisage : quoi atteint le navigateur ?",
    "options": [
      "Le commentaire est toujours conservé mot pour mot",
      "Il devient un nœud texte 'draft'",
      "Il casse l'analyseur",
      "Le compilateur abandonne les commentaires HTML par défaut (sauf conservation par options)"
    ],
    "correctIndex": 3,
    "explanation": "Les commentaires de balisage sont consommés par l'analyseur et non émis par défaut, gardant le HTML de production propre.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "compiler"
    ]
  },
  {
    "id": 921,
    "type": "practical",
    "question": "Que se rend-il après le clic sur le bouton ?\n\n```svelte\n<script>\n  let n = $state(1);\n  let doubled = $derived(n * 2);\n</script>\n<button onclick={() => n++}>inc</button>\n<p>{n}/{doubled}</p>\n```",
    "options": [
      "`2/4` — le dérivé se recalcule paresseusement pour l'effet du paragraphe",
      "`1/2` — le dérivé est calculé une seule fois à la création",
      "`2/2`",
      "Doubled montre 'undefined'"
    ],
    "correctIndex": 0,
    "explanation": "L'effet du paragraphe lit les deux signaux après le clic ; `n` vaut 2 et le dérivé sale se recalcule à 4 à la lecture.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 922,
    "type": "practical",
    "question": "Dans un effet, `untrack()` enveloppe une lecture de `theme`. Que se passe-t-il lorsque seul `theme` change ?\n\n```svelte\n<script>\n  let theme = $state('light'); let clicks = $state(0);\n  $effect(() => { clicks; untrack(() => theme); log(theme); });\n</script>\n```",
    "options": [
      "L'effet se réexécute (theme est suivi implicitement)",
      "L'effet ne se réexécute PAS pour theme seul — la lecture non suivie n'abonne rien",
      "L'effet ne s'exécute plus jamais",
      "Theme devient non réactif globalement"
    ],
    "correctIndex": 1,
    "explanation": "`untrack` observe la valeur actuelle de theme sans enregistrer de dépendance, seul `clicks` (suivi) peut donc redéclencher.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "Un tableau `$state` est muté avec `push`. Quelle sortie se met à jour réactivement ?\n\n```svelte\n<script>let items = $state(['a']);</script>\n<button onclick={() => items.push('b')}>add</button>\n{#each items as i}<span>{i}</span>{/each}\n```",
    "options": [
      "Aucun span n'existe avant réassignation",
      "Uniquement après navigation",
      "Un second span 'b' apparaît (le tableau proxifié notifie les lecteurs de longueur/index)",
      "Le bloc each lève une erreur sur push"
    ],
    "correctIndex": 2,
    "explanation": "Le proxy `$state` suit longueur/indices, push notifie donc l'effet du bloc each qui ajoute la nouvelle ligne.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "Test de dépendance en losange : que montre le paragraphe après que `a` devient 10 ?\n\n```svelte\n<script>\n  let a = $state(1);\n  let b = $derived(a + 1);\n  let c = $derived(a * 10);\n  let d = $derived(b + c);\n</script>\n<button onclick={() => a = 10}>go</button><p>{d}</p>\n```",
    "options": [
      "`12` (une branche périmée : 11 + 1)",
      "`101`",
      "`11`",
      "`111` (b=11, c=100, stabilisé de manière cohérente)"
    ],
    "correctIndex": 3,
    "explanation": "Les signaux push-pull stabilisent tout le graphe avant l'exécution des effets : b et c reflètent tous deux a=10, d vaut donc 11+100=111 sans état glitch.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 925,
    "type": "practical",
    "question": "Appeler `flushSync(() => count++)` puis lire immédiatement le paragraphe DOM donne :\n\n```svelte\n<script>let count = $state(0);</script>\n<button onclick={() => { flushSync(() => count++); seen = para.textContent; }}>x</button>\n<p bind:this={para}>{count}</p>\n```",
    "options": [
      "La nouvelle valeur '1' — flushSync a forcé effets/DOM avant de retourner",
      "L'ancienne valeur '0' (le flush est asynchrone)",
      "Une erreur : flushSync est réservé au serveur",
      "`seen` reste undefined"
    ],
    "correctIndex": 0,
    "explanation": "`flushSync` draine les effets en attente de manière synchrone, les lectures DOM ultérieures observent donc le texte post-mise à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "Un effet ne journalise qu'au montage malgré le changement de `price` dans les lectures du balisage. Pourquoi ?\n\n```svelte\n<script>\n  let price = $state(5);\n  $effect(() => { console.log(untrack(() => price)); });\n</script>\n<button onclick={() => price++}>up</button><p>{price}</p>\n```",
    "options": [
      "Les effets ne peuvent pas lire $state",
      "La seule lecture est dans `untrack`, l'effet ne s'abonne donc à rien et s'exécute une fois",
      "Price n'est pas réactif dans les effets",
      "Console.log est retiré"
    ],
    "correctIndex": 1,
    "explanation": "Sans lectures suivies, l'effet a zéro dépendances : il exécute son passage initial post-montage et jamais plus.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "Un dérivé est lu dans deux effets après un changement. Combien de fois sa fonction s'exécute-t-elle ?\n\n```svelte\n<script>\n  let n = $state(2);\n  let expensive = $derived.by(() => { runs++; return n * 100; });\n</script>\n```",
    "options": [
      "Une fois par lecteur d'effet",
      "Jamais — les dérivés sont paresseux pour toujours",
      "Une fois par cycle d'exécution (en cache), pas une fois par lecteur",
      "Une fois par rendu de toute l'application"
    ],
    "correctIndex": 2,
    "explanation": "Mémorisé par cycle sale : le premier lecteur recalcule et met en cache ; le second réutilise jusqu'à ce qu'une dépendance change.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "Version héritée `$:` de « double affichage » : que montre-t-on après que `n` devient 5 ?\n\n```svelte\n<script>\n  let n = 1;\n  $: doubled = n * 2;\n</script>\n<button onclick={() => n = 5}>set</button><p>{doubled}</p>\n```",
    "options": [
      "`2` — les labels hérités s'exécutent une fois",
      "`undefined` en mode hérité",
      "Une erreur de compilation pour mélange de modes",
      "`10` — l'instruction réactive se réexécute avant la mise à jour lorsque n est réassigné"
    ],
    "correctIndex": 3,
    "explanation": "L'assignation à `n` déclenche l'instruction `$:` avant le passage de mise à jour, le balisage voit donc doubled=10.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "Même composant hérité mais le gestionnaire mute au lieu de réassigner :\n\n```\nonclick={() => obj.x++}\n```\n\navec un `let obj = {x:1}` ordinaire et `$: doubled = obj.x*2`. Que se passe-t-il ?",
    "options": [
      "Rien ne se met à jour — la réactivité héritée est fondée sur l'assignation ; `obj` n'est jamais réassigné",
      "Doubled passe à 4 (l'hérité proxifie les objets)",
      "Cela lève une erreur à la compilation",
      "Doubled se met à jour après un tick"
    ],
    "correctIndex": 0,
    "explanation": "Sans réassignation, l'invalidation du compilateur ne se déclenche jamais ; le code hérité doit réassigner (`obj = {...obj}`) — contrairement aux proxys `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "Dans un gestionnaire, lire directement `$state` dans un `console.log` après +1 : quelle valeur est journalisée ?\n\n```svelte\n<script>let n = $state(0);</script>\n<button onclick={() => { n++; console.log(n); }}>x</button>\n```",
    "options": [
      "Toujours la valeur précédente (l'état ne met à jour que la vue de manière asynchrone)",
      "`1` — la variable elle-même est mise à jour de manière synchrone ; seuls les effets DOM sont planifiés",
      "undefined hors effets",
      "Un snapshot périmé du montage"
    ],
    "correctIndex": 1,
    "explanation": "Les écritures mettent à jour la valeur du signal immédiatement ; la planification affecte les effets DOM, pas la valeur actuelle lisible de la variable.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 931,
    "type": "practical",
    "question": "Quand ce bloc hérité s'exécute-t-il ?\n\n```svelte\n<script>\n  let count = 0;\n  $: console.log('count is', count);\n</script>\n<button on:click={() => count++}>+</button>\n```",
    "options": [
      "Uniquement au montage",
      "Jamais — la console est retirée",
      "Au montage et avant chaque mise à jour après la réassignation de `count`",
      "Uniquement pendant le SSR"
    ],
    "correctIndex": 2,
    "explanation": "Les instructions réactives s'exécutent initialement et chaque fois qu'une variable réactive référencée est réassignée, avant la mise à jour du DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "Après deux clics, le paragraphe montre :\n\n```svelte\n<script>\n  let items = [1];\n  $: doubled = items.map(i => i * 2);\n</script>\n<button on:click={() => items.push(2)}>add</button>\n<p>{doubled}</p>\n```",
    "options": [
      "`[2,4]` — push est suivi",
      "Une erreur",
      "`undefined`",
      "`[2]` — la mutation ne déclenche pas la réactivité héritée"
    ],
    "correctIndex": 3,
    "explanation": "`items` n'est jamais réassigné, le bloc `$:` ne se réexécute donc jamais ; la correction requiert `items = [...items, 2]` (ou la migration vers `$state`).",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "state-runes"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "Migrer le bloc ci-dessous vers les runes, quelle est l'équivalente correcte pour une valeur dérivée pure ?\n\n```svelte\n<script>\n  let price = $state(10); let qty = $state(3);\n  $: total = price * qty;\n</script>\n```",
    "options": [
      "`let total = $derived(price * qty)`",
      "`$effect(() => { total = price * qty; })`",
      "`let total = $state(price * qty)`",
      "`$: total = price * qty` inchangé"
    ],
    "correctIndex": 0,
    "explanation": "Les calculs purs appartiennent à `$derived` ; `$state(initial)` gèlerait le premier produit, et les copies par effet ajoutent des cycles.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactive-statements",
      "derived-runes"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "Un bloc hérité `$:` lit `window.innerWidth`. Pendant le SSR il va :\n\n```svelte\n<script>\n  $: w = typeof window !== 'undefined' ? window.innerWidth : 0;\n</script>\n```",
    "options": [
      "Planter parce que `$:` ne s'exécute jamais côté serveur",
      "S'exécuter pendant le rendu serveur avec la garde donnant 0, puis se mettre à jour lors des gestionnaires resize côté client",
      "Accéder à `window` automatiquement polyfillé",
      "Retirer entièrement le bloc"
    ],
    "correctIndex": 1,
    "explanation": "La garde est exactement le motif de survie SSR : `$:` s'exécute aussi pendant le rendu serveur initial, les globaux navigateur doivent donc être protégés.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "server-side-rendering"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "Test d'ordre : un dérivé hérité `full` utilisé dans le balisage. Après le changement de `first`, que vaut `full` lorsque l'effet du paragraphe s'exécute ?",
    "options": [
      "Périmé (précédent prénom)",
      "Undefined jusqu'au prochain tick",
      "Frais — les instructions `$:` s'exécutent avant le passage de mise à jour du DOM",
      "Cela dépend d'une panique d'ordre de déclaration"
    ],
    "correctIndex": 2,
    "explanation": "Les instructions réactives sont ordonnées avant le rendu, c'est leur contrat : les valeurs dérivées sont correctes lorsque le balisage/les effets les lisent.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "L'ensemble déclencheur de ce bloc `$:` inclut quelles variables ?\n\n```svelte\n<script>\n  let a = 1; let b = 2; let c = 3;\n  $: doubled = a * 2;\n</script>\n```\n(le clic réassigne uniquement `b` ou `c`)",
    "options": [
      "`a`, `b`, et `c` (toutes les vars du composant)",
      "`doubled` lui-même",
      "Aucune — les labels requièrent des tableaux",
      "Uniquement `a` — les lectures définissent les dépendances"
    ],
    "correctIndex": 3,
    "explanation": "Les lectures réactives référencées (`a`) sont les déclencheurs ; les réassignations sans rapport ne réexécutent pas le bloc.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "Convertir un `$:` hérité de journalisation vers les runes — forme correcte :\n\n```svelte\n<script>\n  let name = $state('Ada');\n  // was: $: console.log(name);\n</script>\n```",
    "options": [
      "`$effect(() => { console.log(name); })`",
      "`let logged = $derived(console.log(name))`",
      "`$state(() => console.log(name))`",
      "Garder `$:` — la journalisation requiert l'hérité"
    ],
    "correctIndex": 0,
    "explanation": "Les effets de bord (journalisation) vont dans `$effect`, qui se réexécute en suivant `name` ; `$derived` sert aux valeurs pures.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactive-statements",
      "effect-runes"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "Un composant mélange\n\n```\nlet x = $state(0)\n```\n\navec un label `$:`. Qu'est-ce qui est vrai ?",
    "options": [
      "Les deux systèmes fonctionnent ensemble dans un composant",
      "L'utilisation d'une rune met le composant en mode runes — un `let` ordinaire n'est pas réactif et `$:` n'est pas le modèle",
      "Le `$:` l'emporte et les runes sont ignorées",
      "Cela compile en hérité avec uniquement des avertissements"
    ],
    "correctIndex": 1,
    "explanation": "Le mode est par composant : toute utilisation de rune opte en bloc pour la sémantique des runes.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "Motif de garde hérité : empêcher un effet de bord `$:` de s'exécuter au premier rendu. Quel snippet est idiomatique ?\n\n```svelte\n<script>\n  let started = false;\n  $: if (started) { /* run */ }\n</script>\n```",
    "options": [
      "Supprimer le label `$:`",
      "Le déplacer dans le balisage",
      "Envelopper le corps dans `if (started)` et définir `started`/la valeur de façon appropriée",
      "Utiliser `untrack`"
    ],
    "correctIndex": 2,
    "explanation": "Les instructions réactives s'exécutant aussi à l'initialisation, un drapeau started (ou une variable d'ignoration du premier passage) est la garde standard pour les effets réservés au montage.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "lifecycle"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "Après la réassignation `user = { name: 'Grace' }` en mode hérité,\n\n```\n$: greeting = 'Hi ' + user.name\n```\n\ndonne :",
    "options": [
      "`Hi <old>` pour toujours (objets par valeur)",
      "Une erreur de compilation : mutation imbriquée",
      "Une chaîne vide",
      "`Hi Grace` à la prochaine mise à jour (la réassignation déclenche)"
    ],
    "correctIndex": 3,
    "explanation": "La réassignation invalide `user`, réexécutant le bloc avant la mise à jour avec le nom du nouvel objet.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 941,
    "type": "practical",
    "question": "Le parent ne passe aucun `label`. Que se rend-il ?\n\n```svelte\n<!-- Child -->\n<script>let { label = 'Save' } = $props();</script>\n<button>{label}</button>\n<!-- Parent: <Child/> -->\n```",
    "options": [
      "Un bouton affichant 'Save' (valeur par défaut pour une prop undefined)",
      "Un bouton vide",
      "'undefined'",
      "Une erreur de compilation"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs par défaut de déstructuration s'appliquent lorsque la prop est omise/undefined, donnant au bouton son texte de repli.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "Pourquoi le `bind:count` du parent échoue-t-il à la compilation ici ?\n\n```svelte\n<!-- Child -->\n<script>let { count } = $props();</script>\n<!-- Parent: <Child bind:count={n}/> -->\n```",
    "options": [
      "Les parents ne peuvent pas lier les nombres",
      "`count` n'est pas déclaré `$bindable()`, les écritures enfant-vers-parent sont donc interdites",
      "Bind requiert d'abord `$state` dans le parent",
      "La syntaxe devrait être `bind-count`"
    ],
    "correctIndex": 1,
    "explanation": "La liaison bidirectionnelle s'active côté enfant via `$bindable()` ; sans elle, `bind:` est une erreur de compilation par conception.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "Avec `let { title: heading } = $props()`, le parent met à jour `title` de 'A' à 'B'. Le titre de l'enfant montre :",
    "options": [
      "'A' pour toujours (le renommage copie une fois)",
      "Un en-tête vide",
      "'B' — les props déstructurées restent réactives via les getters",
      "A et B à la fois"
    ],
    "correctIndex": 2,
    "explanation": "Le renommage n'est qu'un alias local ; l'accesseur de prop sous-jacent reste vivant, les nouvelles valeurs coulent donc à travers.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 944,
    "type": "practical",
    "question": "Transmission wrapper : quel enfant reçoit le `data-testid` passé au wrapper ?\n\n```svelte\n<script>let { label, ...rest } = $props();</script>\n<button {...rest}>{label}</button>\n<!-- <Wrap label=\"Go\" data-testid=\"go-btn\"/> -->\n```",
    "options": [
      "Personne — les attributs supplémentaires sont abandonnés",
      "Le nœud texte racine du wrapper",
      "Une erreur de compilation pour prop inconnue",
      "Le `<button>` interne reçoit `data-testid=\"go-btn\"` via le spread rest"
    ],
    "correctIndex": 3,
    "explanation": "`...rest` collecte les props non déclarées et le spread les applique comme attributs au bouton.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "template-syntax"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "L'enfant incrémente localement sa prop non liables. Valeur du parent après le clic :\n\n```svelte\n<!-- Child -->\n<script>let { count } = $props();</script>\n<button onclick={() => count++}>{count}</button>\n<!-- Parent: n = 5, <Child count={n}/> -->\n```",
    "options": [
      "Le parent reste à 5 ; seule la copie locale de l'enfant montre 6 jusqu'à ce que le parent passe une nouvelle valeur",
      "Le `n` du parent devient 6 automatiquement",
      "Une erreur de compilation : les props sont const",
      "L'enfant et le parent se réinitialisent tous deux à 0"
    ],
    "correctIndex": 0,
    "explanation": "Les props non liables sont à sens unique : la réassignation locale n'affecte que la variable de l'enfant, écrasée au prochain rendu du parent avec une prop modifiée.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "Props typées : quelle déclaration rend `count=\"many\"` une erreur de type dans le parent ?\n\n```svelte\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n```",
    "options": [
      "Aucune — l'exécution convertit les chaînes",
      "Celle-ci : les outils de langage vérifient les attributs du parent par rapport à Props (string ≠ number)",
      "Uniquement avec JSDoc",
      "Les props ne sont jamais vérifiées entre fichiers"
    ],
    "correctIndex": 1,
    "explanation": "L'interface Props est le contrat que les outils de langage imposent à chaque site d'utilisation.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "Le parent omet une prop requise typée sans défaut. Comportement à l'exécution :",
    "options": [
      "Lève une erreur au montage",
      "Valeur par défaut chaîne vide",
      "La prop lit `undefined` ; TS signale le site d'appel, l'exécution ne lève pas d'erreur",
      "Le composant est ignoré"
    ],
    "correctIndex": 2,
    "explanation": "Le caractère requis est un contrat au niveau des types ; absent à l'exécution, il vaut simplement `undefined` (et le balisage rend vide).",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "Câblage de prop callback : quel code parent gère correctement le save de l'enfant ?\n\n```svelte\n<!-- Child: let { onsave } = $props(); ... onsave(data) -->\n```",
    "options": [
      "`<Child on:save={save} />` uniquement (les runes l'ont retiré)",
      "`<Child bind:onsave={save} />`",
      "`<Child save={save} />` (le nom doit correspondre) ",
      "`<Child onsave={(d) => save(d)} />`"
    ],
    "correctIndex": 3,
    "explanation": "Les props callback sont des props fonction ordinaires : le parent fournit `onsave`, l'enfant l'invoque — le nommage `on*` est une convention, pas une syntaxe de directive.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "Une prop `$bindable` avec défaut : le parent l'omet puis la définit programmatiquement plus tard. L'enfant voit :",
    "options": [
      "La valeur par défaut initialement, puis la nouvelle valeur du parent lorsqu'elle est passée (liables reste une prop normale en entrée)",
      "Une erreur à l'omission",
      "Rien avant que l'utilisateur ne l'édite",
      "La valeur par défaut pour toujours"
    ],
    "correctIndex": 0,
    "explanation": "`$bindable()` n'ajoute que la permission d'écriture en retour ; le flux entrant/les défauts se comportent comme toute prop.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "Réactivité des props rest : le parent change `theme` que l'enfant ne transmet que via `...rest` à un div. Le `data-theme` du div :",
    "options": [
      "Reste à la valeur du montage (rest est un snapshot)",
      "Se met à jour — l'objet rest reste réactif via ses getters",
      "Devient undefined",
      "Requiert `$bindable`"
    ],
    "correctIndex": 1,
    "explanation": "Le rest non déstructuré reste une vue en direct des props, les attributs transmis suivent donc les changements du parent.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "Cliquer le span interne remonte au div externe. Que se journalise-t-il ?\n\n```svelte\n<div onclick={() => console.log('outer')}>\n  <span onclick={(e) => { console.log('inner'); }} x>hi</span>\n</div>\n```",
    "options": [
      "Uniquement 'inner'",
      "'outer' puis 'inner'",
      "'inner' puis 'outer' (remontée, sauf arrêt)",
      "Aucun — les gestionnaires imbriqués se combattent"
    ],
    "correctIndex": 2,
    "explanation": "La remontée DOM exécute les gestionnaires de la cible d'abord, puis les ancêtres — Svelte transmet l'événement natif, `e.stopPropagation()` est donc la façon de l'arrêter.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "Même balisage avec `e.stopPropagation()` ajouté dans le gestionnaire interne. Cliquer le span journalise :",
    "options": [
      "'inner', 'outer'",
      "Uniquement 'outer'",
      "Rien",
      "Uniquement 'inner'"
    ],
    "correctIndex": 3,
    "explanation": "Arrêter la propagation empêche les gestionnaires ancêtres pour le même événement de s'exécuter après le gestionnaire de la cible.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "La touche Entrée dans cette entrée déclenche la logique de soumission. Que la complète ?\n\n```svelte\n<input\n  onkeydown={(e) => { if (e.key === 'Enter') submit(); }}\n  placeholder=\"Name\" />\n```",
    "options": [
      "Cela fonctionne déjà — KeyboardEvent natif dans le gestionnaire",
      "Requiert une bibliothèque keypress",
      "`e.key` vaut toujours 'Enter' pour les entrées",
      "Doit utiliser la directive `on:key`"
    ],
    "correctIndex": 0,
    "explanation": "Les événements clavier arrivent nativement avec `e.key` ; la garde Enter dans le gestionnaire est le motif complet.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "accessibility"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "Lire le dataset de l'élément de liste cliqué dans un gestionnaire délégué :\n\n```svelte\n<ul onclick={(e) => open(e.currentTarget.dataset.id)}>\n  <li data-id=\"42\">Answer</li>\n</ul>\n```\n(cliquer le `<li>`)",
    "options": [
      "Journalise l'id du `<ul>` (currentTarget est l'hôte du gestionnaire)",
      "`e.currentTarget` est le `<ul>`, il faut donc `e.target` (le li) pour 42",
      "Le dataset est indisponible sur les événements délégués",
      "Cela lève une erreur : currentTarget est null dans Svelte"
    ],
    "correctIndex": 1,
    "explanation": "`currentTarget` est l'endroit où le gestionnaire est attaché (le ul), tandis que `target` est le vrai li cliqué portant `data-id`.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "Un dispatch enfant hérité migré vers les runes : quelle paire parent/enfant est correcte ?",
    "options": [
      "Enfant : `createEventDispatcher` ; parent : `on:save`",
      "L'enfant définit `window.dispatchEvent` ; le parent écoute globalement",
      "Prop enfant `onsave` appelée avec les données ; le parent passe `onsave={(d) => ...}`",
      "Le parent lit l'enfant via `bind:this` et sonde"
    ],
    "correctIndex": 2,
    "explanation": "L'idiome runes est les props callback nommées `on*`, remplaçant les helpers de dispatcher par des props fonction typées.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "props"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "Un bouton dans un formulaire avec un gestionnaire `onclick` qui ne doit PAS soumettre : quel ajout empêche la soumission ?",
    "options": [
      "La syntaxe du modificateur `preventDefault` `|preventDefault` en mode runes",
      "Rien — onclick annule toujours la soumission",
      "L'envelopper dans un `<div>`",
      "`type=\"button\"` sur le bouton (le type par défaut dans les formulaires est submit)"
    ],
    "correctIndex": 3,
    "explanation": "Les boutons valent par défaut `type=\"submit\"` dans les formulaires ; un `type=\"button\"` explicite (ou preventDefault dans le gestionnaire) arrête la soumission.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "Deux gestionnaires requis sur un même clic. Quelle composition est valide en Svelte 5 ?",
    "options": [
      "Un gestionnaire appelant les deux : `onclick={() => { a(); b(); }}`, ou propager un objet de props contenant des gestionnaires",
      "`onclick={a} onclick={b}` (le compilateur fusionne)",
      "Des chaînes héritées `on:click|once`",
      "Impossible — utilisez addEventListener"
    ],
    "correctIndex": 0,
    "explanation": "Un seul attribut `on*` détient une fonction ; la composition se fait à l'intérieur ou via des objets de gestionnaires propagés.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "Un écouteur keydown global ajouté dans un `$effect` avec nettoyage — motif correct :\n\n```svelte\n$effect(() => {\n  const h = (e) => { if (e.key === 'Escape') close(); };\n  window.addEventListener('keydown', h);\n  return () => window.removeEventListener('keydown', h);\n});\n```",
    "options": [
      "Fuite : removeEventListener requiert la même référence (il l'a)",
      "Fonctionne — le nettoyage retire l'écouteur à la réexécution/au démontage",
      "Le nettoyage ne s'exécute jamais",
      "Les effets ne peuvent pas toucher window"
    ],
    "correctIndex": 1,
    "explanation": "Le retrait par même référence dans le nettoyage retourné de l'effet est le cycle de vie correct des écouteurs impératifs.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "events",
      "effect-runes"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "Détection du Shift-clic dans un gestionnaire de ligne : quelle propriété la distingue ?",
    "options": [
      "`e.detail.shift`",
      "Un modificateur Svelte `|shift`",
      "`e.shiftKey === true` sur le MouseEvent natif",
      "CSS `:shift`"
    ],
    "correctIndex": 2,
    "explanation": "Les touches modificatrices sont des propriétés MouseEvent standard (`shiftKey`, `ctrlKey`, `altKey`, `metaKey`) disponibles dans l'événement natif du gestionnaire.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "Après le démontage d'une liste, cliquer là où était une ligne (maintenant un autre élément) ne déclenche pas l'ancien gestionnaire de ligne parce que :",
    "options": [
      "Les gestionnaires persistent sur les nœuds détachés et se déclenchent quand même",
      "Le navigateur supprime uniquement les gestionnaires inline",
      "Les gestionnaires requièrent un retrait manuel dans onDestroy",
      "Svelte démonte les écouteurs (délégués/directs) avec les effets de l'élément"
    ],
    "correctIndex": 3,
    "explanation": "Les écouteurs attachés par le template sont possédés par le nettoyage d'effets de l'exécution — aucune comptabilité manuelle d'écouteurs DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "lifecycle"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "Tapez 'Grace' puis effacez l'entrée de manière programmatique (`name = ''` dans un bouton). Le champ montre :\n\n```svelte\n<script>let name = $state('Ada');</script>\n<input bind:value={name} />\n<button onclick={() => name = ''}>clear</button>\n```",
    "options": [
      "Vide — la liaison bidirectionnelle synchronise les écritures programmatiques dans le contrôle",
      "'Grace' bloqué dans le champ",
      "Se met à jour uniquement après remontage",
      "Le texte tapé écrasé par 'Ada'"
    ],
    "correctIndex": 0,
    "explanation": "`bind:value` coule dans les deux sens : la frappe utilisateur écrit `name`, et l'assignation à `name` écrit la valeur de l'entrée.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "Groupe de cases à cocher avec `bind:group={sizes}`, valeurs 'S'/'M'/'L'. Cocher M puis S rend `sizes` égal à :",
    "options": [
      "`'M'` (dernière case cochée uniquement)",
      "Un tableau contenant 'M' et 'S' dans l'ordre de cochage (le groupe bascule l'appartenance au tableau)",
      "Toujours `['S','M','L']` trié",
      "`null`"
    ],
    "correctIndex": 1,
    "explanation": "Les groupes de cases à cocher maintiennent un tableau des valeurs cochées ; les radios avec la même liaison détiennent plutôt une valeur unique.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "Groupe radio\n\n```\nbind:group={plan}\n```\n\noptions basic/pro/team. Cliquer 'team' définit `plan` à :",
    "options": [
      "Le tableau `['team']`",
      "Le nœud DOM de la radio",
      "`'team'` (valeur unique sélectionnée)",
      "Rien avant la soumission"
    ],
    "correctIndex": 2,
    "explanation": "Les radios partagent une valeur via la liaison de groupe — cocher l'une la définit, décochant les autres implicitement.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "Coercition d'entrée numérique : taper `42` dans\n\n```\n<input type=\"number\" bind:value={qty}>\n```\n\nrend `qty` :",
    "options": [
      "La chaîne '42'",
      "NaN toujours",
      "Undefined avant le blur",
      "Le nombre `42` (la liaison convertit selon le type d'entrée)"
    ],
    "correctIndex": 3,
    "explanation": "Les liaisons number/range convertissent la chaîne en nombre, l'arithmétique dans templates/gestionnaires fonctionne donc sans parsing manuel.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "Mesurer un div redimensionnable : `bind:clientWidth` se met à jour lorsque :",
    "options": [
      "La largeur de l'élément change (adossée à ResizeObserver, en lecture seule)",
      "Uniquement lors d'événements resize de fenêtre que vous ajoutez manuellement",
      "Jamais — les dimensions sont statiques",
      "Vous lui assignez une valeur"
    ],
    "correctIndex": 0,
    "explanation": "Les liaisons de dimensions sont des mesures en lecture seule maintenues par l'exécution, courantes dès que la mise en page change la boîte.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "performance"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "Focuser une entrée au montage via la liaison :\n\n```svelte\n<script>let el;</script>\n<input bind:this={el} />\n```\nl'achèvement impératif correct est :",
    "options": [
      "`el.focus()` appelé au niveau supérieur du script initial (DOM pas prêt)",
      "`onMount(() => el.focus())` ou une action/un effet après le montage",
      "`el.focus` référencé dans une expression de balisage",
      "Impossible — bind:this est en lecture seule"
    ],
    "correctIndex": 1,
    "explanation": "`bind:this` assigne après l'existence de l'élément ; le focus doit attendre le montage (onMount/$effect/action), lorsque `el` est la vraie entrée.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "Liaison select avec des options objets : laquelle marque le bon `<option>` comme sélectionné ?\n\n```svelte\n<script>let picked = $state(options[1]);</script>\n<select bind:value={picked}>\n  {#each options as o}<option value={o}>{o.label}</option>{/each}\n</select>\n```",
    "options": [
      "Aucune — les objets ne peuvent pas être des valeurs d'option",
      "Requiert en plus `selected={o === picked}`",
      "`value={o}` passe l'objet lui-même ; l'égalité choisit la même référence",
      "Seules les valeurs chaîne se lient"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs d'option peuvent être n'importe quelle valeur JS ; le select apparie par identité, l'identité d'objet fait donc l'aller-retour correctement.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "Entrée de fichier : l'utilisateur choisit deux fichiers. `bind:files` donne :",
    "options": [
      "Un tableau d'objets File",
      "Un seul File",
      "`null` avant la soumission",
      "Une `FileList` (indexable, `.length`, itérable) — non inscriptible pour définir des chemins"
    ],
    "correctIndex": 3,
    "explanation": "Le navigateur expose les sélections comme une FileList en lecture seule ; itérez/copiez-la si vous avez besoin d'un tableau.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "Lier un champ `$state` imbriqué depuis une entrée enfant : parent\n\n```\n<input bind:value={user.name}>\n```\n\nla frappe met à jour :",
    "options": [
      "À la fois l'entrée et chaque lecteur de `user.name` (la liaison écrit à travers le proxy)",
      "Uniquement la valeur interne de l'entrée",
      "Rien — les chemins imbriqués ne peuvent pas se lier",
      "Une copie, parent inchangé"
    ],
    "correctIndex": 0,
    "explanation": "La liaison assigne via le chemin du proxy réactif, les dépendants de `user.name` se mettent donc à jour comme pour une variable de niveau supérieur.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "```\n<details bind:open={isOpen}>\n```\n\nplus un bouton basculant `isOpen` : cliquer le summary bascule et synchronise parce que :",
    "options": [
      "Vous devez appeler manuellement `details.open = !isOpen`",
      "`open` est une propriété DOM liables pour les éléments details",
      "Les clics summary sont stopPropagation'd",
      "Les liaisons ne fonctionnent que sur les entrées"
    ],
    "correctIndex": 1,
    "explanation": "`bind:open` lie l'état ouvert de l'élément details dans les deux sens, comme les liaisons de contrôles de formulaire.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "Chaîne conditionnelle : `state` vaut 'loading'. Que se rend-il ?\n\n```svelte\n{#if state === 'error'}<p>Oops</p>\n{:else if state === 'loading'}<p>Wait…</p>\n{:else}<p>Done</p>{/if}\n```",
    "options": [
      "'Oops'",
      "'Done'",
      "'Wait…' (branche else-if, la première vérité l'emporte)",
      "Les trois empilés"
    ],
    "correctIndex": 2,
    "explanation": "Les branches s'évaluent dans l'ordre ; 'loading' correspond à l'else-if, et seul le DOM de cette branche existe.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "Une entrée texte à l'intérieur de\n\n```\n{#if show}\n```\n\nperd sa valeur tapée lorsque `show` bascule false→true. Pourquoi, et qu'est-ce qui la préserve ?",
    "options": [
      "Les entrées persistent toujours — bug ailleurs",
      "Svelte efface les entrées au basculement",
      "Bind:this nécessaire",
      "La branche démonte (DOM détruit) ; gardez la valeur dans `$state` au-dessus du if, ou gardez-la montée avec un masquage CSS"
    ],
    "correctIndex": 3,
    "explanation": "Les branches fausses détruisent leur sous-arbre y compris l'état DOM non contrôlé ; hisser la valeur vers le `$state` du composant (bind:value) survit aux remontages.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "bindings"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "```\n{#key userId}\n```\n\nenveloppe un éditeur. L'utilisateur change de compte (userId change). L'éditeur :",
    "options": [
      "Se remonte frais (ancien sous-arbre détruit, nouvelle instance créée)",
      "Garde l'état du brouillon, met à jour la prop userId",
      "Se masque jusqu'au prochain rendu",
      "Lève une erreur : les clés sont réservées aux listes"
    ],
    "correctIndex": 0,
    "explanation": "`{#key}` recrée son sous-arbre au changement de clé, réinitialisant l'état interne — l'idiome de remontage par id.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "Garde de chaîne vide :\n\n```\n{#if query}\n```\n\navec `query = ''` après l'effacement de la recherche rend :",
    "options": [
      "La branche truthy (la chaîne existe)",
      "La branche else/rien — '' est falsy",
      "Une erreur",
      "Les deux branches"
    ],
    "correctIndex": 1,
    "explanation": "La vérité JavaScript s'applique : la chaîne vide sélectionne le chemin else, le motif classique « afficher les résultats uniquement pendant la recherche ».",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "États du bloc await : promesse en attente → valeur résolue 7 → scénario rejeté. Balisage correct ?\n\n```svelte\n{#await load()}\n  <p>Loading…</p>\n{:then n}<p>Got {n}</p>\n{:catch e}<p>Failed: {e.message}</p>\n{/await}\n```",
    "options": [
      "Catch doit venir avant then",
      "`{#await}` requiert `bind:`",
      "Ceci est correct : branches pending, then, catch dans l'ordre",
      "Les promesses ne peuvent pas être attendues dans le balisage"
    ],
    "correctIndex": 2,
    "explanation": "Les blocs await enchaînent pending → then(value) / catch(error) exactement comme écrit.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "Une modale qui doit garder une `<video>` en cours de lecture en pause mais montée utilise quelle technique au lieu de `{#if}` ?",
    "options": [
      "`{#key}` à chaque basculement",
      "`{#if}` — l'état vidéo survit de toute façon",
      "Retrait via bind:this.remove()",
      "Garder montée, basculer `hidden`/classe (et mettre la lecture en pause explicitement)"
    ],
    "correctIndex": 3,
    "explanation": "La destruction DOM est le but de `{#if}` ; les éléments média qui doivent retenir position/état restent montés et sont visuellement masqués/en pause.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "performance"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "Portée imbriquée : à l'intérieur de `{#each items as item}`,\n\n```\n{#if item.done}\n```\n\nfonctionne parce que :",
    "options": [
      "Les blocs imbriqués héritent de la portée lexicale englobante (item est dans la portée)",
      "Les blocs each partagent les globaux",
      "Vous devez redéclarer item",
      "Les conditionnels réinitialisent la portée"
    ],
    "correctIndex": 0,
    "explanation": "L'imbrication de blocs hérite de la portée, la variable d'itération se lit donc naturellement dans les blocs plus profonds.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "loops"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "```\n{@const isBig = total > 100}\n```\n\nplacé en haut d'une branche `{#if}` — où `isBig` est-il visible ?",
    "options": [
      "Dans tout le composant",
      "Uniquement dans la portée de cette branche (et des blocs imbriqués)",
      "Uniquement jusqu'à la première mise à jour",
      "Dans les branches sœurs aussi"
    ],
    "correctIndex": 1,
    "explanation": "Les consts sont limitées au bloc ; déclarez-les dans l'ancêtre commun si plusieurs branches en ont besoin.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "Un panneau d'onglet avec un éditeur lourd qui doit se réinitialiser au changement d'onglet : utilisez `{#if}` parce que :",
    "options": [
      "Les éditeurs requièrent des conditionnels",
      "Le masquage CSS interdit les éditeurs",
      "La destruction de la branche inactive arrête ses effets/timers et abandonne son état, recréant du frais à la prochaine visite",
      "Les onglets requièrent des remontages par clé"
    ],
    "correctIndex": 2,
    "explanation": "La sémantique de destruction (nettoyage + état frais) est généralement ce que veulent les panneaux d'onglets ; passez au masquage CSS uniquement lorsque la préservation est requise.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "Condition sur un drapeau `$derived` :\n\n```\n{#if canSubmit}\n```\n\navec `canSubmit = $derived(formValid && dirty)`. Effacer dirty rend la zone du bouton :",
    "options": [
      "Reste jusqu'à basculement manuel",
      "Erreur : les dérivés ne peuvent pas piloter les blocs",
      "Rend les deux branches",
      "Disparaît à la prochaine mise à jour — le dérivé salit l'effet du if"
    ],
    "correctIndex": 3,
    "explanation": "La condition du bloc if est un effet lisant le dérivé ; l'invalidation le réexécute et échange les branches.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "derived-runes"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "Réordonner `[a,b,c]` en `[c,a,b]` avec des clés `(item.id)` : lignes DOM :",
    "options": [
      "Déplacées : les nœuds existants (et leur état/focus) voyagent avec leurs éléments",
      "Toutes recréées sur place (patchées par position)",
      "Supprimées et re-rendues à partir de zéro",
      "Triées alphabétiquement quoi qu'il arrive"
    ],
    "correctIndex": 0,
    "explanation": "La réconciliation avec clé apparie par id, le réordonnancement est donc des déplacements de nœuds — préservant l'état par ligne comme les éditeurs ouverts et les transitions.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "Même réordonnancement SANS clés, les lignes détiennent des entrées texte `$state` (valeurs non contrôlées). Résultat :",
    "options": [
      "Les entrées suivent leurs données vers les nouvelles positions",
      "Les entrées gardent les valeurs de position — les données se rendent maintenant aux mauvaises lignes (état collé à l'index)",
      "Une erreur de compilation",
      "Les entrées s'effacent au réordonnancement"
    ],
    "correctIndex": 1,
    "explanation": "L'appariement sans clé est positionnel : le DOM/l'état restent en place tandis que les nouvelles données patchent, désassociant l'état des lignes d'avec les éléments.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "state-runes"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "Utilisation de l'index : numéroter les lignes 1..n dans le balisage se fait par :",
    "options": [
      "La variable magique `$index`",
      "Un compteur global incrémenté dans le balisage",
      "`{#each items as item, i}` puis `{i + 1}`",
      "Array.prototype.indexOf en texte"
    ],
    "correctIndex": 2,
    "explanation": "La seconde variable d'en-tête lie l'index zéro-based pour la portée de l'itération courante.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "Gestion de collection vide :\n\n```\n{#each tags as t}...{:else}<em>No tags</em>{/each}\n```\n\navec `tags=[]` rend :",
    "options": [
      "Rien",
      "Une erreur",
      "Une ligne vide",
      "No tags (branche else pour les collections vides)"
    ],
    "correctIndex": 3,
    "explanation": "Les blocs each prennent en charge une branche else rendue lorsque la collection est vide — le hook d'état vide.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "Itérer directement un Set d'ids :\n\n```\n{#each new Set(ids) as id}\n```\n\n— valide ?",
    "options": [
      "Oui — tout itérable fonctionne (Sets, générateurs, chaînes)",
      "Non — each requiert des tableaux",
      "Uniquement avec Object.entries",
      "Uniquement après Array.from dans le script"
    ],
    "correctIndex": 0,
    "explanation": "Each accepte les itérables nativement ; les objets ordinaires sont l'exception requérant une conversion en entries.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "Clés dupliquées `(item)` lorsque deux éléments sont des chaînes égales 'x' :",
    "options": [
      "Fonctionne bien, déduplique",
      "Appariement ambigu — à éviter ; les clés doivent être uniques par bloc",
      "Le compilateur les numérote automatiquement",
      "L'exécution les trie"
    ],
    "correctIndex": 1,
    "explanation": "Des clés non uniques cassent l'appariement d'identité ; utilisez un champ id unique pour l'identité des lignes.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "performance"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "Liste filtrée depuis un dérivé : dans le snippet ci-dessous, que se passe-t-il lorsque le `done` d'un élément bascule ?\n\n```svelte\nlet filtered = $derived(items.filter(i => i.done));\n{#each filtered as item (item.id)}<li>{item.label}</li>{/each}\n```",
    "options": [
      "Une erreur de compilation : les dérivés ne peuvent pas être itérés",
      "Rien avant la réassignation manuelle de items",
      "La ligne quitte la liste — le tableau dérivé change et le bloc avec clé le diffère",
      "Requiert bind:this sur le ul"
    ],
    "correctIndex": 2,
    "explanation": "Toute expression réactive peut être la collection ; l'élément basculé sort de `filtered`, salissant le dérivé et réexécutant le bloc avec clé.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "derived-runes"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "Les animations d'entrée/sortie sur des lignes retirées d'une liste avec clé fonctionnent parce que :",
    "options": [
      "Le CSS gère les retraits",
      "Les transitions sont globales",
      "Les clés désactivent les outros",
      "L'identité avec clé dit à l'exécution quelle ligne est partie, sa transition d'outro se joue donc avant le retrait"
    ],
    "correctIndex": 3,
    "explanation": "Le diff fondé sur l'identité sait exactement quel nœud est sorti, permettant des animations d'outro par ligne.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "transitions"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "Référencer la variable de boucle après `{/each}` :",
    "options": [
      "Une erreur de compilation — item/index sont limités au corps du each",
      "Fonctionne (les vars du bloc fuient)",
      "Fonctionne uniquement pour le dernier élément",
      "Requiert `bind:`"
    ],
    "correctIndex": 0,
    "explanation": "Les variables d'itération vivent uniquement à l'intérieur du bloc ; accumulez les résultats dans un état externe si nécessaire ensuite.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "Liste d'objets en lignes : convertir `{a:1,b:2}` pour each : la collection correcte est :",
    "options": [
      "`{#each obj as v}` directement",
      "`{#each Object.entries(obj) as [k,v]}` déstructurant les paires",
      "`{#each obj.keys()}` (méthode undefined)",
      "Impossible sans un store"
    ],
    "correctIndex": 1,
    "explanation": "Les objets ordinaires s'itèrent via entries ; `[k, v]` déstructuré donne clé et valeur par ligne.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "Layout hérité avec slot par défaut : le contenu du parent apparaît où ?\n\n```svelte\n<!-- Layout (legacy) -->\n<header>Top</header><main><slot /></main>\n<!-- Parent: <Layout><p>Body</p></Layout> -->\n```",
    "options": [
      "À la fin du `<body>`",
      "En remplaçant `<header>`",
      "À l'intérieur de `<main>` (la position du slot)",
      "Nulle part — les slots requièrent les runes"
    ],
    "correctIndex": 2,
    "explanation": "Le `<slot>` marque le point de projection ; les children du parent se rendent exactement là dans la structure de Layout.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "Routage de slot nommé :\n\n```\n<div slot=\"footer\">\n```\n\ndans un parent hérité va vers :",
    "options": [
      "Le slot par défaut",
      "Une erreur de compilation (l'attribut slot est réservé aux runes)",
      "Nulle part de visible",
      "Le `<slot name=\"footer\">` de l'enfant"
    ],
    "correctIndex": 3,
    "explanation": "L'attribut `slot` sur les enfants directs cible le slot nommé correspondant dans le composant enfant.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "Aucun children passé :\n\n```\n<slot><p>Empty</p></slot>\n```\n\nrend :",
    "options": [
      "Le repli `<p>Empty</p>`",
      "Rien",
      "Une erreur",
      "Le mot 'slot'"
    ],
    "correctIndex": 0,
    "explanation": "Le balisage interne du slot est un contenu de repli montré uniquement lorsque le parent ne fournit rien pour ce slot.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "Flux de données de slot scopé (hérité) : l'enfant passe `let:item` — le balisage du parent peut :",
    "options": [
      "Uniquement recevoir des children statiques",
      "Rendre chaque élément différemment en utilisant la valeur `item` exposée",
      "Muter directement le tableau interne de l'enfant",
      "Accéder à la portée script de l'enfant"
    ],
    "correctIndex": 1,
    "explanation": "`let:item={...}` déstructure les props du slot dans la portée du contenu projeté — contrôle de rendu inversé.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "Rendre deux fois le même `<slot/>` hérité dans un enfant duplique :",
    "options": [
      "Rien — le second slot est abandonné",
      "Une erreur de compilation",
      "Le contenu projeté aux deux endroits (deux sous-arbres)",
      "Uniquement le repli du slot"
    ],
    "correctIndex": 2,
    "explanation": "Chaque élément slot instancie le balisage projeté à sa position ; deux slots signifient deux copies rendues.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "Migrer ce layout vers les runes : le `<slot/>` devient :",
    "options": [
      "La balise spéciale `<svelte:component>`",
      "Une liaison `bind:children`",
      "Un `{#each}` sur les props",
      "Une prop snippet `children` rendue avec `{@render children()}`"
    ],
    "correctIndex": 3,
    "explanation": "La composition en runes type les children comme une prop Snippet — Layout déclare `children` et le rend là où était le slot.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "Slot hérité dans un parent en runes : que se passe-t-il ?",
    "options": [
      "L'enfant hérité projette toujours les slots ; le balisage des children du parent fonctionne (interopérable aux frontières)",
      "Le parent échoue à la compilation",
      "Les slots se rendent silencieusement vides",
      "Svelte 5 a entièrement retiré les slots"
    ],
    "correctIndex": 0,
    "explanation": "Les composants en mode hérité gardent la sémantique des slots ; mélanger les modes aux frontières de composants est pris en charge pendant la migration.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "runes"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "Un enfant rend\n\n```\n<slot name=\"header\" items={list}>\n```\n\n(hérité scopé). Le parent reçoit items via :",
    "options": [
      "Une prop nommée items sur l'enfant",
      "`let:items` sur l'élément/bloc projeté",
      "Le contexte uniquement",
      "Il ne le peut pas — les données scopées requièrent des snippets"
    ],
    "correctIndex": 1,
    "explanation": "Les slots scopés hérités passent les données comme des props de slot, déstructurées avec `let:` dans le balisage projeté du parent.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "Pourquoi un slot hérité ne peut-il pas être rendu conditionnellement deux-ou-jamais comme un snippet ?",
    "options": [
      "Il le peut — identique",
      "Les slots sont uniquement CSS",
      "Les slots sont des positions, pas des valeurs : vous ne pouvez pas les stocker/transmettre ni choisir librement le nombre de rendus comme des snippets de première classe",
      "Les conditionnels interdisent les slots"
    ],
    "correctIndex": 2,
    "explanation": "Les points de projection sont fixes dans le balisage de l'enfant ; les snippets comme valeurs suppriment cette rigidité.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "Children passés à un composant hérité avec uniquement des slots nommés (pas de défaut) : les children non appariés se rendent :",
    "options": [
      "Dans le premier slot nommé",
      "En haut",
      "Une erreur toujours",
      "Nulle part/non rendus (pas de point de projection par défaut)"
    ],
    "correctIndex": 3,
    "explanation": "Le contenu sans slot correspondant (et sans slot par défaut) n'est pas rendu — un bug hérité courant de « mon balisage a disparu ».",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "Que se rend-il pour chaque utilisateur ?\n\n```svelte\n{#snippet row(u)}<li>{u.name}</li>{/snippet}\n<ul>{#each users as u}{@render row(u)}{/each}</ul>\n```",
    "options": [
      "Un `<li>` par utilisateur avec son nom (snippet appelé par itération)",
      "Le texte source du snippet une fois",
      "Une erreur de compilation : les snippets ne peuvent pas prendre d'arguments",
      "Uniquement le premier utilisateur"
    ],
    "correctIndex": 0,
    "explanation": "`{@render row(u)}` invoque la fonction snippet par itération, passant l'utilisateur courant comme paramètre.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "Prop snippet optionnelle `header` non fournie : le motif de rendu sûr est :",
    "options": [
      "`{@render header()}` sans garde",
      "`{#if header}{@render header()}{/if}` avec sémantique de chaînage optionnel",
      "Elle existe toujours (snippet vide par défaut injecté)",
      "Lever une erreur si absente"
    ],
    "correctIndex": 1,
    "explanation": "Les props snippet peuvent être undefined ; protégez avec `{#if}` (fournissant un balisage par défaut dans `:else` si souhaité).",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "Passer un moteur de rendu de ligne à un composant table : le type de prop correct (TS) est :",
    "options": [
      "`string`",
      "`Component` uniquement",
      "`Snippet<[Row]>` depuis 'svelte'",
      "`HTMLElement`"
    ],
    "correctIndex": 2,
    "explanation": "Les props snippet sont typées comme `Snippet<[...params]>`, vérifiant les appels `{@render row(item)}` de la table.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "svelte-typescript"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "Un snippet défini dans un parent lit le `$state` parent `query` ; rendu à l'intérieur du layout enfant. Taper dans le parent met à jour le snippet parce que :",
    "options": [
      "L'enfant recompile le code du parent",
      "Le contexte se synchronise automatiquement",
      "Ce n'est pas le cas — snapshot uniquement au moment du passage",
      "Les snippets se ferment sur les valeurs réactives de leur portée définissante"
    ],
    "correctIndex": 3,
    "explanation": "Sémantique de fermeture : les effets du snippet suivent `query` là où il est défini, quel que soit l'endroit du rendu.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "reactivity"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "Même snippet rendu deux fois sous des paramètres différents — DOM/état :",
    "options": [
      "Deux sous-arbres indépendants avec un état local séparé",
      "Un seul nœud DOM partagé déplacé",
      "Une erreur de compilation",
      "Le second rendu ignoré"
    ],
    "correctIndex": 0,
    "explanation": "Chaque `{@render}` instancie une sortie fraîche ; les paramètres distinguent les copies, l'état ne fuit pas entre elles.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "Snippet d'arbre récursif :\n\n```\n{@render node(child)}\n```\n\nà l'intérieur de lui-même fonctionne lorsque :",
    "options": [
      "Jamais",
      "Le nom du snippet est dans la portée de son propre corps et la récursion sur les données se termine (cas de base aux feuilles)",
      "Uniquement avec bind:this",
      "Uniquement en script module"
    ],
    "correctIndex": 1,
    "explanation": "L'auto-référence est dans la portée comme une fonction récursive ; protégez les feuilles pour terminer.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "Un composant carte accepte des snippets `children` et `footer`. Le parent écrit :\n\n```svelte\n<Card>\n  <p>Body</p>\n  {#snippet footer()}<button>OK</button>{/snippet}\n</Card>\n```\nQuelle est la valeur de la prop `footer` ?",
    "options": [
      "`undefined` — les snippets dans les children sont ignorés",
      "L'élément `<p>Body</p>`",
      "Le snippet défini dans le bloc children, passé comme prop nommée",
      "Une erreur de compilation"
    ],
    "correctIndex": 2,
    "explanation": "Les déclarations de snippets nommés à l'intérieur des children d'un composant deviennent des props de ce composant — le remplacement en runes des slots nommés.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "```\n{@render children()}\n```\n\nlorsque le parent n'a passé aucun children et que l'enfant a un défaut else : résultat :",
    "options": [
      "Une erreur",
      "Du texte vide toujours — les défauts requièrent des slots",
      "La chaîne 'children'",
      "Un balisage par défaut protégé (le motif `{#if children}` else)"
    ],
    "correctIndex": 3,
    "explanation": "Les props snippet optionnelles sont explicitement protégées ; l'absence de children est un cas normal géré par le motif if/else.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "Valeurs par défaut de paramètres de snippet :\n\n```\n{#snippet badge(text = 'New')}\n```\n\nrendu comme `{@render badge()}` montre :",
    "options": [
      "'New' — les valeurs par défaut de paramètres s'appliquent comme les défauts de fonctions JS",
      "'undefined'",
      "Une erreur de compilation pour appel nu",
      "Une erreur d'élément badge vide"
    ],
    "correctIndex": 0,
    "explanation": "Les paramètres de snippet prennent en charge les défauts JS, omettre un argument utilise donc le repli déclaré.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "Déplacer une définition de snippet sous son `{@render}` dans le même bloc :",
    "options": [
      "Casse (erreur TDZ)",
      "Fonctionne toujours — les snippets sont hissés dans leur portée",
      "Fonctionne uniquement au niveau supérieur du fichier",
      "Requiert le script module"
    ],
    "correctIndex": 1,
    "explanation": "Les déclarations de snippets sont scopées/hissées dans leur bloc contenant, l'ordre textuel par rapport à l'utilisation n'y compte donc pas.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "Parent et enfant stylent tous deux `p`. Le `<p>` du parent après le montage de l'enfant :\n\n```svelte\n<!-- Child --><p>inner</p><style>p{color:red}</style>\n<!-- Parent --><p>outer</p><style>p{color:blue}</style>\n```",
    "options": [
      "Les deux rouges (la dernière feuille de style l'emporte globalement)",
      "Les deux bleus",
      "Interne rouge, externe bleu (les sélecteurs scopés ne correspondent qu'à leurs propres éléments)",
      "Aucun — les styles en conflit provoquent des erreurs"
    ],
    "correctIndex": 2,
    "explanation": "Les sélecteurs scopés par hash partitionnent les éléments par composant propriétaire, des sélecteurs de balise identiques coexistent donc en sécurité.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "Styler un balisage injecté avec `{@html}` : la règle scopée `p { ... }` dans le même composant :",
    "options": [
      "S'applique (le compilateur voit le HTML à l'exécution)",
      "S'applique uniquement au premier paragraphe",
      "Lève une erreur dure à la compilation",
      "Avertit d'un sélecteur inutilisé et ne correspond pas — utilisez délibérément `:global(p)` pour le balisage injecté"
    ],
    "correctIndex": 3,
    "explanation": "Les sélecteurs scopés par le compilateur requièrent des éléments présents statiquement ; le contenu `@html` est créé à l'exécution, d'où l'échappatoire `:global`.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "Largeur réactive de barre via propriété personnalisée :\n\n```svelte\n<script>let pct = $state(40);</script>\n<div class=\"bar\" style=\"--w:{pct}%\">x</div>\n<style>.bar{width:var(--w)}</style>\n```\nDéfinir pct=70 rend le div :",
    "options": [
      "Large de 70% — la propriété personnalisée inline se met à jour réactivement, la règle scopée consomme var()",
      "Reste à 40% (les variables CSS sont statiques)",
      "Reçoit la classe '70'",
      "Perd ses styles"
    ],
    "correctIndex": 0,
    "explanation": "`style=\"--w:{pct}%\"` écrit une propriété personnalisée en direct ; la règle scopée la lit à chaque recalcul de style.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "reactivity"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "```\nclass:selected={i === sel}\n```\n\nsur chaque ligne plus un `class=\"row\"` statique : l'attribut class de la ligne sélectionnée est effectivement :",
    "options": [
      "`selected` uniquement (le statique est remplacé)",
      "`row selected` (la directive bascule uniquement sa propre classe)",
      "`row` uniquement",
      "Une erreur pour mélange de formes"
    ],
    "correctIndex": 1,
    "explanation": "Les directives se composent avec les classes statiques : la classe nommée est basculée, les autres inchangées.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "Le parent veut thématiser un enfant via une variable CSS que l'enfant lit (`color: var(--accent, black)`). Le parent définit sur le wrapper : `<div style=\"--accent: teal\">`. Texte de l'enfant :",
    "options": [
      "Reste noir (les variables ne franchissent pas les composants)",
      "Lève une erreur : variable inconnue",
      "Teal — les propriétés personnalisées héritent à travers l'arbre DOM indépendamment du scopage",
      "Fonctionne uniquement avec :global"
    ],
    "correctIndex": 2,
    "explanation": "L'héritage des propriétés personnalisées CSS est le canal de style inter-composants sanctionné.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "Une règle\n\n```\n:global(body) { margin: 0 }\n```\n\ndans un composant affecte :",
    "options": [
      "Uniquement le `<body>` de ce composant (aucun)",
      "Rien avant import",
      "Uniquement pendant le SSR",
      "Le body du document globalement (scopage désactivé pour ce sélecteur)"
    ],
    "correctIndex": 3,
    "explanation": "`:global` retire le hash de ce sélecteur, il correspond donc aux éléments du document entier tels qu'écrits.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "Avertissement de sélecteur inutilisé pour `.card p` où `<p>` se trouve dans un composant enfant : la correction est :",
    "options": [
      "Styler via le CSS/les classes propres de l'enfant ou des propriétés personnalisées ; `:global` uniquement si vraiment voulu",
      "Ajouter `!important`",
      "Désactiver globalement les avertissements",
      "Renommer la classe en `#card`"
    ],
    "correctIndex": 0,
    "explanation": "Les sélecteurs scopés ne peuvent pas atteindre les éléments possédés par l'enfant — exposez plutôt des hooks de style (props/classes/vars) au lieu d'une portée globale traversante.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "```\nstyle:opacity={dimmed ? 0.4 : 1}\n```\n\nsur une carte assombrie : la directive :",
    "options": [
      "Bascule une classe nommée opacity",
      "Définit la propriété de style opacity inline réactivement depuis l'état",
      "Applique automatiquement une transition",
      "Ne fonctionne que pour les propriétés personnalisées"
    ],
    "correctIndex": 1,
    "explanation": "Les directives `style:` écrivent des propriétés inline individuelles (y compris les `--vars`) pilotées par des expressions.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "Un composant jamais importé/rendu dans le bundle : ses règles `<style>` :",
    "options": [
      "Sont expédiées globalement de toute façon",
      "Cassent les styles des autres composants",
      "Ne sont pas incluses (les styles voyagent avec le chunk/code du composant)",
      "Sont toujours inlinées dans `<head>`"
    ],
    "correctIndex": 2,
    "explanation": "Le CSS par composant est lié à l'inclusion du composant — les composants non référencés ne contribuent aucun CSS.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "performance"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "Media query dans un style scopé ciblant des éléments du composant (`@media (max-width:600px){ .box{...} }`) :",
    "options": [
      "Requiert :global sur la media query",
      "Les media queries désactivent entièrement le scopage",
      "Fonctionne uniquement au niveau supérieur",
      "Se scope normalement — le sélecteur à l'intérieur est hashé comme d'habitude"
    ],
    "correctIndex": 3,
    "explanation": "Les règles @ se composent avec le scopage : les sélecteurs internes reçoivent le hash du composant, les conditions média inchangées.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "Composition de layout : quelle utilisation parent remplit la région `children` du layout ?\n\n```svelte\n<!-- Layout: <main>{@render children()}</main> -->\n<Layout><h1>Home</h1><p>Welcome</p></Layout>\n```",
    "options": [
      "Les deux éléments se rendent dans `<main>` comme le snippet children",
      "Uniquement le `<h1>` (le premier enfant l'emporte)",
      "Rien — les children doivent être passés explicitement",
      "Une erreur de compilation pour racines multiples"
    ],
    "correctIndex": 0,
    "explanation": "Le contenu inline entre les balises du composant devient son snippet `children`, rendu là où le layout l'appelle.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "Réutilisation de logique headless : une classe `useSortable` dans `.svelte.ts` est consommée par deux composants de liste via :",
    "options": [
      "L'héritage (`extends`)",
      "L'import/l'instanciation de la classe réactive et la lecture de ses champs `$state` dans le balisage",
      "Le copier-coller de son script",
      "Les valeurs par défaut de contexte"
    ],
    "correctIndex": 1,
    "explanation": "Les modules/classes réactifs sont l'unité de composition de comportement de Svelte — aucun héritage de composant nécessaire.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "runes"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "Tabs composé : les parties `<Tabs><Tab>...` se coordonnent via :",
    "options": [
      "Des variables globales",
      "Un prop drilling à travers chaque Tab",
      "Le contexte : Tabs fournit l'état de sélection ; les enfants Tab le consomment",
      "Des sélecteurs CSS `:has`"
    ],
    "correctIndex": 2,
    "explanation": "Les composants composés partagent l'état dans le sous-arbre avec le contexte tout en gardant une API déclarative fondée sur les parties.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "Un wrapper qui ne fait que transmettre des props à un bouton et ajoute une région snippet d'icône démontre :",
    "options": [
      "L'héritage",
      "Un store",
      "Le SSR",
      "La composition via props/snippets à une couture de réutilisation"
    ],
    "correctIndex": 3,
    "explanation": "Les wrappers minces gagnent leur place aux coutures répétées (défauts a11y, mise en page icône+label) sans sous-classer quoi que ce soit.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "props"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "Un descendant profond a besoin du client `api` ; les intermédiaires ne devraient pas le connaître. Composition Svelte idiomatique :",
    "options": [
      "Racine `setContext('api', client)` ; feuille `getContext('api')` à l'init",
      "Threader la prop `api` à travers chaque couche",
      "Global window",
      "Singleton de module (partagé entre instances/SSR)"
    ],
    "correctIndex": 0,
    "explanation": "Le contexte est conçu pour cela : des données ambiantes de sous-arbre sans prop drilling, scopées par arbre.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "Paramétrer une région de layout avec un composant choisi par l'appelant (prop snippet `icon`) : Layout le rend via :",
    "options": [
      "`<svelte:component this={icon}/>` seul choix",
      "`{@render icon()}` — les props snippet sont des valeurs rendables",
      "Importer icon statiquement dans Layout",
      "Impossible sans slots"
    ],
    "correctIndex": 1,
    "explanation": "Les props snippet de première classe permettent aux layouts d'accepter des régions définies par l'appelant et de les rendre en place.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "Diviser un composant tableau de bord géant : la justification de performance dans Svelte est :",
    "options": [
      "Les navigateurs plafonnent la taille des composants",
      "Requis par le compilateur",
      "Des composants plus fins localisent portées d'effets, styles et mises à jour ; sans payer de taxe de diff DOM virtuel pour de petites pièces",
      "Uniquement pour le SSR"
    ],
    "correctIndex": 2,
    "explanation": "La réactivité granulaire fait des petits composants l'unité naturelle : les mises à jour ne touchent que les lecteurs de l'état modifié.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "performance"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "Un snippet children lit une variable réservée au parent mais Layout déclare aussi un local du même nom —\n\n```\n{@render children()}\n```\n\nrésout le nom vers :",
    "options": [
      "La variable de Layout (portée du site de rendu)",
      "Une erreur : ambigu",
      "Une recherche globale window",
      "La variable du parent (portée de fermeture du site de définition)"
    ],
    "correctIndex": 3,
    "explanation": "Les snippets sont des fermetures : les identifiants se résolvent là où le snippet a été défini (parent), pas rendu (Layout).",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "Deux layouts (coque app, coque marketing) choisis par groupe de routes démontrent :",
    "options": [
      "La composition : des composants wrapper différents autour du même contenu de page via les layouts",
      "L'héritage de route",
      "Les frameworks CSS",
      "Les fournisseurs de stores"
    ],
    "correctIndex": 0,
    "explanation": "Les coques ne sont que des composants wrapper ; les groupes de routes/layouts sélectionnent quelle composition enveloppe une page.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "routing"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "Un composant expose un `focus()` impératif pour les parents. L'exposition de l'ère des runes est :",
    "options": [
      "`export function focus` uniquement en style hérité",
      "Des fonctions/getters exportés sur l'instance du composant (via bind:this) ou des props liables",
      "Impossible en mode runes",
      "Une interrogation DOM par classe"
    ],
    "correctIndex": 1,
    "explanation": "Les poignées d'instance (bind:this) exposent fonctions/getters exportés — échappatoire impérative à côté des props déclaratives.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "bindings"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "Le modificateur hérité complète ceci afin que le formulaire ne recharge pas la page lors du clic de soumission :\n\n```svelte\n<form on:submit|preventDefault={save}>...</form>\n```",
    "options": [
      "`preventDefault` arrête plutôt les autres gestionnaires de soumission",
      "Il retire le formulaire du DOM",
      "C'est déjà le cas — preventDefault supprime la soumission par défaut",
      "Aucun effet dans la syntaxe héritée Svelte 5"
    ],
    "correctIndex": 2,
    "explanation": "`|preventDefault` appelle `preventDefault()` afin que la soumission native du navigateur (navigation/rechargement) soit annulée pendant que `save` s'exécute.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "forms"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "Réécriture en runes du gestionnaire de soumission ci-dessus :",
    "options": [
      "`onsubmit|preventDefault={save}` (les pipes fonctionnent toujours en runes)",
      "`bind:onsubmit={save}`",
      "Les modificateurs sont requis, les appels explicites non pris en charge",
      "`onsubmit={(e) => { e.preventDefault(); save(); }}`"
    ],
    "correctIndex": 3,
    "explanation": "Le mode runes exprime les modificateurs explicitement dans le corps du gestionnaire avec l'API d'événement native.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "Bouton interne `onclick|stopPropagation` dans une carte cliquable : cliquer le bouton journalise :",
    "options": [
      "Le gestionnaire du bouton uniquement (propagation arrêtée)",
      "Le gestionnaire du bouton, puis celui de la carte",
      "Le gestionnaire de la carte uniquement",
      "Aucun"
    ],
    "correctIndex": 0,
    "explanation": "`stopPropagation` arrête la remontée afin que les gestionnaires de clic ancêtres (la carte) ne se déclenchent pas pour les clics sur le bouton interne.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "`onclick|once` sur un bouton 'Dismiss' : second clic :",
    "options": [
      "Le gestionnaire se déclenche à nouveau",
      "Ne fait rien — l'écouteur est retiré après la première invocation",
      "Se déclenche uniquement en mode hérité",
      "Lève une erreur après retrait"
    ],
    "correctIndex": 1,
    "explanation": "`once` retire automatiquement l'écouteur après son premier passage.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "Clic sur l'overlay pour fermer distinguant les clics overlay de ceux de son panneau enfant : `|self` hérité sur le gestionnaire de l'overlay réalise :",
    "options": [
      "Le gestionnaire se déclenche aussi pour les clics du panneau remontés",
      "Le gestionnaire devient en phase de capture",
      "Le gestionnaire se déclenche uniquement lorsque la cible est l'overlay lui-même (backdrop), pas les clics enfants remontés",
      "Le gestionnaire a empêché le comportement par défaut"
    ],
    "correctIndex": 2,
    "explanation": "`self` filtre à `target === currentTarget`, les clics du panneau remontant à travers ne ferment donc pas la modale.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "Un écouteur de glissement tactile qui n'empêche jamais le comportement par défaut devrait utiliser `|passive` parce que :",
    "options": [
      "Passive le rend en capture",
      "Passive arrête la propagation",
      "Passive se déclenche une fois",
      "Il promet aucun preventDefault, laissant le navigateur panorer sans attendre le JS (pas de jank de défilement)"
    ],
    "correctIndex": 3,
    "explanation": "Les écouteurs passifs débloquent le défilement ; ils ne sont valides que lorsque le gestionnaire n'appelle jamais preventDefault.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "performance"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "Gestionnaire en capture sur un wrapper journalisant avant le gestionnaire en remontée du bouton interne : utilisez :",
    "options": [
      "`|capture` afin qu'il s'exécute à la descente",
      "`|once`",
      "`|self`",
      "`|passive`"
    ],
    "correctIndex": 0,
    "explanation": "Les écouteurs en phase de capture s'exécutent ancêtre d'abord pendant la descente, avant les gestionnaires cible/remontée.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "Combiner les intentions à tort : un écouteur `|passive` dont le gestionnaire appelle `e.preventDefault()` sur wheel — résultat :",
    "options": [
      "PreventDefault fonctionne normalement",
      "L'appel est ignoré (promesse passive) — la page défile quand même ; retirez passive si vous devez annuler",
      "Une erreur de compilation toujours",
      "L'événement arrête de se propager"
    ],
    "correctIndex": 1,
    "explanation": "Passive et preventDefault se contredisent : le navigateur ignore l'annulation des écouteurs passifs.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "Un remplacement en mode runes pour `|stopPropagation` dans un élément de menu imbriqué :",
    "options": [
      "`onclick|stopPropagation={itemClick}` (pipes en runes)",
      "Rien — les menus ne peuvent pas arrêter la remontée",
      "`onclick={(e) => { e.stopPropagation(); itemClick(); }}`",
      "`bind:onclick`"
    ],
    "correctIndex": 2,
    "explanation": "Les appels natifs explicites dans le gestionnaire remplacent les modificateurs pipe en mode runes.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "Gestionnaire de soumission appelant distinctement les deux intentions :\n\n```svelte\nonsubmit={(e) => { e.preventDefault(); /* no reload */ save(); }}\n```\nLe gestionnaire de formulaire ancêtre se déclenche toujours parce que :",
    "options": [
      "preventDefault arrête aussi la propagation",
      "Submit ne remonte pas",
      "Svelte bloque les ancêtres pour submit",
      "preventDefault et stopPropagation sont indépendants — la remontée continue sauf arrêt"
    ],
    "correctIndex": 3,
    "explanation": "Annuler l'action par défaut n'arrête pas les autres gestionnaires ; utilisez `stopPropagation()` si les ancêtres ne doivent pas le voir.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "Un composant lit un store avec le préfixe `$`. Que détient `$cart` ?\n\n```svelte\n<script>import { cart } from './stores.js';</script>\n<p>{$cart.length} items</p>\n```",
    "options": [
      "La valeur actuelle du store (auto-abonné, réactif)",
      "L'objet store lui-même",
      "Une fonction d'abonnement",
      "Une poignée de désabonnement"
    ],
    "correctIndex": 0,
    "explanation": "Le préfixe `$` s'abonne automatiquement : `$cart` est la dernière valeur, mise à jour lors des notifications et nettoyée à la destruction.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "Lecture unique dans un gestionnaire sans abonnement permanent :\n\n```svelte\nimport { get } from 'svelte/store';\nimport { settings } from './stores.js';\nfunction apply() { return get(settings).theme; }\n```\n`get` ici :",
    "options": [
      "S'abonne pour toujours",
      "S'abonne, capture la valeur actuelle de manière synchrone, se désabonne",
      "Retourne une promesse du prochain set",
      "Crée un store dérivé"
    ],
    "correctIndex": 1,
    "explanation": "`get(store)` est la lecture impérative unique — s'abonner/capturer/se désabonner en un seul appel.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "Un abonnement manuel dans du code de module doit retourner/stocker quoi pour éviter les fuites ?",
    "options": [
      "Rien",
      "Une promesse",
      "La fonction de désabonnement retournée par `subscribe`, appelée lorsque terminé",
      "La référence du store"
    ],
    "correctIndex": 2,
    "explanation": "La valeur de retour du contrat est la poignée de nettoyage ; l'abandonner laisse l'abonnement (et ses callbacks) en vie.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "La fonction start d'un store crée un `setInterval`. Elle s'arrête lorsque :",
    "options": [
      "Le module est rechargé",
      "Le premier `set` survient",
      "Jamais — les intervalles sont pour toujours",
      "Le nombre d'abonnés tombe à zéro (stop s'exécute)"
    ],
    "correctIndex": 3,
    "explanation": "Cycle de vie paresseux : start au premier abonné, stop (effaçant l'intervalle) au dernier désabonnement.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "readable-stores"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "Scénario de fuite SSR : un `writable(user)` au niveau du module défini pendant le load d'une requête. La requête suivante d'un autre utilisateur voit :",
    "options": [
      "La valeur de l'utilisateur précédent (les modules serveur sont partagés) — utilisez plutôt `locals`/des données par requête",
      "Un store frais par requête automatiquement",
      "Rien — les stores sont réservés au client",
      "Seuls les cookies survivent"
    ],
    "correctIndex": 0,
    "explanation": "L'état de module serveur persiste entre les requêtes ; les données par requête appartiennent aux `locals` de Kit, pas aux stores de module partagés.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "server-side-rendering"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "Quel objet satisfait le contrat de store pour l'auto-abonnement `$` ?",
    "options": [
      "L'objet ordinaire `{ value: 1 }`",
      "`{ subscribe(run) { run(1); return () => {}; } }`",
      "`{ set(v) {} }` seul",
      "Une Promise"
    ],
    "correctIndex": 1,
    "explanation": "`subscribe(run)` invoquant run avec la valeur et retournant unsubscribe est tout le contrat.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "Ré-abonnement au changement d'identité de store (`$current` où `current` est réassigné à un autre store) : le code généré par le compilateur :",
    "options": [
      "Garde l'ancien abonnement",
      "Lève une erreur",
      "Désabonne l'ancien, abonne le nouveau, met à jour la valeur",
      "Fusionne les deux stores"
    ],
    "correctIndex": 2,
    "explanation": "L'auto-abonnement suit la variable du store : échanger les stores recâble l'abonnement et la valeur réactivement.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "Convertir un store de module partagé vers les runes (idiome Svelte 5) : remplacez le singleton `writable` par :",
    "options": [
      "Un `let` exporté ordinaire",
      "Le contexte partout",
      "Un cookie",
      "Un module `.svelte.ts` exportant `$state` (souvent `export const cart = $state([...])` ou une instance de classe)"
    ],
    "correctIndex": 3,
    "explanation": "Les modules de runes sont le foyer moderne de l'état partagé : même sémantique de singleton sans la tuyauterie subscribe.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "state-runes"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "Un observable tiers avec `subscribe(next) => unsubscribe` : les composants Svelte consomment sa valeur actuelle via :",
    "options": [
      "L'auto-abonnement `$store` (le contrat duck-typé convient)",
      "Rien — incompatible",
      "`bind:`",
      "Uniquement `$effect` + abonnement manuel (style impératif aussi valide)"
    ],
    "correctIndex": 0,
    "explanation": "Tout objet au contrat subscribe fonctionne avec le préfixe `$` — l'interop est le but du contrat (l'abonnement manuel est le repli).",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "Deux composants utilisent tous deux `$user`. L'un se démonte. L'abonnement de l'autre :",
    "options": [
      "Est aussi annulé (désabonnement partagé)",
      "Reste en vie — chaque auto-abonnement se désabonne indépendamment à sa propre destruction",
      "Les deux se réabonnent à partir de zéro",
      "Lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le comptage des abonnés est un nettoyage par abonnement ; les composants restants continuent de recevoir les valeurs.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "Store horloge : que tick/ fait-il à l'abonnement ?\n\n```svelte\nimport { readable } from 'svelte/store';\nexport const now = readable(new Date(), (set) => {\n  const id = setInterval(() => set(new Date()), 1000);\n  return () => clearInterval(id);\n});\n```",
    "options": [
      "Ticke depuis le chargement du module pour toujours",
      "Requiert le préfixe `$` pour démarrer",
      "L'intervalle démarre au premier abonné, se nettoie au dernier désabonnement ; les abonnés reçoivent `new Date()` immédiatement",
      "Ne peut pas être lu avec `get`"
    ],
    "correctIndex": 2,
    "explanation": "Un démarrage paresseux + un nettoyage retourné sur un `setInterval` est le cycle de vie canonique du store readable.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "Un consommateur essaie `time.set(...)` sur la sortie d'un `readable`. Résultat :\n\n```svelte\nexport const time = readable(0, (set) => { /*...*/ });\n```",
    "options": [
      "Fonctionne — set est seulement masqué par convention",
      "Cela crée une copie writable",
      "Cela définit silencieusement ignoré",
      "Erreur de type/exécution : readable n'expose que `subscribe` (pas de set/update)"
    ],
    "correctIndex": 3,
    "explanation": "Retenir les setters est le but de readable : la surface de type n'a pas de `set`, imposé à la compilation.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "`prefers-reduced-motion` comme readable : start devrait attacher et teardown :",
    "options": [
      "Un écouteur de changement `matchMedia` ; stop le retire",
      "Rien — les media queries sont statiques",
      "Un observateur de resize sur le body",
      "Un intervalle de sondage"
    ],
    "correctIndex": 0,
    "explanation": "Les stores de source d'événements attachent dans start et détachent dans stop — cycle de vie symétrique d'écouteur media-query.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "accessibility"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "Le nombre d'abonnés passe 1→0→1 sur ce readable. Invocations start/stop :",
    "options": [
      "Start une fois à la création",
      "Start, stop, start à nouveau (intervalle/écouteur frais à chaque époque de premier abonné)",
      "Start deux fois sans stop",
      "Stop uniquement au déchargement de la page"
    ],
    "correctIndex": 1,
    "explanation": "Chaque passage à zéro démonte et réarme : les époques sont indépendantes.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "Valeur initiale avant tout appel `set` : les abonnés de `readable('idle', start)` reçoivent d'abord :",
    "options": [
      "Rien avant que start appelle set",
      "`undefined`",
      "'idle' immédiatement à l'abonnement",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "La valeur initiale fournie est la première valeur poussée ; `set` dans start pilote les changements suivants.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "Exposer uniquement une vue dérivée d'un writable privé : la façade correcte utilise :",
    "options": [
      "Exporter le writable (faire confiance aux consommateurs)",
      "`bind:` bidirectionnel",
      "Geler l'objet",
      "`derived(privateStore, ...)` / un export en lecture seule style readable"
    ],
    "correctIndex": 3,
    "explanation": "Séparation publier/s'abonner : les propriétaires gardent le writable privé, les consommateurs s'abonnent au dérivé en lecture seule.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "derived-stores"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "Un readable de statut en ligne ne se met jamais à jour après passage hors ligne. Bug probable :",
    "options": [
      "Les écouteurs `online`/`offline` attachés dans start appellent set avec le mauvais événement/objet, ou n'ont jamais été attachés",
      "Start n'a retourné aucun nettoyage (sans rapport avec les mises à jour)",
      "Les stores readable ne peuvent pas écouter",
      "La valeur initiale bloque les mises à jour"
    ],
    "correctIndex": 0,
    "explanation": "Les mises à jour dépendent entièrement du câblage d'événements de start appelant `set` ; des écouteurs manquants/faux gèlent la valeur.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "events"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "Symétrie de nettoyage : start ajoute `window.addEventListener('resize', h)`. Stop doit :",
    "options": [
      "Effacer tous les écouteurs window",
      "Appeler `removeEventListener('resize', h)` avec la même référence de gestionnaire",
      "Recharger les écouteurs, la prochaine époque ré-ajoute automatiquement des doublons (correct)",
      "Rien — le GC s'en charge"
    ],
    "correctIndex": 1,
    "explanation": "Le retrait par même référence évite d'accumuler des écouteurs entre époques d'abonnement.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "Quel usage convient à `readable` plutôt qu'à `writable` ?",
    "options": [
      "Un panier édité par de nombreux composants",
      "L'état d'un champ de formulaire",
      "Une surveillance de géolocalisation alimentant des composants qui ne doivent pas fabriquer de positions",
      "Un basculeur de thème défini par des clics utilisateur"
    ],
    "correctIndex": 2,
    "explanation": "Les sources externes à sens unique (géo, horloge, connexion) sont de forme readable : observer, ne pas écrire.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "`get(now)` sur un readable sans autres abonnés :",
    "options": [
      "Retourne l'initial sans démarrer",
      "Lève une erreur : readable requiert `$`",
      "Démarre l'intervalle définitivement",
      "S'abonne transitoirement (start s'exécute), lit, se désabonne (stop s'exécute)"
    ],
    "correctIndex": 3,
    "explanation": "`get` passe toujours par subscribe/unsubscribe, armant brièvement puis démontant la source.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "Mises à jour du store compteur : après\n\n```\ncount.update(n => n + 1)\n```\n\ndeux fois depuis 0, `$count` dans le balisage lit :",
    "options": [
      "`2` (chaque update définit la valeur transformée)",
      "`0` (update ne notifie pas)",
      "`1`",
      "`undefined`"
    ],
    "correctIndex": 0,
    "explanation": "`update(fn)` applique fn à la valeur actuelle et définit/notifie — deux incréments aboutissent à 2.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "Chasse au bug : l'UI ne se rafraîchit pas après `cart.update(c => { c.push(item); return c; })`. Cause et correction :",
    "options": [
      "update est cassé pour les tableaux",
      "Le retour de la même référence → l'égalité sûre ignore la notification ; retournez un nouveau tableau (`[...c, item]`) ou utilisez `$state`",
      "Besoin de `$effect` pour s'abonner",
      "push est interdit sur les stores"
    ],
    "correctIndex": 1,
    "explanation": "La porte d'égalité par référence avale les définitions du même objet ; un remplacement immuable garantit la notification en terre des stores.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "`theme.set('dark')` deux fois de suite : les abonnés sont notifiés :",
    "options": [
      "Deux fois",
      "Jamais",
      "Une fois effectivement — la seconde définition de primitive identique est ignorée par égalité",
      "Uniquement au démontage"
    ],
    "correctIndex": 2,
    "explanation": "L'égalité sûre court-circuite les primitives identiques, évitant un travail aval redondant.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "performance"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "Style de remplacement de panier : `cart.set([...$cart, item])` contre push — avec les stores vous devez :",
    "options": [
      "Push fonctionne avec l'abonnement `$`",
      "Appeler `invalidate`",
      "Utiliser readable à la place",
      "Remplacer par une nouvelle référence afin que la notification se déclenche (sinon la porte d'égalité peut ignorer)"
    ],
    "correctIndex": 3,
    "explanation": "Les stores notifient lors d'une définition-avec-changement ; les nouvelles références sont le déclencheur fiable pour l'état objet/tableau.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "`writable()` sans valeur initiale : `$settings` avant la première définition vaut :",
    "options": [
      "`undefined`",
      "`null` forcé",
      "`{}`",
      "Un nœud d'erreur"
    ],
    "correctIndex": 0,
    "explanation": "La valeur initiale est optionnelle et vaut par défaut `undefined` jusqu'à définition.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "Writable avec start :\n\n```\nwritable(0, (set) => { const id = setInterval(() => set(0), 5000); return () => clearInterval(id); })\n```\n\n— start/stop suivent :",
    "options": [
      "Chaque appel set",
      "Les règles readable (premier abonné/dernier désabonné)",
      "Uniquement le moment de l'import",
      "Ne s'exécute jamais"
    ],
    "correctIndex": 1,
    "explanation": "Les writables acceptent le même cycle de vie optionnel start/stop pour une synchronisation externe paresseuse.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "readable-stores"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "Remplacement en runes de ce store de panier dans un nouveau module Svelte 5 :\n\n```svelte\n// cart.svelte.ts pattern\nexport const cart = $state({ items: [] });\n```\nPousser `cart.items.push(x)` puis :",
    "options": [
      "Requiert une réassignation comme les stores",
      "Lève une erreur (proxys en lecture seule)",
      "Se met à jour réactivement — le tableau proxifié notifie les lecteurs",
      "Ne fonctionne que dans les composants"
    ],
    "correctIndex": 2,
    "explanation": "La migration change le contrat de mutation : les proxys `$state` font notifier push, contrairement aux références de stores.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "writable-stores",
      "state-runes"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "Nettoyage d'abonnement manuel dans un effet de composant :\n\n```svelte\n$effect(() => {\n  const unsub = settings.subscribe(v => last = v);\n  return unsub;\n});\n```\nLe retour de l'effet ici :",
    "options": [
      "Est ignoré",
      "Stocke la valeur",
      "Rend settings dérivé",
      "Exécute `unsub()` avant réexécution/démontage — nettoyage correct"
    ],
    "correctIndex": 3,
    "explanation": "Retourner le désabonnement comme nettoyage de l'effet apparie la durée de vie de l'abonnement à celle de l'effet.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "effect-runes"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "```\nupdate(o => ({ ...o, theme: 'dark' }))\n```\n\nnotifie l'UI parce que :",
    "options": [
      "La nouvelle référence d'objet échoue à l'égalité sûre (traitée comme changée), les abonnés s'exécutent",
      "Le spread force une notification profonde",
      "update notifie toujours quoi qu'il arrive",
      "Les objets contournent l'égalité"
    ],
    "correctIndex": 0,
    "explanation": "Référence fraîche = changée selon les règles des stores, les abonnés reçoivent donc le nouvel objet.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "Définir un store depuis un gestionnaire d'événement dans le balisage :\n\n```\nonclick={() => count.set($count + 1)}\n```\n\n— la lecture `$count` est :",
    "options": [
      "Périmée d'un pas (asynchrone)",
      "La valeur actuelle via le snapshot d'auto-abonnement au moment du clic",
      "Undefined hors balisage",
      "Interdite — utilisez update"
    ],
    "correctIndex": 1,
    "explanation": "`$store` reflète la dernière valeur notifiée de manière synchrone pour les lectures ; `update` est l'alternative sans course en cas de concurrence.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "events"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "Total dérivé :\n\n```\nderived(cart, $c => $c.reduce(...))\n```\n\n— lorsque cart est défini à un nouveau tableau, `$total` :",
    "options": [
      "Périmé jusqu'au remontage",
      "Lève une erreur : derived requiert $state",
      "Se recalcule et publie le nouveau total aux abonnés",
      "Se met à jour uniquement lors de get()"
    ],
    "correctIndex": 2,
    "explanation": "Derived s'abonne en amont ; un changement de source recalcule et notifie l'aval avec le nouveau total.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "Syntaxe dérivée multi-source :\n\n```svelte\nconst summary = derived([price, qty], ([p, q]) => p * q);\n```\nChanger l'un ou l'autre store :",
    "options": [
      "Ne recalcule jamais (requiert get manuel)",
      "Lève une erreur — les tableaux ne sont pas pris en charge",
      "Seule la première source compte",
      "Recalcule avec les deux dernières valeurs"
    ],
    "correctIndex": 3,
    "explanation": "Les sources tableau livrent un tableau de valeurs ; tout changement de source réexécute le callback.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "Test de paresse : `derived` créé mais jamais abonné — abonnements en amont :",
    "options": [
      "Aucun — il ne s'abonne que tant qu'il a des abonnés",
      "Actifs dès la création",
      "Actifs côté serveur uniquement",
      "Créés définitivement par appel get()"
    ],
    "correctIndex": 0,
    "explanation": "Les dérivés sont des graphes paresseux : aucun travail en amont avant l'existence d'un intérêt en aval.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "performance"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "Dérivé asynchrone avec forme callback : la forme correcte est :",
    "options": [
      "`derived(src, async (v) => ...)` retournant la promesse comme valeur",
      "`derived(src, (v, set) => { fetch(...).then(r => set(r)); return () => {/*cancel*/}; })`",
      "`derived(src, (v) => { set(v); })` sans paramètre set",
      "Les dérivés ne peuvent pas être asynchrones du tout"
    ],
    "correctIndex": 1,
    "explanation": "La surcharge `(value, set)` publie dès que c'est prêt et peut retourner un nettoyage pour le travail en cours.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "Chaîne : `derived(derived(a, ...), ...)` fonctionne parce que :",
    "options": [
      "Ce n'est pas le cas — les sources doivent être writables",
      "Seuls deux niveaux sont autorisés",
      "Tout store abonnable peut être une source, dérivés inclus",
      "Requiert le préfixe `$` sur les sources"
    ],
    "correctIndex": 2,
    "explanation": "Les chaînes dérivé-de-dérivé s'abonnent paresseusement à travers chaque couche.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "Dérivé booléen\n\n```\nderived(n, n => n > 10)\n```\n\nbasculant 11→12 : les abonnés en aval :",
    "options": [
      "Notifiés à chaque changement quoi qu'il arrive",
      "Désabonnés",
      "Reçoivent 12 brut",
      "Peuvent ignorer la notification — le résultat reste `true` (égalité sûre)"
    ],
    "correctIndex": 3,
    "explanation": "Les résultats primitifs égaux sont filtrés, évitant un churn en aval lorsque la valeur calculée n'a pas changé.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "Équivalent en runes de `derived(list, $l => $l.length)` :",
    "options": [
      "`let len = $derived(list.length)` sur une liste `$state`",
      "`$effect` copiant la longueur",
      "`readable(list.length)`",
      "Un abonnement manuel dans onMount"
    ],
    "correctIndex": 0,
    "explanation": "Même calcul paresseux, saveur runes : un `$derived` sur un état réactif.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-stores",
      "derived-runes"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "Exposer une vue filtrée sans fuite de setter : exporter :",
    "options": [
      "Le writable source (confiance)",
      "`derived(source, v => v.filter(...))` — façade calculée en lecture seule",
      "Un snapshot `get(source)`",
      "Une copie `$state` synchronisée par sondage"
    ],
    "correctIndex": 1,
    "explanation": "Les façades dérivées imposent un flux à sens unique pour les vues calculées.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "Source remplacée par un nouveau tableau de contenu égal : le filtrage dérivé se recalcule et :",
    "options": [
      "Ignore (vérification d'égalité profonde)",
      "Lève une erreur de clé dupliquée",
      "Se recalcule ; l'aval est notifié si la référence/valeur du résultat a changé selon les règles d'égalité",
      "Se désabonne en amont"
    ],
    "correctIndex": 2,
    "explanation": "Les stores filtrent sur l'égalité de référence/primitive, pas l'égalité profonde — un nouveau tableau filtré se publie en aval.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "reactivity"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "Mauvais usage d'un dérivé : un consommateur appelle `.set()` sur le résultat dérivé pour forcer une valeur. Réponse correcte :",
    "options": [
      "Fonctionne — les dérivés sont writables",
      "Crée un nouveau writable",
      "Silencieusement ignoré à l'exécution uniquement en prod",
      "Erreur de type : les stores dérivés n'exposent que subscribe ; écrivez plutôt dans la source"
    ],
    "correctIndex": 3,
    "explanation": "Les dérivés sont des projections de leurs sources ; changer la sortie signifie changer les entrées.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "Câblage fournisseur/consommateur : quel code partage `theme` avec tous les descendants ?\n\n```svelte\n<!-- Provider -->\n<script>\n  import { setContext } from 'svelte';\n  setContext('theme', $state({ dark: false }));\n</script>\n<!-- Consumer (deep child) -->\n<script>\n  import { getContext } from 'svelte';\n  const theme = getContext('theme');\n</script>\n```",
    "options": [
      "Ceci fonctionne — paire set/get avec un objet réactif dans le contexte",
      "getContext doit être dans un gestionnaire",
      "Les clés de contexte doivent être des props",
      "setContext appartient à onMount"
    ],
    "correctIndex": 0,
    "explanation": "Un set/get au moment de l'init avec un objet `$state` partagé donne aux descendants une référence réactive en direct sans prop drilling.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "Appeler `getContext('theme')` dans un gestionnaire `onclick` au lieu du niveau supérieur :",
    "options": [
      "Fonctionne à l'identique",
      "Échoue/ne retourne rien de significatif — le contexte requiert un composant en cours d'initialisation",
      "Retourne le contexte racine",
      "Crée automatiquement la clé"
    ],
    "correctIndex": 1,
    "explanation": "getContext est une API réservée à l'init : les gestionnaires/effets n'ont aucun composant actuel dont hériter.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "Des fournisseurs imbriqués définissent la même clé 'api' : une feuille sous le fournisseur interne obtient :",
    "options": [
      "La valeur du fournisseur externe (les globaux fusionnent)",
      "Une erreur sur définition dupliquée",
      "La valeur interne (ancêtre le plus proche) — masquage par sous-arbre",
      "Les deux valeurs comme un tableau"
    ],
    "correctIndex": 2,
    "explanation": "L'héritage de contexte masque par sous-arbre : le fournisseur le plus proche l'emporte pour ses descendants uniquement.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "Accès frère : Provider A définit 'x' ; le composant frère B (pas descendant) appelle getContext('x') :",
    "options": [
      "Obtient la valeur de A (map globale)",
      "Obtient une copie de A",
      "Lève une erreur de clé dupliquée",
      "`undefined`/absent — le contexte coule vers le bas, pas latéralement/vers le haut"
    ],
    "correctIndex": 3,
    "explanation": "L'héritage est strictement ancêtre→descendant ; les frères ne partagent rien via le contexte.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "Contexte optionnel avec repli :\n\n```svelte\nconst cfg = hasContext('cfg') ? getContext('cfg') : defaults;\n```\nSi aucun ancêtre ne l'a défini, `cfg` vaut :",
    "options": [
      "`defaults` (hasContext protège le get)",
      "Une erreur",
      "`undefined` typé comme defaults",
      "Un contexte vide frais"
    ],
    "correctIndex": 0,
    "explanation": "`hasContext` permet des fournisseurs optionnels gracieux avec des replis locaux.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "Un objet ordinaire dans le contexte muté par le fournisseur (`cfg.theme = 'dark'`) : balisage du consommateur :",
    "options": [
      "Se met à jour automatiquement",
      "Ne se met pas à jour — les objets ordinaires ne sont pas réactifs ; enveloppez dans `$state` (ou un store) avant setContext",
      "Se met à jour uniquement au prochain montage",
      "Lève une erreur de mutation"
    ],
    "correctIndex": 1,
    "explanation": "Le contexte transporte des références ; la réactivité doit venir de `$state`/stores à l'intérieur de la valeur transportée.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "reactivity"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "Motif de clé de contexte typée évitant les collisions entre bibliothèques :",
    "options": [
      "La chaîne 'data' partout",
      "Des clés numériques 1,2,3",
      "Une clé `Symbol` (ou un objet unique) scopée au module exportée avec le type de sa valeur",
      "Des noms de classes de composants comme chaînes"
    ],
    "correctIndex": 2,
    "explanation": "Des clés symbole/objet uniques évitent les collisions inter-bibliothèques et portent le contrat de type de la valeur.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "svelte-typescript"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "État d'assistant partagé via le contexte : le fournisseur stocke une instance de classe réactive. Les étapes lisent `wizard.current` — les mises à jour coulent parce que :",
    "options": [
      "Le contexte re-rend les descendants lors de la définition",
      "setContext est appelé à chaque changement d'étape",
      "Les props sont drillées par le framework",
      "Les champs `$state` de l'instance transportée sont suivis par les lecteurs"
    ],
    "correctIndex": 3,
    "explanation": "Le contexte porte la référence une fois ; la réactivité propre de l'instance pilote tous les lecteurs.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "Deux instances du même composant fournisseur sur une même page (deux arbres) : les valeurs de contexte sont :",
    "options": [
      "Isolées par arbre/instance — chaque sous-arbre reçoit la valeur de son fournisseur",
      "Partagées (map de module)",
      "Le dernier monté l'emporte globalement",
      "Une erreur : fournisseurs dupliqués"
    ],
    "correctIndex": 0,
    "explanation": "Le scopage par arbre est la propriété centrale du contexte — montez deux fournisseurs, obtenez deux valeurs indépendantes.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "components"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "`setContext` appelé dans un callback `onMount` :",
    "options": [
      "Fonctionne, les descendants lisent plus tard",
      "Trop tard — la fenêtre d'init est fermée ; les descendants sont déjà initialisés sans lui",
      "Fonctionne uniquement pour les enfants montés plus tard",
      "Automatiquement hissé à l'init"
    ],
    "correctIndex": 1,
    "explanation": "Les API d'enregistrement appartiennent à la phase d'init synchrone ; onMount survient après que l'arbre a construit ses maps de contexte.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "Ce module compteur partagé échoue à être réactif en TS ordinaire. Correction :\n\n```ts\n// counter.ts\nexport let n = $state(0);\nexport function inc() { n++; }\n```",
    "options": [
      "Importer depuis 'svelte'",
      "Envelopper dans un store",
      "Renommer en `counter.svelte.ts` afin que le compilateur reconnaisse `$state`",
      "Ajouter un commentaire `// @rune`"
    ],
    "correctIndex": 2,
    "explanation": "La reconnaissance des runes se fait par nom de fichier : la logique réactive partagée doit vivre dans des modules `.svelte.js`/`.svelte.ts`.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "Test sans import : quelle ligne requiert l'ajout d'un import pour fonctionner ?\n\n```svelte\n<script>\n  let count = $state(0);\n  let double = $derived(count * 2);\n</script>\n```",
    "options": [
      "`$state` doit être importé",
      "`$derived` uniquement",
      "Toutes les runes requièrent un import de plugin",
      "Aucune — les runes sont des globaux du compilateur dans les fichiers `.svelte`"
    ],
    "correctIndex": 3,
    "explanation": "Les runes sont reconnues syntaxiquement par le compilateur Svelte ; rien n'est importé pour les utiliser dans les fichiers composant/module.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "Un composant utilise `$state` mais son fichier frère utilise `$:` avec une réactivité `let` ordinaire. Résultats par fichier :",
    "options": [
      "Le premier est en mode runes ; le second en mode hérité — le mode est par composant",
      "Les deux styles réactifs fusionnent globalement",
      "Une erreur de build pour mélange dans un même projet",
      "Le second devient automatiquement en runes"
    ],
    "correctIndex": 0,
    "explanation": "Le mode est décidé par composant selon l'utilisation de runes, les fichiers migrés et hérités coexistent donc pendant une migration incrémentale.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactive-statements"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "`$inspect(state)` dans un composant : dans un build de production, l'appel :",
    "options": [
      "Journalise vers un endpoint d'analytique",
      "Est retiré (rune de débogage réservée au dev)",
      "Lève une erreur en prod",
      "Devient une fonction d'exécution no-op expédiée quand même"
    ],
    "correctIndex": 1,
    "explanation": "`$inspect` est une aide au développement retirée de la sortie de production par le compilateur.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "devtools"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "Un effet au niveau du module hors tout composant requiert une portée : utilisez :",
    "options": [
      "`$effect` nu dans `.svelte.ts` (automatiquement lié au composant le plus proche)",
      "`onMount` dans le module",
      "`$effect.root(() => { $effect(...) })` avec un nettoyage retourné possédé par le module/la classe",
      "Impossible hors composants"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.root` crée une portée réactive détachée pour les modules/classes ; le propriétaire doit appeler son nettoyage.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "Un `let` ordinaire dans un composant en runes muté par un bouton — le balisage ne se met PAS à jour parce que :",
    "options": [
      "Les boutons ne peuvent pas muter let",
      "Les gestionnaires requièrent $effect",
      "let est const en runes",
      "Un let ordinaire manque le câblage `$state` ; le compilateur ne l'instrumente pas en mode runes"
    ],
    "correctIndex": 3,
    "explanation": "Le mode runes requiert `$state`/`$props` explicites ; les variables ordinaires sont du JS ordinaire sans suivi.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "Motif de classe réactive dans `.svelte.ts` :\n\n```ts\nexport class Timer {\n  seconds = $state(0);\n  tick() { this.seconds++; }\n}\n```\nLe composant détient `const t = new Timer()` ; après `t.tick()`, `{t.seconds}` :",
    "options": [
      "Se met à jour — le champ est un signal suivi sur l'instance",
      "Périmé (les champs de classe ne sont pas réactifs)",
      "Uniquement si passé comme prop",
      "Requiert $state enveloppant l'instance"
    ],
    "correctIndex": 0,
    "explanation": "Les champs de classe peuvent être des signaux dans les modules de runes ; les lecteurs du champ de l'instance le suivent comme tout `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "Rendu SSR d'un composant en runes utilisant `$derived` sur des données serveur :",
    "options": [
      "Les dérivés sont ignorés côté serveur",
      "Le dérivé calcule pendant le rendu SSR pour la sortie HTML (calcul pur synchrone)",
      "Une erreur : les runes sont réservées au client",
      "Les dérivés deviennent des promesses"
    ],
    "correctIndex": 1,
    "explanation": "Les runes fonctionnent en SSR ; les dérivations pures s'évaluent pour le HTML serveur comme côté client.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "Un nettoyage `$effect.root` oublié dans un singleton de module qui crée des racines par appel : conséquence :",
    "options": [
      "Aucune — le GC collecte les effets",
      "Le compilateur avertit d'une erreur dure",
      "Des effets fuis continuent de se réexécuter/de retenir des fermetures après la disparition des propriétaires",
      "Les effets se détruisent automatiquement au tick"
    ],
    "correctIndex": 2,
    "explanation": "Les racines détachées vivent jusqu'à l'exécution de leur nettoyage ; l'oublier fuit des abonnements et retient l'état.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "Décider où vit la logique partagée : un helper `useMediaQuery` requérant `$state` appartient à :",
    "options": [
      "Le `media.ts` ordinaire",
      "À l'intérieur de `<style>`",
      "Un fichier store (seule option) ",
      "`media.svelte.ts` retournant un objet/une classe réactif"
    ],
    "correctIndex": 3,
    "explanation": "Les helpers utilisant les runes requièrent des modules compatibles runes (`.svelte.ts`) ; un `.ts` ordinaire n'a pas de magie `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "svelte-typescript"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "La mutation profonde met à jour l'UI ici parce que :\n\n```svelte\n<script>let user = $state({ name: 'Ada' });</script>\n<button onclick={() => user.name = 'Grace'}>edit</button>\n<p>{user.name}</p>\n```",
    "options": [
      "L'objet `$state` est un proxy ; les écritures de propriétés notifient les lecteurs de cette propriété",
      "L'assignation à user.name réassigne user (réécriture du compilateur)",
      "Le balisage sonde user.name à chaque trame",
      "Ce n'est pas le cas — réassignation nécessaire"
    ],
    "correctIndex": 0,
    "explanation": "Les écritures imbriquées proxifiées sont suivies par propriété, `{user.name}` se re-rend donc sans remplacer l'objet.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "Avec `$state.raw`, le même bouton `user.name = 'Grace'` :",
    "options": [
      "Met à jour l'UI à l'identique",
      "Ne notifie pas (seule la réassignation déclenche) — le paragraphe garde l'ancien nom",
      "Lève une erreur : les objets raw sont gelés",
      "Se met à jour après tick automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "`.raw` désactive le proxy profond : les mutations sont invisibles à la réactivité jusqu'à la réassignation de la variable.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "Envoyer l'état à une API : quelle valeur est sûre pour le corps `JSON.stringify`/`fetch` ?\n\n```svelte\nlet draft = $state({ text: 'hi' });\nconst saved = $state.snapshot(draft);\n```",
    "options": [
      "Le proxy `draft` directement (lève une erreur sur les cas limites de clone/sérialisation)",
      "L'un ou l'autre — les proxys se sérialisent de manière transparente partout",
      "`saved` snapshot ordinaire détaché des proxys",
      "Uniquement via `structuredClone(draft)`"
    ],
    "correctIndex": 2,
    "explanation": "Le snapshot déproxifie en données ordinaires pour les frontières de sérialisation/clone ; les proxys peuvent casser structuredClone et les vérifications d'identité.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "Détachement du snapshot : après `const saved = $state.snapshot(draft)`, éditer `draft.text` rend `saved.text` :",
    "options": [
      "Se met à jour en direct (le snapshot est une vue)",
      "Devient undefined",
      "Se synchronise via le proxy",
      "Reste à la valeur du moment du snapshot (clone ordinaire)"
    ],
    "correctIndex": 3,
    "explanation": "Le snapshot est une copie ordinaire ponctuelle ; les éditions ultérieures du proxy ne l'atteignent pas.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "État d'instance de classe :\n\n```svelte\n<script>\n  class Counter { n = 0; inc() { this.n++; } }\n  let c = $state(new Counter());\n</script>\n<button onclick={() => c.inc()}>{c.n}</button>\n```\nAprès le clic, le label du bouton montre :",
    "options": [
      "'1' — les champs de l'instance sont proxifiés, les méthodes retenues",
      "'undefined' (méthodes perdues)",
      "Toujours '0'",
      "Une erreur à l'appel de inc"
    ],
    "correctIndex": 0,
    "explanation": "`$state` proxifie les instances de classe en préservant les méthodes du prototype tout en rendant les champs propres réactifs.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "Motif d'état partagé de module :\n\n```svelte\n// theme.svelte.ts\nexport const theme = $state({ dark: false });\n```\nDeux composants basculant `theme.dark` voient les changements de l'autre parce que :",
    "options": [
      "Ils copient via les props",
      "Le même singleton réactif importé est suivi par tous les lecteurs",
      "Les variables CSS les synchronisent",
      "Cela ne partage pas — chaque import clone"
    ],
    "correctIndex": 1,
    "explanation": "L'évaluation du module est un singleton : un objet `$state`, de nombreux lecteurs suivis à travers les composants.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "context"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "Piège du miroir de prop :\n\n```svelte\n<script>let { value } = $props(); let local = $state(value);</script>\n```\nLe parent change ensuite `value` 1→9. `local` devient :",
    "options": [
      "9 automatiquement (les props coulent dans $state)",
      "Une erreur de compilation",
      "Reste à 1 — `$state(value)` n'a capturé que l'initial ; la synchronisation requiert des choix effet/liables/dérivé",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "`$state(prop)` est une graine unique, pas un abonnement — le bug classique du miroir périmé ; utilisez `$derived` pour les miroirs en lecture seule ou `$bindable` pour les modifiables.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "props"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "Édition de liste : `tags.push('new')` sur un tableau `$state` dans un gestionnaire met à jour\n\n```\n{#each tags}\n```\n\nparce que :",
    "options": [
      "each revérifie la longueur à chaque trame",
      "Push réassigne automatiquement",
      "Il faut `tags = tags` après push",
      "Le push sur le tableau proxifié notifie les lecteurs de longueur/index"
    ],
    "correctIndex": 3,
    "explanation": "Les pièges du proxy de tableau interceptent les écritures de longueur/index, salissant les lecteurs du bloc each.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "Écriture de valeur égale :\n\n```\ncount = $state(5)\n```\n\nvalant déjà 5 ; un effet lisant count lors d'une réassignation à 5 :",
    "options": [
      "Ignoré — l'égalité sûre empêche la salissure",
      "Se réexécute (toute écriture notifie)",
      "S'exécute uniquement en dev",
      "Lève une erreur de définition égale"
    ],
    "correctIndex": 0,
    "explanation": "Écrire une primitive égale n'invalide pas les dépendants, évitant des cycles d'effets inutiles.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "Grand jeu de données externe traité de manière immuable : préférez :",
    "options": [
      "`$state(data)` proxifié en profondeur",
      "`$state.raw(data)` — seule la réassignation déclenche, pas de surcharge de proxy par propriété",
      "Un let ordinaire + tick manuel",
      "Un store avec mutation"
    ],
    "correctIndex": 1,
    "explanation": "`.raw` correspond aux flux de remplacement immuable et évite de proxifier des structures énormes/étrangères.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "performance"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "Que montre le paragraphe après un clic sur 'dec' (depuis 3) ?\n\n```svelte\n<script>\n  let n = $state(3);\n  let label = $derived(n > 2 ? 'big' : 'small');\n</script>\n<button onclick={() => n--}>dec</button><p>{label}</p>\n```",
    "options": [
      "'big' (dérivé gelé à la création)",
      "'undefined'",
      "'small' (n=2, le dérivé se recalcule à la lecture)",
      "Toujours 'big' avant remontage"
    ],
    "correctIndex": 2,
    "explanation": "L'invalidation marque le dérivé sale ; la lecture du paragraphe recalcule avec n=2 → 'small'.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "Un calcul à plusieurs instructions appartient à :\n\n```svelte\nlet stats = $derived.by(() => {\n  let sum = 0; for (const v of values) sum += v;\n  return { sum, avg: sum / values.length };\n});\n```\nUtiliser plutôt l'expression `$derived(sum...)` ordinaire :",
    "options": [
      "Fonctionne à l'identique (expressions contre instructions sans importance)",
      "Devient eager",
      "Crée automatiquement un effet",
      "Échoue/gênant — `.by` existe pour les corps de bloc ; la forme expression est une seule expression"
    ],
    "correctIndex": 3,
    "explanation": "`$derived.by` est la variante multiligne avec une sémantique paresseuse/en cache identique.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "Dérivés enchaînés : a→b→c, seul `a` change, personne ne lit encore `c`. La fonction de `b` s'exécute :",
    "options": [
      "Pas avant que c (ou un autre lecteur) tire à travers b",
      "Immédiatement au changement de a",
      "Jamais plus",
      "Uniquement en dev"
    ],
    "correctIndex": 0,
    "explanation": "Les graphes par tirage gardent les chaînes non lues au repos : la salissure se propage comme des drapeaux, le calcul à la demande.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "Test de stabilisation en losange : a=2 → b=a+1=3, c=a*2=4, d=b+c. Paragraphe `{d}` après que a devient 5 :",
    "options": [
      "`8` (c périmé)",
      "`16` (b=6, c=10, cohérent)",
      "`11` (a+... mélangé)",
      "`6`"
    ],
    "correctIndex": 1,
    "explanation": "Le push-pull topologique évite les lectures glitch : d voit les deux branches à a=5 → 6+10=16.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "Tenter `total = 5` où `total` est `$derived(...)` pour remplacer un filtre :",
    "options": [
      "Remplace jusqu'au prochain changement de dépendance",
      "Devient rétroactivement `$state`",
      "Invalide — les dérivés sont en lecture seule ; changez l'état sous-jacent/les entrées du filtre",
      "Silencieusement ignoré en prod uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs dérivées sont des projections ; les remplacements utilisateur appartiennent à un `$state` séparé que le dérivé ne possède pas (ou des drapeaux de mode manuels).",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "Observer sans s'abonner dans un dérivé :\n\n```svelte\nlet fallback = $derived(untrack(() => defaults.theme) ?? 'light');\n```\nLorsque `defaults.theme` change plus tard, `fallback` :",
    "options": [
      "Se met à jour (untrack suit toujours les lectures)",
      "Lève une erreur",
      "Se met à jour uniquement au remontage de toute façon",
      "Ne se recalcule PAS pour ce changement — lecture non suivie"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` lit la valeur actuelle sans enregistrement de dépendance — sémantique intentionnelle de défaut périmé.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "Travail asynchrone mal placé dans `$derived.by(async () => fetch(...))` : la valeur dérivée devient :",
    "options": [
      "Un objet Promise comme valeur — les dérivés sont synchrones ; utilisez `$effect`→`$state` ou `{#await}`",
      "Les données attendues (les dérivés attendent)",
      "Automatiquement déballée comme React Suspense",
      "Une erreur à la compilation toujours"
    ],
    "correctIndex": 0,
    "explanation": "Les dérivés retournent des valeurs de manière synchrone ; l'asynchrone appartient aux effets écrivant l'état ou aux blocs await dans le balisage.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "Bug de dérivé impur : `.by` incrémente un compteur d'exécutions ET le réécrit dans le `$state` qu'il lit. Symptôme :",
    "options": [
      "Aucun — les écritures sont dédupliquées",
      "Une boucle de rétroaction de recalculs (bornée uniquement par des gardes d'égalité)",
      "TypeScript interdit les corps de fonction",
      "Le dérivé devient eager"
    ],
    "correctIndex": 1,
    "explanation": "Écrire l'état lu dans un dérivé le salit à nouveau — la boucle que la règle de pureté existe pour prévenir.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "Deux effets lisent le même dérivé dans un cycle ; le corps journalise le nombre d'exécutions. Après un changement de source + flush, les exécutions ont augmenté de :",
    "options": [
      "2 (une fois par lecteur)",
      "0 (les dérivés ne se réexécutent jamais)",
      "1 (en cache par cycle sale)",
      "Sans borne"
    ],
    "correctIndex": 2,
    "explanation": "Mémorisation : le premier lecteur recalcule, les lecteurs suivants réutilisent jusqu'à la prochaine invalidation.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "Dépendances conditionnelles : `$derived(flag ? a : b)` — lorsque flag bascule de branche, l'ensemble des dépendances devient :",
    "options": [
      "a et b pour toujours",
      "Aucun — les conditionnels désactivent le suivi",
      "Tout $state toujours",
      "Uniquement la branche réellement lue dans le dernier calcul (suivi dynamique)"
    ],
    "correctIndex": 3,
    "explanation": "Le suivi suit les lectures exécutées ; basculer les branches réabonne aux signaux nouvellement lus.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "Effet d'intervalle avec nettoyage :\n\n```svelte\n<script>\n  let secs = $state(0);\n  $effect(() => {\n    const id = setInterval(() => secs++, 1000);\n    return () => clearInterval(id);\n  });\n</script>\n```\nAu démontage, l'intervalle :",
    "options": [
      "Est effacé par le nettoyage retourné",
      "Continue de tourner (le nettoyage d'effet est réservé au montage)",
      "Lève une erreur",
      "Redémarre"
    ],
    "correctIndex": 0,
    "explanation": "La fonction retournée est le nettoyage de l'effet : elle s'exécute avant les réexécutions et au démontage, arrêtant l'intervalle.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "Un effet ne lisant aucun état suivi (uniquement des lectures `untrack`) : nombre d'exécutions après montage + 3 clics changeant cet état :",
    "options": [
      "4 (initial + par clic)",
      "1 (aucune dépendance pour redéclencher)",
      "0 — untrack bloque l'exécution initiale",
      "Cela dépend de la vitesse de clic"
    ],
    "correctIndex": 1,
    "explanation": "Zéro lectures suivies ⇒ seule l'exécution initiale post-montage survient jamais.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "`$effect.pre` journalisant l'ancienne hauteur DOM avant une mise à jour contre `$effect` après : `.pre` s'exécute :",
    "options": [
      "Après le flush DOM (comme l'ordinaire)",
      "Uniquement côté serveur",
      "Avant la mise à jour du DOM, de manière synchrone avec le changement d'état",
      "Au démontage"
    ],
    "correctIndex": 2,
    "explanation": "Les effets `.pre` s'exécutent avant le flush pour des observations pré-mise à jour ; les effets ordinaires attendent la stabilisation du DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "Bug de boucle : un effet lit `items` et y pousse inconditionnellement. Symptôme/correction :",
    "options": [
      "Aucun — push n'est pas suivi",
      "Une erreur de compilation toujours",
      "L'effet se throttle automatiquement",
      "Des réexécutions infinies (l'écriture salit sa propre dépendance) ; condition de garde ou déplacement de la mutation vers un gestionnaire/dérivé"
    ],
    "correctIndex": 3,
    "explanation": "Les effets auto-déclenchés bouclent par construction ; cassez le cycle avec des conditions/`untrack` côté écriture ou restructurez.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "Synchroniser une API externe dans un effet (analytique) : la discipline de dépendances correcte est :",
    "options": [
      "Lire uniquement les valeurs dont la synchronisation dépend ; `untrack` les observations incidentes",
      "Tout lire (déclencheurs larges)",
      "Ne rien lire, sonder",
      "Utiliser `$derived` pour appeler l'API"
    ],
    "correctIndex": 0,
    "explanation": "Les effets suivent exactement ce qu'ils lisent — gardez l'ensemble de lectures = les vraies entrées de la synchronisation.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "Surveillant de module :\n\n```svelte\n// watcher.svelte.ts\nexport function watch(onChange) {\n  return $effect.root(() => {\n    $effect(() => { onChange(state.value); });\n  });\n}\n```\nL'appelant doit :",
    "options": [
      "Rien — les racines se détruisent toutes seules",
      "Appeler le nettoyage retourné lorsque le surveillant n'est plus nécessaire",
      "L'appeler uniquement dans onMount",
      "Le passer à un store"
    ],
    "correctIndex": 1,
    "explanation": "Les racines détachées survivent à leur créateur sauf destruction ; la fonction retournée est la responsabilité du propriétaire.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "runes"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "`$effect.tracking()` à l'intérieur d'un gestionnaire ordinaire retourne :",
    "options": [
      "True (les gestionnaires sont suivis)",
      "L'instance du composant",
      "False — aucune portée d'effet/dérivé n'y est active",
      "Le nombre d'abonnés"
    ],
    "correctIndex": 2,
    "explanation": "Le suivi n'existe que pendant l'exécution des effets/dérivés ; les lectures ordinaires observent sans s'abonner.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "Anti-motif de copie dérivée corrigé : remplacer\n\n```\n$effect(() => { full = first + last; })\n```\n\npar :",
    "options": [
      "Un autre effet avec untrack",
      "`$state(first + last)`",
      "Une assignation onMount",
      "`let full = $derived(first + ' ' + last)`"
    ],
    "correctIndex": 3,
    "explanation": "La copie pure est une dérivation, pas un effet de bord : `$derived` est paresseux, en cache, sans boucle.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "effect-runes",
      "derived-runes"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "Ordre de nettoyage à la réexécution d'effet lorsque les deps changent A→B :",
    "options": [
      "Ancien nettoyage d'abord, puis nouvelle exécution",
      "Nouvelle exécution, puis ancien nettoyage",
      "Les deux configurations, aucun nettoyage",
      "Nettoyage uniquement au démontage"
    ],
    "correctIndex": 0,
    "explanation": "Le nettoyage précède la réexécution afin que les ressources (écouteurs/timers) ne se doublent jamais entre les passages.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "Fetch dans un effet avec abort :\n\n```svelte\n$effect(() => {\n  const ctrl = new AbortController();\n  fetch(url, { signal: ctrl.signal }).then(/*set state*/);\n  return () => ctrl.abort();\n});\n```\n`url` changeant en plein vol :",
    "options": [
      "Les deux réponses se disputent la définition de l'état",
      "La première requête est avortée par le nettoyage ; seule la dernière aboutit dans l'état",
      "Le second fetch est bloqué",
      "L'effet lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "L'abort par nettoyage est la garde anti-course : les requêtes périmées s'annulent avant le démarrage de la nouvelle exécution de l'effet.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "La mesure DOM après montage appartient à `onMount` parce qu'au niveau supérieur du script d'instance l'élément :",
    "options": [
      "Existe déjà en SSR",
      "Est le document serveur",
      "N'existe pas encore (l'init précède l'insertion DOM)",
      "Requiert uniquement bind:this"
    ],
    "correctIndex": 2,
    "explanation": "Le niveau supérieur s'exécute avant le rendu ; `onMount` se déclenche après l'insertion DOM — mesures/focus y appartiennent (ou aux effets).",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "```\nonMount(() => { const id = setInterval(tick, 1000); return () => clearInterval(id); })\n```\n\n— au démontage :",
    "options": [
      "L'intervalle fuit (retour ignoré)",
      "Le composant se remonte",
      "Les retours onMount sont des erreurs de compilation",
      "Le nettoyage efface l'intervalle"
    ],
    "correctIndex": 3,
    "explanation": "Le nettoyage retourné depuis onMount s'exécute au démontage — l'appariement hérité pour abonnements/timers.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "Journal d'ordre de montage parent/enfant : `onMount` enfant contre `onMount` parent — qui journalise en premier ?",
    "options": [
      "L'enfant (le montage se termine de bas en haut, puis les ancêtres)",
      "Le parent (de haut en bas)",
      "Aléatoire à chaque rendu",
      "Seule la racine journalise"
    ],
    "correctIndex": 0,
    "explanation": "Les enfants finissent de se monter avant l'exécution des callbacks onMount des parents.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "component-composition"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "Page SSR utilisant `onMount(() => window.addEventListener(...))` : rendu serveur :",
    "options": [
      "Plante : window accédé",
      "Ignore entièrement onMount (hook réservé au client) ; l'écouteur s'attache après l'hydratation",
      "S'attache à un shim window serveur",
      "Exécute onMount pendant le pré-rendu"
    ],
    "correctIndex": 1,
    "explanation": "Le travail navigateur de `onMount`/`$effect` est en phase client ; le SSR ne monte jamais, aucun accès window côté serveur ne survient donc.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "server-side-rendering"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "Lecture DOM post-mise à jour dans un gestionnaire : le séquencement correct est :",
    "options": [
      "Lire le DOM immédiatement après l'écriture d'état (flush synchrone garanti)",
      "onMount à nouveau",
      "`await tick()` (ou flushSync) puis mesurer le DOM mis à jour",
      "setTimeout 0 toujours requis"
    ],
    "correctIndex": 2,
    "explanation": "Les écritures d'état planifient les effets/DOM de manière asynchrone par défaut ; `tick()` attend ce flush avant de mesurer.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "L'hérité `afterUpdate` journalise à chaque clic `count++` parce qu'il s'exécute :",
    "options": [
      "Une fois au montage",
      "Avant la compilation",
      "Uniquement au démontage",
      "Après chaque passage de mise à jour DOM"
    ],
    "correctIndex": 3,
    "explanation": "afterUpdate encadre chaque cycle de mise à jour — en mode runes, un `$effect` ordinaire couvre l'observation post-mise à jour.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "Fetch démarré dans `onMount`, le composant se démonte avant résolution, puis `.then` définit `$state` : conséquence sans garde :",
    "options": [
      "Écritures dans l'état d'un composant détruit (gaspillées/plutôt inoffensives mais peuvent avertir) — protégez avec abort/drapeau monté",
      "Annulé automatiquement par le framework",
      "Remonte le composant",
      "Lève toujours une TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Les promesses survivent aux composants ; des vérifications AbortController/drapeau évitent les écritures mortes et le travail fuité.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "Remplacer un abonnement `onMount`+nettoyage par les runes : la construction unique idiomatique est :",
    "options": [
      "`onDestroy` seul",
      "`$effect(() => { const unsub = x.subscribe(...); return unsub; })`",
      "`beforeUpdate`",
      "Un abonnement `$derived`"
    ],
    "correctIndex": 1,
    "explanation": "`$effect` s'exécute après le montage et son nettoyage gère réexécutions et démontage — absorbant la paire.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "Enregistrer `setContext` dans `onMount` — les descendants obtiennent :",
    "options": [
      "La valeur (enregistrement tardif lu paresseusement)",
      "La valeur uniquement après remontage",
      "Rien — ils se sont initialisés plus tôt sans la clé",
      "Une erreur levée"
    ],
    "correctIndex": 2,
    "explanation": "Les maps de contexte sont construites pendant l'init ; les définitions au moment onMount manquent les descendants déjà initialisés.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "context"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "`await tick()` après `open = true` puis focuser le premier élément du menu : tick assure :",
    "options": [
      "Le serveur a terminé",
      "L'animation s'est entièrement terminée",
      "Le composant s'est remonté",
      "La mise à jour DOM en attente (menu inséré) est flushée avant de l'interroger/le focuser"
    ],
    "correctIndex": 3,
    "explanation": "tick fait le pont avec le flush asynchrone : le DOM conditionnel existe au moment où le code de focus s'exécute.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "conditionals"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "Cycle de vie de l'action tooltip :\n\n```svelte\nfunction tip(node, text) {\n  node.title = text ?? '';\n  return { update(t) { node.title = t ?? ''; } };\n}\n<span use:tip={label}>?</span>\n```\nLorsque `label` change, `update` s'exécute avec le nouveau texte. ✓ correct — que doit-elle retourner d'autre pour la sûreté au démontage ?",
    "options": [
      "Un `destroy` retirant ses écouteurs/artefacts DOM (aucun ici au-delà de l'attribut, mais le contrat)",
      "Une promesse",
      "Le nœud",
      "Rien jamais"
    ],
    "correctIndex": 0,
    "explanation": "Les actions peuvent retourner `update` et/ou `destroy` ; destroy est l'endroit où les écouteurs/widgets attachés dans setup sont libérés au démontage.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "Action de clic extérieur (abrégée) : des écouteurs ajoutés dans setup, retirés dans le `destroy` retourné. Si un conditionnel\n\n```\n{#if open}\n```\n\nmonte/démonte le panneau, destroy :",
    "options": [
      "Ne s'exécute jamais (fuite)",
      "S'exécute lorsque l'élément est retiré — écouteur détaché",
      "S'exécute à chaque changement de paramètre",
      "S'exécute à la compilation"
    ],
    "correctIndex": 1,
    "explanation": "Le retrait de l'élément déclenche destroy, détachant symétriquement ce que setup a attaché.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "events"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "Bascule de paramètre :\n\n```\nuse:highlight={enabled}\n```\n\nupdate(false) devant retirer les styles de surlignage. Forme d'action correcte :",
    "options": [
      "Capturer `enabled` une fois dans setup (périmé)",
      "Remonter l'élément au basculement",
      "Dans `update(newVal)`, appliquer/retirer les styles selon newVal",
      "Ignorer les paramètres après le montage"
    ],
    "correctIndex": 2,
    "explanation": "`update` existe précisément pour les paramètres réactifs divergeant des valeurs au moment de setup.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "Deux actions sur un même élément `use:focusTrap use:analytics` : comportement :",
    "options": [
      "Une erreur de compilation (un seul use: par élément)",
      "La seconde remplace la première",
      "Seule la première s'exécute",
      "Les deux sont appliquées indépendamment, chacune avec son propre update/destroy"
    ],
    "correctIndex": 3,
    "explanation": "Plusieurs directives `use:` se composent comme des comportements indépendants par élément.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "Une action de widget tiers montant une instance d'éditeur sur un div : l'instance est créée dans setup et détruite dans :",
    "options": [
      "Le `destroy()` retourné au retrait de l'élément",
      "`update` (incorrect — détruit au changement de paramètre)",
      "Un `$effect` dans le parent (pas d'accès au nœud)",
      "Jamais — les widgets se nettoient eux-mêmes"
    ],
    "correctIndex": 0,
    "explanation": "La durée de vie impérative du widget correspond 1:1 au setup/destroy d'action par élément.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "SSR : une page utilisant `use:tip` — HTML serveur :",
    "options": [
      "Inclut le comportement tooltip",
      "Rend l'élément sans la configuration de l'action (montage client uniquement)",
      "Lève une erreur sur action inconnue",
      "Exécute destroy côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Les actions sont des effets DOM : ignorées pendant le SSR, attachées après hydratation/montage.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "Ordre des arguments d'action :\n\n```\nuse:drag={{ axis: 'x' }}\n```\n\n— la fonction reçoit :",
    "options": [
      "`(params, node)`",
      "Uniquement les params",
      "`(node, params)` — l'élément d'abord, la valeur de l'expression ensuite",
      "Un objet événement"
    ],
    "correctIndex": 2,
    "explanation": "La signature est `(node, parameter)` ; l'élément est toujours en premier.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "Action de révélation paresseuse fondée sur l'intersection utilisant IntersectionObserver : nettoyage correct dans `destroy` :",
    "options": [
      "Laisser observer (GC du navigateur)",
      "Appeler `update`",
      "Retirer manuellement l'élément",
      "`observer.disconnect()`"
    ],
    "correctIndex": 3,
    "explanation": "Les observateurs sont des ressources externes : déconnecter dans destroy arrête les callbacks pour les éléments retirés.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "Pourquoi ne pas implémenter le clic extérieur avec `bind:this` + `$effect` par composant plutôt qu'avec une action ?",
    "options": [
      "L'action empaquette setup/update/destroy par élément de manière réutilisable sans exposer la tuyauterie de nœud chez chaque consommateur",
      "Les effets ne peuvent pas ajouter d'écouteurs",
      "bind:this est déprécié",
      "Les actions s'exécutent côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "La réutilisabilité + un nettoyage garanti par nœud est l'abstraction d'action par-dessus les effets câblés à la main.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "bindings"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "Paramètre d'action désactivé (`use:tip={undefined}`) : comportement robuste de l'action dans setup/update :",
    "options": [
      "Lever une erreur sur undefined",
      "Ne rien faire / retirer les effets afin que les appelants basculent de manière déclarative",
      "Monter avec un texte vide forcé",
      "Ignorer l'enregistrement de destroy"
    ],
    "correctIndex": 1,
    "explanation": "Les actions basculables traitent les paramètres falsy comme « off », nettoyant dans update — l'idiome déclaratif use:.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "Un panneau entre/sort en fondu :\n\n```svelte\n{#if open}<div transition:fade={{ duration: 200 }}>Hi</div>{/if}\n```\nFermer `open` : le div :",
    "options": [
      "Disparaît instantanément (la transition est réservée à l'intro)",
      "Reste masqué dans le DOM pour toujours",
      "S'estompe sur 200ms, puis est retiré du DOM (l'outro retarde le retrait)",
      "Lève une erreur : l'outro requiert in:/out:"
    ],
    "correctIndex": 2,
    "explanation": "`transition:` joue dans les deux sens ; le retrait est différé jusqu'à la fin de l'outro.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "Entrée différente de la sortie (glissement, fondu rapide) : directives correctes :",
    "options": [
      "`transition:fly` dans les deux sens",
      "`animate:` directives",
      "Uniquement des classes CSS",
      "`in:fly` + `out:fade={{ duration: 100 }}`"
    ],
    "correctIndex": 3,
    "explanation": "`in:`/`out:` spécialisent les directions ; `transition:` réutilise une définition inversée.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "Entrée de liste échelonnée (50ms d'écart) : délai par élément calculé comme :",
    "options": [
      "`transition:fly={{ delay: i * 50 }}` utilisant l'index i du bloc each",
      "Un délai global sur le `<ul>`",
      "Uniquement un `transition-delay` CSS sur le parent",
      "Un setTimeout par ligne dans le balisage"
    ],
    "correctIndex": 0,
    "explanation": "Le délai est une option de transition ; passer `i * 50` depuis l'index each échelonne les intros.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "loops"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "`|local` sur l'outro d'une ligne dans un parent pliable : il empêche la transition de la ligne de se jouer lorsque :",
    "options": [
      "La ligne elle-même est retirée (retrait local voulu)",
      "Un bloc ancêtre (pliage du parent) retire le sous-arbre — les transitions locales ne remontent pas aux causes ancêtres",
      "Toute mise à jour survient",
      "Le reduced motion est activé"
    ],
    "correctIndex": 1,
    "explanation": "`|local` scope les transitions à leur bloc propriétaire : un retrait piloté par un ancêtre les ignore (évitant les cascades).",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "Transition personnalisée retournant une interpolation css :\n\n```svelte\nfunction zoom(node, { duration = 300 }) {\n  return { duration, css: (t) => `transform: scale(${t})` };\n}\n<div transition:zoom>in</div>\n```\n`t` pendant l'intro va :",
    "options": [
      "1 → 0 (direction outro toujours)",
      "Des pixels d'échelle",
      "0 → 1 (progression), inversée en outro",
      "La durée en ms"
    ],
    "correctIndex": 2,
    "explanation": "La progression t s'interpole 0→1 en intro (1→0 en outro) ; css(t) la mappe vers des styles.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "Basculement rapide en pleine outro (rouvrir avant la fin du fondu) : l'élément :",
    "options": [
      "Est détruit en pleine animation puis recréé par à-coups",
      "Lève une erreur",
      "Se duplique",
      "S'inverse/se poursuit en douceur depuis la progression actuelle"
    ],
    "correctIndex": 3,
    "explanation": "Les transitions bidirectionnelles sont réversibles en cours de vol dans l'exécution de Svelte.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "Respect du reduced-motion pour un tiroir fly-in : l'adaptation appropriée est :",
    "options": [
      "Raccourcir/supprimer le trajet (opacité seule ou instantané) sous `prefers-reduced-motion` via media/réglages",
      "Le framework désactive automatiquement (rien à faire)",
      "Augmenter la durée pour la fluidité",
      "Utiliser `|local`"
    ],
    "correctIndex": 0,
    "explanation": "Respecter le reduced-motion relève de l'application : un mouvement spatial plus doux/absent pour les utilisateurs qui le demandent.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "accessibility"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "```\nfly={{ y: 20, duration: 300 }}\n```\n\nsur un toast : il entre :",
    "options": [
      "Depuis une échelle de 0",
      "Décalé de 20px ci-dessous, se stabilisant en place tout en s'estompant (fly combine translation+opacité)",
      "En s'estompant uniquement (y ignoré)",
      "Depuis le bord gauche toujours"
    ],
    "correctIndex": 1,
    "explanation": "`fly` translate depuis un décalage (x,y) jusqu'au repos avec opacité, selon ses options.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "Pourquoi une opacité faite main via `$effect`+timeout casse-t-elle avec les retraits `{#if}` alors que `transition:` non ?",
    "options": [
      "Les timeouts sont interdits",
      "Les effets ne peuvent pas définir de styles",
      "L'outro de l'exécution garde le nœud en vie jusqu'à la fin de l'animation ; le code manuel fait course avec le retrait DOM réel",
      "Le CSS ne peut pas estomper"
    ],
    "correctIndex": 2,
    "explanation": "Les transitions intégrées au cycle de vie possèdent le calendrier de retrait — les timers manuels non.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "effect-runes"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "Un `tick` (pas css) dans une transition personnalisée sert lorsque l'animation requiert :",
    "options": [
      "Uniquement des couleurs",
      "Le rendu serveur",
      "Un nommage plus facile",
      "Un travail impératif par trame que l'interpolation CSS ne peut pas exprimer (canvas, mesures)"
    ],
    "correctIndex": 3,
    "explanation": "`tick(t, u)` exécute du JS par trame pour les effets non-CSS ; l'interpolateur `css` couvre les styles déclaratifs.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "Réordonnancement de colonne triable :\n\n```svelte\n{#each cards as card (card.id)}\n  <div animate:flip={{ duration: 250 }}>{card.title}</div>\n{/each}\n```\nGlisser une carte vers une nouvelle position :",
    "options": [
      "Glisse la carte (et les voisins déplacés) via une interpolation de delta de transformation",
      "S'enclenche instantanément (flip est des keyframes CSS)",
      "Retire/recrée toutes les cartes",
      "Lève une erreur sans transition:"
    ],
    "correctIndex": 0,
    "explanation": "`animate:flip` FLIP les éléments avec clé déplacés : mise en page finale d'abord, transformation inversée, animée vers l'identité.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "Retirer les clés de ce bloc each casse flip parce que :",
    "options": [
      "Les clés sont des hooks de style",
      "L'appariement d'identité est la façon dont les éléments déplacés sont suivis ; le patching sans clé ne peut pas distinguer déplacements et éditions",
      "Flip requiert des ids dans les données",
      "Le compilateur interdit animate sans clés (toute clé fonctionne, les clés instables dégradent toujours)"
    ],
    "correctIndex": 1,
    "explanation": "FLIP requiert une identité stable par élément ; le patching positionnel vainc la détection de déplacement.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "Easing/durée de flip personnalisé :\n\n```\nanimate:flip={{ duration: 300, easing: quintOut }}\n```\n\n— la forme des options reflète :",
    "options": [
      "Des noms de keyframes CSS",
      "Uniquement des noms de classes",
      "Les options de transition (duration/delay/easing + protocole css)",
      "Des timings de route"
    ],
    "correctIndex": 2,
    "explanation": "Les fonctions animate partagent le protocole d'options de transition, easing inclus.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "Réordonnancement reduced-motion : définir `duration: 0` de flip donne :",
    "options": [
      "Une erreur de compilation",
      "Un glissement plus long",
      "Un élément masqué",
      "Un saut instantané vers la position finale (aucune interpolation) — le réglage sûr vis-à-vis du mouvement"
    ],
    "correctIndex": 3,
    "explanation": "Une durée de zéro effondre les phases invert/play — un repositionnement instantané.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "Entrée d'une modale contre réordonnancement de ses éléments de liste — directives respectivement :",
    "options": [
      "`transition:scale` (entrée) / `animate:flip` (réordonnancement)",
      "`animate:flip` / `transition:fade`",
      "`in:` uniquement pour les deux",
      "CSS uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Les entrées de cycle de vie utilisent les transitions ; le réarrangement spatial d'éléments persistants utilise animate.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "Phases FLIP pour une ligne déplacée : (1) enregistrer la position First, (2)... séquence correcte :",
    "options": [
      "Fade, Slide, Bounce",
      "First, Last (nouvelle mise en page), Invert (transformation retour), Play (animer la transformation vers none)",
      "Uniquement Measure, Paint, Composite",
      "Animer top/left par trame"
    ],
    "correctIndex": 1,
    "explanation": "FLIP = First/Last/Invert/Play — fondé sur les transformations, aucune mise en page par trame.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "Une longue liste (500 lignes) triée avec flip sur toutes les lignes : la performance repose sur :",
    "options": [
      "Une animation de mise en page par ligne (top/left)",
      "La désactivation des clés",
      "Uniquement des transformations du compositeur — aucun thrash de mise en page par trame",
      "Le tri côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Le FLIP par transformations garde l'animation sur le compositeur même lorsque de nombreuses lignes bougent.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "Une carte Kanban déposée dans une nouvelle colonne (bloc each différent) — flip seul :",
    "options": [
      "S'anime à travers les conteneurs automatiquement",
      "Lève une erreur dure",
      "Déplace le nœud DOM pour vous",
      "Ne franchit pas les frontières de blocs — utilisez des transitions/animations de mise en page pour les déplacements inter-conteneurs"
    ],
    "correctIndex": 3,
    "explanation": "`animate:` suit l'ordre à l'intérieur d'un seul bloc avec clé ; les déplacements inter-conteneurs requièrent des transitions entrée/sortie ou des techniques d'élément partagé.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "Un bouton shuffle randomisant l'ordre du tableau avec flip présent : les lignes :",
    "options": [
      "S'animent vers de nouveaux emplacements le long de chemins transformés",
      "Restent (le changement d'ordre est ignoré)",
      "Se recréent chacune (état perdu)",
      "Se trient alphabétiquement à la place"
    ],
    "correctIndex": 0,
    "explanation": "Tout réordonnancement avec clé déclenche une interpolation flip pour les lignes déplacées.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "Une fonction animate personnalisée doit retourner :",
    "options": [
      "Une chaîne HTML",
      "`{ duration, css: (t, u) => ... }` comme les transitions",
      "Un nom de classe CSS",
      "Rien — animate est uniquement un attribut"
    ],
    "correctIndex": 1,
    "explanation": "Les animations personnalisées suivent le protocole de retour des transitions sur le delta positionnel.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "Fichiers de route pour la page `/settings/profile` avec une coque de réglages partagée :\n\n```\nsrc/routes/settings/+layout.svelte\nsrc/routes/settings/profile/+page.svelte\n```\nNaviguer profile→billing (tous deux sous settings) :",
    "options": [
      "Le layout se remonte, la page échange",
      "Un rechargement complet toujours",
      "Le layout settings reste monté ; seule la page feuille échange (diff de navigation client)",
      "Les deux se remontent"
    ],
    "correctIndex": 2,
    "explanation": "Les layouts persistants sont l'optimisation de navigation client : les ancêtres partagés ne se remontent pas entre routes sœurs.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "Chemin d'import d'utilitaires partagés dans les routes :\n\n```\nimport { formatDate } from '$lib/utils'\n```\n\nse résout via :",
    "options": [
      "Un package Node nommé $lib",
      "Un préprocesseur CSS",
      "Une magie de traversée relative",
      "L'alias `$lib` de SvelteKit vers votre répertoire lib (src/lib par défaut)"
    ],
    "correctIndex": 3,
    "explanation": "`$lib` est l'alias configuré pour le code d'application partagé hors de l'arbre des routes.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "Navigation programmatique après sauvegarde :\n\n```svelte\nimport { goto } from '$app/navigation';\nawait goto('/dashboard');\n```",
    "options": [
      "Navigue côté client (les loads s'exécutent, le diff de layout s'applique)",
      "Force un rechargement complet",
      "Fonctionne uniquement dans les fonctions load",
      "Requiert une action de formulaire"
    ],
    "correctIndex": 0,
    "explanation": "`goto` est l'API impérative du routeur avec le même diff load/layout que les clics de lien.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "Formulaire sans JS (amélioration progressive) :\n\n```\n<form method=\"POST\">\n```\n\nvers une action — qu'est-ce qui le fait fonctionner sans enhance ?",
    "options": [
      "Rien — les actions requièrent du JS",
      "Un POST natif vers l'endpoint d'action ; le serveur répond et la page se re-rend avec les données `form`",
      "Il retombe sur un rechargement GET",
      "Un polyfill enhance requis"
    ],
    "correctIndex": 1,
    "explanation": "Les actions sont des handlers HTTP ordinaires : le sans-JS poste nativement, `use:enhance` améliore simplement l'UX.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "sveltekit",
      "forms"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "Choisir un adaptateur pour un déploiement VM Node : la configuration choisit `adapter-node`, puis `npm run build` + exécuter :",
    "options": [
      "`npm run preview` en prod",
      "Un serveur de fichiers statiques sur dist",
      "`node build` (serveur de sortie de l'adaptateur, env PORT/HOST)",
      "Le serveur de dev"
    ],
    "correctIndex": 2,
    "explanation": "adapter-node émet un bundle serveur exécutable lancé avec `node build` sous votre gestionnaire de processus.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "Test d'hydratation : le HTML SSR montre un salut utilisateur ; après le chargement du JS, il flashe vers un autre salut. Cause probable :",
    "options": [
      "Une mauvaise configuration de l'adaptateur",
      "L'ordre CSS",
      "Un adaptateur manquant",
      "Un mismatch d'hydratation — le premier rendu client diffère (balisage non déterministe par ex. Date/random)"
    ],
    "correctIndex": 3,
    "explanation": "La règle du premier rendu déterministe est violée : quelque chose s'est rendu différemment entre le passage initial serveur et client.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "server-side-rendering"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "`+server.js` endpoint pour webhooks contre load `+page.server.js` : le fichier endpoint exporte :",
    "options": [
      "Des handlers HTTP (`GET`/`POST`...) retournant des objets `Response`",
      "`load` retournant des props de données",
      "Des composants",
      "Uniquement des actions de formulaire"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers de route serveur répondent en HTTP brut (API/webhooks), retournant des Responses — un contrat différent des loads de données de page.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "Invalider après mutation pour rafraîchir les listes :\n\n```js\nimport { invalidateAll } from '$app/navigation';\nawait invalidateAll();\n```",
    "options": [
      "Recharge toute la page",
      "Réexécute les loads actifs afin que l'UI reflète l'état du serveur après la mutation",
      "Efface localStorage",
      "Redémarre le serveur de dev"
    ],
    "correctIndex": 1,
    "explanation": "`invalidateAll` revalide les données de load après mutation (`invalidate(key)` ciblé pour les loads enregistrés via depends).",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "Garde avant de quitter un formulaire modifié :\n\n```js\nbeforeNavigate(({ cancel }) => { if (dirty) cancel(); });\n```\nCeci utilise :",
    "options": [
      "CSS :has",
      "Une action de formulaire",
      "Le hook de cycle de vie de navigation empêchant le changement de route lorsque dirty",
      "Un middleware"
    ],
    "correctIndex": 2,
    "explanation": "`beforeNavigate` peut annuler les navigations en attente — l'idiome de garde des changements non sauvegardés.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "Section marketing statique + section app dynamique dans un même projet : la configuration typique est :",
    "options": [
      "Deux frameworks",
      "CSR partout obligatoire",
      "Des repos séparés requis",
      "L'adaptateur statique pré-rend les routes marketing ; les routes app utilisent le SSR via l'adaptateur de plateforme/options de page selon les besoins"
    ],
    "correctIndex": 3,
    "explanation": "Les options prerender/ssr par route + le bon adaptateur mélangent marketing statique et pages d'app dynamiques.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "URL `/blog/hello-world` avec les dossiers `blog/[slug]/+page.svelte` : dans load, `params.slug` vaut :",
    "options": [
      "`'hello-world'`",
      "`undefined` (les params requièrent un parsing de requête)",
      "`'[slug]'` littéral",
      "Le chemin complet"
    ],
    "correctIndex": 0,
    "explanation": "Le segment entre crochets capture une partie du chemin dans `params` par nom.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "À la fois `/blog/new` (fichier statique) et `/blog/[slug]` existent. Visiter `/blog/new` rend :",
    "options": [
      "La page dynamique avec slug='new'",
      "La page statique 'new' — spécificité : le littéral bat le dynamique",
      "Une erreur : ambigu",
      "Ce qui se charge le plus vite"
    ],
    "correctIndex": 1,
    "explanation": "La précédence de route trie statique > dynamique > rest, les littéraux l'emportent donc sur les frères param.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "Docs catch-all : `docs/[...path]` visité à `/docs/a/b/c` donne le param rest :",
    "options": [
      "Uniquement 'a'",
      "Un objet de requête",
      "'a/b/c' (segments restants comme splat)",
      "`undefined`"
    ],
    "correctIndex": 2,
    "explanation": "Les segments spread capturent tout le chemin restant pour les routes catch-all.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "Locale optionnelle : `[[lang]]/about` sert à la fois `/about` et `/fr/about` parce que :",
    "options": [
      "Les redirections réécrivent /about",
      "Un repli de requête",
      "Un middleware requis",
      "Le segment à double crochet est optionnel dans le motif de route"
    ],
    "correctIndex": 3,
    "explanation": "`[[param]]` rend ce segment omissible tout en le capturant lorsqu'il est présent.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "Groupes de routes : `(marketing)/pricing` + `(app)/pricing` — URL :",
    "options": [
      "Le segment de groupe est omis de l'URL ; un seul peut posséder /pricing à la fois (choisissez le groupe selon le besoin de layout, pas des chemins dupliqués)",
      "Une erreur d'ambiguïté sur les deux '/pricing'",
      "L'URL inclut '(marketing)'",
      "Les groupes ajoutent des paramètres de requête"
    ],
    "correctIndex": 0,
    "explanation": "Les dossiers entre parenthèses organisent sans impact d'URL — des chemins finals dupliqués se collisionnent toujours, les groupes différencient donc les coques pas les URL.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "Ids entiers uniquement : `[id=int]` avec un matcher rejetant les non-nombres — `/users/abc` :",
    "options": [
      "Correspond avec id='abc'",
      "Retombe sur les routes sœurs/rest ou 404 si le matcher rejette",
      "Se convertit en NaN puis correspond",
      "Lève une erreur de build"
    ],
    "correctIndex": 1,
    "explanation": "Les matchers de params filtrent la correspondance des segments ; un rejet passe à la route candidate suivante.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "Placement de la frontière d'erreur : le segment `dashboard/+error.svelte` attrape les erreurs levées dans :",
    "options": [
      "Uniquement le layout racine",
      "Les segments frères",
      "Ce segment et ses enfants (pages/loads sous dashboard)",
      "Les endpoints globalement"
    ],
    "correctIndex": 2,
    "explanation": "Les fichiers d'erreur remontent à la frontière ancêtre la plus proche — les erreurs dashboard restent à l'intérieur de la coque dashboard.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "Disponibilité des données de load de layout : `+layout.js` retourne `{ user }` ; le composant page imbriqué le reçoit dans :",
    "options": [
      "Nulle part — les données de layout sont privées",
      "Uniquement via le contexte manuellement",
      "La chaîne de requête",
      "La prop `data` de page (données layout+page fusionnées) et parent() dans les loads"
    ],
    "correctIndex": 3,
    "explanation": "Les loads de layout alimentent les `data` des descendants — le fetch partagé (session/nav) y vit.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "Preload de liens réglé par lien :\n\n```\ndata-sveltekit-preload-code=\"viewport\"\n```\n\nsur une ancre signifie :",
    "options": [
      "Commence à récupérer le code/les données de cette route lorsqu'elle entre dans le viewport",
      "Précharge uniquement le CSS",
      "Désactive le preload",
      "Force un rechargement complet"
    ],
    "correctIndex": 0,
    "explanation": "Les stratégies de preload par lien (off/hover/tap/viewport) échangent spéculation contre navigation instantanée par lien.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "performance"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "Navigation client de `/items/1` à `/items/2` (même route [id], nouveau param) :",
    "options": [
      "Aucune réexécution de load (même composant)",
      "Le load se réexécute avec les nouveaux params ; la page se met à jour avec les nouvelles données (le composant peut être réutilisé)",
      "Un rechargement complet requis",
      "Une erreur : navigation même-route bloquée"
    ],
    "correctIndex": 1,
    "explanation": "Les changements de params invalident les entrées de load de cette route, refetchant tandis que le composant feuille persiste/se réconcilie.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "Atterrissage des données de page :\n\n```js\n// +page.js\nexport const load = async ({ params }) => ({ post: await getPost(params.slug) });\n```\n```svelte\n<script>let { data } = $props();</script><h1>{data.post.title}</h1>\n```\nLe composant reçoit :",
    "options": [
      "`params` directement",
      "Une promesse à attendre manuellement",
      "`data.post` rempli par load avant le rendu",
      "Rien avant un fetch onMount"
    ],
    "correctIndex": 2,
    "explanation": "La valeur de retour de load devient la prop `data` de la page, disponible au premier rendu (SSR ou navigation client).",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "Clé API secrète requise dans load : le fichier correct est :",
    "options": [
      "`+page.js` (universel, expédie le code au client)",
      "N'importe où — le bundler retire les secrets",
      "Le script `+layout.svelte`",
      "`+page.server.js` load serveur (le code ne quitte jamais le serveur)"
    ],
    "correctIndex": 3,
    "explanation": "Le suffixe `.server` est la frontière du secret : les loads serveur ne s'exécutent que côté serveur, les données sont sérialisées en retour.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "Gestion d'un post manquant dans load :\n\n```js\nif (!post) error(404, 'No such post');\n```\nLa visite rend :",
    "options": [
      "Le `+error.svelte` le plus proche avec le statut 404 et le message",
      "La page avec des données vides",
      "Uniquement l'overlay dev de Kit",
      "Une redirection silencieuse vers l'accueil"
    ],
    "correctIndex": 0,
    "explanation": "Un `error()` levé avorte vers la frontière d'erreur avec son statut — une sémantique HTTP contrôlée.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "Redirection de porte d'authentification dans un load serveur :\n\n```js\nif (!locals.user) redirect(302, '/login?next=' + url.pathname);\n```",
    "options": [
      "Rend le login en ligne",
      "La redirection HTTP court-circuite la requête ; la navigation client suit vers /login",
      "Lève une 500",
      "Journalise uniquement"
    ],
    "correctIndex": 1,
    "explanation": "`redirect()` est un contrôle de flux : le serveur émet un 3xx, le routeur suit lors des transitions client.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "Des données secondaires lentes de widget ne devraient pas bloquer le paint du héros. Forme du load en streaming :\n\n```js\nexport const load = async () => {\n  const hero = await getHero();           // awaited (blocks shell briefly)\n  return { hero, widget: getWidget() };    // NOT awaited → streams\n};\n```\nLa page rend hero immédiatement, widget via `{#await data.widget}` à la résolution.",
    "options": [
      "Incorrect — doit tout attendre dans load",
      "Requiert des websockets",
      "Motif correct — des promesses non attendues arrivent en streaming",
      "Widget n'arrive jamais"
    ],
    "correctIndex": 2,
    "explanation": "Retourner des promesses en attente stream : la coque flushe, les valeurs des promesses se remplissent à leur résolution.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "Rafraîchissement ciblé après l'édition d'un élément (les autres en cache) : le load a déclaré `depends('app:item')` ; la mutation se termine avec :",
    "options": [
      "`invalidateAll()` seule option",
      "Location.reload()",
      "Rien — les loads sont statiques",
      "`invalidate('app:item')` réexécute uniquement les loads dépendants"
    ],
    "correctIndex": 3,
    "explanation": "Les clés de dépendance limitent l'invalidation aux loads affectés au lieu de refetcher tout le monde.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "Un load serveur retournant une instance de classe avec des méthodes pour la page client :",
    "options": [
      "Échoue à la sérialisation (les fonctions/méthodes ne traversent pas) — retournez des données ordinaires, reconstruisez côté client",
      "Fonctionne — devalue clone les prototypes",
      "Les méthodes deviennent liées à distance",
      "Uniquement une erreur de connexion en dev"
    ],
    "correctIndex": 0,
    "explanation": "Les résultats de load traversent le réseau comme des données ; le comportement doit être réhydraté côté client depuis des formes ordinaires.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "Appeler une API interne depuis un load serveur correctement :\n\n```js\nexport const load = ({ fetch }) => fetch('/api/cart').then(r => r.json());\n```\nLe `fetch` de Kit ici :",
    "options": [
      "Est le fetch global (l'URL relative échoue)",
      "Se résout par rapport à l'origine, transmet les cookies, gère la même origine en interne",
      "Requiert toujours une URL absolue",
      "Est désactivé dans les loads"
    ],
    "correctIndex": 1,
    "explanation": "Le fetch de l'événement load est conscient de l'origine/des cookies et optimisé pour les endpoints de la même application.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "Réexécution d'un load universel lors d'une navigation client : partir puis revenir à la même route avec des params/parents inchangés :",
    "options": [
      "Refetche toujours",
      "Lève une erreur",
      "Réutilise le résultat de load en cache (entrées inchangées, pas d'invalidation)",
      "Requiert invalidateAll manuellement à chaque fois"
    ],
    "correctIndex": 2,
    "explanation": "Le cache des loads se clé sur les entrées ; des entrées inchangées réutilisent, les invalidations/changements de params refetchent.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "Conflit de fusion des données layout+page (même clé des deux loads) : les `data` de la page obtiennent :",
    "options": [
      "La valeur du layout l'emporte (définie conceptuellement plus tard)",
      "Les deux comme un tableau",
      "Une erreur de compilation",
      "La valeur du load de page pour les clés homonymes (le plus proche l'emporte dans l'ordre de fusion)"
    ],
    "correctIndex": 3,
    "explanation": "Les données fusionnent racine→feuille avec la feuille écrasant — les clés spécifiques à la page masquent les défauts du layout.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "Action + validation en ligne :\n\n```js\n// +page.server.js\nexport const actions = {\n  default: async ({ request }) => {\n    const data = await request.formData();\n    const email = data.get('email');\n    if (!email?.includes('@')) return fail(400, { email, error: 'Invalid email' });\n    return { success: true };\n  }\n};\n```\nLa page lit les échecs depuis :",
    "options": [
      "La prop `form` : `form.error` montré sous le champ, statut 400",
      "La page d'erreur levée",
      "La console uniquement",
      "Un paramètre de requête"
    ],
    "correctIndex": 0,
    "explanation": "`fail(status, data)` retourne les erreurs de champ comme la prop `form` de la page — une UX de validation sans pages d'erreur.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "Deux boutons de soumission (Save draft / Publish) sur un même formulaire — câblage des actions nommées :\n\n```svelte\n<form method=\"POST\" action=\"?/publish\">...</form>\n```",
    "options": [
      "Impossible — une action par page",
      "Exporter les actions `save` et `publish` ; les formulaires sélectionnent via l'attribut d'action `?/name`",
      "Des formulaires dupliqués avec des routes de page différentes",
      "Uniquement un onclick côté client"
    ],
    "correctIndex": 1,
    "explanation": "Plusieurs actions exportées par page sont adressées par des URL d'action de type requête.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "Soumission améliorée avec état en attente :\n\n```svelte\n<form method=\"POST\" use:enhance={({ submitting }) => { saving = submitting; return async ({ update }) => { await update(); }; }}>...\n```",
    "options": [
      "Enhance casse les actions serveur",
      "Requiert un routage framework JavaScript",
      "Fonctionne — enhance expose le cycle de vie submitting et update applique le résultat",
      "Submitting vaut toujours false"
    ],
    "correctIndex": 2,
    "explanation": "`use:enhance` intercepte les POST via fetch, surface l'état du cycle de vie et applique les résultats d'action sans rechargement.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "Post/Redirect/Get après une action de création de commentaire pour éviter la resoumission au rafraîchissement :",
    "options": [
      "Retourner `{success}` et rester (le rafraîchissement reposte)",
      "Désactiver F5",
      "Uniquement un remplacement d'historique côté client",
      "Après mutation `redirect(303, '/posts/1#comment-5')` — le rafraîchissement re-GET"
    ],
    "correctIndex": 3,
    "explanation": "Un 303-après-POST (PRG) rend le rafraîchissement sûr : le navigateur re-GET la page d'atterrissage au lieu de re-POSTer.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "Action de téléversement d'avatar lisant le fichier :\n\n```js\nconst file = formData.get('avatar');\nif (file instanceof File) await saveAvatar(userId, file);\n```\nLe fichier arrive côté serveur comme :",
    "options": [
      "Une entrée `File`/`Blob` dans FormData (multipart)",
      "Une chaîne de chemin depuis bind:files",
      "Du Base64 automatiquement",
      "Rien — les téléversements requièrent uniquement des endpoints"
    ],
    "correctIndex": 0,
    "explanation": "Les corps multipart s'analysent en FormData côté serveur ; l'entrée File y est lue/validée/stockée.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "bindings"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "La validation côté client a réussi mais un attaquant poste un curl brut contournant le JS. Le serveur doit :",
    "options": [
      "Faire confiance au post (le client a vérifié)",
      "Revalider/assainir côté serveur — les actions sont la frontière de sécurité",
      "Rejeter les posts non améliorés",
      "Exiger enhance"
    ],
    "correctIndex": 1,
    "explanation": "Le corollaire de l'amélioration progressive : les actions serveur doivent être correctes pour un HTTP arbitraire, JS ou non.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "Après le succès d'une action de suppression améliorée, la liste montre toujours l'élément. Étape manquante :",
    "options": [
      "Un rafraîchissement CSS",
      "Recharger complètement le navigateur",
      "Invalider le load de liste (clé `depends`/`invalidateAll`) ou retourner des données mises à jour afin que les lectures se réconcilient",
      "Effacer manuellement $state"
    ],
    "correctIndex": 2,
    "explanation": "Les mutations doivent invalider les lectures dépendantes ; sinon les données de load en cache continuent de montrer des lignes périmées.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "Lire des valeurs multi-sélection dans une action : `formData.getAll('tags')` retourne :",
    "options": [
      "Uniquement une seule chaîne séparée par des virgules",
      "`null` toujours",
      "Les clés du formulaire",
      "Le tableau de toutes les valeurs `tags` soumises (une par option cochée)"
    ],
    "correctIndex": 3,
    "explanation": "Les noms de champs répétés se collectent via `getAll` — la lecture multi-valeur standard de FormData.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "La prop `form` avant toute soumission au chargement de la page vaut :",
    "options": [
      "`null` (garde `{#if form}`)",
      "`{}` objet vide",
      "Le résultat de la session précédente depuis localStorage",
      "Le FormData complet"
    ],
    "correctIndex": 0,
    "explanation": "Aucune action encore exécutée ⇒ `form` est null ; les templates protègent avant de lire les champs.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "Mise à jour optimiste enhance (montrer la ligne instantanément, réconcilier au résultat) : le hook `update` retourné du callback enhance devrait :",
    "options": [
      "Être évité — l'optimiste est impossible",
      "Appliquer un changement local optimiste avant l'attente, puis `await update()` pour fusionner le résultat serveur/rollback",
      "Désactiver l'action",
      "Recharger la page"
    ],
    "correctIndex": 1,
    "explanation": "Les callbacks enhance peuvent muter l'UI locale de manière optimiste, puis appliquer le résultat du serveur via update().",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "Configuration de route pré-rendue :\n\n```js\n// +page.js\nexport const prerender = true;\n```\nAu moment du build, SvelteKit :",
    "options": [
      "Ignore la route",
      "Diffère toutes les données au client",
      "La rend (avec son load) en HTML statique dans la sortie",
      "Requiert adapter-node"
    ],
    "correctIndex": 2,
    "explanation": "Le pré-rendu cuit la route au build — correct lorsque les données ne dépendent pas de la requête.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "Un accès `window` au niveau supérieur plantant le SSR :\n\n```svelte\n<script>const w = window.innerWidth;</script>\n```\nCorrection correcte :",
    "options": [
      "Envelopper toute l'application dans try/catch",
      "Ajouter une dépendance jsdom",
      "Toujours définir ssr=false",
      "Protéger avec `browser` de `$app/environment` ou différer à `$effect`/`onMount`"
    ],
    "correctIndex": 3,
    "explanation": "Le serveur n'a pas de window : un accès navigateur au moment de l'init doit être protégé côté client ou différé au montage.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "Mismatch d'hydratation provenant de\n\n```\n<p>{new Date().getFullYear()}</p>\n```\n\ncontre une frontière d'année côté client : le symptôme est :",
    "options": [
      "Un avertissement dev + un flash de re-rendu potentiel car les premiers rendus serveur/client diffèrent",
      "Un chargement plus rapide",
      "Uniquement une perte SEO",
      "Une casse CSS"
    ],
    "correctIndex": 0,
    "explanation": "Une sortie de rendu non déterministe brise l'adoption du HTML serveur ; calculez de manière déterministe ou définissez après le montage.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "Segment de route SPA uniquement :\n\n```\nexport const ssr = false;\n```\n\ndans son layout rend :",
    "options": [
      "Son pré-rendu",
      "Une coque vide servie ; l'application se rend entièrement côté client (pas de HTML SSR pour ce sous-arbre)",
      "Des endpoints uniquement",
      "Un adaptateur statique requis"
    ],
    "correctIndex": 1,
    "explanation": "`ssr=false` opte le sous-arbre pour des coques CSR — échangeant SEO/premier paint contre un rendu purement client.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "Utilisateur par requête dans un load serveur : le transporteur correct est :",
    "options": [
      "Un `let currentUser` au niveau du module",
      "Un module de store writable",
      "`event.locals.user` défini par les hooks (objet par requête)",
      "Toujours une requête URL"
    ],
    "correctIndex": 2,
    "explanation": "`locals` est créé par requête — sûr pour utilisateur/session ; les globaux de module fuient entre les requêtes.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "Page de documentation de contenu uniquement sans interactivité :\n\n```\nexport const csr = false\n```\n\ndonne :",
    "options": [
      "Aucun HTML du tout",
      "Une coque CSR (l'inverse)",
      "Une erreur de pré-rendu",
      "Du HTML serveur sans JS d'hydratation expédié pour cette route (page plus légère)"
    ],
    "correctIndex": 3,
    "explanation": "`csr=false` rend du HTML serveur sans interactivité JS client — idéal pour les pages de texte statique.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "performance"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "Coque en streaming : layout+héros se rendent instantanément tandis que les commentaires lents se chargent en streaming : le mécanisme est :",
    "options": [
      "Une promesse non attendue dans les données de load + des blocs `{#await}`, flushés par chunks",
      "Un push websocket",
      "Un sondage côté client",
      "Un service worker"
    ],
    "correctIndex": 0,
    "explanation": "Le SSR en streaming flushe d'abord la coque résolue ; les régions en attente se remplissent sur la même réponse.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "Canonicalisation du slash final\n\n```\nexport const trailingSlash = 'always';\n```\n\naffecte :",
    "options": [
      "L'affichage des polices",
      "Si les URL de route se terminent par `/` (redirections/liens normalisés en conséquence)",
      "La durée d'animation",
      "Les tailles d'images"
    ],
    "correctIndex": 1,
    "explanation": "L'option normalise la forme des URL afin que liens/redirections/canoniques restent cohérents dans tout le site.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "routing"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "Pré-rendre une page de boîte de réception personnalisée (données par utilisateur) :",
    "options": [
      "Fonctionne — le build a des jetons utilisateur",
      "Échoue uniquement en dev",
      "Cuirait le HTML d'un/aucun utilisateur pour tout le monde (incorrect/fuite) — SSR par requête requis à la place",
      "Se personnalise automatiquement à l'edge"
    ],
    "correctIndex": 2,
    "explanation": "La sortie au moment du build ne peut pas varier par visiteur ; les pages dépendantes de la requête requièrent un SSR à l'exécution.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "`window.matchMedia` lu dans `$effect` (pas au niveau supérieur) : comportement SSR :",
    "options": [
      "Plante le serveur",
      "S'exécute pendant le SSR après le rendu",
      "Requiert ssr=false globalement",
      "L'effet ne s'exécute pas côté serveur ; s'exécute après le montage côté client — motif sûr"
    ],
    "correctIndex": 3,
    "explanation": "Les effets sont en phase client : les API navigateur à l'intérieur ne s'exécutent jamais pendant le SSR.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "effect-runes"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "Étant donné un fichier `.svelte`, `compile(source)` de `svelte/compiler` retourne :",
    "options": [
      "Du code JS compilé (+ métadonnées css/avertissements) pour bundlers/outillage",
      "Une chaîne HTML rendue",
      "Un composant en marche",
      "Des types TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "L'API du compilateur transforme le source en modules JS/CSS — le moteur que les plugins Vite invoquent par fichier.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "Bug de bloc déséquilibré :\n\n```svelte\n{#if ready}<p>Go</p>\n<p>After</p>\n```\n(`{/if}` manquant) — le compilateur :",
    "options": [
      "Ferme automatiquement à EOF silencieusement",
      "Lève une erreur d'analyse dure pointant le bloc non fermé",
      "Avertit uniquement",
      "Rend After conditionnellement à l'extérieur"
    ],
    "correctIndex": 1,
    "explanation": "Les balises de blocs doivent s'équilibrer explicitement ; les fermetures manquantes sont des erreurs d'analyse avec informations d'emplacement.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "template-syntax"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "L'option de compilation `css: 'external'` change la sortie de sorte que :",
    "options": [
      "Les styles sont abandonnés",
      "Le SSR est désactivé",
      "Le CSS du composant est émis séparément pour que le bundler le collecte/lie",
      "Le JS est inliné dans le HTML"
    ],
    "correctIndex": 2,
    "explanation": "Le mode CSS externe permet aux pipelines de build d'extraire des feuilles de style par composant plutôt que des styles injectés en JS.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "La compilation en mode dev (`dev: true`) ajoute de la valeur lorsqu'un enfant mute une prop :",
    "options": [
      "Rien en prod ni en dev",
      "Des builds plus rapides",
      "Des corrections automatiques appliquées",
      "Des avertissements d'appartenance à l'exécution attrapant les erreurs de mutation de props pendant le développement"
    ],
    "correctIndex": 3,
    "explanation": "Les assertions dev surfacent les violations de flux de données (mutation de props, boucles d'effets) que la prod retire pour la taille/la vitesse.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "devtools"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "Avertissement de sélecteur CSS inutilisé `.ghost` : cause la plus probable :",
    "options": [
      "Aucun élément avec la classe ghost n'existe dans le balisage statique de ce composant (peut-être contenu @html/enfant)",
      "Le CSS est minifié",
      "Une spécificité trop basse",
      "Un fichier trop volumineux"
    ],
    "correctIndex": 0,
    "explanation": "Les avertissements signifient que les sélecteurs ne correspondent à rien de ce que le compilateur a généré — règle morte ou mauvaise hypothèse de scopage.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "styling"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "Forcer la sémantique des runes dans tout le projet pendant un codemod : option de compilation :",
    "options": [
      "`ssr: true`",
      "`runes: true` traite tous les composants comme en mode runes",
      "`css: 'none'`",
      "`dev: false`"
    ],
    "correctIndex": 1,
    "explanation": "Le drapeau de compilateur runes opte chaque composant — échafaudage de migration pour des réécritures incrémentales.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "runes"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "Un avertissement a11y « gestionnaire de clic sur un div sans gestionnaire clavier » devrait être corrigé par :",
    "options": [
      "La suppression des avertissements du compilateur",
      "Un `onclick` inline via addEventListener",
      "L'utilisation d'un vrai `<button>` (ou l'ajout d'un rôle/tabindex/gestion clavier selon les pratiques ARIA)",
      "Le renommage du div"
    ],
    "correctIndex": 2,
    "explanation": "Les avertissements encodent des contrats d'accessibilité ; la correction est des éléments sémantiques/un support clavier, pas la suppression.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "accessibility"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "Pourquoi éditer la structure du template ne requiert-il pas un diff de DOM virtuel à l'exécution ? Parce que :",
    "options": [
      "Les navigateurs mettent le DOM en cache",
      "Svelte re-rend innerHTML",
      "Le SSR pré-rend tout",
      "Le compilateur a émis des mises à jour ciblées par liaison/effet au moment du build"
    ],
    "correctIndex": 3,
    "explanation": "La connaissance statique du template devient du code DOM chirurgical — aucune réconciliation d'arbre à l'exécution.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "Une application Vite ordinaire échoue soudainement à analyser les imports `.svelte` après un refactor. Première vérification :",
    "options": [
      "Le plugin Svelte est toujours enregistré dans le tableau plugins de `vite.config`",
      "Le fichier CSS",
      "La version de Node",
      "Le cache du navigateur"
    ],
    "correctIndex": 0,
    "explanation": "Sans plugin-svelte enregistré, Vite traite `.svelte` comme du JS et des erreurs d'analyse s'ensuivent.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "Exemple d'élagage de branche morte :\n\n```\n{#if false}\n```\n\nsous-arbre dans un composant — résultat bundler/compilateur :",
    "options": [
      "Toujours expédié",
      "Les branches statiquement fausses peuvent être éliminées de la sortie (avec minifieur)",
      "Une erreur à l'exécution",
      "Un SSR forcé"
    ],
    "correctIndex": 1,
    "explanation": "La connaissance à la compilation + le tree-shaking/la minification suppriment le code de composant inaccessible.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "Configuration minimale Vite+Svelte :\n\n```js\nimport { defineConfig } from 'vite';\nimport { svelte } from '@sveltejs/vite-plugin-svelte';\nexport default defineConfig({ plugins: [svelte()] });\n```\nRetirer `svelte()` du tableau plugins cause :",
    "options": [
      "Uniquement une perte de HMR",
      "Des builds plus rapides, même sortie",
      "Les imports `'.svelte'` échouent à l'analyse/compilation (le plugin fait la compilation)",
      "Seul le routage casse"
    ],
    "correctIndex": 2,
    "explanation": "Le plugin est le pipeline compilation+HMR `.svelte` dans Vite ; l'enregistrement est ce qui l'active.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "TypeScript dans des composants avec Vite ordinaire : la configuration requiert (en dehors du plugin) :",
    "options": [
      "Rien — le plugin vérifie entièrement les types",
      "Webpack",
      "Babel uniquement",
      "Une gestion `sveltePreprocess`/lang=\"ts\" pour la transpilación, plus svelte-check pour une vraie vérification"
    ],
    "correctIndex": 3,
    "explanation": "La transpilación rapide retire les types ; le preprocessing + svelte-check fournissent l'expérience vérifiée.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "Éditer le balisage d'un composant en dev : le HMR devrait :",
    "options": [
      "Échanger à chaud le sous-arbre de ce composant sur place (état préservé lorsque possible)",
      "Recharger la page et perdre tout l'état toujours",
      "Exiger un rebuild",
      "Mettre à jour uniquement le CSS"
    ],
    "correctIndex": 0,
    "explanation": "Les frontières HMR du plugin re-rendent les composants modifiés sans rechargements complets.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "Édition à chaud d'un état partagé `<script module>` : résultat HMR pour les variables de module :",
    "options": [
      "Préservées magiquement",
      "Le module se réévalue — l'état partagé se réinitialise (frontière attendue)",
      "Une erreur de compilation",
      "Des éditions ignorées"
    ],
    "correctIndex": 1,
    "explanation": "L'état au niveau du module vit hors des instances ; échanger le module le réinitialise par construction.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "components"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "Une bibliothèque livrant du source `.svelte` consommée par une application Vite : le prébundling (optimizeDeps) peut requérir :",
    "options": [
      "Rien jamais",
      "Un SSR forcé",
      "Une exclusion afin que le plugin compile ses fichiers plutôt qu'esbuild les prébundle comme du JS",
      "Uniquement une extraction CSS"
    ],
    "correctIndex": 2,
    "explanation": "Esbuild ne peut pas compiler `.svelte` ; les libs livrant du source comptent sur le traitement par le plugin dans le graphe de dépendances.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "performance"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "Du SCSS dans `<style lang=\"scss\">` échoue à compiler en Vite+Svelte : pièce manquante :",
    "options": [
      "Un adaptateur",
      "Un store",
      "La configuration de route",
      "Un câblage de préprocesseur (sveltePreprocess + sass) afin que les transformations de style s'exécutent avant la compilation Svelte"
    ],
    "correctIndex": 3,
    "explanation": "Les langages de style non-CSS requièrent des transformations de préprocesseur avant le compilateur Svelte.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "styling"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "Dans SvelteKit, qui compile les fichiers `.svelte` — le plugin de Kit ou plugin-svelte ?",
    "options": [
      "Kit se stacke sur Vite ; plugin-svelte gère toujours la compilation/HMR des composants en dessous",
      "Kit seul (plugin-svelte inutilisé)",
      "Le navigateur à l'exécution",
      "L'adaptateur"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit est un framework plugin Vite ; la compilation des composants reste le travail de plugin-svelte.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "Différence entre `npm run build` (application avec plugin seul) et build Kit :",
    "options": [
      "Identique",
      "Kit ajoute une sortie routage/SSR/adaptateur au-delà du bundling des composants",
      "Le build avec plugin inclut les adaptateurs",
      "Aucun ne bundle"
    ],
    "correctIndex": 1,
    "explanation": "Le plugin compile les composants ; Kit superpose des étapes de build de framework d'application par-dessus.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "deployment"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "Des types retirés mais des erreurs invisibles en dev jusqu'à la CI : parce que la transpilación Vite :",
    "options": [
      "Vérifie entièrement les types (CI redondante)",
      "Émet du JS avec les types intégrés",
      "Esbuild retire les types sans vérifier — exécutez `svelte-check` en CI/éditeur pour les diagnostics",
      "Échoue sur toute erreur de type"
    ],
    "correctIndex": 2,
    "explanation": "Une transpilación axée vitesse ≠ vérification ; svelte-check est la barrière.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "Audit de configuration : `plugins: [svelte()]` importé mais `vite.config` liste aussi une seconde instance périmée du plugin svelte — résultat probable :",
    "options": [
      "Un HMR plus rapide",
      "Un SSR auto-activé",
      "Rien, toujours inoffensif",
      "Un traitement/conflits dupliqués — gardez un seul enregistrement"
    ],
    "correctIndex": 3,
    "explanation": "Un double enregistrement retraite les fichiers deux fois ; une instance de plugin par pipeline est le contrat.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "Des props typées attrapent cette erreur du parent à la compilation :\n\n```svelte\n<!-- Child: interface Props { count: number; label?: string } -->\n<Child count=\"three\" />\n```",
    "options": [
      "Une erreur svelte-check : string non assignable à number",
      "L'exécution montre 'three'",
      "Une coercition silencieuse vers 3",
      "Un avertissement uniquement en prod"
    ],
    "correctIndex": 0,
    "explanation": "La vérification de props inter-composants est une fonctionnalité des outils de langage — de mauvais types d'attribut échouent avant l'exécution.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "Typage du paramètre de gestionnaire sans annotation :\n\n```svelte\n<button onclick={(e) => save(e.currentTarget.dataset.id)}>x</button>\n```\n`e` est inféré comme :",
    "options": [
      "`any`",
      "`MouseEvent` avec un currentTarget typé (HTMLElement)",
      "`Event` uniquement, dataset inconnu",
      "`undefined`"
    ],
    "correctIndex": 1,
    "explanation": "Le typage par contexte d'attribut infère le type d'événement DOM spécifique et son élément cible.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "events"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "Composant de liste générique :\n\n```svelte\n<script generics=\"T\">\n  let { items }: { items: T[] } = $props();\n</script>\n```\nLe parent passe `string[]` : à l'intérieur, `items[0]` typé :",
    "options": [
      "`any`",
      "Une erreur : les génériques requièrent un paramètre explicite",
      "`string` (inféré de l'utilisation)",
      "`unknown`"
    ],
    "correctIndex": 2,
    "explanation": "`<script generics>` rend le composant polymorphe sur le type d'élément de l'appelant.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "components"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "`svelte-check` en CI échoue mais `npm run build` passe. Explication :",
    "options": [
      "Le build vérifie les types (bug en CI)",
      "La CI est nécessairement mal configurée",
      "Les types affectent le bundle à l'exécution",
      "Vite/esbuild retire les types sans vérifier ; svelte-check est la barrière séparée qui a trouvé de vraies erreurs"
    ],
    "correctIndex": 3,
    "explanation": "Un build vert ≠ type-correct : la transpilación ignore la vérification par conception.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "Typage de prop snippet : `row: Snippet<[Item]>` — appeler\n\n```\n{@render row()}\n```\n\n(sans argument) est :",
    "options": [
      "Une erreur de type : Snippet<[Item]> requiert un argument Item",
      "Correct (undefined passé)",
      "Un avertissement uniquement à l'exécution",
      "Automatiquement rempli avec un Item par défaut"
    ],
    "correctIndex": 0,
    "explanation": "Les types de snippet sont des signatures de fonction ; l'arité/les types sont vérifiés aux sites d'appel de rendu.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "snippets"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "Logique réactive typée à travers les fichiers :\n\n```ts\n// cart.svelte.ts\nexport class Cart { items = $state<Item[]>([]); }\n```\nUn helper `.ts` (non-svelte) important Cart :",
    "options": [
      "Perd les runes (le fichier Cart s'en charge)",
      "Fonctionne — les runes vivent dans la définition `.svelte.ts` ; les importateurs utilisent simplement la classe typée",
      "Doit aussi être `.svelte.ts` pour importer",
      "Les types sont effacés à la frontière"
    ],
    "correctIndex": 1,
    "explanation": "Seuls les fichiers déclarant des runes requièrent l'extension ; les consommateurs importent des modules typés normalement.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "runes"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "Un JSON d'API non fiable assigné à un `$state<Item[]>` typé sans gardes est :",
    "options": [
      "Sûr (les types valident l'exécution)",
      "Vérifié par svelte-check à l'exécution",
      "Dangereux — les types s'effacent ; validez/assainissez les données externes à l'exécution indépendamment des annotations",
      "Impossible à assigner"
    ],
    "correctIndex": 2,
    "explanation": "TS n'est qu'à la compilation : les données de frontière requièrent une validation à l'exécution.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "Prop requise contre optionnelle dans une interface : `label?: string` le parent l'omet — l'enfant\n\n```\nlet { label = 'Save' }\n```\n\nobtient :",
    "options": [
      "Une erreur de type chez l'enfant",
      "`undefined` stringifié",
      "Les deux",
      "'Save' (le défaut remplit undefined)"
    ],
    "correctIndex": 3,
    "explanation": "Les props optionnelles + les défauts de déstructuration se composent en replis sûrs.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "L'éditeur montre un soulignement dans l'expression de template `{user.name}` où `user: User | undefined` : signification :",
    "options": [
      "Les vérifications strictes de null signalent un undefined possible — protégez ou chaînez optionnellement",
      "Un crash à l'exécution imminent",
      "Un problème CSS",
      "Ignorer — les templates ne sont pas vérifiés"
    ],
    "correctIndex": 0,
    "explanation": "Les expressions de template sont aussi vérifiées par les types ; les diagnostics strict-null attrapent les lectures optionnelles non protégées.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "template-syntax"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "Sûreté de signature de prop callback :\n\n```svelte\n<!-- Child Props: onsave: (id: number) => void -->\n<!-- Parent: onsave={(id) => select(id)} where select expects string -->\n```",
    "options": [
      "Correct — les callbacks ne sont pas vérifiés",
      "Une erreur de type chez le parent : inadéquation paramètre/retour du gestionnaire par rapport à la signature déclarée",
      "Une coercition à l'exécution number→string",
      "Un avertissement automatiquement supprimé"
    ],
    "correctIndex": 1,
    "explanation": "Les types de props fonction sont vérifiés de manière contravariante aux sites d'utilisation par les outils de langage.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "Configuration de test de composant :\n\n```js\nimport { render, screen } from '@testing-library/svelte';\nimport Counter from './Counter.svelte';\ntest('increments', async () => {\n  render(Counter);\n  await userEvent.click(screen.getByRole('button', { name: /increment/i }));\n  expect(screen.getByText('1')).toBeInTheDocument();\n});\n```\nCe test requiert dans la configuration Vitest :",
    "options": [
      "Rien (Vitest analyse .svelte)",
      "Un exécuteur Cypress",
      "Un environnement jsdom + le plugin Vite svelte pour compiler les imports",
      "Un serveur en marche"
    ],
    "correctIndex": 2,
    "explanation": "Les tests compilent à travers Vite : plugin-svelte + un environnement DOM (jsdom) rendent le rendu de composant possible.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "Choix de requête pour un champ email étiqueté : le plus centré utilisateur est :",
    "options": [
      "`container.querySelector('input[name=email]')`",
      "`getByTestId('email-input')` requis",
      "`getByPlaceholderText` uniquement",
      "`screen.getByLabelText(/email/i)` — vérifie aussi le nom accessible"
    ],
    "correctIndex": 3,
    "explanation": "Les requêtes par label traversent l'arbre d'accessibilité — le test échoue exactement lorsque les utilisateurs TA peineraient.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "```\ngetByRole('button', { name: 'Save' })\n```\n\néchoue alors qu'un `<button>Save</button>` existe. Cause probable :",
    "options": [
      "Le nom accessible n'est pas 'Save' (par ex. aria-label écrase, texte masqué imbriqué, ou mauvais élément rendu)",
      "Les requêtes par rôle ne correspondent pas aux boutons texte",
      "Testing Library interdit les requêtes par rôle",
      "Le bouton requiert un data-testid"
    ],
    "correctIndex": 0,
    "explanation": "Le calcul du nom suit les règles accName : aria-label l'emporte, les sous-arbres masqués sont exclus — déboguez le nom accessible, pas la balise.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "Fidélité de simulation de frappe : `userEvent.type(input, 'Ada')` contre `fireEvent.input(...)` — le premier exerce aussi :",
    "options": [
      "Rien de plus",
      "Le focus, le séquencement keydown/keypress/input et la sélection — plus proche des vrais bugs de frappe",
      "Un aller-retour serveur",
      "Le SSR"
    ],
    "correctIndex": 1,
    "explanation": "User-event modélise le pipeline d'entrée complet, attrapant des bugs de gestionnaires que les envois d'événements isolés manquent.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "Échec d'isolation de test : le second test trouve le Counter du premier test toujours dans le DOM. Correction :",
    "options": [
      "Augmenter le timeout",
      "Réordonner les tests",
      "Activer le nettoyage automatique / appeler cleanup() (démonter) entre les tests",
      "Utiliser des snapshots"
    ],
    "correctIndex": 2,
    "explanation": "Les composants rendus persistent dans jsdom sauf démontage — le nettoyage restaure l'isolation.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "Tester unitairement une fonction load (sans serveur) :\n\n```js\nconst data = await load({ params: { id: '1' }, fetch: mockFetch, parent: async () => ({}), url: new URL('http://x/items/1') });\n```",
    "options": [
      "Impossible sans serveur de dev",
      "Doit d'abord rendre la page",
      "Requiert uniquement de l'e2e",
      "Fonctionne — simulez le fetch/parent de l'événement et assertez données/erreurs"
    ],
    "correctIndex": 3,
    "explanation": "Les loads sont des fonctions async plutôt pures de leur événement : les simuler les rend testables unitairement.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "E2E (Playwright) contre test de composant jsdom pour des bugs de flash d'hydratation :",
    "options": [
      "Un e2e navigateur réel — les réalités d'hydratation/réseau/mise en page que jsdom ne peut pas modéliser",
      "jsdom attrape mieux les flashs de mise en page",
      "Les deux identiques",
      "Les snapshots attrapent les flashs"
    ],
    "correctIndex": 0,
    "explanation": "Le comportement de paint/hydratation en moins d'une seconde requiert un vrai moteur de navigateur.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "server-side-rendering"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "Une suite uniquement snapshot pour un assistant passe alors que les étapes sont cassées. Raison :",
    "options": [
      "Les snapshots exécutent la logique",
      "Les snapshots figent la forme du balisage, pas le comportement — les assertions d'interaction manquent",
      "L'assistant ne peut pas être testé",
      "Uniquement une limitation jsdom"
    ],
    "correctIndex": 1,
    "explanation": "Figer la forme sans requêtes comportementales laisse des flux cassés rendre des cadavres d'apparence familière.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "Flake d'assertion de mise à jour asynchrone (`findBy` contre `getBy`) : après le clic, le résultat arrive via fetch. Style de requête correct :",
    "options": [
      "`getByText` immédiatement (synchrone)",
      "Un sommeil setTimeout 2000",
      "`await screen.findByText(...)` attend l'apparition asynchrone",
      "Réessayer render manuellement"
    ],
    "correctIndex": 2,
    "explanation": "Les requêtes async `findBy*` réessaient jusqu'au timeout — le motif non flake pour l'UI asynchrone.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "Régression a11y attrapée par les tests : un bouton icône seule sans label échoue à `getByRole('button', {name})`. Correction dans le composant :",
    "options": [
      "Ajouter un data-testid",
      "Envelopper dans un div avec uniquement un attribut title",
      "Changer le rôle en link",
      "Ajouter un `aria-label` (nom accessible) au bouton icône"
    ],
    "correctIndex": 3,
    "explanation": "Les requêtes rôle+nom imposent un nommage accessible — le test fait une revue a11y gratuitement.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "Déboguer un dérivé périmé en dev : l'outil côté code le plus rapide est :",
    "options": [
      "Ajouter temporairement `$inspect(derivedValue)` (automatiquement retiré en prod) pour journaliser ses changements",
      "Commenter la moitié de l'application",
      "Reconstruire la prod à répétition",
      "Ajouter des globaux window"
    ],
    "correctIndex": 0,
    "explanation": "`$inspect` trace les valeurs réactives dans le temps en dev et disparaît de la sortie de production.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "runes"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "L'extension Devtools ne montre rien pour un build de production parce que :",
    "options": [
      "L'extension est cassée",
      "L'instrumentation (arbre de composants/hooks d'état) est réservée aux builds dev ; la prod la retire",
      "Le navigateur bloque la prod",
      "Le code d'application s'y oppose par composant"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks d'inspection ne sont expédiés que dans la sortie du compilateur dev — par conception, pour la taille et la sûreté.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "Éditer en direct une valeur dans Devtools montre un rendu correct, mais le vrai flux reste cassé. Étape suivante :",
    "options": [
      "Expédier des instructions d'édition manuelle aux utilisateurs",
      "Désactiver Devtools",
      "Tracer quel gestionnaire/chemin de code devrait produire cette valeur et le corriger là",
      "Geler l'état en prod"
    ],
    "correctIndex": 2,
    "explanation": "Les éditions manuelles testent des hypothèses (« X se rendrait-il ? »), pas le chemin de production — corrigez le producteur.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "Un overlay de mismatch d'hydratation en dev pointe un `<span>` avec un texte différent serveur contre client. Inspectez pour :",
    "options": [
      "La spécificité CSS",
      "Un adaptateur manquant",
      "La taille du bundle",
      "Un rendu non déterministe (Date.now/random/locale) différant entre les passages"
    ],
    "correctIndex": 3,
    "explanation": "L'overlay diffère les nœuds d'hydratation — trouvez le premier texte/attribut divergent et sa source non déterministe.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "server-side-rendering"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "```\n{@debug draft, saved}\n```\n\nlaissé dans un composant : impact sur le bundle de production :",
    "options": [
      "Retiré par le compilateur en prod (aide réservée au dev) — mais retirez-le par habitude quoi qu'il arrive",
      "Journalise des données utilisateur dans la console en prod",
      "Casse le SSR",
      "Double le bundle"
    ],
    "correctIndex": 0,
    "explanation": "Les balises debug sont retirées en dev-strip ; les console.logs ordinaires non — sachez quel helper vous utilisez.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "template-syntax"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "Chasse à la boucle d'effets : un effet se réexécute sans clics. Trace efficace :",
    "options": [
      "Deviner les dépendances",
      "`console.trace` dans l'effet + surveillance d'état Devtools pour voir quelle écriture le redéclenche",
      "Désactiver globalement les effets",
      "Ajouter des sleeps"
    ],
    "correctIndex": 1,
    "explanation": "Les traces de pile révèlent la chaîne d'écritures déclenchante qui a salé l'ensemble de lectures de l'effet.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "Le terminal dev de Kit montre les timings de load par requête. Les données d'une page ne se sont pas mises à jour après mutation — vérifiez-y si :",
    "options": [
      "Les polices",
      "L'ordre CSS",
      "Le load s'est réexécuté ou a été servi depuis le cache/ l'invalidation a manqué",
      "Les formats d'image"
    ],
    "correctIndex": 2,
    "explanation": "La journalisation requête/load répond instantanément à « a-t-il refetché ? » plutôt que de deviner l'invalidation.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "load-functions"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "Un `console.log` épars expédié en prod fuit des valeurs de formulaire. Paire de prévention :",
    "options": [
      "Devtools le résout",
      "Le stripping SSR",
      "Le minifieur retire les logs (pas de manière fiable)",
      "Une règle de lint contre console + une revue de code ; `$inspect`/`{@debug}` se retirent automatiquement mais pas console.*"
    ],
    "correctIndex": 3,
    "explanation": "Connaissez la frontière de retrait : les helpers de débogage Svelte disparaissent en prod, les instructions console brutes restent.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "Le panneau Performance montre de longues tâches pendant la frappe d'un filtre de liste, Devtools montre un état correct. Séparation du diagnostic :",
    "options": [
      "Bug de coût (travail de reflow/rendu) — territoire profilage/thrash de mise en page, distinct de la causalité",
      "Bug d'état (Devtools montrerait du périmé)",
      "Bug du compilateur",
      "Bug d'adaptateur"
    ],
    "correctIndex": 0,
    "explanation": "Correct-mais-lent ≠ incorrect : les traces séparent la causalité des mises à jour du coût par trame.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "Avant de déposer un mystère « l'effet s'exécute deux fois », la double-vérification en mode dev est :",
    "options": [
      "Supposer un bug du framework",
      "Vérifier les exécutions réelles avec des compteurs/logs en dev (les attentes de double-invocation style StrictMode diffèrent ; les effets dev Svelte suivent la sémantique de montage)",
      "Désactiver les avertissements",
      "Mettre à jour aveuglément"
    ],
    "correctIndex": 1,
    "explanation": "Mesurez d'abord : les compteurs distinguent les vraies doubles exécutions des artefacts de journalisation/HMR avant d'accuser l'exécution.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "Une carte cliquable implémentée comme `<div onclick>` attire un avertissement a11y + une impasse clavier. Conversion correcte :",
    "options": [
      "Ajouter uniquement tabindex",
      "Ajouter un attribut title",
      "Utiliser la sémantique `<button>`/`<a>` (ou un motif widget ARIA complet avec gestion clavier) — les éléments natifs portent le contrat",
      "Supprimer l'avertissement"
    ],
    "correctIndex": 2,
    "explanation": "Les éléments interactifs natifs fournissent focus/activation/rôle ; un div doit tout recréer (mieux vaut souvent changer d'élément).",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "Un bouton de suppression à icône seule requiert un nom de lecteur d'écran. Balisage correct minimal :",
    "options": [
      "`<button><svg…/></button>` (l'icône est assez descriptive)",
      "`<button title=\"Delete\">` seul suffit partout",
      "Un texte alt sur le bouton",
      "`<button aria-label=\"Delete item\"><svg aria-hidden=\"true\">…</button>`"
    ],
    "correctIndex": 3,
    "explanation": "Les contrôles à icône seule requièrent des noms accessibles explicites ; les SVG décoratifs sont masqués aux TA.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "Les résultats de recherche se mettent à jour de manière asynchrone ; les utilisateurs de lecteurs d'écran n'entendent rien. Correction :",
    "options": [
      "Envelopper le nombre/la liste des résultats dans une région `aria-live=\"polite\"` annonçant les changements sans vol de focus",
      "Déplacer le focus vers les résultats à chaque frappe",
      "Augmenter la taille de police",
      "Rafraîchir automatiquement la page"
    ],
    "correctIndex": 0,
    "explanation": "Les régions live annoncent les changements dynamiques tandis que le focus clavier reste dans le champ de recherche.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "Association d'erreur de champ :\n\n```svelte\n<input id=\"email\" aria-invalid={!!error} aria-describedby={error ? 'email-err' : undefined}>\n{#if error}<p id=\"email-err\">{error}</p>{/if}\n```",
    "options": [
      "Une erreur par couleur seule (bordure rouge) suffit",
      "Ce motif : describedby+invalid lie le message au champ pour les TA",
      "Le placeholder montre l'erreur",
      "Un popup Alert()"
    ],
    "correctIndex": 1,
    "explanation": "L'association programmatique des erreurs rend la validation perceptible au-delà de la couleur.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "Bug de flux de focus de modale : elle s'ouvre mais Tab s'échappe vers la page d'arrière-plan. Motif requis :",
    "options": [
      "`position:fixed` suffit",
      "Autofocus sur le bouton de fermeture uniquement",
      "Focus dans le dialogue à l'ouverture, piège Tab à l'intérieur, restauration du focus au déclencheur à la fermeture, Échap ferme",
      "Un arrière-plan inerte est une garniture optionnelle"
    ],
    "correctIndex": 2,
    "explanation": "Le contrat clavier du dialogue : focus d'entrée, confinement, restauration — un overlay visuel seul ne le fournit pas.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "component-composition"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "`outline: none` réinitialisation globale sans remplacement : les utilisateurs clavier perdent :",
    "options": [
      "Rien (souris non affectée)",
      "L'ordre de Tab lui-même",
      "Les gestionnaires de clic",
      "La visibilité de la position du focus — la navigation devient aveugle"
    ],
    "correctIndex": 3,
    "explanation": "La visibilité du focus est le curseur clavier ; retirer les outlines exige un remplacement stylé (`:focus-visible`).",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "styling"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "Un tiroir fly-in déclenche des plaintes vestibulaires. Respecter `prefers-reduced-motion` signifie :",
    "options": [
      "Sous la media query, échanger le fly spatial contre des transitions instantanées/à fondu seul",
      "Désactiver tout le CSS",
      "Retirer le tiroir",
      "Augmenter la durée"
    ],
    "correctIndex": 0,
    "explanation": "Les utilisateurs reduced-motion obtiennent des transitions non spatiales ou instantanées au lieu d'animations de trajet.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "transitions"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "Gain de l'association de label :\n\n```svelte\n<label for=\"pw\">Password</label><input id=\"pw\" type=\"password\">\n```\nCliquer le texte du label :",
    "options": [
      "Ne fait rien de spécial",
      "Focus le champ password (et le nomme pour les TA)",
      "Soumet le formulaire",
      "Lève une erreur : for est hérité"
    ],
    "correctIndex": 1,
    "explanation": "L'appariement `for`/`id` donne gratuitement un nommage accessible + un focus au clic du label.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "Curseur construit à partir de divs : minimum clavier selon le motif slider ARIA :",
    "options": [
      "Uniquement un glissement à la souris",
      "Tab uniquement, pas de flèches",
      "Focusable (tabindex=0), les flèches ajustent la valeur, sémantique Left/Right/Home/End avec aria-valuenow/min/max",
      "Un texte placeholder"
    ],
    "correctIndex": 2,
    "explanation": "Les widgets personnalisés doivent implémenter le modèle d'interaction clavier complet de leur rôle.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "Un avertissement a11y du compilateur sur un `<img>` sans alt pendant le build — traitez-le comme :",
    "options": [
      "Cosmétique ; expédiez",
      "Ajouter title à la place",
      "Supprimer svelte-check",
      "Corriger : un alt significatif ou `alt=\"\"` pour les images décoratives (sinon les lecteurs d'écran lisent le nom de fichier)"
    ],
    "correctIndex": 3,
    "explanation": "Le texte alt est le nom accessible de l'image ; les images décoratives ont explicitement un alt vide pour rester silencieuses.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "Filtrer une table de 10k lignes en tapant : seules les mises à jour DOM des lignes correspondantes — mécanisme :",
    "options": [
      "Des effets granulaires : seules les lignes lisant le filtre/les données modifiés se réexécutent/patchent",
      "Une réécriture innerHTML de toute la table",
      "Un aller-retour serveur par frappe requis",
      "Un filtrage CSS :has"
    ],
    "correctIndex": 0,
    "explanation": "Les mises à jour scopées par signaux évitent de différ tout l'arbre à chaque frappe — le dividende perf central.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "Un panneau d'analytique masqué avec des timers continue de brûler du CPU sous display:none. Mieux : le détruire avec `{#if}` lorsqu'il est masqué — compromis accepté :",
    "options": [
      "Aucun — les timers se mettent en pause sous le masquage CSS",
      "L'état se réinitialise à la réouverture ; gagne des effets/timers libérés pendant le masquage",
      "Le focus est gardé automatiquement",
      "Toujours plus lent"
    ],
    "correctIndex": 1,
    "explanation": "Monté-masqué exécute toujours les effets ; la destruction libère les ressources au prix de recréer l'état.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "Layout thrash dans un `$effect` :\n\n```svelte\n$effect(() => { const h = el.offsetHeight; el.style.height = h + extra + 'px'; });\n```\nMotif de correction :",
    "options": [
      "Ajouter plus de lectures",
      "Envelopper dans setTimeout",
      "Regrouper toutes les lectures de mise en page d'abord, puis les écritures (ou observer via ResizeObserver/transformations)",
      "Désactiver les effets"
    ],
    "correctIndex": 2,
    "explanation": "Un lecture→écriture entrelacé force un reflow synchrone par cycle ; séparer les phases élimine le thrash.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "effect-runes"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "Réordonnancement d'une liste avec clé de 200 éléments avec entrées : les clés vous épargnent :",
    "options": [
      "Le travail de style",
      "La vérification de types",
      "Le SSR",
      "Un patching réparé-par-position qui déplace focus/état des entrées et touche chaque ligne"
    ],
    "correctIndex": 3,
    "explanation": "Les déplacements par identité minimisent les écritures DOM et préservent focus/état par ligne pendant les réordonnancements.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "loops"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "Audit de chunk de route : un JS initial énorme malgré une petite page. Cause probable :",
    "options": [
      "Une lib lourde importée en gros (import par défaut) vaincant le tree-shaking sur le chunk de route initial",
      "Le CSS scopé",
      "La taille de l'exécution Svelte",
      "Le pré-rendu"
    ],
    "correctIndex": 0,
    "explanation": "La forme d'import + les drapeaux sideEffects déterminent ce qui est expédié ; les imports ESM nommés se secouent mieux.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "Un graphique hors écran dérivé d'un état partagé se recalcule à chaque tick alors qu'il est invisible. Optimisation du dérivé paresseux :",
    "options": [
      "Rien — les dérivés sont eager",
      "Le dérivé ne calcule que lorsqu'un lecteur visible le tire ; les panneaux masqués coûtent ~0",
      "Convertir en store (eager)",
      "Sonder à la place"
    ],
    "correctIndex": 1,
    "explanation": "L'évaluation par tirage : l'invalidation est des drapeaux bon marché jusqu'à ce que quelqu'un lise.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "derived-runes"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "Animer la width sur une carte grandissante (cible 60fps) saccade ; passer à une échelle transform :",
    "options": [
      "Change la sémantique à tort",
      "Requiert des clés",
      "Déplace l'animation vers le compositeur (aucune mise en page par trame) — plus fluide",
      "Désactive les transitions"
    ],
    "correctIndex": 2,
    "explanation": "Les transformations/opacité se composent sans reflow ; les propriétés de mise en page reflowent chaque trame.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "transitions"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "Un hover-preload sur chaque lien de navigation déclenche des dizaines de fetch de load sur un méga-menu. Réglage :",
    "options": [
      "Preload viewport partout",
      "Désactiver le routage",
      "Inliner toutes les données dans le HTML",
      "Restreindre les liens stratégiques au preload hover/tap ; garder les routes riches en données off/hover"
    ],
    "correctIndex": 3,
    "explanation": "La stratégie de preload est un budget par lien : spéculation là où ça paie, retenue là où les données sont coûteuses.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "Un panneau d'éditeur vidéo doit retenir la tête de lecture lors d'un aller-retour d'onglet : le choix correct en performance est :",
    "options": [
      "Garder monté + mettre ses effets en pause lorsqu'il est masqué (visibilité CSS) — le coût de recréation/la perte d'état l'emportent sur le coût au repos",
      "`{#if}` détruire (recréation peu coûteuse)",
      "Le pré-rendre",
      "Le déplacer côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Les sous-arbres coûteux/avec état justifient un monté-masqué avec pause des effets plutôt que destruction/recréation.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "Le bundle a grossi après l'ajout d'une bibliothèque de graphiques utilisée uniquement dans les réglages (route rare) : correction via :",
    "options": [
      "Un serveur plus gros",
      "Un code-splitting au niveau route/un import dynamique afin que le chunk graphique ne se charge que sur la route des réglages",
      "Un inlining dans le CSS",
      "La désactivation du tree-shaking"
    ],
    "correctIndex": 1,
    "explanation": "Les chunks par route/dynamiques gardent le poids des routes rares hors du chemin initial.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "Configuration de déploiement de site de documentation statique :\n\n```js\n// svelte.config.js\nimport adapter from '@sveltejs/adapter-static';\nexport default { kit: { adapter: adapter() } };\n```\nAvec toutes les routes pré-rendables, la sortie est :",
    "options": [
      "Un bundle serveur Node",
      "Des fonctions edge",
      "Du HTML/assets statiques servables par tout hébergeur statique/CDN",
      "Rien avant l'ajout d'adapter-node"
    ],
    "correctIndex": 2,
    "explanation": "adapter-static émet un arbre de fichiers pour un hébergement statique lorsque chaque route peut être cuite au build.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "Le build échoue en exigeant des routes pré-rendables après le passage à adapter-static. Cause : une route utilise :",
    "options": [
      "Du CSS scopé",
      "Des snippets",
      "Des blocs each avec clé",
      "Des données de session/load serveur par requête qui ne peuvent pas être cuites statiquement"
    ],
    "correctIndex": 3,
    "explanation": "La sortie statique est au moment du build : les données serveur dépendantes de la requête doivent passer à un fetch côté client ou à un adaptateur serveur.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "Répétition de déploiement VM Node :\n\n```bash\nnpm run build\nnode build\n```\nAvec adapter-node, le serveur écoute sur :",
    "options": [
      "L'env `PORT` (3000 par défaut) / `HOST` (0.0.0.0 par défaut) selon l'attente de sortie du build",
      "Le port 5173 (dev)",
      "Aucun port — statique uniquement",
      "443 forcé"
    ],
    "correctIndex": 0,
    "explanation": "Les serveurs adapter-node honorent les env PORT/HOST à l'exécution, prêts pour les gestionnaires de processus/conteneurs.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "Un secret a fui dans le bundle navigateur via `$lib/config` important une variable d'env privée. Placement correct :",
    "options": [
      "Renommer la variable pour avoir l'air secret",
      "Un module réservé au serveur (`*.server.js` / `$env/dynamic/private`) ; le client ne reçoit que des valeurs préfixées `PUBLIC_`",
      "Encoder en base64 dans le code client",
      "Masquer dans des variables CSS"
    ],
    "correctIndex": 1,
    "explanation": "Tout ce qui est importé côté client est expédié aux navigateurs ; l'env privé/les modules serveur sont la frontière du secret.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "Un site-projet sous `https://user.github.io/my-game/` : le `paths.base` de Kit devrait être :",
    "options": [
      "`''` toujours",
      "`'https://…'` URL complète",
      "`'/my-game'` afin que liens/assets se résolvent sous le sous-chemin",
      "Ignoré par les adaptateurs"
    ],
    "correctIndex": 2,
    "explanation": "Le préfixage du chemin de base fait fonctionner routage/assets lorsque l'application n'est pas à la racine du domaine.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "`adapter-auto` sur un hôte CI inconnu avertit au lieu de déployer parce que :",
    "options": [
      "Il est cassé",
      "Node est manquant",
      "Le pré-rendu est requis",
      "Aucune plateforme détectée → la sortie de repli n'est pas un vrai déploiement ; choisissez un adaptateur explicite"
    ],
    "correctIndex": 3,
    "explanation": "La détection automatique couvre les plateformes connues ; ailleurs un choix explicite d'adaptateur est requis pour la reproductibilité.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "Clé d'analytique publique requise dans le navigateur, mot de passe BD uniquement côté serveur. Séparation d'env :",
    "options": [
      "`PUBLIC_ANALYTICS_KEY` via dynamic/public pour le client ; mot de passe BD dans dynamic/private réservé au serveur",
      "Les deux dans `.env` utilisés partout",
      "Intégrer les deux dans le bundle client",
      "Des paramètres de requête"
    ],
    "correctIndex": 0,
    "explanation": "Le préfixe PUBLIC_ est la décision explicite de publication ; tout le reste reste réservé au serveur.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "Une vérification de déploiement que `npm run dev` ne peut pas vous donner :",
    "options": [
      "La vitesse HMR",
      "`npm run build` avec le vrai adaptateur + servir sa sortie (les problèmes prerender/SSR/env surgissent)",
      "Les couleurs du thème",
      "Les avertissements de lint"
    ],
    "correctIndex": 1,
    "explanation": "Seul le build de l'adaptateur répète les formes de sortie de production et leurs modes d'échec.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "Marketing statique mixte + app SSR sur une même mise en page de chemin de domaine : la configuration Kit typique utilise :",
    "options": [
      "Deux frameworks séparés",
      "Du CSR pour tout",
      "Des options de page prerender/ssr par route avec l'adaptateur de plateforme servant à la fois la sortie statique et dynamique",
      "Aucun adaptateur"
    ],
    "correctIndex": 2,
    "explanation": "Les options de page mélangent des routes cuites et à l'exécution sous un même adaptateur/déploiement.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "Un load `+page.server.js` existe mais l'équipe choisit adapter-static. Conséquence :",
    "options": [
      "Fonctionne via un repli client automatiquement",
      "Le secret fuit dans les fichiers statiques",
      "Le routage est désactivé",
      "Le build/pré-rendu échoue pour cette route (le code serveur n'a pas d'exécution) — déplacez les données côté client via un fetch sans endpoint ou choisissez un adaptateur serveur"
    ],
    "correctIndex": 3,
    "explanation": "Les loads serveur requièrent un serveur ; les adaptateurs statiques n'en ont aucun — l'architecture doit correspondre aux capacités de l'adaptateur.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  }
];
