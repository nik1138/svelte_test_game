// Svelte questions (fr), from the standalone question bank.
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
    "question": "Quelle rune marque une prop comme liable (bindable) en mode runes ?",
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
    "explanation": "bind:value maintient la valeur du champ et une variable synchronisées. Les liaisons exigent une variable inscriptible, et non une expression constante.",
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
    "explanation": "Svelte porte les styles en ajoutant une classe générée aux éléments correspondants du composant. Les sélecteurs inutilisés sont supprimés.",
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
    "question": "Que rend le paragraphe ?\n<script>\n  let name = $state(\"Ada\");\n</script>\n<p>Hello {name}!</p>",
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
    "question": "Qu'est-ce qui est affiché dans le paragraphe ?\n<script>\n  let n = $state(3);\n  let double = $derived(n * 2);\n</script>\n<p>{double}</p>",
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
    "question": "Que ce composant journalise-t-il au montage ?\n<script>\n  let count = $state(0);\n  $effect(() => console.log(count));\n</script>",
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
    "question": "Qu'est-ce que ce composant hérité rend ?\n<script>\n  let n = 2;\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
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
    "question": "Que se passe-t-il lorsque ce composant est compilé ?\n<script>\n  let n = $state(1);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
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
    "question": "Que Child rend-il lorsqu'il est utilisé comme <Child title=\"News\" /> ?\n<!-- Child.svelte -->\n<script>\n  let { title } = $props();\n</script>\n<h1>{title}</h1>",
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
    "question": "Quelle valeur reste initialement dans le champ ?\n<!-- Field.svelte -->\n<script>\n  let { value = $bindable(\"hi\") } = $props();\n</script>\n<input bind:value />",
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
    "question": "Quel est le paragraphe après un clic sur le bouton ?\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Add</button>\n<p>{count}</p>",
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
    "question": "Combien de fois le gestionnaire s'exécute-t-il après deux clics ?\n<script>\n  let n = $state(0);\n</script>\n<button on:click|once={() => n++}>Go</button>",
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
    "question": "Que se passe-t-il à la soumission du formulaire ?\n<script>\n  let sent = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); sent = true; }}>\n  <button>Send</button>\n</form>\n<p>{sent}</p>",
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
    "question": "Qu'apparaît-il dans le paragraphe après avoir tapé hi ?\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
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
    "question": "Qu'est-ce qui est assigné à el après le montage ?\n<script>\n  let el;\n</script>\n<input bind:this={el} />",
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
    "question": "Qu'est-ce que ceci rend initialement ?\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}",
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
    "question": "Quel texte est rendu lorsque level vaut 2 ?\n<script>\n  let level = $state(2);\n</script>\n{#if level === 1}<p>Low</p>{:else if level === 2}<p>Mid</p>{:else}<p>High</p>{/if}",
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
    "question": "Que produit ce bloc each ?\n<script>\n  let items = [\"a\", \"b\"];\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}",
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
    "question": "Qu'est-ce que ce balisage garantit ?\n<script>\n  let users = $state([{ id: 1, name: \"A\" }]);\n</script>\n{#each users as user (user.id)}\n  <p>{user.name}</p>\n{/each}",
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
    "question": "Qu'est-ce qui est rendu pour un tableau vide ?\n{#each [] as x}\n  <p>{x}</p>\n{:else}\n  <p>Empty</p>\n{/each}",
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
    "question": "Que <Card /> rend-il avec ce composant hérité ?\n<!-- Card.svelte -->\n<div><slot>Default</slot></div>",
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
    "question": "Que ce snippet rend-il ?\n{#snippet greeting(name)}\n  <p>Hi {name}</p>\n{/snippet}\n{@render greeting(\"Ada\")}",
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
    "question": "Que <Child><p>Hi</p></Child> rend-il ?\n<!-- Child.svelte -->\n<script>\n  let { children } = $props();\n</script>\n<section>{@render children()}</section>",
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
    "question": "Quels éléments reçoivent la règle rouge ?\n<p class=\"red\">Text</p>\n<style>\n  .red { color: red; }\n</style>",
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
    "question": "Quel est l'effet de ce bloc style ?\n<style>\n  :global(.danger) { color: red; }\n</style>",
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
    "question": "Quelle liste de classes le bouton a-t-il lorsque active est true ?\n<script>\n  let active = $state(true);\n</script>\n<button class=\"btn\" class:active={active}>Go</button>",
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
    "question": "Qu'est-ce que {@html} insère ?\n<script>\n  let markup = \"<b>Hi</b>\";\n</script>\n{@html markup}",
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
    "question": "Quels nombres sont rendus ?\n{#each [1, 2] as n}\n  {@const square = n * n}\n  <p>{square}</p>\n{/each}",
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
    "question": "Qu'affiche le paragraphe initialement ?\n<script>\n  import { writable } from \"svelte/store\";\n  const count = writable(0);\n</script>\n<p>{$count}</p>",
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
    "question": "Que contient ce store dérivé après que count devient 3 ?\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(1);\n  const double = derived(count, (v) => v * 2);\n</script>",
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
    "question": "Qu'est-ce qui est affiché dans le paragraphe ?\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"key\", 42);\n  const value = getContext(\"key\");\n</script>\n<p>{value}</p>",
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
    "question": "Quand le log a-t-il lieu ?\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>",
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
    "question": "Que fait cette action au montage ?\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />",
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
    "question": "Que se passe-t-il lorsque visible devient false ?\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n{#if visible}<div transition:fade>Hi</div>{/if}",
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
    "question": "Pourquoi ce balisage doit-il se trouver dans un bloc each avec clés ?\n{#each items as item (item.id)}\n  <div animate:flip>{item.name}</div>\n{/each}",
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
    "question": "Qu'est-ce que cet élément écoute ?\n<script>\n  function onKey(e) { console.log(e.key); }\n</script>\n<svelte:window onkeydown={onKey} />",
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
    "question": "Quelle prop Child reçoit-il ?\n<!-- Parent.svelte -->\n<Child {...{ title: \"Hi\" }} />",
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
    "question": "Que se passe-t-il après le clic sur le bouton ?\n<script>\n  let obj = $state.raw({ n: 0 });\n</script>\n<button onclick={() => obj.n++}>{obj.n}</button>",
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
    "question": "Quelle est la valeur de total ?\n<script>\n  let items = [1, 2, 3];\n  let total = $derived.by(() => items.reduce((a, b) => a + b, 0));\n</script>\n<p>{total}</p>",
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
    "question": "Quand cet effet journalise-t-il ?\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(n));\n</script>",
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
    "question": "Quelle est la valeur de choice après avoir sélectionné le deuxième bouton radio ?\n<script>\n  let choice = $state(\"a\");\n</script>\n<input type=\"radio\" bind:group={choice} value=\"a\" />\n<input type=\"radio\" bind:group={choice} value=\"b\" />",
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
    "question": "Quel style en ligne le paragraphe reçoit-il ?\n<script>\n  let color = $state(\"red\");\n</script>\n<p style:color={color}>Text</p>",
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
    "question": "Que se passe-t-il avec ce bloc each avec clés ?\n{#each [1, 1] as n (n)}\n  <p>{n}</p>\n{/each}",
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
    "question": "Où ce balisage se retrouve-t-il ?\n<svelte:head>\n  <title>Page</title>\n</svelte:head>",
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
    "question": "Qu'est-ce qui est affiché pendant que la promesse est en attente ?\n<script>\n  let promise = new Promise((r) => setTimeout(() => r(\"done\"), 100));\n</script>\n{#await promise}\n  <p>Loading</p>\n{:then value}\n  <p>{value}</p>\n{/await}",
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
    "question": "Que ce composant journalise-t-il à la destruction ?\n<script>\n  import { onDestroy } from \"svelte\";\n  onDestroy(() => console.log(\"bye\"));\n</script>",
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
    "question": "Quelle valeur est disponible comme data.id ?\nFile: +page.js at src/routes/user/[id]\nexport const load = ({ params }) => ({ id: params.id });\nURL: /user/42",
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
    "question": "Quelle fonction traite un POST de formulaire dans ce module ?\nFile: +page.server.js\nexport const actions = {\n  default: async ({ request }) => ({ ok: true })\n};",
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
    "question": "Que génère cet appel à compile ?\nimport { compile } from \"svelte/compiler\";\nconst out = compile(source, { generate: \"server\" });",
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
    "question": "Quelle bibliothèque rend ce composant dans un test ?\nimport { render } from \"@testing-library/svelte\";\nimport App from \"./App.svelte\";\nconst result = render(App);",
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
    "question": "Quel avertissement Svelte émet-il ?\n<script>\n  function go() { console.log(\"go\"); }\n</script>\n<div onclick={go}>Click</div>",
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
    "question": "Quelle option est sélectionnée initialement ?\n<script>\n  let value = $state(\"b\");\n</script>\n<select bind:value>\n  <option value=\"a\">A</option>\n  <option value=\"b\">B</option>\n</select>",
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
    "question": "Quelle extension de fichier sert à identifier un composant Svelte ?",
    "options": [
      ".svelte",
      ".svlt",
      ".component",
      ".html"
    ],
    "correctIndex": 0,
    "explanation": "Les composants Svelte s'écrivent dans des fichiers .svelte combinant script, balisage et style. Le compilateur transforme chaque fichier en un module JavaScript.",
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
    "question": "Quel modificateur hérité d'événement déclenche preventDefault sur l'événement ?",
    "options": [
      "|once",
      "|stopPropagation",
      "|preventDefault",
      "|capture"
    ],
    "correctIndex": 2,
    "explanation": "Le modificateur preventDefault empêche l'action par défaut du navigateur sur l'événement. Les modificateurs d'événement fonctionnent avec l'ancienne directive on:.",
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
    "explanation": "bind:value maintient la valeur du champ et une variable inscriptible synchronisées. Les changements dans un sens ou l'autre mettent à jour l'autre côté.",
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
    "explanation": "Un store est tout objet doté d'une méthode subscribe qui appelle l'abonné avec la valeur actuelle et renvoie une fonction de désabonnement. Les stores inscriptibles ajoutent set et update.",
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
    "question": "Quelle méthode de store inscriptible reçoit la valeur actuelle et renvoie la suivante ?",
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
    "question": "Que montre le paragraphe après un clic ?\n<script>\n  let n = $state(4);\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>",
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
    "question": "Qu'affiche le paragraphe ?\n<script>\n  let n = $state(3);\n  let doubled = $derived(n * 2);\n</script>\n<p>{doubled}</p>",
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
    "question": "Qu'est-ce qui est journalisé au montage et après un clic ?\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n<button onclick={() => n = 1}>Set</button>",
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
    "question": "Que rend <Card name=\"Ada\" /> ?\n<!-- Card.svelte -->\n<script>\n  let { name } = $props();\n</script>\n<p>{name}</p>",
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
    "question": "Que se passe-t-il lorsque ce formulaire est soumis ?\n<script>\n  let done = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); done = true; }}>\n  <button>Send</button>\n</form>",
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
    "question": "Qu'apparaît dans le paragraphe après avoir saisi hi ?\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
    "options": [
      "Une chaîne vide",
      "undefined",
      "{text}",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "bind:value écrit chaque modification de la saisie dans text. Le paragraphe affiche la valeur actuelle de la saisie.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché initialement ?\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}",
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
    "question": "Qu'affiche ceci après le clic sur le bouton ?\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n<button onclick={() => items = [\"b\", \"a\"]}>Flip</button>\n{#each items as item (item)}<p>{item}</p>{/each}",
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
    "question": "Qu'affiche cet extrait ?\n{#snippet label(text)}\n  <b>{text}</b>\n{/snippet}\n{@render label(\"Go\")}",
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
    "question": "Qu'est-ce que ce script journalise ?\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(2);\n  n.subscribe((v) => console.log(v));\n  n.set(5);\n</script>",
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
    "question": "Qu'est-ce que ce script journalise ?\n<script>\n  import { readable } from \"svelte/store\";\n  const label = readable(\"ready\", () => {});\n  label.subscribe((v) => console.log(v));\n</script>",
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
    "question": "Qu'est-ce que ce script journalise ?\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const squared = derived(n, ($n) => $n * $n);\n  squared.subscribe((v) => console.log(v));\n  n.set(3);\n</script>",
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
    "question": "Qu'affiche Child ?\n<!-- Parent.svelte -->\n<script>import { setContext } from \"svelte\"; setContext(\"theme\", \"dark\");</script>\n<Child />\n<!-- Child.svelte -->\n<script>import { getContext } from \"svelte\"; const theme = getContext(\"theme\");</script>\n<p>{theme}</p>",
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
    "question": "Quand le journal apparaît-il ?\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n<p>Ready</p>",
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
    "question": "Qu'est-ce qui est journalisé lorsque la div est montée puis démontée ?\n<script>\n  function ping(node) {\n    console.log(\"action\");\n    return { destroy() { console.log(\"gone\"); } };\n  }\n</script>\n<div use:ping></div>",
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
    "question": "Que se passe-t-il au clic sur Hide ?\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n<button onclick={() => visible = false}>Hide</button>\n{#if visible}<p transition:fade>Bye</p>{/if}",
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
    "question": "Que se passe-t-il au clic sur Swap ?\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([{ id: 1 }, { id: 2 }]);\n  function swap() { items = items.slice().reverse(); }\n</script>\n<button onclick={swap}>Swap</button>\n{#each items as item (item.id)}\n  <p animate:flip>{item.id}</p>\n{/each}",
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
    "question": "Quelle URL affiche ce composant ?\n<!-- src/routes/about/+page.svelte -->\n<h1>About</h1>",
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
    "question": "Qu'est-ce qui est affiché à /blog/hello ?\n<!-- src/routes/blog/[slug]/+page.js -->\nexport const load = ({ params }) => ({ slug: params.slug });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<p>{data.slug}</p>",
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
    "question": "Qu'affiche la page ?\n<!-- +page.js -->\nexport const load = () => ({ title: \"News\" });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<h1>{data.title}</h1>",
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
    "question": "Que se passe-t-il à la soumission du formulaire ?\n<script>\n  import { enhance } from \"$app/forms\";\n</script>\n<form method=\"POST\" use:enhance>\n  <button>Save</button>\n</form>",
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
    "question": "Qu'envoie le serveur pour cette page ?\n<!-- +page.js -->\nexport const ssr = false;\n<!-- +page.svelte -->\n<script>\n  let text = $state(\"client\");\n</script>\n<p>{text}</p>",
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
    "question": "Que contient js.code ?\n<script>\n  import { compile } from \"svelte/compiler\";\n  const { js } = compile(\"<p>Hi</p>\", { generate: \"client\" });\n</script>",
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
    "question": "Quel tableau de plugins démarre correctement cette application SvelteKit ?\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });",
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
    "question": "Qu'est-ce que svelte-check signale pour <Child /> ?\n<!-- Child.svelte -->\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n<p>{count}</p>",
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
    "question": "Après le rendu et un clic, que vaut button.textContent ?\n<!-- Counter.svelte -->\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>Count {n}</button>",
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
    "question": "Quelle vue des DevTools permet le mieux d'inspecter visible après un clic ?\n<script>\n  let visible = $state(false);\n</script>\n<button onclick={() => visible = !visible}>Toggle</button>\n{#if visible}<p>Open</p>{/if}",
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
    "question": "Quel avertissement de compilation est le plus probable ?\n<img src=\"cat.png\">\n<button onclick={() => {}}>Save</button>",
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
    "question": "Que demande ce lien à SvelteKit de faire ?\n<a href=\"/docs\" data-sveltekit-preload-data=\"hover\">Docs</a>",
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
    "question": "Quel type de déploiement cette configuration vise-t-elle ?\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// +layout.js\nexport const prerender = true;",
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
    "question": "Que se passe-t-il lorsque ce composant est compilé ?\n<script>\n  let n = $state(0);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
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
    "question": "Qu'est-ce qui est affiché après le clic sur Mutate ?\n<script>\n  let user = $state.raw({ name: \"Ada\" });\n</script>\n<button onclick={() => user.name = \"Grace\"}>Mutate</button>\n<p>{user.name}</p>",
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
    "question": "Qu'est-ce que plain ?\n<script>\n  let user = $state({ name: \"Ada\" });\n  const plain = $state.snapshot(user);\n</script>\n<p>{plain.name}</p>",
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
    "question": "Qu'est-ce qui est affiché initialement ?\n<script>\n  let n = $state(2);\n  let result = $derived.by(() => {\n    const values = [];\n    for (let i = 0; i < n; i++) values.push(i);\n    return values;\n  });\n</script>\n<p>{result.join(\",\")}</p>",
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
    "question": "Qu'est-ce qui est journalisé après le montage et un clic ?\n<script>\n  let id = $state(1);\n  $effect(() => {\n    console.log(\"watch\", id);\n    return () => console.log(\"cleanup\", id);\n  });\n</script>\n<button onclick={() => id = 2}>Next</button>",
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
    "question": "Quand le journal s'exécute-t-il ?\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(\"pre\", n));\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>",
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
    "question": "Quel est le texte dans le HTML serveur et après l'hydratation ?\n<script>\n  import { onMount } from \"svelte\";\n  let text = $state(\"server\");\n  onMount(() => text = \"browser\");\n</script>\n<p>{text}</p>",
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
    "question": "Qu'est-ce qui est journalisé initialement et après le clic sur Change ?\n<script>\n  function mark(node, value) {\n    console.log(value);\n    return { update(next) { console.log(next); } };\n  }\n  let label = $state(\"a\");\n</script>\n<div use:mark={label}></div>\n<button onclick={() => label = \"b\"}>Change</button>",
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
    "question": "Que se passe-t-il au clic sur Show ?\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly>Hello</p>{/if}",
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
    "question": "Que se passe-t-il au clic sur Close ?\n<script>\n  import { slide } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p out:slide>Panel</p>{/if}",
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
    "question": "Quel est le résultat de la compilation ?\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item}\n  <p animate:flip>{item}</p>\n{/each}",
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
    "question": "Qu'affiche le paragraphe si aucun parent ne définit ce contexte ?\n<script>\n  import { getContext } from \"svelte\";\n  const theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>",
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
    "question": "Qu'est-ce qui est affiché après le clic sur Set ?\n<script>\n  import { writable, fromStore } from \"svelte/store\";\n  const source = writable(1);\n  const count = fromStore(source);\n</script>\n<button onclick={() => source.set(2)}>Set</button>\n<p>{count.current}</p>",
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
    "question": "Qu'est-ce que ceci journalise ?\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(4);\n  n.update((v) => v + 1);\n  n.subscribe((v) => console.log(v));\n</script>",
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
    "question": "Qu'est-ce que ce script journalise ?\n<script>\n  import { readable } from \"svelte/store\";\n  const value = readable(0, () => {\n    console.log(\"start\");\n    return () => console.log(\"stop\");\n  });\n  const unsub = value.subscribe(() => {});\n  unsub();\n</script>",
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
    "question": "Qu'est-ce qui est journalisé ?\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n  total.subscribe((v) => console.log(v));\n</script>",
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
    "question": "Quelles routes reçoivent ce balisage ?\n<!-- src/routes/+layout.svelte -->\n<script>\n  let { children } = $props();\n</script>\n<nav>Nav</nav>\n{@render children()}",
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
    "question": "Quelle URL affiche cette page ?\n<!-- src/routes/(admin)/settings/+page.svelte -->\n<h1>Settings</h1>",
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
    "question": "Que se passe-t-il pendant le rendu côté serveur ?\n<!-- +page.server.js -->\nexport const load = () => {\n  const width = window.innerWidth;\n  return { width };\n};",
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
    "question": "Quelle action de formulaire s'exécute à la soumission ?\n<!-- +page.svelte -->\n<form method=\"POST\" action=\"?/save\">\n  <button>Save</button>\n</form>\n<!-- +page.server.js -->\nexport const actions = { save: () => ({ saved: true }) };",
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
    "question": "Quelle syntaxe marque une instruction réactive héritée dans Svelte ?",
    "options": [
      "@reactive",
      "::",
      "$:",
      "#reactive"
    ],
    "correctIndex": 2,
    "explanation": "Une étiquette commençant par $: se réexécute lorsque ses dépendances changent en mode hérité. Le mode runes la rejette.",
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
    "question": "Que ajoute use:enhance à un formulaire SvelteKit ?",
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
    "question": "Quel bloc affiche un balisage uniquement lorsqu'une condition est vraie ?",
    "options": [
      "#each",
      "#if",
      "#key",
      "#await"
    ],
    "correctIndex": 1,
    "explanation": "{#if condition} affiche ses enfants lorsque la condition est truthy. Il peut être associé à {:else}.",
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
    "question": "Qu'affiche le paragraphe ?\n<script>\n  let count = $state(2);\n  count += 3;\n</script>\n<p>{count}</p>",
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
    "question": "Qu'est-ce qui est affiché dans le paragraphe ?\n<script>\n  let a = $state(4);\n  let b = $derived(a + 1);\n  a = 10;\n</script>\n<p>{b}</p>",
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
    "question": "Que fait ce composant au montage ?\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>",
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
    "question": "Qu'affiche Child lorsqu'il est utilisé comme <Child /> ?\n<!-- Child.svelte -->\n<script>\n  let { label = \"Guest\" } = $props();\n</script>\n<p>{label}</p>",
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
    "question": "Que devient le paragraphe au fur et à mesure de la saisie ?\n<script>\n  let text = $state(\"hi\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
    "options": [
      "Il commence à hi et suit la saisie",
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
    "question": "Quel paragraphe est affiché ?\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}\n  <p>Yes</p>\n{:else}\n  <p>No</p>\n{/if}",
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
    "question": "Qu'affiche ce bloc each ?\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}",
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
    "question": "Quel est le balisage affiché initialement ?\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>{n}</button>",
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
    "question": "Que fait le modificateur once ici ?\n<script>\n  let n = 0;\n</script>\n<button on:click|once={() => n++}>{n}</button>",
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
    "question": "Qu'affiche le paragraphe ?\n<script>\n  let x = 3;\n  $: y = x * 3;\n</script>\n<p>{y}</p>",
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
    "question": "Que se passe-t-il lorsque ce composant est compilé ?\n<script>\n  let x = $state(1);\n  $: y = x * 2;\n</script>",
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
    "question": "Quel balisage ce snippet produit-il ?\n{#snippet row(text)}\n  <li>{text}</li>\n{/snippet}\n<ul>{@render row(\"A\")}</ul>",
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
    "question": "Qu'affiche le parent ?\n<!-- Child.svelte -->\n<div><slot /></div>\n<!-- Parent.svelte -->\n<Child>Hello</Child>",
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
    "question": "Que fait Svelte avec ce bloc style ?\n<p class=\"note\">Hi</p>\n<style>\n  .note { color: red; }\n</style>",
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
    "question": "Qu'affiche le paragraphe ?\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(1);\n</script>\n<p>{$n}</p>",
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
    "question": "Qu'est-ce qui est affiché dans le paragraphe ?\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const d = derived(n, ($n) => $n * 5);\n</script>\n<p>{$d}</p>",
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
    "question": "Qu'affiche Child ?\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"theme\", \"dark\");\n</script>\n<Child />\n<script>\n  let theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>",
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
    "question": "Quand le journal apparaît-il ?\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>",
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
    "question": "Que fait cette action ?\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />",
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
    "question": "Que se passe-t-il lorsque show passe à false ?\n<script>\n  import { fade } from \"svelte/transition\";\n  let show = $state(true);\n</script>\n{#if show}\n  <p transition:fade>Hi</p>\n{/if}",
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
    "question": "Que fait animate:flip ici ?\n<script>\n  import { flip } from \"svelte/animate\";\n  let list = $state([1, 2]);\n</script>\n{#each list as n (n)}\n  <p animate:flip>{n}</p>\n{/each}",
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
    "question": "Qu'est-ce qui arrive à +page.svelte à /items/42 ?\n// +page.server.js\nexport function load({ params }) {\n  return { id: params.id };\n}",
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
    "question": "Quel est le résultat de cette fonction load ?\n// +page.server.js\nexport function load() {\n  return { fn: () => 1 };\n}",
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
    "question": "Que se passe-t-il lorsque l'on clique sur le bouton ?\n<!-- +page.svelte -->\n<form method=\"POST\" action=\"?/save\" use:enhance>\n  <button>Save</button>\n</form>\n<!-- +page.server.js exports save -->",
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
    "question": "Que renvoie cette action de formulaire ?\n// +page.server.js\nexport async function save({ request }) {\n  const data = await request.formData();\n  return fail(400, { error: \"Missing\" });\n}",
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
    "question": "Qu'est-ce qui est envoyé au navigateur ?\n// +page.js\nexport const ssr = false;\nexport const csr = true;",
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
    "question": "Que se passe-t-il dans le navigateur ?\n// +layout.js\nexport const csr = false;",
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
    "question": "import { compile } from \"svelte/compiler\";\nconst result = compile(\"<p>hi</p>\", { generate: \"server\" });\nconsole.log(Object.keys(result));",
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
    "question": "Que fournit le plugin sveltekit ?\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });",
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
    "question": "<script lang=\"ts\">\n  let count: number = $state(0);\n  count = \"x\";\n</script>",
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
    "question": "Que fait flushSync ici ?\nimport { mount, flushSync } from \"svelte\";\nimport { expect, test } from \"vitest\";\nimport Counter from \"./Counter.svelte\";\ntest(\"counter\", () => {\n  const c = mount(Counter, { target: document.body });\n  document.querySelector(\"button\").click();\n  flushSync();\n});",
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
    "question": "Que fait le test ?\nimport { render, screen } from \"@testing-library/svelte\";\nimport userEvent from \"@testing-library/user-event\";\nimport { test } from \"vitest\";\ntest(\"click\", async () => {\n  const user = userEvent.setup();\n  render(Button);\n  await user.click(screen.getByRole(\"button\"));\n});",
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
    "question": "Que fait cette balise ?\n<script>\n  let n = $state(1);\n</script>\n{@debug n}\n<p>{n}</p>",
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
    "question": "Que permet cette commande ?\nNODE_OPTIONS=\"--inspect\" npm run dev",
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
    "question": "À quoi SvelteKit utilise-t-il ce titre ?\n<!-- +page.svelte -->\n<svelte:head>\n  <title>Inbox</title>\n</svelte:head>",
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
    "question": "Que signale le compilateur ?\n<div onclick={() => count++}>Click</div>",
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
    "question": "Pourquoi définir l'attribut lang ici ?\n<!-- src/app.html -->\n<html lang=\"en\">\n  <head>%sveltekit.head%</head>\n  <body>%sveltekit.body%</body>\n</html>",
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
    "question": "Que se passe-t-il avec cette fonction load ?\n// +page.server.js\nexport async function load() {\n  const slow = Promise.resolve(\"later\");\n  return { slow };\n}",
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
    "question": "import heavy from \"./heavy.js\";\n// heavy n'est utilisé que dans un bloc if\n// Qu'est-ce qui améliore la taille du bundle initial ?",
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
    "question": "Quelle sortie est produite ?\n// vite.config.js\nexport default defineConfig({\n  plugins: [sveltekit({ adapter: adapterStatic() })]\n});",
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
    "question": "<!-- Parent.svelte -->\n<script>\n  import Child from \"./Child.svelte\";\n</script>\n<Child name=\"Ada\" />",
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
    "question": "<!-- App.svelte -->\n<script>\n  let items = [1, 2];\n</script>\n{#each items as item}\n  <span>{item}</span>\n{/each}",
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
    "question": "<script>\n  let x = 5;\n</script>\n<p>Value: {x + 1}</p>",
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
    "question": "<script>\n  let n = $state(3);\n  let fact = $derived.by(() => {\n    let r = 1;\n    for (let i = 2; i <= n; i++) r *= i;\n    return r;\n  });\n</script>\n<p>{fact}</p>",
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
    "question": "<script>\n  let user = $state({ name: \"Ada\" });\n  user.name = \"Grace\";\n</script>\n<p>{user.name}</p>",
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
    "question": "<!-- Child.svelte -->\n<script>\n  let { value = $bindable(0) } = $props();\n</script>\n<input bind:value />\n<!-- Parent: <Child bind:value={n} /> -->",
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
    "question": "Qu'affiche /blog/hello ?\n// src/routes/blog/[slug]/+page.svelte\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>{page.params.slug}</p>",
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
    "question": "Que se passe-t-il à la navigation ?\n// +page.server.js\nexport function load() {\n  error(404, \"Not found\");\n}",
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
    "question": "<!-- +page.svelte -->\n<script lang=\"ts\">\n  let { count = 0 }: { count?: number } = $props();\n</script>\n<p>{count}</p>",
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
    "question": "Que se passe-t-il au moment du build ?\n// +layout.js\nexport const prerender = true;\n// adapter-static est configuré",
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
  }
];
