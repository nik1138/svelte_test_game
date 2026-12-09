// Svelte questions (ru), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Какое расширение файла обозначает компонент Svelte?",
    "options": [
      ".svelte",
      ".svlt",
      ".component",
      ".jsx"
    ],
    "correctIndex": 0,
    "explanation": "Компоненты Svelte создаются в файлах .svelte, которые объединяют скрипт, разметку и стили. Компилятор превращает каждый файл в модуль JavaScript.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Какая руна объявляет реактивное локальное состояние в Svelte 5?",
    "options": [
      "$derived",
      "$state",
      "$effect",
      "$props"
    ],
    "correctIndex": 1,
    "explanation": "$state делает значение реактивным, поэтому DOM обновляется при его изменении. Она является частью системы рун, появившейся в Svelte 5.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Какая руна вычисляет значение на основе реактивных зависимостей?",
    "options": [
      "$state",
      "$bindable",
      "$derived",
      "$effect"
    ],
    "correctIndex": 2,
    "explanation": "$derived пересчитывается при изменении зависимостей и кэширует результат. Для более объёмных вычислений используйте $derived.by.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Когда $effect запускается по умолчанию?",
    "options": [
      "Во время компиляции",
      "До выполнения скрипта компонента",
      "После обновления DOM",
      "Только при серверном рендеринге"
    ],
    "correctIndex": 2,
    "explanation": "Svelte запускает $effect после монтирования компонента и после применения соответствующих изменений состояния к DOM. Эффекты не запускаются при серверном рендеринге.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Какой синтаксис обозначает устаревшее реактивное выражение в Svelte?",
    "options": [
      "@reactive",
      "#each",
      "$:",
      "::"
    ],
    "correctIndex": 2,
    "explanation": "В legacy-режиме метка, начинающаяся с $:, перезапускается при каждом изменении зависимостей. Режим рун не допускает этот синтаксис.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Что произойдёт, если компонент с $state также содержит выражение $:?",
    "options": [
      "Он скомпилируется с предупреждением",
      "Выражение будет проигнорировано",
      "Оно будет считаться производной руной",
      "Это ошибка компиляции в режиме рун"
    ],
    "correctIndex": 3,
    "explanation": "Использование руны переводит компонент в режим рун, где устаревшие реактивные выражения запрещены. Замените $: на $derived или $effect.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Что предоставляет $props() в компоненте Svelte 5?",
    "options": [
      "Хранилище глобального состояния",
      "Экземпляр родительского компонента",
      "Объект пропсов компонента",
      "Ссылку на DOM-узел"
    ],
    "correctIndex": 2,
    "explanation": "$props возвращает пропсы, переданные компоненту, и может деструктурироваться на верхнем уровне. Она заменяет export let в режиме рун.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Какая руна помечает проп как привязываемый в режиме рун?",
    "options": [
      "$bindable",
      "$state.raw",
      "$snapshot",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$bindable позволяет родителю использовать bind: с этим пропсом. Значение по умолчанию можно передать прямо в $bindable.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "В legacy Svelte какая вспомогательная функция отправляет пользовательское событие компонента?",
    "options": [
      "createEvent",
      "createEventDispatcher",
      "dispatchEvent",
      "emit"
    ],
    "correctIndex": 1,
    "explanation": "createEventDispatcher возвращает функцию, которая отправляет пользовательские события из компонента. Svelte 5 вместо этого предпочитает пропсы-колбэки.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Какой способ, рекомендованный в Svelte 5, следует использовать для отслеживания клика по кнопке?",
    "options": [
      "on:click с модификатором",
      "bind:click",
      "{#on click}",
      "onclick с функцией"
    ],
    "correctIndex": 3,
    "explanation": "Режим рун использует стандартные имена атрибутов событий, такие как onclick. Устаревшие директивы on: сохранены для совместимости.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Какой устаревший модификатор события вызывает preventDefault для события?",
    "options": [
      "|once",
      "|stopPropagation",
      "|preventDefault",
      "|capture"
    ],
    "correctIndex": 2,
    "explanation": "Модификатор preventDefault предотвращает действие браузера по умолчанию. Модификаторы событий работают с устаревшей директивой on:.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Какая директива создаёт двустороннюю привязку к значению поля ввода?",
    "options": [
      "bind:value",
      "on:value",
      "value={}",
      "use:value"
    ],
    "correctIndex": 0,
    "explanation": "bind:value поддерживает синхронизацию значения поля ввода и переменной. Для привязок требуется записываемая переменная, а не константное выражение.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Что bind:this присваивает переменной?",
    "options": [
      "Имя тега в виде строки",
      "DOM-узел элемента",
      "Хранилище элемента",
      "Пропсы компонента"
    ],
    "correctIndex": 1,
    "explanation": "bind:this даёт ссылку на отрисованный DOM-элемент или экземпляр компонента после монтирования. До монтирования переменная равна undefined.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Какой блок рендерит разметку только при истинном условии?",
    "options": [
      "{#each}",
      "{#if}",
      "{#await}",
      "{#key}"
    ],
    "correctIndex": 1,
    "explanation": "Блок if рендерит своё содержимое, когда выражение истинно. Необязательные ветки else if и else обрабатывают остальные случаи.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Какой блок перебирает массив в Svelte?",
    "options": [
      "{#each}",
      "{#for}",
      "{#map}",
      "{#loop}"
    ],
    "correctIndex": 0,
    "explanation": "Блок each перебирает массивы и итерируемые объекты. Он может предоставлять индекс и принимать выражение ключа.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Зачем добавлять ключ в блок each?",
    "options": [
      "Чтобы автоматически сортировать массив",
      "Чтобы пропускать рендеринг пустых элементов",
      "Чтобы сопоставлять элементы с DOM-узлами при обновлениях",
      "Чтобы делать элементы доступными только для чтения"
    ],
    "correctIndex": 2,
    "explanation": "Ключ подсказывает Svelte, как идентифицировать каждый элемент, чтобы DOM-узлы перемещались, а не пересоздавались. Ключи должны быть уникальными.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "В legacy-слотах куда помещается резервное содержимое?",
    "options": [
      "Внутрь элемента slot",
      "Внутрь тега script",
      "В блок style",
      "После тега компонента"
    ],
    "correctIndex": 0,
    "explanation": "Содержимое между <slot> и </slot> показывается, когда родитель не передаёт содержимое слота. Svelte 5 вместо этого использует сниппеты.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Что заменяет legacy-слоты в Svelte 5?",
    "options": [
      "Сниппеты, рендерящиеся через {@render}",
      "Блок each",
      "Директива bind",
      "Пользовательские события"
    ],
    "correctIndex": 0,
    "explanation": "Сниппеты определяют повторно используемую разметку и рендерятся через {@render}. В режиме рун сниппет children получает содержимое родителя.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Какой синтаксис определяет сниппет с именем row?",
    "options": [
      "{#define row}...{/define}",
      "{#snippet row}...{/snippet}",
      "<snippet name=\"row\">",
      "function row() {}"
    ],
    "correctIndex": 1,
    "explanation": "Сниппеты объявляются блоком #snippet и могут принимать параметры. Они локальны для компонента, если не переданы как пропсы.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Как отрендерить сниппет с именем header?",
    "options": [
      "{header}",
      "<header />",
      "{@render header()}",
      "{#include header}"
    ],
    "correctIndex": 2,
    "explanation": "Тег {@render} вызывает сниппет и передаёт ему аргументы. Сниппеты нельзя рендерить как обычные компоненты.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Как по умолчанию применяются стили из блока style компонента?",
    "options": [
      "Глобально ко всей странице",
      "Только к разметке этого компонента",
      "Только при префиксе класса",
      "Только во время разработки"
    ],
    "correctIndex": 1,
    "explanation": "Svelte ограничивает область действия стилей, добавляя сгенерированный класс к совпадающим элементам компонента. Неиспользуемые селекторы удаляются.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Какая обёртка делает CSS-селектор глобальным в блоке style Svelte?",
    "options": [
      ":global(...)",
      "@global",
      "global()",
      "::global"
    ],
    "correctIndex": 0,
    "explanation": ":global() отключает для этого селектора ограничение области CSS в Svelte. Это полезно для стилизации дочерних компонентов или правил уровня body.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Что делает class:active={flag}?",
    "options": [
      "Добавляет класс active, когда flag равен true",
      "Переименовывает элемент в active",
      "Задаёт инлайн-стиль",
      "Выбрасывает ошибку, если flag равен false"
    ],
    "correctIndex": 0,
    "explanation": "Директива class переключает класс на основе истинного выражения. Она может сосуществовать со статическим атрибутом class.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "В Svelte 5 как родитель передаёт разметку в дочерний компонент?",
    "options": [
      "Только через атрибут slot",
      "Через проп children типа snippet",
      "Через bind:this",
      "Через хранилище"
    ],
    "correctIndex": 1,
    "explanation": "Разметка родителя становится сниппетом children, который дочерний компонент рендерит через {@render children()}. Именованные пропсы-сниппеты позволяют иметь несколько областей.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Какой тег вставляет в DOM неэкранированный HTML?",
    "options": [
      "{@html}",
      "{@raw}",
      "<html>",
      "{@text}"
    ],
    "correctIndex": 0,
    "explanation": "{@html} вставляет строку как HTML без экранирования. Используйте его только с доверенным содержимым, чтобы избежать внедрения скриптов.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Где в шаблоне Svelte можно объявить {@const}?",
    "options": [
      "На верхнем уровне в любом месте",
      "Только внутри модуля script",
      "Как непосредственного потомка блока",
      "Только внутри заголовка блока each"
    ],
    "correctIndex": 2,
    "explanation": "{@const} должен быть непосредственным потомком блоков, таких как if, each или snippet. Он объявляет локальную константу шаблона.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Что делает префикс $ у переменной хранилища в компоненте?",
    "options": [
      "Создаёт новое хранилище",
      "Автоматически подписывается на значение хранилища",
      "Преобразует его в руну",
      "Предотвращает обновления"
    ],
    "correctIndex": 1,
    "explanation": "Svelte автоматически подписывается на хранилище, когда вы добавляете к нему префикс $ , и отписывается при уничтожении. Хранилище должно существовать до его использования.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Какой тип хранилища нельзя записывать извне?",
    "options": [
      "writable",
      "readable",
      "derived",
      "custom"
    ],
    "correctIndex": 1,
    "explanation": "Хранилище readable предоставляет только subscribe, а сеттер определён внутри фабрики хранилища. Хранилища writable предоставляют set и update.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Какая вспомогательная функция создаёт хранилище, чьё значение берётся из других хранилищ?",
    "options": [
      "derived",
      "writable",
      "readable",
      "get"
    ],
    "correctIndex": 0,
    "explanation": "derived принимает одно или несколько хранилищ и колбэк, вычисляющий значение. Оно обновляется при каждом изменении источников.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Что делает get(store)?",
    "options": [
      "Подписывается навсегда",
      "Возвращает текущее значение один раз",
      "Создаёт новое хранилище",
      "Преобразует хранилище в руну"
    ],
    "correctIndex": 1,
    "explanation": "get подписывается, читает текущее значение и сразу отписывается. Он предназначен для разовых чтений вне реактивных контекстов.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Когда нужно вызывать setContext?",
    "options": [
      "Во время инициализации компонента",
      "Только внутри onMount",
      "Внутри обработчика события",
      "После первого рендера"
    ],
    "correctIndex": 0,
    "explanation": "setContext и getContext нужно вызывать, пока компонент создаётся. Контекст наследуется потомками.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Когда запускается onMount?",
    "options": [
      "До создания компонента",
      "После первоначального рендера DOM в браузере",
      "При каждом изменении состояния",
      "Только при серверном рендеринге"
    ],
    "correctIndex": 1,
    "explanation": "onMount запускается один раз после первого рендера компонента в браузере. Он не вызывается при серверном рендеринге.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Какая руна является заменой beforeUpdate в режиме рун?",
    "options": [
      "$effect.pre",
      "$effect",
      "$derived",
      "$state"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre запускается до того, как Svelte применит обновления DOM. В режиме рун beforeUpdate и afterUpdate недоступны.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Что возвращает tick()?",
    "options": [
      "DOM-узел",
      "Промис, который разрешается после ожидающих обновлений",
      "Экземпляр компонента",
      "Подписку на хранилище"
    ],
    "correctIndex": 1,
    "explanation": "tick возвращает промис, который разрешается, когда Svelte применит ожидающие изменения состояния. Это позволяет прочитать обновлённый DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Какая директива прикрепляет действие к элементу?",
    "options": [
      "use:",
      "on:",
      "bind:",
      "transition:"
    ],
    "correctIndex": 0,
    "explanation": "Действие — это функция, получающая DOM-узел при монтировании элемента. Она может возвращать обработчики update и destroy.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Какая директива применяет переход Svelte к элементу?",
    "options": [
      "animate:",
      "transition:",
      "use:",
      "class:"
    ],
    "correctIndex": 1,
    "explanation": "transition: применяет один и тот же переход при появлении и исчезновении. in: и out: применяют их по отдельности.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Что требуется для animate:flip?",
    "options": [
      "Переход на том же элементе",
      "Родительский блок each с ключами",
      "Ссылка bind:this",
      "Глобальный стиль"
    ],
    "correctIndex": 1,
    "explanation": "Анимация flip должна находиться на элементе, который является непосредственным потомком блока each с ключами. Она анимирует изменения позиции.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Какой файл определяет компонент страницы SvelteKit для маршрута?",
    "options": [
      "index.svelte",
      "page.js",
      "route.svelte",
      "+page.svelte"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit использует +page.svelte как интерфейс для каталога маршрута. Для макетов используется +layout.svelte.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Как объявить динамический сегмент маршрута в SvelteKit?",
    "options": [
      "С помощью папки с именем [id]",
      "С помощью файла с именем id.svelte",
      "С помощью параметра запроса",
      "С помощью пропа макета"
    ],
    "correctIndex": 0,
    "explanation": "Имена папок в квадратных скобках создают динамические параметры маршрута. Значение доступно через объект params в функциях load.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Где располагается функция load, которая выполняется только на сервере?",
    "options": [
      "+page.js",
      "+page.server.js",
      "+layout.svelte",
      "Только +server.js"
    ],
    "correctIndex": 1,
    "explanation": "Функции load в +page.server.js и +layout.server.js выполняются только на сервере. Обычные функции load в +page.js могут выполняться на обеих сторонах.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Какое действие обеспечивает прогрессивное улучшение формы в SvelteKit?",
    "options": [
      "use:enhance",
      "bind:form",
      "on:submit|once",
      "transition:enhance"
    ],
    "correctIndex": 0,
    "explanation": "use:enhance прикрепляется к форме с действием формы и перехватывает отправку через JavaScript. Без него браузер выполняет обычный POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Какой экспорт отключает серверный рендеринг для страницы?",
    "options": [
      "export const ssr = false",
      "export const csr = false",
      "export const prerender = true",
      "export const ssr = true"
    ],
    "correctIndex": 0,
    "explanation": "Установка ssr в false в +page.js или +layout.js отключает генерацию HTML на сервере. csr управляет клиентским рендерингом.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Какой пакет предоставляет функцию компиляции Svelte?",
    "options": [
      "svelte",
      "svelte/compiler",
      "svelte/internal",
      "svelte/runtime"
    ],
    "correctIndex": 1,
    "explanation": "Функция compile экспортируется из svelte/compiler. Она принимает исходный текст и такие опции, как generate.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Какой плагин Vite используется для проектов SvelteKit?",
    "options": [
      "vite-plugin-svelte-kit",
      "svelte-loader",
      "@sveltejs/vite-plugin-svelte",
      "svelte-vite"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit использует официальный пакет @sveltejs/vite-plugin-svelte. Он компилирует компоненты Svelte внутри Vite.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Какая команда проверяет код на Svelte и TypeScript без сборки?",
    "options": [
      "svelte-check",
      "svelte-build",
      "svelte-compile",
      "svelte-lint"
    ],
    "correctIndex": 0,
    "explanation": "svelte-check сообщает диагностику TypeScript и доступности для файлов .svelte. Его часто запускают вместе с tsc в проектах.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Какое предупреждение о доступности появляется для div только с обработчиком клика?",
    "options": [
      "Отсутствует alt-текст",
      "Неинтерактивный элемент с обработчиком клика",
      "Неиспользуемый CSS-селектор",
      "Дублирующийся ключ each"
    ],
    "correctIndex": 1,
    "explanation": "Svelte предупреждает, когда обработчики клика помещаются на неинтерактивные элементы. Добавление обработчика клавиатуры и подходящей роли устраняет это.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Что делает модификатор local на переходе?",
    "options": [
      "Запускает переход только при монтировании",
      "Делает переход мгновенным",
      "Ограничивает область перехода его родительским блоком",
      "Отключает переходы при исчезновении"
    ],
    "correctIndex": 2,
    "explanation": "Модификатор local заставляет переход воспроизводиться только при создании или уничтожении его непосредственного родительского блока. Глобальные переходы также запускаются при изменении родителя.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Когда компонент переходит в режим рун в Svelte 5?",
    "options": [
      "Только когда установлен флаг компилятора",
      "Когда он использует руну, такую как $state",
      "Когда он импортирует хранилище",
      "Когда у него есть блок style"
    ],
    "correctIndex": 1,
    "explanation": "Использование любой руны переводит компонент в режим рун. Устаревший синтаксис, такой как export let и on:, затем нельзя смешивать в этом компоненте.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactivity"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Чем $state.raw отличается от $state?",
    "options": [
      "Он работает только в хранилищах",
      "Он не может хранить объекты",
      "Он никогда не обновляется",
      "Он не проксирует глубоко вложенные значения"
    ],
    "correctIndex": 3,
    "explanation": "$state.raw отслеживает только переприсваивание всего значения. Мутации вложенных свойств не будут запускать обновления.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Запускаются ли колбэки $effect при серверном рендеринге?",
    "options": [
      "Да, всегда",
      "Только для производных значений",
      "Нет, они работают только в браузере",
      "Только со специальным флагом"
    ],
    "correctIndex": 2,
    "explanation": "Эффекты пропускаются на сервере, поскольку там нет DOM для обновления. Они запускаются после монтирования в браузере.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Что рендерит абзац?\n<script>\n  let name = $state(\"Ada\");\n</script>\n<p>Hello {name}!</p>",
    "options": [
      "Hello {name}!",
      "Hello Ada!",
      "Hello name!",
      "Пустой абзац"
    ],
    "correctIndex": 1,
    "explanation": "Выражение вычисляется, и вставляется текущее значение состояния. Svelte обновляет текст при изменении name.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "template-syntax"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Что показывается в абзаце?\n<script>\n  let n = $state(3);\n  let double = $derived(n * 2);\n</script>\n<p>{double}</p>",
    "options": [
      "6",
      "3",
      "n * 2",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "$derived вычисляет выражение и обновляется при изменении n. При n, равном 3, результат равен 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Что этот компонент выводит в лог при монтировании?\n<script>\n  let count = $state(0);\n  $effect(() => console.log(count));\n</script>",
    "options": [
      "Ничего",
      "undefined",
      "0 один раз после монтирования",
      "0 при каждом цикле рендера"
    ],
    "correctIndex": 2,
    "explanation": "Эффект запускается один раз после монтирования и выводит начальное значение. Позже он перезапускается при изменении count.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Что рендерит этот legacy-компонент?\n<script>\n  let n = 2;\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
    "options": [
      "4",
      "2",
      "n * 2",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Legacy-реактивное выражение присваивает doubled при каждом изменении n, поэтому абзац показывает 4.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Что произойдёт при компиляции этого компонента?\n<script>\n  let n = $state(1);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>",
    "options": [
      "Он рендерит 2",
      "Он рендерит 1",
      "Он выводит только предупреждение",
      "Это ошибка компиляции в режиме рун"
    ],
    "correctIndex": 3,
    "explanation": "Руна $state включает режим рун, который запрещает legacy-реактивные выражения. Вместо этого используйте $derived.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Что рендерит Child при использовании как <Child title=\"News\" />?\n<!-- Child.svelte -->\n<script>\n  let { title } = $props();\n</script>\n<h1>{title}</h1>",
    "options": [
      "<h1>News</h1>",
      "<h1>title</h1>",
      "<h1>{title}</h1>",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "$props возвращает переданный объект пропсов, а деструктуризация читает title. Значение News рендерится внутри заголовка.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Какое значение изначально остаётся в поле ввода?\n<!-- Field.svelte -->\n<script>\n  let { value = $bindable(\"hi\") } = $props();\n</script>\n<input bind:value />",
    "options": [
      "Пустая строка",
      "hi",
      "undefined",
      "Ошибка компиляции"
    ],
    "correctIndex": 1,
    "explanation": "$bindable предоставляет значение по умолчанию hi, когда родитель не передаёт и не привязывает другое значение. Поэтому поле ввода изначально содержит hi.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Что находится в абзаце после одного клика по кнопке?\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Add</button>\n<p>{count}</p>",
    "options": [
      "count++",
      "Add",
      "0",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик клика увеличивает реактивное состояние, и абзац обновляется до 1.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "reactivity"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Сколько раз выполнится обработчик после двух кликов?\n<script>\n  let n = $state(0);\n</script>\n<button on:click|once={() => n++}>Go</button>",
    "options": [
      "Дважды",
      "Один раз",
      "Ни разу",
      "При каждом движении мыши"
    ],
    "correctIndex": 1,
    "explanation": "Модификатор once удаляет слушатель после его первого вызова. Дальнейшие клики не вызывают обработчик.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Что произойдёт при отправке формы?\n<script>\n  let sent = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); sent = true; }}>\n  <button>Send</button>\n</form>\n<p>{sent}</p>",
    "options": [
      "Действие по умолчанию предотвращается, и sent становится true",
      "Страница переходит по адресу, а sent остаётся false",
      "Возникает ошибка компиляции",
      "Кнопка отключается"
    ],
    "correctIndex": 0,
    "explanation": "Вызов preventDefault останавливает навигацию браузера, а обработчик устанавливает sent в true. Абзац рендерит true.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Что появляется в абзаце после ввода hi?\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
    "options": [
      "hi",
      "Пустая строка",
      "{text}",
      "Слово value"
    ],
    "correctIndex": 0,
    "explanation": "bind:value записывает каждое изменение поля ввода в переменную состояния. Абзац рендерит текущий текст.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Что присваивается el после монтирования?\n<script>\n  let el;\n</script>\n<input bind:this={el} />",
    "options": [
      "Строка input",
      "Хранилище",
      "DOM-элемент input",
      "undefined навсегда"
    ],
    "correctIndex": 2,
    "explanation": "bind:this присваивает отрисованный DOM-узел после монтирования элемента. До монтирования переменная равна undefined.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Что рендерится изначально?\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}",
    "options": [
      "Welcome",
      "Ничего",
      "Оба абзаца",
      "Guest"
    ],
    "correctIndex": 3,
    "explanation": "Условие if изначально ложно, поэтому ветка else рендерит Guest. Изменение ok на true меняет вывод.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Какой текст рендерится, когда level равен 2?\n<script>\n  let level = $state(2);\n</script>\n{#if level === 1}<p>Low</p>{:else if level === 2}<p>Mid</p>{:else}<p>High</p>{/if}",
    "options": [
      "High",
      "Mid",
      "Low",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Ветка else if, соответствующая 2, рендерит Mid. Рендерится только одна ветка цепочки if.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Что выводит этот блок each?\n<script>\n  let items = [\"a\", \"b\"];\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}",
    "options": [
      "0: a и 1: b",
      "1: a и 2: b",
      "Только a и b",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Второе объявление в блоке each — это индекс с нуля. Вывод: 0: a, за которым следует 1: b.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Что гарантирует эта разметка?\n<script>\n  let users = $state([{ id: 1, name: \"A\" }]);\n</script>\n{#each users as user (user.id)}\n  <p>{user.name}</p>\n{/each}",
    "options": [
      "Элементы сортируются по id",
      "Дублирующиеся id разрешены",
      "DOM-узлы сопоставляются по id при переупорядочивании",
      "Массив не может изменяться"
    ],
    "correctIndex": 2,
    "explanation": "Выражение ключа идентифицирует каждый элемент, чтобы Svelte перемещал существующие DOM-узлы вместо их пересоздания. Ключи должны быть уникальными.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Что рендерится для пустого массива?\n{#each [] as x}\n  <p>{x}</p>\n{:else}\n  <p>Empty</p>\n{/each}",
    "options": [
      "Ничего",
      "Empty",
      "undefined",
      "Ошибка компиляции"
    ],
    "correctIndex": 1,
    "explanation": "Ветка else блока each рендерится, когда у коллекции нет элементов. Здесь массив пуст, поэтому показывается Empty.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Что рендерит <Card /> с этим legacy-компонентом?\n<!-- Card.svelte -->\n<div><slot>Default</slot></div>",
    "options": [
      "Пустой div",
      "Слово slot",
      "Ошибка компиляции",
      "Default внутри div"
    ],
    "correctIndex": 3,
    "explanation": "Резервное содержимое слота используется, когда родитель не предоставляет содержимое. Поэтому div содержит Default.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Что рендерит этот сниппет?\n{#snippet greeting(name)}\n  <p>Hi {name}</p>\n{/snippet}\n{@render greeting(\"Ada\")}",
    "options": [
      "Hi name",
      "Hi {name}",
      "Hi Ada",
      "Ничего"
    ],
    "correctIndex": 2,
    "explanation": "Параметр сниппета получает Ada, а {@render} вставляет разметку сниппета. Абзац показывает Hi Ada.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Что рендерит <Child><p>Hi</p></Child>?\n<!-- Child.svelte -->\n<script>\n  let { children } = $props();\n</script>\n<section>{@render children()}</section>",
    "options": [
      "<section></section>",
      "<p>Hi</p>",
      "<section><p>Hi</p></section>",
      "Ошибка компиляции"
    ],
    "correctIndex": 2,
    "explanation": "В режиме рун разметка родителя собирается в сниппет children. Его рендеринг помещает абзац внутрь section.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Какие элементы получают красное правило?\n<p class=\"red\">Text</p>\n<style>\n  .red { color: red; }\n</style>",
    "options": [
      "Все элементы .red на странице",
      "Никакие элементы",
      "Только элемент body",
      "Только элементы в этом компоненте"
    ],
    "correctIndex": 3,
    "explanation": "Svelte ограничивает область селектора элементами этого компонента, добавляя сгенерированный класс. Стили в других местах не затрагиваются.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Каков эффект этого блока style?\n<style>\n  :global(.danger) { color: red; }\n</style>",
    "options": [
      "Правило удаляется",
      "Его получает только этот компонент",
      "Правило применяется глобально",
      "Это синтаксическая ошибка"
    ],
    "correctIndex": 2,
    "explanation": ":global() выводит селектор из-под ограничения области Svelte. Любой элемент .danger на странице может ему соответствовать.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Какой список классов у кнопки, когда active равен true?\n<script>\n  let active = $state(true);\n</script>\n<button class=\"btn\" class:active={active}>Go</button>",
    "options": [
      "btn",
      "active",
      "btn active",
      "Без классов"
    ],
    "correctIndex": 2,
    "explanation": "Статический класс и переключаемый класс объединяются. Когда active равен true, у кнопки есть и btn, и active.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Что вставляет {@html}?\n<script>\n  let markup = \"<b>Hi</b>\";\n</script>\n{@html markup}",
    "options": [
      "Буквальный текст <b>Hi</b>",
      "Пустая строка",
      "Жирный текст Hi",
      "Ошибка компиляции"
    ],
    "correctIndex": 2,
    "explanation": "{@html} вставляет строку как разметку вместо её экранирования. Браузер рендерит Hi жирным шрифтом.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Какие числа рендерятся?\n{#each [1, 2] as n}\n  {@const square = n * n}\n  <p>{square}</p>\n{/each}",
    "options": [
      "1 и 2",
      "n * n дважды",
      "Ничего",
      "1 и 4"
    ],
    "correctIndex": 3,
    "explanation": "{@const} объявляет локальную константу внутри блока each. Рендерятся квадраты 1 и 4.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Что изначально показывает абзац?\n<script>\n  import { writable } from \"svelte/store\";\n  const count = writable(0);\n</script>\n<p>{$count}</p>",
    "options": [
      "0",
      "$count",
      "undefined",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Префикс $ автоматически подписывается и рендерит текущее значение хранилища, равное 0. Svelte отписывается при уничтожении компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Что содержится в этом производном хранилище после того, как count станет равным 3?\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(1);\n  const double = derived(count, (v) => v * 2);\n</script>",
    "options": [
      "1",
      "2",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "derived пересчитывается из своего источника, поэтому при count, равном 3, значение равно 6. Колбэк получает текущее значение источника.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Что показывается в абзаце?\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"key\", 42);\n  const value = getContext(\"key\");\n</script>\n<p>{value}</p>",
    "options": [
      "undefined",
      "key",
      "Ошибка",
      "42"
    ],
    "correctIndex": 3,
    "explanation": "Контекст, установленный при инициализации, доступен через getContext в том же компоненте и его потомках. Значение равно 42.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Когда происходит вывод в лог?\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>",
    "options": [
      "Во время серверного рендеринга",
      "При каждом обновлении",
      "До запуска скрипта",
      "После первого рендера в браузере"
    ],
    "correctIndex": 3,
    "explanation": "onMount запускается один раз в браузере после первого рендера компонента. Он никогда не запускается при серверном рендеринге.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Что делает это действие при монтировании?\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />",
    "options": [
      "Удаляет поле ввода",
      "Ставит фокус на поле ввода",
      "Привязывает его значение",
      "Применяет переход"
    ],
    "correctIndex": 1,
    "explanation": "Действие получает DOM-узел при монтировании элемента. Вызов focus на узле ставит фокус на поле ввода.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Что произойдёт, когда visible станет false?\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n{#if visible}<div transition:fade>Hi</div>{/if}",
    "options": [
      "Div удаляется мгновенно",
      "Div остаётся в DOM",
      "Ошибка компиляции",
      "Div угасает перед удалением"
    ],
    "correctIndex": 3,
    "explanation": "Переход на элементе в блоке if воспроизводится при добавлении или удалении элемента. Fade выполняется до завершения удаления.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Почему эта разметка должна находиться внутри блока each с ключами?\n{#each items as item (item.id)}\n  <div animate:flip>{item.name}</div>\n{/each}",
    "options": [
      "Flip нужно хранилище",
      "Flip работает только с полями ввода",
      "Flip нужны DOM-узлы, которые можно сопоставить по ключу",
      "Flip требует переход"
    ],
    "correctIndex": 2,
    "explanation": "Анимация flip измеряет позиции узлов до и после обновления с ключами. Блоки each с ключами позволяют Svelte сопоставлять узлы при переупорядочивании.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Что слушает этот элемент?\n<script>\n  function onKey(e) { console.log(e.key); }\n</script>\n<svelte:window onkeydown={onKey} />",
    "options": [
      "Клики по окну",
      "События ключевого нажатия на окне",
      "Только события изменения размера",
      "Ничего в режиме рун"
    ],
    "correctIndex": 1,
    "explanation": "svelte:window прикрепляет слушатели к объекту window без DOM-элемента. В режиме рун используется синтаксис атрибута onkeydown.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Какой проп получает Child?\n<!-- Parent.svelte -->\n<Child {...{ title: \"Hi\" }} />",
    "options": [
      "Никаких пропсов",
      "Только children",
      "Ошибка компиляции",
      "title, установленный в Hi"
    ],
    "correctIndex": 3,
    "explanation": "Spread-атрибуты передают каждое свойство объекта как проп. Дочерний компонент получает title со значением Hi.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "props"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Что произойдёт после клика по кнопке?\n<script>\n  let obj = $state.raw({ n: 0 });\n</script>\n<button onclick={() => obj.n++}>{obj.n}</button>",
    "options": [
      "Надпись станет 1",
      "Ошибка компиляции",
      "Объект будет заменён",
      "Надпись останется 0"
    ],
    "correctIndex": 3,
    "explanation": "$state.raw не проксирует глубоко вложенные значения. Мутация obj.n не запускает обновление, поэтому отрисованная надпись остаётся 0.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Каково значение total?\n<script>\n  let items = [1, 2, 3];\n  let total = $derived.by(() => items.reduce((a, b) => a + b, 0));\n</script>\n<p>{total}</p>",
    "options": [
      "0",
      "3",
      "6",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "$derived.by выполняет колбэк для вычисления производного значения. Сумма массива равна 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Когда этот эффект выводит в лог?\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(n));\n</script>",
    "options": [
      "После обновлений DOM",
      "До обновлений DOM",
      "Только при уничтожении",
      "Во время компиляции"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre запускается до того, как Svelte применит изменения DOM. Это аналог beforeUpdate в режиме рун.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Что станет choice после выбора второй радиокнопки?\n<script>\n  let choice = $state(\"a\");\n</script>\n<input type=\"radio\" bind:group={choice} value=\"a\" />\n<input type=\"radio\" bind:group={choice} value=\"b\" />",
    "options": [
      "a",
      "value",
      "b",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "bind:group поддерживает синхронизацию общей переменной со значением выбранной радиокнопки. Выбор второй радиокнопки устанавливает choice в b.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Какой инлайн-стиль получит абзац?\n<script>\n  let color = $state(\"red\");\n</script>\n<p style:color={color}>Text</p>",
    "options": [
      "Без стиля",
      "color: color",
      "class=\"red\"",
      "color: red"
    ],
    "correctIndex": 3,
    "explanation": "Директива style устанавливает CSS-свойство в значение выражения. Абзац получает инлайн-цвет red.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Что произойдёт с этим блоком each с ключами?\n{#each [1, 1] as n (n)}\n  <p>{n}</p>\n{/each}",
    "options": [
      "Рендерятся два абзаца",
      "Рендерится один абзац",
      "Ошибка дублирующегося ключа",
      "Ничего не рендерится"
    ],
    "correctIndex": 2,
    "explanation": "Ключи должны быть уникальными внутри блока each. Дублирующиеся ключи вызывают ошибку, поскольку Svelte не может надёжно сопоставить элементы.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Куда попадает эта разметка?\n<svelte:head>\n  <title>Page</title>\n</svelte:head>",
    "options": [
      "Внутрь тела компонента",
      "В конец тела документа",
      "Нигде",
      "В head документа"
    ],
    "correctIndex": 3,
    "explanation": "svelte:head помещает своё содержимое в head документа. Его часто используют для заголовков и мета-тегов.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "components",
      "template-syntax"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Что показывается, пока промис находится в состоянии ожидания?\n<script>\n  let promise = new Promise((r) => setTimeout(() => r(\"done\"), 100));\n</script>\n{#await promise}\n  <p>Loading</p>\n{:then value}\n  <p>{value}</p>\n{/await}",
    "options": [
      "Loading",
      "done",
      "Ничего",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Ветка ожидания блока await рендерится до разрешения промиса. После этого ветка then показывает done.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Что этот компонент выводит в лог при уничтожении?\n<script>\n  import { onDestroy } from \"svelte\";\n  onDestroy(() => console.log(\"bye\"));\n</script>",
    "options": [
      "При каждом обновлении",
      "Когда компонент уничтожается",
      "Никогда в браузере",
      "Во время серверного рендеринга"
    ],
    "correctIndex": 1,
    "explanation": "onDestroy планирует колбэк на момент удаления компонента. Он выполняется только в браузере.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Какой файл определяет страницу для /about?\nsrc/routes/\n  about/\n    +page.svelte\n    +layout.svelte",
    "options": [
      "src/routes/about/+page.svelte",
      "src/routes/about.svelte",
      "src/pages/about.svelte",
      "src/routes/about/index.svelte"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit сопоставляет путь каталога с URL и использует +page.svelte как компонент этого маршрута. Макет оборачивает его.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Какое значение доступно как data.id?\nFile: +page.js at src/routes/user/[id]\nexport const load = ({ params }) => ({ id: params.id });\nURL: /user/42",
    "options": [
      "42",
      "id",
      "undefined",
      "[id]"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit предоставляет параметры маршрута через params в функциях load. Возвращённые свойства становятся data в компоненте страницы.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Какая функция обрабатывает POST формы в этом модуле?\nFile: +page.server.js\nexport const actions = {\n  default: async ({ request }) => ({ ok: true })\n};",
    "options": [
      "load",
      "Действие по умолчанию (default action)",
      "onSubmit",
      "Обработчик GET"
    ],
    "correctIndex": 1,
    "explanation": "Действие формы по умолчанию обрабатывает POST-запросы на страницу. SvelteKit вызывает его с объектом Request.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Что генерирует этот вызов compile?\nimport { compile } from \"svelte/compiler\";\nconst out = compile(source, { generate: \"server\" });",
    "options": [
      "Код DOM для браузера",
      "Код серверного рендеринга",
      "Только CSS",
      "Только JSON AST"
    ],
    "correctIndex": 1,
    "explanation": "Опция generate выбирает клиентский или серверный вывод. Значение server создаёт код, предназначенный для SSR.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Какая библиотека рендерит этот компонент в тесте?\nimport { render } from \"@testing-library/svelte\";\nimport App from \"./App.svelte\";\nconst result = render(App);",
    "options": [
      "svelte/store",
      "@testing-library/svelte",
      "svelte/transition",
      "vitest/dom"
    ],
    "correctIndex": 1,
    "explanation": "Помощник render из @testing-library/svelte монтирует компонент для тестирования. Он работает с запускающими тесты средствами, такими как Vitest.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Какое предупреждение выдаёт Svelte?\n<script>\n  function go() { console.log(\"go\"); }\n</script>\n<div onclick={go}>Click</div>",
    "options": [
      "Неиспользуемый CSS-селектор",
      "Отсутствует ключ each",
      "Устаревшая руна",
      "Неинтерактивный элемент с обработчиком клика"
    ],
    "correctIndex": 3,
    "explanation": "Svelte помечает обработчики клика на неинтерактивных элементах ради доступности. Используйте кнопку или добавьте обработку клавиатуры и роль.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Какой вариант выбран изначально?\n<script>\n  let value = $state(\"b\");\n</script>\n<select bind:value>\n  <option value=\"a\">A</option>\n  <option value=\"b\">B</option>\n</select>",
    "options": [
      "A",
      "Никакой",
      "Всегда первая опция",
      "B"
    ],
    "correctIndex": 3,
    "explanation": "bind:value на select сопоставляет опцию, чьё значение равно переменной состояния. Поскольку value равно b, выбрана опция B.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "С помощью какого расширения файла обозначается компонент Svelte?",
    "options": [
      ".svelte",
      ".svlt",
      ".component",
      ".html"
    ],
    "correctIndex": 0,
    "explanation": "Компоненты Svelte пишутся в файлах .svelte, сочетающих скрипт, разметку и стили. Компилятор преобразует каждый такой файл в модуль JavaScript.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Какой синтаксис разметки вставляет выражение JavaScript в DOM?",
    "options": [
      "[[expression]]",
      "{expression}",
      "${expression}",
      "@expression"
    ],
    "correctIndex": 1,
    "explanation": "Фигурные скобки вставляют значение выражения JavaScript в разметку. Выражение пересчитывается при изменении его реактивных зависимостей.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Как $state обрабатывает объектное значение в Svelte 5?",
    "options": [
      "Оно замораживает объект",
      "Оно оборачивает объект в глубокий реактивный прокси",
      "Оно преобразует каждый ключ в хранилище",
      "Оно делает объект доступным только для чтения"
    ],
    "correctIndex": 1,
    "explanation": "$state глубоко проксирует обычные объекты и массивы, чтобы отслеживать мутации вложенных значений. Используйте $state.raw, когда проксирование не нужно.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Какой синтаксис объявляет legacy-реактивное выражение в Svelte?",
    "options": [
      "@reactive",
      "#each",
      "$:",
      "::"
    ],
    "correctIndex": 2,
    "explanation": "Метка, начинающаяся с $:, в legacy-режиме перезапускается при каждом изменении зависимостей. Режим рун этот синтаксис не разрешает.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Какая руна читает пропсы, переданные компоненту Svelte 5?",
    "options": [
      "$bindable",
      "$state",
      "$effect",
      "$props"
    ],
    "correctIndex": 3,
    "explanation": "$props возвращает объект пропсов, который можно деструктурировать на верхнем уровне компонента. В режиме рун она заменяет export let.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Какой атрибут в режиме рун Svelte 5 слушает события клика?",
    "options": [
      "on:click=\"handler\"",
      "onclick={handler}",
      "@click=\"handler\"",
      "click={handler}"
    ],
    "correctIndex": 1,
    "explanation": "Режим рун использует стандартные атрибуты событий, такие как onclick со значением-функцией. Директива on: относится к legacy-синтаксису.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Какой legacy-модификатор события вызывает для события preventDefault?",
    "options": [
      "|once",
      "|stopPropagation",
      "|preventDefault",
      "|capture"
    ],
    "correctIndex": 2,
    "explanation": "Модификатор preventDefault отменяет действие браузера по умолчанию. Модификаторы событий работают вместе с устаревшей директивой on:.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Какая директива обеспечивает двустороннюю привязку со значением поля ввода?",
    "options": [
      "on:value",
      "use:value",
      "value={}",
      "bind:value"
    ],
    "correctIndex": 3,
    "explanation": "bind:value поддерживает синхронизацию значения поля ввода и записываемой переменной. Изменения в любую сторону обновляют другую сторону.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Какой блок рендерит разметку только когда условие истинно?",
    "options": [
      "{#if}",
      "{#when}",
      "{#show}",
      "{#case}"
    ],
    "correctIndex": 0,
    "explanation": "Блок if рендерит своё содержимое, когда условие истинно. Он может включать ветки else if и else.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Какой синтаксис each даёт каждому элементу стабильный ключ в Svelte?",
    "options": [
      "{#each items as item key item}",
      "{#each items as item (item.id)}",
      "{#each items keyed as item}",
      "{#each items as item #id}"
    ],
    "correctIndex": 1,
    "explanation": "Ключ помещается в круглых скобках после имени элемента. Ключи позволяют Svelte сохранять состояние компонента при переупорядочивании списка.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Какая директива заполняет legacy-слот из родительского компонента?",
    "options": [
      "{#fill}",
      "slot={}",
      "let:",
      "{@slot}"
    ],
    "correctIndex": 1,
    "explanation": "Родитель устанавливает атрибут slot на элементе, чтобы поместить его в именованный слот дочернего компонента. В режиме рун legacy-слоты заменяются сниппетами.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Какая пара синтаксисов определяет и рендерит сниппет Svelte?",
    "options": [
      "{#define} и {@use}",
      "{#part} и {@show}",
      "{#fragment} и {@insert}",
      "{#snippet} и {@render}"
    ],
    "correctIndex": 3,
    "explanation": "Сниппет объявляется как {#snippet name(...)} и рендерится как {@render name(...)}. Сниппеты — это повторно используемые фрагменты разметки с параметрами ограниченной области видимости.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Какова область действия правила style по умолчанию в компоненте .svelte?",
    "options": [
      "Глобальная для всего документа",
      "Ограниченная этим компонентом",
      "Применяется только при SSR",
      "Применяется только к дочерним компонентам"
    ],
    "correctIndex": 1,
    "explanation": "Svelte ограничивает область CSS компонента, добавляя сгенерированный класс к совпадающим элементам. Чтобы выйти из ограничения, используйте :global.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "В Svelte 5 какой проп получает потомков, переданных между тегами компонента?",
    "options": [
      "slots",
      "children",
      "content",
      "fragment"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 передаёт дочернее содержимое через проп children. Компонент может прочитать его с помощью $props и отрендерить через {@render children()}.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Какой legacy-модификатор удаляет слушатель события после первого вызова?",
    "options": [
      "|preventDefault",
      "|stopPropagation",
      "|once",
      "|passive"
    ],
    "correctIndex": 2,
    "explanation": "Модификатор once вызывает обработчик не более одного раза, а затем удаляет слушатель. Он доступен с устаревшей директивой on:.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Что контракт хранилища Svelte требует от хранилища?",
    "options": [
      "Метод set и метод get",
      "Метод subscribe, уведомляющий подписчиков",
      "Свойство value и метод destroy",
      "Прокси $state и метод update"
    ],
    "correctIndex": 1,
    "explanation": "Хранилище — это любой объект с методом subscribe, который вызывает подписчика с текущим значением и возвращает функцию отписки. Хранилища writable добавляют set и update.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Какой тип хранилища предоставляет значение, но не имеет публичного метода set?",
    "options": [
      "readable",
      "writable",
      "derived",
      "mutable"
    ],
    "correctIndex": 0,
    "explanation": "Хранилище readable начинается со значения и управляет обновлениями через свою функцию start. Потребители могут подписываться, но не могут напрямую устанавливать значение.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Какой метод writable-хранилища получает текущее значение и возвращает следующее?",
    "options": [
      "subscribe",
      "get",
      "update",
      "read"
    ],
    "correctIndex": 2,
    "explanation": "update вызывает функцию с текущим значением и сохраняет её возвращаемое значение. set заменяет значение напрямую.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Что возвращает вспомогательная функция derived store?",
    "options": [
      "Обычное значение",
      "Новое хранилище на основе одного или нескольких хранилищ",
      "Ключ контекста компонента",
      "Действие Svelte"
    ],
    "correctIndex": 1,
    "explanation": "derived создаёт readable-хранилище, чьё значение вычисляется из других хранилищ. Оно обновляется при изменении любой зависимости.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Когда следует вызывать setContext и getContext?",
    "options": [
      "После первого обновления DOM",
      "Только внутри обработчика события",
      "Только при серверном рендеринге",
      "Во время инициализации компонента"
    ],
    "correctIndex": 3,
    "explanation": "Контекст нужно устанавливать и читать, пока компонент инициализируется. Значение контекста не является реактивным, если оно не содержит реактивное значение.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Что переводит компонент Svelte в режим рун?",
    "options": [
      "Использование руны, такой как $state или $derived",
      "Импорт любого компонента Svelte",
      "Добавление блока style",
      "Использование тега script"
    ],
    "correctIndex": 0,
    "explanation": "Режим рун включается, когда компонент использует руны или когда компилятор настроен на него. В этом режиме legacy-реактивные выражения недоступны.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Что $state.raw меняет по сравнению с $state?",
    "options": [
      "Он делает значение доступным только для чтения",
      "Он избегает глубокого проксирования и реагирует только на переприсваивание",
      "Он преобразует значение в хранилище",
      "Он откладывает обновления до onMount"
    ],
    "correctIndex": 1,
    "explanation": "$state.raw сохраняет присваиваемое значение как есть вместо создания глубокого прокси. Мутации вложенных значений не отслеживаются, поэтому переменную нужно переприсваивать.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Какая вспомогательная функция создаёт обычный снимок прокси $state?",
    "options": [
      "$state.raw",
      "$effect.tracking",
      "$state.snapshot",
      "$props.snapshot"
    ],
    "correctIndex": 2,
    "explanation": "$state.snapshot убирает прокси с реактивного значения и возвращает обычную копию. Это полезно перед логированием или передачей состояния за пределы реактивной системы.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Какая руна поддерживает многострочное тело функции для вычисляемых значений?",
    "options": [
      "$derived.by",
      "$effect.pre",
      "$state.raw",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by принимает функцию и пересчитывается при изменении её реактивных зависимостей. Используйте её, когда выражение было бы слишком сложным для $derived.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Когда обычный $effect запускается в браузере?",
    "options": [
      "Во время компиляции",
      "До выполнения скрипта компонента",
      "После обновления DOM",
      "Только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "$effect запускается после монтирования и после применения соответствующих изменений состояния к DOM. Эффекты не запускаются при серверном рендеринге.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Какой хук жизненного цикла выполняется только в браузере после монтирования компонента?",
    "options": [
      "onMount",
      "onDestroy",
      "setContext",
      "beforeUpdate"
    ],
    "correctIndex": 0,
    "explanation": "onMount выполняется после монтирования компонента в браузере, а не при SSR. Он может возвращать функцию очистки.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Что может вернуть действие Svelte из своей функции настройки?",
    "options": [
      "Новый компонент",
      "Строку CSS-класса",
      "Объект с методами update и destroy",
      "Подписку на хранилище"
    ],
    "correctIndex": 2,
    "explanation": "Действие получает элемент и необязательные параметры, а затем может вернуть объект с хуками update и destroy. update запускается при изменении параметров.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Какие директивы применяют переход, когда элемент входит в DOM и выходит из него?",
    "options": [
      "animate: и bind:",
      "in: и out: вместе как transition:",
      "use: и on:",
      "class: и style:"
    ],
    "correctIndex": 1,
    "explanation": "transition: применяет поведение как при появлении, так и при исчезновении. in: применяет только появление, а out: — только исчезновение.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Где можно использовать директиву animate:?",
    "options": [
      "На прямом потомке блока each с ключами",
      "На любом обычном HTML-атрибуте",
      "На пропе компонента",
      "На элементе body"
    ],
    "correctIndex": 0,
    "explanation": "Анимации применяются к элементам, являющимся прямыми потомками блока each с ключами. Помощник flip анимирует смену позиции при изменении списка с ключами.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Какой файл SvelteKit создаёт интерфейс для маршрута?",
    "options": [
      "+page.js",
      "+layout.js",
      "+page.svelte",
      "+server.svelte"
    ],
    "correctIndex": 2,
    "explanation": "Файл +page.svelte определяет компонент, рендерящийся для этого маршрута. Ближайшие файлы +layout.svelte оборачивают дочерние страницы.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Какая папка маршрута SvelteKit захватывает динамический сегмент пути?",
    "options": [
      "{slug}",
      "[slug]",
      "<slug>",
      ":slug"
    ],
    "correctIndex": 1,
    "explanation": "Каталог с именем [slug] соответствует одному динамическому сегменту и предоставляет его значение через params. Остаточные параметры используют [...rest].",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Как страница SvelteKit получает данные, возвращённые функцией load?",
    "options": [
      "Как глобальное хранилище с именем load",
      "Только через getContext",
      "Через параметр действия",
      "Как проп data"
    ],
    "correctIndex": 3,
    "explanation": "Результаты функции load доступны странице как проп data. В режиме рун страница может прочитать его с помощью $props.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Какая директива SvelteKit обеспечивает прогрессивное улучшение формы?",
    "options": [
      "use:enhance",
      "bind:form",
      "on:submit|preventDefault",
      "enhance={true}"
    ],
    "correctIndex": 0,
    "explanation": "Действие enhance из $app/forms перехватывает отправку формы и использует действие формы без полной перезагрузки страницы. Формы продолжают работать до загрузки JavaScript.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Какая опция страницы отключает серверный рендеринг для страницы SvelteKit?",
    "options": [
      "export const csr = false",
      "export const ssr = false",
      "export const prerender = false",
      "export const hydrate = false"
    ],
    "correctIndex": 1,
    "explanation": "Установка ssr в false предотвращает рендеринг страницы на сервере. Разметка страницы вместо этого создаётся в браузере.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Какое свойство результата компиляции Svelte содержит сгенерированный JavaScript?",
    "options": [
      "ast.code",
      "css.code",
      "js.code",
      "dom.code"
    ],
    "correctIndex": 2,
    "explanation": "Компилятор возвращает объект js, чьё свойство code содержит сгенерированный модуль. CSS-вывод возвращается отдельно в css.code.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Какой плагин Vite включает SvelteKit в конфигурации Vite?",
    "options": [
      "svelte() из svelte/compiler",
      "compile() из svelte/compiler",
      "kit() из @sveltejs/kit",
      "sveltekit() из @sveltejs/kit/vite"
    ],
    "correctIndex": 3,
    "explanation": "Проекты SvelteKit обычно регистрируют sveltekit() в массиве плагинов Vite. Этот плагин подключает маршрутизацию, компиляцию и инструменты разработки.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Какой атрибут script включает TypeScript внутри компонента Svelte?",
    "options": [
      "lang=\"ts\"",
      "type=\"typescript\"",
      "ts={true}",
      "compiler=\"ts\""
    ],
    "correctIndex": 0,
    "explanation": "Блок script с lang=\"ts\" предварительно обрабатывается как TypeScript. Инструмент svelte-check проверяет типы компонентов.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Какая вспомогательная функция рендерит компонент в обычном юнит-тесте Svelte?",
    "options": [
      "mountComponent",
      "render",
      "createRoot",
      "compileComponent"
    ],
    "correctIndex": 1,
    "explanation": "Testing Library предоставляет render для монтирования компонента в тестовый DOM. Запросы, такие как getByRole, затем проверяют отрисованный вывод.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Какая возможность наиболее полезна в Svelte DevTools при отладке?",
    "options": [
      "Минификация производственного CSS",
      "Просмотр дерева компонентов и текущего состояния",
      "Генерация типов маршрутов",
      "Компиляция компонентов на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Svelte DevTools показывает иерархию компонентов и позволяет разработчикам проверять реактивные значения. SvelteKit также документирует рабочие процессы браузерной отладки.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Какая разметка с наибольшей вероятностью вызовет предупреждение Svelte о доступности?",
    "options": [
      "<button type=\"button\">Save</button>",
      "<label for=\"name\">Name</label>",
      "<img src=\"cat.png\">",
      "<input id=\"name\">"
    ],
    "correctIndex": 2,
    "explanation": "Изображениям нужен осмысленный альтернативный текст, поэтому отсутствие атрибута alt запускает предупреждение доступности. Svelte сообщает о проблемах доступности во время компиляции.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Что data-sveltekit-preload-data=\"hover\" побуждает делать SvelteKit?",
    "options": [
      "Предзагружать код и данные ссылки при наведении",
      "Отключить клиентскую навигацию",
      "Предзагружать только изображения",
      "Принудительно выполнять полную перезагрузку документа"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit может предзагружать код и данные ссылки, когда пользователь наводит на неё курсор. Это снижает ощущаемую задержку навигации.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "sveltekit"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Какой адаптер выдаёт полностью статический сайт из SvelteKit?",
    "options": [
      "adapter-node",
      "adapter-auto",
      "adapter-static",
      "adapter-vercel"
    ],
    "correctIndex": 2,
    "explanation": "adapter-static предварительно рендерит маршруты в статические файлы. Он требует, чтобы соответствующие маршруты были пригодны для prerender.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Какая вспомогательная функция читает значение хранилища один раз, подписываясь и сразу отписываясь?",
    "options": [
      "subscribeOnce",
      "read",
      "get",
      "snapshot"
    ],
    "correctIndex": 2,
    "explanation": "get подписывается на хранилище, захватывает текущее значение и отписывается. Это удобная функция из svelte/store.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Когда запускается функция start хранилища readable?",
    "options": [
      "Во время вычисления модуля",
      "После удаления каждого подписчика",
      "При каждом вызове set",
      "Когда подписывается первый подписчик"
    ],
    "correctIndex": 3,
    "explanation": "Функция start запускается при подписке первого подписчика. Она может вернуть функцию очистки, которая выполняется при уходе последнего подписчика.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Какой вызов derived-хранилища следит за двумя хранилищами и объединяет их значения?",
    "options": [
      "derived([a, b], ([$a, $b]) => $a + $b)",
      "derived(a, b)",
      "combine(a, b)",
      "writable([a, b])"
    ],
    "correctIndex": 0,
    "explanation": "Первый аргумент derived может быть массивом хранилищ. Колбэк получает текущее значение каждой зависимости в том же порядке.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Какая функция Svelte проверяет, существует ли ключ контекста, не читая его значение?",
    "options": [
      "getContext",
      "hasContext",
      "setContext",
      "readContext"
    ],
    "correctIndex": 1,
    "explanation": "hasContext возвращает булево значение для заданного ключа. Как и setContext с getContext, её нужно вызывать при инициализации компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Что делает функция, возвращённая из $effect?",
    "options": [
      "Определяет следующую зависимость эффекта",
      "Отменяет монтирование компонента",
      "Очищает предыдущий запуск эффекта",
      "Преобразует эффект в производное значение"
    ],
    "correctIndex": 2,
    "explanation": "Эффект может вернуть функцию очистки. Svelte вызывает её перед повторным запуском эффекта и при уничтожении компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Какой хук жизненного цикла выполняется непосредственно перед уничтожением компонента?",
    "options": [
      "onMount",
      "beforeUpdate",
      "afterUpdate",
      "onDestroy"
    ],
    "correctIndex": 3,
    "explanation": "onDestroy выполняется перед разборкой и может освобождать таймеры или подписки. Он также выполняется, когда компонент создаётся для SSR, поэтому очистка только для браузера требует осторожности.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Какой файл SvelteKit оборачивает каждую страницу под каталогом маршрута?",
    "options": [
      "+layout.svelte",
      "+page.js",
      "+error.svelte",
      "+app.html"
    ],
    "correctIndex": 0,
    "explanation": "Файл +layout.svelte рендерит общую разметку вокруг дочерних маршрутов. Макеты можно вкладывать, чтобы ограничить область общего интерфейса частью дерева маршрутов.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Какой модуль SvelteKit может определять серверные функции load и действия форм?",
    "options": [
      "+page.js",
      "+layout.js",
      "+page.server.js",
      "+server.js"
    ],
    "correctIndex": 2,
    "explanation": "Модуль +page.server.js выполняется только на сервере. Он может использовать секреты и доступ к базе данных и может экспортировать действия для форм.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Что покажет абзац после одного нажатия?\\n<script>\\n  let n = $state(4);\\n</script>\\n<button onclick={() => n++}>Add</button>\\n<p>{n}</p>",
    "options": [
      "4",
      "5",
      "{n}",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик нажатия увеличивает реактивное состояние с 4 до 5. Абзац отражает новое значение.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Что будет выведено в абзаце?\\n<script>\\n  let n = $state(3);\\n  let doubled = $derived(n * 2);\\n</script>\\n<p>{doubled}</p>",
    "options": [
      "6",
      "3",
      "n * 2",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "$derived вычисляет n * 2 при n, равном 3. Абзац выводит 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Что будет записано в лог при монтировании и после одного нажатия?\\n<script>\\n  let n = $state(0);\\n  $effect(() => { console.log(n); });\\n</script>\\n<button onclick={() => n = 1}>Set</button>",
    "options": [
      "1, затем 0",
      "0, затем 1",
      "Только 0",
      "Ничего в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Эффект запускается один раз после монтирования со значением 0. Изменение n на 1 планирует ещё один запуск, который записывает 1.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Что выводит <Card name=\"Ada\" />?\\n<!-- Card.svelte -->\\n<script>\\n  let { name } = $props();\\n</script>\\n<p>{name}</p>",
    "options": [
      "{name}",
      "undefined",
      "Ada",
      "name"
    ],
    "correctIndex": 2,
    "explanation": "$props возвращает объект пропсов, а деструктуризация читает из него name. Переданное значение Ada выводится в абзаце.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Что происходит при отправке этой формы?\\n<script>\\n  let done = $state(false);\\n</script>\\n<form onsubmit={(e) => { e.preventDefault(); done = true; }}>\\n  <button>Send</button>\\n</form>",
    "options": [
      "Браузер уходит с страницы",
      "Действие по умолчанию предотвращается, и done становится true",
      "Происходит ошибка компиляции",
      "Обработчик запускается дважды"
    ],
    "correctIndex": 1,
    "explanation": "preventDefault останавливает навигацию браузера. Затем обработчик устанавливает done в true.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Что появится в абзаце после ввода hi?\\n<script>\\n  let text = $state(\"\");\\n</script>\\n<input bind:value={text} />\\n<p>{text}</p>",
    "options": [
      "Пустая строка",
      "undefined",
      "{text}",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "bind:value записывает каждое изменение поля ввода в text. Абзац выводит текущее значение поля ввода.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Что выводится изначально?\\n<script>\\n  let ok = $state(false);\\n</script>\\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}",
    "options": [
      "Guest",
      "Welcome",
      "Оба абзаца",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Условие if ложно, поэтому выводится ветка else — Guest. Из цепочки if выводится только одна ветка.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Что выведет этот код после нажатия кнопки?\\n<script>\\n  let items = $state([\"a\", \"b\"]);\\n</script>\\n<button onclick={() => items = [\"b\", \"a\"]}>Flip</button>\\n{#each items as item (item)}<p>{item}</p>{/each}",
    "options": [
      "a, затем b",
      "Ничего",
      "b, затем a",
      "Два пустых элемента"
    ],
    "correctIndex": 2,
    "explanation": "Нажатие заменяет массив на b, за которым следует a. Блок each с ключом выводит элементы в этом порядке.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Что выводит этот фрагмент?\\n{#snippet label(text)}\\n  <b>{text}</b>\\n{/snippet}\\n{@render label(\"Go\")}",
    "options": [
      "<b>Go</b>",
      "<b>text</b>",
      "{@render label(\"Go\")}",
      "Ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "Сниппет получает Go в качестве параметра text. Вывод сниппета создаёт жирный элемент, содержащий Go.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Что записывает в лог этот скрипт?\\n<script>\\n  import { writable } from \"svelte/store\";\\n  const n = writable(2);\\n  n.subscribe((v) => console.log(v));\\n  n.set(5);\\n</script>",
    "options": [
      "Только 5",
      "2, затем 5",
      "Ничего",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Подписка сразу доставляет текущее значение 2. Вызов set затем уведомляет подписчика значением 5.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Что записывает в лог этот скрипт?\\n<script>\\n  import { readable } from \"svelte/store\";\\n  const label = readable(\"ready\", () => {});\\n  label.subscribe((v) => console.log(v));\\n</script>",
    "options": [
      "Ничего",
      "ready дважды",
      "ready",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Read-only стор (readable) доставляет своё текущее значение при подписке. Поэтому подписчик записывает ready один раз.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Что записывает в лог этот скрипт?\\n<script>\\n  import { writable, derived } from \"svelte/store\";\\n  const n = writable(2);\\n  const squared = derived(n, ($n) => $n * $n);\\n  squared.subscribe((v) => console.log(v));\\n  n.set(3);\\n</script>",
    "options": [
      "Только 4",
      "4, затем 9",
      "Только 9",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Производный стор начинается со значения 4 и уведомляет своего подписчика. Установка исходного стора в 3 пересчитывает значение и записывает 9.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Что выводит Child?\\n<!-- Parent.svelte -->\\n<script>import { setContext } from \"svelte\"; setContext(\"theme\", \"dark\");</script>\\n<Child />\\n<!-- Child.svelte -->\\n<script>import { getContext } from \"svelte\"; const theme = getContext(\"theme\");</script>\\n<p>{theme}</p>",
    "options": [
      "undefined",
      "{theme}",
      "light",
      "dark"
    ],
    "correctIndex": 3,
    "explanation": "Родитель устанавливает контекст theme во время инициализации. Дочерний компонент читает тот же ключ и выводит dark.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Когда появляется запись в логе?\\n<script>\\n  import { onMount } from \"svelte\";\\n  onMount(() => console.log(\"mounted\"));\\n</script>\\n<p>Ready</p>",
    "options": [
      "На сервере и в браузере",
      "Только в браузере после монтирования",
      "Во время компиляции",
      "Никогда"
    ],
    "correctIndex": 1,
    "explanation": "onMount запускается только в браузере после монтирования компонента. Он не запускается во время серверного рендеринга.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Что будет записано в лог, когда div смонтируется, а затем размонтируется?\\n<script>\\n  function ping(node) {\\n    console.log(\"action\");\\n    return { destroy() { console.log(\"gone\"); } };\\n  }\\n</script>\\n<div use:ping></div>",
    "options": [
      "action, затем gone",
      "Только gone",
      "Только action",
      "Ни то, ни другое"
    ],
    "correctIndex": 0,
    "explanation": "Тело действия запускается при монтировании элемента. Его хук destroy запускается при удалении элемента.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Что происходит при нажатии Hide?\\n<script>\\n  import { fade } from \"svelte/transition\";\\n  let visible = $state(true);\\n</script>\\n<button onclick={() => visible = false}>Hide</button>\\n{#if visible}<p transition:fade>Bye</p>{/if}",
    "options": [
      "Элемент удаляется мгновенно",
      "Элемент затухает перед удалением",
      "Элемент скрывается с помощью CSS",
      "Происходит ошибка компиляции"
    ],
    "correctIndex": 1,
    "explanation": "transition:fade применяет исходящую анимацию при удалении блока. Svelte удерживает элемент в DOM до завершения затухания.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Что происходит при нажатии Swap?\\n<script>\\n  import { flip } from \"svelte/animate\";\\n  let items = $state([{ id: 1 }, { id: 2 }]);\\n  function swap() { items = items.slice().reverse(); }\\n</script>\\n<button onclick={swap}>Swap</button>\\n{#each items as item (item.id)}\\n  <p animate:flip>{item.id}</p>\\n{/each}",
    "options": [
      "Происходит ошибка компиляции",
      "Ничего не двигается",
      "Абзацы с ключами анимируются к своим новым позициям",
      "Остаётся только первый элемент"
    ],
    "correctIndex": 2,
    "explanation": "Блок each имеет ключи, поэтому flip может сопоставить элементы после перестановки. Он анимирует абзацы к их новым позициям.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Какой URL выводит этот компонент?\\n<!-- src/routes/about/+page.svelte -->\\n<h1>About</h1>",
    "options": [
      "/src/routes/about",
      "/pages/about",
      "Ничего, пока не появится файл load",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit отображает структуру каталога routes на URL. Файл +page.svelte в каталоге about выводится для /about.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Что выводится по адресу /blog/hello?\\n<!-- src/routes/blog/[slug]/+page.js -->\\nexport const load = ({ params }) => ({ slug: params.slug });\\n<!-- +page.svelte -->\\n<script>\\n  let { data } = $props();\\n</script>\\n<p>{data.slug}</p>",
    "options": [
      "slug",
      "hello",
      "/blog/hello",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Значение динамического сегмента hello доступно как params.slug в функции load. Возвращённый пропс data выводит hello.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Что выводит страница?\\n<!-- +page.js -->\\nexport const load = () => ({ title: \"News\" });\\n<!-- +page.svelte -->\\n<script>\\n  let { data } = $props();\\n</script>\\n<h1>{data.title}</h1>",
    "options": [
      "title",
      "undefined",
      "{data.title}",
      "News"
    ],
    "correctIndex": 3,
    "explanation": "Функция load возвращает title в объекте data. Страница получает этот объект как data и выводит News.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Что происходит при отправке формы?\\n<script>\\n  import { enhance } from \"$app/forms\";\\n</script>\\n<form method=\"POST\" use:enhance>\\n  <button>Save</button>\\n</form>",
    "options": [
      "Всегда происходит полная навигация",
      "Отправка улучшается без полной перезагрузки",
      "Происходит ошибка компиляции",
      "Метод становится GET"
    ],
    "correctIndex": 1,
    "explanation": "Действие enhance перехватывает POST и отправляет его через form actions SvelteKit. Страница не перезагружается полностью.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Что сервер отправляет для этой страницы?\\n<!-- +page.js -->\\nexport const ssr = false;\\n<!-- +page.svelte -->\\n<script>\\n  let text = $state(\"client\");\\n</script>\\n<p>{text}</p>",
    "options": [
      "HTML, содержащий client",
      "Никакой разметки компонента страницы на сервере",
      "Ошибка компиляции",
      "HTML, содержащий слово text"
    ],
    "correctIndex": 1,
    "explanation": "При ssr, равном false, компонент страницы не рендерится на сервере. Его разметка создаётся в браузере.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Что содержит js.code?\\n<script>\\n  import { compile } from \"svelte/compiler\";\\n  const { js } = compile(\"<p>Hi</p>\", { generate: \"client\" });\\n</script>",
    "options": [
      "Исходную разметку",
      "Только разобранное AST",
      "Скомпилированный модуль JavaScript",
      "Только CSS компонента"
    ],
    "correctIndex": 2,
    "explanation": "compile возвращает объект js со сгенерированным JavaScript в его свойстве code. CSS-вывод возвращается отдельно.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Какой массив плагинов правильно запускает это приложение SvelteKit?\\n// vite.config.js\\nimport { sveltekit } from \"@sveltejs/kit/vite\";\\nimport { defineConfig } from \"vite\";\\nexport default defineConfig({ plugins: [sveltekit()] });",
    "options": [
      "plugins: [svelte()]",
      "Плагин не нужен",
      "plugins: [compile()]",
      "plugins: [sveltekit()]"
    ],
    "correctIndex": 3,
    "explanation": "Плагин sveltekit из @sveltejs/kit/vite обеспечивает необходимую интеграцию сборки SvelteKit. Показанная конфигурация корректна.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Что svelte-check сообщает для <Child />?\\n<!-- Child.svelte -->\\n<script lang=\"ts\">\\n  interface Props { count: number }\\n  let { count }: Props = $props();\\n</script>\\n<p>{count}</p>",
    "options": [
      "Ошибок нет",
      "Отсутствует обязательный пропс count",
      "count должен быть строкой",
      "Синтаксис интерфейса недопустим"
    ],
    "correctIndex": 1,
    "explanation": "Интерфейс Props требует count, но родитель не передаёт ни одного пропса. svelte-check сообщает об отсутствии обязательного пропса.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "После рендера и одного нажатия чему равен button.textContent?\\n<!-- Counter.svelte -->\\n<script>\\n  let n = $state(0);\\n</script>\\n<button onclick={() => n++}>Count {n}</button>",
    "options": [
      "Count 0",
      "Count 1",
      "1",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Исходный текст кнопки — Count 0. Нажатие увеличивает n, поэтому реактивная разметка обновляет его до Count 1.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Какой вид в DevTools лучше всего подходит для проверки visible после нажатия?\\n<script>\\n  let visible = $state(false);\\n</script>\\n<button onclick={() => visible = !visible}>Toggle</button>\\n{#if visible}<p>Open</p>{/if}",
    "options": [
      "Сетевые запросы",
      "Дерево компонентов и состояние",
      "CSS-сетка поверх",
      "Анализатор бандла"
    ],
    "correctIndex": 1,
    "explanation": "Svelte DevTools может показывать иерархию компонентов и текущие реактивные значения. Это делает его подходящим для проверки visible после взаимодействия.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Какое предупреждение компилятора наиболее вероятно?\\n<img src=\"cat.png\">\\n<button onclick={() => {}}>Save</button>",
    "options": [
      "У изображения нет атрибута alt",
      "Кнопке нужен класс",
      "Изображению нужен id",
      "Предупреждений нет"
    ],
    "correctIndex": 0,
    "explanation": "Svelte предупреждает об отсутствии альтернативного текста у изображений. Осмысленный alt — часть доступной разметки.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Что эта ссылка просит сделать SvelteKit?\\n<a href=\"/docs\" data-sveltekit-preload-data=\"hover\">Docs</a>",
    "options": [
      "Предзагружать код и данные при наведении",
      "Принудительно перезагружать страницу",
      "Предзагружать только изображения",
      "Отключить клиентскую маршрутизацию"
    ],
    "correctIndex": 0,
    "explanation": "Атрибут preload data сообщает SvelteKit загрузить код и данные целевого маршрута при наведении пользователя. Это ускоряет последующую навигацию.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "sveltekit"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "На какой вид развертывания нацелена эта конфигурация?\\n// svelte.config.js\\nimport adapter from \"@sveltejs/adapter-static\";\\nexport default { kit: { adapter: adapter() } };\\n// +layout.js\\nexport const prerender = true;",
    "options": [
      "Статические файлы",
      "Только Node-сервер",
      "Без результата сборки",
      "Только динамический серверный рендеринг"
    ],
    "correctIndex": 0,
    "explanation": "adapter-static записывает предрендеренные страницы как статические файлы. Настройка prerender делает маршруты пригодными для такого результата.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Что происходит при компиляции этого компонента?\\n<script>\\n  let n = $state(0);\\n  $: doubled = n * 2;\\n</script>\\n<p>{doubled}</p>",
    "options": [
      "Он компилируется без результата",
      "Выдаётся только предупреждение",
      "Это ошибка компиляции в режиме runes",
      "doubled остаётся 0"
    ],
    "correctIndex": 2,
    "explanation": "Использование $state переводит компонент в режим runes. Устаревшие реактивные операторы там запрещены, поэтому компиляция завершается ошибкой.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Что показывается после нажатия Mutate?\\n<script>\\n  let user = $state.raw({ name: \"Ada\" });\\n</script>\\n<button onclick={() => user.name = \"Grace\"}>Mutate</button>\\n<p>{user.name}</p>",
    "options": [
      "Grace",
      "Ada",
      "Ошибка компиляции",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "$state.raw не создаёт прокси для вложенных свойств, поэтому мутация не отслеживается. Переприсвоение user вызвало бы обновление.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Что такое plain?\\n<script>\\n  let user = $state({ name: \"Ada\" });\\n  const plain = $state.snapshot(user);\\n</script>\\n<p>{plain.name}</p>",
    "options": [
      "Реактивный прокси",
      "Обычный объект, содержащий Ada",
      "Стор",
      "Ошибка компиляции"
    ],
    "correctIndex": 1,
    "explanation": "$state.snapshot убирает реактивность у значения и возвращает обычный снимок. Абзац выводит Ada.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Что выводится изначально?\\n<script>\\n  let n = $state(2);\\n  let result = $derived.by(() => {\\n    const values = [];\\n    for (let i = 0; i < n; i++) values.push(i);\\n    return values;\\n  });\\n</script>\\n<p>{result.join(\",\")}</p>",
    "options": [
      "0,1",
      "0,1,2",
      "Пустая строка",
      "Ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by строит массив от 0 до n минус 1. При n, равном 2, объединённый результат — 0,1.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Что записывается в лог после монтирования и одного нажатия?\\n<script>\\n  let id = $state(1);\\n  $effect(() => {\\n    console.log(\"watch\", id);\\n    return () => console.log(\"cleanup\", id);\\n  });\\n</script>\\n<button onclick={() => id = 2}>Next</button>",
    "options": [
      "watch 1, watch 2",
      "cleanup 1, watch 2",
      "watch 1, cleanup 1, watch 2",
      "Только watch 2"
    ],
    "correctIndex": 2,
    "explanation": "Первый запуск записывает watch 1. Перед реакцией на 2 Svelte запускает cleanup 1, затем новый эффект записывает watch 2.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Когда запускается запись в лог?\\n<script>\\n  let n = $state(0);\\n  $effect.pre(() => console.log(\"pre\", n));\\n</script>\\n<button onclick={() => n++}>Add</button>\\n<p>{n}</p>",
    "options": [
      "До обновления DOM",
      "Только после обновления DOM",
      "Только на сервере",
      "Никогда"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre запускается до того, как Svelte применит изменения состояния к DOM. Обычный $effect запускается после обновления DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Какой текст в серверном HTML и после гидратации?\\n<script>\\n  import { onMount } from \"svelte\";\\n  let text = $state(\"server\");\\n  onMount(() => text = \"browser\");\\n</script>\\n<p>{text}</p>",
    "options": [
      "browser, затем browser",
      "server, затем server",
      "server, затем browser",
      "Ничего, затем browser"
    ],
    "correctIndex": 2,
    "explanation": "Серверный рендеринг использует начальное значение server. onMount меняет значение на browser после клиентской гидратации.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Что записывается в лог изначально и после нажатия Change?\\n<script>\\n  function mark(node, value) {\\n    console.log(value);\\n    return { update(next) { console.log(next); } };\\n  }\\n  let label = $state(\"a\");\\n</script>\\n<div use:mark={label}></div>\\n<button onclick={() => label = \"b\"}>Change</button>",
    "options": [
      "Только a",
      "a, затем b",
      "Только b",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Действия получают начальный параметр при монтировании. Изменение параметра вызывает update с новым значением.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Что происходит при нажатии Show?\\n<script>\\n  import { fly } from \"svelte/transition\";\\n  let show = $state(false);\\n</script>\\n<button onclick={() => show = true}>Show</button>\\n{#if show}<p in:fly>Hello</p>{/if}",
    "options": [
      "Абзац влетает внутрь",
      "Абзац вылетает наружу",
      "Происходит ошибка компиляции",
      "Абзац появляется без анимации"
    ],
    "correctIndex": 0,
    "explanation": "Директива in: применяет входящий переход при появлении элемента. Переход fly анимирует это появление.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Что происходит при нажатии Close?\\n<script>\\n  import { slide } from \"svelte/transition\";\\n  let open = $state(true);\\n</script>\\n<button onclick={() => open = false}>Close</button>\\n{#if open}<p out:slide>Panel</p>{/if}",
    "options": [
      "Абзац остаётся навсегда",
      "Абзац уезжает, затем удаляется",
      "Абзац въезжает внутрь",
      "Происходит ошибка компиляции"
    ],
    "correctIndex": 1,
    "explanation": "out:slide применяет исходящий переход при удалении блока. Абзац остаётся во время анимации, а затем удаляется.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Каков результат компиляции?\\n<script>\\n  import { flip } from \"svelte/animate\";\\n  let items = $state([\"a\", \"b\"]);\\n</script>\\n{#each items as item}\\n  <p animate:flip>{item}</p>\\n{/each}",
    "options": [
      "Компилируется и анимируется при монтировании",
      "Ошибка: блок each не имеет ключа",
      "Директива игнорируется",
      "Выдаётся только предупреждение"
    ],
    "correctIndex": 1,
    "explanation": "Анимации требуют блока each с ключом, где анимируемый элемент является прямым потомком. У этого блока each ключа нет.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Что в абзаце, если ни один родитель не устанавливает этот контекст?\\n<script>\\n  import { getContext } from \"svelte\";\\n  const theme = getContext(\"theme\");\\n</script>\\n<p>{theme}</p>",
    "options": [
      "undefined",
      "Ошибка выполнения",
      "light",
      "Ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "getContext возвращает undefined, когда ни один предок не установил ключ. Вызов допустим, поскольку происходит во время инициализации компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Что выводится после нажатия Set?\\n<script>\\n  import { writable, fromStore } from \"svelte/store\";\\n  const source = writable(1);\\n  const count = fromStore(source);\\n</script>\\n<button onclick={() => source.set(2)}>Set</button>\\n<p>{count.current}</p>",
    "options": [
      "1, затем 2",
      "Только 1",
      "Только 2",
      "Ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "fromStore предоставляет текущее значение стора через реактивное свойство current. Обновление исходного стора меняет выводимое значение.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "state-runes"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Что записывает это в лог?\\n<script>\\n  import { writable } from \"svelte/store\";\\n  const n = writable(4);\\n  n.update((v) => v + 1);\\n  n.subscribe((v) => console.log(v));\\n</script>",
    "options": [
      "4",
      "6",
      "5",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "update передаёт 4 в колбэк и сохраняет возвращаемое 5. Подписка после этого сразу записывает 5.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Что записывает в лог этот скрипт?\\n<script>\\n  import { readable } from \"svelte/store\";\\n  const value = readable(0, () => {\\n    console.log(\"start\");\\n    return () => console.log(\"stop\");\\n  });\\n  const unsub = value.subscribe(() => {});\\n  unsub();\\n</script>",
    "options": [
      "stop, затем start",
      "Только start",
      "start, затем stop",
      "Ничего"
    ],
    "correctIndex": 2,
    "explanation": "Первая подписка запускает стор readable и записывает start. Отписка последнего подписчика запускает очистку и записывает stop.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Что записывается в лог?\\n<script>\\n  import { writable, derived } from \"svelte/store\";\\n  const a = writable(1);\\n  const b = writable(2);\\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\\n  total.subscribe((v) => console.log(v));\\n</script>",
    "options": [
      "12",
      "1",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "explanation": "Колбэк derived получает оба исходных значения и складывает их. Подписка записывает вычисленную сумму 3.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Какие маршруты получают эту разметку?\\n<!-- src/routes/+layout.svelte -->\\n<script>\\n  let { children } = $props();\\n</script>\\n<nav>Nav</nav>\\n{@render children()}",
    "options": [
      "Только индексный маршрут",
      "Все дочерние маршруты под src/routes",
      "Только серверные маршруты",
      "Никакие маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Корневной layout оборачивает страницы в своём каталоге и все вложенные маршруты. Сниппет children выводит сопоставленный дочерний маршрут.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Какой URL выводит эту страницу?\\n<!-- src/routes/(admin)/settings/+page.svelte -->\\n<h1>Settings</h1>",
    "options": [
      "/(admin)/settings",
      "/admin/settings",
      "Никакого URL из-за скобок",
      "/settings"
    ],
    "correctIndex": 3,
    "explanation": "Группы маршрутов в скобках организуют файлы, не добавляя сегмент пути. Страница доступна по адресу /settings.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Что происходит во время серверного рендеринга?\\n<!-- +page.server.js -->\\nexport const load = () => {\\n  const width = window.innerWidth;\\n  return { width };\\n};",
    "options": [
      "Работает и возвращает ноль",
      "Завершается ошибкой, поскольку window недоступен на сервере",
      "SvelteKit заменяет window на document",
      "Происходит ошибка компиляции"
    ],
    "correctIndex": 1,
    "explanation": "Серверные функции load работают в Node, где window не существует. Браузерные API следует использовать в универсальном коде load с защитой для браузера.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Какой form action запускается при отправке?\\n<!-- +page.svelte -->\\n<form method=\"POST\" action=\"?/save\">\\n  <button>Save</button>\\n</form>\\n<!-- +page.server.js -->\\nexport const actions = { save: () => ({ saved: true }) };",
    "options": [
      "Действие по умолчанию",
      "Действие save",
      "Никакого действия, поскольку в URL есть запрос",
      "Ошибка компиляции"
    ],
    "correctIndex": 1,
    "explanation": "Запрос action выбирает именованное действие save в серверном модуле страницы. SvelteKit вызывает это действие для POST-запроса.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Какой rune Svelte 5 заменяет export let для пропсов компонента?",
    "options": [
      "$state",
      "$props",
      "$derived",
      "$bindable"
    ],
    "correctIndex": 1,
    "explanation": "В режиме runes конструкция let { ... } = $props() читает объект пропсов. export let — устаревший вариант.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "runes"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Что $bindable разрешает делать с пропсом компонента?",
    "options": [
      "Доступ только для чтения",
      "Автоматические производные значения",
      "Двустороннюю привязку от родителя",
      "Пропсы только для сервера"
    ],
    "correctIndex": 2,
    "explanation": "$bindable позволяет родителю использовать bind: с этим пропсом. Значение по умолчанию можно указать в вызове.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Какой rune вычисляет значение с помощью функции из нескольких операторов?",
    "options": [
      "$derived.by",
      "$state.raw",
      "$effect.pre",
      "$props"
    ],
    "correctIndex": 0,
    "explanation": "$derived.by принимает функцию и пересчитывает её результат при изменении зависимостей. $derived предназначен для одного выражения.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Когда колбэк $effect запускается в Svelte 5?",
    "options": [
      "Во время компиляции",
      "До выполнения скрипта компонента",
      "Только во время серверного рендеринга",
      "После обновления DOM"
    ],
    "correctIndex": 3,
    "explanation": "Эффекты запускаются после монтирования и после обновлений DOM, вызванных изменениями состояния. Они не запускаются во время SSR.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Какова цель $effect.pre?",
    "options": [
      "Запускать эффекты только один раз",
      "Запускаться до обновления DOM",
      "Заменять $derived",
      "Отключать реактивность"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre запускается до обновления DOM, что полезно для чтения макета перед изменением. Обычный $effect запускается после.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Каким синтаксисом обозначается устаревший реактивный оператор в Svelte?",
    "options": [
      "@reactive",
      "::",
      "$:",
      "#reactive"
    ],
    "correctIndex": 2,
    "explanation": "Метка, начинающаяся с $:, повторно запускается при изменении её зависимостей в устаревшем режиме. Режим runes отклоняет её.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "В каком файле находится серверная функция load для конкретной страницы в SvelteKit?",
    "options": [
      "+page.server.js",
      "+page.js",
      "+layout.js",
      "+server.js"
    ],
    "correctIndex": 0,
    "explanation": "+page.server.js экспортирует функцию load, которая работает только на сервере. Load в +page.js универсальна.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Какие данные может возвращать серверная функция load в SvelteKit?",
    "options": [
      "Только строки",
      "Только числа",
      "Функции и классы",
      "Сериализуемые данные"
    ],
    "correctIndex": 3,
    "explanation": "Результаты серверной load должны быть сериализуемыми, поскольку они передаются в браузер. Промисы могут передаваться потоком как особый случай.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Где определяются именованные form actions в SvelteKit?",
    "options": [
      "+page.svelte",
      "+page.server.js",
      "+layout.js",
      "hooks.server.js"
    ],
    "correctIndex": 1,
    "explanation": "Именованные действия экспортируются из +page.server.js и адресуются через action=\"?/name\".",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Что use:enhance добавляет форме SvelteKit?",
    "options": [
      "Серверную валидацию",
      "Автоматические CSRF-токены",
      "Отправку на клиенте без полной перезагрузки",
      "Статический предрендеринг"
    ],
    "correctIndex": 2,
    "explanation": "use:enhance перехватывает отправку и применяет результат действия без полной навигации. Обычная форма по-прежнему работает, если у пользователя нет JavaScript.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Какой экспорт отключает клиентский рендеринг в SvelteKit?",
    "options": [
      "export const ssr = false",
      "export const prerender = false",
      "export const ssr = true",
      "export const csr = false"
    ],
    "correctIndex": 3,
    "explanation": "csr = false предотвращает клиентскую гидратацию и JavaScript для страницы. ssr управляет генерацией серверного HTML.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Какая опция страницы предрендерит маршрут во время сборки?",
    "options": [
      "export const prerender = true",
      "export const ssr = false",
      "export const csr = true",
      "export const trailingSlash = \"always\""
    ],
    "correctIndex": 0,
    "explanation": "prerender = true заставляет SvelteKit генерировать статический HTML для маршрута во время сборки.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Какая функция из svelte/compiler преобразует исходник компонента в JavaScript?",
    "options": [
      "parse",
      "preprocess",
      "compile",
      "walk"
    ],
    "correctIndex": 2,
    "explanation": "compile возвращает объект с js.code, css и warnings. parse создаёт только AST.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Что делает generate: \"server\" в вызове compile?",
    "options": [
      "Выдаёт код DOM для браузера",
      "Выдаёт код, готовый к SSR",
      "Пропускает компиляцию",
      "Генерирует только CSS"
    ],
    "correctIndex": 1,
    "explanation": "Опция generate выбирает client (по умолчанию), server или false. Серверный результат используется для серверного рендеринга.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Какой модуль предоставляет плагин Vite для проекта SvelteKit?",
    "options": [
      "svelte-loader",
      "vite-plugin-svelte",
      "@sveltejs/vite-plugin-svelte-kit",
      "@sveltejs/kit/vite"
    ],
    "correctIndex": 3,
    "explanation": "SvelteKit интегрируется с Vite через плагин @sveltejs/kit/vite. Он оборачивает нижележащий плагин Svelte для Vite.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Какой официальный адаптер создаёт полностью статический сайт?",
    "options": [
      "@sveltejs/adapter-static",
      "@sveltejs/adapter-node",
      "@sveltejs/adapter-vercel",
      "@sveltejs/adapter-bun"
    ],
    "correctIndex": 0,
    "explanation": "adapter-static генерирует статические файлы для хостингов, которые раздают только ресурсы. Маршруты должны быть предрендеряемыми или использовать запасной вариант.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Какой тестовый раннер Svelte рекомендует в документации для проектов на Vite?",
    "options": [
      "Jest",
      "Mocha",
      "Vitest",
      "QUnit"
    ],
    "correctIndex": 2,
    "explanation": "Руководство по тестированию рекомендует Vitest для проектов на базе Vite. Для сквозных тестов предлагаются Playwright или Cypress.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Какой API Svelte 5 монтирует компонент в модульном тесте?",
    "options": [
      "new Component()",
      "mount(Component, { target })",
      "renderComponent()",
      "createComponent()"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 экспортирует mount из пакета svelte. Он принимает компонент и опции, включая целевой элемент.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Какая команда VS Code запускает терминал с отладчиком для SvelteKit?",
    "options": [
      "Terminal: New Terminal",
      "Tasks: Run Task",
      "Debug: Start Debugging",
      "Debug: JavaScript Debug Terminal"
    ],
    "correctIndex": 3,
    "explanation": "JavaScript Debug Terminal запускает npm run dev с точками останова в клиентском или серверном коде. Он открывается из палитры команд.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Что живая область (live region) SvelteKit объявляет после клиентской навигации?",
    "options": [
      "Новый заголовок страницы",
      "Полный HTML body",
      "Имя функции load",
      "Параметры маршрута"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit читает новый <title> для своей живой области. У каждой страницы должен быть уникальный описательный заголовок.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "После клиентской навигации какой элемент SvelteKit фокусирует по умолчанию?",
    "options": [
      "Первую ссылку",
      "Элемент <main>",
      "Элемент <body>",
      "Ранее сфокусированный элемент"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit фокусирует <body>, чтобы имитировать полную загрузку страницы. Элемент с autofocus имеет приоритет.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Какая функция SvelteKit заранее загружает код и данные для возможной навигации?",
    "options": [
      "Хеширование ресурсов",
      "Предзагрузка ссылок",
      "Объединение запросов",
      "Заголовки Server-Timing"
    ],
    "correctIndex": 1,
    "explanation": "Опции ссылок могут предзагружать код и данные, необходимые для навигации. Новые приложения включают это на элементе body.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Что такое waterfall в контексте производительности SvelteKit?",
    "options": [
      "CSS-анимация",
      "Неудачный предрендеринг",
      "Пользовательский адаптер",
      "Цепочка зависимых запросов"
    ],
    "correctIndex": 3,
    "explanation": "Waterfall — это цепочка последовательных запросов, где каждый зависит от предыдущего ответа. Предзагрузка и серверные функции load помогают избежать этого.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Какое предупреждение компилятора выдаётся для кликабельного div без поддержки клавиатуры?",
    "options": [
      "a11y-no-noninteractive-element-interactions",
      "css-unused-selector",
      "state_referenced_locally",
      "a11y-missing-alt"
    ],
    "correctIndex": 0,
    "explanation": "Svelte проверяет доступность во время компиляции и отмечает неинтерактивные элементы с обработчиками взаимодействия. Предпочтительнее кнопка или добавьте роли и обработчики клавиатуры.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Какой атрибут включает TypeScript в скрипте компонента Svelte?",
    "options": [
      "type=\"typescript\"",
      "language=\"ts\"",
      "lang=\"ts\"",
      "ts"
    ],
    "correctIndex": 2,
    "explanation": "<script lang=\"ts\"> помечает скрипт для обработки TypeScript. svelte-check проверяет результат.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Какая команда сообщает о диагностике типов и доступности внутри файлов .svelte?",
    "options": [
      "tsc --noEmit",
      "svelte-check",
      "svelte-build",
      "npm run lint"
    ],
    "correctIndex": 1,
    "explanation": "svelte-check анализирует компоненты Svelte на проблемы TypeScript и доступности. Он дополняет tsc для обычных файлов TS.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "accessibility"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Какой хук SvelteKit может устанавливать язык страницы для каждого запроса в app.html?",
    "options": [
      "handleError",
      "reroute",
      "load",
      "handle"
    ],
    "correctIndex": 3,
    "explanation": "Хук handle может использовать transformPageChunk, чтобы заменить заполнитель в app.html. Это позволяет задавать атрибут языка на основе запроса.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "sveltekit"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Что делает fail(400, data) в form action SvelteKit?",
    "options": [
      "Возвращает data со статусом 400",
      "Выбрасывает ошибку 500",
      "Перенаправляет на другую страницу",
      "Останавливает клиентский JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "fail возвращает данные валидации с кодом состояния не 2xx, чтобы форма могла показать ошибки. Это не раскручивает стек, как исключение.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Какая функция SvelteKit выполняет перенаправление из функции load или действия?",
    "options": [
      "error",
      "goto",
      "redirect",
      "invalidate"
    ],
    "correctIndex": 2,
    "explanation": "redirect выбрасывает ответ перенаправления, который обрабатывает SvelteKit. error аналогично выбрасывает HTTP-ошибку.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Какая пара функций передаёт значения вниз по дереву компонентов без пропсов?",
    "options": [
      "createEventDispatcher / on",
      "setContext / getContext",
      "mount / unmount",
      "goto / invalidate"
    ],
    "correctIndex": 1,
    "explanation": "setContext сохраняет значение для потомков, а getContext извлекает его. Контекст устанавливается во время инициализации компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Что возвращает метод subscribe стора Svelte?",
    "options": [
      "Текущее значение",
      "Производный стор",
      "Промис",
      "Функцию отписки"
    ],
    "correctIndex": 3,
    "explanation": "subscribe сразу вызывает колбэк с текущим значением и возвращает функцию отписки. Синтаксис $store использует это под капотом.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Какой префикс автоматически подписывает на стор в компоненте Svelte?",
    "options": [
      "$",
      "#",
      "@",
      "&"
    ],
    "correctIndex": 0,
    "explanation": "Стор, на который ссылаются как $store, автоматически подписывается и отписывается компилятором. Это работает для стор-переменных верхнего уровня.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Какой помощник стора строит значение из других сторов?",
    "options": [
      "writable",
      "readable",
      "derived",
      "get"
    ],
    "correctIndex": 2,
    "explanation": "derived объединяет сторы и преобразует их значения. Он возвращает readable-стор, который обновляется при изменении источников.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Какая устаревшая директива пересылает DOM-событие от ребёнка к родителю?",
    "options": [
      "onclick",
      "on:click",
      "createEventDispatcher",
      "dispatchEvent"
    ],
    "correctIndex": 1,
    "explanation": "В устаревшем режиме on:click без обработчика пересылает событие родителю. Svelte 5 заменяет это колбэк-пропсами.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Какой устаревший модификатор предотвращает действие события по умолчанию?",
    "options": [
      "|stopPropagation",
      "|once",
      "|passive",
      "|preventDefault"
    ],
    "correctIndex": 3,
    "explanation": "on:submit|preventDefault вызывает preventDefault для события. Модификаторы можно цепочкой указывать в устаревшем синтаксисе.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Какой синтаксис Svelte 5 прикрепляет обработчик нажатия?",
    "options": [
      "onclick={fn}",
      "on:click={fn}",
      "click={fn}",
      "@click={fn}"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 использует атрибуты событий, такие как onclick. Устаревшие директивы on: по-прежнему работают, но устарели.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Какой атрибут создаёт двустороннюю привязку для текстового поля ввода?",
    "options": [
      "value={text}",
      "on:input",
      "bind:value",
      "use:value"
    ],
    "correctIndex": 2,
    "explanation": "bind:value удерживает переменную синхронизированной со значением поля ввода. Svelte добавляет слушатель события автоматически.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Какой блок выводит разметку только при истинном условии?",
    "options": [
      "#each",
      "#if",
      "#key",
      "#await"
    ],
    "correctIndex": 1,
    "explanation": "{#if condition} выводит своих потомков, когда условие истинно. Его можно сочетать с {:else}.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "В блоке each какова цель ключа?",
    "options": [
      "Сортировка элементов",
      "Ограничение числа элементов",
      "Применение классов CSS",
      "Идентификация элементов между обновлениями"
    ],
    "correctIndex": 3,
    "explanation": "Ключ сообщает Svelte, какой элемент какой при изменении списка, поэтому узлы можно перемещать вместо пересоздания.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Какая функция Svelte 5 предоставляет именованные повторно используемые блоки разметки?",
    "options": [
      "Сниппеты",
      "Действия",
      "Переходы",
      "Сторы"
    ],
    "correctIndex": 0,
    "explanation": "Сниппеты, объявленные через {#snippet name()}, выводятся через {@render name()}. Они заменяют устаревшие слоты в режиме runes.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Как CSS ограничивается одним компонентом Svelte?",
    "options": [
      "С помощью :global",
      "Добавлением атрибута module",
      "Svelte автоматически ограничивает селекторы",
      "Импортом файла CSS"
    ],
    "correctIndex": 2,
    "explanation": "Svelte добавляет сгенерированный класс и переписывает селекторы, чтобы стили применялись только внутри компонента. :global отключает это.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "В каком каталоге находятся файлы маршрутов +page.svelte в SvelteKit?",
    "options": [
      "src/lib",
      "src/routes",
      "static",
      "src/app.html"
    ],
    "correctIndex": 1,
    "explanation": "src/routes отображает файлы на пути URL. +page.svelte выводит интерфейс для этого маршрута.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Какая функция жизненного цикла Svelte запускается после первого монтирования компонента?",
    "options": [
      "onDestroy",
      "beforeUpdate",
      "afterUpdate",
      "onMount"
    ],
    "correctIndex": 3,
    "explanation": "onMount регистрирует колбэк, который запускается при добавлении компонента в DOM. Он не запускается во время серверного рендеринга.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Что такое действие Svelte, используемое с use:?",
    "options": [
      "Функция, получающая DOM-узел",
      "Класс CSS",
      "Пропс компонента",
      "Префикс стора"
    ],
    "correctIndex": 0,
    "explanation": "Действие — это функция, вызываемая с DOM-узлом при монтировании. Она может возвращать обработчики update и destroy.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Какая директива применяет входящий/исходящий переход к элементу?",
    "options": [
      "animate:fade",
      "use:fade",
      "transition:fade",
      "bind:fade"
    ],
    "correctIndex": 2,
    "explanation": "transition: применяет переход при появлении или исчезновении элемента из DOM. animate: предназначен для перестановки списков с ключами.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Какая директива анимирует перестановку элементов keyed each?",
    "options": [
      "transition:",
      "animate:",
      "use:",
      "class:"
    ],
    "correctIndex": 1,
    "explanation": "animate: работает только на элементе, который является непосредственным потомком блока each с ключом. Она анимирует изменения позиции.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Какой тег Svelte ставит выполнение на паузу в отладчике при изменении значения?",
    "options": [
      "@debug",
      "@console",
      "#debug",
      "{@debug}"
    ],
    "correctIndex": 3,
    "explanation": "Тег {@debug value} действует как оператор debugger при каждом изменении значения. Он предназначен для разработки.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Что включает запуск Vite с NODE_OPTIONS=\"--inspect\"?",
    "options": [
      "Отладку Node.js в Chrome DevTools",
      "Статический предрендеринг",
      "Проверку типов",
      "Минификацию CSS"
    ],
    "correctIndex": 0,
    "explanation": "Флаг --inspect позволяет Chrome или Edge подключить выделенный отладчик Node.js. Точки останова можно ставить в серверном коде.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Какой инструмент предлагают для поиска крупнейших пакетов в бандле?",
    "options": [
      "svelte-check",
      "adapter-static",
      "rollup-plugin-visualizer",
      "PageSpeed Insights"
    ],
    "correctIndex": 2,
    "explanation": "rollup-plugin-visualizer сообщает размеры модулей. PageSpeed Insights вместо этого анализирует развёрнутый сайт.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Какая функция SvelteKit группирует запросы fetch из отдельных серверных функций load в один запрос?",
    "options": [
      "Разделение кода",
      "Объединение запросов",
      "Хеширование файлов",
      "Заголовки Server-Timing"
    ],
    "correctIndex": 1,
    "explanation": "Объединение запросов объединяет fetch, сделанные отдельными серверными функциями load, в один запрос браузера. Параллельная загрузка применяется к универсальным функциям load.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Что выводит абзац?\n<script>\n  let count = $state(2);\n  count += 3;\n</script>\n<p>{count}</p>",
    "options": [
      "5",
      "2",
      "3",
      "{count}"
    ],
    "correctIndex": 0,
    "explanation": "Присваивание обновляет реактивное состояние до рендера, поэтому абзац показывает 5.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "template-syntax"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Что показывается в абзаце?\n<script>\n  let a = $state(4);\n  let b = $derived(a + 1);\n  a = 10;\n</script>\n<p>{b}</p>",
    "options": [
      "5",
      "10",
      "11",
      "a + 1"
    ],
    "correctIndex": 2,
    "explanation": "$derived читает текущее значение a, которое после присваивания равно 10, поэтому b равно 11.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Что делает этот компонент при монтировании?\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>",
    "options": [
      "Ничего не записывается",
      "Один раз записывает 0 после монтирования",
      "Дважды записывает 0",
      "Записывает undefined"
    ],
    "correctIndex": 1,
    "explanation": "Эффект запускается один раз после монтирования и записывает начальное значение. Позже он перезапускается при изменении n.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Что выводит Child при использовании как <Child />?\n<!-- Child.svelte -->\n<script>\n  let { label = \"Guest\" } = $props();\n</script>\n<p>{label}</p>",
    "options": [
      "undefined",
      "label",
      "Ничего",
      "Guest"
    ],
    "correctIndex": 3,
    "explanation": "Деструктуризация со значением по умолчанию даёт пропсу запасное значение, когда родитель ничего не передаёт.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Что происходит с абзацем по мере ввода пользователя?\n<script>\n  let text = $state(\"hi\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>",
    "options": [
      "Начинается с hi и отслеживает поле ввода",
      "Остаётся пустым",
      "Навсегда остаётся hi",
      "Это ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "bind:value удерживает text синхронизированным с элементом ввода, а абзац читает то же реактивное состояние.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Какой абзац выводится?\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}\n  <p>Yes</p>\n{:else}\n  <p>No</p>\n{/if}",
    "options": [
      "Yes",
      "Оба",
      "No",
      "Ничего"
    ],
    "correctIndex": 2,
    "explanation": "ok имеет значение false, поэтому ветка else выводит абзац с No.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Что выводит этот блок each?\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}",
    "options": [
      "1: a и 2: b",
      "0: a и 1: b",
      "a и b",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Необязательная переменная индекса начинается с нуля, что даёт 0: a и 1: b.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Какова начальная выводимая разметка?\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>{n}</button>",
    "options": [
      "<button>1</button>",
      "<button>n</button>",
      "Ничего",
      "<button>0</button>"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик ещё не запускался, поэтому кнопка изначально показывает текущее значение состояния 0.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "state-runes"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Что здесь делает модификатор once?\n<script>\n  let n = 0;\n</script>\n<button on:click|once={() => n++}>{n}</button>",
    "options": [
      "Запускает обработчик не более одного раза",
      "Предотвращает действие по умолчанию",
      "Останавливает распространение",
      "Вызывает ошибку компиляции"
    ],
    "correctIndex": 0,
    "explanation": "В устаревшем синтаксисе |once удаляет слушатель после его первого вызова.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Что показывает абзац?\n<script>\n  let x = 3;\n  $: y = x * 3;\n</script>\n<p>{y}</p>",
    "options": [
      "3",
      "9 только после нажатия",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Устаревший реактивный оператор запускается с начальным значением x и присваивает 9 переменной y.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Что происходит при компиляции этого компонента?\n<script>\n  let x = $state(1);\n  $: y = x * 2;\n</script>",
    "options": [
      "Выводится 2",
      "Это ошибка компиляции в режиме runes",
      "Записывается только предупреждение",
      "Создаётся стор"
    ],
    "correctIndex": 1,
    "explanation": "Использование $state включает режим runes, который запрещает устаревшие реактивные операторы. Вместо этого используйте $derived.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Какую разметку создаёт этот сниппет?\n{#snippet row(text)}\n  <li>{text}</li>\n{/snippet}\n<ul>{@render row(\"A\")}</ul>",
    "options": [
      "<ul>{text}</ul>",
      "Ничего",
      "Ошибка компиляции",
      "<ul><li>A</li></ul>"
    ],
    "correctIndex": 3,
    "explanation": "Сниппет выводится с аргументом A и создаёт элемент списка внутри ul.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Что выводит родитель?\n<!-- Child.svelte -->\n<div><slot /></div>\n<!-- Parent.svelte -->\n<Child>Hello</Child>",
    "options": [
      "<div>Hello</div>",
      "<div><slot /></div>",
      "<div></div>",
      "Ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "Устаревший контент слота от родителя заменяет элемент слота внутри ребёнка.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Что Svelte делает с этим блоком стилей?\n<p class=\"note\">Hi</p>\n<style>\n  .note { color: red; }\n</style>",
    "options": [
      "Применяет красный цвет к каждому .note на странице",
      "Удаляет стиль",
      "Добавляет сгенерированный класс, чтобы красным был только этот компонент",
      "Выбрасывает ошибку компиляции"
    ],
    "correctIndex": 2,
    "explanation": "Svelte переписывает селектор сгенерированным классом, чтобы стили были ограничены этим компонентом.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Что показывает абзац?\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(1);\n</script>\n<p>{$n}</p>",
    "options": [
      "$n",
      "1",
      "undefined",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Префикс $ автоматически подписывается на стор и читает его текущее значение 1.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Что выводится в абзаце?\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const d = derived(n, ($n) => $n * 5);\n</script>\n<p>{$d}</p>",
    "options": [
      "2",
      "$n * 5",
      "undefined",
      "10"
    ],
    "correctIndex": 3,
    "explanation": "derived преобразует значение стора 2 через колбэк и даёт 10.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Что выводит Child?\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"theme\", \"dark\");\n</script>\n<Child />\n<script>\n  let theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>",
    "options": [
      "dark",
      "theme",
      "undefined",
      "Ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "setContext делает значение доступным потомкам, а getContext извлекает его в Child.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Когда появляется запись в логе?\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>",
    "options": [
      "Во время серверного рендеринга",
      "Во время компиляции",
      "После монтирования компонента",
      "Никогда"
    ],
    "correctIndex": 2,
    "explanation": "Колбэки onMount запускаются только в браузере после добавления компонента в DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Что делает это действие?\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />",
    "options": [
      "Скрывает поле ввода",
      "Фокусирует поле ввода при монтировании",
      "Выбрасывает ошибку компиляции",
      "Привязывает значение поля ввода"
    ],
    "correctIndex": 1,
    "explanation": "Действие получает DOM-узел при монтировании, поэтому вызов focus ставит курсор в поле ввода.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Что происходит, когда show становится false?\n<script>\n  import { fade } from \"svelte/transition\";\n  let show = $state(true);\n</script>\n{#if show}\n  <p transition:fade>Hi</p>\n{/if}",
    "options": [
      "Ничего не меняется",
      "Страница переходит по адресу",
      "Происходит ошибка компиляции",
      "Абзац затухает перед удалением"
    ],
    "correctIndex": 3,
    "explanation": "Переход на элементе внутри блока if воспроизводится при его появлении или исчезновении из DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Что здесь делает animate:flip?\n<script>\n  import { flip } from \"svelte/animate\";\n  let list = $state([1, 2]);\n</script>\n{#each list as n (n)}\n  <p animate:flip>{n}</p>\n{/each}",
    "options": [
      "Анимирует позицию при перестановке элементов с ключами",
      "Затуханием показывает элементы",
      "Сортирует список по алфавиту",
      "Вызывает ошибку компиляции"
    ],
    "correctIndex": 0,
    "explanation": "flip анимирует перемещение элементов keyed each при изменении их порядка.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Что попадает в +page.svelte по адресу /items/42?\n// +page.server.js\nexport function load({ params }) {\n  return { id: params.id };\n}",
    "options": [
      "{ params }",
      "undefined",
      "{ id: \"42\" }",
      "Промис"
    ],
    "correctIndex": 2,
    "explanation": "Результат серверной load становится данными страницы, поэтому id — это параметр маршрута 42.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Каков результат этой функции load?\n// +page.server.js\nexport function load() {\n  return { fn: () => 1 };\n}",
    "options": [
      "Выводится 1",
      "Ошибка, поскольку данные должны быть сериализуемыми",
      "Результат игнорируется",
      "Компилируется с предупреждением"
    ],
    "correctIndex": 1,
    "explanation": "Серверные данные load должны быть сериализуемыми для передачи в браузер, поэтому функции возвращать нельзя.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Что происходит при нажатии кнопки?\n<!-- +page.svelte -->\n<form method=\"POST\" action=\"?/save\" use:enhance>\n  <button>Save</button>\n</form>\n<!-- +page.server.js exports save -->",
    "options": [
      "Полная перезагрузка страницы",
      "Запрос не выполняется",
      "Происходит ошибка компиляции",
      "Клиентская отправка обновляет страницу"
    ],
    "correctIndex": 3,
    "explanation": "use:enhance перехватывает POST и применяет результат действия без полной навигации.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Что возвращает это действие формы?\n// +page.server.js\nexport async function save({ request }) {\n  const data = await request.formData();\n  return fail(400, { error: \"Missing\" });\n}",
    "options": [
      "Данные валидации со статусом 400",
      "Ошибка 500",
      "Перенаправление на главную страницу",
      "Только предупреждение компилятора"
    ],
    "correctIndex": 0,
    "explanation": "fail возвращает данные и код состояния не 2xx, чтобы страница могла показать сообщение об ошибке.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Что отправляется в браузер?\n// +page.js\nexport const ssr = false;\nexport const csr = true;",
    "options": [
      "Полностью отрендеренный HTML с сервера",
      "Вообще никакого HTML",
      "Пустая оболочка, которую рендерит браузер",
      "Предрендеренный статический HTML"
    ],
    "correctIndex": 2,
    "explanation": "При отключённом ssr сервер отправляет оболочку, а браузер рендерит страницу с помощью клиентского JavaScript.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Что происходит в браузере?\n// +layout.js\nexport const csr = false;",
    "options": [
      "HTML не генерируется",
      "Никакой клиентский JavaScript не гидратирует страницу",
      "Страница предрендерится",
      "Гидратация всё равно происходит"
    ],
    "correctIndex": 1,
    "explanation": "csr = false предотвращает загрузку клиентского JavaScript для страницы в SvelteKit.",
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
      "Только code",
      "Только ast",
      "Только html",
      "js, css, warnings, metadata"
    ],
    "correctIndex": 3,
    "explanation": "compile возвращает js, css, warnings и metadata независимо от режима generate.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Что предоставляет плагин sveltekit?\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });",
    "options": [
      "Компиляцию Svelte и интеграцию маршрутизации SvelteKit",
      "Только проверку типов",
      "Только генератор статического сайта",
      "Только минификацию CSS"
    ],
    "correctIndex": 0,
    "explanation": "Плагин подключает компилятор Svelte и рантайм SvelteKit к Vite для разработки и сборки.",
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
      "Работает без ошибок",
      "Преобразуется в строку",
      "svelte-check сообщает об ошибке типа",
      "Выбрасывает ошибку во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Аннотации TypeScript в скрипте lang=\"ts\" проверяются svelte-check, который сообщает о присваивании строки.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "state-runes"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Что здесь делает flushSync?\nimport { mount, flushSync } from \"svelte\";\nimport { expect, test } from \"vitest\";\nimport Counter from \"./Counter.svelte\";\ntest(\"counter\", () => {\n  const c = mount(Counter, { target: document.body });\n  document.querySelector(\"button\").click();\n  flushSync();\n});",
    "options": [
      "Сбрасывает DOM на диск",
      "Синхронно выполняет ожидающие обновления Svelte",
      "Сбрасывает все сторы",
      "Запускает dev-сервер"
    ],
    "correctIndex": 1,
    "explanation": "Svelte группирует обновления в микротаск; flushSync применяет их немедленно, чтобы могли выполняться утверждения.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Что делает тест?\nimport { render, screen } from \"@testing-library/svelte\";\nimport userEvent from \"@testing-library/user-event\";\nimport { test } from \"vitest\";\ntest(\"click\", async () => {\n  const user = userEvent.setup();\n  render(Button);\n  await user.click(screen.getByRole(\"button\"));\n});",
    "options": [
      "Проверяет типы TypeScript",
      "Запускает Playwright",
      "Предрендерит страницу",
      "Имитирует нажатие пользователя на кнопку"
    ],
    "correctIndex": 3,
    "explanation": "userEvent.setup создаёт пользователя, который отправляет реалистичные события отрендеренному компоненту.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Что делает этот тег?\n<script>\n  let n = $state(1);\n</script>\n{@debug n}\n<p>{n}</p>",
    "options": [
      "Ставит на паузу в отладчике при изменении n",
      "Выдаёт предупреждение компилятора",
      "Печатает n в абзац",
      "Отключает гидратацию"
    ],
    "correctIndex": 0,
    "explanation": "Тег {@debug} вызывает отладчик при каждом изменении его аргумента для отладки во время разработки.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Что включает эта команда?\nNODE_OPTIONS=\"--inspect\" npm run dev",
    "options": [
      "Статический предрендеринг",
      "Проверку типов",
      "Отладку Node.js в Chrome DevTools",
      "Минификацию CSS"
    ],
    "correctIndex": 2,
    "explanation": "Флаг inspect открывает порт отладки Node.js, к которому могут подключиться DevTools Chrome или Edge.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Для чего SvelteKit использует этот заголовок?\n<!-- +page.svelte -->\n<svelte:head>\n  <title>Inbox</title>\n</svelte:head>",
    "options": [
      "Генерацию классов CSS",
      "Объявление маршрутов после навигации",
      "Выбор адаптера",
      "Именование функций load"
    ],
    "correctIndex": 1,
    "explanation": "Живая область SvelteKit читает заголовок страницы после клиентской навигации, чтобы программы чтения с экрана знали, что страница изменилась.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "routing"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "Что сообщает компилятор?\n<div onclick={() => count++}>Click</div>",
    "options": [
      "Ошибка выполнения TypeError",
      "Ошибка TypeScript",
      "Ничего",
      "Предупреждение о доступности"
    ],
    "correctIndex": 3,
    "explanation": "Проверки доступности Svelte во время компиляции отмечают обработчики нажатия на неинтерактивных элементах. Вместо этого используйте кнопку.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Зачем здесь устанавливать атрибут lang?\n<!-- src/app.html -->\n<html lang=\"en\">\n  <head>%sveltekit.head%</head>\n  <body>%sveltekit.body%</body>\n</html>",
    "options": [
      "Это помогает вспомогательным технологиям правильно произносить контент",
      "Это включает предрендеринг",
      "Это выбирает адаптер",
      "Это меняет маршрутизацию"
    ],
    "correctIndex": 0,
    "explanation": "Язык документа сообщает программам чтения с экрана, какие правила произношения использовать.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Что происходит с этой функцией load?\n// +page.server.js\nexport async function load() {\n  const slow = Promise.resolve(\"later\");\n  return { slow };\n}",
    "options": [
      "Функция load выбрасывает ошибку",
      "Страница ждёт и показывает later",
      "Данные поступают потоком после навигации",
      "Промис сериализуется как объект"
    ],
    "correctIndex": 2,
    "explanation": "Серверные функции load могут возвращать промисы, чьи разрешённые значения поступают в страницу потоком после навигации.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "import heavy from \"./heavy.js\";\n// heavy используется только внутри блока if\n// Что улучшит размер начального бандла?",
    "options": [
      "Добавить больше статических импортов",
      "Использовать динамический import() внутри if",
      "Отключить ssr",
      "Перейти на adapter-static"
    ],
    "correctIndex": 1,
    "explanation": "Статические импорты включаются в бандл заранее; динамический import загружает модуль только при необходимости.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Какой результат создаётся?\n// vite.config.js\nexport default defineConfig({\n  plugins: [sveltekit({ adapter: adapterStatic() })]\n});",
    "options": [
      "Node-сервер",
      "Cloudflare Worker",
      "Никакого результата",
      "Статические файлы для статического хостинга"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static записывает предрендеренные HTML и ресурсы, подходящие для статического хостинга.",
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
      "Child рендерится с name Ada",
      "Выбрасывает ошибку, поскольку пропсы не объявлены",
      "Ничего не рендерится",
      "Создаётся стор"
    ],
    "correctIndex": 0,
    "explanation": "Атрибуты компонента передаются как пропсы. Child может прочитать name с помощью $props().",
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
      "Один span с 1,2",
      "Ошибка компиляции",
      "Два span со значениями 1 и 2",
      "Пустой вывод"
    ],
    "correctIndex": 2,
    "explanation": "Блок each выводит своё тело один раз для каждого элемента массива, создавая два span.",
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
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Фигурные скобки вычисляют выражение JavaScript, поэтому текст — Value: 6.",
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
    "explanation": "Цикл вычисляет факториал 3, то есть 6, а $derived.by кэширует результат.",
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
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "$state глубоко проксирует обычные объекты, поэтому вложенные мутации отслеживаются, и абзац показывает Grace.",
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
      "Обновляется только ребёнок",
      "Происходит ошибка компиляции",
      "Родитель и ребёнок остаются синхронизированными",
      "Обновляется только родитель"
    ],
    "correctIndex": 2,
    "explanation": "$bindable позволяет родителю привязываться к пропсу, поэтому оба используют одно и то же значение.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Что выводится по адресу /blog/hello?\n// src/routes/blog/[slug]/+page.svelte\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>{page.params.slug}</p>",
    "options": [
      "[slug]",
      "hello",
      "/blog/hello",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Параметр маршрута slug читается из состояния страницы и равен hello для этого URL.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Что происходит при навигации?\n// +page.server.js\nexport function load() {\n  error(404, \"Not found\");\n}",
    "options": [
      "Выводится пустая страница",
      "Перенаправляет на главную",
      "Происходит ошибка компиляции",
      "Страница ошибки выводится со статусом 404"
    ],
    "correctIndex": 3,
    "explanation": "error выбрасывает HTTP-ошибку, которую SvelteKit перехватывает и выводит через страницу ошибки.",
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
      "Выводит 0, когда пропс не передаётся",
      "Ошибка типа",
      "Выводит undefined",
      "Ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "Значение по умолчанию при деструктуризации даёт 0, когда необязательный пропс отсутствует.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Что происходит во время сборки?\n// +layout.js\nexport const prerender = true;\n// adapter-static is configured",
    "options": [
      "Каждый запрос рендерится на сервере",
      "Приложение становится только клиентским",
      "Маршруты генерируются как статические HTML-файлы",
      "Требуется Node-сервер"
    ],
    "correctIndex": 2,
    "explanation": "prerender = true заставляет SvelteKit генерировать HTML для маршрутов во время сборки, который adapter-static записывает на диск.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  }
];
