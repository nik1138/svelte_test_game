// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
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
    "question": "Что рендерит абзац?\n\n```\n<script>\n  let name = $state(\"Ada\");\n</script>\n<p>Hello {name}!</p>\n```",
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
    "question": "Что показывается в абзаце?\n\n```\n<script>\n  let n = $state(3);\n  let double = $derived(n * 2);\n</script>\n<p>{double}</p>\n```",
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
    "question": "Что этот компонент выводит в лог при монтировании?\n\n```\n<script>\n  let count = $state(0);\n  $effect(() => console.log(count));\n</script>\n```",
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
    "question": "Что рендерит этот legacy-компонент?\n\n```\n<script>\n  let n = 2;\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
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
    "question": "Что произойдёт при компиляции этого компонента?\n\n```\n<script>\n  let n = $state(1);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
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
    "question": "Что рендерит Child при использовании как <Child title=\"News\" />?\n<!-- Child.svelte -->\n\n```\n<script>\n  let { title } = $props();\n</script>\n<h1>{title}</h1>\n```",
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
    "question": "Какое значение изначально остаётся в поле ввода?\n<!-- Field.svelte -->\n\n```\n<script>\n  let { value = $bindable(\"hi\") } = $props();\n</script>\n<input bind:value />\n```",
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
    "question": "Что находится в абзаце после одного клика по кнопке?\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Add</button>\n<p>{count}</p>\n```",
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
    "question": "Сколько раз выполнится обработчик после двух кликов?\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button on:click|once={() => n++}>Go</button>\n```",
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
    "question": "Что произойдёт при отправке формы?\n\n```\n<script>\n  let sent = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); sent = true; }}>\n  <button>Send</button>\n</form>\n<p>{sent}</p>\n```",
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
    "question": "Что появляется в абзаце после ввода hi?\n\n```\n<script>\n  let text = $state(\"\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>\n```",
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
    "question": "Что присваивается el после монтирования?\n\n```\n<script>\n  let el;\n</script>\n<input bind:this={el} />\n```",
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
    "question": "Что рендерится изначально?\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}\n```",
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
    "question": "Какой текст рендерится, когда level равен 2?\n\n```\n<script>\n  let level = $state(2);\n</script>\n{#if level === 1}<p>Low</p>{:else if level === 2}<p>Mid</p>{:else}<p>High</p>{/if}\n```",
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
    "question": "Что выводит этот блок each?\n\n```\n<script>\n  let items = [\"a\", \"b\"];\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}\n```",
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
    "question": "Что гарантирует эта разметка?\n\n```\n<script>\n  let users = $state([{ id: 1, name: \"A\" }]);\n</script>\n{#each users as user (user.id)}\n  <p>{user.name}</p>\n{/each}\n```",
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
    "question": "Что рендерится для пустого массива?\n{#each [] as x}\n\n```\n  <p>{x}</p>\n{:else}\n  <p>Empty</p>\n{/each}\n```",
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
    "question": "Что рендерит <Card /> с этим legacy-компонентом?\n<!-- Card.svelte -->\n\n```\n<div><slot>Default</slot></div>\n```",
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
    "question": "Что рендерит этот сниппет?\n\n```\n{#snippet greeting(name)}\n  <p>Hi {name}</p>\n{/snippet}\n{@render greeting(\"Ada\")}\n```",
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
    "question": "Что рендерит <Child><p>Hi</p></Child>?\n<!-- Child.svelte -->\n\n```\n<script>\n  let { children } = $props();\n</script>\n<section>{@render children()}</section>\n```",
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
    "question": "Какие элементы получают красное правило?\n\n```\n<p class=\"red\">Text</p>\n<style>\n  .red { color: red; }\n</style>\n```",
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
    "question": "Каков эффект этого блока style?\n\n```\n<style>\n  :global(.danger) { color: red; }\n</style>\n```",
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
    "question": "Какой список классов у кнопки, когда active равен true?\n\n```\n<script>\n  let active = $state(true);\n</script>\n<button class=\"btn\" class:active={active}>Go</button>\n```",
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
    "question": "Что вставляет {@html}?\n\n```\n<script>\n  let markup = \"<b>Hi</b>\";\n</script>\n{@html markup}\n```",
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
    "question": "Какие числа рендерятся?\n{#each [1, 2] as n}\n\n```\n  {@const square = n * n}\n  <p>{square}</p>\n{/each}\n```",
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
    "question": "Что изначально показывает абзац?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const count = writable(0);\n</script>\n<p>{$count}</p>\n```",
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
    "question": "Что содержится в этом производном хранилище после того, как count станет равным 3?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(1);\n  const double = derived(count, (v) => v * 2);\n</script>\n```",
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
    "question": "Что показывается в абзаце?\n\n```\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"key\", 42);\n  const value = getContext(\"key\");\n</script>\n<p>{value}</p>\n```",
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
    "question": "Когда происходит вывод в лог?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n```",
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
    "question": "Что делает это действие при монтировании?\n\n```\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />\n```",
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
    "question": "Что произойдёт, когда visible станет false?\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n{#if visible}<div transition:fade>Hi</div>{/if}\n```",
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
    "question": "Почему эта разметка должна находиться внутри блока each с ключами?\n\n```\n{#each items as item (item.id)}\n  <div animate:flip>{item.name}</div>\n{/each}\n```",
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
    "question": "Что слушает этот элемент?\n\n```\n<script>\n  function onKey(e) { console.log(e.key); }\n</script>\n<svelte:window onkeydown={onKey} />\n```",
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
    "question": "Какой проп получает Child?\n<!-- Parent.svelte -->\n\n```\n<Child {...{ title: \"Hi\" }} />\n```",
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
    "question": "Что произойдёт после клика по кнопке?\n\n```\n<script>\n  let obj = $state.raw({ n: 0 });\n</script>\n<button onclick={() => obj.n++}>{obj.n}</button>\n```",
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
    "question": "Каково значение total?\n\n```\n<script>\n  let items = [1, 2, 3];\n  let total = $derived.by(() => items.reduce((a, b) => a + b, 0));\n</script>\n<p>{total}</p>\n```",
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
    "question": "Когда этот эффект выводит в лог?\n\n```\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(n));\n</script>\n```",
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
    "question": "Что станет choice после выбора второй радиокнопки?\n\n```\n<script>\n  let choice = $state(\"a\");\n</script>\n<input type=\"radio\" bind:group={choice} value=\"a\" />\n<input type=\"radio\" bind:group={choice} value=\"b\" />\n```",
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
    "question": "Какой инлайн-стиль получит абзац?\n\n```\n<script>\n  let color = $state(\"red\");\n</script>\n<p style:color={color}>Text</p>\n```",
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
    "question": "Что произойдёт с этим блоком each с ключами?\n\n```\n{#each [1, 1] as n (n)}\n  <p>{n}</p>\n{/each}\n```",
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
    "question": "Куда попадает эта разметка?\n\n```\n<svelte:head>\n  <title>Page</title>\n</svelte:head>\n```",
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
    "question": "Что показывается, пока промис находится в состоянии ожидания?\n\n```\n<script>\n  let promise = new Promise((r) => setTimeout(() => r(\"done\"), 100));\n</script>\n{#await promise}\n  <p>Loading</p>\n{:then value}\n  <p>{value}</p>\n{/await}\n```",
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
    "question": "Что этот компонент выводит в лог при уничтожении?\n\n```\n<script>\n  import { onDestroy } from \"svelte\";\n  onDestroy(() => console.log(\"bye\"));\n</script>\n```",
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
    "question": "Какое значение доступно как data.id?\nFile: +page.js at src/routes/user/[id]\n\n```\nexport const load = ({ params }) => ({ id: params.id });\nURL: /user/42\n```",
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
    "question": "Какая функция обрабатывает POST формы в этом модуле?\nFile: +page.server.js\n\n```\nexport const actions = {\n  default: async ({ request }) => ({ ok: true })\n};\n```",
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
    "question": "Что генерирует этот вызов compile?\n\n```\nimport { compile } from \"svelte/compiler\";\nconst out = compile(source, { generate: \"server\" });\n```",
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
    "question": "Какая библиотека рендерит этот компонент в тесте?\n\n```\nimport { render } from \"@testing-library/svelte\";\nimport App from \"./App.svelte\";\nconst result = render(App);\n```",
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
    "question": "Какое предупреждение выдаёт Svelte?\n\n```\n<script>\n  function go() { console.log(\"go\"); }\n</script>\n<div onclick={go}>Click</div>\n```",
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
    "question": "Какой вариант выбран изначально?\n\n```\n<script>\n  let value = $state(\"b\");\n</script>\n<select bind:value>\n  <option value=\"a\">A</option>\n  <option value=\"b\">B</option>\n</select>\n```",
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
    "question": "В чем разница между блоком <script module> и блоком <script> экземпляра в файле .svelte?",
    "options": [
      "Модульный скрипт выполняется один раз и может экспортировать значения, общие для всех экземпляров, а скрипт экземпляра выполняется для каждого экземпляра компонента",
      "Модульный скрипт выполняется для каждого экземпляра, а скрипт экземпляра выполняется только один раз для всего приложения",
      "Модульный скрипт содержит разметку компонента, а скрипт экземпляра содержит только стили",
      "Оба блока выполняются один раз при загрузке страницы, и ни один из них не может экспортировать значения из компонента"
    ],
    "correctIndex": 0,
    "explanation": "Модульный скрипт оценивается один раз при первой загрузке модуля компонента, поэтому его экспорты являются общими. Скрипт экземпляра выполняется отдельно для каждого экземпляра компонента и хранит состояние конкретного экземпляра.",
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
    "question": "Что делает устаревший модификатор |capture с обработчиком события на родительском элементе?",
    "options": [
      "Он предотвращает действие браузера по умолчанию для события",
      "Он удаляет слушатель после первого обработанного события",
      "Он заставляет обработчик выполняться в фазе захвата — от предка к цели — перед обработчиками фазы всплытия",
      "Он останавливает событие после выполнения обработчика и не дает ему достичь предков"
    ],
    "correctIndex": 2,
    "explanation": "С |capture родительский обработчик срабатывает, пока событие движется вниз от предков к цели в фазе захвата. Обработчики фазы всплытия на обратном пути выполняются позже, если распространение не остановлено.",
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
    "question": "Что покажет абзац после одного нажатия?\n\n```\n<script>\n  let n = $state(4);\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>\n```",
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
    "question": "Что будет выведено в абзаце?\n\n```\n<script>\n  let n = $state(3);\n  let doubled = $derived(n * 2);\n</script>\n<p>{doubled}</p>\n```",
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
    "question": "Что будет записано в лог при монтировании и после одного нажатия?\n\n```\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n<button onclick={() => n = 1}>Set</button>\n```",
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
    "question": "Что выводит <Card name=\"Ada\" />?\n<!-- Card.svelte -->\n\n```\n<script>\n  let { name } = $props();\n</script>\n<p>{name}</p>\n```",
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
    "question": "Что происходит при отправке этой формы?\n\n```\n<script>\n  let done = $state(false);\n</script>\n<form onsubmit={(e) => { e.preventDefault(); done = true; }}>\n  <button>Send</button>\n</form>\n```",
    "options": [
      "Браузер уходит со страницы",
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
    "question": "Что показывает абзац после выбора Mango?\n\n```\n<script>\n  let flavor = $state(\"vanilla\");\n</script>\n<select bind:value={flavor}>\n  <option value=\"vanilla\">Vanilla</option>\n  <option value=\"mango\">Mango</option>\n  <option value=\"mint\">Mint</option>\n</select>\n<p>{flavor}</p>\n```",
    "options": [
      "vanilla",
      "Vanilla",
      "{flavor}",
      "mango"
    ],
    "correctIndex": 3,
    "explanation": "Выбор Mango записывает значение опции mango в flavor через bind:value. Абзац рендерит это связанное значение, а не текст метки.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Что выводится изначально?\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}<p>Welcome</p>{:else}<p>Guest</p>{/if}\n```",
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
    "question": "Что выведет этот код после нажатия кнопки?\n\n```\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n<button onclick={() => items = [\"b\", \"a\"]}>Flip</button>\n{#each items as item (item)}<p>{item}</p>{/each}\n```",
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
    "question": "Что выводит этот фрагмент?\n\n```\n{#snippet label(text)}\n  <b>{text}</b>\n{/snippet}\n{@render label(\"Go\")}\n```",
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
    "question": "Что записывает в лог этот скрипт?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(2);\n  n.subscribe((v) => console.log(v));\n  n.set(5);\n</script>\n```",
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
    "question": "Что записывает в лог этот скрипт?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const label = readable(\"ready\", () => {});\n  label.subscribe((v) => console.log(v));\n</script>\n```",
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
    "question": "Что записывает в лог этот скрипт?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const squared = derived(n, ($n) => $n * $n);\n  squared.subscribe((v) => console.log(v));\n  n.set(3);\n</script>\n```",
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
    "question": "Что выводит Child?\n<!-- Parent.svelte -->\n\n```\n<script>import { setContext } from \"svelte\"; setContext(\"theme\", \"dark\");</script>\n<Child />\n<!-- Child.svelte -->\n<script>import { getContext } from \"svelte\"; const theme = getContext(\"theme\");</script>\n<p>{theme}</p>\n```",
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
    "question": "Когда появляется запись в логе?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n<p>Ready</p>\n```",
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
    "question": "Что будет записано в лог, когда div смонтируется, а затем размонтируется?\n\n```\n<script>\n  function ping(node) {\n    console.log(\"action\");\n    return { destroy() { console.log(\"gone\"); } };\n  }\n</script>\n<div use:ping></div>\n```",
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
    "question": "Что происходит при нажатии Hide?\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let visible = $state(true);\n</script>\n<button onclick={() => visible = false}>Hide</button>\n{#if visible}<p transition:fade>Bye</p>{/if}\n```",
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
    "question": "Что происходит при нажатии Swap?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([{ id: 1 }, { id: 2 }]);\n  function swap() { items = items.slice().reverse(); }\n</script>\n<button onclick={swap}>Swap</button>\n{#each items as item (item.id)}\n  <p animate:flip>{item.id}</p>\n{/each}\n```",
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
    "question": "Какой URL выводит этот компонент?\n<!-- src/routes/about/+page.svelte -->\n\n```\n<h1>About</h1>\n```",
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
    "question": "Что выводится по адресу /blog/hello?\n<!-- src/routes/blog/[slug]/+page.js -->\n\n```\nexport const load = ({ params }) => ({ slug: params.slug });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<p>{data.slug}</p>\n```",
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
    "question": "Что выводит страница?\n<!-- +page.js -->\n\n```\nexport const load = () => ({ title: \"News\" });\n<!-- +page.svelte -->\n<script>\n  let { data } = $props();\n</script>\n<h1>{data.title}</h1>\n```",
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
    "question": "Что происходит при отправке формы?\n\n```\n<script>\n  import { enhance } from \"$app/forms\";\n</script>\n<form method=\"POST\" use:enhance>\n  <button>Save</button>\n</form>\n```",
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
    "question": "Что сервер отправляет для этой страницы?\n<!-- +page.js -->\n\n```\nexport const ssr = false;\n<!-- +page.svelte -->\n<script>\n  let text = $state(\"client\");\n</script>\n<p>{text}</p>\n```",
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
    "question": "Что содержит js.code?\n\n```\n<script>\n  import { compile } from \"svelte/compiler\";\n  const { js } = compile(\"<p>Hi</p>\", { generate: \"client\" });\n</script>\n```",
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
    "question": "Какой массив плагинов правильно запускает это приложение SvelteKit?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });\n```",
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
    "question": "Что svelte-check сообщает для <Child />?\n<!-- Child.svelte -->\n\n```\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n<p>{count}</p>\n```",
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
    "question": "После рендера и одного нажатия чему равен button.textContent?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>Count {n}</button>\n```",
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
    "question": "Какой вид в DevTools лучше всего подходит для проверки visible после нажатия?\n\n```\n<script>\n  let visible = $state(false);\n</script>\n<button onclick={() => visible = !visible}>Toggle</button>\n{#if visible}<p>Open</p>{/if}\n```",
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
    "question": "Какое предупреждение компилятора наиболее вероятно?\n\n```\n<img src=\"cat.png\">\n<button onclick={() => {}}>Save</button>\n```",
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
    "question": "Что эта ссылка просит сделать SvelteKit?\n\n```\n<a href=\"/docs\" data-sveltekit-preload-data=\"hover\">Docs</a>\n```",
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
    "question": "На какой вид развертывания нацелена эта конфигурация?\n\n```\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// +layout.js\nexport const prerender = true;\n```",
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
    "question": "Что происходит при компиляции этого компонента?\n\n```\n<script>\n  let n = $state(0);\n  $: doubled = n * 2;\n</script>\n<p>{doubled}</p>\n```",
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
    "question": "Что показывается после нажатия Mutate?\n\n```\n<script>\n  let user = $state.raw({ name: \"Ada\" });\n</script>\n<button onclick={() => user.name = \"Grace\"}>Mutate</button>\n<p>{user.name}</p>\n```",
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
    "question": "Что такое plain?\n\n```\n<script>\n  let user = $state({ name: \"Ada\" });\n  const plain = $state.snapshot(user);\n</script>\n<p>{plain.name}</p>\n```",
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
    "question": "Что выводится изначально?\n\n```\n<script>\n  let n = $state(2);\n  let result = $derived.by(() => {\n    const values = [];\n    for (let i = 0; i < n; i++) values.push(i);\n    return values;\n  });\n</script>\n<p>{result.join(\",\")}</p>\n```",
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
    "question": "Что записывается в лог после монтирования и одного нажатия?\n\n```\n<script>\n  let id = $state(1);\n  $effect(() => {\n    console.log(\"watch\", id);\n    return () => console.log(\"cleanup\", id);\n  });\n</script>\n<button onclick={() => id = 2}>Next</button>\n```",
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
    "question": "Когда запускается запись в лог?\n\n```\n<script>\n  let n = $state(0);\n  $effect.pre(() => console.log(\"pre\", n));\n</script>\n<button onclick={() => n++}>Add</button>\n<p>{n}</p>\n```",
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
    "question": "Какой текст в серверном HTML и после гидратации?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let text = $state(\"server\");\n  onMount(() => text = \"browser\");\n</script>\n<p>{text}</p>\n```",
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
    "question": "Что записывается в лог изначально и после нажатия Change?\n\n```\n<script>\n  function mark(node, value) {\n    console.log(value);\n    return { update(next) { console.log(next); } };\n  }\n  let label = $state(\"a\");\n</script>\n<div use:mark={label}></div>\n<button onclick={() => label = \"b\"}>Change</button>\n```",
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
    "question": "Что происходит при нажатии Show?\n\n```\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly>Hello</p>{/if}\n```",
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
    "question": "Что происходит при нажатии Close?\n\n```\n<script>\n  import { slide } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p out:slide>Panel</p>{/if}\n```",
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
    "question": "Каков результат компиляции?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item}\n  <p animate:flip>{item}</p>\n{/each}\n```",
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
    "question": "Что в абзаце, если ни один родитель не устанавливает этот контекст?\n\n```\n<script>\n  import { getContext } from \"svelte\";\n  const theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>\n```",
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
    "question": "Что выводится после нажатия Set?\n\n```\n<script>\n  import { writable, fromStore } from \"svelte/store\";\n  const source = writable(1);\n  const count = fromStore(source);\n</script>\n<button onclick={() => source.set(2)}>Set</button>\n<p>{count.current}</p>\n```",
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
    "question": "Что записывает это в лог?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(4);\n  n.update((v) => v + 1);\n  n.subscribe((v) => console.log(v));\n</script>\n```",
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
    "question": "Что записывает в лог этот скрипт?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const value = readable(0, () => {\n    console.log(\"start\");\n    return () => console.log(\"stop\");\n  });\n  const unsub = value.subscribe(() => {});\n  unsub();\n</script>\n```",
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
    "question": "Что записывается в лог?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n  total.subscribe((v) => console.log(v));\n</script>\n```",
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
    "question": "Какие маршруты получают эту разметку?\n<!-- src/routes/+layout.svelte -->\n\n```\n<script>\n  let { children } = $props();\n</script>\n<nav>Nav</nav>\n{@render children()}\n```",
    "options": [
      "Только индексный маршрут",
      "Все дочерние маршруты под src/routes",
      "Только серверные маршруты",
      "Никакие маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Корневой layout оборачивает страницы в своём каталоге и все вложенные маршруты. Сниппет children выводит сопоставленный дочерний маршрут.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Какой URL выводит эту страницу?\n<!-- src/routes/(admin)/settings/+page.svelte -->\n\n```\n<h1>Settings</h1>\n```",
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
    "question": "Что происходит во время серверного рендеринга?\n<!-- +page.server.js -->\n\n```\nexport const load = () => {\n  const width = window.innerWidth;\n  return { width };\n};\n```",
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
    "question": "Какой form action запускается при отправке?\n<!-- +page.svelte -->\n\n```\n<form method=\"POST\" action=\"?/save\">\n  <button>Save</button>\n</form>\n<!-- +page.server.js -->\nexport const actions = { save: () => ({ saved: true }) };\n```",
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
    "question": "Как определяются зависимости устаревшего реактивного блока, например $: { doubled = count * 2; }?",
    "options": [
      "Каждая переменная, объявленная в компоненте, становится зависимостью",
      "Только переменная, которой присваивается значение внутри блока, отслеживается как зависимость",
      "Отслеживаются переменные, на которые ссылается блок, и блок перезапускается при изменении любой из них",
      "Зависимости нужно явно перечислять после блока"
    ],
    "correctIndex": 2,
    "explanation": "В legacy-режиме компилятор отслеживает реактивные переменные, на которые ссылается блок $:. При изменении одного из этих значений блок перезапускается до рендера результата.",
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
    "question": "Какой префикс автоматически подписывается на стор в компоненте Svelte?",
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
    "question": "Чем разметка внутри {#if} отличается от такой же разметки, скрытой с помощью CSS display: none?",
    "options": [
      "Оба способа сохраняют разметку в DOM; {#if} только меняет ее стиль",
      "{#if} удаляет разметку из DOM, когда условие ложно, а display:none оставляет ее в DOM, но невидимой",
      "Display:none удаляет разметку из DOM, а {#if} лишь скрывает ее визуально",
      "Ни один из способов не меняет DOM; оба влияют только на стили"
    ],
    "correctIndex": 1,
    "explanation": "Блок if создает содержимое только пока условие истинно и уничтожает его, когда условие становится ложным. Скрытие через CSS оставляет элементы смонтированными, но не отображаемыми.",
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
    "question": "Что выводит абзац?\n\n```\n<script>\n  let count = $state(2);\n  count += 3;\n</script>\n<p>{count}</p>\n```",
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
    "question": "Что показывается в абзаце?\n\n```\n<script>\n  let a = $state(4);\n  let b = $derived(a + 1);\n  a = 10;\n</script>\n<p>{b}</p>\n```",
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
    "question": "Что делает этот компонент при монтировании?\n\n```\n<script>\n  let n = $state(0);\n  $effect(() => { console.log(n); });\n</script>\n```",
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
    "question": "Что выводит Child при использовании как <Child />?\n<!-- Child.svelte -->\n\n```\n<script>\n  let { label = \"Guest\" } = $props();\n</script>\n<p>{label}</p>\n```",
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
    "question": "Что происходит с абзацем по мере ввода пользователя?\n\n```\n<script>\n  let text = $state(\"hi\");\n</script>\n<input bind:value={text} />\n<p>{text}</p>\n```",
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
    "question": "Какой абзац выводится?\n\n```\n<script>\n  let ok = $state(false);\n</script>\n{#if ok}\n  <p>Yes</p>\n{:else}\n  <p>No</p>\n{/if}\n```",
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
    "question": "Что выводит этот блок each?\n\n```\n<script>\n  let items = $state([\"a\", \"b\"]);\n</script>\n{#each items as item, i}\n  <p>{i}: {item}</p>\n{/each}\n```",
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
    "question": "Какова начальная выводимая разметка?\n\n```\n<script>\n  let n = $state(0);\n</script>\n<button onclick={() => n++}>{n}</button>\n```",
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
    "question": "Что здесь делает модификатор once?\n\n```\n<script>\n  let n = 0;\n</script>\n<button on:click|once={() => n++}>{n}</button>\n```",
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
    "question": "Что показывает абзац?\n\n```\n<script>\n  let x = 3;\n  $: y = x * 3;\n</script>\n<p>{y}</p>\n```",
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
    "question": "Что происходит при компиляции этого компонента?\n\n```\n<script>\n  let x = $state(1);\n  $: y = x * 2;\n</script>\n```",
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
    "question": "Какую разметку создаёт этот сниппет?\n\n```\n{#snippet row(text)}\n  <li>{text}</li>\n{/snippet}\n<ul>{@render row(\"A\")}</ul>\n```",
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
    "question": "Что выводит родитель?\n<!-- Child.svelte -->\n\n```\n<div><slot /></div>\n<!-- Parent.svelte -->\n<Child>Hello</Child>\n```",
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
    "question": "Что Svelte делает с этим блоком стилей?\n\n```\n<p class=\"note\">Hi</p>\n<style>\n  .note { color: red; }\n</style>\n```",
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
    "question": "Что показывает абзац?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const n = writable(1);\n</script>\n<p>{$n}</p>\n```",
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
    "question": "Что выводится в абзаце?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const n = writable(2);\n  const d = derived(n, ($n) => $n * 5);\n</script>\n<p>{$d}</p>\n```",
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
    "question": "Что выводит Child?\n\n```\n<script>\n  import { setContext, getContext } from \"svelte\";\n  setContext(\"theme\", \"dark\");\n</script>\n<Child />\n<script>\n  let theme = getContext(\"theme\");\n</script>\n<p>{theme}</p>\n```",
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
    "question": "Когда появляется запись в логе?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => console.log(\"mounted\"));\n</script>\n```",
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
    "question": "Что делает это действие?\n\n```\n<script>\n  function focus(node) { node.focus(); }\n</script>\n<input use:focus />\n```",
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
    "question": "Что происходит, когда show становится false?\n\n```\n<script>\n  import { fade } from \"svelte/transition\";\n  let show = $state(true);\n</script>\n{#if show}\n  <p transition:fade>Hi</p>\n{/if}\n```",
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
    "question": "Что здесь делает animate:flip?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let list = $state([1, 2]);\n</script>\n{#each list as n (n)}\n  <p animate:flip>{n}</p>\n{/each}\n```",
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
    "question": "Что попадает в +page.svelte по адресу /items/42?\n\n```\n// +page.server.js\nexport function load({ params }) {\n  return { id: params.id };\n}\n```",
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
    "question": "Каков результат этой функции load?\n\n```\n// +page.server.js\nexport function load() {\n  return { fn: () => 1 };\n}\n```",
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
    "question": "Что происходит при нажатии кнопки?\n<!-- +page.svelte -->\n\n```\n<form method=\"POST\" action=\"?/save\" use:enhance>\n  <button>Save</button>\n</form>\n<!-- +page.server.js exports save -->\n```",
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
    "question": "Что возвращает это действие формы?\n\n```\n// +page.server.js\nexport async function save({ request }) {\n  const data = await request.formData();\n  return fail(400, { error: \"Missing\" });\n}\n```",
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
    "question": "Что отправляется в браузер?\n\n```\n// +page.js\nexport const ssr = false;\nexport const csr = true;\n```",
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
    "question": "Что происходит в браузере?\n\n```\n// +layout.js\nexport const csr = false;\n```",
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
    "question": "```\nimport { compile } from \"svelte/compiler\";\nconst result = compile(\"<p>hi</p>\", { generate: \"server\" });\nconsole.log(Object.keys(result));\n```",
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
    "question": "Что предоставляет плагин sveltekit?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nimport { defineConfig } from \"vite\";\nexport default defineConfig({ plugins: [sveltekit()] });\n```",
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
    "question": "```\n<script lang=\"ts\">\n  let count: number = $state(0);\n  count = \"x\";\n</script>\n```",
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
    "question": "Что здесь делает flushSync?\n\n```\nimport { mount, flushSync } from \"svelte\";\nimport { expect, test } from \"vitest\";\nimport Counter from \"./Counter.svelte\";\ntest(\"counter\", () => {\n  const c = mount(Counter, { target: document.body });\n  document.querySelector(\"button\").click();\n  flushSync();\n});\n```",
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
    "question": "Что делает тест?\n\n```\nimport { render, screen } from \"@testing-library/svelte\";\nimport userEvent from \"@testing-library/user-event\";\nimport { test } from \"vitest\";\ntest(\"click\", async () => {\n  const user = userEvent.setup();\n  render(Button);\n  await user.click(screen.getByRole(\"button\"));\n});\n```",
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
    "question": "Что делает этот тег?\n\n```\n<script>\n  let n = $state(1);\n</script>\n{@debug n}\n<p>{n}</p>\n```",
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
    "question": "Что включает эта команда?\n\n```\nNODE_OPTIONS=\"--inspect\" npm run dev\n```",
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
    "question": "Для чего SvelteKit использует этот заголовок?\n<!-- +page.svelte -->\n\n```\n<svelte:head>\n  <title>Inbox</title>\n</svelte:head>\n```",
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
    "question": "Что сообщает компилятор?\n\n```\n<div onclick={() => count++}>Click</div>\n```",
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
    "question": "Зачем здесь устанавливать атрибут lang?\n<!-- src/app.html -->\n\n```\n<html lang=\"en\">\n  <head>%sveltekit.head%</head>\n  <body>%sveltekit.body%</body>\n</html>\n```",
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
    "question": "Что происходит с этой функцией load?\n\n```\n// +page.server.js\nexport async function load() {\n  const slow = Promise.resolve(\"later\");\n  return { slow };\n}\n```",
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
    "question": "```\nimport heavy from \"./heavy.js\";\n// heavy используется только внутри блока if\n```\n\n// Что улучшит размер начального бандла?",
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
    "question": "Какой результат создаётся?\n\n```\n// vite.config.js\nexport default defineConfig({\n  plugins: [sveltekit({ adapter: adapterStatic() })]\n});\n```",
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
    "question": "<!-- Parent.svelte -->\n\n```\n<script>\n  import Child from \"./Child.svelte\";\n</script>\n<Child name=\"Ada\" />\n```",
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
    "question": "<!-- App.svelte -->\n\n```\n<script>\n  let items = [1, 2];\n</script>\n{#each items as item}\n  <span>{item}</span>\n{/each}\n```",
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
    "question": "```\n<script>\n  let x = 5;\n</script>\n<p>Value: {x + 1}</p>\n```",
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
    "question": "```\n<script>\n  let n = $state(3);\n  let fact = $derived.by(() => {\n    let r = 1;\n    for (let i = 2; i <= n; i++) r *= i;\n    return r;\n  });\n</script>\n<p>{fact}</p>\n```",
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
    "question": "```\n<script>\n  let user = $state({ name: \"Ada\" });\n  user.name = \"Grace\";\n</script>\n<p>{user.name}</p>\n```",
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
    "question": "<!-- Child.svelte -->\n\n```\n<script>\n  let { value = $bindable(0) } = $props();\n</script>\n<input bind:value />\n<!-- Parent: <Child bind:value={n} /> -->\n```",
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
    "question": "Что выводится по адресу /blog/hello?\n\n```\n// src/routes/blog/[slug]/+page.svelte\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>{page.params.slug}</p>\n```",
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
    "question": "Что происходит при навигации?\n\n```\n// +page.server.js\nexport function load() {\n  error(404, \"Not found\");\n}\n```",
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
    "question": "<!-- +page.svelte -->\n\n```\n<script lang=\"ts\">\n  let { count = 0 }: { count?: number } = $props();\n</script>\n<p>{count}</p>\n```",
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
    "question": "Что происходит во время сборки?\n\n```\n// +layout.js\nexport const prerender = true;\n// adapter-static is configured\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Что в основном производит компилятор Svelte из файла .svelte?",
    "options": [
      "Модуль JavaScript с логикой компонента и операциями над DOM",
      "Отдельный файл CSS",
      "Модуль WebAssembly",
      "Обычную HTML-страницу"
    ],
    "correctIndex": 0,
    "explanation": "Компилятор превращает разметку, скрипт и стили в модуль JavaScript. Он может генерировать клиентский или серверный код, но результатом являются не просто CSS или статичный HTML.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Как Svelte обычно обновляет DOM после изменения состояния?",
    "options": [
      "Перестраивая всю страницу при каждом изменении",
      "Сравнивая дерево виртуального DOM",
      "Выполняя скомпилированные точечные обновления DOM для изменившихся значений",
      "Перезагружая модуль компонента"
    ],
    "correctIndex": 2,
    "explanation": "Svelte компилирует выражения и привязки в конкретные эффекты, которые затрагивают соответствующие текстовые узлы, атрибуты или элементы. Точечные обновления позволяют избежать общего сравнения виртуального DOM при каждом изменении.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "reactivity"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Что переводит компонент Svelte 5 в режим рун?",
    "options": [
      "Добавление блока style",
      "Использование любой руны, например $state или $props",
      "Импорт компонента",
      "Название файла App.svelte"
    ],
    "correctIndex": 1,
    "explanation": "Режим рун включается автоматически, когда компонент использует руны. Блоки style, импорты и имена файлов не определяют режим.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "components"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Почему мутация вложенного свойства объекта $state обновляет интерфейс?",
    "options": [
      "Потому что каждый объект автоматически пересоздаётся",
      "Потому что $state всегда преобразует значения в строки",
      "Потому что объект замораживается после создания",
      "Потому что $state оборачивает обычные объекты и массивы в реактивные прокси"
    ],
    "correctIndex": 3,
    "explanation": "Для обычных объектов и массивов $state создаёт глубокий прокси, поэтому вложенные чтения отслеживаются, а вложенные записи уведомляют зависимые вычисления. Значение при этом не замораживается и не пересоздаётся принудительно.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Какое изменение примитивной переменной $state вызывает обновление?",
    "options": [
      "Присваивание переменной нового значения",
      "Чтение переменной в комментарии скрипта",
      "Объявление переменной внутри функции",
      "Добавление имени переменной в класс CSS"
    ],
    "correctIndex": 0,
    "explanation": "Чтения внутри отслеживаемых вычислений подписываются на состояние, а присваивание переменной уведомляет эти вычисления. Комментарии и несвязанные объявления такую связь не создают.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Как обычный экземпляр класса обрабатывается при передаче в $state?",
    "options": [
      "Он всегда подвергается глубокому проксированию, как объектный литерал",
      "Он не подвергается глубокому проксированию; реактивным является только присваивание переменной",
      "Он автоматически становится хранилищем Svelte",
      "Его методы перестают работать"
    ],
    "correctIndex": 1,
    "explanation": "Глубокое проксирование применяется к обычным объектам и массивам, а не к экземплярам классов с пользовательским прототипом. Мутация полей такого экземпляра сама по себе не уведомляет, хотя присваивание переменной уведомляет.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Когда $derived.by следует предпочесть выражению $derived из одного выражения?",
    "options": [
      "Когда пропам нужна двусторонняя привязка",
      "Когда значение должно быть записываемым",
      "Когда вычислению нужно несколько операторов перед возвратом результата",
      "Когда результатом является элемент DOM"
    ],
    "correctIndex": 2,
    "explanation": "$derived.by принимает функцию, поэтому подходит для циклов, ветвлений и промежуточных переменных. Двусторонняя привязка и элементы DOM относятся к другим API.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "runes"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Какое утверждение точнее всего описывает зависимости $derived?",
    "options": [
      "Зависимости — это любые реактивные значения, прочитанные во время выполнения производного выражения",
      "Зависимости нужно перечислять в аргументе-массиве",
      "Зависимостями могут быть только значения $props",
      "Зависимости фиксируются при компиляции по именам переменных в комментариях"
    ],
    "correctIndex": 0,
    "explanation": "Svelte динамически отслеживает реактивные чтения во время вычисления, поэтому поддерживать массив зависимостей не нужно. Что именно повторно запускает значение, определяют чтения, а не комментарии и не объявленный список.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Что даёт возврат функции из колбэка $effect?",
    "options": [
      "Эффект выполняется во время SSR",
      "Элемент DOM возвращается вызывающему коду",
      "Регистрируется очистка, которая запускается перед повторным запуском эффекта или размонтированием компонента",
      "Эффект превращается в хранилище"
    ],
    "correctIndex": 2,
    "explanation": "Возвращённая функция является очисткой для этого запуска эффекта. Она выполняется перед повторным запуском и при завершении, что полезно для снятия слушателей или отмены работы.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "В чём главное различие по времени между $effect и $effect.pre?",
    "options": [
      "$effect.pre выполняется до обновления DOM при изменении состояния",
      "$effect выполняется до выполнения скрипта компонента",
      "$effect.pre выполняется только на сервере",
      "Различия по времени нет совсем"
    ],
    "correctIndex": 0,
    "explanation": "$effect.pre запланирован до сброса обновлений DOM, а обычный $effect выполняется после обновления DOM. Ни один из вариантов не выполняется во время серверного рендеринга.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Что делает untrack при вызове внутри колбэка $effect?",
    "options": [
      "Он снова монтирует компонент",
      "Он запрещает чтениям внутри него становиться зависимостями окружающего эффекта",
      "Он отключает всю реактивность в компоненте",
      "Он отписывает все хранилища"
    ],
    "correctIndex": 1,
    "explanation": "untrack выполняет свою функцию, не записывая реактивные чтения для объемлющего вычисления. Другие отслеживаемые вычисления в других местах при этом не затрагиваются.",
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
    "question": "Когда код внутри функции $derived.by может читать состояние без подписки?",
    "options": [
      "Только если он обёрнут в untrack",
      "Когда функция длинная",
      "Только на сервере",
      "Никогда и никакими средствами"
    ],
    "correctIndex": 0,
    "explanation": "Чтения обычно отслеживаются автоматически. Явный способ отказаться от подписки для конкретного чтения — обернуть его в untrack.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Что собирает rest-привязка при деструктуризации $props?",
    "options": [
      "Только разметку children",
      "Пропы, не деструктурированные явно, в отдельный объект",
      "Все атрибуты DOM компонента",
      "Колбэки жизненного цикла"
    ],
    "correctIndex": 1,
    "explanation": "Свойство rest собирает оставшиеся переданные пропы, чтобы компонент мог их пробросить или проверить. children — это именованный проп, а не сама коллекция rest.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Почему деструктурированный проп, объявленный через let, может реагировать на новое значение от родителя?",
    "options": [
      "Пропы статически заменяются при компиляции",
      "Потому что деструктурированные пропы всегда являются константами",
      "Потому что svelte:window перезагружает их",
      "Потому что привязки let из $props остаются связанными со входящим значением пропа"
    ],
    "correctIndex": 3,
    "explanation": "В режиме рун пропы, полученные через let, реактивны, когда родитель передаёт новое значение. const вместо этого захватил бы только начальное значение.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Что означает $bindable() без аргумента на пропе?",
    "options": [
      "Проп доступен только для чтения и обязателен",
      "Проп может привязываться родителем, без встроенного резервного значения",
      "Проп автоматически становится производным",
      "Проп отправляется только на сервер"
    ],
    "correctIndex": 1,
    "explanation": "$bindable помечает проп как привязываемый, чтобы родитель мог использовать bind:. Передача аргумента вместо этого задаёт резервное значение по умолчанию, когда родитель его не привязывает и не передаёт.",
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
    "question": "В Svelte 5 какой шаблон заменяет createEventDispatcher для связи от дочернего компонента к родителю?",
    "options": [
      "Передача колбэк-функции в качестве пропа",
      "Отправка события окна",
      "Прямая запись в родительский узел DOM",
      "Использование bind:this на родителе"
    ],
    "correctIndex": 0,
    "explanation": "Режим рун предпочитает обычные колбэк-пропы, например onclick, переданный от родителя дочернему компоненту. createEventDispatcher принадлежит устаревшей модели событий.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Что делает устаревший голый слушатель события компонента, например <Child on:save>?",
    "options": [
      "Он привязывает проп с именем save",
      "Он пробрасывает событие изнутри Child, если Child также его пробрасывает",
      "Он вызывает хранилище с именем save",
      "Он рендерит слот с именем save"
    ],
    "correctIndex": 1,
    "explanation": "Устаревшее пробрасывание событий требует, чтобы вложенный элемент или компонент пробрасывал то же событие. Сам по себе голый слушатель не создаёт и не отправляет событие.",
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
    "question": "Какой атрибут события в стиле свойства является написанием обработчика клика в режиме рун?",
    "options": [
      "on:click",
      "bind:click",
      "onclick",
      "use:click"
    ],
    "correctIndex": 2,
    "explanation": "Svelte 5 использует onclick={handler} (и подобные атрибуты строчными буквами) для событий DOM. on:click остаётся устаревшим синтаксисом, а bind: служит для двусторонних привязок.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Как обработчик клика в режиме рун может помешать всплытию клика по кнопке к родительскому обработчику?",
    "options": [
      "Вызвав event.stopPropagation() в обработчике",
      "Добавив |once к onclick",
      "Используя bind:value",
      "Вернув false из компонента"
    ],
    "correctIndex": 0,
    "explanation": "Обработчик получает нативное событие, поэтому stopPropagation() предотвращает дальнейшее всплытие. Модификаторы вроде once распространение не останавливают.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Когда переменной bind:this для элемента DOM присваивается значение?",
    "options": [
      "Во время начальной оценки скрипта, до рендеринга",
      "Только после монтирования элемента в браузере",
      "Во время компиляции",
      "Только во время серверного рендеринга"
    ],
    "correctIndex": 1,
    "explanation": "Элемента не существует во время первого выполнения скрипта экземпляра, поэтому переменная заполняется, когда элемент создан и смонтирован. Во время SSR она также остаётся undefined.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Что даёт привязка clientWidth на элементе?",
    "options": [
      "Ширину элемента в кавычках",
      "Записываемое хранилище для ширины",
      "Текущую отрисованную ширину в CSS-пикселях, обновляемую при изменении размера",
      "Высоту области просмотра"
    ],
    "correctIndex": 2,
    "explanation": "bind:clientWidth сообщает отрисованную ширину и обновляет её при изменении размера. Это число CSS-пикселей, а не хранилище.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Для группы флажков, привязанных к одной переменной, какую форму должна иметь эта переменная?",
    "options": [
      "Строку",
      "Массив, собирающий значения отмеченных флажков",
      "Логическое значение",
      "Элемент DOM"
    ],
    "correctIndex": 1,
    "explanation": "bind:group на флажках добавляет или удаляет каждое отмеченное значение из массива. Одно логическое значение не может представить, какие из нескольких флажков отмечены.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "template-syntax"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Какое значение даёт bind:value для поля типа number, когда поле очищают?",
    "options": [
      "Строку empty",
      "Логическое false",
      "Ноль во всех случаях",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Числовые поля преобразуют введённый текст в число, а очищенное числовое поле не даёт пригодного числа, поэтому привязанное значение становится undefined. Текстовые поля вместо этого содержали бы пустую строку.",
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
    "question": "Что делает блок {#await}, когда ожидаемое выражение меняется на новый промис?",
    "options": [
      "Он навсегда продолжает показывать старое разрешённое значение",
      "Он возвращается к ветке pending для нового промиса",
      "Он выбрасывает ошибку компиляции",
      "Он разрешает промис синхронно"
    ],
    "correctIndex": 1,
    "explanation": "Присваивание нового промиса перезапускает блок в состоянии pending, пока этот промис не завершится. Старый результат не сохраняется как текущее значение.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Для чего нужен блок {#key}?",
    "options": [
      "Чтобы сортировать блок each",
      "Чтобы зашифровать значение",
      "Чтобы добавить класс CSS",
      "Чтобы пересоздавать его содержимое при изменении ключевого выражения"
    ],
    "correctIndex": 3,
    "explanation": "Когда значение ключа меняется, Svelte уничтожает и пересоздаёт содержимое блока, сбрасывая локальное состояние внутри. Он не сортирует списки и напрямую не влияет на стили.",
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
    "question": "Что рендерит ветка {:else} блока each?",
    "options": [
      "Последний элемент снова",
      "Резервную разметку, когда итерируемый объект пуст",
      "Автоматическое сообщение об ошибке",
      "Ничего, это только разделитель"
    ],
    "correctIndex": 1,
    "explanation": "Ветка else показывается, когда нет элементов для перебора. Это резервная разметка от автора, а не автоматическая ошибка.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "В ключевом блоке each что определяет ключ в круглых скобках?",
    "options": [
      "Класс CSS для строки",
      "Индекс цикла",
      "Стабильную идентичность каждого элемента, чтобы его DOM и состояние можно было переиспользовать",
      "Параметр маршрута"
    ],
    "correctIndex": 2,
    "explanation": "Ключи сообщают Svelte, какому элементу принадлежит каждый блок при переупорядочивании, позволяя ему перемещать или переиспользовать узлы и локальное состояние. Это идентичности, а не крючки для стилей.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "component-composition"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Что происходит, если два элемента в ключевом блоке each дают одинаковый ключ?",
    "options": [
      "Svelte молча объединяет элементы",
      "Компилятор сортирует их",
      "Он выбрасывает ошибку, потому что ключи должны быть уникальными",
      "Он вместо этого использует индекс"
    ],
    "correctIndex": 2,
    "explanation": "Дублирующиеся ключи ломают модель идентичности, поэтому Svelte выбрасывает ошибку во время выполнения. Он молча не откатывается к индексам.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "reactivity"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Сколько раз один и тот же сниппет можно отрендерить на странице?",
    "options": [
      "Только один раз",
      "Сколько угодно раз, каждый раз с разными аргументами",
      "Только внутри компонента",
      "Никогда, сниппеты — это только определения"
    ],
    "correctIndex": 1,
    "explanation": "Сниппет — это повторно используемый шаблон, похожий на функцию, поэтому {@render name(...)} можно вызывать многократно с разными параметрами. Рендеринг и есть смысл определения сниппета.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Какой тип имеет сниппет без объявленных параметров при неявной передаче в качестве children?",
    "options": [
      "Его нельзя передать",
      "Он должен быть строкой",
      "Это сниппет, не принимающий аргументов и рендерящий вложенную разметку",
      "Он становится элементом DOM"
    ],
    "correctIndex": 2,
    "explanation": "Разметка между тегами компонента становится неявным сниппетом children без параметров. Дочерний компонент рендерит его через {@render children()}.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Как родитель может передать именованный сниппет дочернему компоненту в Svelte 5?",
    "options": [
      "С помощью атрибута slot",
      "Передав сниппет в качестве значения пропа",
      "Написав его внутри svelte:head",
      "Используя bind:this"
    ],
    "correctIndex": 1,
    "explanation": "Сниппеты — это значения, поэтому родитель может присвоить его пропу, например header={...}, или передать в сокращённом атрибуте. Атрибуты slot принадлежат устаревшей системе слотов.",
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
    "question": "В устаревшем Svelte что открывает let:item на потребителе слота?",
    "options": [
      "Новую переменную состояния",
      "Слот-проп, переданный дочерним компонентом для этого рендеринга",
      "Ключ компонента",
      "Переменную CSS"
    ],
    "correctIndex": 1,
    "explanation": "Дочерние компоненты могут передавать значения наружу через слот с директивами let:, а родитель-потребитель получает их как переменные. Они ограничены этим содержимым слота.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Как ведут себя спред-пропы, когда тот же проп также записан явно после них?",
    "options": [
      "Спред игнорируется",
      "Всегда выбрасывается ошибка",
      "Побеждает следующий явный проп",
      "Всегда побеждает предыдущий спред"
    ],
    "correctIndex": 2,
    "explanation": "Атрибуты применяются по порядку, поэтому проп, записанный после спреда, переопределяет значение спреда для этого имени. Обратный порядок меняет победителя.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Какое утверждение об изолированных стилях в файле .svelte верно?",
    "options": [
      "Каждый селектор переписывается классом области видимости, чтобы совпадал только с этим компонентом",
      "Стили по умолчанию протекают во все компоненты",
      "Изолированные стили работают только в элементе head",
      "Компилятор удаляет все стили"
    ],
    "correctIndex": 0,
    "explanation": "Svelte добавляет класс области видимости к стилям компонента и соответствующей разметке, сохраняя их локальными. Глобальные стили требуют явного согласия, например :global.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Что делает компилятор с правилом стиля, селектор которого ничего не находит в компоненте?",
    "options": [
      "Он сохраняет его и предупреждает, что селектор не используется",
      "Он превращает его во встроенный стиль",
      "Он удаляет компонент",
      "Он молча применяет его ко всему документу"
    ],
    "correctIndex": 0,
    "explanation": "Неиспользуемые селекторы сообщаются предупреждением и вырезаются из сгенерированного CSS. Они молча не применяются глобально.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Как родитель может передать значение пользовательской CSS-переменной в дочерний компонент?",
    "options": [
      "Только через атрибуты встроенного стиля на теге дочернего компонента",
      "Определив переменную в :root в другом файле",
      "Пользовательские CSS-свойства не могут пересекать компоненты",
      "С помощью директивы bind:"
    ],
    "correctIndex": 0,
    "explanation": "Запись style=\"--accent: red\" на теге компонента задаёт пользовательское свойство для элементов внутри дочернего компонента, ссылающихся на var(--accent). Оно передаётся через наследование пользовательских свойств.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Что разработчик должен гарантировать для {@html content}?",
    "options": [
      "Что content является валидным JavaScript",
      "Что content является доверенной разметкой, потому что он вставляется без экранирования",
      "Что content не содержит тегов",
      "Что content является сниппетом"
    ],
    "correctIndex": 1,
    "explanation": "{@html} разбирает и вставляет строку как HTML без экранирования, поэтому небезопасный пользовательский ввод может внедрить разметку. Обеззараживание недоверенного ввода — ответственность приложения.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "accessibility"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Где в шаблоне компонента может появляться объявление {@const}?",
    "options": [
      "Только внутри блока скрипта",
      "Как непосредственный потомок блоков, таких как if, each, snippet или содержимое компонента, определяя локальную переменную для этой области",
      "В блоке style",
      "Только как элемент HTML верхнего уровня"
    ],
    "correctIndex": 1,
    "explanation": "{@const} создаёт константу с областью видимости шаблона, доступную последующим потомкам в том же блоке. Это не объявление скрипта, и она не может жить в CSS.",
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
    "question": "Что должен возвращать метод subscribe хранилища Svelte?",
    "options": [
      "Текущее значение",
      "Промис",
      "Функцию отписки",
      "Само хранилище"
    ],
    "correctIndex": 2,
    "explanation": "Контракт хранилища требует, чтобы subscribe(run) возвращал функцию, удаляющую эту подписку. Вызывающий код полагается на неё, чтобы остановить уведомления и избежать утечек.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Что writable.update(fn) передаёт в fn?",
    "options": [
      "Следующее значение, выбранное хранилищем",
      "Элемент DOM",
      "Текущее значение, и использует его возврат в качестве нового значения",
      "Функцию отписки"
    ],
    "correctIndex": 2,
    "explanation": "update получает текущее значение и сохраняет то, что возвращает колбэк. Этот шаблон позволяет не читать сначала устаревшее значение через get.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Внутри readable-хранилища как стартовая функция может позже опубликовать новое значение, например когда поступят свежие данные датчика?",
    "options": [
      "Вызвав set на хранилище из внешнего кода после его создания",
      "Присвоив заново аргумент начального значения, переданный в readable",
      "Вызвав колбэк set (или update), переданный стартовой функции, всякий раз, когда готово новое значение",
      "Подписавшись заново, чтобы start выполнялся для каждого нового значения"
    ],
    "correctIndex": 2,
    "explanation": "Стартовая функция получает колбэки set и update для внутренней публикации значений. Подписчики уведомляются о каждом новом значении, хотя readable не открывает внешний метод set для внешнего кода.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Для производного хранилища, созданного из массива хранилищ, что получает колбэк?",
    "options": [
      "Один объект хранилища",
      "Массив самих хранилищ",
      "Массив их текущих значений",
      "Функции отписки"
    ],
    "correctIndex": 2,
    "explanation": "derived([a, b], ([va, vb]) => ...) передаёт массив текущих значений, соответствующий массиву входных хранилищ. Колбэк пересчитывается при изменении любого входа.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Почему файлы .svelte.js на уровне модуля полезны для общего $state в Svelte 5?",
    "options": [
      "Они автоматически превращают состояние в хранилища",
      "Они позволяют модулю экспортировать реактивное состояние и функции, которые компоненты могут разделять",
      "Они принуждают к выполнению только на сервере",
      "Они устраняют необходимость в импортах"
    ],
    "correctIndex": 1,
    "explanation": "Модуль .svelte.js может хранить $state и экспортировать доступ, поэтому несколько компонентов разделяют один реактивный источник без хранилища. Модуль по-прежнему достигается импортом.",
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
    "question": "Какую форму ключа контекста рекомендуется использовать, когда несколько библиотек могут столкнуться?",
    "options": [
      "Короткую числовую строку",
      "Слово theme",
      "Symbol или класс, используемый в качестве ключа",
      "Имя файла компонента"
    ],
    "correctIndex": 2,
    "explanation": "Ключом может быть любое значение, а Symbol уникален, что позволяет избежать случайных столкновений со строковыми ключами другого кода. Короткие строки вроде theme легко перекрещиваются.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Где getContext можно успешно вызвать?",
    "options": [
      "Внутри onMount",
      "Во время инициализации компонента синхронно в скрипте компонента",
      "Внутри колбэка setTimeout",
      "В блоке style"
    ],
    "correctIndex": 1,
    "explanation": "getContext читает карту контекста инициализируемого компонента, поэтому должен выполняться синхронно во время настройки. Вызов позже, например в onMount, не имеет текущего контекста компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "Что сообщает hasContext(key)?",
    "options": [
      "Установил ли какой-либо предок значение для этого ключа",
      "Является ли ключ допустимым свойством CSS",
      "Можно ли записывать хранилище",
      "Смонтирован ли компонент"
    ],
    "correctIndex": 0,
    "explanation": "hasContext проверяет наличие ключа в унаследованном контексте, не извлекая его значение. Это не связано ни с состоянием монтирования, ни с записываемостью хранилища.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Что возвращает $state.snapshot(value) для проксированного объекта?",
    "options": [
      "Хранилище, оборачивающее объект",
      "Обычный нереактивный глубокий клон текущих данных",
      "Сам прокси",
      "Промис значения"
    ],
    "correctIndex": 1,
    "explanation": "snapshot убирает реактивность, клонируя текущие обычные данные, что полезно для передачи API, ожидающим обычные объекты. Исходное проксированное состояние остаётся реактивным.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Какое устаревшее утверждение является ошибкой в режиме рун?",
    "options": [
      "$: doubled = count * 2",
      "let doubled = $derived(count * 2)",
      "const doubled = $derived(count * 2)",
      "let { title } = $props()"
    ],
    "correctIndex": 0,
    "explanation": "Реактивные утверждения $: — это устаревший синтаксис, недопустимый, когда активен режим рун. $derived и $props — их эквиваленты в рунах.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Как устаревшее реактивное присваивание вида $: total = a + b ведёт себя при изменении a?",
    "options": [
      "Оно никогда не перезапускается",
      "Оно перезапускается перед обновлением DOM, использующим total",
      "Оно выполняется только во время компиляции",
      "Оно создаёт хранилище"
    ],
    "correctIndex": 1,
    "explanation": "Устаревшие реактивные утверждения перезапускаются при изменении ссылочных переменных, перед рендерингом зависимых частей. Хранилищ они не создают.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Какая миграция сохраняет работу устаревшего вычисления $: в режиме рун?",
    "options": [
      "Перенести его в правило CSS",
      "Заменить его значением $derived, вычисляемым из тех же входных данных",
      "Обернуть его в readable()",
      "Добавить его в svelte:head"
    ],
    "correctIndex": 1,
    "explanation": "$derived — это замена в рунах для реактивного объявления, вычисляющего значение. Остальные варианты вместо этого меняют стили, хранилища или содержимое head.",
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
    "question": "Что покажет список после двух нажатий Add?\n\n```\n<script>\n  let tags = $state([\"red\"]);\n</script>\n<button onclick={() => tags.push(\"blue\")}>Add</button>\n{#each tags as tag}<span>{tag}</span>{/each}\n```",
    "options": [
      "red, blue, blue",
      "blue, blue",
      "Только red",
      "red, blue"
    ],
    "correctIndex": 0,
    "explanation": "push мутирует проксированный массив $state, поэтому блок each перерендеривается после каждого нажатия. Два нажатия дважды добавляют blue после начального элемента red.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Что покажет абзац после одного нажатия Next?\n\n```\n<script>\n  let price = $state(20);\n  let label = $derived(price > 15 ? \"pricey\" : \"cheap\");\n</script>\n<button onclick={() => price = 10}>Next</button>\n<p>{label}</p>\n```",
    "options": [
      "pricey",
      "cheap",
      "10",
      "price > 15"
    ],
    "correctIndex": 1,
    "explanation": "Нажатие устанавливает price равным 10, производное условие становится ложным, и label пересчитывается в cheap.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "conditionals"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Что будет залогировано при монтировании и после нажатия Next, в этом порядке?\n\n```\n<script>\n  let room = $state(\"A\");\n  $effect(() => {\n    console.log(\"enter \" + room);\n    return () => console.log(\"leave \" + room);\n  });\n</script>\n<button onclick={() => room = \"B\"}>Next</button>\n```",
    "options": [
      "enter A, leave A, enter B",
      "enter A, enter B, leave B",
      "leave A, enter A, enter B",
      "Только enter B"
    ],
    "correctIndex": 0,
    "explanation": "Эффект выполняется после монтирования со значением A, его очистка выполняется перед повторным запуском для B, а затем эффект выполняется снова. Поэтому очистка логирует leave A между двумя строками enter.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Какой заголовок Wrap рендерит для <Wrap title=\"Reports\" page={2} />?\n<!-- Wrap.svelte -->\n\n```\n<script>\n  let { title, ...rest } = $props();\n</script>\n<Panel {...rest} />\n<!-- Panel renders its page prop in an h2 and title is not passed to it -->\n```",
    "options": [
      "Reports on page 2",
      "Только Page 2 внутри Panel",
      "Только Reports",
      "Ничего, rest пуст"
    ],
    "correctIndex": 1,
    "explanation": "title деструктурируется наружу, поэтому rest содержит page, и Panel получает page={2}. Panel не получает title, поэтому Reports панелью не показывается.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "После того как дочерний компонент увеличит свой привязываемый проп, что покажет абзац родителя?\n<!-- Parent.svelte -->\n\n```\n<script>\n  let total = $state(5);\n</script>\n<Stepper bind:total />\n<p>Total {total}</p>\n<!-- Stepper.svelte -->\n<script>\n  let { total = $bindable(0) } = $props();\n</script>\n<button onclick={() => total++}>+</button>\n```",
    "options": [
      "6",
      "5",
      "0",
      "total++"
    ],
    "correctIndex": 0,
    "explanation": "Проп $bindable при увеличении записывается обратно в привязанную переменную родителя. Абзац родителя читает то же состояние, поэтому показывает 6.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Что окажется в chosen после отметки Fruit и Veg при снятой Dairy?\n\n```\n<script>\n  let chosen = $state([]);\n</script>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"fruit\" /> Fruit</label>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"veg\" /> Veg</label>\n<label><input type=\"checkbox\" bind:group={chosen} value=\"dairy\" /> Dairy</label>\n<p>{chosen.join(\"+\")}</p>\n```",
    "options": [
      "fruitvegdairy",
      "fruit+veg+dairy",
      "fruit+veg",
      "veg+fruit"
    ],
    "correctIndex": 2,
    "explanation": "Группы флажков поддерживают массив отмеченных значений. При отмеченных fruit и veg и неотмеченном dairy привязанный массив содержит эти два значения в порядке DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Строки сохраняют свой введённый текст при обращении списка вспять. Почему этот ключевой блок each сохраняет текст за каждой строкой?\n\n```\n{#each rows as row (row.id)}\n  <input value={row.label} />\n{/each}\n```",
    "options": [
      "Потому что value привязан двусторонне",
      "Потому что ключ даёт Svelte стабильную идентичность, чтобы переместить существующий узел DOM вместе с его элементом",
      "Потому что элементы input никогда не пересоздаются",
      "Потому что rows сортируются по id"
    ],
    "correctIndex": 1,
    "explanation": "Ключевой блок переиспользует и перемещает узлы DOM для совпадающих ключей вместо пересоздания по позиции. Неключевой рендеринг по индексу оставил бы введённый текст привязанным к позиции.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "bindings"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Что покажется, когда промис будет отклонён?\n\n```\n<script>\n  let request = Promise.reject(new Error(\"offline\"));\n</script>\n{#await request}\n  <p>Waiting</p>\n{:then value}\n  <p>{value}</p>\n{:catch error}\n  <p>Failed: {error.message}</p>\n{/await}\n```",
    "options": [
      "Waiting",
      "undefined",
      "Failed: offline",
      "Необработанный оверлей"
    ],
    "correctIndex": 2,
    "explanation": "Отклонённый ожидаемый промис выбирает ветку catch с причиной отклонения. Текст pending заменяется.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "conditionals"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Что это рендерит?\n\n```\n{#snippet badge(text, urgent)}\n  <span>{urgent ? \"!\" : \"\"}{text}</span>\n{/snippet}\n{@render badge(\"New\", true)}\n```",
    "options": [
      "New",
      "!New",
      "urgentNew",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Сниппет рендерится с urgent равным true, поэтому тернарное выражение добавляет восклицательный знак перед текстом.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Какой заголовок и тело Shell покажет для <Shell><p>Body</p></Shell>, если сниппет head не передан?\n<!-- Shell.svelte -->\n\n```\n<script>\n  let { children, head } = $props();\n</script>\n<header>{@render head?.()}</header>\n<main>{@render children()}</main>\n```",
    "options": [
      "Пустой заголовок и Body в main",
      "Body и в заголовке, и в main",
      "Только Body простым текстом",
      "Ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "Необязательный рендеринг через head?.() пропускает отсутствующий сниппет head без ошибки. children содержит вложенный абзац и рендерится в main.",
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
    "question": "Что покажет абзац после нажатия Bump?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const score = writable(10);\n</script>\n<button onclick={() => score.update((n) => n + 5)}>Bump</button>\n<p>{$score}</p>\n```",
    "options": [
      "10",
      "15",
      "n + 5",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "update передаёт текущее значение 10 в колбэк и сохраняет его возврат 15. Префикс $ читает новое значение хранилища.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Сколько раз залогируется start после двух подписок и одной отписки, если вторая подписка остаётся?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const feed = readable(\"live\", () => { console.log(\"start\"); return () => console.log(\"stop\"); });\n  const off1 = feed.subscribe(() => {});\n  feed.subscribe(() => {});\n  off1();\n</script>\n```",
    "options": [
      "Дважды, по разу на подписчика",
      "Один раз, когда приходит первый подписчик; stop ещё не выполнялся",
      "Ни разу",
      "Один раз, и stop также выполняется немедленно"
    ],
    "correctIndex": 1,
    "explanation": "Стартовая функция выполняется, когда приходит первый подписчик, а не по разу на каждого подписчика. Она останавливается только когда число подписчиков достигает нуля, а здесь одна подписка остаётся.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Какое значение покажет абзац после выполнения этого скрипта?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(1);\n  const b = writable(2);\n  const total = derived([a, b], ([$a, $b]) => $a * $b);\n  a.set(4);\n</script>\n<p>{$total}</p>\n```",
    "options": [
      "2",
      "3",
      "6",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "Установка a равной 4 заставляет производный колбэк получить 4 и 2, поэтому он возвращает их произведение 8. Сложение дало бы 6, но колбэк умножает.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Что покажет Child, когда его рендерит этот родитель?\n<!-- Parent.svelte -->\n\n```\n<script>\n  import { setContext } from \"svelte\";\n  setContext(\"locale\", \"fr\");\n</script>\n<Child />\n<!-- Child.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  const locale = getContext(\"locale\");\n</script>\n<p>{locale}</p>\n```",
    "options": [
      "en",
      "undefined",
      "locale",
      "fr"
    ],
    "correctIndex": 3,
    "explanation": "Родитель устанавливает контекст locale во время инициализации, а дочерний компонент читает его во время своей инициализации. Отрендеренное значение — fr.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Помимо монтирования, когда выполняется очистка, возвращённая из onMount?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => {\n    console.log(\"ready\");\n    return () => console.log(\"gone\");\n  });\n</script>\n```",
    "options": [
      "При каждом изменении состояния",
      "Когда компонент уничтожается",
      "Во время серверного рендеринга",
      "Когда вкладка получает фокус"
    ],
    "correctIndex": 1,
    "explanation": "Функция, возвращённая из onMount, является его колбэком завершения. Она выполняется при уничтожении компонента, а не при каждом обновлении.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Какие логи произойдут, когда этот компонент смонтируется, а затем будет удалён?\n\n```\n<script>\n  function track(node) {\n    console.log(\"attached\");\n    return { destroy() { console.log(\"detached\"); } };\n  }\n</script>\n<div use:track></div>\n```",
    "options": [
      "attached, затем detached",
      "detached, затем attached",
      "Только attached",
      "Ничего, действия не могут логировать"
    ],
    "correctIndex": 0,
    "explanation": "Настройка действия выполняется при создании элемента и логирует attached. Его метод destroy выполняется при удалении элемента и логирует detached.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Что воспроизводится при нажатии Open, а затем что — при нажатии Close?\n\n```\n<script>\n  import { fly, fade } from \"svelte/transition\";\n  let open = $state(false);\n</script>\n<button onclick={() => open = true}>Open</button>\n<button onclick={() => open = false}>Close</button>\n{#if open}<p in:fly={{ y: 20 }} out:fade>Panel</p>{/if}\n```",
    "options": [
      "fade при открытии, fly при закрытии",
      "Без переходов",
      "fly при открытии и fade при закрытии",
      "Оба перехода в обоих направлениях"
    ],
    "correctIndex": 2,
    "explanation": "in:fly выполняется, когда элемент входит, а out:fade — когда уходит. Каждое направление использует свой именованный переход.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Какой визуальный эффект даёт animate:flip при переупорядочивании этого списка?\n\n```\n<script>\n  import { flip } from \"svelte/animate\";\n  let order = $state([\"top\", \"mid\", \"low\"]);\n</script>\n<button onclick={() => order = [...order].reverse()}>Reverse</button>\n{#each order as name (name)}\n  <div animate:flip={{ duration: 300 }}>{name}</div>\n{/each}\n```",
    "options": [
      "Элементы затухают, а новые появляются с затуханием",
      "Элементы мгновенно прыгают без движения",
      "Весь список перемонтируется в новом цвете",
      "Существующие элементы плавно анимируются от старых позиций к новым за 300 мс"
    ],
    "correctIndex": 3,
    "explanation": "Ключевая идентичность позволяет flip измерить позицию каждого элемента до и после переупорядочивания и анимировать дельту. Параметр duration задаёт длительность анимации.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Что происходит с локальным count, когда ключ меняется с 1 на 2?\n\n```\n<script>\n  let key = $state(1);\n</script>\n<button onclick={() => key = 2}>Change key</button>\n{#key key}\n  <Counter />\n{/key}\n<!-- Counter has its own local count state starting at 0 -->\n```",
    "options": [
      "Counter уничтожается и пересоздаётся, поэтому count начинается снова с 0",
      "Counter сохраняет свой старый count",
      "Страница перезагружается",
      "Происходит ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "Смена ключа пересоздаёт содержимое блока. Новый экземпляр Counter инициализирует свой локальный count с нуля.",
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
    "question": "Какой текст оценки отрендерится для score 74?\n\n```\n<script>\n  let score = $state(74);\n</script>\n{#if score >= 90}<p>A</p>{:else if score >= 75}<p>B</p>{:else if score >= 60}<p>C</p>{:else}<p>F</p>{/if}\n```",
    "options": [
      "A",
      "B",
      "C",
      "F"
    ],
    "correctIndex": 2,
    "explanation": "74 не проходит пороги A и B, но удовлетворяет порогу C, поэтому рендерится третья ветка.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Какие классы имеет кнопка, когда и open, и large равны true?\n\n```\n<script>\n  let open = $state(true);\n  let large = $state(true);\n</script>\n<button class=\"btn\" class:open class:large>Menu</button>\n```",
    "options": [
      "Только btn",
      "Только open large",
      "btn open large",
      "btn плюс строки class:open и class:large"
    ],
    "correctIndex": 2,
    "explanation": "Статический класс присутствует всегда, а каждая директива class добавляет свой класс, когда одноимённая переменная истинна. Здесь обе директивы истинны.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Какое встроенное пользовательское свойство получает карточка?\n\n```\n<script>\n  let accent = $state(\"teal\");\n</script>\n<div style:--accent={accent} class=\"card\">Card</div>\n<style>.card { border-color: var(--accent); }</style>\n```",
    "options": [
      "--accent: teal в качестве встроенного пользовательского свойства",
      "border-color: teal напрямую в разметке",
      "Ничего, директивам style нужен класс",
      "accent в качестве имени класса"
    ],
    "correctIndex": 0,
    "explanation": "Директива style:--accent записывает пользовательское свойство встроенно с текущим значением состояния. Таблица стилей затем читает его через var(--accent).",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "state-runes"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Какие текстовые элементы отрендерятся из этих чисел?\n{#each [2, 3] as n}\n\n```\n  {@const label = n + \"!\"}\n  <p>{label}</p>\n{/each}\n```",
    "options": [
      "2 и 3",
      "n! и n!",
      "Ошибка, потому что @const нужен скрипт",
      "2! и 3!"
    ],
    "correctIndex": 3,
    "explanation": "{@const} — это объявление с областью видимости шаблона, вычисляемое для каждой итерации. Оно строит 2! для первого элемента и 3! для второго.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Что браузер покажет для этой строки разметки?\n\n```\n<script>\n  let html = \"<em>Hi</em>\";\n</script>\n<p>{html}</p>\n<div>{@html html}</div>\n```",
    "options": [
      "<em>Hi</em> буквально в абзаце и курсивный Hi в div",
      "Курсивный Hi в обоих местах",
      "Пустой абзац и курсивный Hi в div",
      "Только предупреждение компиляции, ничего не рендерится"
    ],
    "correctIndex": 0,
    "explanation": "Обычный вывод выражения экранирует строку как текст, а {@html} интерпретирует её как разметку. Поэтому абзац показывает теги буквально, а div показывает курсивный Hi.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "После ввода 42 в это числовое поле какое утверждение об amount верно?\n\n```\n<script>\n  let amount = $state(null);\n</script>\n<input type=\"number\" bind:value={amount} />\n<p>{typeof amount}: {amount}</p>\n```",
    "options": [
      "amount — строка \"42\"",
      "amount — число 42",
      "amount остаётся null",
      "Поле не может дать 42"
    ],
    "correctIndex": 1,
    "explanation": "Числовое поле преобразует введённый текст в число при привязке к переменной состояния. Отображение поэтому будет number: 42.",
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
    "question": "Что происходит с фокусом при монтировании этого компонента?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let field;\n  onMount(() => field.focus());\n</script>\n<input bind:this={field} placeholder=\"Name\" />\n```",
    "options": [
      "Ничего, bind:this всегда undefined",
      "Ошибка, потому что onMount выполняется на сервере",
      "Поле ввода получает фокус после монтирования",
      "Поле ввода удаляется"
    ],
    "correctIndex": 2,
    "explanation": "bind:this присваивает элемент после его монтирования, а onMount выполняется после этого в браузере. Поэтому вызов focus там безопасен.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Что залогируется при нажатии Inner, если порядок обработки событий — обычное всплытие?\n\n```\n<script>\n  let log = [];\n  function stop(e) { log.push(\"inner\"); e.stopPropagation(); }\n</script>\n<div onclick={() => log.push(\"outer\")}>\n  <button onclick={stop}>Inner</button>\n</div>\n<p>{log.join(\",\")}</p>\n```",
    "options": [
      "inner,outer",
      "outer,inner",
      "Только inner",
      "Ничего не логируется"
    ],
    "correctIndex": 2,
    "explanation": "Внутренний обработчик выполняется первым при всплытии и вызывает stopPropagation, поэтому внешний обработчик div никогда не выполняется.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Что эта оконная привязка поддерживает обновлённым?\n\n```\n<svelte:window bind:innerWidth />\n<p>Width {innerWidth}</p>\n```",
    "options": [
      "Ширину ближайшего компонента",
      "Текущую ширину области просмотра всякий раз при изменении размера окна",
      "Длину заголовка документа",
      "Только начальную ширину во время компиляции"
    ],
    "correctIndex": 1,
    "explanation": "bind:innerWidth на svelte:window реактивно отслеживает ширину области просмотра при изменении размера окна.",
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
    "question": "Какой title получает Child из этой комбинации спреда и явного атрибута?\n\n```\n<Child {...{ title: \"Spread\", size: 1 }} title=\"Explicit\" />\n```",
    "options": [
      "Explicit, потому что он записан после спреда",
      "Spread, потому что спреды всегда побеждают",
      "Оба title, объединённые",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Более поздние атрибуты переопределяют более ранние для одного и того же пропа. Поэтому явный title после спреда побеждает title из спреда.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "component-composition"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Какие метаданные окажутся в head документа из этого компонента?\n\n```\n<svelte:head>\n  <meta name=\"description\" content=\"Invoice tools\" />\n  <title>Invoices</title>\n</svelte:head>\n<h1>Invoices</h1>\n```",
    "options": [
      "Только h1 становится заголовком",
      "Метаописание и title Invoices помещаются в head",
      "Тег meta рендерится внутри h1",
      "Содержимое svelte:head игнорируется"
    ],
    "correctIndex": 1,
    "explanation": "svelte:head перемещает своих потомков, таких как title и meta, в head документа. h1 остаётся в теле и не используется как заголовок.",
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
    "question": "Какие строки это рендерит?\n\n```\n<script>\n  let scores = { ann: 7, bo: 9 };\n</script>\n{#each Object.entries(scores) as [name, score]}\n  <p>{name}: {score}</p>\n{/each}\n```",
    "options": [
      "ann: 7 и bo: 9",
      "7: ann и 9: bo",
      "scores дважды",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Object.entries даёт пары [ключ, значение], и здесь каждая пара рендерит имя, за которым следует его оценка.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Каков вероятный результат во время выполнения при рендеринге этого ключевого списка?\n\n```\n<script>\n  let ids = $state([5, 5]);\n</script>\n{#each ids as id (id)}<p>{id}</p>{/each}\n```",
    "options": [
      "Два абзаца со значением 5",
      "Только один абзац",
      "Ошибка о том, что ключи each должны быть уникальными",
      "Отсортированные абзацы 5 и 5"
    ],
    "correctIndex": 2,
    "explanation": "Оба элемента дают ключ 5, нарушая требование уникальности для ключевых блоков each. Svelte выбрасывает ошибку вместо угадывания, какому элементу принадлежит узел.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "reactivity"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Какое число рендерит это производное вычисление?\n\n```\n<script>\n  let n = $state(5);\n  let total = $derived.by(() => {\n    let sum = 0;\n    for (let i = 0; i < n; i++) sum += i;\n    return sum;\n  });\n</script>\n<p>{total}</p>\n```",
    "options": [
      "15",
      "10",
      "5",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Цикл складывает 0, 1, 2, 3 и 4, что даёт 10. $derived.by пересчитывает этот результат при каждом изменении n.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "loops"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "В каком порядке появятся два лога после нажатия Bump, если очистка эффекта выполняется перед следующим эффектом?\n\n```\n<script>\n  let level = $state(1);\n  $effect.pre(() => console.log(\"pre \" + level));\n  $effect(() => console.log(\"post \" + level));\n</script>\n<button onclick={() => level = 2}>Bump</button>\n<p>{level}</p>\n```",
    "options": [
      "post 2 до того, как DOM покажет 2, затем pre 2",
      "pre 2 до обновления DOM, затем post 2 после него",
      "Только post 2, pre-эффекты никогда не выполняются снова",
      "Только pre 1 и post 1"
    ],
    "correctIndex": 1,
    "explanation": "$effect.pre запланирован перед сбросом DOM для нового значения, а обычный $effect выполняется после обновления DOM. Поэтому pre логирует перед post при одном и том же изменении.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Сколько раз эффект залогируется после нажатия Change?\n\n```\n<script>\n  let watched = $state(\"a\");\n  let ignored = $state(0);\n  $effect(() => {\n    console.log(watched);\n    untrack(() => ignored++);\n  });\n</script>\n<button onclick={() => ignored++}>Change</button>\n```",
    "options": [
      "Дважды, по разу на нажатие",
      "Один раз только при монтировании, потому что чтения ignored не отслеживаются",
      "Ни разу",
      "Один раз на рендеринг кнопки"
    ],
    "correctIndex": 1,
    "explanation": "Эффект отслеживает watched, но мутация ignored читается внутри untrack, и изменение ignored его не перезапускает. Нажатие только увеличивает неотслеживаемую переменную.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "state-runes"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "После нажатия Edit что по-прежнему верно относительно объекта-снимка?\n\n```\n<script>\n  let draft = $state({ text: \"one\" });\n  const saved = $state.snapshot(draft);\n  draft.text = \"two\";\n</script>\n<button onclick={() => draft.text = \"three\"}>Edit</button>\n<p>{saved.text} / {draft.text}</p>\n```",
    "options": [
      "saved.text равен two, а draft.text равен three",
      "saved.text равен one, а draft.text равен two до нажатия",
      "saved и draft — один и тот же объект",
      "saved.text следует каждой последующей правке draft"
    ],
    "correctIndex": 1,
    "explanation": "snapshot взял обычный клон, когда draft.text был равен one, поэтому последующие мутации draft не меняют saved. До нажатия абзац показывал бы one и two.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Что покажет абзац после нажатия Move?\n\n```\n<script>\n  class Point { constructor() { this.x = 1; } }\n  let point = $state(new Point());\n</script>\n<button onclick={() => point.x++}>Move</button>\n<p>{point.x}</p>\n```",
    "options": [
      "2, потому что экземпляр класса глубоко проксирован",
      "1, потому что мутация поля экземпляра класса сама по себе не запускает реактивность",
      "undefined",
      "Ошибка компиляции"
    ],
    "correctIndex": 1,
    "explanation": "Обычные экземпляры классов не подвергаются глубокому проксированию со стороны $state, поэтому мутация x не уведомляет абзац. Реактивным обновлением было бы присваивание самого point.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Что залогирует эта последовательность подписки?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const ready = writable(false);\n  const off = ready.subscribe((v) => console.log(v));\n  ready.set(true);\n  off();\n  ready.set(false);\n</script>\n```",
    "options": [
      "false, true, false",
      "Только true",
      "false, true",
      "Только false"
    ],
    "correctIndex": 2,
    "explanation": "Подписка немедленно сообщает false, установка true уведомляет активную подписку, а отписка не даёт позднему set залогироваться.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Какой ярлык покажет availability при stock равном 4?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const stock = writable(4);\n  const availability = derived(stock, ($stock) => $stock > 0 ? \"in stock\" : \"sold out\");\n</script>\n<p>{$availability}</p>\n```",
    "options": [
      "sold out",
      "in stock",
      "4",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Производный колбэк получает текущее значение stock 4, и ветка больше-нуля истинна. Поэтому хранилище содержит in stock.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "conditionals"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Что происходит на необязательном маршруте страницы, когда номер страницы не указан?\n<!-- src/routes/shop/[[page]]/+page.svelte -->\n\n```\n<script>\n  import { page } from \"$app/state\";\n</script>\n<p>Page {page.params.page ?? \"home\"}</p>\n```",
    "options": [
      "Он соответствует /shop и показывает home",
      "Он не соответствует ни одному URL",
      "Он буквально соответствует /shop/undefined",
      "Он всегда перенаправляет на /shop/1"
    ],
    "correctIndex": 0,
    "explanation": "Двойные квадратные скобки объявляют необязательный параметр, поэтому маршрут соответствует при опущенном сегменте. Резервное выражение затем показывает home.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Что страница получает в качестве data, когда загрузки макета и страницы обе возвращают значения?\n\n```\n// src/routes/+layout.server.js\nexport const load = () => ({ user: \"Ada\" });\n// src/routes/account/+page.server.js\nexport const load = ({ parent }) => parent().then(({ user }) => ({ greeting: \"Hi \" + user }));\n// +page.svelte renders data.user and data.greeting\n```",
    "options": [
      "Только greeting",
      "Только user",
      "И user из макета, и greeting, построенный из него",
      "Ничего, загрузки полностью перезаписывают друг друга"
    ],
    "correctIndex": 2,
    "explanation": "Данные загрузки макета доступны дочерним страницам через parent(), и их поля остаются частью объединённых данных страницы, если не переопределены. Загрузка страницы добавляет greeting на основе этого значения user.",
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
    "question": "Что покажет страница после отправки этого действия с пустым именем?\n<!-- +page.svelte -->\n\n```\n<script>\n  let { form } = $props();\n</script>\n<form method=\"POST\"><input name=\"name\" /><button>Join</button></form>\n{#if form?.error}<p>{form.error}</p>{/if}\n<!-- +page.server.js action returns fail(400, { error: \"Name required\" }) for an empty name -->\n```",
    "options": [
      "Пустую перезагрузку страницы без данных формы",
      "Name required из возвращённого пропа form",
      "Страницу ошибки 500",
      "Действие игнорируется, потому что у формы нет JS"
    ],
    "correctIndex": 1,
    "explanation": "fail возвращает ActionFailure, чьи данные открываются как проп form. Поэтому условие рендерит сообщение об ошибке без полной ошибки страницы.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Что этот вызов compile просит компилятор сгенерировать?\n\n```\nimport { compile } from \"svelte/compiler\";\nconst output = compile(source, { generate: \"server\" });\n```",
    "options": [
      "Серверный JavaScript для рендеринга HTML на сервере",
      "Точку входа браузерного бандла",
      "Только CSS",
      "Конфигурацию адаптера"
    ],
    "correctIndex": 0,
    "explanation": "Опция generate выбирает серверный вывод, который организует рендеринг компонента для SSR HTML, а не клиентский код монтирования в DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "server-side-rendering"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Что тест должен сделать после синхронного вызова этого обработчика клика с низкоуровневым API монтирования, перед утверждением нового текста?\n\n```\nimport { mount, flushSync } from \"svelte\";\nconst app = mount(Counter, { target: document.body });\ndocument.querySelector(\"button\").click();\n// assertion about the updated count goes here\n```",
    "options": [
      "Вызвать flushSync(), чтобы сбросить ожидающие эффекты и обновления DOM",
      "Снова вызвать compile()",
      "Перезапустить тестовый раннер",
      "Установить ssr = false"
    ],
    "correctIndex": 0,
    "explanation": "В низкоуровневом API mount обновления DOM от синхронного клика ожидают сброса. flushSync принудительно выполняет их перед утверждениями.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "effect-runes"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Какое поведение ожидается от этой разметки изображения с пустым атрибутом alt?\n\n```\n<img src=\"divider.png\" alt=\"\" />\n<button aria-label=\"Close dialog\">×</button>\n```",
    "options": [
      "Svelte предупреждает, что alt отсутствует",
      "Нет предупреждения об отсутствующем alt для изображения, а у кнопки с иконкой есть доступное имя",
      "Кнопка недоступна, потому что содержит символ",
      "Компилятор удаляет оба элемента"
    ],
    "correctIndex": 1,
    "explanation": "Явно пустой alt помечает декоративное изображение, поэтому текст alt не отсутствует. aria-label даёт кнопке только из символа доступное имя.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "template-syntax"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Что SvelteKit делает с этой ссылкой до того, как пользователь по ней кликнет?\n\n```\n<a href=\"/settings\" data-sveltekit-preload-data=\"viewport\">Settings</a>\n```",
    "options": [
      "Он предварительно загружает код и данные, когда ссылка входит в область просмотра",
      "Он пререндерит весь сайт",
      "Он отключает клиентскую навигацию",
      "Он отправляет маршрут на сервер как форму"
    ],
    "correctIndex": 0,
    "explanation": "Значение viewport для предзагрузки просит SvelteKit начать загрузку связанного маршрута, когда якорь станет видимым. Это предзагрузка, а не пререндеринг и не отключение навигации.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "На какой вид вывода нацелена эта конфигурация?\n\n```\n// svelte.config.js\nimport adapter from \"@sveltejs/adapter-static\";\nexport default { kit: { adapter: adapter() } };\n// src/routes/+layout.js\nexport const prerender = true;\n```",
    "options": [
      "Обработчик запросов Node.js",
      "Статические HTML-файлы, которые можно отдавать без сервера SvelteKit",
      "Только API-маршруты",
      "Десктопное приложение"
    ],
    "correctIndex": 1,
    "explanation": "adapter-static с пререндерингом издаёт статичные HTML-страницы во время сборки. Эти файлы может хостить обычный статичный сервер.",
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
    "question": "Что разметка с учётом TypeScript в этом компоненте требует от родителя?\n<!-- Editor.svelte -->\n\n```\n<script lang=\"ts\">\n  type Props = { count: number; label?: string };\n  let { count, label = \"untitled\" }: Props = $props();\n</script>\n<p>{label}: {count}</p>\n```",
    "options": [
      "Родитель должен передать count числом; label можно опустить",
      "Родитель должен передать label и может опустить count",
      "Родитель не может передать ни один из пропов",
      "Оба пропа автоматически становятся строками"
    ],
    "correctIndex": 0,
    "explanation": "Тип Props помечает count как обязательный, а label — как необязательный со значением по умолчанию. svelte-check обеспечивает этот контракт для использования родителем.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Что включение этой настройки Vite позволяет разработчикам проверять во время отладки?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nexport default { plugins: [sveltekit()] };\n// terminal: NODE_OPTIONS=\"--inspect\" npm run dev\n```",
    "options": [
      "Серверные точки останова и переменные в инспекторе Node",
      "Только размеры производственного бандла",
      "Содержимое базы данных",
      "CSS-переменные в браузере"
    ],
    "correctIndex": 0,
    "explanation": "Node inspect открывает серверный процесс для отладчика, позволяя ставить точки останова в серверном коде, таком как функции load и хуки. Браузерный CSS и базы данных он не проверяет.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "vite-plugin"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Что {#key} сбрасывает в этом сниппете при изменении userId?\n\n```\n<script>\n  import Profile from \"./Profile.svelte\";\n  let userId = $state(1);\n</script>\n<button onclick={() => userId++}>Next user</button>\n{#key userId}<Profile id={userId} />{/key}\n```",
    "options": [
      "Только подпись кнопки",
      "Экземпляр Profile пересоздаётся для нового пользователя",
      "Маршрут меняется",
      "userId становится хранилищем"
    ],
    "correctIndex": 1,
    "explanation": "Ключевое выражение меняется при увеличении userId, поэтому содержимое блока уничтожается и пересоздаётся. Новый Profile получает новый проп id.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "component-composition"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Чем очистка, возвращённая из onMount, отличается от колбэка onDestroy?",
    "options": [
      "Они не связаны: очистка onMount выполняется только после обновлений",
      "Очистка onMount также выполняется при уничтожении компонента, потому что зарегистрирована как колбэк завершения",
      "onDestroy выполняется во время серверного рендеринга",
      "Очистка onMount возвращает узел DOM"
    ],
    "correctIndex": 1,
    "explanation": "Обе формы назначают работу на время уничтожения, при этом onMount возвращает свою очистку в той же фазе завершения. onDestroy — явная устаревшая регистрация, и ни одна не выполняется как серверный рендер-хук.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "На что ожидание tick() после изменения состояния позволяет полагаться последующему коду?",
    "options": [
      "На перемонтирование компонента",
      "На то, что ожидающие изменения состояния сброшены в DOM",
      "На завершение серверного обращения",
      "На отписку всех хранилищ"
    ],
    "correctIndex": 1,
    "explanation": "tick() разрешается после того, как Svelte сбросит ожидающие обновления DOM. Код после await может безопасно читать обновлённый DOM, в отличие от кода, выполняемого синхронно после присваивания.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "reactivity"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Какой механизм эпохи рун ближе всего заменяет чтение DOM в beforeUpdate?",
    "options": [
      "$effect.pre, который выполняется перед применением обновлений DOM",
      "onMount, который выполняется один раз",
      "Стартовые функции readable-хранилищ",
      "Переход CSS"
    ],
    "correctIndex": 0,
    "explanation": "beforeUpdate выполнялся перед каждым обновлением DOM, что соответствует времени $effect.pre в режиме рун. onMount — одноразовый браузерный хук и не повторяется при каждом обновлении.",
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
    "question": "Когда выполняется устаревший колбэк afterUpdate, что только что произошло?",
    "options": [
      "Скрипт компонента сейчас выполнится",
      "DOM обновлён в ответ на изменение состояния",
      "SSR завершён",
      "Создано хранилище"
    ],
    "correctIndex": 1,
    "explanation": "afterUpdate выполняется после обновления DOM, вызванного изменением, что делает его подходящим для измерения или фокусировки элементов. Это не хук инициализации и не серверный хук.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "reactive-statements"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Что может вернуть действие, чтобы реагировать на изменения параметров и завершение?",
    "options": [
      "Объект с методами update и destroy",
      "Сниппет",
      "Промис элемента",
      "Значение хранилища"
    ],
    "correctIndex": 0,
    "explanation": "Настройка действия может вернуть update(newParam) для изменений параметров и destroy() для удаления элемента. Эти хуки поддерживают императивную работу с DOM в актуальном состоянии.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Если действие определяет update, но его параметр никогда не меняется, когда вызывается update?",
    "options": [
      "На каждом тике страницы",
      "Только изначально, во время настройки",
      "Когда значение параметра меняется после настройки",
      "Никогда, update не используется"
    ],
    "correctIndex": 2,
    "explanation": "Настройка получает начальный параметр. Необязательный метод update позже вызывается только при изменении выражения параметра.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Что может вернуть пользовательская функция перехода, описывая анимацию?",
    "options": [
      "Только имя класса CSS",
      "Объект с delay, duration, easing и функциями css или tick",
      "Элемент DOM",
      "Подписку хранилища"
    ],
    "correctIndex": 1,
    "explanation": "Функция перехода получает узел и параметры и возвращает детали времени и интерполяции. Функция css интерполирует строку таблицы стилей, а tick императивно интерполирует значения.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "animations"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Когда директива перехода выполняет свою анимацию?",
    "options": [
      "Когда элемент создаётся в DOM или уничтожается из него, в зависимости от in, out или обоих",
      "Непрерывно, пока виден",
      "Только во время компиляции",
      "Когда вкладка браузера закрывается"
    ],
    "correctIndex": 0,
    "explanation": "Переходы привязаны к вставке и удалению, вызываемым блоками вроде if или key. Простая видимость через CSS их не запускает.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Что ограничивает модификатор |local на переходе?",
    "options": [
      "Он делает переход глобальным",
      "Он воспроизводится только когда ближайший блок сам создаёт или уничтожает элемент, а не когда это делает предок",
      "Он отключает переход на мобильных устройствах",
      "Он привязывает переход к хранилищу"
    ],
    "correctIndex": 1,
    "explanation": "Локальные переходы пропускают воспроизведение, когда объемлющий блок создаёт или уничтожает всё поддерево. Они воспроизводятся при изменениях собственного содержащего блока.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Где можно разместить директиву animate:?",
    "options": [
      "На любом элементе в любом месте",
      "Только на прямом потомке ключевого блока each",
      "Только внутри svelte:head",
      "Только на полях формы"
    ],
    "correctIndex": 1,
    "explanation": "Flip-анимациям нужно, чтобы блок each отслеживал идентичность и измерял позиции, поэтому animate должен быть на прямом потомке ключевого each. В других местах нет переупорядочивания для анимации.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Как время flip-анимации может варьироваться для каждого элемента?",
    "options": [
      "Передачей функции duration, получающей узел, элемент и индекс",
      "Добавлением имени CSS-кадра",
      "Использованием |local",
      "Привязкой duration к хранилищу"
    ],
    "correctIndex": 0,
    "explanation": "Параметр duration может быть функцией от узла, элемента и индекса, позволяя поздним элементам задерживаться или выполняться дольше. Имена CSS-кадров и локальные модификаторы не дают такого поэлементного вычисления.",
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
    "question": "Для чего используется svelte:element?",
    "options": [
      "Для создания элемента DOM, чей тег выбирается во время выполнения из переменной",
      "Для объявления маршрута",
      "Для создания хранилища",
      "Для открытия сниппета"
    ],
    "correctIndex": 0,
    "explanation": "svelte:element рендерит динамический тег, такой как section или article, на основе пропа тега. Обычные статичные теги пишутся напрямую в разметке.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "В режиме рун Svelte 5 как обычно рендерится динамически выбранный компонент?",
    "options": [
      "Только через svelte:component",
      "Присвоением компонента переменной и использованием её как тега",
      "Через bind:this",
      "Через слот"
    ],
    "correctIndex": 1,
    "explanation": "Компоненты в режиме рун — это значения, поэтому переменную, содержащую компонент, можно использовать напрямую как тег, например <Current />. svelte:component — устаревшее написание.",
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
    "question": "Что особенного в элементах наподобие svelte:window и svelte:body?",
    "options": [
      "Они рендерятся как буквальные пользовательские элементы",
      "Они прикрепляют обработчики и привязки к глобальным объектам вместо обычных узлов DOM",
      "Они работают только в CSS",
      "Они создают маршруты"
    ],
    "correctIndex": 1,
    "explanation": "Эти специальные элементы открывают window, document или body для привязок и обработчиков событий вместо создания обычных элементов в разметке. Это не определения маршрутов.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "events"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Что содержит $$props в устаревшем компоненте?",
    "options": [
      "Только пропы, объявленные через export let",
      "Все пропы, переданные компоненту, включая необъявленные",
      "Колбэки жизненного цикла",
      "Только пользовательские CSS-свойства"
    ],
    "correctIndex": 1,
    "explanation": "$$props — это реактивный объект всех пропов, переданных устаревшему компоненту. Объявленные пропы также доступны по отдельности через export let.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "props",
      "reactive-statements"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Какую проблему решает generics на скрипте компонента?",
    "options": [
      "Он задаёт размер бандла",
      "Он объявляет параметр типа, повторно используемый пропами в том же компоненте",
      "Он создаёт сегмент маршрута",
      "Он стилизует компонент"
    ],
    "correctIndex": 1,
    "explanation": "Атрибут generics вводит параметр типа, такой как T, на который могут ссылаться типы пропов в этом компоненте. Маршрутизация и стилизация обрабатываются в других местах.",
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
    "question": "Какой инструмент сообщает диагностику TypeScript и Svelte без издания сборки?",
    "options": [
      "svelte-check",
      "vite build",
      "adapter-static",
      "действие enhance для формы"
    ],
    "correctIndex": 0,
    "explanation": "svelte-check анализирует файлы .svelte и сообщает диагностику типов, доступности и компилятора. Сборка через Vite — отдельный этап.",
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
    "question": "Какое предупреждение компилятора вероятно для элемента с обработчиком клика, но без клавиатурного эквивалента?",
    "options": [
      "Неиспользуемый селектор CSS",
      "Предупреждение a11y о том, что неинтерактивным или кликабельным элементам нужна поддержка клавиатуры",
      "Предупреждение об отсутствующем адаптере",
      "Предупреждение о дублирующемся ключе"
    ],
    "correctIndex": 1,
    "explanation": "Svelte предупреждает, когда кликабельные неинтерактивные элементы нельзя использовать с клавиатуры. Неиспользуемый CSS и дублирующиеся ключи — другая диагностика.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Что такое несоответствие гидратации?",
    "options": [
      "Класс CSS, используемый только на сервере",
      "Разметка, отрендеренная на сервере, отличается от начального клиентского рендера того же компонента",
      "Отсутствующий плагин Vite",
      "Два маршрута с одним и тем же файлом пути"
    ],
    "correctIndex": 1,
    "explanation": "Гидратация ожидает, что начальная разметка клиента и сервера совпадут. Значения вроде случайных чисел или текущего времени, отрендеренные по-разному, могут вызвать несоответствие.",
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
    "question": "Почему обращение к window на верхнем уровне может сломать серверный рендеринг?",
    "options": [
      "Window существует только в браузере, поэтому ссылка на него во время SSR может выбросить ошибку",
      "Svelte удаляет window из всех бандлов",
      "Обращение к window всегда создаёт хранилище",
      "Маршруты не могут читать глобальные переменные"
    ],
    "correctIndex": 0,
    "explanation": "Серверный рендеринг выполняется в Node без глобальной переменной окна браузера. Защита проверками browser или перенос доступа в onMount позволяет избежать ошибки.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Что определяет файл SvelteKit +server.js?",
    "options": [
      "Компонент страницы",
      "Обработчики запросов для маршрутной точки",
      "CSS для маршрута",
      "Усилитель действия формы"
    ],
    "correctIndex": 1,
    "explanation": "Модуль +server.js экспортирует обработчики HTTP-методов, такие как GET или POST, для своего маршрута. Интерфейс страницы остаётся в +page.svelte.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Если и статичный, и динамический сегменты могли бы соответствовать пути, какой побеждает в SvelteKit?",
    "options": [
      "Динамический сегмент",
      "Статичный сегмент",
      "Макет",
      "Тот файл, который был создан первым"
    ],
    "correctIndex": 1,
    "explanation": "Приоритет маршрутизации предпочитает более специфичные статичные маршруты динамическим захватам. Порядок создания файлов соответствие не определяет.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "Что родительская группа маршрутов, такая как (admin), делает с URL?",
    "options": [
      "Она добавляет admin к пути",
      "Она организует маршруты, не добавляя сегмент в URL",
      "Она автоматически делает маршрут приватным",
      "Она создаёт динамический параметр"
    ],
    "correctIndex": 1,
    "explanation": "Группы маршрутов ограничивают макеты и организацию, будучи опущенными из URL. Например, страница настроек внутри (admin) достигается по /settings.",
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
    "question": "Что рендерит граница +error.svelte?",
    "options": [
      "Только ошибки компиляции",
      "Ближайшую страницу ошибки для ошибок, выброшенных в её поддереве, с информацией об ошибке",
      "Маршрут для /error",
      "Все страницы 404 в приложении"
    ],
    "correctIndex": 1,
    "explanation": "Границы ошибок перехватывают ошибки загрузки и рендеринга от потомков и показывают ближайший компонент +error. Ошибки компиляции вместо этого обрабатываются инструментарием.",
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
    "question": "Когда загружающую функцию SvelteKit нужно помещать в +page.server.js, а не в +page.js?",
    "options": [
      "Когда ей нужен заголовок страницы",
      "Когда она должна выполняться только на сервере, например для использования секретов или базы данных",
      "Когда она возвращает строку",
      "Когда маршрут динамический"
    ],
    "correctIndex": 1,
    "explanation": "Серверные файлы загрузки выполняются только на сервере, поэтому секреты и серверные ресурсы остаются там. Универсальная загрузка в +page.js может выполняться и на сервере, и на клиенте.",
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
    "question": "Что объявляет функция depends() в загружающей функции SvelteKit?",
    "options": [
      "Ключ зависимости, на который позже может нацелиться invalidate(), чтобы перезапустить загрузку",
      "Имя поля формы",
      "Зависимость CSS",
      "Группу маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "depends помечает зависимости данных пользовательскими ключами или URL. Вызов invalidate с совпадающим ключом перезапускает затронутые загрузки во время навигации или после действий.",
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
    "question": "Как загружающая функция страницы может прочитать данные, возвращённые загрузкой её макета?",
    "options": [
      "Через проп data только во время сборки",
      "Вызвав parent() в load и дожидавшись объединённых данных макета",
      "Импортировав компонент макета",
      "Через bind:this"
    ],
    "correctIndex": 1,
    "explanation": "parent() разрешается в данные загрузки макета для предков текущего маршрута. Так загружающая функция страницы может повторно использовать или расширять значения, такие как текущий пользователь.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Что происходит, когда загружающая функция SvelteKit возвращает промис, не дождавшись его?",
    "options": [
      "Навигация всегда ждёт его перед рендерингом чего-либо",
      "Страница может отрендериться с ожидающим промисом, который разметка ожидает, транслируя результат позже",
      "Промис отбрасывается",
      "Он становится действием формы"
    ],
    "correctIndex": 1,
    "explanation": "Возврат недождавшегося промиса позволяет SSR сначала транслировать оболочку. Компоненты обычно ожидают этот промис в блоке await, показывая резервное содержимое по мере поступления данных.",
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
    "question": "Как именованное действие формы, такое как save, выбирается из разметки?",
    "options": [
      "Атрибутом action=\"?/save\" на POST-форме",
      "Атрибутом data с именем функции",
      "Автоматически по тексту кнопки",
      "Через bind:group"
    ],
    "correctIndex": 0,
    "explanation": "Именованные действия адресуются запросом ?/name в атрибуте action формы. Действие по умолчанию используется, когда имя не указано.",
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
    "question": "Какие методы могут запускать действия форм SvelteKit?",
    "options": [
      "Только GET-формы",
      "POST-формы",
      "Ссылки, нажатые с модификаторами",
      "Сообщения WebSocket"
    ],
    "correctIndex": 1,
    "explanation": "Действия форм предназначены для мутаций и вызываются отправкой POST. GET-навигация и ссылки вместо этого используют загружающие функции и маршрутизацию.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Что различает аргумент типов результата в колбэке enhance?",
    "options": [
      "Виды результатов CSS",
      "Исходы успеха, неудачи, перенаправления и ошибки от действия",
      "Приоритеты маршрутов",
      "Виды подписок хранилищ"
    ],
    "correctIndex": 1,
    "explanation": "Колбэки enhance могут проверить, успешно ли действие, не прошло ли проверку, перенаправило ли или выбросило ошибку. Обработка каждого результата позволяет интерфейсу соответственно обновляться.",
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
    "question": "Почему формы SvelteKit по-прежнему работают при отключённом JavaScript?",
    "options": [
      "Потому что enhance компилируется в CSS",
      "Потому что нативный POST на конечную точку действия работает без клиентского усиления",
      "Потому что действия выполняются в браузере",
      "Потому что адаптер отправляет данные формы по электронной почте"
    ],
    "correctIndex": 1,
    "explanation": "Прогрессивное улучшение накладывает JavaScript на форму, которая уже имеет допустимые метод и действие. Без JS браузер выполняет обычный POST и получает результирующую страницу.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Какая опция страницы контролирует, пререндерится ли маршрут во время сборки?",
    "options": [
      "csr",
      "prerender",
      "trailingSlash",
      "ssr"
    ],
    "correctIndex": 1,
    "explanation": "prerender = true просит SvelteKit отрендерить страницу во время сборки. csr, ssr и trailingSlash вместо этого контролируют клиентский рендеринг, серверный рендеринг и форму завершающего слэша в URL.",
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
    "question": "Как SvelteKit обнаруживает ссылки для пререндеринга при включённом обходе?",
    "options": [
      "Он сканирует исходники компонентов на комментарии",
      "Он следует отрендеренным ссылкам от записей пререндеринга во время сборки",
      "Он требует каждый URL из robots.txt",
      "Он читает имя адаптера"
    ],
    "correctIndex": 1,
    "explanation": "При пререндеринге с обходом SvelteKit стартует от записей и следует ссылкам, найденным в отрендеренных страницах. Текст комментариев и имена адаптеров обнаружение не определяют.",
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
    "question": "Какой вывод адаптера является отдельным сервером Node?",
    "options": [
      "adapter-static",
      "adapter-node",
      "adapter-auto в неизвестной среде",
      "Без адаптера, только плагин Vite"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node строит серверную точку Node, которая может слушать порт и обрабатывать запросы. adapter-static издаёт файлы, а один только плагин Vite развёрнутый сервер не производит.",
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
    "question": "Что делает fallback adapter-static для конфигурации одностраничного приложения?",
    "options": [
      "Он отключает всю маршрутизацию",
      "Он указывает резервную страницу, отдаваемую для неподходящих маршрутов, вместо пререндеринга каждого маршрута",
      "Он превращает приложение в сервер Node",
      "Он создаёт фавиконы"
    ],
    "correctIndex": 1,
    "explanation": "Резерв, такой как 200.html, позволяет статичному хосту отдавать эту оболочку для клиентских маршрутов. Отдельные маршруты в этом режиме пререндерятся не все.",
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
    "question": "Какую роль играет сам плагин Vite sveltekit()?",
    "options": [
      "Он заменяет адаптер",
      "Он интегрирует маршрутизацию SvelteKit, загрузку и обработку SSR в конвейер разработки и сборки Vite",
      "Он только минифицирует CSS",
      "Он хранит данные форм"
    ],
    "correctIndex": 1,
    "explanation": "Плагин подключает SvelteKit к Vite для разработки и сборок. Адаптеры развёртывания остаются отдельной конфигурацией в svelte.config.js.",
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
    "question": "Какой доступ к среде ограничен серверным кодом в SvelteKit?",
    "options": [
      "Переменные $env/static/public",
      "Доступ $env/dynamic/private",
      "И публичные, и приватные модули везде",
      "import.meta.env.DEV в браузере"
    ],
    "correctIndex": 1,
    "explanation": "Приватные модули среды доступны только на сервере, защищая секреты от клиентского бандла. Публичные переменные предназначены для открытия браузерному коду.",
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
    "question": "Какие переменные из $env/static/public предназначены для браузерного кода?",
    "options": [
      "Переменные с префиксом PUBLIC_",
      "Переменные с именем SECRET_",
      "Все переменные среды",
      "Никакие, переменные среды только серверные"
    ],
    "correctIndex": 0,
    "explanation": "Статичные публичные переменные должны использовать префикс PUBLIC_, настроенный для приложения. Это явное согласие сохраняет остальные значения среды приватными.",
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
    "question": "Что хук handle в SvelteKit может делать для каждого запроса?",
    "options": [
      "Устанавливать заголовки или cookie в ответе и передавать управление через resolve",
      "Компилировать компоненты",
      "Заменять адаптер во время выполнения",
      "Создавать маршруты"
    ],
    "correctIndex": 0,
    "explanation": "Хук handle оборачивает обработку запроса, поэтому может добавить заголовки, установить cookie или выполнить аутентификацию перед вызовом resolve(event). Компиляция и маршрутизация происходят через другие механизмы.",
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
    "question": "Что делает goto() в $app/navigation?",
    "options": [
      "Он перезагружает текущий CSS",
      "Он выполняет клиентскую навигацию на URL, при необходимости инвалидируя данные",
      "Он компилирует целевой маршрут",
      "Он открывает новый сервер Vite"
    ],
    "correctIndex": 1,
    "explanation": "goto навигирует внутри SPA через маршрутизацию SvelteKit и запускает загружающие функции цели. Приложение он не перестраивает и серверы не запускает.",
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
    "question": "Как можно отменить навигацию, когда у пользователя есть несохранённые изменения?",
    "options": [
      "beforeNavigate, вернувшим значение или вызвавшим cancel для этой навигации",
      "Установив csr = false",
      "Добавив ключевой блок each",
      "Вызвав untrack"
    ],
    "correctIndex": 0,
    "explanation": "beforeNavigate позволяет коду наложить вето на ожидающую навигацию, например когда грязная форма потеряла бы правки. Опции страницы и помощники реактивности маршрутизацию не блокируют.",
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
    "question": "Что контролирует data-sveltekit-preload-code=\"hover\"?",
    "options": [
      "Отправляются ли ссылки как формы",
      "Предзагрузку JavaScript связанного маршрута при наведении",
      "Серверные cookie",
      "Записи пререндеринга"
    ],
    "correctIndex": 1,
    "explanation": "Предзагрузка кода заранее загружает чанк JavaScript маршрута, не обязательно запуская его данные загрузки. POST-формы, cookie и пререндеринг — отдельные вопросы.",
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
    "question": "Что такое водопад запросов в загружающей функции SvelteKit?",
    "options": [
      "Цепочка, где каждый fetch ждёт предыдущий, замедляя общее время",
      "Каскад CSS для вложенных компонентов",
      "Обход пререндеринга",
      "Последовательность действий форм"
    ],
    "correctIndex": 0,
    "explanation": "Ожидание fetch один за другим сериализует их сетевое время, когда они независимы. Запуск их вместе или потоковая передача промисов позволяет избежать этой избежимой задержки.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "load-functions"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Как SvelteKit относится к повторяющимся одинаковым GET-fetch внутри одной загрузки?",
    "options": [
      "Каждый вызов всегда делает отдельный браузерный запрос",
      "Одинаковые GET-запросы в одной загрузке дедуплицируются",
      "Fetch отключён в load",
      "Дедуплицируются только POST-запросы"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit мемоизирует одинаковые GET-fetch во время загрузки, чтобы общие помощники не дублировали сетевую работу. Независимые URL по-прежнему загружаются отдельно.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "performance"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Какой подход DevTools ставит код на паузу при изменении конкретного значения $state во время разработки?",
    "options": [
      "Добавление {@debug value} в шаблон",
      "Установка prerender = true",
      "Использование adapter-node",
      "Добавление ключевого блока each"
    ],
    "correctIndex": 0,
    "explanation": "{@debug} логирует изменяющиеся значения в разработке и в зависимости от настройки может останавливаться в отладчике. Пререндеринг, адаптеры и ключи each выполнение не ставят на паузу.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "state-runes"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Какой тестовый запрос предпочтителен для поиска кнопки по её доступному имени?",
    "options": [
      "getByRole(\"button\", { name: ... })",
      "querySelector только по внутреннему классу",
      "getByText для скрытой подписи",
      "Чтение пропов компонента напрямую"
    ],
    "correctIndex": 0,
    "explanation": "Ролевые запросы соответствуют тому, как элемент видит вспомогательная технология, включая его доступное имя. Селекторы классов хрупки, а пропы — детали реализации.",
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
    "question": "Какая структура заголовков наиболее доступна в разметке страницы?",
    "options": [
      "Заголовки, выбираемые только по размеру шрифта, с пропуском уровней",
      "Логический порядок заголовков с использованием элементов заголовков для структуры документа",
      "Div с жирным текстом вместо заголовков",
      "Много элементов h1 для каждого абзаца"
    ],
    "correctIndex": 1,
    "explanation": "Пользователи программ чтения с экрана навигируют по контуру заголовков, поэтому семантические элементы заголовков в логическом порядке помогают. Визуальный размер можно независимо задать CSS.",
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
    "question": "Какую асинхронную работу на страницах SvelteKit обычно следует избегать на верхнем уровне компонента?",
    "options": [
      "Чтение пропа data, переданного из load",
      "Запрос данных, блокирующий рендеринг, когда им место в загружающей функции",
      "Регистрацию onMount",
      "Объявление $state"
    ],
    "correctIndex": 1,
    "explanation": "Запрос данных страницы относится к загружающим функциям, чтобы SvelteKit мог правильно его выполнять, транслировать, кешировать и предварительно загружать. Запрос на верхнем уровне в компонентах усложняет SSR и гидратацию.",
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
    "question": "Что title из svelte:head вносит в доступность клиентской навигации?",
    "options": [
      "Вообще ничего",
      "SvelteKit использует новый title в своём объявлении живой области после навигации",
      "Он становится параметром маршрута",
      "Он заменяет h1 в DOM"
    ],
    "correctIndex": 1,
    "explanation": "После навигации SvelteKit объявляет новую страницу через её title в вежливой живой области. Элемент title остаётся в head документа, а не заменяет заголовки.",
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
    "question": "Что залогируется, когда этот компонент уничтожается после монтирования?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  onMount(() => {\n    console.log(\"up\");\n    return () => console.log(\"down\");\n  });\n</script>\n<p>Panel</p>\n```",
    "options": [
      "up при монтировании, затем down при уничтожении",
      "down при монтировании, затем up при уничтожении",
      "Только up, очистка никогда не выполняется",
      "Ничего на клиенте"
    ],
    "correctIndex": 0,
    "explanation": "onMount логирует up после монтирования компонента в браузере. Его возвращённая очистка — это завершение, поэтому down логируется при уничтожении компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Что залогирует обработчик после await tick()?\n\n```\n<script>\n  import { tick } from \"svelte\";\n  let label = $state(\"old\");\n  async function change() {\n    label = \"new\";\n    await tick();\n    console.log(document.querySelector(\"p\").textContent);\n  }\n</script>\n<button onclick={change}>Change</button>\n<p>{label}</p>\n```",
    "options": [
      "old",
      "new",
      "undefined",
      "label"
    ],
    "correctIndex": 1,
    "explanation": "Присваивание label планирует обновление DOM, а ожидание tick дожидается этого сброса. Последующее чтение DOM поэтому видит new.",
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
    "question": "Какое значение действие логирует изначально и после изменения параметра?\n\n```\n<script>\n  function paint(node, colour) {\n    console.log(\"set \" + colour);\n    return { update(next) { console.log(\"set \" + next); } };\n  }\n  let colour = $state(\"red\");\n</script>\n<div use:paint={colour}></div>\n<button onclick={() => colour = \"blue\"}>Paint blue</button>\n```",
    "options": [
      "set red при настройке, затем set blue из update после нажатия",
      "set blue только при настройке",
      "set red дважды без update",
      "Ничего, действия не получают обновлений"
    ],
    "correctIndex": 0,
    "explanation": "Настройка получает начальный параметр red. Когда colour меняется на blue, Svelte вызывает возвращённый метод update с новым параметром.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "state-runes"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Что этот пользовательский переход возвращает для каждого кадра анимации через css?\n\n```\n<script>\n  function widen(node, { duration = 200 }) {\n    return { duration, css: (t) => `opacity: ${t}` };\n  }\n  let show = $state(false);\n</script>\n<button onclick={() => show = !show}>Toggle</button>\n{#if show}<p transition:widen>Card</p>{/if}\n```",
    "options": [
      "Ширину от 0 до ширины узла",
      "Непрозрачность, интерполируемую от 0 до 1 по мере хода перехода",
      "Цвет от красного к синему",
      "Никаких визуальных изменений"
    ],
    "correctIndex": 1,
    "explanation": "Колбэк css вызывается с прогрессом t на протяжении duration. Возврат opacity: t затухание элемента при входе и обращает его при выходе для двустороннего перехода.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "В каком направлении панель входит при показе?\n\n```\n<script>\n  import { fly } from \"svelte/transition\";\n  let show = $state(false);\n</script>\n<button onclick={() => show = true}>Show</button>\n{#if show}<p in:fly={{ x: 120, duration: 400 }}>Panel</p>{/if}\n```",
    "options": [
      "Она влетает справа на 120px",
      "Она влетает сверху",
      "Она только уменьшается",
      "Она не движется"
    ],
    "correctIndex": 0,
    "explanation": "fly с положительным смещением x начинает элемент сдвинутым вправо и анимирует его в естественную позицию. Директива in: ограничивает это движение входом.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Что происходит только на выходе в этой разметке?\n\n```\n<script>\n  import { scale } from \"svelte/transition\";\n  let open = $state(true);\n</script>\n<button onclick={() => open = false}>Close</button>\n{#if open}<div out:scale>Dialog</div>{/if}\n```",
    "options": [
      "Div масштабируется при создании",
      "Div появляется мгновенно и масштабируется при удалении",
      "Div скользит, пока виден",
      "Ничего не анимируется"
    ],
    "correctIndex": 1,
    "explanation": "out:scale выбирает только выходную анимацию. У входа директивы перехода нет, поэтому элемент появляется немедленно и анимируется при уничтожении.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Что это рендерит, когда kind равен \"header\"?\n\n```\n<script>\n  let kind = $state(\"header\");\n</script>\n<svelte:element this={kind} class=\"title\">Report</svelte:element>\n```",
    "options": [
      "Буквальный тег <svelte:element>",
      "Элемент h1",
      "Элемент header, содержащий Report",
      "Компонент с именем Report"
    ],
    "correctIndex": 2,
    "explanation": "svelte:element создаёт тег DOM с именем переменной this. При kind, равном header, отрендеренный элемент — header с текстом внутри.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Что рендерится при нажатии toggle?\n\n```\n<script>\n  import Editor from \"./Editor.svelte\";\n  import Viewer from \"./Viewer.svelte\";\n  let editing = $state(false);\n  const Current = $derived(editing ? Editor : Viewer);\n</script>\n<button onclick={() => editing = true}>Edit</button>\n<Current text=\"Draft\" />\n```",
    "options": [
      "Viewer меняется на Editor пересозданием компонента на той же позиции",
      "Оба компонента рендерятся вместе",
      "Ошибка компиляции, потому что компоненты не могут быть переменными",
      "Меняется только текст кнопки"
    ],
    "correctIndex": 0,
    "explanation": "В режиме рун компонент — это значение, здесь выбираемое производной переменной. Изменение editing меняет значение компонента, и Svelte рендерит Editor вместо Viewer.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "derived-runes"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Какие значения узлов этот устаревший компонент передаёт дальше для <List title=\"Games\" />?\n<!-- List.svelte -->\n\n```\n<script>\n  export let title;\n</script>\n<Panel {...$$props} />\n<!-- Panel renders title in an h2 -->\n```",
    "options": [
      "Только title, потому что $$props включает объявленные пропы",
      "Никаких пропов, $$props пуст в дочерних компонентах",
      "Хранилище, содержащее title",
      "Только разметку children"
    ],
    "correctIndex": 0,
    "explanation": "$$props содержит все пропы, переданные устаревшему компоненту, включая здесь его объявленный проп title. Его спред поэтому пробрасывает title в Panel.",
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
    "question": "Что сообщает svelte-check, когда этот родитель опускает обязательный обобщённый проп?\n<!-- Picker.svelte -->\n\n```\n<script lang=\"ts\" generics=\"T\">\n  type Props = { value: T };\n  let { value }: Props = $props();\n</script>\n<p>{value}</p>\n<!-- Parent.svelte -->\n<Picker />\n```",
    "options": [
      "Никакой диагностики, generics делают пропы необязательными",
      "Ошибка типа, потому что value обязателен по Props",
      "Только предупреждение CSS",
      "Родитель компилируется для использования Picker без value"
    ],
    "correctIndex": 1,
    "explanation": "Обобщённый компонент по-прежнему требует проп value, объявленный в его типе Props. Его пропуск в родителе — ошибка типа, сообщаемая svelte-check.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Что содержит output.css.code после компиляции этого компонента?\n\n```\nimport { compile } from \"svelte/compiler\";\nconst output = compile(\"<p class=note>Hi</p><style>.note { color: red; }</style>\");\n```",
    "options": [
      "Пустой CSS, потому что Svelte отбрасывает стили",
      "Изолированный CSS для правила note",
      "Ссылку на внешний файл таблицы стилей",
      "Только заголовок HTML"
    ],
    "correctIndex": 1,
    "explanation": "Результат компиляции открывает сгенерированные JavaScript и CSS. Стили компонента издаются как изолированный CSS в выводе css, а не отбрасываются.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "styling"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Какое несоответствие гидратация может сообщить для этого компонента?\n\n```\n<script>\n  let stamp = Date.now();\n</script>\n<p>{stamp}</p>\n```",
    "options": [
      "Метка сервера и более поздняя метка клиента могут различаться для начального рендера",
      "Ничего, Date.now заморожен во время гидратации",
      "Абзац удаляется на сервере",
      "Выполняется действие формы"
    ],
    "correctIndex": 0,
    "explanation": "Сервер вычисляет Date.now во время SSR, а клиент вычисляет его снова во время гидратации, потенциально давая разный текст. Начальная разметка должна быть детерминированной, чтобы избежать несоответствия.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "reactivity"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Какое безопасное браузерное место для этого обращения к window?\n\n```\n<script>\n  import { onMount } from \"svelte\";\n  let width = $state(0);\n  onMount(() => { width = window.innerWidth; });\n</script>\n<p>{width}</p>\n```",
    "options": [
      "Верхний уровень любого серверно рендерящегося компонента",
      "Внутри onMount, который выполняется только в браузере после монтирования",
      "Внутри правила CSS",
      "Внутри setContext во время SSR"
    ],
    "correctIndex": 1,
    "explanation": "onMount не выполняется во время серверного рендеринга, поэтому window там существует. Начальное серверное значение остаётся 0, пока браузер не впишет реальную ширину.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Какой ответ эта конечная точка даёт на GET-запрос?\n\n```\n// src/routes/api/status/+server.js\nexport function GET() {\n  return Response.json({ ok: true }, { status: 201 });\n}\n```",
    "options": [
      "HTML-страницу со статусом 201",
      "JSON-тело {\"ok\":true} со статусом HTTP 201",
      "Перенаправление на /api/status",
      "Результат действия формы"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик GET возвращает Response, чьё тело — JSON, а статус — 201. Конечные точки возвращают ответы напрямую, а не рендерят страницы.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Какая страница рендерится для GET /about, когда существуют оба файла?\n\n```\n// src/routes/[slug]/+page.svelte renders \"dynamic {params}\"\n// src/routes/about/+page.svelte renders \"About page\"\n```",
    "options": [
      "Динамическая страница [slug]",
      "Статичная страница about",
      "Обе страницы, вложенные вместе",
      "Ошибка 404, потому что маршруты конфликтуют"
    ],
    "correctIndex": 1,
    "explanation": "Статичные сегменты имеют приоритет над динамическими, поэтому /about соответствует маршруту about. Динамический маршрут обрабатывал бы другие пути из одного сегмента.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Где в этом дереве применяется обёртка макета admin?\n\n```\n// src/routes/(admin)/+layout.svelte renders an admin nav and children\n// src/routes/(admin)/settings/+page.svelte\n// src/routes/reports/+page.svelte\n```",
    "options": [
      "Только к settings, потому что (admin) опущен из URL, но ограничивает своё поддерево",
      "Также к reports, потому что макеты глобальны",
      "Ни к одной странице, группы игнорируются",
      "Только если URL равен /admin/settings"
    ],
    "correctIndex": 0,
    "explanation": "Папка группы ограничивает макет маршрутами под ней, не внося сегмент в URL. Settings использует макет admin по адресу /settings; reports находится вне группы.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "component-composition"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Что рендерится, когда загрузка дочерней панели управления выбрасывает error(403, \"Staff only\")?\n<!-- src/routes/dash/+error.svelte -->\n\n```\n<script>\n  import { page } from \"$app/state\";\n</script>\n<h1>{page.status}: {page.error.message}</h1>\n<!-- src/routes/dash/+page.server.js load throws the 403 error above -->\n```",
    "options": [
      "Обычная страница панели управления с пустым заголовком",
      "Граница ошибки dash, показывающая 403 и Staff only",
      "Пустая белая страница в продакшене",
      "Только корневой макет, без интерфейса ошибки где-либо"
    ],
    "correctIndex": 1,
    "explanation": "Ближайшая граница +error для поддерева dash перехватывает выброшенную ошибку. Её состояние page открывает статус 403 и переданное сообщение.",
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
    "question": "Какое значение доступно из универсальной загрузки по адресу /books/dune?\n\n```\n// src/routes/books/[title]/+page.js\nexport const load = async ({ params, fetch }) => {\n  const res = await fetch(\"/api/book/\" + params.title);\n  return { book: await res.json() };\n};\n// Assume the API returns { name: \"Dune\" }\n```",
    "options": [
      "Только page.params, данные загрузки теряются",
      "data.book.name равно Dune в +page.svelte",
      "500, потому что fetch не может выполняться в универсальной загрузке",
      "Сырой объект Response в качестве data.book"
    ],
    "correctIndex": 1,
    "explanation": "Универсальная загрузка получает params и помощник fetch от SvelteKit. Она дожидается JSON и возвращает его, поэтому соответствующий компонент страницы получает data.book.name.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Что запускается снова после того, как действие формы вызывает invalidate(\"app:cart\")?\n\n```\n// +page.js load calls depends(\"app:cart\") and returns the cart count\n// +page.server.js default action mutates the cart and calls invalidate(\"app:cart\")\n```",
    "options": [
      "Только само действие",
      "Загрузка страницы, зависящая от app:cart, обновляя счётчик",
      "Перезапуск dev-сервера Vite",
      "Перекомпиляция всего CSS"
    ],
    "correctIndex": 1,
    "explanation": "depends зарегистрировала загрузку под ключом app:cart, поэтому invalidate нацеливается на эту загрузку и перезапускает её. Несвязанная инфраструктура, такая как dev-сервер, не затрагивается.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Что страница логирует первым, когда выполняется эта потоковая загрузка?\n\n```\n// +page.server.js\nexport const load = () => {\n  console.log(\"load start\");\n  return { later: Promise.resolve(\"ready\") };\n};\n// +page.svelte uses {#await data.later}Loading{:then value}{value}{/await}\n```",
    "options": [
      "ready перед load start",
      "load start, затем ветка pending, пока промис не разрешится",
      "500, потому что промисы загрузки не могут транслироваться",
      "Loading навсегда, потому что промисы отбрасываются"
    ],
    "correctIndex": 1,
    "explanation": "Загружающая функция стартует синхронно, логирует и возвращает ожидающий промис в качестве данных. SSR может сначала транслировать ветку pending, а позже сбросить разрешённое значение.",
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
    "question": "Что рендерит Card, когда родитель не передаёт children?\n<!-- Card.svelte (legacy) -->\n\n```\n<p><slot>Empty tray</slot></p>\n<!-- Parent usage: <Card /> -->\n```",
    "options": [
      "Окружающий абзац опускается",
      "Ошибка компиляции из-за отсутствующих children",
      "Текст из имени файла Card",
      "Резервное содержимое слота \"Empty tray\""
    ],
    "correctIndex": 3,
    "explanation": "В устаревшем компоненте содержимое, записанное внутри элемента slot, является резервным содержимым. Оно рендерится, когда родитель не даёт children для этого слота.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Каково значение абзаца после двойной отправки этой формы?\n\n```\n<script>\n  let saves = 0;\n  function save() { saves++; }\n</script>\n<form on:submit|preventDefault|once={save}><button>Save</button></form>\n<p>{saves}</p>\n```",
    "options": [
      "2, потому что обе отправки запускают обработчик",
      "1, и обе отправки перезагружают страницу",
      "2, с предотвращённой перезагрузкой оба раза",
      "1, с предотвращённой перезагрузкой при обработанной отправке"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор once удаляет слушатель после первого вызова, поэтому saves увеличивается только один раз. preventDefault останавливает перезагрузку для этой обработанной отправки.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "forms"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Что происходит с интервалом после того, как единственный подписчик отписывается?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  export const clock = readable(\"start\", (set) => {\n    const id = setInterval(() => set(\"tick\"), 1000);\n    return () => clearInterval(id);\n  });\n  const off = clock.subscribe(() => {});\n  off();\n</script>\n```",
    "options": [
      "Он продолжает тикать вечно, потому что возвращённая функция игнорируется",
      "set выбрасывает ошибку, потому что у readable-хранилища нет внутреннего сеттера",
      "Интервал очищается возвращённой стоп-функцией, поэтому поздние тики не отправляются",
      "Автоматически создаётся новый подписчик"
    ],
    "correctIndex": 2,
    "explanation": "Функция, возвращённая из стартового колбэка, — это стоп-функция. Svelte вызывает её, когда уходит последний подписчик, что здесь очищает интервал.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "В тесте @testing-library/svelte что показывает абзац после дождавшегося клика?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Bump</button>\n<p>{count}</p>\n<!-- test: render(Counter); await userEvent.click(screen.getByRole(\"button\", { name: \"Bump\" })) -->\n```",
    "options": [
      "0, потому что обработчики клика не выполняются в тестах jsdom",
      "Ошибка запроса, потому что кнопки нельзя кликать по роли",
      "2, потому что render кликает кнопку один раз во время настройки",
      "1, потому что дождавшийся клик запускает обработчик и сбрасывает обновление"
    ],
    "correctIndex": 3,
    "explanation": "Клик userEvent отправляет клик кнопки, а тестовая библиотека дожидается результирующего tick перед возвратом управления. Поэтому состояние count обновляется до 1.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Какой разработческий вывод этот тег добавляет, когда приложение работает в режиме dev?\n\n```\n<script>\n  let count = $state(1);\n</script>\n{@debug count}\n<button onclick={() => count++}>Plus</button>\n```",
    "options": [
      "Он рендерит count дополнительным абзацем на странице",
      "Он загружает count в производственную аналитическую конечную точку",
      "Он позволяет инструментам браузера devtools проверять обновления count через консоль и компонентный инструментарий",
      "Он ставит выполнение на паузу, как оператор debugger, при каждом рендере"
    ],
    "correctIndex": 2,
    "explanation": "{@debug} — это помощь в разработке, сообщающая перечисленные значения в браузерные devtools при их изменении. Видимой разметки он не рендерит и выполнение не ставит на паузу.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "state-runes"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Что покажет абзац после выполнения этого обновления?\n\n```\n<script>\n  import { writable } from \"svelte/store\";\n  const score = writable(2);\n  score.update((n) => n * 3);\n</script>\n<p>{$score}</p>\n```",
    "options": [
      "2, потому что update игнорирует результат своего колбэка",
      "undefined, потому что update не возвращает значения для показа",
      "3, потому что колбэк напрямую заменяет сохранённое значение",
      "6, потому что update передаёт текущее 2 в колбэк и сохраняет возвращённое 6"
    ],
    "correctIndex": 3,
    "explanation": "writable.update вызывает колбэк с текущим значением и сохраняет то, что он возвращает. Умножение 2 на 3 оставляет в хранилище 6.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Какой итог покажет абзац?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const a = writable(2);\n  const b = writable(3);\n  const total = derived([a, b], ([$a, $b]) => $a + $b);\n</script>\n<p>{$total}</p>\n```",
    "options": [
      "Строку \"23\", потому что значения массива конкатенируются",
      "undefined, потому что форме массива нужен колбэк-объект",
      "5, потому что оба текущих значения хранилищ передаются в колбэк",
      "0, потому что производные хранилища начинаются пустыми"
    ],
    "correctIndex": 2,
    "explanation": "Форма массива derived передаёт в колбэк массив исходных значений. Сложение текущих значений 2 и 3 даёт числовой итог 5.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Чем станет текст span после изменения label с \"Open\" на \"Close\"?\n\n```\n<script>\n  let label = $state(\"Open\");\n  function tooltip(node, text) {\n    node.textContent = text;\n    return { update(newText) { node.textContent = newText; } };\n  }\n</script>\n<span use:tooltip={label}></span>\n<button onclick={() => label = \"Close\"}>Toggle</button>\n```",
    "options": [
      "\"Open\", потому что параметры действия читаются только один раз",
      "Пустым, потому что у span нет потомков",
      "\"Close\" только из разметки потомков span",
      "\"Close\", потому что метод update действия получает новый параметр"
    ],
    "correctIndex": 3,
    "explanation": "Когда выражение параметра меняется, Svelte вызывает метод update действия с новым значением. Этот метод записывает Close в textContent узла.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "state-runes"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Что flip делает для элемента Pen, когда этот список переупорядочивается?\n\n```\n<script>\n  let items = $state([\n    { id: 1, name: \"Pen\", duration: 150 },\n    { id: 2, name: \"Pad\", duration: 80 }\n  ]);\n</script>\n<button onclick={() => items.reverse()}>Reorder</button>\n<ul>{#each items as item (item.id)}<li animate:flip={{ duration: item.duration }}>{item.name}</li>{/each}</ul>\n```",
    "options": [
      "Ничего, потому что flip выполняется только при монтировании",
      "Он затухает Pen и создаёт для него новый узел",
      "Он сам переупорядочивает массив",
      "Он анимирует перемещение Pen в новую позицию за 150 мс"
    ],
    "correctIndex": 3,
    "explanation": "animate:flip анимирует существующий ключевой элемент между его старой и новой позициями. Поэлементный параметр duration здесь для Pen равен 150.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Что преобразует импорты .svelte в этой обычной конфигурации Vite?\n\n```\n// vite.config.js\nimport { svelte } from \"@sveltejs/vite-plugin-svelte\";\nexport default { plugins: [svelte()] };\n```",
    "options": [
      "Адаптер SvelteKit компилирует файлы во время развёртывания",
      "Ядро Vite нативно разбирает файлы .svelte",
      "Плагин svelte из @sveltejs/vite-plugin-svelte запускает компилятор Svelte",
      "Браузер компилирует компоненты во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Для обычного приложения Vite плагин @sveltejs/vite-plugin-svelte подключается к преобразованиям Vite и компилирует файлы .svelte. Проекты SvelteKit вместо этого используют плагин sveltekit.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Что сообщает svelte-check для этого использования родителем?\n<!-- Child.svelte -->\n\n```\n<script generics=\"Item extends { value: number }\" lang=\"ts\">\n  type Props = { item: Item };\n  let { item }: Props = $props();\n</script>\n<p>{item.value}</p>\n<!-- Parent.svelte -->\n<Child item={{ value: \"high\" }} />\n```",
    "options": [
      "Никакой диагностики, потому что строки преобразуются в числа во время выполнения",
      "Никакой диагностики, потому что обобщённый проп необязателен",
      "Ошибка выполнения только в производственных сборках",
      "Ошибка типа, потому что value — строка, а ограничение требует числа"
    ],
    "correctIndex": 3,
    "explanation": "Обобщённое ограничение требует, чтобы Item имел числовое свойство value. Передача строкового значения нарушает это ограничение, поэтому svelte-check это сообщает.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "Что показывает Chip?\n\n```\n// theme.js\nexport const themeKey = Symbol(\"theme\");\n<!-- Parent.svelte -->\n<script>\n  import { setContext } from \"svelte\";\n  import { themeKey } from \"./theme.js\";\n  setContext(themeKey, \"dark\");\n</script>\n<Chip />\n<!-- Chip.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  import { themeKey } from \"./theme.js\";\n  const theme = getContext(themeKey);\n</script>\n<p>{theme}</p>\n```",
    "options": [
      "undefined, потому что контекст хранит только объекты",
      "Значение Symbol, отрендеренное как текст",
      "\"dark\", потому что тот же экспортированный ключ Symbol находит значение контекста родителя",
      "Ошибка компиляции, потому что Symbol не могут быть ключами контекста"
    ],
    "correctIndex": 2,
    "explanation": "Оба компонента импортируют один и тот же экземпляр Symbol из общего модуля. getContext с этим ключом возвращает значение, установленное родителем во время инициализации.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Что Layout рендерит для этого использования страницы?\n<!-- Layout.svelte -->\n\n```\n<script>\n  let { header, children } = $props();\n</script>\n<header>{@render header()}</header>\n<main>{@render children()}</main>\n<!-- Page usage -->\n<Layout>{#snippet header()}<h1>Reports</h1>{/snippet}<p>Body</p></Layout>\n```",
    "options": [
      "Только абзац Body, потому что сниппетам header нужен тег slot",
      "h1 в качестве children и никакого текста Body",
      "Ошибка компиляции за неявную передачу именованного сниппета",
      "Заголовок Reports в header и Body в элементе main"
    ],
    "correctIndex": 3,
    "explanation": "Сниппет, объявленный среди children, передаётся как именованный проп, когда совпадает с именем деструктурированного пропа. Layout рендерит header и children на своих местах.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Что залогируется в абзаце при нажатии кнопки Inner?\n\n```\n<script>\n  let log = $state(\"\");\n</script>\n<div onclick={() => log = \"outer\"}>\n  <button onclick={(event) => { event.stopPropagation(); log = \"inner\"; }}>Inner</button>\n</div>\n<p>{log}</p>\n```",
    "options": [
      "Только \"outer\", потому что обработчики выполняются от внешнего к внутреннему",
      "\"inner then outer\", потому что оба обработчика выполняются всегда",
      "Пустую строку, потому что stopPropagation отменяет сам клик",
      "Только \"inner\", потому что stopPropagation предотвращает всплытие к обработчику div"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик кнопки выполняется первым и вызывает stopPropagation. Поэтому событие не всплывает к обработчику окружающего div, оставляя log равным inner.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Какое значение останется показанным, если единственный подписчик отпишется до истечения задержки?\n\n```\n<script>\n  import { readable } from \"svelte/store\";\n  const ready = readable(false, (set) => {\n    const id = setTimeout(() => set(true), 1000);\n    return () => clearTimeout(id);\n  });\n  const off = ready.subscribe(() => {});\n  off();\n</script>\n<p>{$ready}</p>\n```",
    "options": [
      "true, потому что таймаут срабатывает независимо от подписчиков",
      "Ошибка, потому что таймаут readable нельзя очистить",
      "false, потому что стоп-функция очищает таймаут до того, как он успеет установить true",
      "Новое значение по умолчанию от следующего подписчика"
    ],
    "correctIndex": 2,
    "explanation": "Отписка последнего подписчика запускает возвращённую стоп-функцию. clearTimeout отменяет ожидающий set(true), поэтому значение хранилища остаётся false.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Что покажет абзац после этого дождавшегося тестового клика?\n<!-- Counter.svelte -->\n\n```\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>Increase</button>\n<p>{count}</p>\n<!-- test: render(Counter); const button = screen.getByRole(\"button\", { name: \"Increase\" }); await userEvent.click(button); -->\n```",
    "options": [
      "0, потому что getByRole возвращает копию, которую нельзя кликнуть",
      "Таймаут, потому что доступные имена исключают текст кнопки",
      "10, потому что userEvent кликает один раз на каждый тип отрендеренного элемента",
      "1, потому что обработчик именованной кнопки выполняется, а DOM сбрасывается до разрешения await"
    ],
    "correctIndex": 3,
    "explanation": "getByRole находит кнопку по её доступному имени Increase. Клик по ней увеличивает состояние, а дождавшийся userEvent позволяет Svelte сбросить новый текст.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Какое дополнительное разработческое поведение опция dev включает для этого монтирования?\n\n```\nimport { mount } from \"svelte\";\nmount(Panel, { target: document.body, props: { count: 1 }, dev: true });\n<!-- Panel.svelte contains {@debug count} -->\n```",
    "options": [
      "Все компоненты принудительно рендерятся на сервере",
      "@debug появляется видимым текстом в теле документа",
      "Только для разработки диагностика, включая отчётность @debug, издаётся для смонтированного компонента",
      "Каждый компонент получает производственный оператор debugger"
    ],
    "correctIndex": 2,
    "explanation": "Опция dev при монтировании включает режим разработки для этого дерева компонентов. Тогда производится только для разработки вывод, такой как логирование @debug, вместо его вырезания.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Что такое dataset.text после изменения label, но до удаления элемента?\n\n```\n<script>\n  let label = $state(\"Open\");\n  function badge(node, text) {\n    node.dataset.text = text;\n    return { destroy() { console.log(\"badge gone\"); } };\n  }\n</script>\n<span use:badge={label}></span>\n<button onclick={() => label = \"Close\"}>Toggle</button>\n```",
    "options": [
      "\"Close\", потому что destroy получает изменения параметров",
      "undefined, потому что dataset очищается при любом изменении состояния",
      "\"Close\" рендерится только потомками span",
      "\"Open\", потому что без метода update поздние изменения параметров действием не применяются"
    ],
    "correctIndex": 3,
    "explanation": "Настройка действия выполняется один раз с начальным параметром. Когда label меняется, Svelte ищет метод update, а это действие его не определяет, поэтому dataset.text остаётся Open.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Что родитель рендерит из этого устаревшего именованного слота?\n<!-- Card.svelte -->\n\n```\n<slot name=\"body\" user={{ name: \"Ada\" }}>Guest</slot>\n<!-- Parent.svelte -->\n<Card><p slot=\"body\" let:user>Hi {user.name}</p></Card>\n```",
    "options": [
      "\"Guest\", потому что именованные слоты игнорируют пропы слотов",
      "Пустой абзац, потому что user в родителе undefined",
      "Guest и Hi Ada одновременно",
      "\"Hi Ada\", потому что let:user получает объект пропа слота"
    ],
    "correctIndex": 3,
    "explanation": "Элемент slot передаёт объект user содержимому родителя. Директива let:user привязывает этот проп, поэтому абзац рендерит переданное имя.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Что залогируется при нажатии кнопки Inner?\n\n```\n<script>\n  let log = \"\";\n  function inner() { log = \"inner\"; }\n  function outer() { log = \"outer\"; }\n</script>\n<div on:click={outer}>\n  <button on:click|stopPropagation={inner}>Inner</button>\n</div>\n<p>{log}</p>\n```",
    "options": [
      "Только \"outer\", потому что обработчик div выполняется первым",
      "\"inner then outer\", устанавливая одну строку дважды",
      "Только \"inner\", потому что stopPropagation не даёт клику достичь обработчика div",
      "Ничего, потому что stopPropagation отменяет и обработчик кнопки"
    ],
    "correctIndex": 2,
    "explanation": "Устаревший модификатор stopPropagation останавливает всплытие события после выполнения обработчика кнопки. Поэтому абзац определяет только внутреннее присваивание.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Что покажет абзац после установки count равным 4?\n\n```\n<script>\n  import { writable, derived } from \"svelte/store\";\n  const count = writable(2);\n  const squared = derived(count, ($count) => $count * $count);\n  count.set(4);\n</script>\n<p>{$squared}</p>\n```",
    "options": [
      "2, потому что производные хранилища захватывают только начальное значение",
      "4, потому что исходное значение пробрасывается без изменений",
      "8, потому что set удваивает производные значения",
      "16, потому что производный колбэк пересчитывает 4 на 4"
    ],
    "correctIndex": 3,
    "explanation": "Установка count уведомляет производное хранилище, которое перезапускает свой колбэк с 4. Сохранённое и показанное квадратичное значение поэтому равно 16.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Почему эта конфигурация Vitest работает для теста рендеринга компонента?\n\n```\n// vite.config.js\nimport { sveltekit } from \"@sveltejs/kit/vite\";\nexport default { plugins: [sveltekit()], test: { environment: \"jsdom\" } };\n```",
    "options": [
      "jsdom компилирует файлы .svelte в тестовые утверждения",
      "Vitest рендерит компоненты без какой-либо реализации DOM",
      "Среда jsdom предоставляет глобальные document и window, нужные render и запросам",
      "Плагин sveltekit заменяет утверждения запросами DOM"
    ],
    "correctIndex": 2,
    "explanation": "Рендеринг компонентов и запросы Testing Library манипулируют DOM. Тестовая среда jsdom предоставляет document и window, чтобы эти API существовали во время тестов.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Что сообщает svelte-check для этого родителя и что происходит при нажатии кнопки?\n<!-- Child.svelte -->\n\n```\n<script lang=\"ts\">\n  type Props = { label: string; onSave?: (id: number) => void };\n  let { label, onSave }: Props = $props();\n</script>\n<button onclick={() => onSave?.(1)}>{label}</button>\n<!-- Parent.svelte -->\n<Child label=\"Save\" />\n```",
    "options": [
      "Ошибка типа, потому что onSave обязателен по Props",
      "Ошибка типа, потому что label — строковый проп",
      "Ошибка выполнения, потому что вызывается неопределённый колбэк",
      "Никакой диагностики, а нажатие ничего не делает, потому что необязательный колбэк неопределён"
    ],
    "correctIndex": 3,
    "explanation": "Вопросительный знак делает onSave необязательным, поэтому его пропуск допустим. Необязательная цепочка затем делает обработчик клика безвредным no-op, когда колбэк не передан.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Что компилятор сообщает для этого неключевого списка?\n\n```\n<script>\n  let items = $state([\"pen\", \"pad\"]);\n</script>\n<ul>{#each items as item}<li animate:flip>{item}</li>{/each}</ul>\n```",
    "options": [
      "Ничего, потому что flip измеряет неключевые элементы по тексту",
      "Он молча удаляет animate:flip и компилирует список обычно",
      "Он сортирует элементы, чтобы flip мог отслеживать позиции",
      "Ошибка о том, что animate:flip должен быть на прямом потомке ключевого блока each"
    ],
    "correctIndex": 3,
    "explanation": "flip нужна стабильная идентичность элементов между рендерами, чтобы измерять движение. Поэтому Svelte требует animate:flip внутри ключевого блока each.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Что показывает Leaf в этом дереве?\n<!-- Root.svelte -->\n\n```\n<script>\n  import { setContext } from \"svelte\";\n  setContext(\"panel\", \"settings\");\n</script>\n<Middle />\n<!-- Middle.svelte renders its children without reading context -->\n<!-- Leaf.svelte -->\n<script>\n  import { getContext } from \"svelte\";\n  const panel = getContext(\"panel\");\n</script>\n<p>{panel}</p>\n```",
    "options": [
      "undefined, потому что Middle должен пробрасывать контекст вручную",
      "Ошибка компиляции, потому что строковые ключи не могут пересекать компоненты",
      "\"settings\", потому что потомки наследуют контекст от предков",
      "Имя компонента Middle"
    ],
    "correctIndex": 2,
    "explanation": "Контекст наследуется вниз по дереву компонентов, а не только прямыми потомками. Поэтому Leaf читает значение panel, установленное Root, хотя Middle его никогда не упоминает.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Какой элемент списка рендерится этим вызовом сниппета?\n\n```\n{#snippet row(item)}<li>{item}</li>{/snippet}\n<ul>{@render row(\"pen\")}</ul>\n```",
    "options": [
      "Пустой список, потому что сниппеты не принимают аргументов",
      "Буквальный текст row(\"pen\") внутри ul",
      "Два элемента, один для определения и один для вызова",
      "Один элемент li, содержащий pen"
    ],
    "correctIndex": 3,
    "explanation": "Вызов сниппета с аргументом привязывает это значение к параметру item. Рендеринг сниппета вставляет один li, чей текст — pen.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Что показывает абзац?\n\n```\n<script>\n  import { writable, get } from \"svelte/store\";\n  const level = writable(3);\n  level.set(7);\n  const current = get(level);\n</script>\n<p>{current}</p>\n```",
    "options": [
      "3, потому что get возвращает начальное значение хранилища",
      "undefined, потому что get нужна подписка компонента",
      "7, потому что get читает текущее значение после set",
      "Ошибка, потому что get работает только с префиксом $"
    ],
    "correctIndex": 2,
    "explanation": "get подписывается, захватывает текущее значение и немедленно отписывается. После level.set(7) это текущее значение равно 7.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Что модификатор nonpassive позволяет делать этому обработчику?\n\n```\n<script>\n  function preventScroll(event) { event.preventDefault(); }\n</script>\n<div on:touchmove|nonpassive={preventScroll}>Scrollable region</div>\n```",
    "options": [
      "Он удаляет сенсорный слушатель после первого касания",
      "Он останавливает всплытие события к родителям",
      "Он преобразует touchmove в событие клика",
      "Он отказывается от умолчания пассивного слушателя, чтобы preventDefault мог остановить прокрутку"
    ],
    "correctIndex": 3,
    "explanation": "Сенсорные слушатели пассивны по умолчанию ради производительности прокрутки, а пассивные слушатели не могут вызывать preventDefault. nonpassive отказывает этому слушателю, чтобы обработчик мог предотвратить прокрутку.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Что происходит в тесте, который дожидается screen.findByText(\"Loaded\") для этого компонента?\n<!-- Status.svelte -->\n\n```\n<script>\n  let message = $state(\"Loading\");\n  setTimeout(() => { message = \"Loaded\"; }, 50);\n</script>\n<p>{message}</p>\n<!-- test awaits findByText(\"Loaded\") and then asserts it is present -->\n```",
    "options": [
      "Он немедленно падает, потому что findByText проверяет только один раз",
      "Он возвращает абзац Loading, как будто совпал",
      "Он кликает абзац, чтобы принудительно выполнить таймаут",
      "Он продолжает запрашивать, пока не появится Loaded, затем разрешается, чтобы утверждение прошло"
    ],
    "correctIndex": 3,
    "explanation": "Запросы findBy повторяются, пока не появится их текст или не истечёт таймаут. Изменение состояния через 50 мс происходит первым, поэтому дождавшийся запрос разрешается элементом Loaded.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Почему этот компонент TypeScript компилируется в настройке Vite + Svelte?\n\n```\n// svelte.config.js\nimport { vitePreprocess } from \"@sveltejs/vite-plugin-svelte\";\nexport default { preprocess: vitePreprocess() };\n<!-- Panel.svelte -->\n<script lang=\"ts\">\n  let { title }: { title: string } = $props();\n</script>\n<h2>{title}</h2>\n```",
    "options": [
      "Браузер вырезает аннотации TypeScript во время выполнения",
      "svelte-check заменяет компилятор во время сборок",
      "vitePreprocess преобразует скрипт lang=\"ts\" перед компиляцией Svelte",
      "Адаптер SvelteKit стирает типы только в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Препроцессоры выполняются перед компилятором Svelte. vitePreprocess обрабатывает синтаксис TypeScript в скриптах lang=\"ts\", поэтому компилятор получает обычный JavaScript, который может обработать.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Чем модуль `.svelte.js` отличается от файла компонента `.svelte`?",
    "options": [
      "Он содержит общую реактивную логику, но не рендерит разметку",
      "Он должен содержать блок `<style>`",
      "Он компилируется только в CSS",
      "Он может экспортировать только одну константу"
    ],
    "correctIndex": 0,
    "explanation": "Файлы `.svelte.js` используют руны в обычных модулях для общего состояния/логики, но не имеют шаблона, тогда как файл `.svelte` определяет разметку, скрипт и стили компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Что выполняется один раз на каждый экземпляр компонента, а не один раз на весь модуль?",
    "options": [
      "Код верхнего уровня в блоке `<script module>`",
      "Код верхнего уровня в блоке `<script>` экземпляра",
      "Код внутри `<svelte:options>`",
      "Содержимое блока `<style>`"
    ],
    "correctIndex": 1,
    "explanation": "Скрипт экземпляра выполняется для каждого экземпляра компонента, тогда как код верхнего уровня скрипта модуля вычисляется один раз и разделяется всеми экземплярами.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "runes"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Какого соглашения об именовании ожидает компилятор Svelte для компонента, используемого в разметке?",
    "options": [
      "Всё в нижнем регистре с дефисами",
      "Слова в верхнем регистре через подчёркивание",
      "PascalCase, начинающийся с заглавной буквы",
      "Имя, начинающееся с цифры"
    ],
    "correctIndex": 2,
    "explanation": "Теги с заглавной буквы трактуются как компоненты, а теги в нижнем регистре — как HTML-элементы; так компилятор отличает `<Widget/>` от `<widget>`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "template-syntax"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Что меняет `<svelte:options customElement=\"my-card\"/>` в компоненте?",
    "options": [
      "Он принудительно включает только серверный рендеринг",
      "Он устраняет необходимость в блоке скрипта",
      "Он делает пропсы доступными только для чтения",
      "Он превращает компонент в кастомный элемент на основе стандартов"
    ],
    "correctIndex": 3,
    "explanation": "Эта опция регистрирует компонент как веб-компонент с заданным именем тега, связывая пропсы и атрибуты с жизненным циклом кастомных элементов.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Может ли файл `.svelte` содержать одновременно блоки `<script module>` и `<script>`?",
    "options": [
      "Да, но блок модуля должен идти первым",
      "Нет, компилятор отвергает два блока скрипта",
      "Да, в любом порядке",
      "Только если у компонента есть пропсы"
    ],
    "correctIndex": 0,
    "explanation": "Файл может иметь один скрипт модуля и один скрипт экземпляра; скрипт модуля по соглашению идёт первым и содержит общий код, вычисляемый один раз.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "В чём практическая польза от одного компонента на файл `.svelte`?",
    "options": [
      "Компилятор запрещает несколько компонентов в одном файле",
      "Импорты, инструменты и навигация по коду однозначно сопоставляют имя файла с компонентом",
      "Стили автоматически разделяются между файлами",
      "Это позволяет работать `$state`"
    ],
    "correctIndex": 1,
    "explanation": "Один компонент на файл — это соглашение, на которое рассчитывает экосистема: импорты называют файл, редакторы переходят к нему, а экспорт по умолчанию и есть этот компонент.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Важен ли для компилятора порядок блоков верхнего уровня (скрипт, разметка, стили) в файле `.svelte`?",
    "options": [
      "Стили всегда должны идти первыми",
      "Скрипт всегда должен идти последним",
      "Блоки могут располагаться в любом порядке",
      "Разметка должна идти перед скриптом"
    ],
    "correctIndex": 2,
    "explanation": "Компилятор разбирает распознанные области верхнего уровня независимо от их порядка; порядок «скрипт–разметка–стили» — лишь соглашение для удобочитаемости.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Что происходит с кодом верхнего уровня скрипта экземпляра, когда один и тот же компонент монтируется дважды?",
    "options": [
      "Он выполняется один раз, и оба экземпляра разделяют его переменные",
      "Он никогда не выполняется в браузере",
      "Он выполняется только для первого экземпляра",
      "Он выполняется один раз на экземпляр, поэтому каждый получает свою копию локальных переменных"
    ],
    "correctIndex": 3,
    "explanation": "Каждый экземпляр выполняет скрипт экземпляра независимо, поэтому локальные `$state` и переменные не разделяются между двумя монтированиями одного компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Какая форма файла не содержит разметки, но может хранить `$state`, общий для компонентов?",
    "options": [
      "Реактивные модули `.svelte.ts`",
      "Файлы `.css` с `@state`",
      "Обычные файлы `.json`",
      "Файлы `.svelte` с пустой разметкой"
    ],
    "correctIndex": 0,
    "explanation": "Модуль `.svelte.ts` (или `.svelte.js`) может объявлять `$state`, потребляемый компонентами, потому что руны включаются расширением файла, распознаваемым компилятором/плагином.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Почему компонент не может напрямую прочитать внутреннюю локальную переменную другого компонента?",
    "options": [
      "Компилятор удаляет все имена переменных",
      "Локальные переменные приватны для экземпляра; данные открывают только пропсы, привязки и контекст",
      "Извне можно читать только переменные `$state`",
      "Для чтения между компонентами нужен стор"
    ],
    "correctIndex": 1,
    "explanation": "Инкапсуляция ограничивает доступ тем, что компонент открывает через `$props`, привязываемые пропсы, геттеры и контекст; остальные локальные переменные остаются приватными для экземпляра.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Что делает `{@html raw}` в разметке Svelte?",
    "options": [
      "Экранирует своё значение как обычный текст",
      "Удаляет все теги из значения",
      "Вставляет значение как неэкранированный HTML",
      "Рендерит значение только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "`{@html}` внедряет разметку в DOM без экранирования, поэтому он должен получать только доверенный/санитизированный HTML: внедрённый скрипт или обработчики выполнились бы.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Внутри чего разрешено размещать `{@const x = ...}`?",
    "options": [
      "Только внутри `<script>` верхнего уровня",
      "Непосредственно под корневым элементом компонента",
      "Внутри значения атрибута",
      "Внутри `{#if}`, `{#each}`, `{#snippet}` и подобных блоков"
    ],
    "correctIndex": 3,
    "explanation": "`{@const}` объявляет константу с областью видимости блока и разрешена только внутри блоков, создающих область видимости, например условных ветвей, ветвей перебора и сниппетов.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Как пишутся HTML-комментарии в разметке Svelte, чтобы не сбить парсер?",
    "options": [
      "Обычно `<!-- ... -->`, которые компилятор по умолчанию удаляет",
      "Через `{/* ... */}` внутри текста",
      "Только внутри `<script>`",
      "Через блоки `{#comment}`"
    ],
    "correctIndex": 0,
    "explanation": "Стандартные HTML-комментарии распознаются парсером и удаляются из вывода, если их не сохранить, поэтому они безопасны везде, где допускается разметка.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Что делает тег выражения `{expr}`, когда `expr` равен `null` или `undefined`?",
    "options": [
      "Вызывает ошибку компиляции",
      "Ничего не рендерит для этого узла",
      "Рендерит буквальный текст «null»",
      "Рендерит «undefined»"
    ],
    "correctIndex": 1,
    "explanation": "Значения выражения null или undefined создают пустой текстовый узел, поэтому необязательные значения можно интерполировать, не проверяя каждое вхождение.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Почему литеральную `{` в тексте нужно записывать в разметке Svelte иначе?",
    "options": [
      "Фигурные скобки допустимы только в `<style>`",
      "Парсер трактует `{` как открытие комментария",
      "`{` открывает тег выражения, поэтому её нужно экранировать как `{'{'}`",
      "Литеральные фигурные скобки требуют `{@html}`"
    ],
    "correctIndex": 2,
    "explanation": "Открывающая фигурная скобка начинает выражение, поэтому литеральную скобку записывают как выражение вроде `{'{'}` (или через HTML-сущность).",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Какой специальный тег вставляет содержимое в `<head>` документа из компонента?",
    "options": [
      "`<meta>` в корне компонента",
      "`{@head}`",
      "`<head>`",
      "`<svelte:head>`"
    ],
    "correctIndex": 3,
    "explanation": "`<svelte:head>` поднимается компилятором в секцию заголовка документа, позволяя компоненту вносить заголовок и метатеги независимо от места монтирования.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Что делает `{@debug a, b}` во время выполнения?",
    "options": [
      "Выводит значения в консоль при каждом обновлении компонента",
      "Удаляет перечисленные переменные",
      "Печатает их только во время компиляции",
      "Выбрасывает ошибку, если любое из значений равно undefined"
    ],
    "correctIndex": 0,
    "explanation": "`{@debug}` — вспомогательное средство для разработки, которое выводит указанные значения в консоль при обновлениях; в продакшен-сборках он удаляется.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "devtools"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Какая форма атрибута распределяет все оставшиеся пропсы по элементу/компоненту?",
    "options": [
      "`{@rest}`",
      "`{...rest}`",
      "`...attrs` без фигурных скобок",
      "`bind:rest`"
    ],
    "correctIndex": 1,
    "explanation": "Синтаксис расширения `{...obj}` применяет каждое перечисляемое свойство объекта как атрибут/пропс; так выполняется передача пропсов дальше.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "props"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Чем Svelte обрабатывает `class:active={isOn}` иначе, чем обычный атрибут `class`?",
    "options": [
      "Это работает только на элементах `<button>`",
      "Он навсегда добавляет `active` после первого рендера",
      "Он переключает класс `active` в зависимости от логического значения",
      "Он устанавливает `className` вместо `class`"
    ],
    "correctIndex": 2,
    "explanation": "Директива `class:` условно применяет это имя класса, объединяясь с любым статическим атрибутом `class` на том же элементе.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "styling"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Для чего нужен `<svelte:element this={tag}>`?",
    "options": [
      "Он объявляет веб-компонент",
      "Он скрывает условную разметку",
      "Он регистрирует кастомный элемент в браузере",
      "Он рендерит динамический элемент, имя тега которого выбирается во время выполнения"
    ],
    "correctIndex": 3,
    "explanation": "`<svelte:element>` создаёт тот тег, в который разрешается `this`, что позволяет задавать типы элементов данными, о которых компилятор не мог знать статически.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "В Svelte 5 какой механизм делает обычную `let` реактивной без руны?",
    "options": [
      "Никакой — обычная `let` верхнего уровня не реактивна; используйте `$state`",
      "`let` автоматически реактивна внутри разметки",
      "Поставьте перед переменной `$`",
      "Оберните её в `$derived`"
    ],
    "correctIndex": 0,
    "explanation": "Реактивность в режиме рун обеспечивается `$state`/`$props`/`$derived`; обычная `let` — просто переменная, которую компилятор не инструментирует.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "runes"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Что такое мелкозернистая реактивность в Svelte 5?",
    "options": [
      "Повторный рендер всего компонента при любом изменении",
      "Обновление только тех DOM-эффектов, которые читают изменённое значение",
      "Повторное выполнение скрипта экземпляра при каждом изменении",
      "Пакетная обработка всех изменений раз в секунду"
    ],
    "correctIndex": 1,
    "explanation": "Эффекты отслеживают именно те сигналы, которые читают, поэтому изменение одного значения повторно запускает только зависевшие от него эффекты (и обновления DOM) — без сравнения виртуального DOM всего дерева.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Когда значение `$derived` пересчитывается после изменения зависимости?",
    "options": [
      "Немедленно в момент присваивания",
      "Только при следующем действии пользователя",
      "Лениво, когда что-то его прочитает (или запустится зависящий от него эффект)",
      "Только при повторном монтировании компонента"
    ],
    "correctIndex": 2,
    "explanation": "Значения `$derived` ленивы и вычисляются по запросу: при изменении зависимости они помечаются как устаревшие и пересчитываются при чтении, что избегает лишней работы для непрочитанных значений.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Что делает `untrack()` внутри эффекта?",
    "options": [
      "Останавливает эффект, чтобы он больше никогда не запускался",
      "Отписывает все другие эффекты",
      "Удаляет отслеживаемый сигнал",
      "Читает состояние, не создавая зависимости для этого чтения"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` выполняет свой колбэк с приостановленным отслеживанием зависимостей, поэтому прочитанные внутри значения видны, но не вызывают повторных запусков при своём изменении.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает реактивность на основе сигналов?",
    "options": [
      "Чтения регистрируют зависимости, а записи уведомляют зависимые элементы, образуя граф",
      "Состояние хранится в центральном сторе, а компоненты подписываются вручную",
      "DOM сравнивается с виртуальным деревом при каждом изменении",
      "Только эффекты могут читать состояние"
    ],
    "correctIndex": 0,
    "explanation": "Сигналы — это примитивы, в которых чтения во время выполнения эффекта/производной отслеживаются, а записи помечают зависимые как устаревшие, обеспечивая точные обновления без ручных подписок.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "runes"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Почему объект `$state` можно глубоко изменять, и при этом интерфейс всё равно обновляется?",
    "options": [
      "Компилятор переписывает каждое обращение к свойству в сеттер",
      "`$state` оборачивает объекты в реактивный прокси, который отслеживает чтения/записи",
      "Разметка глобально перечитывает объект при каждом нажатии клавиши",
      "Мутация вызывает полную перезагрузку страницы"
    ],
    "correctIndex": 1,
    "explanation": "`$state` создаёт прокси для объектов/массивов, поэтому чтения свойств отслеживаются, а записи уведомляют зависимые, что обеспечивает мелкозернистые вложенные обновления.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "Что произойдёт, если эффект прочитает сигнал вне какого-либо контекста отслеживания?",
    "options": [
      "Создастся неявная подписка",
      "Будет выброшена ошибка",
      "Ничего не отслеживается — чтения вне эффектов/производных не подписываются",
      "Подпишется ближайший родительский компонент"
    ],
    "correctIndex": 2,
    "explanation": "Отслеживание зависимостей происходит только во время выполнения эффекта или производной; обычные чтения в обработчиках событий или коде верхнего уровня видят текущее значение, не подписываясь.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Какой устаревший механизм сосуществует с рунами в Svelte 5 для старых компонентов?",
    "options": [
      "Только действия `use:`",
      "Макросы времени компиляции",
      "Блок `each`",
      "Реактивная метка `$:` и сторы"
    ],
    "correctIndex": 3,
    "explanation": "Svelte 5 по-прежнему поддерживает устаревшую реактивность (операторы `$:` и сторы) в компонентах, которые не используют руны, что облегчает постепенную миграцию.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Что меняет `flushSync()` из `svelte` в отношении обновлений?",
    "options": [
      "Он заставляет ожидающие эффекты/обновления DOM выполняться синхронно до возврата",
      "Он навсегда отключает реактивность",
      "Он сбрасывает файловую систему",
      "Он сортирует ожидающие изменения состояния"
    ],
    "correctIndex": 0,
    "explanation": "`flushSync` немедленно выполняет запланированные эффекты; это полезно, когда код должен прочитать обновлённый DOM сразу после изменения состояния.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Почему двукратное чтение одного и того же `$derived` в одном эффекте может быть дешёвым?",
    "options": [
      "Эффекты автоматически мемоизируют все чтения",
      "Значения производных кэшируются до изменения зависимости",
      "JavaScript по умолчанию кэширует результаты функций",
      "Браузер кэширует текст DOM"
    ],
    "correctIndex": 1,
    "explanation": "Производная вычисляется один раз за цикл устаревания и кэширует результат, поэтому повторные чтения в рамках одного обновления возвращают мемоизированное значение.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "В легаси-режиме Svelte что гарантирует метка `$:` для инструкции?",
    "options": [
      "Она выполняется один раз при монтировании",
      "Она выполняется только при серверном рендеринге",
      "Она перезапускается перед обновлением всякий раз, когда изменяется упомянутое реактивное значение",
      "Она удаляется в продакшен-сборке"
    ],
    "correctIndex": 2,
    "explanation": "Легаси реактивные инструкции выполняются перед обновлениями, когда изменяются их зависимости (и один раз изначально), обеспечивая поведение производных значений и побочных эффектов без рун.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Какая форма присваивания нужна, чтобы легаси-реактивность заметила изменение переменной?",
    "options": [
      "`obj.prop = x` всегда достаточно",
      "Ручной вызов `invalidate(obj)`",
      "Легаси-режим отслеживает мутации через прокси",
      "Переприсваивание самой переменной (`obj = {...obj}`) в легаси-режиме"
    ],
    "correctIndex": 3,
    "explanation": "Легаси-реактивность основана на присваивании: мутация свойства без переприсваивания переменной верхнего уровня не запускает обновления, в отличие от прокси `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "state-runes"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Чем в Svelte 5 заменяется легаси-присваивание производного значения через `$:`?",
    "options": [
      "`$derived`",
      "`$effect`",
      "`onMount`",
      "Стор"
    ],
    "correctIndex": 0,
    "explanation": "Чистые вычисления переходят в `$derived`, а `$effect` остаётся для побочных эффектов, что делает зависимости явными и вычисляемыми лениво.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "derived-runes"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Когда легаси реактивные инструкции выполняются относительно обновления DOM?",
    "options": [
      "После обновления DOM",
      "До обновления компонента, используя актуальные значения",
      "Только при первоначальном монтировании",
      "По фиксированному таймеру"
    ],
    "correctIndex": 1,
    "explanation": "Реактивные инструкции выполняются до прохода обновления, чтобы производные значения были корректны, когда разметка или эффекты их читают, — тот же порядок `$derived` сохраняет лениво.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Может ли легаси-блок `$:` содержать вложенные объявления `$:`?",
    "options": [
      "Да, вложенность — рекомендуемый стиль",
      "Выполняется только самый внешний",
      "Нет — внутренняя метка выполняется как отдельная реактивная инструкция области видимости компонента",
      "Это ошибка компиляции"
    ],
    "correctIndex": 2,
    "explanation": "Реактивные метки поднимаются на уровень области видимости компонента: метка внутри блока всё равно относится к реактивности уровня компонента, поэтому вложенность не создаёт локальной реактивной области.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "В чём частая ловушка корректности побочных эффектов в легаси `$:`?",
    "options": [
      "Они никогда не выполняются на сервере",
      "Они не могут читать пропсы",
      "Они выполняются после размонтирования",
      "Они выполняются и при первоначальном рендере, поэтому для браузерных API нужны защитные проверки"
    ],
    "correctIndex": 3,
    "explanation": "Инструкция `$:`, обращающаяся к `window`, выполняется при первом рендере (включая серверный рендеринг), поэтому нужна проверка `typeof window` или переход на `$effect` и хуки жизненного цикла.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "lifecycle"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Как компилятор определяет, от каких переменных зависит легаси-инструкция `$:`?",
    "options": [
      "По реактивным переменным, на которые она ссылается (читает)",
      "По переменным, присваиваемым внутри блока",
      "По всем переменным компонента",
      "Вручную через массив зависимостей"
    ],
    "correctIndex": 0,
    "explanation": "Реактивные переменные, на которые есть ссылки, становятся триггерами; массива зависимостей нет, поэтому чтение лишних значений внутри блока `$:` расширяет набор триггеров.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Какая замена на рунах у легаси-инструкции `$:`, логирующей каждое изменение?",
    "options": [
      "`$derived`",
      "`$effect` с отслеживаемыми чтениями",
      "`onDestroy`",
      "`$props`"
    ],
    "correctIndex": 1,
    "explanation": "Логирование — побочный эффект, поэтому ему место в `$effect`, который перезапускается при изменении читаемых значений и может выполнять очистку между запусками.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "effect-runes"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Почему Svelte 5 отказался от `$:` как основного механизма реактивности?",
    "options": [
      "`$:` был полностью удалён",
      "`$:` не работал с TypeScript",
      "Его зависимости были неявными, а порядок мог удивлять, поэтому его заменили явные руны",
      "`$:` работал только в SvelteKit"
    ],
    "correctIndex": 2,
    "explanation": "Руны делают поток данных явным — `$derived` для значений, `$effect` для побочных эффектов, — избегая сюрпризов скрытых триггеров легаси реактивных меток.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "В смешанной кодовой базе что указывает на использование компонентом легаси-реактивности?",
    "options": [
      "Использование `<script lang=\"ts\">`",
      "Импорт стора",
      "Наличие блока `<style>`",
      "Отсутствие рун — действует обычная семантика `let`/`export let`"
    ],
    "correctIndex": 3,
    "explanation": "Компонент находится в легаси-режиме, если он не использует руны; тогда `let`/`export let`/`$:` получают старую семантику на основе присваивания.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Что возвращает `$props()` в Svelte 5?",
    "options": [
      "Объект переданных компоненту пропсов, реактивный через свои геттеры",
      "DOM-узел компонента",
      "Копию, замороженную в момент монтирования",
      "Только пропсы-колбэки"
    ],
    "correctIndex": 0,
    "explanation": "`$props()` предоставляет все переданные пропсы через реактивные аксессоры, поэтому деструктурированные значения остаются живыми, а спред остатка снимает снимок тех, что не деструктурированы.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Когда пропс считается «связываемым» в Svelte 5?",
    "options": [
      "Когда ему задано значение по умолчанию",
      "Когда он объявлен через `$bindable()` в `$props()`",
      "Когда он является колбэком",
      "Когда родитель передаёт его через `bind:`, но только если он тоже `$bindable`"
    ],
    "correctIndex": 1,
    "explanation": "Двусторонняя привязка требует, чтобы дочерний компонент объявил пропс через `$bindable()`; иначе `bind:prop` у родителя — ошибка, что сохраняет односторонний поток данных явным.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Что делает деструктуризация `$props()` с переименованным ключом, например `let { title: heading } = $props()`?",
    "options": [
      "Это не разрешено",
      "Она переименовывает атрибут в DOM",
      "Она привязывает пропс `title` к локальной переменной с именем `heading`, по-прежнему реактивно",
      "Она делает пропс связываемым"
    ],
    "correctIndex": 2,
    "explanation": "Переименование при деструктуризации — обычная деструктуризация поверх реактивных геттеров, поэтому `heading` отслеживает пропс `title`, не меняя имени, видимого родителю.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Какова роль значения по умолчанию при деструктуризации пропсов, например `let { label = 'Save' } = $props()`?",
    "options": [
      "Оно применяется только при серверном рендеринге",
      "Оно делает пропс обязательным",
      "Оно замораживает пропс",
      "Оно подставляет значение, когда родитель передаёт `undefined` (или опускает пропс)"
    ],
    "correctIndex": 3,
    "explanation": "Значения по умолчанию подставляются, когда входящий пропс равен `undefined`, давая компонентам безопасные запасные варианты и при этом принимая явные значения.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Как типизировать пропсы компонента на рунах в TypeScript?",
    "options": [
      "Через `interface`/`type`, переданный обобщённым параметром в `$props()`",
      "Через объявления `export let`",
      "Пропсы нельзя типизировать",
      "Только через JSDoc в каждой строке"
    ],
    "correctIndex": 0,
    "explanation": "`let { ... }: Props = $props()` (или форма `$props<Props>()` в модулях) даёт проверенные имена и типы пропсов без легаси `export let`.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Что содержит элемент `...rest` из `$props()`?",
    "options": [
      "Все пропсы, включая деструктурированные",
      "Пропсы, не деструктурированные явно, в виде реактивного объекта",
      "Только DOM-атрибуты",
      "Снимок-копию, снятую один раз"
    ],
    "correctIndex": 1,
    "explanation": "Элемент остатка собирает оставшиеся пропсы и остаётся реактивным, так обёртки перенаправляют неизвестные пропсы во внутренний элемент или компонент.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Может ли дочерний компонент локально переприсвоить несвязываемый пропс?",
    "options": [
      "Да, и родитель обновляется автоматически",
      "Компилятор делает такие пропсы константами",
      "Он может переприсвоить свою локальную переменную, но родитель не затрагивается, а значение сбрасывается при изменении пропса",
      "Переприсваивание вызывает ошибку во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Деструктурированные пропсы — это переменные: присваивание меняет только локальную копию дочернего компонента, пока родитель не передаст новое значение, которое её перезапишет.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Что представляет собой паттерн «геттер пропса», который компонент с `$props` предоставляет наружу?",
    "options": [
      "Ничего — снаружи пропсы только для чтения",
      "Только `$bindable`-пропсы могут быть геттерами",
      "Геттеры требуют стора",
      "Компонент может предоставить реактивные геттеры через объект пропсов, чтобы родители их читали"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку значения `$props()` являются аксессорами, объект компонента или пропсы могут выставлять геттеры, чтобы родители отражали внутренние изменения без объявлений двусторонней привязки.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Какой паттерн идиоматично передаёт пропс-колбэк в Svelte 5?",
    "options": [
      "Атрибут `onclick={handler}` на компоненте",
      "`on:click={handler}` от родителя",
      "Сначала генерация пользовательского события",
      "Только через контекст"
    ],
    "correctIndex": 0,
    "explanation": "Пропсы-обработчики событий используют соглашение об атрибутах `on*` (`onclick`, `oninput`, …), совпадающее с именами обработчиков DOM, и заменяют легаси-перенаправление `on:` для компонентов.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Что происходит, когда родитель опускает обязательный пропс (без значения по умолчанию)?",
    "options": [
      "Ошибка компиляции во всех случаях",
      "Во время выполнения пропс равен `undefined`; TypeScript укажет на это, если он типизирован",
      "Он по умолчанию становится пустой строкой",
      "Компонент не монтируется"
    ],
    "correctIndex": 1,
    "explanation": "Без значения по умолчанию опущенный пропс читается как `undefined`; система типов ловит это в типизированном коде, но среда выполнения не выбрасывает исключение.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Как в Svelte 5 к DOM-элементу прикрепляется обработчик события?",
    "options": [
      "Только `on:click={fn}`",
      "Через `addEventListener` в шаблоне",
      "`onclick={fn}` (или легаси-синтаксис `on:click`, всё ещё поддерживаемый)",
      "Через `bind:`"
    ],
    "correctIndex": 2,
    "explanation": "Режим рун использует форму свойства `on<event>` (`onclick`), а `on:click` остаётся работающим легаси-синтаксисом ради совместимости.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Какой объект получает обработчик в `onclick={(e) => ...}`?",
    "options": [
      "Экземпляр компонента",
      "Обёрнутое Svelte-событие только с `detail`",
      "Ничего, если не использовать спред",
      "Нативный объект DOM `Event`/`MouseEvent`"
    ],
    "correctIndex": 3,
    "explanation": "Обработчики получают нативное событие браузера, поэтому `e.currentTarget`, `e.preventDefault()` и модификаторы вроде `e.shiftKey` ведут себя как в обычном DOM-коде.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Как компонент сообщает родителю о пользовательском событии в режиме рун?",
    "options": [
      "Пропс-колбэк вроде `onsave`, который вызывает дочерний компонент",
      "`dispatch('save')` из `svelte/internal`",
      "`createEventDispatcher` (легаси)",
      "Мутация переменной родителя"
    ],
    "correctIndex": 0,
    "explanation": "Svelte 5 идиоматично использует пропсы-колбэки (`onsave={...}`), заменяя диспетчеры событий обычными типизированными функциональными пропсами.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "props"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Что даёт `onkeydown={...}` с `e.key === 'Enter'`, чего не может клик по кнопке?",
    "options": [
      "Ничего — для клавиатуры нужна библиотека",
      "Логику клавиатурной доступности внутри той же сигнатуры обработчика",
      "Автоматическую отправку формы",
      "Управление фокусом"
    ],
    "correctIndex": 1,
    "explanation": "События клавиатуры приходят как нативные события в той же системе `on*`, поэтому обработка Enter/Escape — это обычный код обработчика с проверкой `e.key`.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "accessibility"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Как в Svelte 5 объединяются несколько обработчиков одного события элемента?",
    "options": [
      "Разрешён только один `onclick`",
      "`onclick` дважды — компилятор их объединит",
      "Прикрепить один обработчик, вызывающий оба, или развернуть объекты пропсов с обработчиками",
      "Через цепочки `on:click|once`"
    ],
    "correctIndex": 2,
    "explanation": "Каждый атрибут `on*` принимает одну функцию, поэтому композиция выполняется в одном обработчике или разворачиванием пропсов-обработчиков из объекта.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Что такое делегирование событий в Svelte 5?",
    "options": [
      "Каждый обработчик прикрепляется отдельно",
      "События автоматически перенаправляются родительскому компоненту",
      "Делегирование применяется только к пользовательским событиям",
      "Обработчики прикрепляются у ближайшего делегированного предка для всплывающих событий, чтобы экономить слушатели"
    ],
    "correctIndex": 3,
    "explanation": "Для распространённых всплывающих событий Svelte прикрепляет один слушатель высоко в дереве и направляет их обработчикам исходного элемента, сокращая число слушателей.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "performance"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Какие события НЕ делегируются оптимизацией делегирования Svelte?",
    "options": [
      "Невсплывающие события и события типа фокуса, например варианты `focusin`, которые Svelte прикрепляет напрямую",
      "`click` и `input`",
      "Все события делегируются",
      "Колбэки пользовательских компонентов"
    ],
    "correctIndex": 0,
    "explanation": "События, которые не всплывают (или перехватываются), прикрепляются напрямую к своему элементу; делегирование — оптимизация только для всплывающих событий.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "performance"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Что легаси-синтаксис `on:mouseenter` всё ещё гарантирует в Svelte 5?",
    "options": [
      "Ничего — он удалён",
      "Он продолжает работать через слой совместимости, включая модификаторы",
      "Он работает только в файлах Svelte 4",
      "Он требует легаси-флаг компилятора"
    ],
    "correctIndex": 1,
    "explanation": "Svelte 5 принимает синтаксис `on:event` ради обратной совместимости, поэтому старые компоненты продолжают работать без переписывания.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Как обработчик может получить доступ к элементу, к которому он прикреплён?",
    "options": [
      "Только через глобальный `event.srcElement`",
      "Через `this` в стрелочных функциях",
      "Через `e.currentTarget`, типы которого проверяет компилятор",
      "Через родительский компонент"
    ],
    "correctIndex": 2,
    "explanation": "`e.currentTarget` — это элемент, на котором висит обработчик (в отличие от `target`, который может быть дочерним), и инструменты языка Svelte корректно его типизируют.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Что происходит с обработчиками, когда их элемент удаляется из DOM?",
    "options": [
      "Они утекают, если не удалить их вручную",
      "Они продолжают срабатывать на отсоединённых узлах",
      "Браузер удаляет только слушатели, добавленные вручную",
      "Svelte автоматически удаляет свои делегированные и прямые слушатели при демонтаже"
    ],
    "correctIndex": 3,
    "explanation": "Среда выполнения очищает прикреплённые ею слушатели, когда эффект или элемент уничтожается, поэтому для шаблонных обработчиков не нужно вручную парного вызова `removeEventListener`.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "lifecycle"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Что гарантирует `bind:value={text}` на `<input>`?",
    "options": [
      "Двустороннюю синхронизацию: ввод обновляет `text`, а изменение `text` обновляет поле ввода",
      "Только односторонний показ",
      "Текст сохраняется в localStorage",
      "Значение проверяется автоматически"
    ],
    "correctIndex": 0,
    "explanation": "`bind:` создаёт двустороннюю связь для элементов и свойств, поддерживающих привязку: правки пользователя записываются обратно, а программные записи попадают в элемент управления.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Что из перечисленного можно связать двусторонней привязкой в Svelte 5?",
    "options": [
      "Любой атрибут, например `bind:title` на `<p>`",
      "`<input bind:value>`, `<select bind:value>`, `<details bind:open>` и связываемые свойства компонентов",
      "Только текстовые поля ввода",
      "Только свойства компонентов, никогда свойства DOM"
    ],
    "correctIndex": 1,
    "explanation": "Привязки существуют там, где лежащее в основе свойство доступно для записи и имеет смысл: элементы управления форм, элементы details и медиа, размеры, а также свойства, объявленные через `$bindable()`.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Что присваивает `bind:this={el}`?",
    "options": [
      "HTML-строку элемента",
      "Обработчики событий элемента",
      "Ссылку на сам DOM-элемент или экземпляр компонента",
      "Обёртку в духе jQuery"
    ],
    "correctIndex": 2,
    "explanation": "`bind:this` даёт императивный доступ к реальному узлу DOM (или экземпляру компонента), позволяя вызывать focus(), измерять размеры и монтировать сторонние виджеты.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Что делает группирующая привязка (`bind:group`) на радио- и чекбоксах?",
    "options": [
      "Группирует элементы только для стилизации",
      "Автоматически отправляет группу как одно поле",
      "Включает только первое поле ввода в группе",
      "Хранит общее значение: радио задают его при выборе, чекбоксы переключают принадлежность к массиву"
    ],
    "correctIndex": 3,
    "explanation": "`bind:group` поддерживает выбранное значение радио или массив отмеченных значений чекбоксов (сравнение по значению), избавляя от ручного управления состоянием checked.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Как ведёт себя `bind:clientWidth` на div?",
    "options": [
      "Он доступен только для чтения и обновляется при изменении размера элемента",
      "Он задаёт фиксированную ширину",
      "Он работает только при серверном рендеринге",
      "Он требует вручную добавленного полифила для отслеживания изменения размера"
    ],
    "correctIndex": 0,
    "explanation": "Привязки размеров — это измерения только для чтения, которые среда выполнения поддерживает в актуальном состоянии через наблюдение за изменением размера; удобно для адаптивной логики без ручных обработчиков.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "performance"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Почему привязка к свойству объекта `$state` (`bind:value={user.name}`) обновляет интерфейс в обоих направлениях?",
    "options": [
      "Привязки работают только с переменными верхнего уровня",
      "Потому что `bind:` пишет через реактивный прокси",
      "Родитель должен слушать изменения",
      "Это требует `$bindable` на объекте user"
    ],
    "correctIndex": 1,
    "explanation": "Привязка присваивает значение через путь прокси `$state`, поэтому и элемент управления, и любой читатель `user.name` видят новое значение реактивно.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Что должен объявить дочерний компонент, чтобы `bind:count={n}` со стороны родителя компилировалось?",
    "options": [
      "Ничего — любое свойство можно связать",
      "Значение по умолчанию",
      "Свойство должно быть объявлено в дочернем компоненте через `$bindable()`",
      "Родитель должен использовать `$state`"
    ],
    "correctIndex": 2,
    "explanation": "Именно явное включение связываемости через `$bindable()` делает `bind:` допустимым, сохраняя поток данных по умолчанию односторонним, пока компонент явно не разрешит запись.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "props"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Что предоставляет `bind:files` на `<input type=\"file\">`?",
    "options": [
      "Строковый путь",
      "Загруженные данные Blob",
      "Записываемый путь к файлу на диске",
      "`FileList` выбранных файлов (или `null`, если ничего не выбрано)"
    ],
    "correctIndex": 3,
    "explanation": "Поля выбора файлов предоставляют доступный только для чтения `FileList` через `bind:files`; браузер никогда не даёт скриптам записываемый локальный путь, только дескрипторы выбранных файлов.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Чем двусторонняя привязка отличается от `value={x}` вместе с `oninput`?",
    "options": [
      "Поведение идентично, но запись короче, и обрабатывается приведение типов (например, числовые поля)",
      "`bind:` выполняет обращения к серверу",
      "`bind:` работает только в режиме рун",
      "Ручная сборка не может обновлять элемент управления программно"
    ],
    "correctIndex": 0,
    "explanation": "`bind:value` — это синтаксический сахар над value и input, который также обрабатывает приведение значений для конкретных типов (number, range, группа чекбоксов) и программную синхронизацию, сокращая шаблонный код и число ошибок.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Когда полезен `bind:this` на компоненте?",
    "options": [
      "Чтобы стилизовать дочерний компонент из CSS",
      "Чтобы вызывать императивные методы и геттеры, экспортированные экземпляром дочернего компонента",
      "Чтобы передавать свойства",
      "Никогда — к компонентам нельзя обращаться"
    ],
    "correctIndex": 1,
    "explanation": "`bind:this` на компоненте даёт дескриптор его экземпляра, через который можно императивно вызывать экспортированные функции и геттеры, когда одних свойств недостаточно.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "components"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Что гарантирует `{#if cond}...{:else if other}...{/if}` относительно ветвей?",
    "options": [
      "Отрисовываются все истинные ветви",
      "Ветви отрисовываются, но скрываются через CSS",
      "Отрисовывается ровно первая истинная ветвь; остальные отсутствуют в DOM",
      "Порядок вычисления не определён"
    ],
    "correctIndex": 2,
    "explanation": "Цепочки if/else-if отрисовывают единственную ветвь и уничтожают остальные, поэтому одновременно существуют DOM и эффекты только одной ветви.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "В блоке `{#await promise}` какая ветвь отрисуется, если промис отклонён?",
    "options": [
      "Ветвь `{:then}` с неопределённым значением",
      "Ветвь ожидания навсегда",
      "Ничего — страница падает",
      "Ветвь `{:catch error}`, получающая причину отклонения"
    ],
    "correctIndex": 3,
    "explanation": "Блоки await имеют ветви pending/then/catch; ветвь catch перехватывает отклонения и получает ошибку как свою переменную (в SvelteKit границы `+error.svelte` обрабатывают ошибки загрузки на уровне маршрута).",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Чем `{#key expr}...{/key}` отличается от `{#if}` при сбросе состояния?",
    "options": [
      "Он пересоздаёт своё поддерево всякий раз, когда `expr` меняется (по идентичности или значению), заново монтируя дочерние элементы",
      "Он скрывает дочерние элементы, не уничтожая их",
      "Он меняет только ключ CSS",
      "Он сортирует дочерние элементы по ключу"
    ],
    "correctIndex": 0,
    "explanation": "`{#key}` уничтожает и пересоздаёт содержимое при изменении ключа, сбрасывая состояние дочерних элементов, — идиоматичный способ заново смонтировать компонент для каждого id.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Что должно сопровождать каждый блок `{#if}` в разметке Svelte?",
    "options": [
      "Ветвь `{:else}`",
      "Закрывающий `{/if}`",
      "Атрибут `bind:`",
      "Обёртка `{#each}`"
    ],
    "correctIndex": 1,
    "explanation": "Блоки — это парные теги: `{#if}` требует `{/if}`, а между ними возможны необязательные ветви `{:else}`/`{:else if}`.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Что происходит с компонентом внутри ложной ветви `{#if}`?",
    "options": [
      "Он остаётся смонтированным, но невидимым",
      "Он приостанавливается, но сохраняет состояние",
      "Он уничтожается (эффекты очищаются, состояние теряется, если не хранится в другом месте)",
      "Он отрисовывается в узел комментария"
    ],
    "correctIndex": 2,
    "explanation": "Условные блоки владеют своим поддеревом: ложные ветви размонтируют дочерние элементы, выполняя очистку и отбрасывая локальное состояние, которое в следующий раз создаётся заново.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Какой способ переключать видимость на каждом кадре без повторного монтирования самый производительный?",
    "options": [
      "`{#if}`",
      "`{#key}`",
      "Удаление через `bind:this`",
      "Переключение CSS `hidden` или класса, сохраняя узел смонтированным"
    ],
    "correctIndex": 3,
    "explanation": "Если поддерево дорого пересоздавать или оно должно сохранять состояние и фокус, держите его смонтированным и переключайте CSS; используйте `{#if}`, когда нужна семантика уничтожения.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "performance"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Как объявления `{@const}` взаимодействуют с ветвями `{#if}`?",
    "options": [
      "Константы ограничены областью блока, который их объявляет",
      "Константа, объявленная до if, видна во всех ветвях",
      "Константы нужно объявлять заново в каждой ветви, даже если они одинаковы",
      "Константы глобальны для компонента"
    ],
    "correctIndex": 0,
    "explanation": "Блочная область видимости означает, что у каждой ветви if/each/snippet своя лексическая область; внешние константы наследуются, а внутренние не выходят наружу.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Что делает условие пустой строки в `{#if ''}`?",
    "options": [
      "Оно истинно, потому что это строка",
      "Оно ложно — действует истинность JavaScript",
      "Оно выбрасывает исключение",
      "Оно отрисовывает ветвь else только при серверном рендеринге"
    ],
    "correctIndex": 1,
    "explanation": "Условия используют обычную истинность JavaScript, поэтому `''`, `0`, `null` и `undefined` выбирают ветвь else.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Почему для панели вкладок, которая должна сбрасывать состояние, лучше `{#if}`, чем скрытие через `style=\"display:none\"`?",
    "options": [
      "Скрытие через CSS утекает память",
      "Вкладки по спецификации требуют `{#if}`",
      "`{#if}` уничтожает неактивные панели, сбрасывая их состояние и останавливая эффекты и таймеры",
      "`display:none` всегда ломает доступность"
    ],
    "correctIndex": 2,
    "explanation": "Уничтожение неактивных ветвей освобождает их эффекты и подписки и сбрасывает локальное состояние — именно то, что обычно нужно панелям вкладок, — ценой повторного создания при возврате.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Могут ли блоки `{#if}` вкладываться в элементы `{#each}`, разделяя переменную элемента?",
    "options": [
      "Нет — условия не могут находиться в циклах",
      "Только с `bind:`",
      "Только на первой итерации",
      "Да — вложенные блоки наследуют область элемента"
    ],
    "correctIndex": 3,
    "explanation": "Вложенность блоков наследует лексическую область, поэтому `{#if item.active}` внутри блока each читает текущий элемент так же, как любое другое выражение.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "loops"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Что даёт форма с ключом `{#each items as item (item.id)}`?",
    "options": [
      "Стабильную идентичность DOM для каждого элемента, так что при переупорядочивании узлы перемещаются, а не создаются заново",
      "Сортировку по алфавиту",
      "Автоматическое удаление дубликатов",
      "Связывание с маршрутом элемента"
    ],
    "correctIndex": 0,
    "explanation": "Ключ привязывает каждую отрисованную строку к стабильной идентичности; тогда переупорядочивание и фильтрация переиспользуют DOM и сохраняют состояние каждой строки вместо исправления по позиции.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Какую вторую переменную может предоставить `{#each}` кроме элемента?",
    "options": [
      "`$index`",
      "Индекс с нуля через `, i` в заголовке",
      "`@index`",
      "Саму переменную цикла `item` ещё раз"
    ],
    "correctIndex": 1,
    "explanation": "`{#each items as item, i}` связывает `i` с текущим индексом, что полезно для нумерации или чередующейся заливки строк в области блока.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Что может перебирать `{#each}` кроме массивов?",
    "options": [
      "Только массивы",
      "Только объекты через `Object.entries`",
      "Любой итерируемый объект (Set, генераторы, строки), а также массивоподобные объекты",
      "Промисы"
    ],
    "correctIndex": 2,
    "explanation": "Блок each принимает итерируемые объекты, поэтому `Set` или генератор работают напрямую; обычные объекты сначала нужно преобразовать через `Object.entries`.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Что отрисовывает ветвь `{:else}` блока each?",
    "options": [
      "Всегда, после элементов",
      "Только при серверном рендеринге",
      "Когда первый элемент ложен",
      "Когда коллекция пуста"
    ],
    "correctIndex": 3,
    "explanation": "Блоки each поддерживают ветвь else, показываемую, когда элементов нет (длина 0 или пустой итерируемый объект), — идиоматичный приём для пустого состояния.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Почему ключи в блоке each должны быть уникальными?",
    "options": [
      "Дублирующиеся ключи делают сопоставление неоднозначным и могут привести к неверному переиспользованию DOM и состояния",
      "Только чтобы удовлетворить проверку TypeScript",
      "Ключи используются как имена CSS-классов",
      "Компилятор удаляет дубликаты элементов"
    ],
    "correctIndex": 0,
    "explanation": "Ключи должны однозначно идентифицировать строки; дубликаты нарушают допущение согласования и могут привести к переиспользованию неверного узла DOM или состояния для элемента.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "performance"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Какой ключ хорошо выбрать для списка объектов пользователей?",
    "options": [
      "Всегда индекс массива",
      "Стабильный уникальный идентификатор из данных (например, `user.id`)",
      "Сериализованный в строку JSON объекта",
      "Случайное значение, генерируемое при каждой отрисовке"
    ],
    "correctIndex": 1,
    "explanation": "Стабильные идентификаторы из данных переживают переупорядочивание и фильтрацию, сохраняя DOM, фокус и состояние каждой строки; ключи по индексу смещают идентичность при вставке или удалении элементов.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Как each с ключами взаимодействует с переходами на строках?",
    "options": [
      "Переходы игнорируют ключи",
      "Переходы требуют блоков без ключей",
      "Идентичность по ключу позволяет переходам появления и исчезновения выполняться на правильной строке, когда элементы добавляются или удаляются",
      "Ключи отключают анимации"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку строки с ключами сохраняют идентичность, среда выполнения может анимировать конкретную входящую или уходящую строку, а не исправлять по позиции.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "transitions"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Что происходит с состоянием компонента каждой строки при переупорядочивании списка без ключей?",
    "options": [
      "Состояние автоматически следует за данными",
      "Состояние уничтожается для всех строк",
      "Компилятор предупреждает и блокирует переупорядочивание",
      "Состояние остаётся на позиции, поэтому может оказаться не в той строке"
    ],
    "correctIndex": 3,
    "explanation": "Без ключей строки сопоставляются по индексу: DOM исправляется на месте, а локальное состояние остаётся на своей позиции, хотя теперь там отрисовываются другие данные.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "components"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Может ли блок each напрямую перебирать отфильтрованный массив `$derived`?",
    "options": [
      "Да — коллекцией может быть любое выражение",
      "Нет — производные значения нельзя использовать в блоках разметки",
      "Перебирать можно только переменные",
      "Только после присваивания в `$state`"
    ],
    "correctIndex": 0,
    "explanation": "Коллекция — это обычное выражение, вычисляемое реактивно, поэтому `{#each filtered as f}` отслеживает `filtered` так же, как любое другое чтение.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "derived-runes"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Какую область видимости имеют переменные, объявленные внутри блока each?",
    "options": [
      "В масштабе всего компонента",
      "Только область блока — элемент и индекс не видны за пределами блока",
      "Глобальную для файла",
      "Видимую соседним блокам"
    ],
    "correctIndex": 1,
    "explanation": "Каждая итерация создаёт лексическую область для переменных заголовка; к ним нельзя обращаться после `{/each}`.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Что обозначает `<slot>` в компоненте в устаревшем Svelte?",
    "options": [
      "Именованный экспорт",
      "Портал в `<body>`",
      "Место, где рендерятся дочерние элементы родителя (подъём композиции)",
      "Заглушка для стилей"
    ],
    "correctIndex": 2,
    "explanation": "Устаревшие слоты проецируют разметку, переданную родителем, в точку макета дочернего компонента, разделяя структуру (дочерний компонент) и содержимое (родитель).",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Что такое именованный слот в устаревшем синтаксисе?",
    "options": [
      "Слот с атрибутом `key`",
      "Слот, определённый в `<script>`",
      "Слот, который рендерит только своё имя",
      "`<slot name=\"header\">`, принимающий содержимое `<div slot=\"header\">`"
    ],
    "correctIndex": 3,
    "explanation": "Именованные слоты позволяют макету предоставить несколько точек проекции (заголовок/подвал), а родители направляют содержимое через атрибут `slot`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Что такое резервное содержимое слота?",
    "options": [
      "Содержимое, которое рендерится, когда родитель не передал дочерних элементов для этого слота",
      "Граница ошибок",
      "Атрибут имени слота",
      "Содержимое, отображаемое только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Разметка, написанная внутри `<slot>...</slot>`, является значением по умолчанию, отображаемым, когда родитель ничего не передаёт, поэтому макеты изящно деградируют.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Для чего используются слоты с областью видимости (устаревшие)?",
    "options": [
      "Глобальное стилевое оформление слотов",
      "Передача данных от дочернего компонента к содержимому, рендеримому родителем, через пропсы `let:`",
      "Скрытие слотов от системы типов",
      "Рендеринг слотов только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Слоты с областью видимости открывают состояние дочернего компонента разметке, переданной в слот (`let:item={...}`), инвертируя управление, чтобы родитель мог рендерить каждый элемент по-своему.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Почему Svelte 5 предпочитает сниппеты (в том числе для дочернего содержимого) устаревшему `<slot>`?",
    "options": [
      "Слоты были полностью удалены",
      "Слоты не могут содержать разметку",
      "Сниппеты — это типизированные компонуемые функции, которые можно передавать и рендерить условно",
      "Сниппеты работают только в SvelteKit"
    ],
    "correctIndex": 2,
    "explanation": "Проп `children`, содержащий сниппет, — это просто типизированный функциональный проп: его можно хранить, передавать и рендерить с помощью `{@render}` в любом месте, в отличие от фиксированных точек слотов.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Можно ли всё ещё использовать устаревшие `<slot>` в компонентах Svelte 5?",
    "options": [
      "Нет — компиляция завершается ошибкой",
      "Только с флагом компилятора",
      "Только в файлах `.svelte` без скриптов",
      "Да, в компонентах, не использующих руны (устаревший режим)"
    ],
    "correctIndex": 3,
    "explanation": "Устаревший режим сохраняет работу `<slot>` для существующего кода; компоненты в режиме рун используют вместо этого сниппет-пропсы `children`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "runes"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Как в устаревшем синтаксисе родитель адресует именованный слот?",
    "options": [
      "`<div slot=\"header\">`, оборачивающий содержимое для этого слота",
      "Атрибут `target=\"header\"`",
      "Блок `{#slot}`",
      "Только по порядку вложенности"
    ],
    "correctIndex": 0,
    "explanation": "Атрибут `slot` у прямых дочерних элементов направляет их в соответствующий именованный слот дочернего компонента; несовпавшие дочерние элементы попадают в слот по умолчанию.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "template-syntax"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Чем переменная `let:` слота с областью видимости отличается от обычного пропса?",
    "options": [
      "Она глобальна для файла",
      "Она доступна только внутри области видимости содержимого слота",
      "Она должна быть объявлена в `<script>`",
      "Она перекрывает DOM"
    ],
    "correctIndex": 1,
    "explanation": "`let:item` деструктурирует данные, которые дочерний компонент передаёт при рендеринге этого слота, с областью видимости в проектируемой разметке — устаревший предшественник параметров сниппетов.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Каково главное ограничение устаревших слотов по сравнению со сниппетами?",
    "options": [
      "Слоты нельзя стилизовать",
      "Слоты медленнее компилируются",
      "Содержимое слота должно рендериться в фиксированной позиции слота и не может быть переиспользовано или передано как данные",
      "Слоты работают только один раз на компонент"
    ],
    "correctIndex": 2,
    "explanation": "Слоты — это точки проекции, а не значения: их нельзя сохранить, условно отрендерить дважды или передать через промежуточные компоненты без обёрток — сниппеты решают эту проблему.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Что происходит с содержимым слота, когда дочерний компонент рендерит устаревший слот дважды?",
    "options": [
      "Оно рендерится только в первом слоте",
      "Оно перемещается во второй",
      "Компиляция завершается ошибкой",
      "Оно дублируется в обоих местах (одна и та же разметка рендерится дважды)"
    ],
    "correctIndex": 3,
    "explanation": "Каждый рендеринг `<slot>` создаёт экземпляр спроецированного содержимого в этом месте; рендеринг слота дважды соответственно дублирует поддерево (и его состояние).",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Что такое сниппет в Svelte 5?",
    "options": [
      "Переиспользуемый параметризованный фрагмент разметки — функция, возвращающая отрендеренный вывод",
      "Фрагмент препроцессора стилей",
      "Блок комментариев в скрипте",
      "Сегмент маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Сниппет (`{#snippet name(args)}...{/snippet}`) похож на шаблон мини-компонента: определяется один раз, рендерится много раз через `{@render name(...)}`.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Как сниппет вызывается в разметке?",
    "options": [
      "`<snippet name/>`",
      "`{@render name(args)}`",
      "`{#include name}`",
      "`{{name}}`"
    ],
    "correctIndex": 1,
    "explanation": "`{@render}` вызывает функцию сниппета с аргументами и вставляет её вывод в этом месте.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "template-syntax"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Что сниппет может принимать в качестве параметров, ради чего устаревшим слотам требовался `let:`?",
    "options": [
      "Только строки",
      "Только узлы DOM",
      "Любые значения — параметры являются обычными типизированными аргументами функции",
      "Ничего; сниппеты не имеют параметров"
    ],
    "correctIndex": 2,
    "explanation": "Параметры сниппета — обычные значения (элементы, обработчики, флаги), поэтому сценарий использования слота с областью видимости превращается в обычные аргументы функции.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "slots"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Какого типа проп `children`, который родители заполняют разметкой?",
    "options": [
      "`string`",
      "`Component`",
      "`HTMLElement`",
      "`Snippet`, импортированный из `svelte`"
    ],
    "correctIndex": 3,
    "explanation": "`Snippet` — это экспортируемый тип для пропсов с рендеримой разметкой; встроенное содержимое родителя, переданное в проп `children` компонента, имеет ровно этот тип.",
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
    "question": "Где должен быть определён сниппет относительно его использования?",
    "options": [
      "В области видимости разметки, до или после использования в пределах одной блочной области видимости (поднимается в пределах этой области)",
      "Только в блоке `<script>`",
      "Только в отдельном файле `.snippet`",
      "Только внутри компонентов"
    ],
    "correctIndex": 0,
    "explanation": "Сниппеты объявляются в разметке и находятся в области видимости на протяжении всего содержащего их блока, поэтому сниппет можно отрендерить выше его текстового определения в той же области видимости.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Можно ли передавать сниппеты другим компонентам как пропсы?",
    "options": [
      "Нет — сниппеты существуют только в пределах файла",
      "Да — сниппет является значением, которое может быть пропсом, что обеспечивает гибкую композицию",
      "Только в виде строки",
      "Только через контекст"
    ],
    "correctIndex": 1,
    "explanation": "Поскольку сниппеты являются полноценными значениями, компонент может принимать `header: Snippet` и рендерить `{@render header()}` — замена именованных слотов в эпоху рун.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Что даёт рендеринг одного и того же сниппета дважды?",
    "options": [
      "Ошибку компиляции",
      "Один общий узел DOM, перемещаемый между точками",
      "Две независимые копии его разметки (отдельные DOM/состояние при каждом рендере)",
      "Исходный текст сниппета"
    ],
    "correctIndex": 2,
    "explanation": "Каждый `{@render}` создаёт новый вывод, поэтому один и тот же сниппет, отрендеренный дважды, даёт два поддерева с независимым локальным состоянием.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Как сниппет захватывает переменные из области видимости, где он определён?",
    "options": [
      "Он не может — сниппеты изолированы",
      "Только через параметры",
      "Только глобальные переменные",
      "Как замыкание: он читает реактивные значения из области видимости, где был определён"
    ],
    "correctIndex": 3,
    "explanation": "Сниппеты замыкаются на реактивные переменные своей области определения и обновляются при их изменении — плюс любые параметры, переданные во время рендеринга.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "reactivity"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Что идиоматично делать, когда необязательный сниппет-пропс не передан?",
    "options": [
      "`{#if header}{@render header()}{:else}...default...{/if}`",
      "Рендерить ничего безусловно",
      "Выбросить ошибку",
      "Рендерить строку «undefined»"
    ],
    "correctIndex": 0,
    "explanation": "Сниппет-пропсы являются необязательными значениями; компоненты проверяют через `{#if}` и предоставляют разметку по умолчанию в альтернативной ветке — резервное поведение слотов, выраженное явно.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Может ли сниппет быть рекурсивным (рендерить себя)?",
    "options": [
      "Никогда",
      "Да — сниппет может ссылаться на себя, например для вложенных деревьев, при условии что рекурсия завершается",
      "Только с `bind:this`",
      "Только в `<script module>`"
    ],
    "correctIndex": 1,
    "explanation": "Самоссылка разрешена, потому что имя сниппета находится в области видимости внутри его собственного тела, что позволяет создавать рекурсивные рендереры для деревьев/меню с чётким базовым случаем.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Как Svelte ограничивает правила `<style>` областью компонента?",
    "options": [
      "Он оборачивает всё в теневой корень",
      "Он добавляет ко всем селекторам префикс с именем файла",
      "Он добавляет к элементам класс с хешем и переписывает селекторы, чтобы включить его",
      "Стили применяются глобально, но выдаётся предупреждение линтера"
    ],
    "correctIndex": 2,
    "explanation": "Компилятор добавляет сгенерированный класс к элементам компонента и переписывает селекторы стилей с ним, поэтому правила не могут просочиться в другие компоненты.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Что делает `:global()` в стилях компонента?",
    "options": [
      "Делает всю таблицу стилей глобальной",
      "Импортирует глобальную таблицу стилей",
      "Применяет правило к каждому компоненту",
      "Освобождает этот селектор от ограничения областью видимости, чтобы он совпадал в любом месте документа"
    ],
    "correctIndex": 3,
    "explanation": "`:global(selector)` отключает хеш отдельного компонента для этого селектора — для действительно глобальных правил, например стилизации разметки, внедрённой библиотекой.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Почему компилятор может предупредить о «неиспользуемом селекторе» для правила стилей?",
    "options": [
      "Правило нацелено на разметку, созданную `{@html}` или дочерним компонентом, которую ограничение областью видимости не видит",
      "Правила стилей должны быть в алфавитном порядке",
      "Блок стилей слишком длинный",
      "Селекторам нужен `!important`"
    ],
    "correctIndex": 0,
    "explanation": "Селекторы с областью видимости добавляются только к элементам, которые компилятор видит статически; динамическая разметка или внутренности дочернего компонента не сопоставляются, отсюда предупреждение и путь обхода через `:global`.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Как передать значение пользовательского свойства из состояния Svelte в стиль?",
    "options": [
      "Переменные стилей не могут быть динамическими",
      "Только через встроенную директиву `style:` или выражения атрибута стиля",
      "Через директивы `class:`",
      "Через `:global`"
    ],
    "correctIndex": 1,
    "explanation": "`style=\"--x: {value}\"` или сокращение `style:--x` реактивно задаёт пользовательское свойство, которое затем может использовать таблица стилей с областью видимости через `var(--x)`.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "reactivity"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Что делает директива `style:` со значением, чего переключение класса не может легко сделать?",
    "options": [
      "Добавляет таблицу стилей",
      "Автоматически применяет `!important`",
      "Реактивно задаёт встроенное свойство стиля (или пользовательское свойство) из состояния",
      "Работает только на `<div>`"
    ],
    "correctIndex": 2,
    "explanation": "`style:color={c}`/`style:--size={n}` записывает это встроенное свойство при каждом изменении состояния, что идеально для непрерывных значений, таких как прогресс или геометрия.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Как родитель может стилизовать корневой элемент дочернего компонента без `:global`?",
    "options": [
      "Он вообще не может стилизовать дочерние компоненты",
      "Нацелившись напрямую на класс с хешем дочернего компонента",
      "С помощью `::slotted`, как в теневом DOM",
      "Через пользовательские свойства стилей под классом, который дочерний компонент читает с помощью `var()`"
    ],
    "correctIndex": 3,
    "explanation": "Пользовательские свойства наследуются по дереву независимо от ограничения областью видимости, поэтому `--accent`, заданный родителем, является безопасным для области видимости API стилизации между компонентами.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Что происходит с содержимым `<style>` в компоненте, который никогда не рендерится?",
    "options": [
      "Неиспользуемые стили компонента отбрасываются как мёртвый код и включаются только вместе с использованием компонента в бандле",
      "Он всё равно полностью применяется глобально",
      "Он выбрасывает ошибку во время компиляции",
      "Он встраивается в каждую страницу"
    ],
    "correctIndex": 0,
    "explanation": "Стили поставляются вместе с кодом своего компонента, поэтому неиспользуемые компоненты не добавляют стилей — это часть модели сборки по компонентам.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "performance"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Почему `class:active={on}` объединяется со статическим `class=\"btn\"`, а не заменяет его?",
    "options": [
      "Строка разбирается и объединяется только браузером",
      "Директивы класса добавляют/удаляют только своё имя класса, оставляя статические классы нетронутыми",
      "Статические классы игнорируются при наличии директив",
      "Директивы заменяют `className` целиком"
    ],
    "correctIndex": 1,
    "explanation": "Директива `class:` переключает ровно свой именованный класс, поэтому статические классы и несколько директив сочетаются на одном элементе.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Какова цель класса с хешем области видимости в сгенерированной разметке?",
    "options": [
      "Маркировка для доступности",
      "Сортировка стилей",
      "Позволить компилятору переписать селекторы этого компонента так, чтобы они совпадали только с его элементами",
      "Шифрование имён классов"
    ],
    "correctIndex": 2,
    "explanation": "Хеш делает селекторы каждого компонента уникальными, и это механизм инкапсуляции стилей без теневого DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "compiler"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Когда правилам `@media` в стилях компонента нужен `:global`?",
    "options": [
      "Никогда — медиазапросы нормально ограничиваются областью видимости",
      "Только для стилей печати",
      "Медиазапросы вообще не ограничиваются областью видимости, поэтому `:global` обязателен",
      "Когда совпадающие элементы находятся вне этого компонента (например, правила макета для `body`)"
    ],
    "correctIndex": 3,
    "explanation": "Сами медиазапросы нормально работают с областью видимости; `:global` нужен только когда селектор внутри нацелен на элементы, которые компилятор не сгенерировал для этого компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Какой паттерн композиции становится возможен благодаря пропу сниппета `children`?",
    "options": [
      "Разделение макета и содержимого: компонент макета рендерит собственный каркас, а родители передают внутреннюю разметку",
      "Наследование между компонентами",
      "Множественное наследование через миксины",
      "Автоматическое разделение кода по дочерним элементам"
    ],
    "correctIndex": 0,
    "explanation": "Обёртка отвечает за структуру и стиль, а родители внедряют содержимое через `children`; так макеты компонуются без иерархий наследования.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Что в терминологии Svelte означает компонент без собственной разметки?",
    "options": [
      "Компонент без `<script>`",
      "Компонент, который владеет логикой и состоянием, но почти не отрисовывает собственную разметку, передавая интерфейс через сниппеты и пропы",
      "Компонент, предназначенный только для серверного рендеринга",
      "Компонент без стилей (строго говоря)"
    ],
    "correctIndex": 1,
    "explanation": "Компоненты без собственной разметки инкапсулируют поведение (клавиатуру, фокус, состояние) и предоставляют его через пропы и сниппеты, оставляя представление потребителю.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Почему в Svelte композиция предпочтительнее наследования компонентов?",
    "options": [
      "Через расширение базовых компонентов с помощью `extends`",
      "Через цепочки прототипов",
      "Svelte не допускает наследования; моделью является композиция через пропы и сниппеты",
      "Миксины в `<script module>`"
    ],
    "correctIndex": 2,
    "explanation": "В Svelte нет механизма наследования компонентов; небольшие компонуемые компоненты, связанные пропами, сниппетами и контекстом, заменяют иерархии классов.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Что позволяет передача компонента как пропа (рендер-проп через сниппет)?",
    "options": [
      "Ничего сверх обычных импортов",
      "Общий доступ к глобальному CSS",
      "Только серверный рендеринг",
      "Возможность родителю решать, какой компонент отрисовывает макет в определённой области"
    ],
    "correctIndex": 3,
    "explanation": "Компоненты и сниппеты первого класса в качестве пропов позволяют контейнерам параметризовать свои области (например, сниппет `icon`), не привязываясь жёстко к фиксированному дочернему элементу.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Почему в Svelte стоит предпочитать множество небольших компонентов одному большому?",
    "options": [
      "Мелкозернистая реактивность и локальные стили удешевляют небольшие компоненты, а обновления остаются локальными",
      "Этого требуют компиляторы",
      "Крупные компоненты не могут использовать руны",
      "Браузеры ограничивают размер DOM на компонент"
    ],
    "correctIndex": 0,
    "explanation": "Обновления ограничены эффектами, которые читают изменённое состояние, поэтому разделение компонентов локализует повторные запуски, стили и жизненный цикл: за небольшие части нет платы за виртуальный DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "performance"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Какую роль контекст играет в композиции?",
    "options": [
      "Он заменяет пропы во всём",
      "Он позволяет провайдеру поддерева делиться данными с глубокими потомками без передачи пропов через все уровни",
      "Он предназначен только для сторов",
      "Он стилизует потомков"
    ],
    "correctIndex": 1,
    "explanation": "Контекст (setContext/getContext) — инструмент композиции для передачи окружающих данных — темы, клиентов API, состояния формы — потомкам без протаскивания пропов.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Что такое паттерн «составного компонента»?",
    "options": [
      "Компоненты, объединённые сборщиком",
      "Компонент с множеством классов CSS",
      "Родительский компонент вместе с взаимодействующими подкомпонентами, разделяющими состояние через контекст (например, Tabs + Tab)",
      "Пары серверного рендеринга и гидратации"
    ],
    "correctIndex": 2,
    "explanation": "Составные компоненты делят сложный виджет на компонуемые части, согласованные через контекст, что даёт гибкие API вроде блоков `<Tabs><Tab/>`.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Когда стоит добавить компонент-обёртку вместо использования элемента напрямую?",
    "options": [
      "Никогда; обёртки добавляют только накладные расходы",
      "Только для анимаций",
      "Только когда элементу нужен класс",
      "Когда он добавляет повторное использование, инкапсуляцию состояния и обработчиков или поведение доступности в месте, используемом многократно"
    ],
    "correctIndex": 3,
    "explanation": "Обёртки оправданы, когда централизуют повторяющееся поведение и разметку; одноразовые обёртки можно без потерь встроить на место.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Как скомпоновать поведение, общее для нескольких компонентов, без базового класса?",
    "options": [
      "Вынести его в реактивный класс или модуль `.svelte.ts`/`.svelte.js` либо в переиспользуемое действие",
      "Дублировать код в каждом",
      "Наследование через `{#extends}`",
      "Глобальные переменные"
    ],
    "correctIndex": 0,
    "explanation": "Общая реактивная логика живёт в модулях и классах рун, которые используют компоненты: композиция логики повторяет композицию разметки.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "runes"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Чего НЕ делает `{@render children()}` в компоненте макета?",
    "options": [
      "Отрисовывает предоставленную родителем разметку внутри макета",
      "Компилирует дочернее содержимое в этот файл",
      "Вычисляет дочернее содержимое в области видимости родителя (там, где оно определено)",
      "Требует, чтобы родитель передал сниппет `children`"
    ],
    "correctIndex": 1,
    "explanation": "`{@render}` создаёт экземпляр переданного сниппета; его код был скомпилирован в файле и области видимости родителя, поэтому лексические ссылки разрешаются там, где сниппет был определён, а не там, где отрисован.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Что делает модификатор события `preventDefault` в Svelte?",
    "options": [
      "Не даёт событию достичь других обработчиков",
      "Запрещает выполнение обработчика",
      "Вызывает `event.preventDefault()`, чтобы не произошло действие по умолчанию (например, отправка формы или переход)",
      "Удаляет слушатель после первого использования"
    ],
    "correctIndex": 2,
    "explanation": "`preventDefault` (устаревший `on:click|preventDefault`) подавляет стандартное поведение браузера для события, при этом обработчик всё равно выполняется.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Что делает `stopPropagation`, будучи прикреплённым к обработчику?",
    "options": [
      "Предотвращает действие по умолчанию",
      "Останавливает сам обработчик от срабатывания",
      "Отменяет ожидающие таймеры",
      "Останавливает всплытие события к обработчикам предков"
    ],
    "correctIndex": 3,
    "explanation": "`stopPropagation` вызывает `stopPropagation()`, поэтому обработчики того же события у предков не выполняются; это отличается от `preventDefault`, который подавляет действие по умолчанию.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Что гарантирует модификатор `once`?",
    "options": [
      "Обработчик выполняется не более одного раза; затем слушатель удаляется",
      "Событие срабатывает не чаще раза в секунду",
      "На элементе может существовать только один обработчик",
      "Элемент монтируется один раз"
    ],
    "correctIndex": 0,
    "explanation": "`once` (устаревший `|once`) автоматически удаляет слушатель после первого вызова, например для одноразового закрытия или обработчиков аналитики.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Какой устаревший модификатор заставляет обработчик выполняться на фазе перехвата?",
    "options": [
      "`passive`",
      "`capture`",
      "`once`",
      "`self`"
    ],
    "correctIndex": 1,
    "explanation": "`capture` регистрирует слушатель с `capture: true`, поэтому он выполняется при движении вниз по дереву раньше обработчиков цели и всплытия.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "К чему устаревший модификатор `self` ограничивает обработчик?",
    "options": [
      "Только к экземпляру компонента",
      "События, инициированные пользователем (не синтетические)",
      "События, целью которых является сам элемент, игнорируя всплывшие события от дочерних элементов",
      "Первый дочерний элемент"
    ],
    "correctIndex": 2,
    "explanation": "`self` проверяет `event.target === event.currentTarget`, поэтому клик по дочернему элементу не запускает родительский обработчик, помеченный `self`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Что модификатор `passive` меняет в слушателе?",
    "options": [
      "Он переводит слушатель в фазу перехвата",
      "Он отключает всплытие",
      "Он ограничивает частоту обработчика",
      "Он гарантирует, что обработчик не вызовет `preventDefault()`, что позволяет оптимизировать прокрутку"
    ],
    "correctIndex": 3,
    "explanation": "`passive: true` запрещает `preventDefault()` в обработчике, но позволяет браузеру прокручивать без ожидания; это правильный выбор для слушателей касаний и колеса, которые никогда не отменяют действие по умолчанию.",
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
    "question": "Как в режиме рун Svelte 5 обычно выражают модификаторы вместо `on:click|preventDefault`?",
    "options": [
      "Модификаторы удалили; в обработчике явно вызывают `e.preventDefault()`",
      "С тем же синтаксисом через вертикальную черту, без изменений",
      "Через `bind:`",
      "Только через действия"
    ],
    "correctIndex": 0,
    "explanation": "Режим рун отказывается от модификаторов через вертикальную черту в пользу явных вызовов (`e.preventDefault()`, `e.stopPropagation()`) в теле обработчика, делая поведение видимым в коде.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "В чём разница между `preventDefault` и `stopPropagation` в обработчике отправки формы?",
    "options": [
      "Это синонимы",
      "`preventDefault` останавливает отправку и перезагрузку формы; `stopPropagation` останавливает обработчики отправки у предков",
      "`stopPropagation` перезагружает страницу",
      "Ни один не применим к отправке"
    ],
    "correctIndex": 1,
    "explanation": "Действие по умолчанию и распространение события — независимые оси: одно управляет встроенным поведением браузера, другое определяет, какие ещё обработчики увидят событие.",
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
    "question": "Зачем сочетать `capture` со `stopPropagation` в обработчике клика снаружи?",
    "options": [
      "Чтобы сделать его пассивным",
      "Чтобы он сработал только один раз",
      "Чтобы выполниться раньше внутренних обработчиков и при необходимости остановить событие на пути к ним",
      "Чтобы предотвратить действие по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "Прослушивание на фазе перехвата у высокого предка позволяет обработчику клика снаружи наблюдать клики раньше обработчиков цели и при необходимости останавливать их.",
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
    "question": "Какое сочетание модификаторов недопустимо, поскольку пассивные слушатели не могут предотвращать действие по умолчанию?",
    "options": [
      "`once` с `self`",
      "`capture` со `stopPropagation`",
      "`preventDefault` с `once`",
      "`passive` вместе с ожиданием, что `preventDefault()` сработает"
    ],
    "correctIndex": 3,
    "explanation": "Пассивный слушатель обещает никогда не отменять событие; вызов `preventDefault()` внутри него игнорируется (и выдаёт предупреждение), поэтому эти два намерения конфликтуют.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Что такое стор Svelte в своей основе?",
    "options": [
      "Объект с `subscribe` (и необязательно `set`/`update`), который уведомляет подписчиков об изменениях значения",
      "Глобальная библиотека состояния в духе Redux",
      "Хранилище классов CSS",
      "Обёртка над хранилищем браузера"
    ],
    "correctIndex": 0,
    "explanation": "Контракт стора минимален: `subscribe(run)` регистрирует обратный вызов, который получает текущее и будущие значения, поэтому с ним могут взаимодействовать многие инструменты.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Что делает префикс автоматической подписки `$store` в компоненте?",
    "options": [
      "Это синтаксис селектора CSS",
      "Он подписывает компонент на `store` и даёт реактивное значение `$store`, очищаемое при уничтожении",
      "Он импортирует стор из '$lib'",
      "Он превращает переменную в проп"
    ],
    "correctIndex": 1,
    "explanation": "Префикс `$` у переменной стора включает автоматическую подписку: компонент перерисовывается с последним значением и отписывается при удалении.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Когда новому коду в Svelte 5 стоит предпочитать состояние на рунах сторам?",
    "options": [
      "Никогда — сторы обязательны",
      "Сторы быстрее во всех случаях",
      "Для нового состояния приложения идиоматичен `$state` в модулях и классах; сторы остаются для устаревшего кода и взаимодействия",
      "Руны не могут разделять состояние между компонентами"
    ],
    "correctIndex": 2,
    "explanation": "Рекомендация Svelte 5 — использовать руны для общего реактивного состояния; сторы по-прежнему интегрируют библиотеки и устаревший код, предоставляющие контракт подписки.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "runes"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Что делает `get(store)` из `svelte/store`?",
    "options": [
      "Возвращает внутренний объект стора",
      "Возвращает промис следующего значения",
      "Создаёт новый стор",
      "Подписывается один раз, возвращает текущее значение и отписывается"
    ],
    "correctIndex": 3,
    "explanation": "`get` — это однократное чтение: он подписывается, захватывает синхронное текущее значение и сразу отписывается.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Что должен возвращать `subscribe`, чтобы соответствовать контракту стора?",
    "options": [
      "Функцию отписки",
      "Текущее значение",
      "Промис",
      "Сам стор"
    ],
    "correctIndex": 0,
    "explanation": "Возврат функции отписки позволяет потребителям (и автоматической подписке через `$`) чисто отсоединяться; без неё очистка нарушается.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Как сторы взаимодействуют с фреймворками, которые ожидают наблюдаемые объекты?",
    "options": [
      "Никак — только Svelte",
      "Подходит любой объект с `subscribe`, и сторы Svelte можно использовать везде, где соответствует этот контракт",
      "Только через fetch",
      "Только через `$state`"
    ],
    "correctIndex": 1,
    "explanation": "Контракт подписки, основанный на утиной типизации, служит стыком взаимодействия: библиотеки, предоставляющие сторы в стиле `[Symbol.observable]`, и префикс `$` в Svelte говорят на одном языке.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Каков жизненный цикл запуска и остановки стора Svelte?",
    "options": [
      "Запуск происходит при создании, остановка при удалении импорта",
      "Оба выполняются при каждом `set`",
      "Запуск происходит, когда появляется первый подписчик; остановка — когда уходит последний",
      "Они существуют только на этапе компиляции"
    ],
    "correctIndex": 2,
    "explanation": "Сторы лениво запускаются (например, открывают подписку или таймер) для первого подписчика и очищаются через остановку, когда число подписчиков достигает нуля.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Почему модулям сторов важно, где их импортируют при серверном рендеринге?",
    "options": [
      "Сторы не могут работать на сервере",
      "Компилятор делает сторы доступными только на клиенте",
      "Серверный рендеринг запрещает подписки",
      "Стор уровня модуля разделяется между запросами на сервере, что грозит утечкой данных между пользователями"
    ],
    "correctIndex": 3,
    "explanation": "Состояние модуля на сервере сохраняется между запросами, поэтому данные отдельного запроса должны находиться в `load` или локальных данных, а не в общем сторе модуля: классическая ловушка серверного рендеринга.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "server-side-rendering"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Во что компилируется `$store` в устаревших компонентах?",
    "options": [
      "В реактивное объявление, подписанное через метод подписки стора и отписанное при уничтожении",
      "В проп",
      "В переменную CSS",
      "Ни во что — это комментарий"
    ],
    "correctIndex": 0,
    "explanation": "Префикс `$` — это синтаксис компилятора: он порождает учёт подписки и переподписки при изменениях, чтобы разметка, читающая `$store`, оставалась актуальной.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "compiler"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Что из этого НЕ входит в минимальный контракт стора?",
    "options": [
      "`subscribe(run)`",
      "`set(value)` у каждого стора",
      "Возврат функции отписки",
      "Уведомление подписчиков об изменениях"
    ],
    "correctIndex": 1,
    "explanation": "`set` относится только к записываемому стору; доступные только для чтения и производные сторы намеренно его не предоставляют, чтобы потребители не могли записывать.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "writable-stores"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Что создаёт `readable(value, start)`?",
    "options": [
      "Записываемый стор",
      "Производный стор",
      "Стор только для чтения, предоставляющий лишь `subscribe`, для значений, меняющихся изнутри (например, время/часы)",
      "Стор на основе промиса"
    ],
    "correctIndex": 2,
    "explanation": "`readable` скрывает `set`: изменить значение может только колбэк `start(set)` (вызываемый при первой подписке), что моделирует такие источники, как часы/датчики.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Что должна возвращать функция `start` стора только для чтения?",
    "options": [
      "Начальное значение",
      "Промис",
      "Ничего — очистка происходит автоматически",
      "Функцию остановки, которая выполняет очистку (например, сбрасывает свой интервал), когда подписчики уходят"
    ],
    "correctIndex": 3,
    "explanation": "Если `start` возвращает функцию, она регистрируется как очистка: Svelte вызывает её, когда последний подписчик отписывается, останавливая таймеры/слушатели.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Почему часы стоит предоставлять как `readable`, а не как `writable`?",
    "options": [
      "Потребители не должны иметь возможности задавать время — предоставляется только `subscribe`",
      "Записываемые сторы не могут хранить числа",
      "Сторы только для чтения быстрее",
      "Записываемые сторы требуют `$state`"
    ],
    "correctIndex": 0,
    "explanation": "Доступ только для чтения задаёт границу API: компоненты могут реагировать на время, но не могут (случайно) перезаписать его через `set`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Когда вызывается колбэк start стора только для чтения?",
    "options": [
      "Всегда при импорте",
      "Когда подписывается первый подписчик (и снова после того, как число подписчиков упадёт до нуля)",
      "При каждом `get`",
      "Только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Ленивый запуск означает, что никем не наблюдаемый стор не выполняет работу — тики интервала не происходят, пока кто-нибудь действительно не подпишется.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Какое начальное значение `readable(0, ...)` отдаёт подписчикам до первого тика?",
    "options": [
      "`undefined`",
      "Ошибку",
      "`0` — переданное начальное значение доставляется при подписке",
      "Результат колбэка start"
    ],
    "correctIndex": 2,
    "explanation": "Подписчики сразу получают начальное значение, а затем обновления через функцию `set`, переданную в `start`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Чем `readable` отличается от записываемого стора, у которого вы просто никогда не вызываете `set`?",
    "options": [
      "На сторы только для чтения нельзя подписаться через `$`",
      "Записываемые сторы обновляются синхронно, а стор только для чтения — асинхронно",
      "Сторы только для чтения работают только на SSR",
      "Никакой разницы во время выполнения — отличается только предоставляемый API (без `set`/`update`)"
    ],
    "correctIndex": 3,
    "explanation": "Разница в публичной поверхности: стор только для чтения не предоставляет `set`/`update`, превращая договорённость («не вызывай это») в гарантию типа/API.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Каково типичное применение `readable` для обёртки над API браузера?",
    "options": [
      "Предоставление `prefers-color-scheme`/статуса подключения как подписываемого значения, обновляемого слушателями медиазапросов и сетевых событий",
      "Хранение значений полей формы",
      "Маршрутизация",
      "CSS-переменные"
    ],
    "correctIndex": 0,
    "explanation": "Внешние источники событий естественно ложатся на readable: `start` навешивает слушатели и вызывает `set` при изменении; stop их снимает.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Что произойдёт, если функция start стора только для чтения ни разу не вызовет `set`?",
    "options": [
      "Подписчики навсегда ждут первого значения",
      "Подписчики бесконечно сохраняют начальное значение",
      "Стор выбрасывает исключение",
      "Он автоматически отписывает их"
    ],
    "correctIndex": 1,
    "explanation": "`set` — единственный канал обновления; без вызовов стор просто остаётся на начальном значении.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Можно ли получить стор только для чтения из записываемого, чтобы скрыть его сеттер?",
    "options": [
      "Нет",
      "Только с `$effect`",
      "Да — `derived(writable, …)` или повторное предоставление через шаблоны `readable` и есть обычный фасад только для чтения",
      "Только в `$lib`"
    ],
    "correctIndex": 2,
    "explanation": "Разделение публикации и подписки достигается предоставлением производных/читаемых представлений, при этом записываемый стор остаётся приватным для своего модуля-владельца.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "derived-stores"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Какую очистку должна выполнять функция stop стора только для чтения для источника `matchMedia`?",
    "options": [
      "Сбросить значение в `null`",
      "Отписать все сторы",
      "Перезагрузить страницу",
      "Вызвать `removeEventListener` для слушателя изменения, добавленного в start"
    ],
    "correctIndex": 3,
    "explanation": "Симметричная очистка — что `start` навесил, то stop снимает — предотвращает утечки слушателей, когда последний компонент отписывается.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Какие методы предоставляет записываемый стор помимо `subscribe`?",
    "options": [
      "`set(value)` и `update(fn)`",
      "`push` и `pop`",
      "Только `emit`",
      "`read` и `write`"
    ],
    "correctIndex": 0,
    "explanation": "`writable` добавляет `set` (заменить значение) и `update` (преобразовать текущее значение), уведомляя подписчиков, когда значение не `safe_not_equal` прежнему.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Когда записываемый стор уведомляет подписчиков при `set`?",
    "options": [
      "Всегда, даже для одинаковых примитивов",
      "Когда новое значение не `safe_not_equal` старому (изменилось по правилам ссылок/неравенства)",
      "Только на следующем тике",
      "Только если компонент слушает через `$`"
    ],
    "correctIndex": 1,
    "explanation": "Svelte использует проверку безопасного неравенства: одинаковые примитивные значения пропускают уведомление, а объекты/функции/массивы считаются потенциально изменившимися.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Что делает `store.update(v => v + 1)` шаг за шагом?",
    "options": [
      "Мутирует значение на месте без уведомления",
      "Создаёт новый стор",
      "Читает текущее значение, применяет функцию, устанавливает результат (с учётом правил уведомления)",
      "Подписывается навсегда"
    ],
    "correctIndex": 2,
    "explanation": "`update` — это `set(fn(get_current))`: удобно для преобразований, и при этом всё равно проходит через логику равенства/уведомления.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Почему мутация объекта в записываемом сторе без `set` не обновляет интерфейс?",
    "options": [
      "Мутации запрещены компилятором",
      "Объекты в сторах должны быть проксированы через `$state`",
      "Стор заморожен",
      "Подписчики уведомляются только при `set`/`update`, а проверка безопасного неравенства может даже пропустить установку той же ссылки"
    ],
    "correctIndex": 3,
    "explanation": "Сторы уведомляют о присваивании, а не основаны на прокси: мутацию с установкой той же ссылки могут пропустить как «равную», поэтому передавайте новый объект или используйте `update`, возвращающий свежее значение.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Какое начальное значение принимает `writable()` без аргументов?",
    "options": [
      "`undefined`",
      "Принудительно `null`",
      "Пустой объект",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Начальное значение необязательно; если его опустить, стор начинается с `undefined` до первого `set`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Как записываемый стор поддерживает собственный жизненный цикл start/stop?",
    "options": [
      "Только через `$effect`",
      "Через второй аргумент `start(set, update)`, возвращающий необязательную функцию остановки",
      "Никак",
      "Через `onMount` в создающем компоненте"
    ],
    "correctIndex": 1,
    "explanation": "`writable(value, start)` повторяет readable: start вызывается при первой подписке и может вернуть очистку для последней отписки.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "readable-stores"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "В чём частая ошибка, когда `update` после мутации возвращает ту же самую ссылку на объект?",
    "options": [
      "Её нет — мутация всегда уведомляет",
      "TypeScript её отклоняет",
      "Подписчики могут не получить уведомление, потому что ссылка считается равной",
      "Она создаёт производный стор"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку для объектов равенство определяется по ссылке, `update(o => { o.x = 1; return o; })` может быть проглочен; верните новый объект (`{...o, x: 1}`), чтобы гарантировать уведомление в сторах.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Что в режиме runes заменяет записываемый стор уровня модуля для общего состояния?",
    "options": [
      "Ничего нельзя разделять",
      "Только контекст",
      "Глобальный `let` в компоненте",
      "Модуль `.svelte.ts`, экспортирующий `$state` (часто в классе), который компоненты читают напрямую"
    ],
    "correctIndex": 3,
    "explanation": "Модульный `$state` даёт общую реактивность без обвязки подписки — современный эквивалент синглтонного записываемого стора.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "state-runes"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Когда нужно подписываться вручную (вместо `$store`)?",
    "options": [
      "В коде модуля/вне компонентов, в эффектах или когда нужен явный дескриптор отписки",
      "Никогда в Svelte 5",
      "Только на сервере",
      "Только для сторов только для чтения"
    ],
    "correctIndex": 0,
    "explanation": "Вне разметки компонента нет автоматической подписки через `$`, поэтому код вызывает `subscribe` (или `get` для разового чтения) и сам управляет очисткой.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "stores"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Что делает двойной вызов `set` с одним и тем же примитивом для подписчиков?",
    "options": [
      "Уведомляет дважды",
      "Второй вызов ничего не делает для уведомления (безопасное равенство)",
      "Выбрасывает исключение",
      "Отписывает их"
    ],
    "correctIndex": 1,
    "explanation": "Одинаковые примитивы замыкают уведомление, предотвращая лишние перерисовки, когда в стор устанавливают значение, которое в нём уже есть.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "performance"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Что создаёт `derived(source, fn)`?",
    "options": [
      "Записываемый стор",
      "Промис",
      "Стор только для чтения, значение которого вычисляется из одного или нескольких исходных сторов",
      "Компонент"
    ],
    "correctIndex": 2,
    "explanation": "`derived` подписывается на свои источники и пересчитывает/перепубликует значение при их изменении, предоставляя потребителям только `subscribe`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Какую сигнатуру принимает форма колбэка derived с одним аргументом?",
    "options": [
      "`(set, update)`",
      "`(subscribe) => unsubscribe`",
      "Только `(value, store) => ...`",
      "`(value) => newValue`, получающая снимок источника"
    ],
    "correctIndex": 3,
    "explanation": "Обычная форма `derived($src, v => ...)` публикует возвращаемое значение каждый раз при изменении источников; другие перегрузки используют колбэк `set` для асинхронных/многошаговых вычислений.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Может ли `derived` принимать несколько исходных сторов?",
    "options": [
      "Да — передайте массив сторов; колбэк получает массив их значений",
      "Нет — ровно один",
      "Только через вложение производных сторов",
      "Не более двух"
    ],
    "correctIndex": 0,
    "explanation": "`derived([a, b], ([av, bv]) => ...)` пересчитывается при изменении любого из перечисленных источников — эквивалент `$derived` с несколькими зависимостями в эпоху сторов.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Когда производный стор подписывается на свои источники?",
    "options": [
      "Сразу при создании, навсегда",
      "Лениво, пока у него есть подписчики; он отписывается от источника, когда его собственный счётчик достигает нуля",
      "Только на сервере",
      "Только при вызове `get`"
    ],
    "correctIndex": 1,
    "explanation": "Производные сторы ленивы: подписки на источник (и пересчёты) не происходят, пока кто-нибудь не подпишется на них.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "performance"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Почему состояние предоставляют как `derived`, а не как сам записываемый стор?",
    "options": [
      "Производные сторы на самом деле записываемые",
      "Производные значения всегда пересчитываются синхронно",
      "Чтобы публиковать вычисляемое/доступное только для чтения представление (например, отфильтрованный список, сумму) без раскрытия сеттера",
      "Записываемые сторы нельзя импортировать"
    ],
    "correctIndex": 2,
    "explanation": "Фасад derived обеспечивает однонаправленный поток: источники пишут владельцы, а внешний мир лишь наблюдает вычисляемое представление.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Чем заменяется простой производный стор в режиме runes?",
    "options": [
      "`$effect`",
      "`readable`",
      "Записываемый стор с ручной синхронизацией",
      "`$derived`, вычисляемый из `$state`"
    ],
    "correctIndex": 3,
    "explanation": "В режиме runes то же вычисление представляет собой выражение/значение `$derived` — ленивое, кэшируемое, отслеживающее зависимости без обвязки сторов.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "derived-runes"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Что позволяет форма с колбэком `derived(src, ($v, set) => { ... })`, чего не даёт форма с возвращаемым значением?",
    "options": [
      "Асинхронную/многошаговую публикацию: вызывайте `set`, когда готово, и возвращайте функцию очистки",
      "Ничего; они идентичны",
      "Двустороннюю привязку",
      "Безопасность при SSR"
    ],
    "correctIndex": 0,
    "explanation": "Перегрузка с колбэком `set` поддерживает асинхронные производные значения (сначала запрос, затем публикация) и возврат очистки для незавершённой работы.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Что происходит дальше по цепочке, когда производное вычисление возвращает равный примитив?",
    "options": [
      "Подписчиков всё равно принудительно перезапускают",
      "Безопасное равенство может пропустить уведомление дальше по цепочке, избегая каскадов",
      "Источник отписывается",
      "Выбрасывается исключение"
    ],
    "correctIndex": 1,
    "explanation": "Производные сторы публикуют через тот же фильтр равенства, поэтому неизменившиеся результаты (например, то же логическое значение) не дёргают подписчиков дальше по цепочке.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Какой шаблон поддерживает производную сумму в актуальном состоянии, когда сам исходный список заменяется?",
    "options": [
      "Опрос через `setInterval`",
      "Однократное чтение через `get` при запуске",
      "Подписка через `derived(list, $list => $list.reduce(...))` — замена уведомляет подписчиков",
      "Мутация массива и вызов `set` с той же ссылкой"
    ],
    "correctIndex": 2,
    "explanation": "Замена публикует новую ссылку, производный стор пересчитывается, а потребители обновляются — это та реактивность на основе присваивания, на которой построены сторы.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Можно ли использовать производный стор в качестве источника для другого `derived`?",
    "options": [
      "Нет — источники должны быть записываемыми",
      "Только с префиксом `$`",
      "Только в компонентах",
      "Да — производные сторы связываются в цепочку, каждый лениво подписывается на источник"
    ],
    "correctIndex": 3,
    "explanation": "Источником может быть всё, что имеет `subscribe`, поэтому цепочки вроде `derived(derived(a, …), …)` строят графы вычислений над сторами.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Что делают `setContext`/`getContext` из `svelte`?",
    "options": [
      "Передают данные вниз по дереву компонентов по ключу без проброса пропсов, с областью действия для потомков",
      "Сохраняют состояние в localStorage",
      "Автоматически создают стор",
      "Заменяют дерево DOM"
    ],
    "correctIndex": 0,
    "explanation": "Контекст — это карта для каждого дерева: значение `setContext(key, value)`, заданное предком, можно получить через `getContext(key)` у потомков при инициализации компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Когда нужно вызывать `getContext`?",
    "options": [
      "В любое время, даже в обработчиках событий",
      "Синхронно во время инициализации компонента (на верхнем уровне скрипта экземпляра)",
      "Только в `$effect`",
      "В `<script module>`"
    ],
    "correctIndex": 1,
    "explanation": "`getContext` читает карту контекста текущего компонента, которая существует только во время инициализации; при вызове позже (в обработчиках или эффектах) у него нет владеющего компонента, и он завершается ошибкой.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Какие типы ключей рекомендуются для контекста в типизированном коде?",
    "options": [
      "Только строки",
      "Только числа",
      "Любое значение; символы или уникальные объекты дают защищённые от коллизий типизированные ключи",
      "Только ссылки на компоненты"
    ],
    "correctIndex": 2,
    "explanation": "Ключи контекста — это ключи `Map`: `Symbol()` или объект в области модуля предотвращает коллизии между библиотеками и даёт место для привязки типа значения.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "svelte-typescript"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Если потомок вызывает `setContext` с тем же ключом, что и предок, кто что увидит?",
    "options": [
      "Значение предка перезаписывается везде",
      "Выбрасывается ошибка при дублировании ключей",
      "Контекст глобальный, поэтому все видят последнее заданное значение",
      "Потомки этого компонента видят более близкое значение; соседи и предки не затрагиваются"
    ],
    "correctIndex": 3,
    "explanation": "Контекст наследуется через копию или прототип вниз по дереву: затенение ключа влияет только на это поддерево, именно так вложенные провайдеры переопределяют точки доступа темы.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Как сделать значения контекста реактивными в режиме рун?",
    "options": [
      "Хранить `$state`/реактивный класс (или стор) в контексте и читать его у потомков",
      "Многократно вызывая `setContext`",
      "Для простых объектов контекст реактивен автоматически",
      "Только через `bind:`"
    ],
    "correctIndex": 0,
    "explanation": "Контекст передаёт ссылку; реактивность зависит от того, что вы в него кладёте, — объект `$state` или экземпляр класса (либо устаревший стор) естественным образом обновляет потомков.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Что проверяет `hasContext(key)`?",
    "options": [
      "Есть ли какое-либо значение в localStorage",
      "Содержит ли наследуемый контекст текущего компонента этот ключ",
      "Есть ли элемент в DOM",
      "Является ли стор записываемым"
    ],
    "correctIndex": 1,
    "explanation": "`hasContext` позволяет аккуратно обнаруживать необязательных провайдеров, чтобы потомки могли вернуться к значениям по умолчанию, когда ни один предок не задал ключ.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Какие компоненты могут получить доступ к значению, заданному `setContext` в родителе?",
    "options": [
      "Только прямые дочерние",
      "Соседи предка",
      "Все потомки (дети, внуки, …) во время их инициализации",
      "Сам родитель после установки"
    ],
    "correctIndex": 2,
    "explanation": "Наследование идёт строго вниз: всё поддерево под провайдером может получить значение, а предки и соседи — нет.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Каково типичное применение контекста помимо темы?",
    "options": [
      "Только таблица маршрутизации",
      "Имена классов CSS-in-JS",
      "Серверные сессии",
      "Предоставление API-клиента, состояния формы или данных шага мастера целому поддереву"
    ],
    "correctIndex": 3,
    "explanation": "Любая окружающая возможность, общая для поддерева, — клиенты, навигация, состояние многошаговой формы, — подходит для контекста лучше, чем проброс пропсов через промежуточные компоненты.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Почему изменение простого объекта, хранящегося в контексте, само по себе не реактивно?",
    "options": [
      "Контекст — это лишь передача; без обёртки в `$state`/стор чтения не отслеживают изменения",
      "Контекст замораживает значения",
      "Потомки копируют значения по значению",
      "Значения контекста — только строки"
    ],
    "correctIndex": 0,
    "explanation": "Значения контекста в виде простых объектов — статические ссылки; оберните состояние в `$state` (или стор) перед установкой контекста, если потомки должны реагировать.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "reactivity"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Чем контекст отличается от синглтон-экспорта на уровне модуля?",
    "options": [
      "Они идентичны",
      "Контекст имеет область действия на дерево или экземпляр компонентов (безопасен для нескольких экземпляров и изолирован при SSR), а экспорт модуля общий для всего процесса",
      "Контекст работает только на сервере",
      "Экспорты модуля не могут хранить функции"
    ],
    "correctIndex": 1,
    "explanation": "Именно область действия на дерево и важна: два монтирования (или два SSR-запроса) получают собственные значения контекста, в отличие от общего состояния модуля.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "server-side-rendering"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Что такое «руны» в Svelte 5 на самом деле?",
    "options": [
      "CSS-классы, добавляемые компилятором",
      "HTML-атрибуты",
      "Распознаваемые компилятором функции (`$state`, `$props`, `$derived`, `$effect`, …), включающие реактивность в коде",
      "Плагины сборки"
    ],
    "correctIndex": 2,
    "explanation": "Руны — это не столько API библиотеки времени выполнения, сколько магия компилятора: компилятор распознаёт вызовы с префиксом `$` и перестраивает их в сигналы и эффекты.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Нужно ли импортировать руны?",
    "options": [
      "Да — `import { $state } from 'svelte'`",
      "Импортировать нужно только `$effect`",
      "Через импорт плагина Vite",
      "Нет — это распознаваемые компилятором глобальные объекты в файлах `.svelte`/`.svelte.ts`"
    ],
    "correctIndex": 3,
    "explanation": "Руны распознаются синтаксически компилятором Svelte в файлах с поддержкой рун; ничего не импортируется, чтобы использовать `$state` и ему подобные.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "В каких файлах распознаются руны?",
    "options": [
      "Файлы `.svelte` и модули `.svelte.js`/`.svelte.ts`",
      "Любой файл `.js` автоматически",
      "Только файлы `.ts`",
      "Внутри блоков `<style>`"
    ],
    "correctIndex": 0,
    "explanation": "Компилятор обрабатывает компоненты `.svelte` и рун-модули (`.svelte.*`) особым образом; в обычном `.js` магии `$state` нет.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "components"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Что произойдёт, если использовать `$state` в обычном файле `.ts` (не `.svelte.ts`)?",
    "options": [
      "Работает точно так же",
      "Он рассматривается как обычный идентификатор или ошибка — без подключения реактивности",
      "Сборщик преобразует его автоматически",
      "Он становится CSS-переменной"
    ],
    "correctIndex": 1,
    "explanation": "Распознавание рун зависит от типа файла: общие для компонентов помощники, которым нужен `$state`, должны находиться в модулях `.svelte.ts`.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "svelte-typescript"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Какая пара рун наиболее прямо заменяет устаревшую ручную схему «пропсы вниз, события вверх»?",
    "options": [
      "`$state` + `$effect`",
      "`$derived` + `$inspect`",
      "`$props` (вкл. `$bindable`) + пропсы-колбэки",
      "`$effect.root` + `untrack`"
    ],
    "correctIndex": 2,
    "explanation": "`$props` принимает входные данные (при желании связуемые), а пропсы-колбэки передают данные вверх — это задокументированная основа потока данных в рунах.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "props"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Для чего используется `$inspect`?",
    "options": [
      "Продакшен-телеметрия",
      "Проверка типов",
      "Запросы к DOM",
      "Глубокое журналирование реактивных значений во время разработки (как реактивный `console.log`)"
    ],
    "correctIndex": 3,
    "explanation": "`$inspect(value)` записывает в журнал (глубоко реактивное) значение при каждом его изменении — отладочная руна, удаляемая из продакшен-сборок.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "devtools"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Почему руны называют «магией компилятора», а не библиотекой?",
    "options": [
      "Они реализованы путём преобразования ваших вызовов `$` в связку сигналов и эффектов во время компиляции",
      "Они используют расширения браузера",
      "Они написаны на WebAssembly",
      "Они требуют плагин Babel"
    ],
    "correctIndex": 0,
    "explanation": "Компилятор переписывает вызовы рун в реактивные примитивы, поэтому руны работают только в файлах, которые он обрабатывает как модули Svelte или рун.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Может ли компонент смешивать руны и устаревшую реактивность `$:`?",
    "options": [
      "Да, свободно в одном компоненте",
      "Нет — компонент находится либо в режиме рун, либо в устаревшем режиме (использование рун переключает его)",
      "Только если избегать `$props`",
      "Только в маршрутах SvelteKit"
    ],
    "correctIndex": 1,
    "explanation": "Режим задаётся для каждого компонента: использование любой руны переводит компонент в семантику рун, где обычный `let` не реактивен и `$:` не является моделью.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactive-statements"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Что даёт `$effect.root(...)`?",
    "options": [
      "Серверную точку входа",
      "Корневой CSS-класс",
      "Область действия эффектов, пригодную вне компонентов (например, в классе или модуле `.svelte.ts`), с ручным освобождением",
      "Защитник маршрута"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.root` создаёт отсоединённый реактивный корень, чтобы эффекты могли работать в модулях и классах, и возвращает функцию очистки, которую владелец должен вызвать.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Какое утверждение о рунах и SSR верно?",
    "options": [
      "Руны только для клиента; SSR-компоненты не могут их использовать",
      "SSR отключает `$derived`",
      "Рунам для компиляции нужна гидратация",
      "Руны работают при SSR; серверный рендеринг использует те же реактивные объявления, но эффекты срабатывают иначе"
    ],
    "correctIndex": 3,
    "explanation": "Режим рун — текущая модель и для серверного, и для клиентского рендеринга; просто эффекты во время SSR работают не так, как при монтировании.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "Что возвращает `$state` для аргумента-объекта?",
    "options": [
      "Глубоко реактивный прокси, оборачивающий его (простые объекты, массивы и экземпляры классов проксируются)",
      "Тот же объект без изменений",
      "Замороженную копию",
      "Стор"
    ],
    "correctIndex": 0,
    "explanation": "`$state(obj)` проксирует объекты, поэтому вложенные чтения и записи отслеживаются и уведомляют, а примитивы становятся переменными на основе сигналов.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "Когда `$state.raw` предпочтительнее `$state` для массива?",
    "options": [
      "Никогда — `.raw` устарел",
      "Когда глубокое отслеживание изменений не нужно и обновления должно вызывать только переприсваивание (например, для больших или внешних данных)",
      "Для всех массивов по умолчанию",
      "Только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "`$state.raw` делает реактивным только переприсваивание, избегая накладных расходов прокси для значений, которые воспринимаются как неизменяемые или управляются в другом месте.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Что создаёт `$state.snapshot(proxy)`?",
    "options": [
      "Живое представление прокси",
      "Стор",
      "Обычную глубокую копию текущих значений без прокси, отвязанную от реактивности",
      "Прототип класса объекта"
    ],
    "correctIndex": 2,
    "explanation": "Снимок снимает прокси и превращает данные в обычные — это необходимо перед отправкой состояния в API, хранилище или на границы в стиле `structuredClone`.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Как `$state` обрабатывает экземпляр класса с методами?",
    "options": [
      "Методы становятся непригодными",
      "Экземпляры преобразуются в простые объекты",
      "Реактивны только статические поля",
      "Собственные перечисляемые свойства становятся реактивными; методы продолжают работать и могут читать и записывать отслеживаемые поля"
    ],
    "correctIndex": 3,
    "explanation": "Проксированные экземпляры классов сохраняют свой прототип и методы, а доступ к полям отслеживается, что позволяет использовать реактивные классы напрямую как состояние компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "Какой правильный шаблон для общего `$state` между компонентами?",
    "options": [
      "Объявить `$state` в модуле `.svelte.ts` (часто экспортируемый из экземпляра класса) и импортировать его",
      "Экспортировать `let` из файла компонента",
      "Использовать глобальные переменные `window`",
      "Копировать значения через пропсы при каждом рендере"
    ],
    "correctIndex": 0,
    "explanation": "Реактивные модули — это синглтон эпохи рун: импорт одной и той же привязки `$state` везде разделяет один реактивный источник.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "context"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "Уведомляет ли зависимые элементы переприсваивание примитива `$state` на равное значение?",
    "options": [
      "Всегда",
      "Нет — записи того же значения пропускаются (безопасное равенство)",
      "Только на клиенте",
      "Только для чисел"
    ],
    "correctIndex": 1,
    "explanation": "Как и со сторами, запись равного примитива не помечает зависимые элементы как изменённые, что предотвращает бесполезные повторные запуски эффектов.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "Что происходит с вложенными прокси `$state` внутри `structuredClone`?",
    "options": [
      "Они нормально клонируются как прокси",
      "`structuredClone` автоматически их разворачивает",
      "Прокси нельзя клонировать — сначала сделайте снимок через `$state.snapshot`",
      "Ошибка возникает только в режиме разработки"
    ],
    "correctIndex": 2,
    "explanation": "Нативное клонирование и сериализация не справляются с прокси, отсюда явный шаг со снимком перед клонированием через structuredClone, записью JSON в хранилище или postMessage.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "Как инициализировать `$state` из пропса, чтобы локальные изменения не конфликтовали с обновлениями пропса?",
    "options": [
      "`let local = $state(prop)`, затем больше не обращаться к пропсу — значение фиксируется один раз, и последующие изменения пропса не синхронизируются",
      "Использовать `$effect`, чтобы копировать каждое изменение пропса в локальное состояние",
      "Вместо этого объявить пропс `$bindable`",
      "Обернуть пропс в `$derived` для зеркала только для чтения; локальные редактируемые копии требуют явной логики синхронизации"
    ],
    "correctIndex": 3,
    "explanation": "`$state(prop)` захватывает только начальное значение. Редактируемые зеркала — антипаттерн, если вы намеренно не синхронизируете (через эффект) или не делаете пропс связуемым; зеркала только для чтения должны быть `$derived`.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "props"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "Что даёт `let items = $state([])`, чего не даёт обычный `let items = []`?",
    "options": [
      "`items.push(...)` в обработчиках разметки реактивно добавляет строки, потому что массив проксирован",
      "Автосортировку",
      "Сохранение в JSON",
      "Серверный рендеринг"
    ],
    "correctIndex": 0,
    "explanation": "Проксированный массив отслеживает чтения длины и индексов, поэтому push/splice обновляют `{#each}` и производные значения без переприсваивания.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "Когда `$state` на поле класса — правильный выбор?",
    "options": [
      "Никогда — поля не могут быть реактивными",
      "Когда моделируется переиспользуемый реактивный объект (таймер, корзина, игрок), разделяемый компонентами через свой экземпляр",
      "Только для примитивов",
      "Только во время SSR"
    ],
    "correctIndex": 1,
    "explanation": "Реактивные классы инкапсулируют состояние и поведение в модулях `.svelte.ts`; компоненты хранят экземпляр, а чтения в шаблоне остаются отслеживаемыми.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Какой набор зависимостей отслеживает выражение `$derived`?",
    "options": [
      "Только переменные, объявленные через `$state`",
      "Переменные, перечисленные в аргументе-массиве",
      "Каждое реактивное значение, синхронно прочитанное при его вычислении (пропсы/состояние/другие производные значения)",
      "Все пропсы всегда"
    ],
    "correctIndex": 2,
    "explanation": "Отслеживание динамическое: любые сигналы, прочитанные во время вычисления производного значения, становятся его зависимостями до следующего пересчёта.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "Может ли `$derived` зависеть от другого `$derived` (цепочка)?",
    "options": [
      "Нет — только источники `$state`",
      "Только на два уровня в глубину",
      "Только через `$effect`",
      "Да — производные образуют цепочки/графы, лениво пересчитывая нижележащие значения"
    ],
    "correctIndex": 3,
    "explanation": "Производное от производного — обычное использование графа сигналов: изменение корня помечает цепочку устаревшей, а чтения подтягивают через неё свежие значения.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "Что добавляет `$derived.by(fn)` по сравнению с `$derived(expr)`?",
    "options": [
      "Тело функции для вычислений из нескольких операторов/циклов с той же ленивой/кэширующей семантикой",
      "Ничего",
      "Автоматическое выполнение `$effect`",
      "Двустороннее связывание"
    ],
    "correctIndex": 0,
    "explanation": "`$derived.by` существует для вычислений, которым нужны операторы (накопление, ветвление), а не одно выражение.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Можно ли записывать (переприсваивать) значение `$derived`?",
    "options": [
      "Да, как `$state`",
      "Нет — производные являются вычисляемыми значениями только для чтения; вместо этого присваивайте базовое состояние",
      "Только с `$bindable`",
      "Только в эффектах"
    ],
    "correctIndex": 1,
    "explanation": "Производные — чистые проекции: запись в них противоречила бы их пересчёту, поэтому компилятор/среда выполнения считают их доступными только для чтения.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "Когда производное значение пересчитывается, если после изменения зависимости его никто не читает?",
    "options": [
      "Немедленно, всегда",
      "На следующем кадре анимации в любом случае",
      "Только когда его прочитают (или когда он понадобится зависящему от него эффекту) — в этом и смысл ленивости",
      "Только при размонтировании"
    ],
    "correctIndex": 2,
    "explanation": "Вычисление по запросу означает, что непрочитанные производные ничего не стоят после инвалидации; они пересчитываются по требованию.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "Что сломается, если колбэк `$derived.by` записывает в тот самый `$state`, который читает?",
    "options": [
      "Ничего — записи игнорируются",
      "TypeScript запрещает любые записи в производные",
      "Он становится `$state.raw`",
      "Может возникнуть цикл: запись помечает производное/эффект устаревшим, он пересчитывается и снова пишет"
    ],
    "correctIndex": 3,
    "explanation": "Производные должны быть чистыми функциями своих входных данных; записи с побочными эффектами создают петли обратной связи (компилятор может предупреждать или выдавать ошибку при записи в состояние).",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "Как `untrack` меняет зависимости производного значения?",
    "options": [
      "Чтения внутри `untrack(...)` не записываются как зависимости этого производного",
      "Он добавляет все чтения как зависимости",
      "Он отключает производное",
      "Он заставляет производное вычисляться немедленно"
    ],
    "correctIndex": 0,
    "explanation": "Обёртывание чтения в `untrack` позволяет производному подсмотреть значение (начальное/по умолчанию), не подписываясь на его будущие изменения.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Что такое проблема «ромбовидной зависимости» в графах производных и как сигналы избегают глитчей?",
    "options": [
      "Ромбы — это фигуры CSS",
      "Два пути к одному значению вызывают несогласованные промежуточные чтения; графы сигналов распространяются в топологическом порядке, избегая состояний-глитчей",
      "Они вызывают только дублирование узлов DOM",
      "Сигналы не могут образовывать ромбы"
    ],
    "correctIndex": 1,
    "explanation": "Когда одно значение питает два промежуточных, а оба питают итоговое, наивные системы с проталкиванием могут показать смешанные старые и новые значения; сигналы Svelte, работающие по схеме проталкивания-вытягивания, согласованно стабилизируются до запуска эффектов.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "Должны ли колбэки `$derived` быть синхронными?",
    "options": [
      "Нет — они могут использовать await",
      "Только с `.by`",
      "Да — производные являются синхронными вычислениями; асинхронная работа относится к эффектам или состоянию промиса",
      "Только на клиенте"
    ],
    "correctIndex": 2,
    "explanation": "Производное возвращает значение сразу; асинхронным результатам нужен эффект, записывающий `$state` (или блок await), а не асинхронное производное.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "Что означает кэширование для производного, прочитанного дважды за один тик?",
    "options": [
      "Оно пересчитывается дважды",
      "При втором чтении возвращается `undefined`",
      "Кэширование применяется только к пропсам",
      "Второе чтение возвращает мемоизированный результат, вычисленный при первом"
    ],
    "correctIndex": 3,
    "explanation": "Мемоизация в пределах цикла устаревания означает, что одно вычисление обслуживает всех читателей, пока зависимость действительно не изменится.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "Когда `$effect` впервые запускается в смонтированном компоненте?",
    "options": [
      "После монтирования, когда завершится начальная настройка DOM/эффектов (не во время первого рендера)",
      "Во время SSR",
      "Никогда автоматически",
      "Только после первого клика"
    ],
    "correctIndex": 0,
    "explanation": "`$effect` запускается после монтирования компонента на клиенте; на сервере эффекты не выполняются, поэтому работа, зависящая от браузера, должна находиться там или в действиях.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "Что делает возврат функции из `$effect`?",
    "options": [
      "Возвращает значение эффекта",
      "Регистрирует очистку, выполняемую перед следующим запуском эффекта и при размонтировании",
      "Делает эффект асинхронным",
      "Отписывает компонент"
    ],
    "correctIndex": 1,
    "explanation": "Возвращённая функция — это очистка: она выполняется между повторными запусками и при уничтожении, поэтому интервалы/слушатели/подписки каждого запуска можно освободить.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "Чем `$effect.pre` отличается от обычного `$effect`?",
    "options": [
      "`.pre` выполняется на сервере",
      "`.pre` только для пропсов",
      "`.pre` выполняется до обновления DOM (синхронно с изменением состояния), а обычный `$effect` — после обновления DOM",
      "Обычный `$effect` никогда не выполняется"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.pre` выполняется до сброса DOM, для измерения/логирования состояния до обновления; обычные эффекты видят мир после обновления.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "Что сообщает `$effect.tracking()`?",
    "options": [
      "Сколько существует эффектов",
      "Узел DOM компонента",
      "Включено ли отслеживание глобально навсегда",
      "Находится ли код сейчас внутри отслеживаемой области (эффект/производное/контекст SSR-рендера)"
    ],
    "correctIndex": 3,
    "explanation": "Он отвечает на вопрос «отслеживают ли меня прямо сейчас?» — используется, чтобы решить, вызывать ли `untrack` или подписываться условно в коде библиотеки.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "Почему эффектам следует избегать записи в состояние, которое они также читают?",
    "options": [
      "Это создаёт неконтролируемые циклы (чтение → запись → устаревание → повторный запуск → запись …), если их не ограничить проверкой равенства или условиями",
      "Они вообще не могут записывать состояние",
      "Компилятор делает эффекты доступными только для чтения",
      "Записи молча отбрасываются"
    ],
    "correctIndex": 0,
    "explanation": "Самозапускающиеся эффекты — классический баг с циклом; защититесь условием, оберните чтение на стороне записи в `untrack` или перенесите логику в `$derived`/обработчики.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "Для чего нужен `$effect.root(fn)` вне компонентов?",
    "options": [
      "Чтобы отрендерить корневой маршрут",
      "Чтобы создать автономную реактивную область, эффекты которой работают, пока не вызвана возвращённая функция очистки",
      "Чтобы заменить `onMount` в компонентах",
      "Чтобы гидрировать HTML, отрендеренный SSR"
    ],
    "correctIndex": 1,
    "explanation": "Код модулей или классов, которому нужны эффекты (синхронизация стора, наблюдение за состоянием), оборачивает их в корень и сам отвечает за их освобождение.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "runes"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "Как определяются зависимости `$effect`?",
    "options": [
      "Аргументом-массивом зависимостей",
      "Каждым `$state` в компоненте",
      "Динамически: сигналы, синхронно прочитанные во время выполнения эффекта",
      "Только пропсами"
    ],
    "correctIndex": 2,
    "explanation": "Как и производные, эффекты отслеживают чтения, сделанные при каждом запуске, — условные чтения подписываются условно, массив не нужен.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "Чего добивается `untrack(() => someState)` внутри эффекта?",
    "options": [
      "Отписывает эффект от всего",
      "Приостанавливает компонент",
      "Удаляет состояние",
      "Читает текущее значение, не заставляя будущие изменения перезапускать этот эффект"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` подглядывает: эффект может использовать последнее значение во время выполнения, не засчитывая его в свои триггеры.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Когда `$effect` — неподходящий инструмент, а `$derived` — подходящий?",
    "options": [
      "Для любого вычисления значения из состояния (чистое преобразование)",
      "Для вызовов fetch",
      "Для измерений DOM после отрисовки",
      "Для логирования"
    ],
    "correctIndex": 0,
    "explanation": "Эффекты предназначены для побочных эффектов (внешняя синхронизация, логирование, подписки); вычисление значения — задача `$derived`; использование эффектов для копирования состояния провоцирует циклы и лишние проходы.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "derived-runes"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "Что происходит с подписками `$effect`, когда его компонент размонтируется?",
    "options": [
      "Они сохраняются до перезагрузки страницы",
      "Функции очистки выполняются, а эффект автоматически освобождается",
      "Эффекты становятся глобальными",
      "Освобождаются только эффекты `.pre`"
    ],
    "correctIndex": 1,
    "explanation": "Эффекты, принадлежащие компоненту, ограничены временем жизни компонента: при размонтировании выполняются их очистки и прекращаются повторные запуски.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "Что гарантирует `onMount` в отношении времени выполнения?",
    "options": [
      "Он выполняется во время SSR до рендера",
      "Он выполняется до вычисления пропсов",
      "Колбэк выполняется после первого рендера компонента в DOM (только на клиенте)",
      "Он выполняется при каждом обновлении"
    ],
    "correctIndex": 2,
    "explanation": "`onMount` срабатывает один раз после первоначальной вставки DOM на клиенте, поэтому там безопасно использовать измерения DOM, фокус и API браузера (но не на сервере).",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Что может возвращать `onMount`?",
    "options": [
      "Промис, блокирующий рендер",
      "Новые пропсы",
      "Ничего — возвраты игнорируются",
      "Функцию очистки, выполняемую при размонтировании"
    ],
    "correctIndex": 3,
    "explanation": "Возврат функции из `onMount` регистрирует очистку, выполняемую при размонтировании компонента, — устаревший эквивалент очистки `$effect`.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "Что делает `onDestroy` в Svelte 5?",
    "options": [
      "Он выполняется при размонтировании компонента, в том числе в компонентах старого образца",
      "Это рекомендуемое место для новой очистки (предпочтительнее возврат из `$effect`)",
      "Он выполняется при каждом обновлении",
      "Он предотвращает размонтирование"
    ],
    "correctIndex": 0,
    "explanation": "`onDestroy` по-прежнему работает для очистки; современный код на runes обычно возвращает очистку из `$effect`, который также обрабатывает повторные запуски между обновлениями.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "Когда `beforeUpdate`/`afterUpdate` (устаревшие) выполняются относительно изменений DOM?",
    "options": [
      "Только при монтировании",
      "`beforeUpdate` непосредственно перед обновлением DOM, `afterUpdate` сразу после — оба при каждом реактивном обновлении",
      "До компиляции",
      "Только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Устаревшие хуки обновления обрамляют фазу обновления DOM при каждом изменении; в режиме runes эти задачи решают `$effect.pre`/`$effect` с более тонкой гранулярностью.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Почему регистрация контекста/жизненного цикла должна происходить во время инициализации компонента, а не в `onMount`?",
    "options": [
      "Функции нельзя вызвать позже",
      "Компилятор их удаляет",
      "Колбэки `onMount` выполняются после закрытия регистрации фазы инициализации (хуки/контекст)",
      "Они выполнялись бы на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Регистрация хуков и контекста привязана к инициализирующемуся компоненту; к моменту монтирования это окно закрыто, поэтому вызовы `getContext`/`setContext`/`onMount` должны находиться на верхнем уровне скрипта экземпляра.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "context"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "Что пришло на замену большинству шаблонов `onMount` + очистка в эпоху runes?",
    "options": [
      "Всегда `onDestroy`",
      "`beforeUpdate`",
      "Подписка на стор",
      "`$effect`, возвращающий функцию очистки"
    ],
    "correctIndex": 3,
    "explanation": "`$effect` покрывает настройку при монтировании (он выполняется после монтирования) и очистку при повторных запусках, заменяя обычную пару «настройка при монтировании/очистка».",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "Выполняется ли `onMount` во время рендеринга на сервере?",
    "options": [
      "Нет — SSR рендерит разметку без монтирования; хуки монтирования работают только на клиенте",
      "Да, до отправки HTML",
      "Только для островов",
      "Только при гидратации"
    ],
    "correctIndex": 0,
    "explanation": "SSR создаёт строки HTML без жизненного цикла DOM, поэтому браузерную работу в `onMount` (и `$effect`) нужно ограничивать фазой клиента/гидратации.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "server-side-rendering"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "Какая гарантия порядка существует между колбэками `onMount` родителя и потомка?",
    "options": [
      "Сначала родитель, затем потомки",
      "Потомки монтируются (и их `onMount` выполняется) раньше, чем у родителя",
      "Случайный порядок",
      "Выполняется только у корня"
    ],
    "correctIndex": 1,
    "explanation": "Монтирование завершается снизу вверх: самые глубокие потомки завершаются первыми, затем предки, — поэтому `onMount` родителя видит полностью смонтированное поддерево.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "component-composition"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "Что должен делать компонент, выполняющий fetch в `onMount`, в отношении гонок при размонтировании?",
    "options": [
      "Ничего — запросы отменяются автоматически",
      "Повторно запрашивать при размонтировании",
      "Игнорировать/отслеживать результаты после размонтирования (AbortController или флаг смонтированности), чтобы не записывать в мёртвое состояние",
      "Блокировать размонтирование до завершения запроса"
    ],
    "correctIndex": 2,
    "explanation": "Размонтирование не отменяет промисы; защита от устаревших завершений предотвращает обновление уничтоженных компонентов и лишнюю работу.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "Как тик/`await tick()` связан с жизненным циклом?",
    "options": [
      "Он ждёт одну секунду",
      "Он принудительно перемонтирует",
      "Он выполняется только на сервере",
      "Он ждёт сброса отложенных обновлений состояния/DOM (микрозадача), что полезно после изменения состояния перед измерением DOM"
    ],
    "correctIndex": 3,
    "explanation": "`tick()` из `svelte` разрешается после запланированных эффектов и обновлений DOM, связывая императивный код, которому нужно увидеть раскладку после обновления.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "Что такое действие Svelte (`use:`)?",
    "options": [
      "Функция, вызываемая с элементом (и параметрами) при монтировании элемента, для императивного поведения DOM",
      "Действие Redux",
      "Сокращение CSS-анимации",
      "Обработчик маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Действия — это аварийный выход для работы с жизненным циклом элемента, нужный библиотекам: `use:tooltip` вызывает вашу функцию с узлом, а возвращаемые хуки `update`/`destroy` поддерживают его в актуальном состоянии.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "Что может вернуть действие?",
    "options": [
      "Только функцию очистки",
      "Объект с необязательными методами `update(newParam)` и `destroy()`",
      "Компонент",
      "Промис, который блокирует монтирование"
    ],
    "correctIndex": 1,
    "explanation": "`update` выполняется при изменении параметра; `destroy` выполняется при размонтировании — вместе они дают действиям полный реактивный жизненный цикл.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "Когда запускается `destroy` действия?",
    "options": [
      "При каждом изменении параметра",
      "Во время компиляции",
      "Когда элемент удалён или размонтирован",
      "Никогда — действия приводят к утечке слушателей"
    ],
    "correctIndex": 2,
    "explanation": "Симметрия очистки — это контракт действия: всё, что установила настройка (слушатели, наблюдатели, сторонние виджеты), `destroy` освобождает при удалении элемента.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "Как действие получает изменяющиеся параметры?",
    "options": [
      "Повторным вызовом действия на элементе",
      "Только через `bind:`",
      "Параметры захватываются один раз навсегда",
      "Среда выполнения вызывает возвращённый `update` с новым значением параметра"
    ],
    "correctIndex": 3,
    "explanation": "`use:tip={text}` повторно вызывает `update` при изменении `text`, поэтому долгоживущие императивные настройки остаются синхронизированными без повторного монтирования.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "Почему обнаружение клика снаружи стоит обернуть в действие, а не в `$effect`?",
    "options": [
      "Действие напрямую владеет жизненным циклом элемента (настройка/обновление/уничтожение на каждый узел) без обвязки на уровне компонента",
      "Эффекты не могут добавлять слушателей",
      "Действия выполняются на сервере",
      "Эффекты устарели"
    ],
    "correctIndex": 0,
    "explanation": "Внешнее поведение в пределах элемента (клик снаружи, наблюдатели, сторонние виджеты) точно ложится на жизненный цикл действия.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "events"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "Какой первый аргумент получает функция действия?",
    "options": [
      "Экземпляр компонента",
      "Элемент DOM, к которому она прикреплена",
      "Объект события",
      "Значение её параметра"
    ],
    "correctIndex": 1,
    "explanation": "`function tip(node, param) {...}` — узел идёт первым, значение выражения `use:` вторым.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Может ли один элемент использовать несколько действий?",
    "options": [
      "Нет — только один `use:` на элемент",
      "Только через спред",
      "Да — `use:a use:b` применяет каждое независимо",
      "Только на компонентах"
    ],
    "correctIndex": 2,
    "explanation": "Действия компонуются на каждый элемент как независимые поведения; каждое получает собственный жизненный цикл update/destroy.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "component-composition"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Что действия дают вам такого, чего `$effect` + `bind:this` не дают так чисто?",
    "options": [
      "Серверный рендеринг",
      "Доступ к приватному состоянию",
      "Область видимости CSS",
      "Переиспользуемость на каждый элемент с обновлением параметров и гарантированной очисткой для каждого элемента без необходимости выставлять узел через каждый компонент"
    ],
    "correctIndex": 3,
    "explanation": "Упаковка поведения узла в переиспользуемую единицу с параметрами и хуками жизненного цикла — это и есть абстракция действия над ручной связкой bind:this+effect.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "bindings"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "Выполняются ли действия при SSR?",
    "options": [
      "Нет — действия являются клиентскими эффектами DOM; SSR рендерит без них",
      "Да — разметка зависит от них",
      "Выполняется только `destroy`",
      "Только в макетах SvelteKit"
    ],
    "correctIndex": 0,
    "explanation": "На сервере нет DOM, поэтому настройка действия пропускается при SSR и выполняется после монтирования на клиенте.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "server-side-rendering"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "Что должно делать действие, если его параметр равен `undefined` или отключён?",
    "options": [
      "Выбросить исключение",
      "Мягко ничего не делать (и убирать свои эффекты в `update`), чтобы вызывающий код мог переключать его декларативно",
      "Всё равно монтироваться",
      "Рендерить запасную разметку"
    ],
    "correctIndex": 1,
    "explanation": "Переключаемые действия проверяют свой параметр при настройке/обновлении и снимают свои эффекты, когда отключены, — идиома декларативного use:.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "Что делает `transition:fade` с элементом в блоке `{#if}`?",
    "options": [
      "Навсегда скрывает его с opacity 0",
      "Применяет только CSS-анимации",
      "Плавно проявляет при монтировании и скрывает при удалении, оставляя его в DOM во время выхода",
      "Полностью пропускает рендеринг"
    ],
    "correctIndex": 2,
    "explanation": "Переходы создают вступление при вставке и выход при удалении; выход откладывает фактическое удаление из DOM до завершения перехода.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "Какие параметры могут принимать встроенные переходы, такие как `fade`/`fly`/`scale`?",
    "options": [
      "Только `duration`",
      "Имена CSS-классов",
      "Только смещения в пикселях",
      "Опции, такие как `duration`, `delay` и сглаживание, — специфичные для направления, например `x`/`y` для fly"
    ],
    "correctIndex": 3,
    "explanation": "Функции перехода получают объект опций; `fly` добавляет `x`/`y`, `scale` — начальный и конечный масштаб, и все разделяют duration/delay/easing.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "Что ограничивает модификатор `|local` у перехода?",
    "options": [
      "Он ограничивает переход блоком, который напрямую владеет элементом (не всплывает к блокам-предкам)",
      "Он отключает выходы",
      "Он делает его только серверным",
      "Он уменьшает длительность"
    ],
    "correctIndex": 0,
    "explanation": "`|local` не даёт переходу проигрываться, когда вставку или удаление вызывает блок-предок (а не его собственный), что даёт тонкий контроль во вложенных списках.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "Как пользовательская функция перехода передаёт стили?",
    "options": [
      "Она должна напрямую манипулировать DOM",
      "Она возвращает `{ duration, css: t => ... }` (и при желании `tick`), вычисляемые по прогрессу `t`",
      "Только через CSS-классы",
      "Она возвращает HTML"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательские переходы возвращают `duration` плюс интерполятор css(t) (t: 0→1) и, при желании, `tick` для работы вне CSS — тот же протокол, что используют встроенные переходы.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "В чём разница между `in:`/`out:` и `transition:`?",
    "options": [
      "Они одинаковы",
      "`transition:` работает только с CSS",
      "`in:` проигрывается только при вставке, `out:` только при удалении, `transition:` в обоих направлениях с обратным воспроизведением",
      "`in:`/`out:` устарели"
    ],
    "correctIndex": 2,
    "explanation": "Направленные директивы позволяют сделать вход и выход разными (панель, въезжающая сбоку, быстрый уход), а `transition:` переиспользует одно определение в обе стороны.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "Что делает `delay` в опции перехода?",
    "options": [
      "Откладывает навигацию",
      "Добавляет серверную задержку",
      "Автоматически каскадирует элементы списка с ключами (с вычисляемыми задержками для каждого элемента)",
      "Откладывает начало перехода на столько миллисекунд после начала вставки или удаления"
    ],
    "correctIndex": 3,
    "explanation": "Задержка сдвигает временную шкалу анимации; каскад в списке достигается вычислением задержек для каждого элемента (например, `delay: i * 50`) в аргументах директивы.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "loops"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Как переходы сочетаются с `prefers-reduced-motion`?",
    "options": [
      "Следует предусматривать защиту через медиазапросы или настройки и избегать вестибулярных триггеров, таких как длинные перемещения fly",
      "Svelte автоматически отключает их для всех пользователей",
      "Переходы выбрасывают исключение при уменьшенном движении",
      "Уменьшенное движение влияет только на CSS-файлы"
    ],
    "correctIndex": 0,
    "explanation": "Фреймворк проигрывает переходы как задано; уважение к reduced-motion — ответственность приложения (более короткие или мягкие либо мгновенные замены).",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "accessibility"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "Что произойдёт, если элемент, уходящий с переходом, вставить заново до завершения?",
    "options": [
      "Он уничтожается в любом случае",
      "Переход разворачивается или продолжается с текущего прогресса там, где это поддерживается",
      "Остаётся дублирующий элемент",
      "Возникает ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Двунаправленные переходы обратимы на лету, поэтому быстрое переключение условия анимируется плавно, а не резко.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "Что получает функция `css` в пользовательском переходе?",
    "options": [
      "Сырые значения в пикселях",
      "Полный объект события",
      "Нормализованный прогресс `t` (и инвертированный `u = 1 - t`) для интерполяции стилей",
      "Только элемент"
    ],
    "correctIndex": 2,
    "explanation": "`css: (t, u) => ...` отображает прогресс в декларативные стили; `tick` обрабатывает императивную покадровую работу, когда интерполяции CSS недостаточно.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "Почему встроенные переходы предпочтительнее самодельных таймеров прозрачности?",
    "options": [
      "Только потому, что их короче писать",
      "Таймеры запрещены",
      "Встроенные выполняются на сервере",
      "Они интегрируются с жизненными циклами блоков (выход откладывает удаление), обратимым воспроизведением и сглаживанием без ручного учёта DOM"
    ],
    "correctIndex": 3,
    "explanation": "Среда выполнения управляет временем вставки и удаления, поэтому переходы корректно сочетаются с выходами `{#if}`/`{#each}`, а элемент не исчезает посреди анимации.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "Что делает директива `animate:` (например, `animate:flip`)?",
    "options": [
      "Анимирует положение элемента при изменении его порядка по ключу в `{#each}` (техника FLIP)",
      "Проигрывает CSS-анимацию ключевых кадров",
      "Анимирует навигацию по страницам",
      "Запускает таймер"
    ],
    "correctIndex": 0,
    "explanation": "`animate:flip` измеряет позиции до и после переупорядочивания и преобразует через дельту, обеспечивая плавное переупорядочивание списка без ручных вычислений макета.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Почему `animate:` требует блок each с ключами?",
    "options": [
      "Не требует",
      "Ему нужна стабильная идентичность, чтобы знать, какой элемент куда переместился",
      "Ключи — это CSS-селекторы",
      "Только для сортировки"
    ],
    "correctIndex": 1,
    "explanation": "Сопоставление FLIP идёт по ключу: без идентичности среда выполнения не отличит перемещённую строку от обновлённой.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "Какие опции принимает `flip`?",
    "options": [
      "Смещения `x` и `y`",
      "Только CSS-классы",
      "`duration`, `delay`, `easing` (как у переходов)",
      "Имя ключевого кадра"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательские функции flip следуют протоколу перехода: `{ duration, css }` со сглаживанием и задержкой, применяемые к дельте позиции.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "Что такое FLIP в терминологии анимации?",
    "options": [
      "Протокол быстрой линейной интерполяции",
      "CSS-препроцессор",
      "Покадровая инверсия макета",
      "Первый, последний, инвертировать, воспроизвести — записать позиции, применить обратное преобразование, затем анимировать к исходному состоянию"
    ],
    "correctIndex": 3,
    "explanation": "FLIP сохраняет макет дешёвым: перейти к итоговому макету, инвертировать преобразованием, затем свести преобразование к нулю — плавное переупорядочивание, дружественное к GPU.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "Чем `animate:` отличается от `transition:`?",
    "options": [
      "`animate:` реагирует на изменения положения или порядка существующих элементов; `transition:` обрабатывает вставку и удаление",
      "Это синонимы",
      "`animate:` работает только с CSS",
      "`transition:` работает при переупорядочивании"
    ],
    "correctIndex": 0,
    "explanation": "Две разные оси анимации: входы и выходы жизненного цикла против пространственного перестроения постоянных элементов.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Может ли пользовательская функция анимации использовать сглаживание?",
    "options": [
      "Нет",
      "Да — верните `{ duration, css }`, где css получает сглаженный прогресс",
      "Сглаживание есть только у встроенного flip",
      "Сглаживание есть только в CSS"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательские анимации следуют форме опций перехода, включая функции сглаживания, применяемые к прогрессу.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "Какое соображение доступности применимо к анимациям переупорядочивания списка?",
    "options": [
      "Никаких",
      "Анимации должны быть как можно длиннее",
      "Уважайте reduced-motion: переупорядочивайте мгновенно или мягко, так как сильное движение может дезориентировать",
      "FLIP освобождён от настроек движения"
    ],
    "correctIndex": 2,
    "explanation": "Пространственное перемещение — именно то, на что нацелены настройки reduced-motion; соразмеряйте длительность и дистанцию.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "Что происходит визуально, когда длительность flip равна 0?",
    "options": [
      "Возникает ошибка",
      "Используется значение CSS по умолчанию",
      "Анимации накладываются",
      "Элементы мгновенно перескакивают (без интерполяции)"
    ],
    "correctIndex": 3,
    "explanation": "Нулевая длительность сводит на нет фазы инвертирования и воспроизведения, что также является конфигурацией, дружественной к reduced-motion.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "Почему анимация на основе преобразований (FLIP) лучше анимации `top`/`left`?",
    "options": [
      "Преобразования компонуются на GPU, не вызывая пересчёт макета на каждом кадре",
      "Свойства top/left не поддерживаются",
      "Преобразования меняют семантику",
      "Анимация макета всегда быстрее"
    ],
    "correctIndex": 0,
    "explanation": "Анимация преобразований избегает перегрузки макета на каждом кадре — это критично для длинных списков, где одновременно анимируется много строк.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Для какого сценария предназначен `animate:flip`?",
    "options": [
      "Переходы страниц между маршрутами",
      "Доска или список, где перетаскивание или сортировка переупорядочивает карточки",
      "Появление модальных окон",
      "Индикаторы загрузки"
    ],
    "correctIndex": 1,
    "explanation": "Переупорядочиваемые списки с ключами (колонки канбана, сортируемые результаты) — каноничный сценарий flip: перемещённые элементы плавно переходят в новые слоты.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "Что такое SvelteKit, в одном предложении?",
    "options": [
      "CSS-фреймворк",
      "Библиотека состояния",
      "Официальный прикладной фреймворк на Svelte: файловая маршрутизация, SSR, загрузка данных и серверные эндпоинты",
      "Тестовый раннер"
    ],
    "correctIndex": 2,
    "explanation": "SvelteKit добавляет прикладной слой, которого не хватает одним компонентам Svelte: маршруты, функции load, действия форм, эндпоинты и адаптеры.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Какой каталог определяет маршруты приложения SvelteKit?",
    "options": [
      "`src/pages`",
      "`src/components`",
      "`static/`",
      "`src/routes`"
    ],
    "correctIndex": 3,
    "explanation": "Файловая маршрутизация находится в `src/routes`: папки — это сегменты URL, `+page.svelte` рендерит, `+layout.svelte` оборачивает вложенные сегменты.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "Что делает адаптер для приложения SvelteKit?",
    "options": [
      "Настраивает, как собранное приложение работает в целевой среде (Node, статика, edge…)",
      "Компилирует компоненты",
      "Оптимизирует изображения",
      "Генерирует маршруты"
    ],
    "correctIndex": 0,
    "explanation": "Адаптеры превращают вывод приложения в развёртываемый серверный или статический пакет под каждую платформу — выбор адаптера относится к развёртыванию, а не к коду приложения.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "Какова роль `+layout.svelte` по сравнению с `+page.svelte`?",
    "options": [
      "Лейауты — это страница 404",
      "Лейаут оборачивает все страницы своего сегмента (общий каркас сохраняется между переходами); страница — это конечное содержимое",
      "Страницы оборачивают лейауты",
      "Они взаимозаменяемы"
    ],
    "correctIndex": 1,
    "explanation": "Лейауты образуют постоянную иерархию оболочки; страницы меняются для каждого маршрута, а лейауты-предки остаются смонтированными при клиентской навигации.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "Что предоставляет dev-сервер SvelteKit сверх HMR компонентов Vite?",
    "options": [
      "Ничего",
      "Базу данных",
      "SSR, маршрутизацию, выполнение функций load и обработку эндпоинтов по тем же файловым соглашениям, что и в продакшене",
      "Только генерацию типов"
    ],
    "correctIndex": 2,
    "explanation": "Dev-сервер прогоняет весь конвейер запроса (маршрутизация/load/SSR), поэтому поведение совпадает с продакшен-сборкой с первого изменения.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "vite-plugin"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "Для чего используется `enhance` в формах SvelteKit?",
    "options": [
      "Стилизация форм",
      "Проверка ограничений HTML5",
      "Шифрование полезной нагрузки",
      "Прогрессивное улучшение действия формы: AJAX-отправка с колбэками вместо полной навигации страницы"
    ],
    "correctIndex": 3,
    "explanation": "`use:enhance` перехватывает нативную отправку формы в действие, выполняет его через fetch и применяет результат без перезагрузки — при этом без JS всё работает нативно.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "forms"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "Что предоставляет модуль `$app/navigation`?",
    "options": [
      "Помощники программной навигации (`goto`, `invalidate`, `beforeNavigate`, `afterNavigate`)",
      "CSS-переходы",
      "Фабрики сторов",
      "SEO-теги"
    ],
    "correctIndex": 0,
    "explanation": "Примитивы навигации живут в рантайме приложения: `goto` для императивной маршрутизации, `invalidate` для обновления данных load, перехватчики через before/afterNavigate.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "Почему SvelteKit отделяет файлы эндпоинтов `+server.js` от загрузок страниц?",
    "options": [
      "Эндпоинты нужны для CSS",
      "Эндпоинты возвращают сырые `Response` (API/вебхуки), тогда как load возвращают данные для страниц — разные контракты, одно дерево маршрутизации",
      "Эндпоинты заменяют компоненты",
      "Load не умеют выполнять fetch"
    ],
    "correctIndex": 1,
    "explanation": "Файлы маршрутов бывают разных видов: `+page` (интерфейс), `+layout` (оболочка), `+server` (HTTP-эндпоинты) — вид определяет сигнатуру обработчика и тип возвращаемого значения.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "Что означает гидратация в приложении SvelteKit?",
    "options": [
      "Загрузка данных на сервер",
      "Миграция базы данных",
      "Клиентский JS подхватывает отрендеренный на сервере HTML, присоединяя поведение/реактивность без замены разметки",
      "Оптимизация изображений"
    ],
    "correctIndex": 2,
    "explanation": "SSR отправляет готовый HTML; гидратация связывает с ним дерево компонентов в браузере, чтобы взаимодействия работали без вспышки повторного рендера.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "server-side-rendering"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "Для чего традиционно используется алиас `$lib`?",
    "options": [
      "CSS-библиотека",
      "Статические ресурсы",
      "База данных",
      "Код приложения, импортируемый как `$lib/...` (помощники, компоненты, сторы) вне папки маршрутов"
    ],
    "correctIndex": 3,
    "explanation": "`$lib` — это настроенный алиас для общего кода приложения: папки маршрутов остаются под файлы маршрутизации, а утилиты живут отдельно.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "Как SvelteKit представляет динамический сегмент вроде `/blog/[slug]`?",
    "options": [
      "Папка с именем `[slug]`, параметры которой доступны в load/page через `params`",
      "Файл `blog/$slug.svelte`",
      "Соглашение о строке запроса",
      "Объект конфигурации маршрута"
    ],
    "correctIndex": 0,
    "explanation": "Папки в скобках — это динамические сегменты: `[slug]` захватывает одну часть пути в `params.slug` для load и страниц.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "Что сопоставляет rest-параметр `[...path]`?",
    "options": [
      "Ровно один сегмент",
      "Ноль или более оставшихся сегментов как массив/строка splat",
      "Только корень",
      "Параметры запроса"
    ],
    "correctIndex": 1,
    "explanation": "Маршруты со спредом захватывают остаток пути, позволяя создавать универсальные страницы (деревья документации, прокси) в одном файле маршрута.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Как работают необязательные параметры в маршрутизации SvelteKit?",
    "options": [
      "Папки `?param`",
      "Их не существует",
      "Папка `[[param]]` — сегмент может присутствовать или отсутствовать",
      "Только через `+page.js`"
    ],
    "correctIndex": 2,
    "explanation": "Сегменты в двойных скобках делают эту часть пути необязательной, поэтому `/[[lang]]/about` обслуживает и `/about`, и `/en/about`.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "Для чего используются группы маршрутов `(marketing)`?",
    "options": [
      "Контроль доступа",
      "Параллельная загрузка данных",
      "Скоупинг CSS",
      "Организация маршрутов без влияния на URL (сегмент в скобках опускается из пути)"
    ],
    "correctIndex": 3,
    "explanation": "Группы позволяют несвязанным веткам папок совместно использовать инструменты именования и лейаутов, сохраняя URL чистыми — например, оболочки `(app)` и `(marketing)`.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "Что делает `+error.svelte` в сегменте?",
    "options": [
      "Рендерится как граница ошибок для ошибок в этом сегменте и ниже (вместо корневой страницы ошибок)",
      "Логирует ошибки",
      "Обрабатывает формы 404",
      "Проверяет параметры"
    ],
    "correctIndex": 0,
    "explanation": "Файлы ошибок задают границы сегментов: выброшенные ошибки (load/page) всплывают до ближайшего `+error.svelte`, а корневой служит запасным.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "Как определяется приоритет маршрута между статическими и динамическими соседями?",
    "options": [
      "Порядок регистрации в конфигурации",
      "Статические сегменты выигрывают у динамических, динамические — у rest/spread: упорядочивание по специфичности",
      "Всегда по алфавиту",
      "Какой файл больше"
    ],
    "correctIndex": 1,
    "explanation": "Роутер сортирует по специфичности: литерал > `[param]` > `[[optional]]` > `[...rest]`, поэтому `/blog/new` выигрывает у `/blog/[slug]`.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "Для чего нужны `matchers` в SvelteKit (`src/params`)?",
    "options": [
      "Стилизация параметров",
      "Валидация форм",
      "Пользовательские предикаты, решающие, подходит ли значение `[param]` под маршрут (например, только целые числа)",
      "Ключи кэша"
    ],
    "correctIndex": 2,
    "explanation": "Матчеры параметров (`[id=int]`) ограничивают динамические сегменты, позволяя маршрутам передавать управление соседям, когда значение не удовлетворяет предикату.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "Что предоставляет load из `+layout.js` вложенным страницам?",
    "options": [
      "Ничего — у лейаутов нет данных",
      "CSS",
      "Действия форм",
      "Общие данные, объединяемые в проп `data` страниц-потомков (стриминг/загрузка на уровне лейаута)"
    ],
    "correctIndex": 3,
    "explanation": "Load лейаутов выполняется для всего поддерева, и их возвращённые данные доступны во вложенных страницах/лейаутах, что позволяет совместную загрузку (сессия, навигация).",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "Чем клиентская навигация отличается от полной загрузки страницы в SvelteKit?",
    "options": [
      "Перерендериваются только изменённые сегменты; постоянные лейауты остаются смонтированными, а функции load перезапускаются выборочно",
      "Она всегда перезагружает JS с сервера",
      "Она идентична SSR",
      "Она отключает гидратацию"
    ],
    "correctIndex": 0,
    "explanation": "Роутер сравнивает дерево маршрутов: общие лейауты сохраняются, обновляется только изменённый лист (и его load) — модель SPA внутри MPA.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "Что контролирует `data-sveltekit-preload-data` на якорной ссылке?",
    "options": [
      "SEO",
      "Предзагружаются ли данные load ссылки при наведении/нажатии",
      "Аналитику",
      "Теги OpenGraph"
    ],
    "correctIndex": 1,
    "explanation": "Атрибуты предзагрузки настраивают загрузку данных до перехода (off/hover/viewport/tap), обменивая пропускную способность на воспринимаемую скорость для каждой ссылки.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "performance"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "Что возвращает функция `load` и куда попадает результат?",
    "options": [
      "HTML-разметку в страницу",
      "Узел DOM",
      "Сериализуемые данные, становящиеся пропом `data` компонента страницы/лейаута",
      "CSS"
    ],
    "correctIndex": 2,
    "explanation": "`load` (в `+page.js`/`+layout.js`) выполняется до рендера, и его возвращаемое значение передаётся как `data` — универсальные load выполняются на сервере, а затем при клиентских переходах.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "В чём разница между универсальными (`+page.js`) и серверными (`+page.server.js`) load?",
    "options": [
      "Никакой",
      "Серверные load всегда быстрее",
      "Универсальные load не умеют выполнять fetch",
      "Серверные load выполняются только на сервере (секреты/БД/заголовки ответа); универсальные load выполняются сначала на сервере, затем на клиенте, и могут выполняться в браузере"
    ],
    "correctIndex": 3,
    "explanation": "Суффикс `.server` задаёт границу безопасности: такой код никогда не отправляется клиенту, а его данные сериализуются в пропы страницы.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "К чему `load` имеет доступ через аргумент события?",
    "options": [
      "`params`, `url`, `fetch`, `parent()`, `depends()`, `setHeaders`, `locals` (сервер) и другие",
      "Только `params`",
      "DOM",
      "Состояние компонента"
    ],
    "correctIndex": 0,
    "explanation": "Событие load — это набор инструментов уровня данных: параметры маршрутизации, URL/поиск, fetch, который пересылает куки, доступ к родительским данным и объявление зависимостей.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "Что включает `depends(key)` внутри load?",
    "options": [
      "CSS-зависимости",
      "Выборочную инвалидацию: `invalidate(key)`/`invalidateAll()` могут нацелиться ровно на этот load",
      "Слияние родительских данных",
      "Стриминг"
    ],
    "correctIndex": 1,
    "explanation": "Объявление строки зависимости позволяет мутациям инвалидировать только те load, что использовали этот ключ, избегая сплошных повторных загрузок.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "Как работает стриминг из функции load?",
    "options": [
      "Load блокируются, пока не разрешатся все промисы",
      "Стримить могут только веб-сокеты",
      "Возврат промисов без await в объекте данных; оболочка рендерится сразу, а промисы разрешаются через похожие на `<Suspense>` блоки await/стриминговые фрагменты",
      "Стриминг требует адаптеров"
    ],
    "correctIndex": 2,
    "explanation": "Возврат незавершённых промисов позволяет SvelteKit сначала отдать оболочку страницы и затем стримить разрешённые значения — воспринимаемая производительность без блокировки.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Что делает `error(status, message)` из `@sveltejs/kit`, выброшенный в load?",
    "options": [
      "Только пишет в консоль",
      "Повторяет load",
      "Перенаправляет на главную",
      "Прерывает рендеринг и показывает ближайший `+error.svelte` с этим статусом/сообщением"
    ],
    "correctIndex": 3,
    "explanation": "Выброс `error()` — это контролируемый способ породить HTTP-ошибки, привязанные к границам ошибок, а не произвольные исключения.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "Что делает `redirect(status, location)` в load?",
    "options": [
      "Рано завершается HTTP-редиректом (3xx) вместо рендеринга",
      "CSS-редирект",
      "Молча обновляет URL",
      "Предзагружает цель"
    ],
    "correctIndex": 0,
    "explanation": "`redirect` выбрасывает особый сигнал управления потоком: серверные load выдают настоящий редирект; клиентские переходы следуют за ним через роутер.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "Когда универсальный load перезапускается при клиентской навигации?",
    "options": [
      "Никогда после первой загрузки",
      "Когда меняются его зависимости/параметры/родительские данные или когда он инвалидирован",
      "При каждом клике где угодно",
      "Только при полной перезагрузке"
    ],
    "correctIndex": 1,
    "explanation": "Сравнение при навигации перезапускает load, чьи входные данные изменились (новые параметры, инвалидированные ключи, изменения родителя), и переиспользует остальные.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Почему возвращаемые значения load должны быть сериализуемыми?",
    "options": [
      "Только ради TypeScript",
      "Это нужно CSS",
      "Результаты серверного load передаются по сети клиенту (сериализация devalue) — функции/экземпляры классов с поведением не выживают",
      "Они хранятся в localStorage"
    ],
    "correctIndex": 2,
    "explanation": "Данные, созданные на сервере, отправляются в браузер в составе страницы, поэтому перенести можно только сериализуемые формы (включая Dates через devalue).",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "Чем `fetch` внутри (серверного) load отличается от глобального fetch?",
    "options": [
      "Ничем",
      "Он магически быстрее",
      "Он отключает кэширование",
      "Он разрешает относительные URL относительно origin, пересылает куки/заголовки и может вызывать внутренние эндпоинты напрямую без HTTP-обмена"
    ],
    "correctIndex": 3,
    "explanation": "`fetch` в load у Kit учитывает origin и пересылает куки, а вызовы эндпоинтов того же origin обрабатываются внутренне — это идиоматичный инструмент получения данных.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "Что такое действие формы в SvelteKit?",
    "options": [
      "Серверная функция (`default` или именованная), получающая отправленные `FormData` для формы страницы",
      "Обработчик отправки на стороне клиента",
      "Атрибут HTML-формы",
      "CSS-анимация"
    ],
    "correctIndex": 0,
    "explanation": "Действия в `+page.server.js` обрабатывают POST на сервере и возвращают данные или результаты `fail()` на страницу — прогрессивное улучшение с JS и без него.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "Что делает возврат `fail(400, { error })` из действия?",
    "options": [
      "Вызывает падение сервера",
      "Возвращает ответ 4xx, данные которого попадают в проп `form` страницы для отображения встроенной валидации",
      "Перенаправляет на /error",
      "Только логирует ошибку"
    ],
    "correctIndex": 1,
    "explanation": "`fail` — это канал валидации: статус и ошибки полей возвращаются как данные `form`, отображая сообщения под полями ввода без страницы ошибки.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "Как именованное действие вызывается из разметки?",
    "options": [
      "`action=\"/publish\"`",
      "Только через `onclick`",
      "`action=\"?/publish\"` на форме (или цель enhance)",
      "Действия всегда имеют имя default"
    ],
    "correctIndex": 2,
    "explanation": "URL действий в стиле запроса (`?/name`) выбирают одно из нескольких экспортированных действий на одном маршруте страницы.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "Что меняет `use:enhance` в отправке формы при включённом JS?",
    "options": [
      "Ничего — это ломает работу без JS",
      "Он отключает серверную валидацию",
      "Он сохраняет форму в localStorage",
      "Он отправляет через fetch, применяет результат действия к `form` и предоставляет колбэки жизненного цикла (submit/progress/update)"
    ],
    "correctIndex": 3,
    "explanation": "Enhance накладывает UX в стиле SPA (состояния ожидания, оптимистичные обновления, обработку результата) поверх того же эндпоинта действия, который работает нативно без JS.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "Где находятся действия формы относительно загрузок?",
    "options": [
      "`+page.server.js` рядом с `load` (не внутри него), экспортируемые как `actions`",
      "В разметке `+page.svelte`",
      "Только в `+layout.js`",
      "Только в маршрутах API"
    ],
    "correctIndex": 0,
    "explanation": "Действия — это серверные обработчики, экспортируемые из серверного модуля страницы; загрузки читают, действия изменяют — разделение чтения и записи в маршруте.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "Что содержит проп `form` страницы после выполнения действия?",
    "options": [
      "Необработанный объект FormData",
      "Данные, возвращённые действием (или полезную нагрузку `fail`), либо `null` до первой отправки",
      "Все cookie",
      "URL запроса"
    ],
    "correctIndex": 1,
    "explanation": "`form` отражает последний результат действия в компонент страницы, типизированный как `data` загрузки, что позволяет строить UX валидации на стороне сервера.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "Как прочитать загруженный файл в действии?",
    "options": [
      "Через `bind:files` на сервере",
      "Загрузка файлов в действиях невозможна",
      "`formData.get('avatar')` возвращает `File`/`Blob` для сохранения или обработки на сервере",
      "Только через cookie"
    ],
    "correctIndex": 2,
    "explanation": "Multipart-запросы приходят на сервер как FormData; запись File читается там, а `bind:files` — лишь зеркало выбора на клиенте.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "bindings"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "Зачем повторно валидировать данные формы на сервере, если есть клиентские проверки?",
    "options": [
      "Серверная валидация избыточна",
      "Этого требует TypeScript",
      "Действия отбрасывают клиентские данные",
      "Клиентские проверки нужны только для UX; злоумышленники или обойдённый JS могут отправить что угодно, поэтому сервер обязан заново валидировать и очищать данные"
    ],
    "correctIndex": 3,
    "explanation": "Прогрессивное улучшение означает, что действия должны корректно работать с сырым HTTP; серверная валидация и очистка данных — это граница безопасности.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "Что должно произойти с зависимыми данными загрузки после успешного изменяющего действия?",
    "options": [
      "Инвалидировать затронутые загрузки (ключи depends или invalidateAll) либо полагаться на ревалидацию, запущенную действием, чтобы списки отражали изменение",
      "Ничего — данные навсегда устареют",
      "Жёстко перезагрузить страницу",
      "Кешировать навсегда"
    ],
    "correctIndex": 0,
    "explanation": "Изменения должны согласовываться с чтениями: объявление ключей `depends` и их инвалидация (или возврат свежих данных) сохраняют правдивость интерфейса после отправок через enhance.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "Может ли действие запросить перенаправление после успеха (например, post/redirect/get)?",
    "options": [
      "Нет",
      "Да — `redirect(303, '/thank-you')` после POST избегает повторной отправки при обновлении",
      "Только через клиентский JS",
      "Только в эндпоинтах"
    ],
    "correctIndex": 1,
    "explanation": "Паттерн PRG: изменить данные, затем перенаправить 303 на GET-страницу, чтобы обновления никогда не повторяли POST формы.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "Что означает SSR в контексте SvelteKit?",
    "options": [
      "Рендеринг CSS-in-JS",
      "Только статические сайты",
      "Страницы рендерятся в HTML на сервере при каждом запросе (или пререндерятся), а затем гидрируются на клиенте",
      "Серверные компоненты вообще без JS"
    ],
    "correctIndex": 2,
    "explanation": "SSR отдаёт полный HTML для первой отрисовки и SEO, затем гидратация добавляет интерактивность — параметры страницы (`ssr`, `prerender`, `csr`) настраивают каждый маршрут.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "Что делает `export const prerender = true` в модуле маршрута?",
    "options": [
      "Отключает SSR",
      "Включает CSR",
      "Добавляет service worker",
      "Пререндерит страницу во время сборки в статический HTML (вместе с данными загрузки)"
    ],
    "correctIndex": 3,
    "explanation": "Пререндеринг превращает маршруты в статические файлы во время сборки — идеально, когда данные не зависят от запроса.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "Что ломается, если код компонента обращается к `window` на верхнем уровне во время SSR?",
    "options": [
      "SSR выбрасывает ReferenceError; защитите проверкой `browser` из `$app/environment` или перенесите в `$effect`/`onMount`",
      "Ничего — window существует на сервере",
      "Он молча использует jsdom",
      "Гидратация исправит это позже"
    ],
    "correctIndex": 0,
    "explanation": "На сервере нет глобальных объектов DOM; обращение к браузерным API на верхнем уровне init/<script> должно быть защищено клиентской проверкой, для чего и существует `browser`.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "Что такое несовпадение при гидратации и какая его частая причина?",
    "options": [
      "Медленная первая отрисовка",
      "Серверный HTML отличается от первого рендера клиента (например, random или Date.now в разметке), вызывая предупреждения и мигание при повторном рендере",
      "Отсутствующий CSS",
      "Двойная загрузка JS"
    ],
    "correctIndex": 1,
    "explanation": "Гидратация рассчитывает принять серверную разметку; недетерминированный вывод рендера (временные метки, случайные id) ломает это допущение — рендерите детерминированно или откладывайте до монтирования.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "Во что `export const ssr = false` переводит маршрут?",
    "options": [
      "Пререндеринг",
      "Только эндпоинт",
      "Только CSR: отдаётся пустая оболочка, приложение рендерится целиком в браузере (режим SPA)",
      "Требование статического адаптера"
    ],
    "correctIndex": 2,
    "explanation": "Отключение SSR пропускает серверную разметку для этого маршрута (оболочка всё равно отдаётся), обменивая первую отрисовку и SEO на чисто клиентский сегмент приложения.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "Как потоковый SSR улучшает воспринимаемую производительность?",
    "options": [
      "Он сжимает HTML",
      "Он отключает гидратацию",
      "Он кеширует всё",
      "HTML оболочки и макета отдаётся сразу, а медленные промисы данных приходят потоком позже, поэтому первая отрисовка опережает полные данные"
    ],
    "correctIndex": 3,
    "explanation": "Фрагментированные ответы мгновенно рендерят каркас и заполняют асинхронные области по мере разрешения загрузок — та же техника, что и потоковая загрузка, но на уровне HTTP.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "Что относится к `locals` (сервер) в отличие от глобальных переменных модуля для данных на запрос?",
    "options": [
      "Данные на запрос (пользователь/сессия) относятся к `event.locals`; глобальные переменные модуля общие для всех запросов (небезопасно для пользовательских данных)",
      "`locals` только для CSS",
      "Глобальные переменные модуля тоже на запрос",
      "Ни то ни другое — используйте только cookie"
    ],
    "correctIndex": 0,
    "explanation": "Серверный процесс живёт дольше запросов: `locals` создаётся на каждый запрос (безопасно для сессии и пользователя), а состояние модуля общее (риск утечки).",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "Что контролирует параметр страницы `trailingSlash`?",
    "options": [
      "Загрузку шрифтов",
      "Заканчиваются ли URL на `/` (стратегия перенаправления и нормализации для приложения)",
      "Сглаживание анимации",
      "Группировку маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "`trailingSlash: 'always' | 'never' | 'ignore'` нормализует формы URL, чтобы ссылки, перенаправления и канонические теги оставались согласованными.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "routing"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "Почему пререндеринг неуместен для страницы, показывающей входящие авторизованного пользователя?",
    "options": [
      "Он отключает CSS",
      "Входящие не могут быть данными",
      "Пререндеренный HTML статичен и создаётся во время сборки — он запечёт данные одного (или ни одного) пользователя для всех",
      "Пререндеринг требует отключённого SSR"
    ],
    "correctIndex": 2,
    "explanation": "Результат времени сборки не может меняться от запроса к запросу или между пользователями, поэтому зависящие от запроса страницы должны использовать SSR (или CSR), а не пререндеринг.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "Чего добивается `csr = false` на маршруте, чего не делает `ssr = false`?",
    "options": [
      "Они идентичны",
      "Оба отключают пререндеринг",
      "Ни одного не существует",
      "`csr=false` рендерит серверный HTML без клиентского JS и гидратации для этого маршрута (страницы только с контентом), а `ssr=false` делает обратное"
    ],
    "correctIndex": 3,
    "explanation": "Эти два переключателя — независимые оси: SSR управляет начальным HTML, CSR управляет доставкой JS для гидратации и интерактивности.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "Что выдаёт компилятор Svelte для файла `.svelte`?",
    "options": [
      "JavaScript, который создаёт и обновляет DOM через рантайм (плюс изолированный CSS)",
      "HTML напрямую",
      "Модуль WebAssembly",
      "Только типы TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "Компиляция превращает декларации в императивный код DOM и эффектов — без согласования виртуального DOM во время выполнения, отсюда малый размер.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "Что может API компилятора Svelte (`svelte/compiler`) сделать с параметрами вроде `css: 'external'`?",
    "options": [
      "Ничего",
      "Выдать CSS компонента в отдельный файл или строку вместо внедрения вместе с JS",
      "Включить SSR",
      "Минифицировать JS"
    ],
    "correctIndex": 1,
    "explanation": "Параметры компилятора управляют формой вывода (CSS встроенный, внешний или отсутствующий, предупреждения `dev`, принудительные runes) для инструментов, которые компилируют файлы сами (SSR-загрузчики, тесты).",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Почему Svelte компилируется в императивный код, а не в виртуальный DOM?",
    "options": [
      "Виртуальный DOM невозможен",
      "Браузеры предпочитают его",
      "Статическое знание шаблона позволяет компилятору генерировать точечные обновления DOM, устраняя затраты на вычисление различий и размер рантайма",
      "Этого требует SSR"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку структура известна во время компиляции, обновления могут быть точечными: выполняются только узлы и эффекты, зависящие от изменённого состояния.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "О чём говорят предупреждения компилятора (например, неиспользуемый CSS-селектор, a11y)?",
    "options": [
      "Фатальные ошибки",
      "Ошибки типов",
      "Медленные сборки",
      "Вероятные баги или мёртвый код, который компилятор может обнаружить статически — их стоит исправлять, а не подавлять по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Предупреждения отмечают семантику, которую понимает компилятор (недостижимые стили, отсутствующие метки, устаревшие шаблоны) — поэтому CI часто считает их ошибками.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "accessibility"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "Что добавляет компиляция с `dev: true`?",
    "options": [
      "Проверки во время выполнения (предупреждения о владении, строгие проверки равенства) и более подробные ошибки ценой размера и производительности",
      "Минификацию для продакшена",
      "Только SSR",
      "Только source maps"
    ],
    "correctIndex": 0,
    "explanation": "Режим разработки включает проверки, которые ловят ошибки мутации пропсов и циклов эффектов во время разработки, оставаясь отключёнными в продакшен-сборках.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "devtools"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "Как компилятор реагирует на несбалансированные блоки вроде `{#if}` без `{/if}`?",
    "options": [
      "Он автоматически закрывает их",
      "Ошибка компиляции с указанием места — блоки должны быть сбалансированы явно",
      "Он только предупреждает",
      "Он считает последующий текст веткой"
    ],
    "correctIndex": 1,
    "explanation": "Теги блоков структурны: несовпадение открытия и закрытия — это ошибка разбора, в отличие от снисходительного вывода закрывающих тегов в HTML.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "template-syntax"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "Для чего используется `compile()` из `svelte/compiler`?",
    "options": [
      "Запуск сервера разработки",
      "Установка Svelte",
      "Программная компиляция исходных строк (инструменты, REPL, пользовательские загрузчики) в код JS и CSS",
      "Генерация маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Пакет компилятора — это библиотека: `compile(source, options)` возвращает код, CSS и предупреждения — тот же движок, который плагины Vite вызывают для каждого файла.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "Почему компилятор может удалять неиспользуемые импорты и ветки в компонентах?",
    "options": [
      "Он не умеет оптимизировать",
      "Это могут только минификаторы",
      "Tree-shaking автоматический везде",
      "Статический анализ области шаблона и скрипта знает, какие привязки используются, что позволяет сборщику удалять мёртвый код"
    ],
    "correctIndex": 3,
    "explanation": "Использование, известное во время компиляции, позволяет сборщикам отбрасывать недостижимый код и ветки компонента, уменьшая поставляемый JS.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "Что принудительно задаёт параметр компилятора `runes`?",
    "options": [
      "Рассматривать компоненты как работающие в режиме runes даже без использования runes (строгий режим для миграций)",
      "SSR",
      "Устаревший режим",
      "Внешний CSS"
    ],
    "correctIndex": 0,
    "explanation": "`runes: true` переводит каждый компонент на семантику runes — полезно при постепенном кодмоддинге кодовой базы.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "runes"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "Чем файлы Svelte особенны для сборщика по сравнению с обычным JS?",
    "options": [
      "Они уже обычный JS",
      "Плагин должен вызвать компилятор Svelte для каждого файла `.svelte` перед сборкой (это делают Vite и SvelteKit)",
      "Сборщики компилируют их нативно",
      "Только браузеры могут их разобрать"
    ],
    "correctIndex": 1,
    "explanation": "`.svelte` — это не JS: конвейер сборки преобразует каждый файл компилятором (через плагин Vite) в модули, которые понимает сборщик.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "Что делает плагин Svelte для Vite (`@sveltejs/vite-plugin-svelte`) в обычном приложении Svelte на Vite?",
    "options": [
      "Ничего — Vite сам обрабатывает `.svelte`",
      "Заменяет компилятор Svelte",
      "Компилирует файлы `.svelte`, обеспечивает HMR для компонентов и стилей и интегрируется в проекты без SvelteKit",
      "Генерирует маршруты"
    ],
    "correctIndex": 2,
    "explanation": "Без плагина Vite не умеет разбирать `.svelte`; плагин связывает компиляцию и границы HMR, поэтому при правке компонента происходит горячее обновление, по возможности без потери состояния.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "Какова роль `vite-plugin-svelte` именно внутри SvelteKit?",
    "options": [
      "Он не используется; у Kit свой компилятор",
      "Он только минифицирует",
      "Он заменяет адаптеры",
      "SvelteKit построен на Vite: плагин компилирует компоненты и маршруты, а слой плагинов Kit добавляет маршрутизацию, SSR и обработку загрузки данных"
    ],
    "correctIndex": 3,
    "explanation": "Сам Kit — это стек плагинов Vite; плагин Svelte по-прежнему отвечает за компиляцию и HMR `.svelte` под возможностями фреймворка.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "Какой механизм Vite обеспечивает быструю HMR для компонентов Svelte?",
    "options": [
      "Зарегистрированные плагином границы HMR, которые перерисовывают изменённые компоненты на месте",
      "Полная перезагрузка страницы при каждом изменении",
      "Сброс кэша браузера",
      "Только перепривязка по картам исходников"
    ],
    "correctIndex": 0,
    "explanation": "Плагин задаёт границы обновления для каждого компонента, поэтому Vite подменяет модуль, а Svelte перерисовывает это поддерево без перезагрузки.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "Что позволяет `sveltePreprocess` (в `svelte.config.js`)?",
    "options": [
      "Маршрутизацию",
      "Преобразование `<script lang=\"ts\">`, SCSS и т. п. до того, как компилятор Svelte увидит файл",
      "SSR",
      "Оптимизацию изображений"
    ],
    "correctIndex": 1,
    "explanation": "Препроцессоры запускают преобразователи разметки, скриптов и стилей до компиляции — это стандартный способ добавить поддержку TypeScript и SCSS в обычных проектах на Vite.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Почему при правке блока `<script module>` компонента может сбрасываться состояние HMR?",
    "options": [
      "HMR сломан для модульных скриптов",
      "Vite запрещает модульные скрипты",
      "Код модуля выполняется один раз при загрузке; его изменение пересчитывает модуль, и зависимые экземпляры монтируются заново",
      "Оно никогда не сбрасывается"
    ],
    "correctIndex": 2,
    "explanation": "Общее состояние на уровне модуля живёт вне экземпляров компонентов, поэтому горячая подмена неизбежно его переинициализирует — это ожидаемо, а не ошибка.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "components"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "Что требуется, помимо импорта плагина, чтобы добавить плагин Svelte в `vite.config`?",
    "options": [
      "Загрузчик webpack",
      "Ручная настройка `base`",
      "Больше ничего — достаточно побочных эффектов импорта",
      "Указание `plugins: [svelte()]`, чтобы Vite обрабатывал импорты `.svelte` через него"
    ],
    "correctIndex": 3,
    "explanation": "Плагины Vite работают, только если зарегистрированы в массиве `plugins`; один лишь импорт ничего не делает.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Как настройки `optimizeDeps` в Vite взаимодействуют с библиотеками Svelte, поставляющими исходники `.svelte`?",
    "options": [
      "Исключения и включения предсборки важны: библиотеки компонентов с исходниками может понадобиться исключить, чтобы их компилировал плагин",
      "Они игнорируются",
      "Vite сам обрабатывает `.svelte` в зависимостях",
      "Библиотеки не могут поставлять исходники"
    ],
    "correctIndex": 0,
    "explanation": "Предсборка через esbuild не умеет компилировать `.svelte`, поэтому библиотеки с исходниками Svelte рассчитывают на обработку их файлов плагином, а не на предсборку зависимостей.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "performance"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Что выдаёт `vite build` для приложения SvelteKit по сравнению с одним плагином?",
    "options": [
      "Одинаковый результат",
      "Kit дополнительно применяет вывод адаптера и развёртывания, SSR-сборки и шаги пререндеринга сверх компиляции компонентов",
      "Сборки только с плагином включают маршрутизацию",
      "Ни то ни другое не создаёт сборок"
    ],
    "correctIndex": 1,
    "explanation": "Плагин компилирует компоненты; сборка SvelteKit добавляет поверх бандлинга Vite маршрутизацию, SSR и вывод адаптера.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "deployment"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "Что часто вызывает ошибку «Failed to parse source» для файла `.svelte` в Vite?",
    "options": [
      "Слишком длинный CSS",
      "Включён TypeScript",
      "Плагин Svelte не зарегистрирован (или файл вне его области действия)",
      "В файле есть блок `<style>`"
    ],
    "correctIndex": 2,
    "explanation": "Если плагина нет в цепочке, Vite считает `.svelte` обычным JavaScript и падает — регистрация плагина и его область действия это исправляют.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "compiler"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "Обрабатывает ли `vite-plugin-svelte` TypeScript внутри компонентов сам?",
    "options": [
      "Полностью — другие инструменты не нужны",
      "Он вообще не трогает TypeScript",
      "Только с SvelteKit",
      "Он ради скорости срезает типы через esbuild, но для полной проверки типов всё равно нужны `svelte-check`, tsc и настройка препроцессинга"
    ],
    "correctIndex": 3,
    "explanation": "Быстрая транспиляция для разработки убирает типы, не проверяя их; настоящая типобезопасность обеспечивается языковыми инструментами (`svelte-check`) в редакторе и CI.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "Как работает TypeScript внутри файла `.svelte` в блоке `<script lang=\"ts\">`?",
    "options": [
      "Языковые инструменты Svelte проверяют типы пропсов, состояния и выражений разметки по вашему `tsconfig`",
      "Типы — только документация, они стираются без проверки",
      "TypeScript компилируется в отдельные файлы JavaScript для каждого компонента",
      "Поддерживается только JSDoc"
    ],
    "correctIndex": 0,
    "explanation": "`lang=\"ts\"` вместе с svelte-check и инструментами VS Code даёт полную проверку: типизируются пропсы, обработчики событий и выражения шаблона.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "Что делает `svelte-check` сверх возможностей `tsc`?",
    "options": [
      "Ничего — tsc покрывает `.svelte`",
      "Проверяет типы внутри файлов `.svelte` (скрипт и шаблон) с помощью языковых инструментов Svelte",
      "Компилирует CSS",
      "Запускает тесты"
    ],
    "correctIndex": 1,
    "explanation": "Обычный `tsc` не умеет разбирать разметку Svelte; `svelte-check` строит виртуальную TypeScript-модель каждого компонента и сообщает диагностику и по скрипту, и по шаблону.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "Как типизируются пропсы компонента в режиме рун с TypeScript?",
    "options": [
      "Старые аннотации `export let`",
      "Только через отдельные `.d.ts`",
      "Интерфейс или тип, аннотирующий деструктуризацию `$props()`",
      "Пропсы нельзя типизировать в Svelte с TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "`let { title, count }: Props = $props()` привязывает объект пропсов времени выполнения к проверяемой форме — включая имена, необязательность и значения по умолчанию.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "Какой тип получают параметры обработчиков событий в типизированной разметке Svelte?",
    "options": [
      "Всегда `any`",
      "Только `Event`",
      "Их нужно везде аннотировать вручную",
      "Конкретный тип DOM-события (например, `MouseEvent`), выведенный из атрибута"
    ],
    "correctIndex": 3,
    "explanation": "Языковые инструменты знают, что `onclick` ожидает обработчик мыши, поэтому `(e)` типизируется контекстно без аннотации (явные аннотации тоже работают).",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "events"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "Для чего нужен `generics` в `<script generics=\"T\">`?",
    "options": [
      "Объявление параметров типа, чтобы пропсы и колбэки были обобщёнными по типу, выбранному вызывающим кодом",
      "CSS-переменные",
      "Параметры маршрута",
      "Подсказки производительности"
    ],
    "correctIndex": 0,
    "explanation": "Обобщённые компоненты (`<script generics=\"T\">` + `item: T`) позволяют переиспользуемым компонентам (списки, селекты) выводить типы элементов в каждом месте использования.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "components"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "Что даёт расширение `.svelte.ts` модулям на TypeScript?",
    "options": [
      "Ничего",
      "Распознавание рун ($state/$derived/$effect) с полными типами TypeScript",
      "Автоматический JSX",
      "CSS-модули"
    ],
    "correctIndex": 1,
    "explanation": "`.svelte.ts` — типизированный дом для реактивной логики: классы и модули с рунами сохраняют статические типы на границах компонентов.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "runes"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "Почему типизация `$props()` ловит ошибки родителя на этапе компиляции?",
    "options": [
      "Проверка во время выполнения",
      "Она загружает дочерний компонент во время выполнения",
      "Языковые инструменты сверяют имена и типы атрибутов родителя с объявленным интерфейсом Props дочернего компонента",
      "Vite проверяет пропсы"
    ],
    "correctIndex": 2,
    "explanation": "Проверка между компонентами — возможность языковых инструментов: передача `count=\"x\"` в проп `count: number` даёт диагностику ещё до выполнения.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "Что даёт типизация `Snippet<[...params]>` для сниппетов, переданных как пропсы?",
    "options": [
      "Ничего",
      "Изоляцию CSS",
      "Безопасность SSR",
      "Проверяемые списки параметров при рендере `{@render row(item)}` — неверная арность или типы дают ошибку"
    ],
    "correctIndex": 3,
    "explanation": "Типы сниппетов — это типы функций: `Snippet<[Item]>` означает, что сниппет можно отрендерить с одним аргументом Item, и это проверяется в определении и в местах вызова.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "snippets"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Что происходит с типами TypeScript во время выполнения в Svelte?",
    "options": [
      "Они стираются — типы существуют только на этапе компиляции, без затрат и проверок во время выполнения",
      "Они превращаются в валидаторы",
      "Они сериализуются в пропсы",
      "Они пропорционально влияют на размер бандла"
    ],
    "correctIndex": 0,
    "explanation": "Как и в любом TypeScript, аннотации исчезают после транспиляции; для безопасности во время выполнения всё равно нужны явные проверки недоверенных данных.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "compiler"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Почему `svelte-check` стоит запускать в CI, а не полагаться только на диагностику редактора?",
    "options": [
      "Диагностика редактора не сохраняется и не поддаётся просмотру",
      "CI как барьер сборки ловит ошибки типов по всему проекту (включая незакрытые файлы)",
      "Он быстрее редактора",
      "Редакторы не умеют проверять типы"
    ],
    "correctIndex": 1,
    "explanation": "Фоновая проверка всего проекта в CI гарантирует, что типы сходятся во всём закоммиченном дереве, а не только в файлах, открытых у разработчика.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "Какая библиотека считается стандартом для юнит-тестирования компонентов Svelte в окружении DOM?",
    "options": [
      "Enzyme",
      "Только Chai",
      "Svelte Testing Library (`@testing-library/svelte`) на Vitest/jsdom",
      "Только тестирование компонентов в Cypress"
    ],
    "correctIndex": 2,
    "explanation": "Testing Library рендерит настоящие компоненты и ищет элементы по роли, метке или тексту (запросы с точки зрения пользователя), а обычный раннер для этого — Vitest и jsdom.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "Что возвращает `render(Component, { props })` из Testing Library?",
    "options": [
      "Только узел DOM",
      "Только промис",
      "Скомпилированный код",
      "Запросы плюс ручки `container` и `unmount` для утверждений и имитации действий пользователя"
    ],
    "correctIndex": 3,
    "explanation": "Эта функция монтирует компонент и возвращает привязанные запросы (getByRole и т. п.), элемент-контейнер и средства очистки.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Почему в философии Testing Library предпочитают запросы по роли и метке, а не по идентификатору для тестов?",
    "options": [
      "Запросы по роли и метке отражают то, как интерфейс воспринимают пользователи и вспомогательные технологии, поэтому тесты заодно защищают доступность",
      "Идентификаторы для тестов запрещены",
      "Они короче",
      "CSS-селекторы не поддерживаются"
    ],
    "correctIndex": 0,
    "explanation": "Запросы с точки зрения пользователя заодно проверяют доступность: если поле не находит `getByLabelText`, его, скорее всего, не найдут и пользователи экранных дикторов.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Что добавляет `@testing-library/user-event` по сравнению с чистым `fireEvent`?",
    "options": [
      "Ничего",
      "Реалистичные последовательности взаимодействий (ввод и клики с учётом фокуса и клавиш), ближе к поведению браузера, чем отправка одиночных событий",
      "Серверный рендеринг",
      "Объединение снимков"
    ],
    "correctIndex": 1,
    "explanation": "User-event имитирует весь конвейер ввода (фокус, нажатия клавиш, выделение) и ловит ошибки, которые пропускают синтетические одиночные события.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "Когда тесты в настоящем браузере на Playwright или Cypress предпочтительнее компонентных тестов в jsdom?",
    "options": [
      "Никогда",
      "Для каждого юнит-теста",
      "Для поведения в настоящем браузере: навигация, гидратация, сеть, реальная раскладка и прокрутка — то, что jsdom не умеет моделировать",
      "Только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Компонентные тесты дёшево проверяют логику и DOM; сквозные тесты в настоящем браузере проверяют целые сценарии (маршрутизацию, SSR и гидратацию, обработку действий) от начала до конца.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "sveltekit"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Что обязательно должно быть в настройке Vitest и jsdom, чтобы `.svelte` компилировался в тестах?",
    "options": [
      "Ничего — Vitest сам разбирает Svelte",
      "Загрузчик webpack",
      "Только полифилы Happy-dom",
      "Плагин Svelte для Vite (как при сборке приложения), чтобы импорты `.svelte` компилировались"
    ],
    "correctIndex": 3,
    "explanation": "Тесты идут через Vite: без плагина Svelte импорты компонентов падают так же, как в ненастроенной сборке приложения.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Что косвенно проверяет `screen.getByRole('button', { name: /save/i })`?",
    "options": [
      "Что существует доступная кнопка с подходящим доступным именем — то есть проверены и семантика, и подпись",
      "Только имя тега",
      "Его CSS-класс",
      "Его позицию в пикселях"
    ],
    "correctIndex": 0,
    "explanation": "Запросы по роли и имени обходят дерево доступности, поэтому утверждение провалится, если элемент не настоящая кнопка или у него нет текстовой метки.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "Зачем вызывать `cleanup()` или автоочистку между компонентными тестами?",
    "options": [
      "Чтобы ускорить преобразования",
      "Смонтированные компоненты и DOM из предыдущего теста попадут в запросы следующего",
      "Чтобы сбросить компилятор",
      "Это необязательная косметика"
    ],
    "correctIndex": 1,
    "explanation": "Для изоляции нужно размонтировать отрендеренные компоненты (или полагаться на автоочистку Testing Library), чтобы каждый тест начинался с пустого документа.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "Как изолированно протестировать функцию загрузки SvelteKit?",
    "options": [
      "Только через сквозные тесты в браузере",
      "Сначала отрендерить страницу",
      "Вызвать её с макетным объектом события ({ params, fetch, parent, url }) и проверить возвращённые данные или выброшенные сигналы ошибки и перенаправления",
      "Её нельзя покрыть юнит-тестами"
    ],
    "correctIndex": 2,
    "explanation": "Функции загрузки — обычные асинхронные функции от своего объекта события, поэтому подмена `fetch` и `parent` делает их пригодными для юнит-тестов без сервера.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "В чём снапшот-тест хорош и плох для компонентов Svelte?",
    "options": [
      "Всегда достаточен сам по себе",
      "Только для CSS",
      "Он выполняет компонент",
      "Хорош в ловле непреднамеренных изменений разметки; плох в описании поведения — сочетайте его с поведенческими запросами"
    ],
    "correctIndex": 3,
    "explanation": "Снапшоты фиксируют форму вывода (полезно против регрессий), но ничего не говорят о правильности взаимодействий, поэтому они дополняют поведенческие тесты, а не заменяют их.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "Что позволяет инспектировать браузерное расширение Svelte Devtools?",
    "options": [
      "Дерево компонентов с редактированием свойств и состояния в реальном времени во время разработки",
      "Только CSS-переменные",
      "Серверные журналы",
      "Артефакты сборки"
    ],
    "correctIndex": 0,
    "explanation": "Devtools монтирует инспектор дерева компонентов, связанный со средой разработки: можно просматривать и редактировать реактивное состояние и отслеживать, почему поддерево перерисовывается.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "Какова роль `$inspect` при отладке по сравнению с Devtools?",
    "options": [
      "Они одинаковы",
      "`$inspect` выводит реактивные значения в консоль из кода (удаляется в рабочей сборке); Devtools управляет состоянием вживую в интерфейсе браузера",
      "Devtools выводит только в консоль",
      "`$inspect` редактирует состояние в интерфейсе"
    ],
    "correctIndex": 1,
    "explanation": "`$inspect`/`{@debug}` на стороне кода отслеживают значения во времени; Devtools позволяют интерактивно вмешиваться в состояние — это взаимодополняющие средства отладки.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "runes"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "Почему Devtools требуют, чтобы приложение работало в режиме разработки?",
    "options": [
      "Не требуют — работают и в рабочей сборке",
      "Расширения блокируют рабочую сборку",
      "Среда разработки создаёт инструментацию (дерево компонентов и метаданные), которую читают Devtools; при рабочей сборке она удаляется",
      "Им нужны только карты исходников"
    ],
    "correctIndex": 2,
    "explanation": "Механизмы инспекции создаются только компилятором и средой разработки, поэтому рабочие сборки остаются компактными и без лазеек для редактирования состояния.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "Что помогает диагностировать отладочный вывод SvelteKit в режиме разработки (журналирование маршрутов и загрузок)?",
    "options": [
      "CSS",
      "Изображения",
      "Загрузку шрифтов",
      "Какие загрузки выполнялись, их время и данные, а также решения маршрутизации для каждого запроса (через панель разработки и журналы)"
    ],
    "correctIndex": 3,
    "explanation": "Инструменты разработки SvelteKit показывают выполнение загрузок для каждого запроса, поэтому на вопрос «почему эти данные не обновились?» можно ответить по консоли или панели.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "load-functions"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "Что помогает выявить `console.trace` внутри `$effect`?",
    "options": [
      "Какой путь в коде или изменение вызвали повторный запуск эффекта (контекст стека)",
      "Размер сборки",
      "Порядок в DOM",
      "Проблемы SEO"
    ],
    "correctIndex": 0,
    "explanation": "Эффекты перезапускаются по отслеживаемым причинам, которые по умолчанию не печатаются; трассировка и журналирование внутри эффекта показывают цепочку вызовов, вызвавшую запуск.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "Почему `console.log`/`$inspect` не должны попадать в рабочую сборку?",
    "options": [
      "Они замедляют набор текста",
      "Компилятор удаляет `$inspect`/`{@debug}` в рабочей сборке; случайные записи в консоль всё равно попадут туда, если их не отловить линтером или не удалить",
      "Они ломают серверный рендеринг",
      "Они незаконны"
    ],
    "correctIndex": 1,
    "explanation": "Отладочные помощники Svelte автоматически удаляются из рабочих сборок, но обычные записи в консоль остаются на вашей ответственности.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "О чём говорит предупреждение о несовпадении гидратации в режиме разработки?",
    "options": [
      "CSS не загрузился",
      "База данных недоступна",
      "Первый рендер на клиенте отличается от HTML сервера — ищите недетерминированный вывод рендера",
      "Маршрутизация отключена"
    ],
    "correctIndex": 2,
    "explanation": "Панель разработки сравнивает ожидаемый и фактический вывод гидратации, указывая на конкретный узел, где разошлись серверный и клиентский рендер.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "server-side-rendering"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "Как инструменты производительности браузера дополняют Svelte Devtools при зацикливании эффектов?",
    "options": [
      "Никак",
      "Инструменты производительности редактируют состояние",
      "Обнаружение циклов в Chrome работает автоматически",
      "Devtools показывают причинно-следственные связи состояния; трассировки производительности показывают стоимость кадров и длинные задачи — вместе они отличают логические циклы от перегрузки раскладки"
    ],
    "correctIndex": 3,
    "explanation": "Инструменты состояния объясняют, почему происходят обновления; трассировки производительности объясняют, чего они стоят, поэтому для диагностики циклов обычно нужны оба взгляда.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "Чего НЕ доказывает редактирование состояния в Devtools?",
    "options": [
      "Что поток событий приложения устанавливает это состояние корректно — ручные правки обходят обработчики и инварианты",
      "Что ошибка существует",
      "Ничего визуального",
      "Идентичность компонента"
    ],
    "correctIndex": 0,
    "explanation": "Живое редактирование служит для проверки гипотез («если бы здесь было указанное значение, отрисовался бы ожидаемый результат?»); настоящее исправление должно заставить код приложения получать это значение своими путями.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Какая переменная окружения SvelteKit управляет подробным журналированием серверных запросов в режиме разработки?",
    "options": [
      "Его включает `NODE_ENV=production`",
      "`DEBUG` влияет на внутреннее журналирование SvelteKit при разработке (наряду с обычным выводом в консоль)",
      "Журналирования нет",
      "Только через Devtools"
    ],
    "correctIndex": 1,
    "explanation": "SvelteKit выводит запросы и загрузки в терминал при разработке; переключение подробности отладки там (вместо догадок) ускоряет расследование загадок загрузки и маршрутизации.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "sveltekit"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "Что перехватывает предупреждение компилятора Svelte о доступности на этапе сборки?",
    "options": [
      "Медленный CSS",
      "Размер сборки",
      "Шаблоны вроде обработчиков клика на неинтерактивных элементах, отсутствующего alt-текста или меток и некорректного использования ARIA",
      "Ошибки типов"
    ],
    "correctIndex": 2,
    "explanation": "Компилятор статически отмечает типичные ошибки доступности (отсутствие интерактивной семантики, меток), чтобы их исправляли при написании кода.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Почему в приложениях Svelte кликабельный `<div>` лучше заменить на `<button>`?",
    "options": [
      "Кнопки лучше стилизованы",
      "У div не может быть обработчиков",
      "Svelte запрещает клики по div",
      "Настоящие кнопки бесплатно получают фокус и активацию с клавиатуры, роли и семантику отключённого состояния — а div всё это нужно собирать вручную"
    ],
    "correctIndex": 3,
    "explanation": "Нативные интерактивные элементы несут контракт доступности (участие в Tab-порядке, клавиши Enter/Space, роль), который пользовательским div приходится кропотливо воссоздавать и который обычно упускают.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "Что как минимум требуется для работы настраиваемого виджета с клавиатуры?",
    "options": [
      "Возможность получить фокус, видимый фокус и клавиши активации и навигации, соответствующие его роли (стрелки для ползунков и списков, Esc для закрытия)",
      "Только поддержка мыши",
      "Только порядок Tab",
      "Только имена для экранного диктора"
    ],
    "correctIndex": 0,
    "explanation": "Пользователям клавиатуры нужна полная модель взаимодействия: достижимость, видимый фокус и клавиши, соответствующие роли (практики WAI-ARIA), а не только обработчик клика.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "Для чего нужен `aria-live`?",
    "options": [
      "Для стилизации живых областей",
      "Для объявления изменений динамического содержимого (уведомлений, результатов) вспомогательным технологиям без перемещения фокуса",
      "Для событий, отправляемых сервером",
      "Для приостановки анимации"
    ],
    "correctIndex": 1,
    "explanation": "Живые области позволяют экранным дикторам озвучивать асинхронные обновления (результаты поиска, подтверждения сохранения), пока фокус остаётся на месте.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "Как связать ошибки формы с полями ввода для доступности?",
    "options": [
      "Только цветом",
      "Только через placeholder",
      "С помощью `aria-describedby`/`aria-invalid`, указывающих на текст ошибки, и текстовой метки для каждого поля",
      "Только глобальным объявлением"
    ],
    "correctIndex": 2,
    "explanation": "Программная связь (метка for=`id`, describedby для ошибок, состояние недействительности) делает ошибки находимыми для вспомогательных технологий и пользователей клавиатуры, а не только для зрячих.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "От чего защищает медиазапрос `prefers-reduced-motion`, если его учитывать?",
    "options": [
      "От медленных сетей",
      "От дальтонизма",
      "От санкций SEO",
      "От вестибулярного дискомфорта из-за крупных и долгих анимаций, параллакса и автоматически воспроизводимого движения"
    ],
    "correctIndex": 3,
    "explanation": "Сокращение или отключение движения по запросу пользователя предотвращает головокружение и тошноту от интерфейсов с обилием эффектов полёта и затухания.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "transitions"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Почему видимость фокуса (`:focus-visible`) — требование доступности, а не украшение?",
    "options": [
      "Пользователи клавиатуры ориентируются по индикатору фокуса; если его скрыть (outline:none без замены), положение становится непонятным",
      "Это выглядит современно",
      "Браузеры требуют этого для кликов",
      "Это улучшает SEO"
    ],
    "correctIndex": 0,
    "explanation": "Видимое кольцо фокуса — курсор пользователя клавиатуры. Удаление обводки без стилизованной замены лишает его ориентира.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "styling"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "Что даёт элементу формы правильная связь с `<label for>`?",
    "options": [
      "Только стилизацию",
      "Клик по метке фокусирует или активирует элемент, а его доступное имя автоматически берётся из текста метки",
      "Валидацию",
      "Отправку"
    ],
    "correctIndex": 1,
    "explanation": "Явная связь с меткой бесплатно даёт доступное имя и большую область нажатия — самый дешёвый способ улучшить доступность форм.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "Что ожидает доступность от управления фокусом при открытии модального окна?",
    "options": [
      "Фокус остаётся на фоновой кнопке-триггере",
      "Фокус полностью скрыт",
      "Фокус переходит в диалог, удерживается там, пока диалог открыт, и возвращается на триггер при закрытии",
      "Tab обходит всю страницу"
    ],
    "correctIndex": 2,
    "explanation": "Паттерн диалога: начальный фокус внутри, удержание при открытии, восстановление при закрытии, а также закрытие по Esc и семантика маркированного диалога.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "component-composition"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "Каково доступное имя кнопки только с иконкой?",
    "options": [
      "Только заголовок её SVG",
      "Имя её файла",
      "Ничего не нужно",
      "Текст из `aria-label` (или визуально скрытый текст), поскольку сама иконка имени не передаёт"
    ],
    "correctIndex": 3,
    "explanation": "Элементам управления только с иконкой нужно явное имя (`aria-label=\"Close\"`), иначе экранный диктор объявит бессмысленную «кнопку».",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "testing"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Почему скомпилированный код Svelte относительно мал по сравнению с фреймворками на виртуальном DOM?",
    "options": [
      "Среда выполнения виртуального DOM и сравнение не поставляются; императивный код каждого компонента почти не требует инфраструктуры фреймворка",
      "Он встраивает DOM в HTML",
      "CSS исключается",
      "Компоненты работают только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Компилятор переносит логику сравнения на этап сборки, поэтому среда выполнения — это сигналы и эффекты плюс точечный код работы с DOM, а значит, меньше JS для загрузки и выполнения.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "compiler"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "В чём главное преимущество мелкозернистой реактивности для больших списков?",
    "options": [
      "Списки рендерятся только на сервере",
      "Повторно выполняются только строки и эффекты, читающие изменённые данные, вместо сравнения всего списка или дерева",
      "Спискам не нужны ключи",
      "Узлы DOM повторно используются из кеша"
    ],
    "correctIndex": 1,
    "explanation": "Отслеживание сигналов ограничивает обновления зависимыми от изменённого значения, поэтому правка одной строки не перерисовывает соседние.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Как разделение кода по маршрутам помогает при начальной загрузке в SvelteKit?",
    "options": [
      "Никак",
      "Все маршруты всегда предзагружаются",
      "Сначала поставляются только компоненты и код загрузки посещённого маршрута; остальные маршруты подгружаются при навигации или предзагрузке",
      "Разделение отключает серверный рендеринг"
    ],
    "correctIndex": 2,
    "explanation": "Фрагменты для каждого маршрута уменьшают объём первой отрисовки; затем `data-sveltekit-preload-*` подтягивает вероятные следующие маршруты во время простоя или наведения.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "Что часто вызывает подтормаживание: эффекты, которые читают и записывают свойства раскладки на каждом кадре?",
    "options": [
      "Слишком много CSS",
      "Оптимизация компилятора",
      "Локальные стили",
      "Перегрузка раскладки: многократное чтение (offsetHeight) → запись → принудительный пересчёт в одном кадре"
    ],
    "correctIndex": 3,
    "explanation": "Чередование чтения и записи раскладки вызывает синхронные пересчёты; сначала соберите чтения, затем выполняйте записи (или используйте transform и ResizeObserver).",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "effect-runes"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "Почему в длинных часто переупорядочиваемых списках лучше ключевые блоки each?",
    "options": [
      "Строки сохраняют идентичность в DOM, поэтому перестановка или фильтрация затрагивает только перемещённые узлы, а не исправляет все позиции",
      "Ключи нужны для красоты",
      "Ключи сортируют автоматически",
      "Списки без ключей не умеют анимироваться"
    ],
    "correctIndex": 0,
    "explanation": "Стабильная идентичность сводит к минимуму перестройку DOM (и сохраняет фокус и состояние) — выигрыш в производительности и правильности растёт вместе со списком.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "loops"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "Что даёт анимация `will-change` и transform по сравнению с анимацией ширины и высоты?",
    "options": [
      "Ничего",
      "Анимацию в потоке композитора без раскладки и отрисовки на каждом кадре — более плавное движение на 60 кадрах в секунду",
      "Более крупные элементы",
      "Серверный рендеринг"
    ],
    "correctIndex": 1,
    "explanation": "Преобразования и прозрачность анимируются на композиторе; свойства раскладки пересчитывают страницу каждый кадр и теряют кадры на загруженных страницах.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "animations"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "Как ленивое вычисление `$derived` экономит работу в панелях мониторинга?",
    "options": [
      "Оно пропускает проверку типов",
      "Оно кеширует на диск",
      "Дорогие вычисления для скрытых или нечитаемых панелей ничего не стоят, пока их не покажут или не прочитают",
      "Оно предзагружает данные"
    ],
    "correctIndex": 2,
    "explanation": "Производные значения вычисляются по запросу, только когда видимый эффект или узел DOM читает их, поэтому виджеты за пределами экрана не тратят процессор на каждое изменение состояния.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "derived-runes"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "В чём компромисс производительности между сохранением скрытой панели в дереве (CSS visibility) и её уничтожением через `{#if}`?",
    "options": [
      "Компромисса нет",
      "Уничтожение всегда быстрее",
      "Скрытие через CSS автоматически приостанавливает JS",
      "Смонтированная панель сохраняет состояние и фокус и мгновенно показывается снова, но тратит ресурсы на эффекты и таймеры, пока скрыта; уничтоженная экономит ресурсы, но состояние приходится создавать заново"
    ],
    "correctIndex": 3,
    "explanation": "Выбор для каждой панели: дешёвое содержимое без состояния → уничтожать; дорогое и хранящее состояние (видео, canvas, редактор) → оставить смонтированным и приостанавливать его эффекты, пока панель скрыта.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "Зачем проверять импорты тяжёлых библиотек в приложениях Svelte?",
    "options": [
      "Именованные импорты из пакетов ESM позволяют сборщикам отбрасывать неиспользуемый код; импорт всей библиотеки по умолчанию может притащить всё",
      "Svelte не умеет удалять неиспользуемый код",
      "Библиотеки работают только на сервере",
      "CSS преобладает"
    ],
    "correctIndex": 0,
    "explanation": "Удаление неиспользуемого кода зависит от формы импорта и флагов sideEffects в пакете; импортируя только нужное, вы сохраняете фрагменты маршрутов компактными.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "В чём компромисс стратегии `preload-data` при наведении и попадании в область видимости?",
    "options": [
      "SEO ради скорости",
      "Пропускная способность и процессорное время на предзагрузку вероятных следующих маршрутов против более быстрой субъективной навигации, когда прогноз верен",
      "Корректность CSS",
      "Серверный рендеринг полностью"
    ],
    "correctIndex": 1,
    "explanation": "Предзагрузка переносит задержку на моменты простоя; цена — спекулятивные запросы, которые могут оказаться потраченными впустую при неверном прогнозе.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "Какова ответственность адаптера SvelteKit во время деплоя?",
    "options": [
      "Написание компонентов",
      "Минификация CSS",
      "Адаптация результата сборки под целевую площадку хостинга (Node-сервер, статические файлы, функции Vercel/Netlify/Cloudflare…)",
      "Генерация типов"
    ],
    "correctIndex": 2,
    "explanation": "Одна кодовая база — множество сред выполнения: адаптер формирует серверный, предустановочный или статический вывод, который ожидает каждая платформа; настраивается в `svelte.config.js`.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "Какой адаптер подходит для полностью статического сайта без серверных эндпоинтов и загрузок?",
    "options": [
      "adapter-node",
      "всегда adapter-auto",
      "Адаптер не нужен",
      "adapter-static (все маршруты можно пререндерить)"
    ],
    "correctIndex": 3,
    "explanation": "adapter-static формирует пререндеренные HTML и ресурсы для любого статического хостинга, когда каждый маршрут можно собрать заранее, — серверная среда выполнения не нужна.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "Что ломает статический деплой: загрузка в `+page.server.js`, получающая данные на каждый запрос?",
    "options": [
      "Статический вывод создаётся во время сборки; серверные загрузки, зависящие от запроса, невозможно пререндерить для анонимного статического хостинга",
      "Ничего",
      "Ломается CSS",
      "Ломается маршрутизация"
    ],
    "correctIndex": 0,
    "explanation": "Секреты и данные сессии на каждый запрос требуют работающего сервера (или функций платформы через подходящий адаптер) — статические файлы отдают всем один и тот же заранее заготовленный ответ.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "Что создаёт adapter-node?",
    "options": [
      "Только статическую папку",
      "Автономный сервер Node.js (`build/`), который запускается через `node build` (с переменными окружения `PORT`/`HOST`)",
      "Автоматически образ Docker",
      "Функции периферийных вычислений"
    ],
    "correctIndex": 1,
    "explanation": "adapter-node собирает самодостаточный сервер для виртуальных машин и контейнеров, настраиваемый во время выполнения через переменные окружения вида PORT/HOST/ORIGIN.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "Что делает `adapter-auto`, когда платформа не обнаружена?",
    "options": [
      "Угадывает Vercel",
      "Устанавливает Node",
      "Откатывается (с предупреждением) к почти пустому или статическому выводу и предлагает выбрать конкретный адаптер",
      "Отключает SSR"
    ],
    "correctIndex": 2,
    "explanation": "Автоопределение охватывает известные платформы; в остальных случаях оно предупреждает, а не молча предполагает, — выбирайте явный адаптер для воспроизводимых деплоев.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "Чем отличаются переменные окружения в серверном коде и конфигурация, доступная клиенту, в SvelteKit?",
    "options": [
      "Все переменные окружения публичны",
      "Клиентские переменные встраиваются при сборке, серверные доступны во время выполнения — одинаковая открытость",
      "Системы переменных окружения нет",
      "`$env/dynamic/private` доступен только серверу; в браузер попадают лишь переменные с префиксом `PUBLIC_` (через `$env/dynamic/public`)"
    ],
    "correctIndex": 3,
    "explanation": "Разделение на приватные и публичные переменные задаёт границу секретности: ключи API хранятся в серверных модулях и окружении, а публикуемая конфигурация явно помечается префиксом для клиента.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "Какую задачу решает `paths.base` в конфигурации при деплое проектного сайта (например, GitHub Pages по подпути)?",
    "options": [
      "Добавление подпути в начало всех URL ресурсов и ссылок, чтобы приложение работало при отдаче из `/<repo>/`",
      "SEO",
      "Параметры маршрутизации",
      "Хеширование CSS"
    ],
    "correctIndex": 0,
    "explanation": "Когда приложение размещено по подпути, а не в корне домена, `paths.base` (и относительные пути к ресурсам) сохраняет корректное разрешение URL.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "Почему секреты никогда не должны находиться в модулях из `$lib`, импортируемых клиентом?",
    "options": [
      "TypeScript запрещает там строки",
      "Всё, что импортирует клиентский код, попадает в сборку и отправляется в браузеры, — секреты в нём становятся публичными",
      "Их удаляют автоматически",
      "Файлы только для разработки безопасны"
    ],
    "correctIndex": 1,
    "explanation": "Попадание в сборку означает раскрытие: учётные данные должны храниться в серверных модулях (`*.server.js` и приватном окружении), а не в коде, который скачивает браузер.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "Что должно быть верно для каждого маршрута, чтобы adapter-static сработал?",
    "options": [
      "Маршруты свободно используют серверные загрузки",
      "SSR должен быть отключён глобально",
      "Каждая страница и эндпоинт должны пререндериться во время сборки (без серверных данных на каждый запрос)",
      "Приложению нужна база данных"
    ],
    "correctIndex": 2,
    "explanation": "Статические адаптеры заготавливают ответы при сборке: любой маршрут, которому нужны данные во время запроса (сессии, живая база данных), либо терпит неудачу, либо должен быть переделан на загрузку на стороне клиента.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "Какая проверка доказывает, что сборку SvelteKit можно задеплоить, ещё до отправки?",
    "options": [
      "Только то, что `npm run dev` выглядит правильно",
      "Проверка состояния git",
      "Открытие редактора",
      "`npm run build` с выбранным адаптером проходит успешно, и (для node) `node build` отдаёт приложение / (для статики) папка вывода отдаётся корректно"
    ],
    "correctIndex": 3,
    "explanation": "Режим разработки скрывает проблемы деплоя (SSR, пререндеринг, окружение); сборка с настоящим адаптером и запуск её вывода — это репетиция деплоя.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 901,
    "type": "practical",
    "question": "Смонтированы два экземпляра этого компонента. Что покажет каждый `<p>` после нажатия кнопки в первом экземпляре?\n\n```svelte\n<script>\n  let count = $state(0);\n</script>\n<button onclick={() => count++}>+</button><p>{count}</p>\n```",
    "options": [
      "Первый покажет 1, второй всё ещё 0 (состояние на экземпляр)",
      "Оба покажут 1 (общее состояние модуля)",
      "Оба останутся 0",
      "Второй покажет 1 с задержкой"
    ],
    "correctIndex": 0,
    "explanation": "`$state` в скрипте экземпляра создаётся для каждого экземпляра отдельно, поэтому нажатие кнопки меняет счётчик только этого экземпляра; DOM и эффекты другого экземпляра от него не зависели.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 902,
    "type": "practical",
    "question": "Счётчик использует состояние модуля. Что произойдёт, когда прибавит вторая кнопка?\n\n```svelte\n<script module>\n  let total = $state(0);\n</script>\n<script>\n  export const inc = () => total++;\n</script>\n<button onclick={inc}>+</button><p>{total}</p>\n```",
    "options": [
      "Каждый экземпляр хранит свой total",
      "Оба экземпляра делят один `total`, и оба абзаца обновляются вместе",
      "Переменные модуля не могут быть реактивными",
      "Обновляется только экземпляр, в котором нажали"
    ],
    "correctIndex": 1,
    "explanation": "Код верхнего уровня `<script module>` выполняется один раз при загрузке модуля, поэтому `$state` там — единственный общий источник, который читает каждый экземпляр.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 903,
    "type": "practical",
    "question": "Какой импорт подходит для этого файла компонента в приложении Vite?\n\n```svelte\n<!-- src/lib/Card.svelte -->\n<script>let { title } = $props();</script><h2>{title}</h2>\n```",
    "options": [
      "`import Card from './Card.js'`",
      "`import { Card } from './Card.svelte'`",
      "`import Card from './Card.svelte'`",
      "`require('./Card')`"
    ],
    "correctIndex": 2,
    "explanation": "Экспорт по умолчанию компонента `.svelte` — это конструктор компонента (скомпилированный плагином Vite), поэтому путь импорта должен включать расширение `.svelte`, а импорт должен быть импортом по умолчанию.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "vite-plugin"
    ]
  },
  {
    "id": 904,
    "type": "practical",
    "question": "Стили после монтирования: какой элемент получит локальный стиль `h2 { color: red }` из этого файла?\n\n```svelte\n<h2>Hi</h2>\n<style>h2 { color: red; }</style>\n```\nесли он используется внутри родителя, который также отрисовывает собственный `<h2>`.",
    "options": [
      "И дочерний, и родительский `<h2>`",
      "Никакой — блоки стилей инертны",
      "Только если родитель импортирует стиль",
      "Только `<h2>`, написанный в этом компоненте (компилятор привязывает его селекторы хешем к собственным элементам)"
    ],
    "correctIndex": 3,
    "explanation": "Класс-хеш добавляется только к элементам, созданным разметкой этого компонента; собственный `<h2>` родителя имеет другую область действия и остаётся нетронутым.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "components",
      "styling"
    ]
  },
  {
    "id": 905,
    "type": "practical",
    "question": "У компонента макета есть разметка children, которая читает переменную, определённую только в родителе. Что завершает приведённый ниже фрагмент, чтобы он скомпилировался?\n\n```svelte\n<!-- Layout.svelte -->\n<script>let { children } = $props();</script>\n<main>{@render children()}</main>\n<!-- Parent: -->\n<Layout><p>{user.name}</p></Layout>\n```",
    "options": [
      "Ничего — он работает как есть, фрагмент разрешается в области видимости родителя",
      "Добавить `user` как проп в Layout",
      "Обернуть children в стор",
      "Использовать вместо этого `<slot>`"
    ],
    "correctIndex": 0,
    "explanation": "Фрагменты замыкаются на область видимости, где они определены (родительскую), поэтому `user` разрешается там, где написана разметка, хотя отрисовывает её Layout.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "components",
      "snippets"
    ]
  },
  {
    "id": 906,
    "type": "practical",
    "question": "Этот компонент используется дважды как `<Badge text=\"New\"/>`. Что отрисуется?\n\n```svelte\n<script>let n = 0; let { text } = $props(); n++;</script>\n<span>{text} #{n}</span>\n```",
    "options": [
      "Первый `#1`, второй `#2` (общее состояние)",
      "Два элемента span, оба заканчиваются на `#1` (скрипт экземпляра выполняется для каждого экземпляра, каждый раз начиная с 0)",
      "Оба `#2`",
      "Ошибка компиляции из-за изменения во время инициализации"
    ],
    "correctIndex": 1,
    "explanation": "При каждом монтировании скрипт экземпляра выполняется заново: `n` начинается с 0 и увеличивается до 1 независимо в обоих экземплярах.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components"
    ]
  },
  {
    "id": 907,
    "type": "practical",
    "question": "Модуль счётчика `.svelte.ts` импортируется двумя компонентами. Обе кнопки вызывают `counter.inc()`. После двух нажатий (по одному в каждом компоненте) общий `<p>` в каждом покажет:\n\n```svelte\n// counter.svelte.ts\nexport const counter = { n: $state(0), inc() { this.n++; } };\n```",
    "options": [
      "0 в обоих (модули не делят состояние)",
      "1 в каждом",
      "2 в обоих (один и тот же реактивный экземпляр модуля)",
      "Зависит от порядка импорта"
    ],
    "correctIndex": 2,
    "explanation": "Синглтоны модуля вычисляются один раз: оба компонента импортируют один и тот же объект `counter`, поле `$state` которого является общим реактивным источником.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "state-runes"
    ]
  },
  {
    "id": 908,
    "type": "practical",
    "question": "Какой фрагмент правильно регистрирует это как пользовательский элемент, пригодный для `<my-widget>` в обычном HTML?\n\n```svelte\n<svelte:options customElement=\"my-widget\"/>\n<script>let { label = 'Hi' } = $props();</script><span>{label}</span>\n```",
    "options": [
      "Работает только после ручного добавления `tagName`",
      "Пользовательским элементам нужен файл-обёртка `.js`",
      "Вместо этого он станет `<MyWidget>`",
      "Уже работает — `<my-widget>` и есть тег пользовательского элемента"
    ],
    "correctIndex": 3,
    "explanation": "Опция `customElement` указывает компилятору обернуть компонент в веб-компонент, зарегистрированный под этим именем тега.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 909,
    "type": "practical",
    "question": "Родитель явно передаёт фрагмент как проп. Что отрисуется внутри `Wrap`?\n\n```svelte\n<!-- Parent -->\n{#snippet footer()}<small>bye</small>{/snippet}\n<WrapTODO {footer} />\n<!-- Wrap -->\n<script>let { footer } = $props();</script><div>{@render footer()}</div>\n```",
    "options": [
      "`<small>bye</small>` отрисуется там, где Wrap его вызовет",
      "Буквальный текст 'bye' без стилей",
      "Ничего — фрагменты не могут быть пропами",
      "Ошибка: footer не является компонентом"
    ],
    "correctIndex": 0,
    "explanation": "Значения фрагментов являются полноценными пропами; Wrap отрисовывает определённый родителем фрагмент в выбранном месте.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "components",
      "snippets"
    ]
  },
  {
    "id": 910,
    "type": "practical",
    "question": "Перестановка блоков в этом файле вызывает ошибку, только если...\n\n```svelte\n<style>p{color:blue}</style>\n<p>text</p>\n<script>let x = 1;</script>\n```",
    "options": [
      "Скрипт должен быть первым",
      "Никогда — порядок блоков свободный, это компилируется и отрисовывает синий 'text'",
      "Стиль должен быть последним",
      "Разметка должна идти первой"
    ],
    "correctIndex": 1,
    "explanation": "Компилятор распознаёт регионы верхнего уровня в любом порядке; скрипт после разметки всё равно инициализируется до отрисовки в скомпилированном выводе.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-files",
    "topics": [
      "components",
      "compiler"
    ]
  },
  {
    "id": 911,
    "type": "practical",
    "question": "Что содержит этот абзац во время выполнения?\n\n```svelte\n<script>let html = '<b>Bold</b>';</script>\n<p>{@html html}</p>\n```",
    "options": [
      "Буквальный текст `<b>Bold</b>`",
      "Текст 'undefined'",
      "Жирный текст (теги разобраны как HTML)",
      "Экранированная строка `&lt;b&gt;`"
    ],
    "correctIndex": 2,
    "explanation": "`{@html}` вставляет строку как разметку, а не как текст, поэтому `<b>` создаёт настоящий жирный элемент — только для доверенного ввода.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "Внутри блока each что делает доступным `{@const label}` во фрагменте ниже?\n\n```svelte\n{#each users as u}\n  {@const label = u.name.toUpperCase()}\n  <li>{label}</li>\n{/each}\n```",
    "options": [
      "`label` для всего компонента после цикла",
      "Ничего — `@const` доступен только в скрипте",
      "Глобальную константу",
      "`label` только в области видимости блока этой итерации"
    ],
    "correctIndex": 3,
    "explanation": "`{@const}` имеет область действия блока и пересчитывается на каждой итерации — идиома локального для цикла производного имени.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "loops"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "Какой текст будет выведен для фрагмента JSON, показанного пользователям?\n\n```svelte\n<p>Use {'{'} \"key\": 1 {'}'}</p>\n```",
    "options": [
      "`Use { \"key\": 1 }` с буквальными фигурными скобками",
      "Ошибка компиляции",
      "Ничего после 'Use'",
      "`Use undefined`"
    ],
    "correctIndex": 0,
    "explanation": "Выражения в фигурных скобках `{'{'}` выводят буквальные скобки — стандартный способ экранирования при показе фигурных скобок JSON или кода в тексте.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "Какой элемент получит класс `active`, когда `tab` равен 'settings'?\n\n```svelte\n<script>let tab = $state('settings');</script>\n<button class=\"tab\" class:active={tab === 'settings'}>Settings</button>\n```",
    "options": [
      "Никакой — директивы класса заменяют статические классы",
      "Кнопка (статический 'tab' плюс условный 'active')",
      "Только если tab истинно, а строка 'settings' не подходит",
      "Ошибка компиляции из-за смешивания"
    ],
    "correctIndex": 1,
    "explanation": "`class:` переключает только свой класс и сочетается со статическим `class=\"tab\"`, уже присутствующим.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "styling"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "Компонент добавляет заголовок страницы через разметку. Какой тег правильный?\n\n```svelte\n<svelte:head><title>Dashboard</title></svelte:head>\n<main>...</main>\n```",
    "options": [
      "Он отрисовывает невидимый `<title>` внутри `<main>`",
      "Содержимое head отбрасывается в компонентах",
      "Это поднимает `<title>` в head документа в любом месте, где монтируется компонент",
      "Нужен `bind:` на заголовке"
    ],
    "correctIndex": 2,
    "explanation": "Содержимое `<svelte:head>` переносится компилятором и средой выполнения в настоящий head документа, поэтому любой смонтированный компонент может добавлять теги head.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "components"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "Передача неизвестных атрибутов кнопке: какая разметка это делает?\n\n```svelte\n<script>let { label, ...rest } = $props();</script>\n<button {...rest}>{label}</button>\n```",
    "options": [
      "`bind:rest` связывает их двусторонне",
      "`{rest}` отрисовывает объект как текст",
      "Ничего — rest нельзя использовать в разметке",
      "`{...rest}` разворачивает оставшиеся пропы как атрибуты"
    ],
    "correctIndex": 3,
    "explanation": "Разворачивание применяет каждое свойство rest как атрибут или проп — стандартный шаблон передачи через компонент-обёртку.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "props"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "Тег, управляемый данными: `kind` равен 'section'. Какой элемент отрисуется?\n\n```svelte\n<script>let { kind } = $props();</script>\n<svelte:element this={kind} class=\"box\">Hi</svelte:element>\n```",
    "options": [
      "Элемент `<section class=\"box\">`",
      "Буквальный тег `<svelte:element>` в DOM",
      "Ничего — динамические теги не поддерживаются",
      "Заглушка-комментарий"
    ],
    "correctIndex": 0,
    "explanation": "`<svelte:element this={kind}>` создаёт элемент, имя которого `kind` принимает во время выполнения.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "Что отрисуется, когда `maybe` равен `undefined`?\n\n```svelte\n<script>let maybe;</script>\n<p>[{maybe}]</p>\n```",
    "options": [
      "`[undefined]`",
      "`[]` — нулевое значение интерполируется как пустое",
      "`[null]`",
      "Ошибка времени выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Нулевые значения выражений дают пустой текстовый узел между скобками.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "```\n{@debug pair}\n```\n\nдобавлен под счётчиком. Когда обновляется вывод в консоли?",
    "options": [
      "Один раз во время компиляции",
      "При каждом клике где угодно",
      "Каждый раз, когда компонент обновляется и `pair` меняется (только в разработке, удаляется в рабочей сборке)",
      "Никогда — отладочные теги инертны"
    ],
    "correctIndex": 2,
    "explanation": "`{@debug}` выводит именованные значения при обновлениях в сборках для разработки и удаляется в рабочей сборке.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "devtools"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "Комментарий\n\n```\n<!-- draft -->\n```\n\nв разметке: что попадает в браузер?",
    "options": [
      "Комментарий всегда сохраняется дословно",
      "Он становится текстовым узлом 'draft'",
      "Он ломает парсер",
      "Компилятор по умолчанию отбрасывает HTML-комментарии (если только они не сохраняются опциями)"
    ],
    "correctIndex": 3,
    "explanation": "Комментарии разметки поглощаются парсером и по умолчанию не выводятся, что сохраняет рабочий HTML чистым.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "template-syntax",
      "compiler"
    ]
  },
  {
    "id": 921,
    "type": "practical",
    "question": "Что отрендерится после одного нажатия на кнопку?\n\n```svelte\n<script>\n  let n = $state(1);\n  let doubled = $derived(n * 2);\n</script>\n<button onclick={() => n++}>inc</button>\n<p>{n}/{doubled}</p>\n```",
    "options": [
      "`2/4` — производное значение лениво пересчитывается для эффекта абзаца",
      "`1/2` — производное значение вычисляется только один раз при создании",
      "`2/2`",
      "Переменная doubled показывает 'undefined'"
    ],
    "correctIndex": 0,
    "explanation": "Эффект абзаца читает оба сигнала после нажатия; `n` равен 2, а устаревшее производное значение при чтении пересчитывается до 4.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 922,
    "type": "practical",
    "question": "Внутри эффекта `untrack()` оборачивает чтение `theme`. Что произойдёт, если изменится только `theme`?\n\n```svelte\n<script>\n  let theme = $state('light'); let clicks = $state(0);\n  $effect(() => { clicks; untrack(() => theme); log(theme); });\n</script>\n```",
    "options": [
      "Эффект перезапускается (theme отслеживается неявно)",
      "Эффект НЕ перезапускается при изменении только theme — неотслеживаемое чтение ни на что не подписывается",
      "Эффект больше вообще никогда не запускается",
      "Переменная theme становится нереактивной глобально"
    ],
    "correctIndex": 1,
    "explanation": "`untrack` подсматривает текущее значение theme, не регистрируя зависимость, поэтому повторно запустить эффект может только отслеживаемый `clicks`.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "Массив `$state` изменяется через `push`. Какой вывод обновится реактивно?\n\n```svelte\n<script>let items = $state(['a']);</script>\n<button onclick={() => items.push('b')}>add</button>\n{#each items as i}<span>{i}</span>{/each}\n```",
    "options": [
      "Ни один элемент span не появится до переприсваивания",
      "Только после навигации",
      "Появится второй элемент span 'b' (проксированный массив уведомляет читателей length и индексов)",
      "Блок each выдаёт ошибку на push"
    ],
    "correctIndex": 2,
    "explanation": "Прокси `$state` отслеживает length и индексы, поэтому push уведомляет эффект блока each, который добавляет новую строку.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "Проверка ромбовидной зависимости: что покажет абзац после того, как `a` станет 10?\n\n```svelte\n<script>\n  let a = $state(1);\n  let b = $derived(a + 1);\n  let c = $derived(a * 10);\n  let d = $derived(b + c);\n</script>\n<button onclick={() => a = 10}>go</button><p>{d}</p>\n```",
    "options": [
      "`12` (одна устаревшая ветвь: 11 + 1)",
      "`101`",
      "`11`",
      "`111` (b=11, c=100, согласованный результат)"
    ],
    "correctIndex": 3,
    "explanation": "Сигналы с проталкиванием и вытягиванием согласовывают весь граф до запуска эффектов: b и c оба отражают a=10, поэтому d равно 11+100=111 без промежуточного рассогласования.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 925,
    "type": "practical",
    "question": "Вызов `flushSync(() => count++)` с последующим немедленным чтением абзаца из DOM даёт:\n\n```svelte\n<script>let count = $state(0);</script>\n<button onclick={() => { flushSync(() => count++); seen = para.textContent; }}>x</button>\n<p bind:this={para}>{count}</p>\n```",
    "options": [
      "Новое значение '1' — flushSync принудительно выполнил эффекты и DOM до возврата",
      "Старое значение '0' (сброс асинхронный)",
      "Ошибку: flushSync доступен только на сервере",
      "`seen` остаётся undefined"
    ],
    "correctIndex": 0,
    "explanation": "`flushSync` синхронно выполняет ожидающие эффекты, поэтому последующие чтения DOM видят текст после обновления.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "Эффект логирует только при монтировании, хотя `price` меняется при чтении в разметке. Почему?\n\n```svelte\n<script>\n  let price = $state(5);\n  $effect(() => { console.log(untrack(() => price)); });\n</script>\n<button onclick={() => price++}>up</button><p>{price}</p>\n```",
    "options": [
      "Эффекты не могут читать $state",
      "Единственное чтение находится внутри `untrack`, поэтому эффект ни на что не подписывается и выполняется один раз",
      "price нереактивен внутри эффектов",
      "console.log вырезается"
    ],
    "correctIndex": 1,
    "explanation": "Без отслеживаемых чтений у эффекта нет зависимостей: он выполняется один раз после монтирования и больше никогда.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactivity",
      "effect-runes"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "Производное значение читается в двух эффектах после одного изменения. Сколько раз выполнится его функция?\n\n```svelte\n<script>\n  let n = $state(2);\n  let expensive = $derived.by(() => { runs++; return n * 100; });\n</script>\n```",
    "options": [
      "Один раз на каждый читающий эффект",
      "Никогда — производные значения навсегда ленивы",
      "Один раз за цикл выполнения (с кешированием), а не один раз на читателя",
      "Один раз на рендер всего приложения"
    ],
    "correctIndex": 2,
    "explanation": "Мемоизация на каждый цикл устаревания: первый читатель пересчитывает и кеширует, второй переиспользует результат, пока не изменится зависимость.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactivity",
      "derived-runes"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "Легаси-версия `$:` для «двойного отображения»: что покажется после того, как `n` станет 5?\n\n```svelte\n<script>\n  let n = 1;\n  $: doubled = n * 2;\n</script>\n<button onclick={() => n = 5}>set</button><p>{doubled}</p>\n```",
    "options": [
      "`2` — легаси-метки выполняются один раз",
      "`undefined` в легаси-режиме",
      "Ошибка компиляции из-за смешивания режимов",
      "`10` — реактивный оператор перезапускается до обновления, когда n переприсваивается"
    ],
    "correctIndex": 3,
    "explanation": "Присваивание `n` запускает оператор `$:` до фазы обновления, поэтому разметка видит doubled=10.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "Тот же легаси-компонент, но обработчик мутирует вместо переприсваивания:\n\n```\nonclick={() => obj.x++}\n```\n\nпри обычном `let obj = {x:1}` и `$: doubled = obj.x*2`. Что произойдёт?",
    "options": [
      "Ничего не обновится — легаси-реактивность основана на присваивании; `obj` не переприсваивается",
      "doubled обновится до 4 (легаси проксирует объекты)",
      "Выбросит исключение на этапе компиляции",
      "doubled обновится после tick"
    ],
    "correctIndex": 0,
    "explanation": "Без переприсваивания инвалидация компилятора не срабатывает; легаси-код должен переприсваивать (`obj = {...obj}`) — в отличие от прокси `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactivity",
      "reactive-statements"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "Внутри обработчика `$state` читается напрямую в `console.log` после +1: какое значение будет залогировано?\n\n```svelte\n<script>let n = $state(0);</script>\n<button onclick={() => { n++; console.log(n); }}>x</button>\n```",
    "options": [
      "Всегда предыдущее значение (состояние обновляет только представление, и то асинхронно)",
      "`1` — сама переменная обновляется синхронно; планируются только эффекты DOM",
      "undefined вне эффектов",
      "Устаревший снимок с момента монтирования"
    ],
    "correctIndex": 1,
    "explanation": "Запись немедленно обновляет значение сигнала; планирование касается эффектов DOM, а не текущего читаемого значения переменной.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "reactivity",
      "state-runes"
    ]
  },
  {
    "id": 931,
    "type": "practical",
    "question": "Когда выполняется этот легаси-блок?\n\n```svelte\n<script>\n  let count = 0;\n  $: console.log('count is', count);\n</script>\n<button on:click={() => count++}>+</button>\n```",
    "options": [
      "Только при монтировании",
      "Никогда — console вырезается",
      "При монтировании и перед каждым обновлением после переприсваивания `count`",
      "Только во время серверного рендеринга"
    ],
    "correctIndex": 2,
    "explanation": "Реактивные операторы выполняются при инициализации и при каждом переприсваивании упомянутой реактивной переменной, до обновления DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "После двух нажатий абзац показывает:\n\n```svelte\n<script>\n  let items = [1];\n  $: doubled = items.map(i => i * 2);\n</script>\n<button on:click={() => items.push(2)}>add</button>\n<p>{doubled}</p>\n```",
    "options": [
      "`[2,4]` — push отслеживается",
      "Ошибку",
      "`undefined`",
      "`[2]` — мутация не запускает легаси-реактивность"
    ],
    "correctIndex": 3,
    "explanation": "`items` никогда не переприсваивается, поэтому блок `$:` не перезапускается; для исправления нужно `items = [...items, 2]` (или переход на `$state`).",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "state-runes"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "При переносе блока ниже на руны какой вариант правильно заменяет чистое производное значение?\n\n```svelte\n<script>\n  let price = $state(10); let qty = $state(3);\n  $: total = price * qty;\n</script>\n```",
    "options": [
      "`let total = $derived(price * qty)`",
      "`$effect(() => { total = price * qty; })`",
      "`let total = $state(price * qty)`",
      "`$: total = price * qty` без изменений"
    ],
    "correctIndex": 0,
    "explanation": "Чистые вычисления должны быть в `$derived`; `$state(initial)` зафиксировал бы первое произведение, а копирование через эффект добавляет лишние циклы.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "reactive-statements",
      "derived-runes"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "Легаси-блок `$:` читает `window.innerWidth`. Во время серверного рендеринга он:\n\n```svelte\n<script>\n  $: w = typeof window !== 'undefined' ? window.innerWidth : 0;\n</script>\n```",
    "options": [
      "Упадёт, потому что `$:` никогда не выполняется на сервере",
      "Выполнится во время серверного рендера, и защита даст 0, затем обновится в клиентских обработчиках resize",
      "Обратится к `window` с автоматическим полифилом",
      "Полностью вырежет блок"
    ],
    "correctIndex": 1,
    "explanation": "Защита здесь и есть шаблон выживания при серверном рендеринге: `$:` выполняется и во время начального серверного рендера, поэтому браузерные глобалы нужно защищать.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "server-side-rendering"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "Проверка порядка: легаси производное значение `full` используется в разметке. После изменения `first` каково `full`, когда выполняется эффект абзаца?",
    "options": [
      "Устаревшее (предыдущее значение first)",
      "undefined до следующего tick",
      "Свежее — операторы `$:` выполняются до фазы обновления DOM",
      "Зависит от порядка объявления, возможна паника"
    ],
    "correctIndex": 2,
    "explanation": "Реактивные операторы упорядочены перед рендерингом, таков их контракт: производные значения корректны, когда их читают разметка или эффекты.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "Какие переменные входят в набор триггеров этого блока `$:`?\n\n```svelte\n<script>\n  let a = 1; let b = 2; let c = 3;\n  $: doubled = a * 2;\n</script>\n```\n\n(нажатие переприсваивает только `b` или `c`)",
    "options": [
      "`a`, `b` и `c` (все переменные компонента)",
      "Сам `doubled`",
      "Никакие — меткам нужны массивы",
      "Только `a` — зависимости определяются чтениями"
    ],
    "correctIndex": 3,
    "explanation": "Триггерами являются упомянутые реактивные чтения (`a`); посторонние переприсваивания не перезапускают блок.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "reactivity"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "Перевод легаси-логирования через `$:` на руны — правильная форма:\n\n```svelte\n<script>\n  let name = $state('Ada');\n  // was: $: console.log(name);\n</script>\n```",
    "options": [
      "`$effect(() => { console.log(name); })`",
      "`let logged = $derived(console.log(name))`",
      "`$state(() => console.log(name))`",
      "Оставить `$:` — логированию нужен легаси"
    ],
    "correctIndex": 0,
    "explanation": "Побочные эффекты (логирование) помещаются в `$effect`, который перезапускается, отслеживая `name`; `$derived` предназначен для чистых значений.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "reactive-statements",
      "effect-runes"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "Компонент смешивает\n\n```\nlet x = $state(0)\n```\n\nс меткой `$:`. Что верно?",
    "options": [
      "Обе системы работают вместе в одном компоненте",
      "Использование руны переводит компонент в режим рун — обычный `let` нереактивен, а `$:` не является моделью",
      "Побеждает `$:`, а руны игнорируются",
      "Компилируется в легаси только с предупреждениями"
    ],
    "correctIndex": 1,
    "explanation": "Режим задаётся для каждого компонента: любое использование руны целиком включает семантику рун.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "reactive-statements",
      "runes"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "Легаси-шаблон защиты: не дать побочному эффекту `$:` выполниться при первом рендере. Какой фрагмент идиоматичен?\n\n```svelte\n<script>\n  let started = false;\n  $: if (started) { /* run */ }\n</script>\n```",
    "options": [
      "Удалить метку `$:`",
      "Перенести это в разметку",
      "Обернуть тело в `if (started)` и правильно установить `started` и значение",
      "Использовать `untrack`"
    ],
    "correctIndex": 2,
    "explanation": "Поскольку реактивные операторы выполняются и при инициализации, флаг started (или переменная пропуска первого запуска) — стандартная защита для эффектов, нужных только при монтировании.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements",
      "lifecycle"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "После переприсваивания `user = { name: 'Grace' }` в легаси-режиме\n\n```\n$: greeting = 'Hi ' + user.name\n```\n\nполучится:",
    "options": [
      "`Hi <old>` навсегда (объекты по значению)",
      "Ошибка компиляции: вложенная мутация",
      "Пустая строка",
      "`Hi Grace` при следующем обновлении (переприсваивание запускает)"
    ],
    "correctIndex": 3,
    "explanation": "Переприсваивание инвалидирует `user`, и блок повторно выполняется до обновления с именем из нового объекта.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-overview",
    "topics": [
      "reactive-statements"
    ]
  },
  {
    "id": 941,
    "type": "practical",
    "question": "Родитель не передаёт `label`. Что отрендерится?\n\n```svelte\n<!-- Child -->\n<script>let { label = 'Save' } = $props();</script>\n<button>{label}</button>\n<!-- Parent: <Child/> -->\n```",
    "options": [
      "Кнопка с надписью 'Save' (значение по умолчанию, если проп не задан)",
      "Пустая кнопка",
      "'undefined'",
      "Ошибка компиляции"
    ],
    "correctIndex": 0,
    "explanation": "Значения по умолчанию при деструктуризации применяются, когда проп опущен или равен undefined, поэтому кнопка получает запасной текст.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "Почему `bind:count` у родителя не компилируется здесь?\n\n```svelte\n<!-- Child -->\n<script>let { count } = $props();</script>\n<!-- Parent: <Child bind:count={n}/> -->\n```",
    "options": [
      "Родители не могут привязывать числа",
      "`count` не объявлен как `$bindable()`, поэтому запись от ребёнка к родителю запрещена",
      "Сначала привязке нужен `$state` в родителе",
      "Синтаксис должен быть `bind-count`"
    ],
    "correctIndex": 1,
    "explanation": "Двусторонняя привязка включается на стороне ребёнка через `$bindable()`; без этого `bind:` по замыслу даёт ошибку компиляции.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "При `let { title: heading } = $props()` родитель меняет `title` с 'A' на 'B'. Дочерний heading показывает:",
    "options": [
      "'A' навсегда (переименование копирует один раз)",
      "Пустой heading",
      "'B' — деструктурированные пропы остаются реактивными благодаря геттерам",
      "И A, и B"
    ],
    "correctIndex": 2,
    "explanation": "Переименование — лишь локальный псевдоним; лежащий в основе аксессор пропа остаётся живым, поэтому новые значения проходят через него.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 944,
    "type": "practical",
    "question": "Проброс через обёртку: какой ребёнок получает `data-testid`, переданный обёртке?\n\n```svelte\n<script>let { label, ...rest } = $props();</script>\n<button {...rest}>{label}</button>\n<!-- <Wrap label=\"Go\" data-testid=\"go-btn\"/> -->\n```",
    "options": [
      "Никто — лишние атрибуты отбрасываются",
      "Корневой текстовый узел обёртки",
      "Ошибка компиляции из-за неизвестного пропа",
      "Внутренний `<button>` получает `data-testid=\"go-btn\"` через rest-спред"
    ],
    "correctIndex": 3,
    "explanation": "`...rest` собирает необъявленные пропы, а спред применяет их как атрибуты к button.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "template-syntax"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "Ребёнок локально инкрементирует свой неперевязываемый проп. Значение родителя после нажатия:\n\n```svelte\n<!-- Child -->\n<script>let { count } = $props();</script>\n<button onclick={() => count++}>{count}</button>\n<!-- Parent: n = 5, <Child count={n}/> -->\n```",
    "options": [
      "Родитель остаётся 5; локальная копия ребёнка показывает 6, пока родитель не передаст новое значение",
      "Родительский `n` автоматически станет 6",
      "Ошибка компиляции: пропы неизменяемы (const)",
      "Ребёнок и родитель сбрасываются в 0"
    ],
    "correctIndex": 0,
    "explanation": "Неперевязываемые пропы односторонние: локальное переприсваивание затрагивает только переменную ребёнка и перезаписывается при следующем рендере родителя с изменённым пропом.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "Типизированные пропы: какое объявление делает `count=\"many\"` ошибкой типов у родителя?\n\n```svelte\n<script lang=\"ts\">\n  interface Props { count: number }\n  let { count }: Props = $props();\n</script>\n```",
    "options": [
      "Никакое — среда выполнения приводит строки",
      "Это: языковые инструменты проверяют атрибуты родителя по Props (строка ≠ число)",
      "Только с JSDoc",
      "Пропы никогда не проверяются между файлами"
    ],
    "correctIndex": 1,
    "explanation": "Интерфейс Props — это контракт, который языковые инструменты проверяют в каждом месте использования.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "props",
      "svelte-typescript"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "Родитель опускает обязательный типизированный проп без значения по умолчанию. Поведение во время выполнения:",
    "options": [
      "Бросит исключение при монтировании",
      "По умолчанию пустая строка",
      "Проп читается как `undefined`; TypeScript подсветит место вызова, но среда выполнения не бросит исключение",
      "Компонент пропускается"
    ],
    "correctIndex": 2,
    "explanation": "Обязательность — контракт уровня типов; во время выполнения отсутствующий проп просто `undefined` (а разметка рендерится пустой).",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "Подключение колбэк-пропа: какой код родителя корректно обрабатывает сохранение из ребёнка?\n\n```svelte\n<!-- Child: let { onsave } = $props(); ... onsave(data) -->\n```",
    "options": [
      "`<Child on:save={save} />` только так (руны это убрали)",
      "`<Child bind:onsave={save} />`",
      "`<Child save={save} />` (имя должно совпадать)",
      "`<Child onsave={(d) => save(d)} />`"
    ],
    "correctIndex": 3,
    "explanation": "Колбэк-пропы — обычные функциональные пропы: родитель передаёт `onsave`, ребёнок вызывает его; именование `on*` — соглашение, а не синтаксис директивы.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "events"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "Проп `$bindable` со значением по умолчанию: родитель опускает его, а позже задаёт программно. Ребёнок видит:",
    "options": [
      "Сначала значение по умолчанию, затем новое значение родителя, когда оно передано (перевязываемый проп всё равно остаётся обычным пропом на входе)",
      "Ошибку при пропуске",
      "Ничего, пока пользователь не изменит его",
      "Значение по умолчанию навсегда"
    ],
    "correctIndex": 0,
    "explanation": "`$bindable()` лишь добавляет разрешение на обратную запись; входящий поток и значения по умолчанию ведут себя как у любого пропа.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "bindings"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "Реактивность rest-пропов: родитель меняет `theme`, который ребёнок лишь пробрасывает через `...rest` в div. Атрибут `data-theme` у div:",
    "options": [
      "Остаётся значением на момент монтирования (rest — снимок)",
      "Обновляется — объект rest остаётся реактивным благодаря своим геттерам",
      "Становится undefined",
      "Требует `$bindable`"
    ],
    "correctIndex": 1,
    "explanation": "Недеструктурированный rest остаётся живым представлением пропов, поэтому проброшенные атрибуты отслеживают изменения родителя.",
    "docUrl": "https://svelte.dev/docs/svelte/$props",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "Клик по вложенному элементу всплывает к внешнему контейнеру. Что выведется в лог?\n\n```svelte\n<div onclick={() => console.log('outer')}>\n  <span onclick={(e) => { console.log('inner'); }} x>hi</span>\n</div>\n```",
    "options": [
      "Только 'inner'",
      "'outer', затем 'inner'",
      "'inner', затем 'outer' (всплытие, если не остановлено)",
      "Ничего — вложенные обработчики конфликтуют"
    ],
    "correctIndex": 2,
    "explanation": "Всплытие DOM сначала запускает обработчики цели, затем предков — Svelte передаёт нативное событие как есть, поэтому `e.stopPropagation()` — способ его остановить.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "Та же разметка, но во внутренний обработчик добавлен `e.stopPropagation()`. Клик по внутреннему элементу выводит в лог:",
    "options": [
      "'inner', 'outer'",
      "Только 'outer'",
      "Ничего",
      "Только 'inner'"
    ],
    "correctIndex": 3,
    "explanation": "Остановка распространения не даёт обработчикам предков того же события сработать после обработчика цели.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "event-modifiers"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "Клавиша Enter в этом поле ввода запускает логику отправки. Что делает это рабочим?\n\n```svelte\n<input\n  onkeydown={(e) => { if (e.key === 'Enter') submit(); }}\n  placeholder=\"Name\" />\n```",
    "options": [
      "Это уже работает — в обработчике нативный KeyboardEvent",
      "Нужна библиотека для обработки нажатий",
      "`e.key` для полей ввода всегда 'Enter'",
      "Нужно использовать директиву `on:key`"
    ],
    "correctIndex": 0,
    "explanation": "События клавиатуры приходят нативно с `e.key`; проверка на Enter в обработчике — это и есть полный шаблон.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "accessibility"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "Чтение dataset нажатого элемента списка в делегированном обработчике:\n\n```svelte\n<ul onclick={(e) => open(e.currentTarget.dataset.id)}>\n  <li data-id=\"42\">Answer</li>\n</ul>\n```\n(клик по `<li>`)",
    "options": [
      "Выведет id у `<ul>` (currentTarget — элемент, на котором висит обработчик)",
      "`e.currentTarget` — это `<ul>`, поэтому для 42 нужен `e.target` (сам li)",
      "Dataset недоступен в делегированных событиях",
      "Будет ошибка: currentTarget в Svelte равен null"
    ],
    "correctIndex": 1,
    "explanation": "`currentTarget` — это место, где прикреплён обработчик (ul), а `target` — фактически нажатый li, несущий `data-id`.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "Устаревшую отправку событий из дочернего компонента перенесли на runes: какая пара родитель/потомок правильная?",
    "options": [
      "Потомок: `createEventDispatcher`; родитель: `on:save`",
      "Потомок вызывает `window.dispatchEvent`; родитель слушает глобально",
      "Проп `onsave` у потомка вызывается с данными; родитель передаёт `onsave={(d) => ...}`",
      "Родитель читает потомка через `bind:this` и опрашивает"
    ],
    "correctIndex": 2,
    "explanation": "Идиома runes — это колбэчные пропы с именами `on*`, заменяющие помощники диспетчера типизированными функциональными пропами.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "props"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "Кнопка внутри формы с обработчиком `onclick`, которая НЕ должна отправлять форму: какое добавление предотвращает отправку?",
    "options": [
      "Синтаксис модификатора `preventDefault` `|preventDefault` в режиме runes",
      "Ничего — onclick всегда отменяет отправку",
      "Обернуть в `<div>`",
      "`type=\"button\"` у кнопки (по умолчанию в формах тип submit)"
    ],
    "correctIndex": 3,
    "explanation": "Внутри форм у кнопок по умолчанию `type=\"submit\"`; явный `type=\"button\"` (или preventDefault в обработчике) останавливает отправку.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "forms"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "На один клик нужно два обработчика. Какая композиция корректна в Svelte 5?",
    "options": [
      "Один обработчик, вызывающий оба: `onclick={() => { a(); b(); }}`, либо разворачивание объекта пропов с обработчиками",
      "`onclick={a} onclick={b}` (компилятор объединяет)",
      "Устаревшие цепочки `on:click|once`",
      "Невозможно — используйте addEventListener"
    ],
    "correctIndex": 0,
    "explanation": "Один атрибут `on*` хранит одну функцию; композиция делается внутри неё или через разворачивание объектов обработчиков.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "template-syntax"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "Глобальный слушатель нажатий клавиш, добавленный в `$effect` с очисткой, — правильный шаблон:\n\n```svelte\n$effect(() => {\n  const h = (e) => { if (e.key === 'Escape') close(); };\n  window.addEventListener('keydown', h);\n  return () => window.removeEventListener('keydown', h);\n});\n```",
    "options": [
      "Утечка: для removeEventListener нужна та же ссылка (а она есть)",
      "Работает — очистка удаляет слушатель при повторном запуске/размонтировании",
      "Очистка не выполняется никогда",
      "Эффекты не могут обращаться к window"
    ],
    "correctIndex": 1,
    "explanation": "Удаление по той же ссылке в возвращаемой из эффекта функции очистки — это правильный жизненный цикл императивного слушателя.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "events",
      "effect-runes"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "Определение клика с Shift в обработчике строки: какое свойство это различает?",
    "options": [
      "`e.detail.shift`",
      "Модификатор Svelte `|shift`",
      "`e.shiftKey === true` у нативного MouseEvent",
      "CSS `:shift`"
    ],
    "correctIndex": 2,
    "explanation": "Клавиши-модификаторы — это стандартные свойства MouseEvent (`shiftKey`, `ctrlKey`, `altKey`, `metaKey`), доступные в нативном событии обработчика.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "После размонтирования списка клик в месте, где была строка (теперь это другой элемент), не вызывает старый обработчик строки, потому что:",
    "options": [
      "Обработчики сохраняются на отсоединённых узлах и всё равно срабатывают",
      "Браузер удаляет только обработчики, записанные в атрибутах",
      "Обработчики нужно удалять вручную в onDestroy",
      "Svelte снимает слушатели (делегированные/прямые) вместе с эффектами элемента"
    ],
    "correctIndex": 3,
    "explanation": "Слушатели, прикреплённые шаблоном, принадлежат очистке эффектов рантайма — никакого ручного учёта слушателей DOM.",
    "docUrl": "https://svelte.dev/docs/svelte/basic-markup",
    "topics": [
      "events",
      "lifecycle"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "Введите 'Grace', затем очистите поле программно (`name = ''` в кнопке). Поле покажет:\n\n```svelte\n<script>let name = $state('Ada');</script>\n<input bind:value={name} />\n<button onclick={() => name = ''}>clear</button>\n```",
    "options": [
      "Пустое — двусторонняя привязка синхронизирует программную запись в элемент управления",
      "'Grace' останется в поле",
      "Обновится только после перемонтирования",
      "Введённый текст перезапишется на 'Ada'"
    ],
    "correctIndex": 0,
    "explanation": "`bind:value` работает в обе стороны: ввод пользователя записывает `name`, а присваивание `name` записывает значение в поле.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "Группа чекбоксов с `bind:group={sizes}`, значения 'S'/'M'/'L'. Если отметить M, а затем S, то `sizes` станет равно:",
    "options": [
      "`'M'` (только последний отмеченный)",
      "Массив с 'M' и 'S' в порядке отметки (группа переключает принадлежность массиву)",
      "Всегда `['S','M','L']` отсортированный",
      "`null`"
    ],
    "correctIndex": 1,
    "explanation": "Группы чекбоксов поддерживают массив отмеченных значений; радиокнопки с той же привязкой, напротив, хранят одно значение.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "Группа радиокнопок\n\n```\nbind:group={plan}\n```\n\nварианты basic/pro/team. Клик по 'team' задаёт `plan`:",
    "options": [
      "Массив `['team']`",
      "Узел DOM радиокнопки",
      "`'team'` (единственное выбранное значение)",
      "Ничего до отправки формы"
    ],
    "correctIndex": 2,
    "explanation": "Радиокнопки разделяют одно значение через групповую привязку — отметка одной задаёт его, неявно снимая отметки с других.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "Приведение числового поля: ввод `42` в\n\n```\n<input type=\"number\" bind:value={qty}>\n```\n\nделает `qty`:",
    "options": [
      "Строку '42'",
      "Всегда NaN",
      "undefined до потери фокуса",
      "Число `42` (привязка приводит тип по типу поля)"
    ],
    "correctIndex": 3,
    "explanation": "Привязки number/range приводят строку к числу, поэтому арифметика в шаблонах/обработчиках работает без ручного разбора.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "Измерение блока с изменяемым размером: `bind:clientWidth` обновляется, когда:",
    "options": [
      "Меняется ширина элемента (на основе ResizeObserver, только для чтения)",
      "Только на события изменения размера window, добавленные вручную",
      "Никогда — размеры статичны",
      "Вы присваиваете ей значение"
    ],
    "correctIndex": 0,
    "explanation": "Привязки размеров — это поддерживаемые рантаймом измерения только для чтения, актуальные при каждом изменении блока макетом.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "performance"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "Фокус на поле при монтировании через привязку:\n\n```svelte\n<script>let el;</script>\n<input bind:this={el} />\n```\nправильное императивное завершение:",
    "options": [
      "Вызов `el.focus()` на верхнем уровне скрипта при инициализации (DOM ещё не готов)",
      "`onMount(() => el.focus())` или действие/эффект после монтирования",
      "Ссылка на `el.focus` в выражении разметки",
      "Невозможно — bind:this только для чтения"
    ],
    "correctIndex": 1,
    "explanation": "`bind:this` присваивает после появления элемента; фокус должен дождаться монтирования (onMount/$effect/действие), когда `el` — реальное поле.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "lifecycle"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "Привязка select с объектами в вариантах: что помечает нужный `<option>` как выбранный?\n\n```svelte\n<script>let picked = $state(options[1]);</script>\n<select bind:value={picked}>\n  {#each options as o}<option value={o}>{o.label}</option>{/each}\n</select>\n```",
    "options": [
      "Ничего — объекты не могут быть значениями option",
      "Нужно дополнительно `selected={o === picked}`",
      "`value={o}` передаёт сам объект; равенство выбирает ту же ссылку",
      "Привязываются только строковые значения"
    ],
    "correctIndex": 2,
    "explanation": "Значения option могут быть любыми значениями JS; select сопоставляет по идентичности, поэтому идентичность объекта корректно проходит туда и обратно.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "Поле выбора файлов: пользователь выбирает два файла. `bind:files` даёт:",
    "options": [
      "Массив объектов File",
      "Один File",
      "`null` до отправки",
      "`FileList` (индексируемый, `.length`, итерируемый) — не записываемый для задания путей"
    ],
    "correctIndex": 3,
    "explanation": "Браузер предоставляет выбор как FileList только для чтения; переберите/скопируйте его, если нужен массив.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "forms"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "Привязка вложенного поля `$state` из дочернего поля ввода: родитель\n\n```\n<input bind:value={user.name}>\n```\n\nввод обновляет:",
    "options": [
      "И поле ввода, и всех читателей `user.name` (привязка пишет через прокси)",
      "Только внутреннее значение поля",
      "Ничего — вложенные пути не привязываются",
      "Копию, родитель не меняется"
    ],
    "correctIndex": 0,
    "explanation": "Привязка присваивает через путь реактивного прокси, поэтому зависимые от `user.name` обновляются так же, как от переменной верхнего уровня.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings",
      "state-runes"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "```\n<details bind:open={isOpen}>\n```\n\nплюс кнопка, переключающая `isOpen`: клик по заголовку блока переключает и синхронизирует, потому что:",
    "options": [
      "Нужно вручную вызывать `details.open = !isOpen`",
      "`open` — привязываемое свойство DOM у элементов details",
      "Клики по заголовку останавливают распространение",
      "Привязки работают только на полях ввода"
    ],
    "correctIndex": 1,
    "explanation": "`bind:open` связывает состояние открытия элемента details в обе стороны, как привязки элементов формы.",
    "docUrl": "https://svelte.dev/docs/svelte/bind",
    "topics": [
      "bindings"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "Цепочка условий: `state` равен 'loading'. Что отрендерится?\n\n```svelte\n{#if state === 'error'}<p>Oops</p>\n{:else if state === 'loading'}<p>Wait…</p>\n{:else}<p>Done</p>{/if}\n```",
    "options": [
      "'Oops'",
      "'Done'",
      "'Wait…' (ветка else-if, побеждает первое истинное условие)",
      "Все три сразу"
    ],
    "correctIndex": 2,
    "explanation": "Ветки вычисляются по порядку; 'loading' соответствует else-if, и существует только DOM этой ветки.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "Текстовое поле внутри\n\n```\n{#if show}\n```\n\nтеряет введённое значение, когда `show` переключается false→true. Почему и что его сохраняет?",
    "options": [
      "Поля ввода всегда сохраняются — ошибка в другом месте",
      "Svelte очищает поля при переключении",
      "Нужен bind:this",
      "Ветка размонтируется (DOM уничтожается); храните значение в `$state` выше if или оставьте элемент смонтированным, скрывая его через CSS"
    ],
    "correctIndex": 3,
    "explanation": "Ложные ветки уничтожают своё поддерево вместе с неуправляемым состоянием DOM; подъём значения в `$state` компонента (bind:value) переживает перемонтирования.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "bindings"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "```\n{#key userId}\n```\n\nоборачивает редактор. Пользователь переключает аккаунт (userId меняется). Редактор:",
    "options": [
      "Монтируется заново (старое поддерево уничтожено, создан новый экземпляр)",
      "Сохраняет состояние черновика, обновляет проп userId",
      "Скрывается до следующего рендера",
      "Ошибка: ключи только для списков"
    ],
    "correctIndex": 0,
    "explanation": "`{#key}` пересоздаёт своё поддерево при смене ключа, сбрасывая внутреннее состояние, — идиома перемонтирования на каждый id.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "Защита от пустой строки:\n\n```\n{#if query}\n```\n\nпри `query = ''` после очистки поиска отрендерит:",
    "options": [
      "Истинную ветку (строка существует)",
      "Ветку else/ничего — '' ложно",
      "Ошибку",
      "Обе ветки"
    ],
    "correctIndex": 1,
    "explanation": "Работает истинность JavaScript: пустая строка выбирает путь else, классический шаблон «показывать результаты только при поиске».",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "Состояния блока await: промис в ожидании → разрешённое значение 7 → сценарий отклонения. Правильная разметка?\n\n```svelte\n{#await load()}\n  <p>Loading…</p>\n{:then n}<p>Got {n}</p>\n{:catch e}<p>Failed: {e.message}</p>\n{/await}\n```",
    "options": [
      "catch должен идти перед then",
      "`{#await}` нужен `bind:`",
      "Это правильно: ветки pending, then, catch по порядку",
      "Промисы нельзя ожидать в разметке"
    ],
    "correctIndex": 2,
    "explanation": "Блоки await выстраивают pending → then(value) / catch(error) ровно так, как написано.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "Модальное окно, которое должно держать играющее `<video>` на паузе, но смонтированным, использует какой приём вместо `{#if}`?",
    "options": [
      "`{#key}` на каждое переключение",
      "`{#if}` — состояние video всё равно сохраняется",
      "Удаление через bind:this.remove()",
      "Держать смонтированным, переключать `hidden`/класс (и явно ставить воспроизведение на паузу)"
    ],
    "correctIndex": 3,
    "explanation": "Уничтожение DOM и есть суть `{#if}`; медиаэлементы, которые должны сохранять позицию/состояние, остаются смонтированными, а их скрывают визуально и ставят на паузу.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "performance"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "Вложенная область видимости: внутри `{#each items as item}`\n\n```\n{#if item.done}\n```\n\nработает, потому что:",
    "options": [
      "Вложенные блоки наследуют окружающую лексическую область видимости (item в области)",
      "Блоки each разделяют глобальные переменные",
      "Нужно повторно объявить item",
      "Условия сбрасывают область видимости"
    ],
    "correctIndex": 0,
    "explanation": "Вложенность блоков наследует область видимости, поэтому переменная итерации естественно читается внутри более глубоких блоков.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "loops"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "```\n{@const isBig = total > 100}\n```\n\nразмещён в начале ветки `{#if}` — где виден `isBig`?",
    "options": [
      "Во всём компоненте",
      "Только внутри области видимости этой ветки (и вложенных блоков)",
      "Только до первого обновления",
      "И в соседних ветках"
    ],
    "correctIndex": 1,
    "explanation": "Константы ограничены блоком; объявите их в общем предке, если они нужны нескольким веткам.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "template-syntax"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "Панель вкладок с тяжёлым редактором, который должен сбрасываться при переключении вкладок: используйте `{#if}`, потому что:",
    "options": [
      "Редакторы требуют условий",
      "Скрытие через CSS запрещает редакторы",
      "Уничтожение неактивной ветки останавливает её эффекты/таймеры и отбрасывает состояние, создавая заново при следующем визите",
      "Вкладкам нужно перемонтирование по ключу"
    ],
    "correctIndex": 2,
    "explanation": "Семантика уничтожения (очистка + свежее состояние) обычно и нужна панелям вкладок; переходите на скрытие через CSS только когда требуется сохранение.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "lifecycle"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "Условие по флагу `$derived`:\n\n```\n{#if canSubmit}\n```\n\nгде `canSubmit = $derived(formValid && dirty)`. Очистка dirty делает область кнопки:",
    "options": [
      "Остающейся, пока не переключить вручную",
      "Ошибкой: derived не может управлять блоками",
      "Рендерящей обе ветки",
      "Исчезающей при следующем обновлении — derived помечает эффект if как грязный"
    ],
    "correctIndex": 3,
    "explanation": "Условие блока if — это эффект, читающий derived; инвалидация перезапускает его и меняет ветки.",
    "docUrl": "https://svelte.dev/docs/svelte/if",
    "topics": [
      "conditionals",
      "derived-runes"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "Перестановка `[a,b,c]` в `[c,a,b]` с ключами `(item.id)`: строки DOM:",
    "options": [
      "Перемещаются: существующие узлы (и их состояние/фокус) переезжают вместе со своими элементами",
      "Все пересоздаются на месте (патчатся по позиции)",
      "Удаляются и рендерятся заново с нуля",
      "Сортируются по алфавиту в любом случае"
    ],
    "correctIndex": 0,
    "explanation": "Согласование по ключам сопоставляет по id, поэтому перестановка — это перемещение узлов, сохраняющее состояние каждой строки, например открытые редакторы и переходы.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "Та же перестановка БЕЗ ключей, строки содержат текстовые поля `$state` (неконтролируемые значения). Результат:",
    "options": [
      "Поля следуют за своими данными на новые позиции",
      "Поля сохраняют значения позиции — данные теперь рендерятся в неправильных строках (состояние привязано к индексу)",
      "Ошибка компиляции",
      "Поля очищаются при перестановке"
    ],
    "correctIndex": 1,
    "explanation": "Сопоставление без ключей позиционное: DOM/состояние остаются на месте, пока подставляются новые данные, из-за чего состояние строки связывается не с тем элементом.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "state-runes"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "Использование индекса: нумерация строк 1..n в разметке делается так:",
    "options": [
      "магической переменной `$index`",
      "глобальным счётчиком, увеличиваемым в разметке",
      "`{#each items as item, i}`, затем `{i + 1}`",
      "Array.prototype.indexOf в тексте"
    ],
    "correctIndex": 2,
    "explanation": "Вторая переменная в заголовке привязывает индекс с нуля для области текущей итерации.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "Обработка пустой коллекции:\n\n```\n{#each tags as t}...{:else}<em>No tags</em>{/each}\n```\n\nпри `tags=[]` рендерится:",
    "options": [
      "Ничего",
      "Ошибка",
      "Одна пустая строка",
      "Текст «No tags» (ветка else для пустых коллекций)"
    ],
    "correctIndex": 3,
    "explanation": "Блоки each поддерживают ветку else, которая рендерится, когда коллекция пуста, — это готовый механизм для пустого состояния.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "conditionals"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "Итерация по Set идентификаторов напрямую:\n\n```\n{#each new Set(ids) as id}\n```\n\n— валидно?",
    "options": [
      "Да — работает любой итерируемый объект (Set, генераторы, строки)",
      "Нет — each требует массивы",
      "Только с Object.entries",
      "Только после Array.from в скрипте"
    ],
    "correctIndex": 0,
    "explanation": "each нативно принимает итерируемые объекты; исключение — обычные объекты, которым нужно преобразование через entries.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "Дублирующиеся ключи `(item)`, когда два элемента равны строке «x»:",
    "options": [
      "Работает нормально, дубликаты удаляются",
      "Неоднозначное сопоставление — избегайте; ключи должны быть уникальными в пределах блока",
      "Компилятор нумерует их автоматически",
      "Среда выполнения сортирует их"
    ],
    "correctIndex": 1,
    "explanation": "Неуникальные ключи ломают сопоставление по идентичности; используйте уникальное поле id для идентичности строки.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "performance"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "Отфильтрованный список из derived-значения: что произойдёт в приведённом фрагменте, когда у элемента переключится `done`?\n\n```svelte\nlet filtered = $derived(items.filter(i => i.done));\n{#each filtered as item (item.id)}<li>{item.label}</li>{/each}\n```",
    "options": [
      "Ошибка компиляции: по derived нельзя итерироваться",
      "Ничего, пока items не будет переназначен вручную",
      "Строка покидает список — массив derived меняется, и блок с ключами сравнивает его",
      "Нужен bind:this на ul"
    ],
    "correctIndex": 2,
    "explanation": "Коллекцией может быть любое реактивное выражение; переключённый элемент выпадает из `filtered`, помечая derived как устаревшее и заново запуская блок с ключами.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "derived-runes"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "Анимации появления/исчезновения на строках, удаляемых из списка с ключами, работают потому, что:",
    "options": [
      "Удалением управляет CSS",
      "Переходы глобальны",
      "Ключи отключают outro",
      "Идентичность по ключу сообщает среде выполнения, какая строка ушла, поэтому её переход outro проигрывается до удаления"
    ],
    "correctIndex": 3,
    "explanation": "Сравнение по идентичности точно знает, какой узел вышел, что позволяет запускать анимации outro для каждой строки.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "transitions"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "Обращение к переменной цикла после `{/each}`:",
    "options": [
      "Ошибка компиляции — item/index ограничены областью тела each",
      "Работает (переменные блока не изолированы)",
      "Работает только для последнего элемента",
      "Нужен `bind:`"
    ],
    "correctIndex": 0,
    "explanation": "Переменные итерации существуют только внутри блока; если они нужны позже, накапливайте результаты во внешнем состоянии.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops",
      "template-syntax"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "Список объекта в строки: преобразование `{a:1,b:2}` для each: правильная коллекция — это:",
    "options": [
      "`{#each obj as v}` напрямую",
      "`{#each Object.entries(obj) as [k,v]}` с деструктуризацией пар",
      "`{#each obj.keys()}` (несуществующий метод)",
      "Невозможно без стора"
    ],
    "correctIndex": 1,
    "explanation": "Обычные объекты итерируются через entries; деструктуризация `[k, v]` даёт ключ и значение для каждой строки.",
    "docUrl": "https://svelte.dev/docs/svelte/each",
    "topics": [
      "loops"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "Устаревшая разметка со слотом по умолчанию: где появляется содержимое родителя?\n\n```svelte\n<!-- Layout (legacy) -->\n<header>Top</header><main><slot /></main>\n<!-- Parent: <Layout><p>Body</p></Layout> -->\n```",
    "options": [
      "В конце `<body>`",
      "Заменяя `<header>`",
      "Внутри `<main>` (в позиции слота)",
      "Нигде — слотам нужны руны"
    ],
    "correctIndex": 2,
    "explanation": "`<slot>` обозначает точку проецирования; дочернее содержимое родителя рендерится именно там, внутри структуры Layout.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "Маршрутизация именованного слота:\n\n```\n<div slot=\"footer\">\n```\n\nвнутри устаревшего родителя попадает в:",
    "options": [
      "Слот по умолчанию",
      "Ошибку компиляции (атрибут slot только для рун)",
      "Никуда — ничего не отобразится",
      "`<slot name=\"footer\">` дочернего компонента"
    ],
    "correctIndex": 3,
    "explanation": "Атрибут `slot` у прямых дочерних элементов нацелен на соответствующий именованный слот дочернего компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "Дочерние элементы не переданы:\n\n```\n<slot><p>Empty</p></slot>\n```\n\nрендерит:",
    "options": [
      "Резервный `<p>Empty</p>`",
      "Ничего",
      "Ошибку",
      "Слово «slot»"
    ],
    "correctIndex": 0,
    "explanation": "Внутренняя разметка слота — это резервное содержимое, которое показывается, только когда родитель ничего не передал для этого слота.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "Передача данных в слоте с областью видимости (устаревший режим): дочерний компонент передаёт `let:item` — разметка родителя может:",
    "options": [
      "Получать только статичное содержимое",
      "Рендерить каждый элемент по-разному, используя переданное значение `item`",
      "Напрямую изменять внутренний массив дочернего компонента",
      "Получать доступ к области скрипта дочернего компонента"
    ],
    "correctIndex": 1,
    "explanation": "`let:item={...}` деструктурирует пропсы слота в область проецируемого содержимого — инвертированный контроль рендеринга.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "Рендеринг одного и того же устаревшего `<slot/>` дважды в дочернем компоненте дублирует:",
    "options": [
      "Ничего — второй слот отбрасывается",
      "Ошибку компиляции",
      "Проецируемое содержимое в обоих местах (два поддерева)",
      "Только резервное содержимое слота"
    ],
    "correctIndex": 2,
    "explanation": "Каждый элемент слота создаёт экземпляр проецируемой разметки в своей позиции; два слота означают две отрендеренные копии.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "Перевод этой разметки на руны: `<slot/>` становится:",
    "options": [
      "специальным тегом `<svelte:component>`",
      "привязкой `bind:children`",
      "`{#each}` по пропсам",
      "пропсом-сниппетом `children`, рендеримым через `{@render children()}`"
    ],
    "correctIndex": 3,
    "explanation": "Композиция рун типизирует children как пропс-сниппет: Layout объявляет `children` и рендерит его там, где был слот.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "Устаревший слот внутри родителя на рунах: что произойдёт?",
    "options": [
      "Устаревший дочерний компонент по-прежнему проецирует слоты; разметка дочерних элементов родителя работает (совместимость на границах)",
      "Родитель не скомпилируется",
      "Слоты молча рендерятся пустыми",
      "Svelte 5 полностью удалил слоты"
    ],
    "correctIndex": 0,
    "explanation": "Компоненты в устаревшем режиме сохраняют семантику слотов; смешивание режимов на границах компонентов поддерживается при миграции.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "runes"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "Дочерний компонент рендерит\n\n```\n<slot name=\"header\" items={list}>\n```\n\n(устаревший слот с областью видимости). Родитель получает items через:",
    "options": [
      "Пропс с именем items у дочернего компонента",
      "`let:items` на проецируемом элементе/блоке",
      "Только контекст",
      "Никак — для данных с областью видимости нужны сниппеты"
    ],
    "correctIndex": 1,
    "explanation": "Устаревшие слоты с областью видимости передают данные как пропсы слота, деструктурируемые через `let:` в проецируемой разметке родителя.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "Почему устаревший слот нельзя, как сниппет, рендерить условно дважды или ни разу?",
    "options": [
      "Можно — они идентичны",
      "Слоты существуют только в CSS",
      "Слоты — это позиции, а не значения: их нельзя хранить/передавать или свободно выбирать число рендеров, как у полноценных сниппетов",
      "Условные конструкции запрещают слоты"
    ],
    "correctIndex": 2,
    "explanation": "Точки проецирования фиксированы в разметке дочернего компонента; сниппеты как значения убирают эту жёсткость.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "snippets"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "Дочерние элементы, переданные устаревшему компоненту только с именованными слотами (без слота по умолчанию), рендерятся:",
    "options": [
      "В первый именованный слот",
      "В начале",
      "Всегда ошибкой",
      "Нигде/не рендерятся (нет точки проецирования по умолчанию)"
    ],
    "correctIndex": 3,
    "explanation": "Содержимое без подходящего слота (и без слота по умолчанию) не рендерится — распространённая ошибка устаревшего режима «моя разметка исчезла».",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-slots",
    "topics": [
      "slots",
      "component-composition"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "Что рендерится для каждого пользователя?\n\n```svelte\n{#snippet row(u)}<li>{u.name}</li>{/snippet}\n<ul>{#each users as u}{@render row(u)}{/each}</ul>\n```",
    "options": [
      "По одному `<li>` на пользователя с его именем (сниппет вызывается на каждой итерации)",
      "Исходный текст сниппета один раз",
      "Ошибка компиляции: сниппеты не могут принимать аргументы",
      "Только первый пользователь"
    ],
    "correctIndex": 0,
    "explanation": "`{@render row(u)}` вызывает функцию-сниппет на каждой итерации, передавая текущего пользователя как параметр.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "Необязательный пропс-сниппет `header` не передан: безопасный шаблон рендеринга:",
    "options": [
      "`{@render header()}` без проверки",
      "`{#if header}{@render header()}{/if}` с семантикой опциональной цепочки",
      "Он всегда существует (по умолчанию подставляется пустой сниппет)",
      "Выбрасывать исключение при отсутствии"
    ],
    "correctIndex": 1,
    "explanation": "Пропсы-сниппеты могут быть undefined; проверяйте через `{#if}` (при желании передав запасную разметку в `:else`).",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "Передача рендерера строки в компонент таблицы: правильный тип пропса (TS):",
    "options": [
      "`string`",
      "Только `Component`",
      "`Snippet<[Row]>` из 'svelte'",
      "`HTMLElement`"
    ],
    "correctIndex": 2,
    "explanation": "Пропсы-сниппеты типизируются как `Snippet<[...params]>`, что проверяет вызовы `{@render row(item)}` в таблице.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "svelte-typescript"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "Сниппет, определённый в родителе, читает родительский `$state` `query`; он рендерится внутри разметки дочернего компонента. Ввод в родителе обновляет сниппет, потому что:",
    "options": [
      "Дочерний компонент заново компилирует код родителя",
      "Контекст синхронизируется автоматически",
      "Он не обновляется — фиксируется только в момент передачи",
      "Сниппеты замыкаются над реактивными значениями своей области определения"
    ],
    "correctIndex": 3,
    "explanation": "Семантика замыкания: эффекты сниппета отслеживают `query` там, где он определён, независимо от места рендеринга.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "reactivity"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "Один и тот же сниппет отрендерен дважды с разными параметрами — DOM/состояние:",
    "options": [
      "Два независимых поддерева с раздельным локальным состоянием",
      "Общий единственный узел DOM перемещается",
      "Ошибка компиляции",
      "Второй рендер игнорируется"
    ],
    "correctIndex": 0,
    "explanation": "Каждый `{@render}` создаёт новый экземпляр вывода; параметры различают копии, а состояние между ними не протекает.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "Рекурсивный сниппет дерева:\n\n```\n{@render node(child)}\n```\n\nвнутри самого себя работает, когда:",
    "options": [
      "Никогда",
      "Имя сниппета находится в области видимости в его собственном теле, а рекурсия данных завершается (базовый случай на листьях)",
      "Только с bind:this",
      "Только в script module"
    ],
    "correctIndex": 1,
    "explanation": "Самоссылка находится в области видимости, как у рекурсивной функции; защитите листья, чтобы завершить рекурсию.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "loops"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "Компонент карточки принимает сниппеты `children` и `footer`. Родитель пишет:\n\n```svelte\n<Card>\n  <p>Body</p>\n  {#snippet footer()}<button>OK</button>{/snippet}\n</Card>\n```\n\nКаково значение пропса `footer`?",
    "options": [
      "`undefined` — сниппеты в дочерних элементах игнорируются",
      "Элемент `<p>Body</p>`",
      "Сниппет, определённый в блоке дочерних элементов, переданный как именованный пропс",
      "Ошибка компиляции"
    ],
    "correctIndex": 2,
    "explanation": "Объявления именованных сниппетов внутри дочерних элементов компонента становятся пропсами этого компонента — замена именованных слотов в системе рун.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "component-composition"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "```\n{@render children()}\n```\n\nгде родитель не передал дочерних элементов, а у дочернего компонента есть запасной вариант в else: результат:",
    "options": [
      "Ошибка",
      "Всегда пустой текст — значения по умолчанию требуют слотов",
      "Строка «children»",
      "Запасная разметка под проверкой (шаблон `{#if children}` с else)"
    ],
    "correctIndex": 3,
    "explanation": "Необязательные пропсы-сниппеты проверяются явно; отсутствие children — обычный случай, обрабатываемый шаблоном if/else.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets",
      "conditionals"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "Значения параметров сниппета по умолчанию:\n\n```\n{#snippet badge(text = 'New')}\n```\n\nпри рендеринге как `{@render badge()}` показывает:",
    "options": [
      "«New» — значения параметров по умолчанию применяются как в функциях JS",
      "«undefined»",
      "Ошибка компиляции при вызове без аргументов",
      "Ошибка пустого элемента badge"
    ],
    "correctIndex": 0,
    "explanation": "Параметры сниппетов поддерживают значения по умолчанию из JS, поэтому при пропуске аргумента используется объявленный запасной вариант.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "Перемещение определения сниппета ниже его `{@render}` в том же блоке:",
    "options": [
      "Ломается (ошибка TDZ)",
      "Всё равно работает — сниппеты поднимаются в пределах своей области видимости",
      "Работает только на верхнем уровне файла",
      "Требует script module"
    ],
    "correctIndex": 1,
    "explanation": "Объявления сниппетов имеют область видимости и поднимаются в пределах содержащего блока, поэтому текстовый порядок относительно использования там не важен.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "snippets"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "Родитель и потомок стилизуют `p`. Родительский `<p>` после монтирования потомка:\n\n```svelte\n<!-- Child --><p>inner</p><style>p{color:red}</style>\n<!-- Parent --><p>outer</p><style>p{color:blue}</style>\n```",
    "options": [
      "Оба красные (последняя таблица стилей побеждает глобально)",
      "Оба синие",
      "Внутренний красный, внешний синий (селекторы с областью видимости совпадают только со своими элементами)",
      "Ни один — конфликт стилей даёт ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Селекторы с хэшем разделяют элементы по компоненту-владельцу, поэтому одинаковые селекторы по тегу мирно сосуществуют.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "components"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "Стилизация разметки, внедрённой через `{@html}`: локальное правило `p { ... }` в том же компоненте:",
    "options": [
      "Применяется (компилятор видит HTML времени выполнения)",
      "Применяется только к первому абзацу",
      "Даёт жёсткую ошибку при компиляции",
      "Предупреждает о неиспользуемом селекторе и не совпадает — для внедрённой разметки осознанно используйте `:global(p)`"
    ],
    "correctIndex": 3,
    "explanation": "Селекторы компилятора с областью видимости требуют статически присутствующих элементов; содержимое `@html` создаётся во время выполнения, отсюда лазейка `:global`.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "Реактивная ширина полосы через пользовательское свойство:\n\n```svelte\n<script>let pct = $state(40);</script>\n<div class=\"bar\" style=\"--w:{pct}%\">x</div>\n<style>.bar{width:var(--w)}</style>\n```\nУстановка pct=70 делает div:",
    "options": [
      "Шириной 70% — инлайновое пользовательское свойство обновляется реактивно, локальное правило использует var()",
      "Останется 40% (CSS-переменные статичны)",
      "Получит класс '70'",
      "Потеряет свои стили"
    ],
    "correctIndex": 0,
    "explanation": "`style=\"--w:{pct}%\"` записывает живое пользовательское свойство; локальное правило читает его при каждом пересчёте стилей.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "reactivity"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "```\nclass:selected={i === sel}\n```\n\nна каждой строке плюс статический `class=\"row\"`: атрибут class выбранной строки фактически равен:",
    "options": [
      "только `selected` (статический заменён)",
      "`row selected` (директива переключает только свой класс)",
      "только `row`",
      "Ошибка из-за смешивания форм"
    ],
    "correctIndex": 1,
    "explanation": "Директивы сочетаются со статическими классами: именованный класс переключается, остальные не трогаются.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "template-syntax"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "Родитель хочет оформить потомка через CSS-переменную, которую читает потомок (`color: var(--accent, black)`). Родитель задаёт на обёртке: `<div style=\"--accent: teal\">`. Текст потомка:",
    "options": [
      "Останется чёрным (переменные не пересекают границы компонентов)",
      "Ошибка: неизвестная переменная",
      "Бирюзовый — пользовательские свойства наследуются по дереву DOM независимо от области видимости",
      "Работает только с :global"
    ],
    "correctIndex": 2,
    "explanation": "Наследование пользовательских свойств CSS — одобренный канал стилизации между компонентами.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "Правило\n\n```\n:global(body) { margin: 0 }\n```\n\nвнутри компонента действует на:",
    "options": [
      "Только `<body>` этого компонента (а его нет)",
      "Ничего, пока не импортировано",
      "Только при SSR",
      "Тело документа глобально (область видимости для этого селектора отключена)"
    ],
    "correctIndex": 3,
    "explanation": "`:global` убирает хэш у этого селектора, поэтому он совпадает с элементами всего документа, как написано.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "Предупреждение о неиспользуемом селекторе для `.card p`, где `<p>` находится внутри дочернего компонента: решение:",
    "options": [
      "Стилизовать через собственный CSS/классы потомка или пользовательские свойства; `:global` только если это действительно задумано",
      "Добавить `!important`",
      "Отключить предупреждения глобально",
      "Переименовать класс в `#card`"
    ],
    "correctIndex": 0,
    "explanation": "Селекторы с областью видимости не достают до элементов, принадлежащих потомку, — вместо глобального проникновения предоставьте хуки стилизации (пропсы/классы/переменные).",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "component-composition"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "```\nstyle:opacity={dimmed ? 0.4 : 1}\n```\n\nна приглушённой карточке: директива:",
    "options": [
      "Переключает класс с именем opacity",
      "Реактивно задаёт инлайновое свойство стиля opacity из состояния",
      "Автоматически применяет переход",
      "Работает только для пользовательских свойств"
    ],
    "correctIndex": 1,
    "explanation": "Директивы `style:` записывают отдельные инлайновые свойства (включая `--vars`), управляемые выражениями.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "Компонент никогда не импортируется и не рендерится в сборке: его правила `<style>`:",
    "options": [
      "Всё равно попадают глобально",
      "Ломают стили других компонентов",
      "Не включаются (стили идут вместе с чанком/кодом компонента)",
      "Всегда вставляются инлайново в `<head>`"
    ],
    "correctIndex": 2,
    "explanation": "CSS каждого компонента привязан к его включению — неиспользуемые компоненты не добавляют CSS.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling",
      "performance"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "Медиазапрос внутри локального стиля, нацеленный на элементы компонента (`@media (max-width:600px){ .box{...} }`):",
    "options": [
      "Требует :global на медиазапросе",
      "Медиазапросы полностью отключают область видимости",
      "Работает только на верхнем уровне",
      "Работает с областью видимости как обычно — селектор внутри получает хэш как обычно"
    ],
    "correctIndex": 3,
    "explanation": "Медиазапросы и другие особые правила сочетаются с областью видимости: внутренние селекторы получают хэш компонента, условия медиазапроса не меняются.",
    "docUrl": "https://svelte.dev/docs/svelte/style",
    "topics": [
      "styling"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "Композиция макета: какое использование родителя заполняет область `children` макета?\n\n```svelte\n<!-- Layout: <main>{@render children()}</main> -->\n<Layout><h1>Home</h1><p>Welcome</p></Layout>\n```",
    "options": [
      "Оба элемента рендерятся внутри `<main>` как сниппет children",
      "Только `<h1>` (побеждает первый потомок)",
      "Ничего — children нужно передавать явно",
      "Ошибка компиляции из-за нескольких корней"
    ],
    "correctIndex": 0,
    "explanation": "Инлайновое содержимое между тегами компонента становится его сниппетом `children` и рендерится там, где макет его вызывает.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "Повторное использование логики без интерфейса: класс `useSortable` в `.svelte.ts` используется двумя компонентами списка через:",
    "options": [
      "Наследование (`extends`)",
      "Импорт и создание экземпляра реактивного класса с чтением его полей `$state` в разметке",
      "Копирование его скрипта",
      "Значения по умолчанию из контекста"
    ],
    "correctIndex": 1,
    "explanation": "Реактивные модули и классы — единица композиции поведения в Svelte: наследование компонентов не нужно.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "runes"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "Составные Tabs: части `<Tabs><Tab>...` согласуются через:",
    "options": [
      "Глобальные переменные",
      "Проброс пропсов через каждый Tab",
      "Контекст: Tabs предоставляет состояние выбора, дочерние Tab его потребляют",
      "CSS-селекторы `:has`"
    ],
    "correctIndex": 2,
    "explanation": "Составные компоненты делят состояние вниз по поддереву через контекст, сохраняя декларативный API из частей.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "Обёртка, которая лишь передаёт пропсы кнопке и добавляет область сниппета иконки, демонстрирует:",
    "options": [
      "Наследование",
      "Стор",
      "SSR",
      "Композицию через пропсы и сниппеты в точке повторного использования"
    ],
    "correctIndex": 3,
    "explanation": "Тонкие обёртки оправданы на повторяющихся швах (умолчания доступности, раскладка иконка+метка), не требуя ни от чего наследования.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "props"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "Глубокому потомку нужен клиент `api`; промежуточные не должны о нём знать. Идиоматичная композиция в Svelte:",
    "options": [
      "Корень `setContext('api', client)`; лист `getContext('api')` при инициализации",
      "Протягивать проп `api` через каждый слой",
      "Глобальная переменная window",
      "Синглтон модуля (общий для экземпляров и SSR)"
    ],
    "correctIndex": 0,
    "explanation": "Контекст для этого и создан: данные окружения поддерева без проброса пропсов, ограниченные деревом.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "component-composition",
      "context"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "Параметризация области макета компонентом, выбранным вызывающим (`icon` как сниппет-проп): Layout рендерит его через:",
    "options": [
      "`<svelte:component this={icon}/>` — единственный вариант",
      "`{@render icon()}` — сниппет-пропсы суть рендерируемые значения",
      "Статический импорт icon внутри Layout",
      "Невозможно без слотов"
    ],
    "correctIndex": 1,
    "explanation": "Полноценные сниппет-пропсы позволяют макетам принимать области, заданные вызывающим, и рендерить их на месте.",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "Разделение гигантского компонента дашборда: причина с точки зрения производительности в Svelte:",
    "options": [
      "Браузеры ограничивают размер компонента",
      "Этого требует компилятор",
      "Более мелкие компоненты локализуют области эффектов, стили и обновления; за маленькие части не платишь налогом на сравнение виртуального DOM",
      "Только для SSR"
    ],
    "correctIndex": 2,
    "explanation": "Гранулярная реактивность делает мелкие компоненты естественной единицей: обновления затрагивают только читателей изменённого состояния.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "performance"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "Сниппет children читает переменную, существующую только у родителя, но Layout тоже объявляет локальную с тем же именем —\n\n```\n{@render children()}\n```\n\nразрешает имя в:",
    "options": [
      "Переменную Layout (область места рендера)",
      "Ошибка: неоднозначно",
      "Глобальный поиск в window",
      "Переменную родителя (замыкание места определения)"
    ],
    "correctIndex": 3,
    "explanation": "Сниппеты — это замыкания: идентификаторы разрешаются там, где сниппет определён (родитель), а не где он рендерится (Layout).",
    "docUrl": "https://svelte.dev/docs/svelte/snippet",
    "topics": [
      "component-composition",
      "snippets"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "Два макета (оболочка приложения, маркетинговая оболочка), выбираемые группой маршрутов, демонстрируют:",
    "options": [
      "Композицию: разные компоненты-обёртки вокруг одного и того же содержимого страницы через макеты",
      "Наследование маршрутов",
      "CSS-фреймворки",
      "Провайдеры сторов"
    ],
    "correctIndex": 0,
    "explanation": "Оболочки — просто компоненты-обёртки; группы маршрутов и макеты выбирают, какая композиция оборачивает страницу.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "routing"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "Компонент предоставляет императивный `focus()` для родителей. Способ в эпоху runes:",
    "options": [
      "`export function focus` — только устаревший стиль",
      "Экспортированные функции и геттеры на экземпляре компонента (через bind:this) или связываемые пропсы",
      "Невозможно в режиме runes",
      "Поиск в DOM по классу"
    ],
    "correctIndex": 1,
    "explanation": "Дескрипторы экземпляра (bind:this) открывают экспортированные функции и геттеры — императивная лазейка рядом с декларативными пропсами.",
    "docUrl": "https://svelte.dev/docs/svelte/overview",
    "topics": [
      "component-composition",
      "bindings"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "Устаревший модификатор дополняет это так, чтобы форма не перезагружала страницу по клику отправки:\n\n```svelte\n<form on:submit|preventDefault={save}>...</form>\n```",
    "options": [
      "`preventDefault` вместо этого останавливает другие обработчики отправки",
      "Он удаляет форму из DOM",
      "Уже делает это — preventDefault подавляет отправку по умолчанию",
      "Без эффекта в устаревшем синтаксисе Svelte 5"
    ],
    "correctIndex": 2,
    "explanation": "`|preventDefault` вызывает `preventDefault()`, поэтому нативная отправка браузера (переход или перезагрузка) отменяется, а `save` выполняется.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "forms"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "Перепись обработчика отправки выше на runes:",
    "options": [
      "`onsubmit|preventDefault={save}` (пайпы всё ещё работают в runes)",
      "`bind:onsubmit={save}`",
      "Модификаторы обязательны, явные вызовы не поддерживаются",
      "`onsubmit={(e) => { e.preventDefault(); save(); }}`"
    ],
    "correctIndex": 3,
    "explanation": "Режим runes выражает модификаторы явно в теле обработчика через нативный API событий.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "Внутренняя кнопка `onclick|stopPropagation` внутри кликабельной карточки: клик по кнопке логирует:",
    "options": [
      "Только обработчик кнопки (распространение остановлено)",
      "Обработчик кнопки, затем обработчик карточки",
      "Только обработчик карточки",
      "Ни один"
    ],
    "correctIndex": 0,
    "explanation": "`stopPropagation` останавливает всплытие, поэтому обработчики клика предков (карточка) не срабатывают при кликах по внутренней кнопке.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "`onclick|once` на кнопке «Закрыть»: второй клик:",
    "options": [
      "Снова вызывает обработчик",
      "Ничего — слушатель удалён после первого вызова",
      "Срабатывает только в устаревшем режиме",
      "Бросает исключение после удаления"
    ],
    "correctIndex": 1,
    "explanation": "`once` автоматически удаляет слушатель после первого запуска.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "Закрытие оверлея по клику с различением кликов по оверлею и по дочерней панели: устаревший `|self` на обработчике оверлея даёт:",
    "options": [
      "Обработчик срабатывает и для всплывших кликов по панели",
      "Обработчик переходит в фазу перехвата",
      "Обработчик срабатывает только когда целью является сам оверлей (подложка), а не всплывшие клики по потомкам",
      "Обработчик отменяет действие по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "`self` фильтрует по `target === currentTarget`, поэтому всплывающие клики по панели не закрывают модальное окно.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "Слушатель перетаскивания касанием, который никогда не отменяет действие по умолчанию, должен использовать `|passive`, потому что:",
    "options": [
      "Пассивный слушатель становится перехватывающим",
      "Пассивный слушатель останавливает распространение",
      "Пассивный слушатель срабатывает один раз",
      "Он обещает не отменять действие по умолчанию, позволяя браузеру прокручивать, не дожидаясь JS (без рывков прокрутки)"
    ],
    "correctIndex": 3,
    "explanation": "Пассивные слушатели разблокируют прокрутку; они уместны только когда обработчик никогда не отменяет действие по умолчанию.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "performance"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "Обработчик в фазе перехвата на обёртке, логирующий раньше обработчика всплытия внутренней кнопки: используйте:",
    "options": [
      "`|capture`, чтобы он выполнялся на пути вниз",
      "`|once`",
      "`|self`",
      "`|passive`"
    ],
    "correctIndex": 0,
    "explanation": "Слушатели фазы перехвата срабатывают от предка к потомку на спуске, раньше обработчиков цели и всплытия.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "Неверное сочетание намерений: слушатель `|passive`, чей обработчик вызывает `e.preventDefault()` на wheel — результат:",
    "options": [
      "preventDefault работает как обычно",
      "Вызов игнорируется (обещание пассивности) — страница всё равно прокручивается; уберите пассивный режим, если отмена необходима",
      "Всегда ошибка компиляции",
      "Событие перестаёт распространяться"
    ],
    "correctIndex": 1,
    "explanation": "Пассивность и preventDefault противоречат друг другу: браузер игнорирует отмену из пассивных слушателей.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "Замена `|stopPropagation` в режиме runes для вложенного пункта меню:",
    "options": [
      "`onclick|stopPropagation={itemClick}` (пайпы в runes)",
      "Ничего — меню не могут остановить всплытие",
      "`onclick={(e) => { e.stopPropagation(); itemClick(); }}`",
      "`bind:onclick`"
    ],
    "correctIndex": 2,
    "explanation": "Явные нативные вызовы в обработчике заменяют пайп-модификаторы в режиме runes.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "Обработчик отправки, вызывающий оба намерения раздельно:\n\n```svelte\nonsubmit={(e) => { e.preventDefault(); /* no reload */ save(); }}\n```\nОбработчик формы-предка всё равно срабатывает, потому что:",
    "options": [
      "preventDefault также останавливает распространение",
      "Событие отправки не всплывает",
      "Svelte блокирует предков для события отправки",
      "preventDefault и stopPropagation независимы — всплытие продолжается, пока его не остановят"
    ],
    "correctIndex": 3,
    "explanation": "Отмена действия по умолчанию не останавливает другие обработчики; используйте `stopPropagation()`, если предки не должны это видеть.",
    "docUrl": "https://svelte.dev/docs/svelte/legacy-on",
    "topics": [
      "event-modifiers",
      "events"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "Компонент читает стор с префиксом `$`. Что содержит `$cart`?\n\n```svelte\n<script>import { cart } from './stores.js';</script>\n<p>{$cart.length} items</p>\n```",
    "options": [
      "Текущее значение стора (автоподписка, реактивно)",
      "Сам объект стора",
      "Функция подписки",
      "Дескриптор отписки"
    ],
    "correctIndex": 0,
    "explanation": "Префикс `$` включает автоподписку: `$cart` — последнее значение, оно обновляется при уведомлениях и очищается при уничтожении компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "Разовое чтение в обработчике без постоянной подписки:\n\n```svelte\nimport { get } from 'svelte/store';\nimport { settings } from './stores.js';\nfunction apply() { return get(settings).theme; }\n```\n`get` здесь:",
    "options": [
      "Подписывается навсегда",
      "Подписывается, синхронно снимает текущее значение и отписывается",
      "Возвращает промис следующей установки значения",
      "Создаёт производный стор"
    ],
    "correctIndex": 1,
    "explanation": "`get(store)` — императивное разовое чтение: подписка, снятие значения и отписка за один вызов.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "Что должна возвращать или сохранять ручная подписка в коде модуля, чтобы избежать утечек?",
    "options": [
      "Ничего",
      "Промис",
      "Функцию отписки, которую возвращает `subscribe`, вызываемую по завершении",
      "Ссылку на стор"
    ],
    "correctIndex": 2,
    "explanation": "Возвращаемое значение контракта — дескриптор очистки; если его отбросить, подписка (и её колбэки) останется живой.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "Функция запуска стора создаёт `setInterval`. Она останавливается, когда:",
    "options": [
      "Модуль перезагружается",
      "Происходит первый `set`",
      "Никогда — интервалы вечны",
      "Число подписчиков падает до нуля (выполняется остановка)"
    ],
    "correctIndex": 3,
    "explanation": "Ленивый жизненный цикл: запуск при первом подписчике, остановка (с очисткой интервала) при последней отписке.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "readable-stores"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "Сценарий утечки при серверном рендеринге: `writable(user)` на уровне модуля, установленный во время загрузки запроса. Следующий запрос от другого пользователя увидит:",
    "options": [
      "Значение предыдущего пользователя (серверные модули общие) — вместо этого используйте `locals` или данные на запрос",
      "Автоматически новый стор на каждый запрос",
      "Ничего — сторы существуют только на клиенте",
      "Выживают только куки"
    ],
    "correctIndex": 0,
    "explanation": "Состояние серверного модуля сохраняется между запросами; данные на запрос должны жить в `locals` SvelteKit, а не в общих сторах модуля.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "server-side-rendering"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "Какой объект удовлетворяет контракту стора для автоподписки через `$`?",
    "options": [
      "Обычный объект `{ value: 1 }`",
      "`{ subscribe(run) { run(1); return () => {}; } }`",
      "Только `{ set(v) {} }`",
      "Промис"
    ],
    "correctIndex": 1,
    "explanation": "Весь контракт — это `subscribe(run)`: он вызывает переданную функцию со значением и возвращает функцию отписки.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "Повторная подписка при смене идентичности стора (`$current`, где `current` переназначается на другой стор): сгенерированный компилятором код:",
    "options": [
      "Сохраняет старую подписку",
      "Выдаёт ошибку",
      "Отписывается от старого, подписывается на новый, обновляет значение",
      "Объединяет оба стора"
    ],
    "correctIndex": 2,
    "explanation": "Автоподписка следит за переменной стора: замена стора реактивно переключает подписку и значение.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "reactivity"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "Перевод общего стора модуля на руны (идиома Svelte 5): замените синглтон `writable` на:",
    "options": [
      "Обычный экспортируемый `let`",
      "Контекст везде",
      "Куки",
      "Модуль `.svelte.ts`, экспортирующий `$state` (часто `export const cart = $state([...])` или экземпляр класса)"
    ],
    "correctIndex": 3,
    "explanation": "Руновые модули — современный дом для общего состояния: та же семантика синглтона без обвязки подписки.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "state-runes"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "Сторонний наблюдаемый объект с `subscribe(next) => unsubscribe`: компоненты Svelte получают его текущее значение через:",
    "options": [
      "Автоподписку `$store` (подходит контракт по утиной типизации)",
      "Ничего — несовместимо",
      "`bind:`",
      "Только `$effect` плюс ручная подписка (тоже допустимый императивный стиль)"
    ],
    "correctIndex": 0,
    "explanation": "Любой объект с контрактом подписки работает с префиксом `$` — ради совместимости контракт и существует (ручная подписка — запасной путь).",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "Два компонента оба используют `$user`. Один размонтируется. Подписка другого:",
    "options": [
      "Тоже отменяется (общая отписка)",
      "Остаётся живой — каждая автоподписка отписывается независимо при своём уничтожении",
      "Обе подписки создаются заново с нуля",
      "Выбрасывает исключение"
    ],
    "correctIndex": 1,
    "explanation": "Учёт подписчиков ведётся при очистке каждой подписки; оставшиеся компоненты продолжают получать значения.",
    "docUrl": "https://svelte.dev/docs/svelte/stores",
    "topics": [
      "stores",
      "lifecycle"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "Стор часов: что он делает при подписке?\n\n```svelte\nimport { readable } from 'svelte/store';\nexport const now = readable(new Date(), (set) => {\n  const id = setInterval(() => set(new Date()), 1000);\n  return () => clearInterval(id);\n});\n```",
    "options": [
      "Тикает с момента загрузки модуля вечно",
      "Требует префикс `$` для запуска",
      "Интервал запускается при первом подписчике, очищается при последней отписке; подписчики сразу получают `new Date()`",
      "Не читается через `get`"
    ],
    "correctIndex": 2,
    "explanation": "Ленивый запуск и возвращаемая очистка поверх `setInterval` — канонический жизненный цикл стора только для чтения.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "Потребитель пробует `time.set(...)` на результате `readable`. Итог:\n\n```svelte\nexport const time = readable(0, (set) => { /*...*/ });\n```",
    "options": [
      "Работает — метод установки скрыт лишь соглашением",
      "Создаётся записываемая копия",
      "Установка молча игнорируется",
      "Ошибка типа или времени выполнения: стор только для чтения предоставляет только `subscribe` (без установки и обновления)"
    ],
    "correctIndex": 3,
    "explanation": "Смысл стора только для чтения в том, чтобы не давать сеттеры: в типовой поверхности нет `set`, и это проверяется на этапе компиляции.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "`prefers-reduced-motion` как стор только для чтения: при запуске нужно подписаться, а при очистке отписаться:",
    "options": [
      "Слушатель изменений `matchMedia`; остановка его снимает",
      "Ничего — медиазапросы статичны",
      "Наблюдатель изменения размера элемента страницы",
      "Интервал с опросом"
    ],
    "correctIndex": 0,
    "explanation": "Сторы событийных источников подписываются при запуске и отписываются при остановке: симметричный жизненный цикл слушателя медиазапроса.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "accessibility"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "Число подписчиков меняется 1→0→1 на этом сторе только для чтения. Вызовы запуска и остановки:",
    "options": [
      "Запуск один раз при создании",
      "Запуск, остановка, снова запуск (новый интервал и слушатель на каждую эпоху первого подписчика)",
      "Два запуска без остановки",
      "Остановка только при выгрузке страницы"
    ],
    "correctIndex": 1,
    "explanation": "Каждое прохождение через ноль очищает и заново взводит: эпохи независимы.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "Начальное значение до любого вызова `set`: подписчики `readable('idle', start)` сначала получают:",
    "options": [
      "Ничего, пока запуск не вызовет установку",
      "`undefined`",
      "'idle' сразу при подписке",
      "Ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Переданное начальное значение и есть первое отправленное значение; `set` в запуске управляет последующими изменениями.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "Экспорт только производного представления приватного записываемого стора: правильный фасад использует:",
    "options": [
      "Экспорт записываемого стора (доверие потребителям)",
      "Двусторонний `bind:`",
      "Заморозку объекта",
      "`derived(privateStore, ...)` или экспорт только для чтения вместо записываемого"
    ],
    "correctIndex": 3,
    "explanation": "Разделение публикации и подписки: владельцы держат записываемый стор приватным, а потребители подписываются на производное значение только для чтения.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "derived-stores"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "Стор статуса сети только для чтения не обновляется после перехода в офлайн. Вероятная ошибка:",
    "options": [
      "Слушатели `online`/`offline`, подключённые при запуске, вызывают установку с неверным событием или объектом либо вообще не подключены",
      "Запуск не вернул очистку (к обновлениям не относится)",
      "Сторы только для чтения не умеют слушать",
      "Начальное значение блокирует обновления"
    ],
    "correctIndex": 0,
    "explanation": "Обновления целиком зависят от того, что обработчики событий в запуске вызывают `set`; отсутствующие или неверные слушатели замораживают значение.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "events"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "Симметрия очистки: запуск добавляет `window.addEventListener('resize', h)`. Остановка должна:",
    "options": [
      "Очистить все слушатели глобального объекта",
      "Вызвать `removeEventListener('resize', h)` с той же ссылкой на обработчик",
      "Перезагрузить слушатели: в следующую эпоху дубликаты добавятся автоматически (это нормально)",
      "Ничего — сборщик мусора справится"
    ],
    "correctIndex": 1,
    "explanation": "Удаление по той же ссылке не даёт слушателям накапливаться между эпохами подписки.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "lifecycle"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "Какой случай больше подходит для `readable`, чем для `writable`?",
    "options": [
      "Корзина покупок, которую редактируют многие компоненты",
      "Состояние поля формы",
      "Отслеживание геолокации, питающее компоненты, которые не должны выдумывать позиции",
      "Переключатель темы, устанавливаемый кликами пользователя"
    ],
    "correctIndex": 2,
    "explanation": "Односторонние внешние источники (геолокация, часы, соединение) подходят для стора только для чтения: наблюдай, но не пиши.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "`get(now)` на сторе только для чтения без других подписчиков:",
    "options": [
      "Возвращает начальное значение без запуска",
      "Выбрасывает исключение: стору для чтения нужен `$`",
      "Запускает интервал навсегда",
      "Кратковременно подписывается (запуск выполняется), читает, отписывается (остановка выполняется)"
    ],
    "correctIndex": 3,
    "explanation": "`get` всё равно проходит через подписку и отписку, ненадолго взводя, а затем очищая источник.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "readable-stores",
      "stores"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "Обновления стора счётчика: после\n\n```\ncount.update(n => n + 1)\n```\n\nдвух раз с нуля `$count` в разметке читается как:",
    "options": [
      "`2` (каждое обновление устанавливает преобразованное значение)",
      "`0` (обновление не уведомляет)",
      "`1`",
      "`undefined`"
    ],
    "correctIndex": 0,
    "explanation": "`update(fn)` применяет переданную функцию к текущему значению и устанавливает его с уведомлением: два инкремента дают 2.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "Поиск ошибки: интерфейс не обновляется после `cart.update(c => { c.push(item); return c; })`. Причина и исправление:",
    "options": [
      "Обновление сломано для массивов",
      "Возвращается та же ссылка → проверка равенства пропускает уведомление; верните новый массив (`[...c, item]`) или используйте `$state`",
      "Нужен `$effect`, чтобы подписаться",
      "Мутация массива запрещена для сторов"
    ],
    "correctIndex": 1,
    "explanation": "Проверка по ссылке проглатывает установку того же объекта; неизменяемая замена гарантирует уведомление в мире сторов.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "`theme.set('dark')` два раза подряд: подписчики уведомляются:",
    "options": [
      "Дважды",
      "Никогда",
      "Фактически один раз — вторая установка того же примитива пропускается по равенству",
      "Только при размонтировании"
    ],
    "correctIndex": 2,
    "explanation": "Проверка безопасного равенства замыкает одинаковые примитивы, избегая лишней работы вниз по цепочке.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "performance"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "Стиль замены корзины: `cart.set([...$cart, item])` против мутации — со сторами нужно:",
    "options": [
      "Мутация допустима при подписке через `$`",
      "Вызвать `invalidate`",
      "Использовать стор только для чтения",
      "Заменять новой ссылкой, чтобы уведомление сработало (иначе проверка равенства может его пропустить)"
    ],
    "correctIndex": 3,
    "explanation": "Сторы уведомляют при установке с изменением; новые ссылки — надёжный триггер для состояния объектов и массивов.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "`writable()` без начального значения: `$settings` до первой установки равен:",
    "options": [
      "`undefined`",
      "Принудительно `null`",
      "`{}`",
      "Узел ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Начальное значение необязательно и до установки равно `undefined`.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "Записываемый стор с запуском:\n\n```\nwritable(0, (set) => { const id = setInterval(() => set(0), 5000); return () => clearInterval(id); })\n```\n\n— запуск и остановка следуют:",
    "options": [
      "Каждому вызову установки",
      "Правилам стора только для чтения (первая подписка и последняя отписка)",
      "Только времени импорта",
      "Никогда не выполняются"
    ],
    "correctIndex": 1,
    "explanation": "Записываемые сторы принимают тот же необязательный жизненный цикл запуска и остановки для ленивой внешней синхронизации.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "readable-stores"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "Руновая замена этого стора корзины в новом модуле Svelte 5:\n\n```svelte\n// cart.svelte.ts pattern\nexport const cart = $state({ items: [] });\n```\nПосле добавления `cart.items.push(x)`:",
    "options": [
      "Нужно переназначение, как со сторами",
      "Выбрасывает исключение (прокси доступны только для чтения)",
      "Обновляется реактивно — прокси-массив уведомляет читателей",
      "Работает только в компонентах"
    ],
    "correctIndex": 2,
    "explanation": "Миграция меняет контракт мутации: прокси `$state` заставляют добавление уведомлять, в отличие от ссылок сторов.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "writable-stores",
      "state-runes"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "Ручная очистка подписки в эффекте компонента:\n\n```svelte\n$effect(() => {\n  const unsub = settings.subscribe(v => last = v);\n  return unsub;\n});\n```\nВозврат эффекта здесь:",
    "options": [
      "Игнорируется",
      "Сохраняет значение",
      "Делает подписываемый стор производным",
      "Вызывает `unsub()` перед повторным запуском или размонтированием — правильная очистка"
    ],
    "correctIndex": 3,
    "explanation": "Возврат функции отписки как очистки эффекта связывает срок жизни подписки со сроком жизни эффекта.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "effect-runes"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "```\nupdate(o => ({ ...o, theme: 'dark' }))\n```\n\nуведомляет интерфейс, потому что:",
    "options": [
      "Новая ссылка на объект не проходит проверку равенства (считается изменением), подписчики запускаются",
      "Оператор расширения принудительно делает глубокое уведомление",
      "Обновление всегда уведомляет независимо ни от чего",
      "Объекты обходят проверку равенства"
    ],
    "correctIndex": 0,
    "explanation": "Новая ссылка означает изменение по правилам стора, поэтому подписчики получают новый объект.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "reactivity"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "Установка стора из обработчика события в разметке:\n\n```\nonclick={() => count.set($count + 1)}\n```\n\n— чтение `$count` здесь:",
    "options": [
      "Устаревшее на единицу (асинхронно)",
      "Текущее значение из снимка автоподписки на момент клика",
      "Не определено вне разметки",
      "Запрещено — используйте обновление"
    ],
    "correctIndex": 1,
    "explanation": "`$store` при чтении синхронно отражает последнее уведомлённое значение; `update` — свободная от гонок альтернатива при конкурентности.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "writable-stores",
      "events"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "Производный итог:\n\n```\nderived(cart, $c => $c.reduce(...))\n```\n\n— при установке нового массива в cart, `$total`:",
    "options": [
      "Устаревшее значение до повторного монтирования",
      "Исключение: derived требует $state",
      "Пересчитывается и публикует новый итог подписчикам",
      "Обновляется только при get()"
    ],
    "correctIndex": 2,
    "explanation": "Производный стор подписывается на источник; при изменении источника он пересчитывается и уведомляет подписчиков новым итогом.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "Синтаксис производного стора с несколькими источниками:\n\n```svelte\nconst summary = derived([price, qty], ([p, q]) => p * q);\n```\n\nПри изменении любого из сторов:",
    "options": [
      "Никогда не пересчитывается (нужен ручной get)",
      "Ошибка — массивы не поддерживаются",
      "Важен только первый источник",
      "Пересчитывается с обоими актуальными значениями"
    ],
    "correctIndex": 3,
    "explanation": "Массив источников передаёт массив значений; изменение любого источника повторно запускает колбэк.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "Проверка ленивости: `derived` создан, но на него ни разу не подписались — подписки на источники:",
    "options": [
      "Отсутствуют — подписывается только пока есть подписчики",
      "Активны с момента создания",
      "Активны только на сервере",
      "Создаются навсегда при каждом вызове get()"
    ],
    "correctIndex": 0,
    "explanation": "Производные сторы образуют ленивый граф: работа с источниками не начинается, пока не появится интерес со стороны подписчиков.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "performance"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "Асинхронный производный стор в форме колбэка: правильная форма:",
    "options": [
      "`derived(src, async (v) => ...)` возвращает промис как значение",
      "`derived(src, (v, set) => { fetch(...).then(r => set(r)); return () => {/*cancel*/}; })`",
      "`derived(src, (v) => { set(v); })` без параметра set",
      "Производные сторы вообще не могут быть асинхронными"
    ],
    "correctIndex": 1,
    "explanation": "Перегрузка `(value, set)` публикует значение, когда оно готово, и может вернуть функцию очистки для незавершённой работы.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "Цепочка: `derived(derived(a, ...), ...)` работает, потому что:",
    "options": [
      "Не работает — источники должны быть записываемыми",
      "Разрешено только два уровня",
      "Любой стор с методом subscribe может быть источником, включая производные",
      "Нужен префикс `$` у источников"
    ],
    "correctIndex": 2,
    "explanation": "Цепочки производных сторов подписываются лениво на каждом слое.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "stores"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "Логический производный стор\n\n```\nderived(n, n => n > 10)\n```\n\nпереключение 11→12: подписчики ниже:",
    "options": [
      "Уведомляются при каждом изменении без исключений",
      "Отписываются",
      "Получают сырое значение 12",
      "Могут не получить уведомление — результат всё ещё `true` (безопасное сравнение)"
    ],
    "correctIndex": 3,
    "explanation": "Равные примитивные результаты отфильтровываются, что предотвращает лишние обновления ниже, когда вычисленное значение не изменилось.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "Эквивалент на рунах для `derived(list, $l => $l.length)`:",
    "options": [
      "`let len = $derived(list.length)` для списка из `$state`",
      "`$effect`, копирующий длину",
      "`readable(list.length)`",
      "Ручная подписка в onMount"
    ],
    "correctIndex": 0,
    "explanation": "То же ленивое вычисление, но на рунах: `$derived` поверх реактивного состояния.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-stores",
      "derived-runes"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "Экспорт отфильтрованного представления без утечки сеттера: экспортируйте:",
    "options": [
      "Исходный записываемый стор (доверие)",
      "`derived(source, v => v.filter(...))` — вычисляемый фасад только для чтения",
      "Снимок `get(source)`",
      "Копию `$state`, синхронизируемую опросом"
    ],
    "correctIndex": 1,
    "explanation": "Фасады на производных сторах обеспечивают односторонний поток для вычисляемых представлений.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "writable-stores"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "Источник заменён новым массивом с тем же содержимым: фильтрация в производном сторе пересчитывается и:",
    "options": [
      "Пропускается (глубокое сравнение)",
      "Выбрасывает ошибку дубликата ключа",
      "Пересчитывается; подписчики уведомляются, если ссылка или значение результата изменились по правилам сравнения",
      "Отписывается от источника"
    ],
    "correctIndex": 2,
    "explanation": "Сторы фильтруют по ссылочному или примитивному равенству, а не по глубокому — новый отфильтрованный массив передаётся дальше.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores",
      "reactivity"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "Неверное использование: потребитель вызывает `.set()` у результата производного стора, чтобы принудительно задать значение. Правильный ответ:",
    "options": [
      "Работает — производные сторы записываемые",
      "Создаёт новый записываемый стор",
      "Тихо игнорируется во время выполнения только в продакшене",
      "Ошибка типов: производные сторы предоставляют только subscribe; вместо этого пишите в источник"
    ],
    "correctIndex": 3,
    "explanation": "Производные сторы — это проекции своих источников; чтобы изменить выход, нужно изменить входы.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-store",
    "topics": [
      "derived-stores"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "Связывание поставщика и потребителя: какой код делится `theme` со всеми потомками?\n\n```svelte\n<!-- Provider -->\n<script>\n  import { setContext } from 'svelte';\n  setContext('theme', $state({ dark: false }));\n</script>\n<!-- Consumer (deep child) -->\n<script>\n  import { getContext } from 'svelte';\n  const theme = getContext('theme');\n</script>\n```",
    "options": [
      "Это работает — пара set/get с реактивным объектом в контексте",
      "getContext должен быть внутри обработчика",
      "Ключи контекста должны быть пропсами",
      "setContext должен быть в onMount"
    ],
    "correctIndex": 0,
    "explanation": "Вызовы set/get на этапе инициализации с общим объектом `$state` дают потомкам живую реактивную ссылку без проброса пропсов.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "Вызов `getContext('theme')` внутри обработчика `onclick` вместо верхнего уровня:",
    "options": [
      "Работает так же",
      "Не работает или возвращает бессмысленное значение — контексту нужен инициализирующий компонент",
      "Возвращает корневой контекст",
      "Автоматически создаёт ключ"
    ],
    "correctIndex": 1,
    "explanation": "getContext — API только для инициализации: у обработчиков и эффектов нет текущего компонента, от которого можно унаследовать контекст.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "Вложенные поставщики задают один и тот же ключ 'api': лист под внутренним поставщиком получает:",
    "options": [
      "Значение внешнего поставщика (глобальные значения объединяются)",
      "Ошибку при повторной установке",
      "Значение внутреннего (ближайшего предка) — затенение по поддереву",
      "Оба значения в виде массива"
    ],
    "correctIndex": 2,
    "explanation": "Наследование контекста затеняет по поддереву: ближайший поставщик выигрывает только для своих потомков.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "Доступ из соседнего компонента: поставщик A задаёт 'x'; соседний компонент B (не потомок) вызывает getContext('x'):",
    "options": [
      "Получает значение A (глобальная карта)",
      "Получает копию от A",
      "Выбрасывает ошибку дубликата ключа",
      "`undefined` или отсутствие — контекст течёт вниз, а не вбок или вверх"
    ],
    "correctIndex": 3,
    "explanation": "Наследование строго от предка к потомку; соседние компоненты ничего не разделяют через контекст.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "component-composition"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "Необязательный контекст со значением по умолчанию:\n\n```svelte\nconst cfg = hasContext('cfg') ? getContext('cfg') : defaults;\n```\n\nЕсли ни один предок его не задал, значением `cfg` будет:",
    "options": [
      "`defaults` (hasContext защищает вызов)",
      "Ошибка",
      "`undefined` с типом defaults",
      "Новый пустой контекст"
    ],
    "correctIndex": 0,
    "explanation": "`hasContext` позволяет делать необязательных поставщиков с локальными значениями по умолчанию.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "Обычный объект в контексте, изменённый поставщиком (`cfg.theme = 'dark'`): разметка потребителя:",
    "options": [
      "Обновляется автоматически",
      "Не обновляется — обычные объекты не реактивны; оберните в `$state` (или стор) перед setContext",
      "Обновляется только при следующем монтировании",
      "Выбрасывает ошибку мутации"
    ],
    "correctIndex": 1,
    "explanation": "Контекст передаёт ссылки; реактивность должна исходить от `$state` или сторов внутри переданного значения.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "reactivity"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "Шаблон типизированного ключа контекста, исключающий коллизии между библиотеками:",
    "options": [
      "Строка 'data' везде",
      "Числовые ключи 1,2,3",
      "Ключ в виде `Symbol` (или уникального объекта) уровня модуля, экспортируемый вместе с типом значения",
      "Имена классов компонентов в виде строк"
    ],
    "correctIndex": 2,
    "explanation": "Уникальные ключи-символы или ключи-объекты предотвращают коллизии между библиотеками и несут контракт типа значения.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "svelte-typescript"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "Состояние мастера, общее через контекст: поставщик хранит экземпляр реактивного класса. Шаги читают `wizard.current` — обновления проходят, потому что:",
    "options": [
      "Контекст повторно рендерит потомков при установке",
      "setContext вызывается при каждом изменении шага",
      "Фреймворк пробрасывает пропсы",
      "Читатели отслеживают поля `$state` переданного экземпляра"
    ],
    "correctIndex": 3,
    "explanation": "Контекст передаёт ссылку один раз; собственная реактивность рун экземпляра управляет всеми читателями.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "state-runes"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "Два экземпляра одного компонента-поставщика на одной странице (два дерева): значения контекста:",
    "options": [
      "Изолированы по дереву и экземпляру — каждое поддерево получает значение своего поставщика",
      "Общие (карта модуля)",
      "Глобально побеждает последний смонтированный",
      "Ошибка: дублирующиеся поставщики"
    ],
    "correctIndex": 0,
    "explanation": "Область действия по дереву — основное свойство контекста: смонтируйте два поставщика и получите два независимых значения.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "components"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "`setContext`, вызванный в колбэке `onMount`:",
    "options": [
      "Работает, потомки читают позже",
      "Слишком поздно — окно инициализации закрыто; потомки уже инициализированы без него",
      "Работает только для позже смонтированных дочерних компонентов",
      "Автоматически поднимается на этап инициализации"
    ],
    "correctIndex": 1,
    "explanation": "API регистрации должны вызываться в синхронной фазе инициализации; onMount выполняется после того, как дерево построило свои карты контекста.",
    "docUrl": "https://svelte.dev/docs/svelte/context",
    "topics": [
      "context",
      "lifecycle"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "Этот общий модуль счётчика не реактивен в обычном TypeScript. Исправление:\n\n```ts\n// counter.ts\nexport let n = $state(0);\nexport function inc() { n++; }\n```",
    "options": [
      "Импортировать из 'svelte'",
      "Обернуть в стор",
      "Переименовать в `counter.svelte.ts`, чтобы компилятор распознал `$state`",
      "Добавить комментарий `// @rune`"
    ],
    "correctIndex": 2,
    "explanation": "Распознавание рун зависит от имени файла: общая реактивная логика должна жить в модулях `.svelte.js` или `.svelte.ts`.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "Проверка отсутствия импортов: в какую строку нужно добавить импорт, чтобы она заработала?\n\n```svelte\n<script>\n  let count = $state(0);\n  let double = $derived(count * 2);\n</script>\n```",
    "options": [
      "`$state` нужно импортировать",
      "Только `$derived`",
      "Всем рунам нужен импорт плагина",
      "Ни в какую — руны являются глобальными для компилятора в файлах `.svelte`"
    ],
    "correctIndex": 3,
    "explanation": "Руны распознаются синтаксически компилятором Svelte; для их использования в файлах компонентов и модулей ничего не импортируется.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "compiler"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "Компонент использует `$state`, а соседний файл использует `$:` с обычной реактивностью `let`. Результат по файлам:",
    "options": [
      "Первый в режиме рун; второй в устаревшем режиме — режим определяется для каждого компонента",
      "Оба стиля реактивности объединяются глобально",
      "Ошибка сборки при смешивании в одном проекте",
      "Второй автоматически становится на руны"
    ],
    "correctIndex": 0,
    "explanation": "Режим определяется для каждого компонента по использованию рун, поэтому мигрированные и устаревшие файлы сосуществуют при постепенной миграции.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "reactive-statements"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "`$inspect(state)` в компоненте: в продакшен-сборке вызов:",
    "options": [
      "Отправляет логи в аналитический эндпоинт",
      "Вырезается (руна отладки только для разработки)",
      "Выбрасывает ошибку в продакшене",
      "Превращается в пустую функцию времени выполнения, которая всё равно поставляется"
    ],
    "correctIndex": 1,
    "explanation": "`$inspect` — это средство разработки, удаляемое компилятором из продакшен-сборки.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "devtools"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "Эффекту уровня модуля вне любого компонента нужна область видимости: используйте:",
    "options": [
      "`$effect` без обёртки в `.svelte.ts` (автоматически привязывается к ближайшему компоненту)",
      "`onMount` в модуле",
      "`$effect.root(() => { $effect(...) })` с возвращаемой функцией очистки, принадлежащей модулю или классу",
      "Невозможно вне компонентов"
    ],
    "correctIndex": 2,
    "explanation": "`$effect.root` создаёт отсоединённую реактивную область для модулей и классов; владелец должен вызвать её очистку.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "Обычный `let` в компоненте на рунах, изменённый кнопкой, — разметка НЕ обновляется, потому что:",
    "options": [
      "Кнопки не могут изменять let",
      "Обработчикам нужен $effect",
      "let в рунах является const",
      "Обычному let не хватает связи с `$state`; компилятор не инструментирует его в режиме рун"
    ],
    "correctIndex": 3,
    "explanation": "Режим рун требует явных `$state` или `$props`; обычные переменные — это обычный JavaScript без отслеживания.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "Шаблон реактивного класса в `.svelte.ts`:\n\n```ts\nexport class Timer {\n  seconds = $state(0);\n  tick() { this.seconds++; }\n}\n```\n\nКомпонент хранит `const t = new Timer()`; после `t.tick()` значение `{t.seconds}`:",
    "options": [
      "Обновляется — поле является отслеживаемым сигналом экземпляра",
      "Устаревшее (поля класса не реактивны)",
      "Только если передано как проп",
      "Требует обернуть экземпляр в $state"
    ],
    "correctIndex": 0,
    "explanation": "Поля класса могут быть сигналами в модулях с рунами; читатели поля экземпляра отслеживают его как любой `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "runes",
      "state-runes"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "SSR-рендеринг компонента на рунах, использующего `$derived` на серверных данных:",
    "options": [
      "Производные сторы пропускаются на сервере",
      "Производный стор вычисляется во время SSR-рендеринга для HTML-вывода (синхронное чистое вычисление)",
      "Ошибка: руны только на клиенте",
      "Производные сторы становятся промисами"
    ],
    "correctIndex": 1,
    "explanation": "Руны работают в SSR; чистые производные вычисляются для серверного HTML так же, как на клиенте.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "server-side-rendering"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "Очистка `$effect.root` забыта в синглтоне модуля, который создаёт корни при каждом вызове: последствие:",
    "options": [
      "Ничего — сборщик мусора соберёт эффекты",
      "Компилятор предупреждает жёсткой ошибкой",
      "Утёкшие эффекты продолжают выполняться и удерживают замыкания после исчезновения владельцев",
      "Эффекты автоматически освобождаются на каждом тике"
    ],
    "correctIndex": 2,
    "explanation": "Отсоединённые корни живут, пока не выполнится их очистка; если её забыть, подписки утекают, а состояние удерживается.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "runes",
      "effect-runes"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "Решение, где разместить общую логику: помощник `useMediaQuery`, которому нужен `$state`, следует поместить в:",
    "options": [
      "Обычный `media.ts`",
      "Внутрь `<style>`",
      "Файл стора (единственный вариант)",
      "`media.svelte.ts`, возвращающий реактивный объект или класс"
    ],
    "correctIndex": 3,
    "explanation": "Помощникам, использующим руны, нужны модули с включёнными рунами (`.svelte.ts`); в обычном `.ts` нет магии `$state`.",
    "docUrl": "https://svelte.dev/docs/svelte/what-are-runes",
    "topics": [
      "runes",
      "svelte-typescript"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "Глубокая мутация обновляет интерфейс здесь потому, что:\n\n```svelte\n<script>let user = $state({ name: 'Ada' });</script>\n<button onclick={() => user.name = 'Grace'}>edit</button>\n<p>{user.name}</p>\n```",
    "options": [
      "объект `$state` является прокси; запись в свойство уведомляет читателей этого свойства",
      "Присваивание user.name переназначает user (переписывание компилятором)",
      "Разметка опрашивает user.name каждый кадр",
      "Это не так — нужно переназначение"
    ],
    "correctIndex": 0,
    "explanation": "Вложенные записи через прокси отслеживаются по каждому свойству, поэтому `{user.name}` перерисовывается без замены объекта.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "С `$state.raw` та же кнопка `user.name = 'Grace'`:",
    "options": [
      "Обновляет интерфейс так же",
      "Не уведомляет (срабатывает только переназначение) — абзац сохраняет старое имя",
      "Ошибка: $state.raw-объекты заморожены",
      "Обновляется после tick автоматически"
    ],
    "correctIndex": 1,
    "explanation": "`.raw` отказывается от глубокого проксирования: мутации невидимы для реактивности, пока переменная не переназначена.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "Отправка состояния в API: какое значение безопасно для тела `JSON.stringify`/`fetch`?\n\n```svelte\nlet draft = $state({ text: 'hi' });\nconst saved = $state.snapshot(draft);\n```",
    "options": [
      "`draft`-прокси напрямую (падает на пограничных случаях клонирования/сериализации)",
      "Любое — прокси сериализуются прозрачно везде",
      "`saved` — обычный снимок, отвязанный от прокси",
      "Только через `structuredClone(draft)`"
    ],
    "correctIndex": 2,
    "explanation": "Снимок разворачивает прокси в обычные данные для границ сериализации/клонирования; прокси могут ломать structuredClone и проверки идентичности.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "Отвязка снимка: после `const saved = $state.snapshot(draft)` изменение `draft.text` делает `saved.text`:",
    "options": [
      "Обновляемым в реальном времени (снимок — это представление)",
      "Равным undefined",
      "Синхронизированным через прокси",
      "Остаётся значением на момент снимка (обычная копия)"
    ],
    "correctIndex": 3,
    "explanation": "Снимок — это обычная копия на определённый момент; последующие изменения прокси до него не доходят.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "Состояние экземпляра класса:\n\n```svelte\n<script>\n  class Counter { n = 0; inc() { this.n++; } }\n  let c = $state(new Counter());\n</script>\n<button onclick={() => c.inc()}>{c.n}</button>\n```\nПосле клика надпись на кнопке показывает:",
    "options": [
      "'1' — поля экземпляра проксированы, методы сохранены",
      "'undefined' (методы потеряны)",
      "По-прежнему '0'",
      "Ошибку при вызове inc"
    ],
    "correctIndex": 0,
    "explanation": "`$state` проксирует экземпляры классов, сохраняя методы прототипа и делая собственные поля реактивными.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "runes"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "Паттерн общего состояния модуля:\n\n```svelte\n// theme.svelte.ts\nexport const theme = $state({ dark: false });\n```\nДва компонента, переключающие `theme.dark`, видят изменения друг друга потому, что:",
    "options": [
      "Они копируют через props",
      "Один и тот же импортированный реактивный синглтон отслеживается всеми читателями",
      "CSS-переменные синхронизируют их",
      "Они не разделяют состояние — каждый импорт клонирует"
    ],
    "correctIndex": 1,
    "explanation": "Выполнение модуля происходит один раз: один объект `$state`, много отслеживаемых читателей в разных компонентах.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "context"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "Ловушка зеркала пропса:\n\n```svelte\n<script>let { value } = $props(); let local = $state(value);</script>\n```\nРодитель позже меняет `value` 1→9. `local` становится:",
    "options": [
      "9 автоматически (props текут в $state)",
      "Ошибкой компиляции",
      "Остаётся 1 — `$state(value)` захватил только начальное значение; для синхронизации нужны effect/bindable/derived",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "`$state(prop)` — это однократное начальное значение, а не подписка; классическая ошибка устаревшего зеркала; используйте `$derived` для зеркал только для чтения или `$bindable` для редактируемых.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "props"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "Редактирование списка: `tags.push('new')` для массива `$state` в обработчике обновляет\n\n```\n{#each tags}\n```\n\nпотому что:",
    "options": [
      "each перепроверяет длину каждый кадр",
      "Push переназначает автоматически",
      "Нужно `tags = tags` после push",
      "Push через прокси уведомляет читателей длины/индексов"
    ],
    "correctIndex": 3,
    "explanation": "Прокси массива перехватывает записи длины/индексов, помечая читателей блока each как устаревших.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "loops"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "Запись равного значения:\n\n```\ncount = $state(5)\n```\n\nуже 5; эффект, читающий count, при переназначении на 5:",
    "options": [
      "Пропускается — проверка равенства предотвращает пометку устаревшим",
      "Запускается снова (любая запись уведомляет)",
      "Запускается только в режиме разработки",
      "Выбрасывает ошибку при установке равного значения"
    ],
    "correctIndex": 0,
    "explanation": "Запись равного примитива не инвалидирует зависимые значения, избегая лишних циклов эффектов.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "reactivity"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "Большой внешний набор данных, обрабатываемый неизменяемо: предпочтительнее:",
    "options": [
      "`$state(data)` с глубоким проксированием",
      "`$state.raw(data)` — срабатывает только переназначение, нет накладных расходов прокси на каждое свойство",
      "Обычный let + ручной tick",
      "Стор с мутацией"
    ],
    "correctIndex": 1,
    "explanation": "`.raw` подходит для сценариев неизменяемой замены и избегает проксирования огромных/внешних структур.",
    "docUrl": "https://svelte.dev/docs/svelte/$state",
    "topics": [
      "state-runes",
      "performance"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "Что покажет абзац после одного клика по 'dec' (из 3)?\n\n```svelte\n<script>\n  let n = $state(3);\n  let label = $derived(n > 2 ? 'big' : 'small');\n</script>\n<button onclick={() => n--}>dec</button><p>{label}</p>\n```",
    "options": [
      "'big' (derived зафиксирован при создании)",
      "'undefined'",
      "'small' (n=2, derived пересчитывается при чтении)",
      "По-прежнему 'big' до перемонтирования"
    ],
    "correctIndex": 2,
    "explanation": "Инвалидация помечает derived устаревшим; чтение в абзаце пересчитывает его при n=2 → 'small'.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "Многооператорное вычисление должно находиться в:\n\n```svelte\nlet stats = $derived.by(() => {\n  let sum = 0; for (const v of values) sum += v;\n  return { sum, avg: sum / values.length };\n});\n```\nИспользование вместо этого простого выражения `$derived(sum...)` привело бы к:",
    "options": [
      "Работе одинаково (выражения или операторы — неважно)",
      "Немедленному вычислению",
      "Автоматическому созданию эффекта",
      "Ошибке/неудобству — `.by` существует для блочных тел; форма выражения принимает одно выражение"
    ],
    "correctIndex": 3,
    "explanation": "`$derived.by` — многострочный вариант с такими же ленивыми и кэширующими свойствами.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "Цепочка derived: a→b→c, меняется только `a`, `c` пока никто не читает. Функция `b` запускается:",
    "options": [
      "Не раньше, чем c (или другой читатель) запросит через b",
      "Сразу при изменении a",
      "Больше никогда",
      "Только в режиме разработки"
    ],
    "correctIndex": 0,
    "explanation": "Графы с выборкой по запросу держат непрочитанные цепочки в покое: устаревание распространяется флагами, вычисление происходит по требованию.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "Проверка ромба: a=2 → b=a+1=3, c=a*2=4, d=b+c. Абзац `{d}` после того, как a станет 5:",
    "options": [
      "`8` (устаревшее c)",
      "`16` (b=6, c=10, согласованно)",
      "`11` (a+... смешано)",
      "`6`"
    ],
    "correctIndex": 1,
    "explanation": "Топологическая схема «проталкивание-выборка» избегает промежуточных чтений: d видит обе ветви при a=5 → 6+10=16.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "Попытка `total = 5`, где `total` — это `$derived(...)`, чтобы переопределить фильтр:",
    "options": [
      "Переопределяет до следующего изменения зависимости",
      "Задним числом становится `$state`",
      "Недействительно — derived только для чтения; измените исходное состояние/входные данные фильтра",
      "Молча игнорируется только в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Значения derived — это проекции; пользовательские переопределения должны жить в отдельном `$state`, которым derived не владеет (или в ручных флагах режима).",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "Подглядывание без подписки внутри derived:\n\n```svelte\nlet fallback = $derived(untrack(() => defaults.theme) ?? 'light');\n```\nКогда `defaults.theme` позже меняется, `fallback`:",
    "options": [
      "Обновляется (untrack всё равно отслеживает чтения)",
      "Выбрасывает ошибку",
      "Всё равно обновляется только при перемонтировании",
      "НЕ пересчитывается при этом изменении — чтение вне отслеживания"
    ],
    "correctIndex": 3,
    "explanation": "`untrack` читает текущее значение без регистрации зависимости — намеренная семантика устаревшего значения по умолчанию.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "Асинхронная работа, ошибочно помещённая в `$derived.by(async () => fetch(...))`: значение derived становится:",
    "options": [
      "Объектом Promise в качестве значения — derived синхронны; используйте `$effect`→`$state` или `{#await}`",
      "Ожидаемыми данными (derived ждут)",
      "Автоматически развёрнутым, как в React Suspense",
      "Всегда ошибкой при компиляции"
    ],
    "correctIndex": 0,
    "explanation": "Значения derived возвращаются синхронно; асинхронная работа относится к эффектам, записывающим состояние, или к блокам await в разметке.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "Ошибка нечистого derived: `.by` увеличивает счётчик запусков И записывает его обратно в `$state`, который читает. Симптом:",
    "options": [
      "Нет — записи дедуплицируются",
      "Цикл обратной связи из пересчётов (ограничен только проверками равенства)",
      "TypeScript запрещает тела функций",
      "Значение derived вычисляется немедленно"
    ],
    "correctIndex": 1,
    "explanation": "Запись в читаемое состояние внутри derived снова помечает его устаревшим — тот самый цикл, который правило чистоты и предотвращает.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "effect-runes"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "Два эффекта читают один и тот же derived в одном цикле; тело ведёт журнал числа запусков. После одного изменения источника и сброса число запусков выросло на:",
    "options": [
      "2 (по одному на читателя)",
      "0 (derived никогда не перезапускаются)",
      "1 (кэшируется на цикл устаревания)",
      "Неограниченно"
    ],
    "correctIndex": 2,
    "explanation": "Мемоизация: первый читатель пересчитывает, последующие переиспользуют до следующей инвалидации.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "performance"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "Условные зависимости: `$derived(flag ? a : b)` — когда flag переключает ветвь, набор зависимостей становится:",
    "options": [
      "Оба a и b навсегда",
      "Никаким — условные выражения не отслеживаются",
      "Всеми $state всегда",
      "Только ветвь, реально прочитанная в последнем вычислении (динамическое отслеживание)"
    ],
    "correctIndex": 3,
    "explanation": "Отслеживание следует за выполненными чтениями; переключение ветвей переподписывает на вновь прочитанные сигналы.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "derived-runes",
      "reactivity"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "Эффект интервала с очисткой:\n\n```svelte\n<script>\n  let secs = $state(0);\n  $effect(() => {\n    const id = setInterval(() => secs++, 1000);\n    return () => clearInterval(id);\n  });\n</script>\n```\nПри размонтировании интервал:",
    "options": [
      "Очищается возвращённой функцией очистки",
      "Продолжает работать (очистка эффекта выполняется только при монтировании)",
      "Выбрасывает ошибку",
      "Перезапускается"
    ],
    "correctIndex": 0,
    "explanation": "Возвращённая функция — это очистка эффекта: она выполняется перед повторными запусками и при размонтировании, останавливая интервал.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "Эффект, не читающий отслеживаемое состояние (только чтения через `untrack`): число запусков после монтирования + 3 кликов, меняющих это состояние:",
    "options": [
      "4 (начальный + на каждый клик)",
      "1 (нет зависимостей для повторного запуска)",
      "0 — untrack блокирует начальный запуск",
      "Зависит от скорости кликов"
    ],
    "correctIndex": 1,
    "explanation": "Ноль отслеживаемых чтений ⇒ происходит только начальное выполнение после монтирования.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "`$effect.pre`, логирующий старую высоту DOM до обновления, против `$effect` после: `.pre` выполняется:",
    "options": [
      "После сброса DOM (так же, как обычный)",
      "Только на сервере",
      "До обновления DOM, синхронно с изменением состояния",
      "При размонтировании"
    ],
    "correctIndex": 2,
    "explanation": "Эффекты `.pre` выполняются до сброса для наблюдений до обновления; обычные эффекты ждут, пока DOM установится.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "Ошибка цикла: эффект читает `items` и безусловно добавляет в него. Симптом/исправление:",
    "options": [
      "Нет — push не отслеживается",
      "Всегда ошибка компиляции",
      "Эффект автоматически ограничивается",
      "Бесконечные повторные запуски (запись помечает собственную зависимость устаревшей); добавьте условие или перенесите мутацию в обработчик/derived"
    ],
    "correctIndex": 3,
    "explanation": "Самозапускающиеся эффекты по своей природе зацикливаются; разорвите цикл условиями/`untrack` на стороне записи или перестройте код.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "Синхронизация с внешним API в эффекте (аналитика): правильная дисциплина зависимостей:",
    "options": [
      "Читать только значения, от которых зависит синхронизация; для случайных подглядываний использовать `untrack`",
      "Читать всё (широкие срабатывания)",
      "Ничего не читать, опрашивать",
      "Использовать `$derived` для вызова API"
    ],
    "correctIndex": 0,
    "explanation": "Эффекты отслеживают ровно то, что читают, — держите набор чтений равным истинным входам синхронизации.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "Наблюдатель на уровне модуля:\n\n```svelte\n// watcher.svelte.ts\nexport function watch(onChange) {\n  return $effect.root(() => {\n    $effect(() => { onChange(state.value); });\n  });\n}\n```\nВызывающий код должен:",
    "options": [
      "Ничего — корни самоуничтожаются",
      "Вызвать возвращённую очистку, когда наблюдатель больше не нужен",
      "Вызывать его только в onMount",
      "Передать его в стор"
    ],
    "correctIndex": 1,
    "explanation": "Отдельные корни переживают своего создателя, если их не уничтожить; возвращённая функция — ответственность владельца.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "runes"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "`$effect.tracking()` внутри обычного обработчика возвращает:",
    "options": [
      "True (обработчики отслеживаются)",
      "Экземпляр компонента",
      "False — там нет активной области эффекта/derived",
      "Число подписчиков"
    ],
    "correctIndex": 2,
    "explanation": "Отслеживание существует только во время выполнения эффектов/derived; обычные чтения наблюдают без подписки.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "reactivity"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "Исправление антипаттерна копирования в derived: замена\n\n```\n$effect(() => { full = first + last; })\n```\n\nна:",
    "options": [
      "Другой эффект с untrack",
      "`$state(first + last)`",
      "Присваивание в onMount",
      "`let full = $derived(first + ' ' + last)`"
    ],
    "correctIndex": 3,
    "explanation": "Чистое копирование — это вычисление, а не побочный эффект: `$derived` ленив, кэшируется и не зацикливается.",
    "docUrl": "https://svelte.dev/docs/svelte/$derived",
    "topics": [
      "effect-runes",
      "derived-runes"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "Порядок очистки при повторном запуске эффекта, когда зависимости меняются A→B:",
    "options": [
      "Сначала старая очистка, затем новый запуск",
      "Новый запуск, затем старая очистка",
      "Оба запуска, без очистки",
      "Очистка только при размонтировании"
    ],
    "correctIndex": 0,
    "explanation": "Очистка предшествует повторному выполнению, чтобы ресурсы (слушатели/таймеры) не удваивались между запусками.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "Запрос fetch в эффекте с прерыванием:\n\n```svelte\n$effect(() => {\n  const ctrl = new AbortController();\n  fetch(url, { signal: ctrl.signal }).then(/*set state*/);\n  return () => ctrl.abort();\n});\n```\nСмена `url` в середине запроса:",
    "options": [
      "Оба ответа гонятся за установку состояния",
      "Первый запрос прерывается очисткой; в состояние попадает только последний",
      "Второй fetch блокируется",
      "Ошибка эффекта"
    ],
    "correctIndex": 1,
    "explanation": "Очистка с прерыванием защищает от гонок: устаревшие запросы отменяются до запуска нового эффекта.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "effect-runes",
      "lifecycle"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "Измерение DOM после монтирования относится в `onMount`, потому что на верхнем уровне скрипта экземпляра элемент:",
    "options": [
      "Уже существует при SSR",
      "Является документом сервера",
      "Ещё не существует (инициализация предшествует вставке в DOM)",
      "Нужен только bind:this"
    ],
    "correctIndex": 2,
    "explanation": "Код верхнего уровня выполняется до рендеринга; `onMount` срабатывает после вставки в DOM — измерения и фокус относятся туда (или в эффекты).",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "```\nonMount(() => { const id = setInterval(tick, 1000); return () => clearInterval(id); })\n```\n\n— при размонтировании:",
    "options": [
      "Интервал утекает (возврат игнорируется)",
      "Компонент монтируется заново",
      "Возвраты из onMount являются ошибками компиляции",
      "Функция очистки очищает интервал"
    ],
    "correctIndex": 3,
    "explanation": "Возвращённая из onMount функция очистки выполняется при размонтировании — это традиционная пара для подписок и таймеров.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "Порядок монтирования родителя и потомка: `onMount` потомка против `onMount` родителя — кто логирует первым?",
    "options": [
      "Потомок (монтирование завершается снизу вверх, затем предки)",
      "Родитель (сверху вниз)",
      "Случайно при каждом рендере",
      "Логирует только корень"
    ],
    "correctIndex": 0,
    "explanation": "Потомки завершают монтирование до того, как выполняются колбэки onMount родителей.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "component-composition"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "Страница с SSR, использующая `onMount(() => window.addEventListener(...))`: серверный рендер:",
    "options": [
      "Падает: обращение к window",
      "Полностью пропускает onMount (хук только для клиента); слушатель прикрепляется после гидратации",
      "Прикрепляется к серверной заглушке window",
      "Выполняет onMount во время пререндера"
    ],
    "correctIndex": 1,
    "explanation": "Работа `onMount`/`$effect` с браузером относится к клиентской фазе; SSR никогда не монтирует, поэтому обращения к window на сервере не происходит.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "server-side-rendering"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "Чтение DOM после обновления в обработчике: правильная последовательность:",
    "options": [
      "Читать DOM сразу после записи состояния (синхронный сброс гарантирован)",
      "Снова onMount",
      "`await tick()` (или flushSync), затем измерить обновлённый DOM",
      "Всегда требуется setTimeout 0"
    ],
    "correctIndex": 2,
    "explanation": "Записи состояния по умолчанию планируют эффекты и обновление DOM асинхронно; `tick()` ожидает этого сброса перед измерением.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "Мигающие логи устаревшего `afterUpdate` при каждом клике `count++` происходят потому, что он выполняется:",
    "options": [
      "Один раз при монтировании",
      "До компиляции",
      "Только при размонтировании",
      "После каждого прохода обновления DOM"
    ],
    "correctIndex": 3,
    "explanation": "afterUpdate охватывает каждый цикл обновления — в режиме рун обычный `$effect` покрывает наблюдение после обновления.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "Запрос, запущенный в `onMount`, компонент размонтируется до завершения, затем `.then` задаёт `$state`: последствие без защиты:",
    "options": [
      "Запись в состояние уничтоженного компонента (бесполезно, почти безвредно, но может дать предупреждение) — защититесь с помощью abort или флага mounted",
      "Автоматически отменяется фреймворком",
      "Монтирует компонент заново",
      "Всегда выбрасывает TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Промисы живут дольше компонентов; AbortController и проверки флага предотвращают мёртвые записи и утёкшую работу.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "Замена подписки с `onMount` и очисткой на руны: идиоматичная единственная конструкция:",
    "options": [
      "Один только `onDestroy`",
      "`$effect(() => { const unsub = x.subscribe(...); return unsub; })`",
      "`beforeUpdate`",
      "Подписка `$derived`"
    ],
    "correctIndex": 1,
    "explanation": "`$effect` выполняется после монтирования, и его очистка обрабатывает как повторные запуски, так и размонтирование — поглощая эту пару.",
    "docUrl": "https://svelte.dev/docs/svelte/$effect",
    "topics": [
      "lifecycle",
      "effect-runes"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "Регистрация `setContext` внутри `onMount` — потомки получают:",
    "options": [
      "Значение (поздняя регистрация читается лениво)",
      "Значение только после повторного монтирования",
      "Ничего — они инициализировались раньше без этого ключа",
      "Выброшенную ошибку"
    ],
    "correctIndex": 2,
    "explanation": "Карты контекста строятся во время инициализации; установки во время onMount не достигают уже инициализированных потомков.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "context"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "`await tick()` после `open = true`, затем фокус на первом пункте меню: tick гарантирует:",
    "options": [
      "Сервер закончил",
      "Анимация полностью завершена",
      "Компонент смонтирован заново",
      "Ожидающее обновление DOM (вставка меню) сброшено до того, как его найдут и сфокусируют"
    ],
    "correctIndex": 3,
    "explanation": "tick связывает асинхронный сброс: условный DOM существует к моменту выполнения кода фокуса.",
    "docUrl": "https://svelte.dev/docs/svelte/lifecycle-hooks",
    "topics": [
      "lifecycle",
      "conditionals"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "Жизненный цикл экшена подсказки:\n\n```svelte\nfunction tip(node, text) {\n  node.title = text ?? '';\n  return { update(t) { node.title = t ?? ''; } };\n}\n<span use:tip={label}>?</span>\n```\nКогда `label` меняется, `update` выполняется с новым текстом. ✓ верно — что ещё он должен вернуть для безопасности при размонтировании?",
    "options": [
      "`destroy`, удаляющий свои слушатели и артефакты DOM (здесь ничего, кроме атрибута, но таков контракт)",
      "Промис",
      "Узел",
      "Ничего и никогда"
    ],
    "correctIndex": 0,
    "explanation": "Экшены могут возвращать `update` и/или `destroy`; destroy — это место, где слушатели и виджеты, прикреплённые при настройке, освобождаются при размонтировании.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "Экшен клика снаружи (сокращённо): слушатели добавляются при настройке, удаляются в возвращаемом `destroy`. Если условный\n\n```\n{#if open}\n```\n\nмонтирует и размонтирует панель, destroy:",
    "options": [
      "Никогда не выполняется (утечка)",
      "Выполняется при удалении элемента — слушатель открепляется",
      "Выполняется при каждом изменении параметра",
      "Выполняется во время компиляции"
    ],
    "correctIndex": 1,
    "explanation": "Удаление элемента вызывает destroy, симметрично открепляя то, что прикрепила настройка.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "events"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "Переключение параметра:\n\n```\nuse:highlight={enabled}\n```\n\nгде update(false) должен убирать стили подсветки. Правильная форма экшена:",
    "options": [
      "Захватить `enabled` один раз при настройке (устаревшее значение)",
      "Монтировать элемент заново при переключении",
      "В `update(newVal)` применять или убирать стили в зависимости от newVal",
      "Игнорировать параметры после монтирования"
    ],
    "correctIndex": 2,
    "explanation": "`update` существует именно для реактивных параметров, отличающихся от значений на момент настройки.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "reactivity"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "Два экшена на одном элементе `use:focusTrap use:analytics`: поведение:",
    "options": [
      "Ошибка компиляции (один use: на элемент)",
      "Второй заменяет первый",
      "Выполняется только первый",
      "Оба применяются независимо, каждый со своими update и destroy"
    ],
    "correctIndex": 3,
    "explanation": "Несколько директив `use:` объединяются как независимые поведения для каждого элемента.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "Экшен стороннего виджета, монтирующий экземпляр редактора в div: экземпляр создаётся при настройке и уничтожается в:",
    "options": [
      "Возвращаемом `destroy()` при удалении элемента",
      "`update` (неверно — уничтожает при изменении параметра)",
      "`$effect` в родителе (нет доступа к узлу)",
      "Никогда — виджеты сами очищаются"
    ],
    "correctIndex": 0,
    "explanation": "Императивный жизненный цикл виджета взаимно однозначно отображается на настройку и destroy экшена для каждого элемента.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "Серверный рендеринг: страница, использующая `use:tip` — серверная разметка:",
    "options": [
      "Включает поведение подсказки",
      "Рендерит элемент без настройки экшена (только при клиентском монтировании)",
      "Выдаёт ошибку на неизвестный экшен",
      "Выполняет destroy на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Экшены — это эффекты DOM: пропускаются при SSR, прикрепляются после гидратации или монтирования.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "Порядок аргументов экшена:\n\n```\nuse:drag={{ axis: 'x' }}\n```\n\n— функция получает:",
    "options": [
      "`(params, node)`",
      "Только параметры",
      "`(node, params)` — сначала элемент, затем значение выражения",
      "Объект события"
    ],
    "correctIndex": 2,
    "explanation": "Сигнатура — `(node, parameter)`; элемент всегда первый.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "Экшен ленивого показа на основе пересечения с использованием IntersectionObserver: правильная очистка в `destroy`:",
    "options": [
      "Оставить наблюдение (браузерный GC)",
      "Вызвать `update`",
      "Удалить элемент вручную",
      "`observer.disconnect()`"
    ],
    "correctIndex": 3,
    "explanation": "Наблюдатели — внешние ресурсы: disconnect в destroy останавливает колбэки для удалённых элементов.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "lifecycle"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "Почему не реализовать обработку клика снаружи через `bind:this` + `$effect` в каждом компоненте вместо экшена?",
    "options": [
      "Экшен переиспользуемо инкапсулирует настройку, update и destroy для каждого элемента, не раскрывая работу с узлом в каждом потребителе",
      "Эффекты не могут добавлять слушатели",
      "bind:this устарел",
      "Экшены выполняются на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Переиспользуемость и гарантированная очистка для каждого узла — вот абстракция экшена по сравнению с ручной связкой эффектов.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions",
      "bindings"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "Отключённый параметр экшена (`use:tip={undefined}`): надёжное поведение экшена при настройке и update:",
    "options": [
      "Бросить исключение при undefined",
      "Ничего не делать или убирать эффекты, чтобы вызывающий код переключал декларативно",
      "Монтировать с принудительно пустым текстом",
      "Пропустить регистрацию destroy"
    ],
    "correctIndex": 1,
    "explanation": "Переключаемые экшены трактуют ложные параметры как «выключено», очищая в update — декларативная идиома use:.",
    "docUrl": "https://svelte.dev/docs/svelte/use",
    "topics": [
      "actions"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "Панель появляется и исчезает с fade:\n\n```svelte\n{#if open}<div transition:fade={{ duration: 200 }}>Hi</div>{/if}\n```\nПри закрытии `open`: div:",
    "options": [
      "Исчезает мгновенно (переход только для появления)",
      "Навсегда остаётся скрытым в DOM",
      "Затухает за 200 мс, затем удаляется из DOM (исчезновение откладывает удаление)",
      "Ошибка: исчезновению нужны in: и out:"
    ],
    "correctIndex": 2,
    "explanation": "`transition:` проигрывается в обоих направлениях; удаление откладывается до завершения исчезновения.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "Разные появление и исчезновение (въезд, быстрое затухание): правильные директивы:",
    "options": [
      "`transition:fly` в обе стороны",
      "Директивы `animate:`",
      "Только CSS-классы",
      "`in:fly` + `out:fade={{ duration: 100 }}`"
    ],
    "correctIndex": 3,
    "explanation": "`in:`/`out:` специализируют направления; `transition:` переиспользует одно определение в обратном порядке.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "Поочерёдное появление списка (с шагом 50 мс): задержка для каждого элемента вычисляется как:",
    "options": [
      "`transition:fly={{ delay: i * 50 }}` с использованием индекса i из блока each",
      "Глобальная задержка на `<ul>`",
      "CSS `transition-delay` только на родителе",
      "SetTimeout для каждой строки в разметке"
    ],
    "correctIndex": 0,
    "explanation": "Задержка — это опция перехода; передача `i * 50` из индекса each делает появления поочерёдными.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "loops"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "`|local` на исчезновении строки внутри сворачиваемого родителя: это мешает переходу строки проигрываться, когда:",
    "options": [
      "Сама строка удаляется (предусмотренное локальное удаление)",
      "Блок-предок (сворачивание родителя) удаляет поддерево — локальные переходы не распространяются на причины от предков",
      "Происходит любое обновление",
      "Включено уменьшение движения"
    ],
    "correctIndex": 1,
    "explanation": "`|local` ограничивает переходы их собственным блоком: удаление по инициативе предка их пропускает (избегая каскадов).",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "conditionals"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "Пользовательский переход, возвращающий css-интерполяцию:\n\n```svelte\nfunction zoom(node, { duration = 300 }) {\n  return { duration, css: (t) => `transform: scale(${t})` };\n}\n<div transition:zoom>in</div>\n```\n`t` во время появления изменяется:",
    "options": [
      "1 → 0 (всегда направление исчезновения)",
      "Пиксели масштаба",
      "0 → 1 (прогресс), в обратном порядке при исчезновении",
      "Длительность в мс"
    ],
    "correctIndex": 2,
    "explanation": "Прогресс t интерполируется 0→1 при появлении (1→0 при исчезновении); css(t) отображает его в стили.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "Быстрое переключение посреди исчезновения (повторное открытие до завершения затухания): элемент:",
    "options": [
      "Уничтожается посреди анимации, затем создаётся заново с рывком",
      "Выдаёт ошибку",
      "Дублируется",
      "Плавно разворачивается или продолжает с текущего прогресса"
    ],
    "correctIndex": 3,
    "explanation": "Двунаправленные переходы обратимы на лету во время выполнения Svelte.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "Учёт уменьшения движения для выезжающего ящика: подходящая адаптация:",
    "options": [
      "Сократить или убрать перемещение (только прозрачность или мгновенно) при `prefers-reduced-motion` через медиазапрос или настройки",
      "Фреймворк отключает автоматически (ничего делать не нужно)",
      "Увеличить длительность для плавности",
      "Использовать `|local`"
    ],
    "correctIndex": 0,
    "explanation": "Учёт уменьшения движения — задача уровня приложения: более мягкое или отсутствующее пространственное движение для пользователей, которые его запросили.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "accessibility"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "```\nfly={{ y: 20, duration: 300 }}\n```\n\nна тосте: он появляется:",
    "options": [
      "Из масштаба 0",
      "Со смещением 20px ниже, становясь на место с затуханием (fly объединяет translate и opacity)",
      "Только затухая (y игнорируется)",
      "Всегда из левого края"
    ],
    "correctIndex": 1,
    "explanation": "`fly` перемещает из смещения (x,y) к конечному положению с прозрачностью, согласно своим опциям.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "Почему самодельная прозрачность через `$effect` и timeout ломается при удалении `{#if}`, а `transition:` — нет?",
    "options": [
      "Таймауты запрещены",
      "Эффекты не могут задавать стили",
      "Исчезновение во время выполнения удерживает узел живым до окончания анимации; ручной код соревнуется с фактическим удалением DOM",
      "CSS не умеет затухать"
    ],
    "correctIndex": 2,
    "explanation": "Переходы, встроенные в жизненный цикл, владеют моментом удаления — ручные таймеры нет.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions",
      "effect-runes"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "`tick` (а не css) в пользовательском переходе используется, когда анимации нужно:",
    "options": [
      "Только цвета",
      "Серверный рендеринг",
      "Более простое именование",
      "Императивная покадровая работа, которую не выразит CSS-интерполяция (canvas, измерения)"
    ],
    "correctIndex": 3,
    "explanation": "`tick(t, u)` выполняет JS на каждом кадре для эффектов, отличных от CSS; интерполятор `css` покрывает декларативные стили.",
    "docUrl": "https://svelte.dev/docs/svelte/transition",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "Перестановка элементов столбца с возможностью сортировки:\n\n```svelte\n{#each cards as card (card.id)}\n  <div animate:flip={{ duration: 250 }}>{card.title}</div>\n{/each}\n```\nПеретаскивание карточки на новую позицию:",
    "options": [
      "Карточка (и смещённые соседние) плавно перемещается через интерполяцию дельты transform",
      "Мгновенно перескакивает (flip — это CSS-кейфреймы)",
      "Удаляет и пересоздаёт все карточки",
      "Выдаёт ошибку без transition:"
    ],
    "correctIndex": 0,
    "explanation": "`animate:flip` применяет FLIP к перемещённым элементам с ключами: сначала конечная раскладка, потом инвертированный transform, анимируемый к исходному виду.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "Удаление ключей из этого блока each ломает flip, потому что:",
    "options": [
      "Ключи — это зацепки для стилей",
      "Сопоставление по идентичности — так отслеживаются перемещённые элементы; патчинг без ключей не отличает перемещения от правок",
      "flip требует id в данных",
      "Компилятор запрещает animate без ключей (подходит любой ключ, но нестабильные ключи всё равно ухудшают работу)"
    ],
    "correctIndex": 1,
    "explanation": "FLIP нуждается в стабильной идентичности для каждого элемента; позиционный патчинг мешает обнаружению перемещений.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "Свои easing и duration для flip:\n\n```\nanimate:flip={{ duration: 300, easing: quintOut }}\n```\n\n— форма опций повторяет:",
    "options": [
      "Имена CSS-кейфреймов",
      "Только имена классов",
      "Опции transition (duration/delay/easing + протокол css)",
      "Тайминги маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Функции animate используют тот же протокол опций, что и transition, включая easing.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "Перестановка при включённом уменьшении движения: установка для flip `duration: 0` даёт:",
    "options": [
      "Ошибку компиляции",
      "Более длинное скольжение",
      "Скрытие элемента",
      "Мгновенный переход к конечной позиции (без интерполяции) — безопасная для чувствительных к движению настройка"
    ],
    "correctIndex": 3,
    "explanation": "Нулевая длительность схлопывает фазы invert/play — мгновенная перестановка.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "accessibility"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "Появление модального окна против перестановки его элементов списка — директивы соответственно:",
    "options": [
      "`transition:scale` (появление) / `animate:flip` (перестановка)",
      "`animate:flip` / `transition:fade`",
      "Обе только `in:`",
      "Только CSS"
    ],
    "correctIndex": 0,
    "explanation": "Появление/исчезновение по жизненному циклу делается через transition; пространственная перестановка постоянных элементов — через animate.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "Фазы FLIP для перемещённой строки: (1) запомнить первую позицию, (2)... правильная последовательность:",
    "options": [
      "Затухание, скольжение, отскок",
      "First, Last (новая раскладка), Invert (обратный transform), Play (анимация transform к none)",
      "Только измерение, отрисовка, композиция",
      "Анимация top/left на каждом кадре"
    ],
    "correctIndex": 1,
    "explanation": "FLIP = First/Last/Invert/Play — на основе transform, без пересчёта раскладки на каждом кадре.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "Сортировка длинного списка (500 строк) с flip на всех строках: производительность опирается на:",
    "options": [
      "Анимацию раскладки на каждую строку (top/left)",
      "Отключение ключей",
      "Только transform на композиторе — без пересчёта раскладки на каждом кадре",
      "Сортировку на сервере"
    ],
    "correctIndex": 2,
    "explanation": "FLIP на transform оставляет анимацию на композиторе, даже когда двигается много строк.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "performance"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "Карточка канбана, перенесённая в новую колонку (другой блок each) — один flip:",
    "options": [
      "Автоматически анимирует между контейнерами",
      "Выдаёт грубую ошибку",
      "Перемещает узел DOM за вас",
      "Не пересекает границы блока — для переноса между контейнерами используйте transition или анимации раскладки"
    ],
    "correctIndex": 3,
    "explanation": "`animate:` отслеживает порядок внутри одного блока с ключами; для переноса между контейнерами нужны transition появления/исчезновения или техники общего элемента.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "Кнопка перемешивания, рандомизирующая порядок массива при наличии flip: строки:",
    "options": [
      "Анимируются к новым местам по преобразованным траекториям",
      "Остаются на месте (изменение порядка игнорируется)",
      "Все пересоздаются (состояние теряется)",
      "Вместо этого сортируются по алфавиту"
    ],
    "correctIndex": 0,
    "explanation": "Любая перестановка с ключами запускает интерполяцию flip для перемещённых строк.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "loops"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "Пользовательская функция animate должна возвращать:",
    "options": [
      "Строку HTML",
      "`{ duration, css: (t, u) => ... }` как у transition",
      "Имя CSS-класса",
      "Ничего — animate только для атрибутов"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательские анимации следуют протоколу возврата transition, но поверх дельты позиции.",
    "docUrl": "https://svelte.dev/docs/svelte/animate",
    "topics": [
      "animations",
      "transitions"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "Файлы маршрутов для страницы `/settings/profile` с общей оболочкой настроек:\n\n```\nsrc/routes/settings/+layout.svelte\nsrc/routes/settings/profile/+page.svelte\n```\nПереход profile→billing (оба внутри settings):",
    "options": [
      "Layout перемонтируется, страница заменяется",
      "Всегда полная перезагрузка",
      "Layout настроек остаётся смонтированным; заменяется только конечная страница (диффинг клиентской навигации)",
      "Оба перемонтируются"
    ],
    "correctIndex": 2,
    "explanation": "Постоянные layout-ы — это оптимизация клиентской навигации: общие предки не перемонтируются при переходе между соседними маршрутами.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "Путь импорта общих утилит в маршрутах:\n\n```\nimport { formatDate } from '$lib/utils'\n```\n\nразрешается через:",
    "options": [
      "Node-пакет с именем $lib",
      "CSS-препроцессор",
      "Магию относительного обхода",
      "Алиас `$lib` SvelteKit на ваш каталог lib (по умолчанию src/lib)"
    ],
    "correctIndex": 3,
    "explanation": "`$lib` — настроенный алиас для общего кода приложения вне дерева маршрутов.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "Программная навигация после сохранения:\n\n```svelte\nimport { goto } from '$app/navigation';\nawait goto('/dashboard');\n```",
    "options": [
      "Клиентская навигация (запускаются load, применяется диффинг layout)",
      "Принудительная полная перезагрузка",
      "Работает только в функциях load",
      "Требует form action"
    ],
    "correctIndex": 0,
    "explanation": "`goto` — императивный API роутера с тем же диффингом load/layout, что и при клике по ссылке.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "Форма без JS (прогрессивное улучшение):\n\n```\n<form method=\"POST\">\n```\n\nна action — что заставляет её работать без улучшения?",
    "options": [
      "Ничего — actions нужен JS",
      "Нативный POST на конечную точку action; сервер отвечает, и страница перерисовывается с данными `form`",
      "Она переходит к перезагрузке через GET",
      "Требуется полифилл enhance"
    ],
    "correctIndex": 1,
    "explanation": "Actions — обычные обработчики HTTP: без JS отправка идёт нативно, а `use:enhance` лишь улучшает UX.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "sveltekit",
      "forms"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "Выбор адаптера для развёртывания на Node VM: конфигурация выбирает `adapter-node`, затем `npm run build` и запуск:",
    "options": [
      "`npm run preview` в проде",
      "Статический файловый сервер на dist",
      "`node build` (сервер из вывода адаптера, переменные PORT/HOST)",
      "Дев-сервер"
    ],
    "correctIndex": 2,
    "explanation": "adapter-node выдаёт готовый к запуску серверный бандл, который стартует через `node build` под вашим менеджером процессов.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "Проверка гидратации: HTML из SSR показывает приветствие пользователя; после загрузки JS оно мигает на другое приветствие. Вероятная причина:",
    "options": [
      "Неверная конфигурация адаптера",
      "Порядок CSS",
      "Отсутствующий адаптер",
      "Несовпадение гидратации — первый рендер на клиенте отличается (недетерминированная разметка, например Date/random)"
    ],
    "correctIndex": 3,
    "explanation": "Нарушено правило детерминированного первого рендера: что-то отрендерилось иначе на сервере и при первом проходе на клиенте.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "server-side-rendering"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "Конечная точка `+server.js` для вебхуков против load в `+page.server.js`: файл конечной точки экспортирует:",
    "options": [
      "Обработчики HTTP (`GET`/`POST`...), возвращающие объекты `Response`",
      "`load`, возвращающий пропсы данных",
      "Компоненты",
      "Только form actions"
    ],
    "correctIndex": 0,
    "explanation": "Файлы серверных маршрутов отвечают на сырой HTTP (API/вебхуки), возвращая Response — это другой контракт, нежели загрузка данных страницы.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "Инвалидация после изменения для обновления списков:\n\n```js\nimport { invalidateAll } from '$app/navigation';\nawait invalidateAll();\n```",
    "options": [
      "Перезагружает всю страницу",
      "Повторно запускает активные load, чтобы UI отразил состояние сервера после изменения",
      "Очищает localStorage",
      "Перезапускает дев-сервер"
    ],
    "correctIndex": 1,
    "explanation": "`invalidateAll` ревалидирует данные load после изменения (точечный `invalidate(key)` для load, зарегистрированных через depends).",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "sveltekit",
      "load-functions"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "Защита перед уходом с изменённой формы:\n\n```js\nbeforeNavigate(({ cancel }) => { if (dirty) cancel(); });\n```\nЭто использует:",
    "options": [
      "CSS :has",
      "Form action",
      "Хук жизненного цикла навигации, предотвращающий смену маршрута при наличии изменений",
      "Промежуточное ПО"
    ],
    "correctIndex": 2,
    "explanation": "`beforeNavigate` может отменять ожидающие переходы — идиома защиты от несохранённых изменений.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "routing"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "Статический раздел маркетинга + динамический раздел приложения в одном проекте: типичная настройка:",
    "options": [
      "Два фреймворка",
      "Обязательный CSR везде",
      "Требуются отдельные репозитории",
      "Статический адаптер пререндерит маркетинговые маршруты; маршруты приложения при необходимости используют SSR через адаптер платформы или опции страницы"
    ],
    "correctIndex": 3,
    "explanation": "Опции prerender/ssr для каждого маршрута плюс подходящий адаптер сочетают статический маркетинг с динамическими страницами приложения.",
    "docUrl": "https://svelte.dev/docs/kit/introduction",
    "topics": [
      "sveltekit",
      "deployment"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "URL `/blog/hello-world` с папками `blog/[slug]/+page.svelte`: внутри load `params.slug` равен:",
    "options": [
      "`'hello-world'`",
      "`undefined` (параметрам нужен разбор строки запроса)",
      "Литералу `'[slug]'`",
      "Полному пути"
    ],
    "correctIndex": 0,
    "explanation": "Сегмент в скобках захватывает одну часть пути в `params` по имени.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "Существуют и `/blog/new` (статический файл), и `/blog/[slug]`. При посещении `/blog/new` рендерится:",
    "options": [
      "Динамическая страница со slug='new'",
      "Статическая страница 'new' — специфичность: литерал побеждает динамику",
      "Ошибка: неоднозначно",
      "То, что загрузится быстрее"
    ],
    "correctIndex": 1,
    "explanation": "Приоритет маршрутов: статические > динамические > остальные, поэтому литералы побеждают соседние параметрические маршруты.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "Универсальный маршрут документации: `docs/[...path]` при посещении `/docs/a/b/c` даёт rest-параметр:",
    "options": [
      "Только 'a'",
      "Объект запроса",
      "'a/b/c' (оставшиеся сегменты как splat)",
      "`undefined`"
    ],
    "correctIndex": 2,
    "explanation": "Сегменты с многоточием захватывают весь оставшийся путь для универсальных маршрутов.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "Необязательная локаль: `[[lang]]/about` обслуживает и `/about`, и `/fr/about`, потому что:",
    "options": [
      "Редиректы переписывают /about",
      "Запасной вариант через строку запроса",
      "Требуется промежуточное ПО",
      "Сегмент в двойных скобках необязателен в шаблоне маршрута"
    ],
    "correctIndex": 3,
    "explanation": "`[[param]]` делает сегмент необязательным, но всё равно захватывает его, когда он присутствует.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "Группы маршрутов: `(marketing)/pricing` + `(app)/pricing` — URL:",
    "options": [
      "Сегмент группы опускается в URL; /pricing в один момент может принадлежать только одной группе (выбирайте группу по нужде в layout, а не дублируйте пути)",
      "Оба '/pricing' — ошибка неоднозначности",
      "URL включает '(marketing)'",
      "Группы добавляют параметры строки запроса"
    ],
    "correctIndex": 0,
    "explanation": "Папки в скобках организуют структуру без влияния на URL — одинаковые конечные пути всё равно конфликтуют, поэтому группы различают оболочки, а не URL.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "Только целые id: `[id=int]` с матчером, отвергающим не-числа — `/users/abc`:",
    "options": [
      "Совпадает с id='abc'",
      "Переходит к соседним/rest-маршрутам или 404, если матчер отвергает",
      "Приводится к NaN и затем совпадает",
      "Вызывает ошибку сборки"
    ],
    "correctIndex": 1,
    "explanation": "Матчеры параметров управляют сопоставлением сегментов; при отказе управление переходит к следующему кандидату-маршруту.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "Размещение границы ошибок: `dashboard/+error.svelte` перехватывает ошибки, выброшенные в:",
    "options": [
      "Только корневом layout",
      "Соседних сегментах",
      "Этом сегменте и его дочерних (страницы/load ниже dashboard)",
      "Конечных точках глобально"
    ],
    "correctIndex": 2,
    "explanation": "Файлы ошибок всплывают до ближайшей границы-предка — ошибки dashboard остаются внутри оболочки dashboard.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "sveltekit"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "Доступность данных layout load: `+layout.js` возвращает `{ user }`; вложенный компонент страницы получает их в:",
    "options": [
      "Нигде — данные layout приватны",
      "Только через контекст вручную",
      "Строке запроса",
      "Пропсе `data` страницы (объединённые данные layout и page) и parent() в load"
    ],
    "correctIndex": 3,
    "explanation": "Загрузчики layout передают данные в `data` потомков — там живёт общая загрузка (сессия/навигация).",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "Предзагрузка ссылок, настроенная для каждой ссылки:\n\n```\ndata-sveltekit-preload-code=\"viewport\"\n```\n\nна якоре означает:",
    "options": [
      "Начинает загружать код/данные этого маршрута, когда он появляется в области видимости",
      "Предзагружает только CSS",
      "Отключает предзагрузку",
      "Принудительная полная перезагрузка"
    ],
    "correctIndex": 0,
    "explanation": "Стратегии предзагрузки для каждой ссылки (off/hover/tap/viewport) балансируют спекулятивную загрузку и мгновенную навигацию для каждой ссылки.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "performance"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "Клиентская навигация с `/items/1` на `/items/2` (тот же маршрут [id], новый параметр):",
    "options": [
      "Load не перезапускается (тот же компонент)",
      "Load перезапускается с новыми параметрами; страница обновляется новыми данными (компонент может переиспользоваться)",
      "Требуется полная перезагрузка",
      "Ошибка: навигация внутри одного маршрута запрещена"
    ],
    "correctIndex": 1,
    "explanation": "Изменения параметров инвалидируют входы load этого маршрута, данные загружаются заново, а конечный компонент сохраняется/согласуется.",
    "docUrl": "https://svelte.dev/docs/kit/routing",
    "topics": [
      "routing",
      "load-functions"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "Поступление данных страницы:\n\n```js\n// +page.js\nexport const load = async ({ params }) => ({ post: await getPost(params.slug) });\n```\n```svelte\n<script>let { data } = $props();</script><h1>{data.post.title}</h1>\n```\nКомпонент получает:",
    "options": [
      "`params` напрямую",
      "Промис, который нужно дождаться вручную",
      "`data.post`, заполненный load до рендера",
      "Ничего до fetch в onMount"
    ],
    "correctIndex": 2,
    "explanation": "Возвращённое load значение становится пропом `data` страницы и доступно уже при первом рендере (SSR или клиентская навигация).",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "sveltekit"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "Секретный API-ключ нужен в load: верный файл:",
    "options": [
      "`+page.js` (универсальный, код уходит на клиент)",
      "Где угодно — бандлер вырезает секреты",
      "Скрипт в `+layout.svelte`",
      "Серверный load в `+page.server.js` (код не покидает сервер)"
    ],
    "correctIndex": 3,
    "explanation": "Суффикс `.server` и есть граница секретности: серверные load выполняются только на сервере, а данные сериализуются обратно.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "Обработка отсутствующего поста в load:\n\n```js\nif (!post) error(404, 'No such post');\n```\nПри посещении отрендерится:",
    "options": [
      "Ближайший `+error.svelte` со статусом 404 и сообщением",
      "Страница с пустыми данными",
      "Только оверлей разработки Kit",
      "Молчаливый редирект на главную"
    ],
    "correctIndex": 0,
    "explanation": "Выброшенный `error()` прерывает выполнение и передаёт управление границе ошибок с её статусом — управляемая HTTP-семантика.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "Редирект при проверке авторизации в серверном load:\n\n```js\nif (!locals.user) redirect(302, '/login?next=' + url.pathname);\n```",
    "options": [
      "Рендерит форму входа прямо на месте",
      "HTTP-редирект прерывает запрос; клиентская навигация идёт на /login",
      "Бросает 500",
      "Только пишет в лог"
    ],
    "correctIndex": 1,
    "explanation": "`redirect()` — это управляющий поток: сервер отдаёт 3xx, а роутер следует ему при клиентских переходах.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "Медленные данные второстепенного виджета не должны блокировать отрисовку главного блока. Форма потокового load:\n\n```js\nexport const load = async () => {\n  const hero = await getHero();           // awaited (blocks shell briefly)\n  return { hero, widget: getWidget() };    // NOT awaited → streams\n};\n```\nСтраница сразу рендерит главный блок, а виджет через `{#await data.widget}`, когда он разрешится.",
    "options": [
      "Неверно — в load нужно ждать всё",
      "Нужны вебсокеты",
      "Верный подход — недожданные промисы стримятся",
      "Виджет никогда не придёт"
    ],
    "correctIndex": 2,
    "explanation": "Возврат незавершённых промисов включает стриминг: оболочка отдаётся сразу, а значения промисов подставляются по мере их разрешения.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "server-side-rendering"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "Точечное обновление после редактирования одного элемента (остальные закэшированы): load объявил `depends('app:item')`; мутация завершается с:",
    "options": [
      "`invalidateAll()` — единственный вариант",
      "Location.reload()",
      "Ничего — load статичны",
      "`invalidate('app:item')` перезапускает только зависимые load"
    ],
    "correctIndex": 3,
    "explanation": "Ключи зависимостей ограничивают инвалидацию затронутыми load вместо повторной загрузки всего.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "forms"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "Серверный load возвращает экземпляр класса с методами для клиентской страницы:",
    "options": [
      "Не пройдёт сериализацию (функции/методы не передаются) — верните простые данные и восстановите объект на клиенте",
      "Работает — devalue клонирует прототипы",
      "Методы становятся удалённо привязанными",
      "Только ошибка соединения при разработке"
    ],
    "correctIndex": 0,
    "explanation": "Результаты load передаются по сети как данные; поведение нужно восстанавливать на клиенте из простых структур.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "Корректный вызов внутреннего API из серверного load:\n\n```js\nexport const load = ({ fetch }) => fetch('/api/cart').then(r => r.json());\n```\n`fetch` из Kit здесь:",
    "options": [
      "Это глобальный fetch (относительный URL не сработает)",
      "Разрешает адрес относительно origin, пересылает куки и внутренне обрабатывает запросы того же origin",
      "Всегда требует абсолютный URL",
      "Отключён в load"
    ],
    "correctIndex": 1,
    "explanation": "Этот fetch из события load учитывает origin и куки и оптимизирован для эндпоинтов того же приложения.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "Повторный запуск универсального load при клиентской навигации: уход с маршрута и возврат на него с неизменными params/parents:",
    "options": [
      "Всегда перезапрашивает",
      "Выдаёт ошибку",
      "Переиспользует закэшированный результат load (входные данные не изменились, инвалидации не было)",
      "Каждый раз нужен ручной invalidateAll"
    ],
    "correctIndex": 2,
    "explanation": "Кэш load привязан к входным данным: при неизменных входах результат переиспользуется, а при инвалидации или смене параметров данные загружаются заново.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "Конфликт слияния данных макета и страницы (одинаковый ключ из обоих load): в `data` страницы попадает:",
    "options": [
      "Значение макета (концептуально задано позже)",
      "Оба значения как массив",
      "Ошибка компиляции",
      "Значение из load страницы для одноимённых ключей (в порядке слияния побеждает ближайший)"
    ],
    "correctIndex": 3,
    "explanation": "Данные сливаются от корня к листу с переопределением на листе — ключи конкретной страницы затеняют значения по умолчанию из макета.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "load-functions",
      "routing"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "Обработчик action и встроенная валидация:\n\n```js\n// +page.server.js\nexport const actions = {\n  default: async ({ request }) => {\n    const data = await request.formData();\n    const email = data.get('email');\n    if (!email?.includes('@')) return fail(400, { email, error: 'Invalid email' });\n    return { success: true };\n  }\n};\n```\nСтраница читает ошибки из:",
    "options": [
      "Пропа `form`: `form.error` выводится под полем, статус 400",
      "Выброшенной страницы ошибки",
      "Только консоли",
      "Параметра запроса"
    ],
    "correctIndex": 0,
    "explanation": "`fail(status, data)` возвращает ошибки полей как проп `form` страницы — удобная валидация без страниц ошибок.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "sveltekit"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "Две кнопки отправки (Сохранить черновик / Опубликовать) в одной форме — связка именованных actions:\n\n```svelte\n<form method=\"POST\" action=\"?/publish\">...</form>\n```",
    "options": [
      "Невозможно — одна action на страницу",
      "Экспортируйте обе actions, `save` и `publish`; форма выбирает через атрибут action `?/name`",
      "Дублировать формы с разными маршрутами страниц",
      "Только клиентский onclick"
    ],
    "correctIndex": 1,
    "explanation": "Несколько экспортированных actions на странице адресуются URL-адресами действий в стиле параметров запроса.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "Улучшенная отправка с состоянием ожидания:\n\n```svelte\n<form method=\"POST\" use:enhance={({ submitting }) => { saving = submitting; return async ({ update }) => { await update(); }; }}>...\n```",
    "options": [
      "enhance ломает серверные actions",
      "Нужен роутинг JavaScript-фреймворка",
      "Работает — enhance предоставляет жизненный цикл submitting, а update применяет результат",
      "submitting всегда false"
    ],
    "correctIndex": 2,
    "explanation": "`use:enhance` перехватывает POST через fetch, отдаёт состояние жизненного цикла и применяет результаты action без перезагрузки.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "Схема «POST → редирект → GET» после action создания комментария, чтобы избежать повторной отправки при обновлении:",
    "options": [
      "Вернуть `{success}` и остаться (обновление отправит заново)",
      "Отключить F5",
      "Только замена истории на клиенте",
      "После мутации `redirect(303, '/posts/1#comment-5')` — обновление делает повторный GET"
    ],
    "correctIndex": 3,
    "explanation": "303 после POST (PRG) делает обновление безопасным: браузер повторно делает GET целевой страницы вместо повторного POST.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "routing"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "Обработчик action загрузки аватара, читающий файл:\n\n```js\nconst file = formData.get('avatar');\nif (file instanceof File) await saveAvatar(userId, file);\n```\nНа сервер файл приходит как:",
    "options": [
      "Запись `File`/`Blob` в FormData (multipart)",
      "Строка пути из bind:files",
      "Автоматически Base64",
      "Ничего — загрузка возможна только через эндпоинты"
    ],
    "correctIndex": 0,
    "explanation": "Тела multipart на сервере разбираются в FormData; там запись File читается, проверяется и сохраняется.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "bindings"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "Клиентская валидация пройдена, но злоумышленник отправляет сырой запрос curl в обход JS. Сервер должен:",
    "options": [
      "Доверять запросу (клиент ведь проверил)",
      "Повторно проверить и очистить данные на сервере — actions и есть граница безопасности",
      "Отклонять запросы без enhance",
      "Требовать enhance"
    ],
    "correctIndex": 1,
    "explanation": "Следствие прогрессивного улучшения: серверные actions должны быть корректны для произвольного HTTP, с JS или без.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "server-side-rendering"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "После успешной action удаления через enhance список всё ещё показывает элемент. Пропущенный шаг:",
    "options": [
      "Обновление CSS",
      "Жёсткая перезагрузка браузера",
      "Инвалидировать load списка (ключ `depends`/`invalidateAll`) или вернуть обновлённые данные, чтобы чтения согласовались",
      "Вручную очистить $state"
    ],
    "correctIndex": 2,
    "explanation": "Мутации должны инвалидировать зависимые чтения, иначе закэшированные данные load продолжают показывать устаревшие строки.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "load-functions"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "Чтение значений множественного выбора в action: `formData.getAll('tags')` возвращает:",
    "options": [
      "Только одну строку через запятую",
      "Всегда `null`",
      "Ключи формы",
      "Массив всех отправленных значений `tags` (по одному на отмеченный вариант)"
    ],
    "correctIndex": 3,
    "explanation": "Повторяющиеся имена полей собираются через `getAll` — стандартное чтение многозначных данных из FormData.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "Проп `form` до любой отправки при загрузке страницы равен:",
    "options": [
      "`null` (проверяйте через `{#if form}`)",
      "Пустой объект `{}`",
      "Результат прошлой сессии из localStorage",
      "Полный FormData"
    ],
    "correctIndex": 0,
    "explanation": "Действие ещё не выполнялось ⇒ `form` равен null; шаблоны проверяют его перед чтением полей.",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "Оптимистичное обновление через enhance (сразу показать строку, согласовать по результату): возвращаемый хук `update` в колбэке enhance должен:",
    "options": [
      "Избегаться — оптимистичное обновление невозможно",
      "Применить оптимистичное локальное изменение до ожидания, затем `await update()` для слияния серверного результата или отката",
      "Отключить action",
      "Перезагрузить страницу"
    ],
    "correctIndex": 1,
    "explanation": "Колбэки enhance могут оптимистично менять локальный интерфейс, а затем применить серверный исход через update().",
    "docUrl": "https://svelte.dev/docs/kit/form-actions",
    "topics": [
      "forms",
      "actions"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "Конфигурация пререндерируемого маршрута:\n\n```js\n// +page.js\nexport const prerender = true;\n```\nПри сборке SvelteKit:",
    "options": [
      "Пропускает маршрут",
      "Переносит все данные на клиент",
      "Рендерит его (вместе с его load) в статический HTML в выводе",
      "Требует adapter-node"
    ],
    "correctIndex": 2,
    "explanation": "Пререндер собирает маршрут во время сборки — это верно, когда данные не зависят от запроса.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "Обращение к `window` на верхнем уровне ломает SSR:\n\n```svelte\n<script>const w = window.innerWidth;</script>\n```\nПравильное исправление:",
    "options": [
      "Обернуть всё приложение в try/catch",
      "Добавить зависимость jsdom",
      "Всегда ставить ssr=false",
      "Проверять через `browser` из `$app/environment` или отложить до `$effect`/`onMount`"
    ],
    "correctIndex": 3,
    "explanation": "На сервере нет window: доступ к браузерным API при инициализации нужно ограничивать клиентом или откладывать до монтирования.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "lifecycle"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "Расхождение при гидрации из-за\n\n```\n<p>{new Date().getFullYear()}</p>\n```\n\nпо сравнению с границей года на клиенте: симптом:",
    "options": [
      "Предупреждение в режиме разработки и возможная вспышка перерисовки, потому что первые рендеры сервера и клиента различаются",
      "Более быстрая загрузка",
      "Только потеря SEO",
      "Поломка CSS"
    ],
    "correctIndex": 0,
    "explanation": "Недетерминированный вывод рендера ломает гидрацию серверного HTML; считайте детерминированно или задавайте значение после монтирования.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "Сегмент маршрута только для SPA:\n\n```\nexport const ssr = false;\n```\n\nв его макете означает:",
    "options": [
      "Пререндерит его",
      "Отдаётся пустая оболочка; приложение рендерится полностью на клиенте (без SSR-HTML для этого поддерева)",
      "Только эндпоинты",
      "Требуется статический адаптер"
    ],
    "correctIndex": 1,
    "explanation": "`ssr=false` переводит поддерево на CSR-оболочки — в обмен на чистый клиентский рендеринг теряются SEO и первая отрисовка.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "sveltekit"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "Пользователь, свой для каждого запроса, в серверном load: правильный носитель:",
    "options": [
      "`let currentUser` на уровне модуля",
      "Модуль записываемого стора",
      "`event.locals.user`, заданный хуками (объект на каждый запрос)",
      "Всегда параметр запроса в URL"
    ],
    "correctIndex": 2,
    "explanation": "`locals` создаётся на каждый запрос — безопасно для пользователя и сессии; глобалы модуля протекают между запросами.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "Чисто контентная страница документации без интерактивности:\n\n```\nexport const csr = false\n```\n\nдаёт:",
    "options": [
      "Вообще без HTML",
      "CSR-оболочку (обратное)",
      "Ошибку пререндера",
      "Серверный HTML без гидрационного JS для этого маршрута (более лёгкая страница)"
    ],
    "correctIndex": 3,
    "explanation": "`csr=false` рендерит серверный HTML без клиентской JS-интерактивности — идеально для статичных текстовых страниц.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "performance"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "Потоковая оболочка: макет и главный блок рендерятся сразу, а медленная загрузка комментариев стримится: механизм:",
    "options": [
      "Недожданный промис в данных load + блоки `{#await}`, отдаваемые кусками",
      "Пуш через вебсокет",
      "Клиентский опрос",
      "Сервис-воркер"
    ],
    "correctIndex": 0,
    "explanation": "Потоковый SSR сначала отдаёт готовую оболочку; ожидающие области заполняются в том же ответе.",
    "docUrl": "https://svelte.dev/docs/kit/load",
    "topics": [
      "server-side-rendering",
      "load-functions"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "Канонизация завершающего слэша\n\n```\nexport const trailingSlash = 'always';\n```\n\nвлияет на:",
    "options": [
      "Отображение шрифтов",
      "То, заканчиваются ли URL маршрутов на `/` (редиректы и ссылки нормализуются соответственно)",
      "Длительность анимации",
      "Размеры изображений"
    ],
    "correctIndex": 1,
    "explanation": "Опция нормализует форму URL, чтобы ссылки, редиректы и канонические адреса оставались согласованными по всему сайту.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "routing"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "Пререндер персонализированной страницы входящих (данные отдельного пользователя) приведёт к:",
    "options": [
      "Работе — при сборке есть токены пользователя",
      "Сбою только при разработке",
      "Запеканию HTML одного пользователя или без него для всех (неверно и утечка) — вместо этого нужен SSR на каждый запрос",
      "Автоматической персонализации на граничных серверах"
    ],
    "correctIndex": 2,
    "explanation": "Вывод при сборке не может различаться для посетителей; страницам, зависящим от запроса, нужен SSR во время выполнения.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "deployment"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "Чтение `window.matchMedia` внутри `$effect` (не на верхнем уровне): поведение при SSR:",
    "options": [
      "Падает сервер",
      "Выполняется при SSR после рендера",
      "Требует глобальной настройки ssr=false",
      "Эффект не выполняется на сервере; запускается после монтирования на клиенте — безопасный подход"
    ],
    "correctIndex": 3,
    "explanation": "Эффекты относятся к клиентской фазе: браузерные API внутри них никогда не выполняются при SSR.",
    "docUrl": "https://svelte.dev/docs/kit/page-options",
    "topics": [
      "server-side-rendering",
      "effect-runes"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "Для файла `.svelte` вызов `compile(source)` из `svelte/compiler` возвращает:",
    "options": [
      "Скомпилированный JS-код (+ метаданные css/warnings) для бандлеров и инструментов",
      "Строку отрендеренного HTML",
      "Работающий компонент",
      "Типы TypeScript"
    ],
    "correctIndex": 0,
    "explanation": "API компилятора превращает исходник в JS/CSS-модули — это движок, который плагины Vite вызывают для каждого файла.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "Ошибка несбалансированного блока:\n\n```svelte\n{#if ready}<p>Go</p>\n<p>After</p>\n```\n(отсутствует `{/if}`) — компилятор:",
    "options": [
      "Молча автозакрывает блок в конце файла",
      "Жёсткая ошибка разбора с указанием на незакрытый блок",
      "Только предупреждение",
      "Рендерит After вне условия"
    ],
    "correctIndex": 1,
    "explanation": "Теги блоков должны быть явно сбалансированы; отсутствие закрывающего тега — ошибка разбора с указанием места.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "template-syntax"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "Опция компиляции `css: 'external'` меняет вывод так, что:",
    "options": [
      "Стили отбрасываются",
      "SSR отключается",
      "CSS компонента выводится отдельно, чтобы бандлер мог его собрать и подключить",
      "JS встраивается в HTML"
    ],
    "correctIndex": 2,
    "explanation": "Режим внешнего CSS позволяет сборочному конвейеру извлекать таблицы стилей каждого компонента вместо стилей, внедряемых через JS.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "Компиляция в режиме разработки (`dev: true`) полезна, когда дочерний компонент изменяет пропс:",
    "options": [
      "Ничего ни в продакшене, ни в разработке",
      "Ускоряет сборку",
      "Автоматически применяет исправления",
      "Предупреждения о владении во время выполнения, которые ловят ошибки изменения пропсов при разработке"
    ],
    "correctIndex": 3,
    "explanation": "Проверки в режиме разработки выявляют нарушения потока данных (изменение пропсов, циклы эффектов), которые продакшен-сборка удаляет ради размера и скорости.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "devtools"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "Предупреждение о неиспользуемом CSS-селекторе `.ghost`: наиболее вероятная причина:",
    "options": [
      "В статической разметке этого компонента нет элемента с классом ghost (возможно, он приходит из @html или дочернего контента)",
      "CSS минифицирован",
      "Слишком низкая специфичность",
      "Файл слишком большой"
    ],
    "correctIndex": 0,
    "explanation": "Предупреждение означает, что селектор не совпадает ни с чем, что сгенерировал компилятор, — мёртвое правило или неверное предположение о скоупинге.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "styling"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "Принудительная семантика рун во всём проекте при кодмоде: опция компиляции:",
    "options": [
      "`ssr: true`",
      "`runes: true` трактует все компоненты как работающие в режиме рун",
      "`css: 'none'`",
      "`dev: false`"
    ],
    "correctIndex": 1,
    "explanation": "Флаг компилятора рун включает их для каждого компонента — это опора для миграции при постепенном переписывании.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "runes"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "Предупреждение о доступности «обработчик клика на div без клавиатурного обработчика» следует исправить так:",
    "options": [
      "Подавить предупреждения компилятора",
      "Встроенный `onclick` через addEventListener",
      "Использовать настоящий `<button>` (или добавить role/tabindex/обработку клавиатуры по практикам ARIA)",
      "Переименовать div"
    ],
    "correctIndex": 2,
    "explanation": "Предупреждения описывают требования доступности; исправление — семантические элементы и поддержка клавиатуры, а не подавление.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "accessibility"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "Почему при изменении структуры шаблона не нужна сверка виртуального DOM во время выполнения? Потому что:",
    "options": [
      "Браузеры кэшируют DOM",
      "Svelte повторно рендерит innerHTML",
      "SSR предварительно рендерит всё",
      "Компилятор при сборке сгенерировал точечные обновления для каждой привязки или эффекта"
    ],
    "correctIndex": 3,
    "explanation": "Знание статического шаблона превращается в точный DOM-код — без сверки дерева во время выполнения.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "Обычное приложение на Vite внезапно перестало разбирать импорты `.svelte` после рефакторинга. Что проверить в первую очередь:",
    "options": [
      "Зарегистрирован ли плагин Svelte в массиве plugins в `vite.config`",
      "CSS-файл",
      "Версию Node",
      "Кэш браузера"
    ],
    "correctIndex": 0,
    "explanation": "Без зарегистрированного plugin-svelte Vite считает `.svelte` файлами JS, и начинаются ошибки разбора.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "vite-plugin"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "Пример удаления мёртвой ветви:\n\n```\n{#if false}\n```\n\nподдерево в компоненте — результат бандлера и компилятора:",
    "options": [
      "Всегда попадает в сборку",
      "Статически ложные ветви могут быть удалены из вывода (минификатором)",
      "Ошибка во время выполнения",
      "Принудительный SSR"
    ],
    "correctIndex": 1,
    "explanation": "Знание на этапе компиляции вместе с удалением неиспользуемого кода и минификацией убирает недостижимый код компонента.",
    "docUrl": "https://svelte.dev/docs/svelte/svelte-compiler",
    "topics": [
      "compiler",
      "performance"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "Минимальная конфигурация Vite+Svelte:\n\n```js\nimport { defineConfig } from 'vite';\nimport { svelte } from '@sveltejs/vite-plugin-svelte';\nexport default defineConfig({ plugins: [svelte()] });\n```\nУдаление `svelte()` из массива plugins приводит к:",
    "options": [
      "Потере только HMR",
      "Более быстрой сборке с тем же результатом",
      "Импорты `'.svelte'` перестают разбираться и компилироваться (компиляцию выполняет плагин)",
      "Ломается только маршрутизация"
    ],
    "correctIndex": 2,
    "explanation": "Плагин и есть конвейер компиляции `.svelte` и HMR в Vite; его активирует именно регистрация.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "TypeScript в компонентах с обычным Vite: для настройки нужно (помимо плагина):",
    "options": [
      "Ничего — плагин полностью проверяет типы",
      "Webpack",
      "Только Babel",
      "Обработка `sveltePreprocess` и lang=\"ts\" для транспиляции, плюс svelte-check для настоящей проверки"
    ],
    "correctIndex": 3,
    "explanation": "Быстрая транспиляция просто убирает типы; препроцессинг и svelte-check дают проверенный результат.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "Изменение разметки компонента в режиме разработки: HMR должен:",
    "options": [
      "Горячо подменить поддерево этого компонента на месте (сохранив состояние, где это возможно)",
      "Всегда перезагружать страницу и терять всё состояние",
      "Требовать пересборки",
      "Обновлять только CSS"
    ],
    "correctIndex": 0,
    "explanation": "Границы HMR плагина перерисовывают изменённые компоненты без полной перезагрузки.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "Горячее редактирование общего состояния в `<script module>`: результат HMR для переменных модуля:",
    "options": [
      "Сохраняются как по волшебству",
      "Модуль перевыполняется — общее состояние инициализируется заново (ожидаемая граница)",
      "Ошибка компиляции",
      "Изменения игнорируются"
    ],
    "correctIndex": 1,
    "explanation": "Состояние уровня модуля живёт вне экземпляров; при подмене модуля оно сбрасывается по своей природе.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "components"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "Библиотека поставляет исходники `.svelte`, их использует приложение на Vite: предварительная сборка (optimizeDeps) может потребовать:",
    "options": [
      "Ничего никогда",
      "Принудительного SSR",
      "Исключения, чтобы плагин компилировал её файлы, а не esbuild предварительно собирал их как JS",
      "Только извлечения CSS"
    ],
    "correctIndex": 2,
    "explanation": "Esbuild не умеет компилировать `.svelte`; библиотеки с исходниками полагаются на обработку плагином в графе зависимостей.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "performance"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "SCSS внутри `<style lang=\"scss\">` не компилируется в Vite+Svelte: не хватает:",
    "options": [
      "Адаптера",
      "Стора",
      "Конфигурации маршрутов",
      "Подключения препроцессора (sveltePreprocess и sass), чтобы преобразования стилей выполнялись до компиляции Svelte"
    ],
    "correctIndex": 3,
    "explanation": "Языкам стилей, отличным от CSS, нужны преобразования препроцессора до компилятора Svelte.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "styling"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "В SvelteKit кто компилирует файлы `.svelte` — плагин Kit или plugin-svelte?",
    "options": [
      "Kit работает поверх Vite; под ним компиляцию компонентов и HMR по-прежнему выполняет plugin-svelte",
      "Только Kit (plugin-svelte не используется)",
      "Браузер во время выполнения",
      "Адаптер"
    ],
    "correctIndex": 0,
    "explanation": "SvelteKit — это фреймворк на основе плагина Vite; компиляция компонентов остаётся задачей plugin-svelte.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "sveltekit"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "Разница между `npm run build` (приложение только на плагине) и сборкой через Kit:",
    "options": [
      "Они одинаковы",
      "Kit добавляет маршрутизацию, SSR и вывод для адаптера сверх сборки компонентов",
      "Сборка плагина включает адаптеры",
      "Ни одна не собирает бандл"
    ],
    "correctIndex": 1,
    "explanation": "Плагин компилирует компоненты; Kit добавляет сверху шаги сборки прикладного фреймворка.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "deployment"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "Типы удаляются, но ошибки не видны при разработке до запуска CI: потому что транспиляция Vite:",
    "options": [
      "Полностью проверяет типы (тогда CI не нужен)",
      "Выдаёт JS со встроенными типами",
      "Esbuild удаляет типы без проверки — запускайте `svelte-check` в CI или редакторе для диагностики",
      "Падает на любой ошибке типов"
    ],
    "correctIndex": 2,
    "explanation": "Транспиляция ради скорости ≠ проверка; воротами служит svelte-check.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin",
      "svelte-typescript"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "Аудит конфигурации: `plugins: [svelte()]` импортирован, но в `vite.config` также указан второй устаревший экземпляр плагина svelte — вероятный результат:",
    "options": [
      "Ускорение HMR",
      "Автоматическое включение SSR",
      "Ничего, всегда безвредно",
      "Двойная обработка и конфликты — оставьте одну регистрацию"
    ],
    "correctIndex": 3,
    "explanation": "Двойная регистрация обрабатывает файлы дважды; правило — один экземпляр плагина на конвейер.",
    "docUrl": "https://svelte.dev/docs/kit/integrations",
    "topics": [
      "vite-plugin"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "Типизированные пропсы ловят эту ошибку родителя на этапе компиляции:\n\n```svelte\n<!-- Child: interface Props { count: number; label?: string } -->\n<Child count=\"three\" />\n```",
    "options": [
      "Ошибка svelte-check: string нельзя присвоить number",
      "Во время выполнения покажет 'three'",
      "Молчаливое приведение к 3",
      "Предупреждение только в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Проверка пропсов между компонентами — возможность языковых инструментов: неверные типы атрибутов падают до выполнения.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "Типизация параметра обработчика без аннотации:\n\n```svelte\n<button onclick={(e) => save(e.currentTarget.dataset.id)}>x</button>\n```\n`e` выводится как:",
    "options": [
      "`any`",
      "`MouseEvent` с типизированным currentTarget (HTMLElement)",
      "Только `Event`, dataset неизвестен",
      "`undefined`"
    ],
    "correctIndex": 1,
    "explanation": "Типизация по контексту атрибута выводит конкретный тип DOM-события и элемент-цель.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "events"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "Обобщённый компонент списка:\n\n```svelte\n<script generics=\"T\">\n  let { items }: { items: T[] } = $props();\n</script>\n```\nРодитель передаёт `string[]`: внутри `items[0]` имеет тип:",
    "options": [
      "`any`",
      "Ошибка: обобщениям нужен явный параметр",
      "`string` (выведен из использования)",
      "`unknown`"
    ],
    "correctIndex": 2,
    "explanation": "`<script generics>` делает компонент полиморфным по типу элемента у вызывающей стороны.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "components"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "`svelte-check` в CI падает, а `npm run build` проходит. Объяснение:",
    "options": [
      "Сборка проверяет типы (значит, ошибка в CI)",
      "CI обязательно настроен неверно",
      "Типы влияют на рантайм-бандл",
      "Vite и esbuild удаляют типы без проверки; svelte-check — отдельные ворота, которые нашли настоящие ошибки"
    ],
    "correctIndex": 3,
    "explanation": "Успешная сборка ≠ корректность типов: транспиляция по своей природе пропускает проверку.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "testing"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "Типизация пропса-сниппета: `row: Snippet<[Item]>` — вызов\n\n```\n{@render row()}\n```\n\n(без аргумента) это:",
    "options": [
      "Ошибка типов: Snippet<[Item]> требует один аргумент Item",
      "Нормально (передаётся undefined)",
      "Предупреждение только во время выполнения",
      "Автозаполнение значением Item по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "Типы сниппетов — это сигнатуры функций; число аргументов и типы проверяются в местах вызова рендера.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "snippets"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "Реактивная логика с типами в разных файлах:\n\n```ts\n// cart.svelte.ts\nexport class Cart { items = $state<Item[]>([]); }\n```\nХелпер `.ts` (не svelte), импортирующий Cart:",
    "options": [
      "Теряет руны (файл Cart с этим справляется)",
      "Работает — руны живут в определении `.svelte.ts`; те, кто импортирует, просто используют типизированный класс",
      "Тоже должен быть `.svelte.ts`, чтобы импортировать",
      "Типы стираются на границе"
    ],
    "correctIndex": 1,
    "explanation": "Расширение нужно только файлам, объявляющим руны; потребители импортируют обычные типизированные модули.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "runes"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "Присвоение ненадёжного JSON из API типизированному `$state<Item[]>` без проверок — это:",
    "options": [
      "Безопасно (типы проверяют во время выполнения)",
      "Проверяется svelte-check во время выполнения",
      "Небезопасно — типы стираются; проверяйте и очищайте внешние данные во время выполнения независимо от аннотаций",
      "Невозможно присвоить"
    ],
    "correctIndex": 2,
    "explanation": "TS работает только на этапе компиляции: данные на границе требуют проверки во время выполнения.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "Обязательный и необязательный пропс в интерфейсе: `label?: string`, родитель его не передаёт — дочерний компонент\n\n```\nlet { label = 'Save' }\n```\n\nполучает:",
    "options": [
      "Ошибку типов в дочернем компоненте",
      "`undefined`, приведённый к строке",
      "И то и другое",
      "'Save' (значение по умолчанию заполняет undefined)"
    ],
    "correctIndex": 3,
    "explanation": "Необязательные пропсы и значения по умолчанию при деструктуризации вместе дают безопасные запасные значения.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "Редактор подчёркивает выражение шаблона `{user.name}`, где `user: User | undefined`: это значит:",
    "options": [
      "Строгая проверка null указывает на возможный undefined — добавьте проверку или опциональную цепочку",
      "Скоро случится падение во время выполнения",
      "Проблема с CSS",
      "Игнорировать — шаблоны не проверяются"
    ],
    "correctIndex": 0,
    "explanation": "Выражения шаблонов тоже проверяются по типам; строгая проверка null ловит незащищённые обращения к необязательным значениям.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "template-syntax"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "Безопасность сигнатуры пропса-колбэка:\n\n```svelte\n<!-- Child Props: onsave: (id: number) => void -->\n<!-- Parent: onsave={(id) => select(id)} where select expects string -->\n```",
    "options": [
      "Всё в порядке — колбэки не проверяются",
      "Ошибка типов у родителя: параметр или возвращаемое значение обработчика не совпадают с объявленной сигнатурой",
      "Приведение number→string во время выполнения",
      "Предупреждение подавляется автоматически"
    ],
    "correctIndex": 1,
    "explanation": "Типы функциональных пропсов проверяются контравариантно в местах использования языковыми инструментами.",
    "docUrl": "https://svelte.dev/docs/svelte/typescript",
    "topics": [
      "svelte-typescript",
      "props"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "Настройка теста компонента:\n\n```js\nimport { render, screen } from '@testing-library/svelte';\nimport Counter from './Counter.svelte';\ntest('increments', async () => {\n  render(Counter);\n  await userEvent.click(screen.getByRole('button', { name: /increment/i }));\n  expect(screen.getByText('1')).toBeInTheDocument();\n});\n```\nВ конфигурации Vitest этому тесту нужно:",
    "options": [
      "Ничего (Vitest разбирает .svelte)",
      "Раннер Cypress",
      "окружение jsdom + Vite-плагин svelte для компиляции импортов",
      "Запущенный сервер"
    ],
    "correctIndex": 2,
    "explanation": "Тесты компилируются через Vite: plugin-svelte + DOM-окружение (jsdom) делают возможным рендеринг компонентов.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "vite-plugin"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "Выбор запроса для поля электронной почты с меткой: самым ориентированным на пользователя будет:",
    "options": [
      "`container.querySelector('input[name=email]')`",
      "`getByTestId('email-input')` обязателен",
      "только `getByPlaceholderText`",
      "`screen.getByLabelText(/email/i)` — также проверяет доступное имя"
    ],
    "correctIndex": 3,
    "explanation": "Запросы по метке обходят дерево доступности — тест падает именно тогда, когда пользователям вспомогательных технологий было бы тяжело.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "```\ngetByRole('button', { name: 'Save' })\n```\n\nпадает, хотя `<button>Save</button>` существует. Вероятная причина:",
    "options": [
      "Доступное имя не «Save» (например, переопределяет aria-label, вложенный скрытый текст или отрендерен не тот элемент)",
      "Запросы по роли не сопоставляются с текстовыми кнопками",
      "Testing Library запрещает запросы по роли",
      "Кнопке нужен data-testid"
    ],
    "correctIndex": 0,
    "explanation": "Вычисление имени следует правилам accName: aria-label побеждает, скрытые поддеревья исключаются — отлаживайте доступное имя, а не тег.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "Точность имитации ввода: `userEvent.type(input, 'Ada')` против `fireEvent.input(...)` — первый также задействует:",
    "options": [
      "Ничего дополнительного",
      "Фокус, последовательность keydown/keypress/input и выделение — ближе к реальным багам ввода",
      "Обратный обмен с сервером",
      "SSR"
    ],
    "correctIndex": 1,
    "explanation": "Библиотека user-event моделирует весь конвейер ввода, отлавливая баги обработчиков, которые пропускает одиночная отправка события.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "events"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "Сбой изоляции тестов: второй тест обнаруживает Counter из первого теста всё ещё в DOM. Исправление:",
    "options": [
      "Увеличить таймаут",
      "Переставить тесты",
      "Включить автоочистку / вызывать cleanup() (размонтирование) между тестами",
      "Использовать снапшоты"
    ],
    "correctIndex": 2,
    "explanation": "Отрендеренные компоненты сохраняются в jsdom, пока не размонтированы — cleanup восстанавливает изоляцию.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "lifecycle"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "Юнит-тестирование функции load (без сервера):\n\n```js\nconst data = await load({ params: { id: '1' }, fetch: mockFetch, parent: async () => ({}), url: new URL('http://x/items/1') });\n```",
    "options": [
      "Невозможно без сервера разработки",
      "Сначала нужно отрендерить страницу",
      "Нужны только сквозные тесты",
      "Работает — замокайте fetch/parent события и проверьте data/ошибки"
    ],
    "correctIndex": 3,
    "explanation": "Функции load — почти чистые асинхронные функции своего события: моки делают их пригодными для юнит-тестов.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "load-functions"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "Сквозной тест (Playwright) против jsdom-теста компонента для багов мигания при гидратации:",
    "options": [
      "Настоящий сквозной тест в браузере — реальность гидратации/сети/вёрстки, которую jsdom не смоделирует",
      "jsdom лучше ловит мигание вёрстки",
      "Оба одинаковы",
      "Снапшоты ловят мигание"
    ],
    "correctIndex": 0,
    "explanation": "Поведение отрисовки/гидратации на доли секунды требует настоящего браузерного движка.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "server-side-rendering"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "Набор только из снапшотов для мастера проходит, хотя шаги сломаны. Причина:",
    "options": [
      "Снапшоты выполняют логику",
      "Снапшоты фиксируют форму разметки, а не поведение — не хватает проверок взаимодействия",
      "Мастера нельзя тестировать",
      "Это ограничение только jsdom"
    ],
    "correctIndex": 1,
    "explanation": "Фиксация формы без поведенческих запросов позволяет сломанным сценариям рендерить внешне знакомые «трупы».",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "Нестабильность проверки асинхронного обновления (`findBy` против `getBy`): после клика результат приходит через fetch. Правильный стиль запроса:",
    "options": [
      "`getByText` сразу (синхронно)",
      "Задержка setTimeout 2000",
      "`await screen.findByText(...)` ждёт асинхронного появления",
      "Повторно рендерить вручную"
    ],
    "correctIndex": 2,
    "explanation": "`findBy*` — асинхронные запросы, повторяющиеся до таймаута; это нехрупкий шаблон для асинхронного интерфейса.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "Регресс доступности, пойманный тестами: кнопка только с иконкой без метки падает на `getByRole('button', {name})`. Исправление в компоненте:",
    "options": [
      "Добавить data-testid",
      "Обернуть в div только с атрибутом title",
      "Сменить роль на link",
      "Добавить `aria-label` (доступное имя) кнопке с иконкой"
    ],
    "correctIndex": 3,
    "explanation": "Запросы по роли+имени требуют доступного именования — тест бесплатно проводит проверку доступности.",
    "docUrl": "https://svelte.dev/docs/svelte/testing",
    "topics": [
      "testing",
      "accessibility"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "Отладка устаревшего derived в режиме разработки: самый быстрый инструмент в коде:",
    "options": [
      "Временно добавить `$inspect(derivedValue)` (автоматически вырезается в продакшене), чтобы логировать его изменения",
      "Закомментировать половину приложения",
      "Многократно пересобирать продакшен",
      "Добавлять глобальные переменные window"
    ],
    "correctIndex": 0,
    "explanation": "`$inspect` отслеживает реактивные значения во времени в режиме разработки и исчезает из продакшен-сборки.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "runes"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "Расширение Devtools ничего не показывает для продакшен-сборки, потому что:",
    "options": [
      "Расширение сломано",
      "Инструментация (дерево компонентов/хуки состояния) есть только в сборке для разработки; продакшен её вырезает",
      "Браузер блокирует продакшен",
      "Код приложения отключает её для каждого компонента"
    ],
    "correctIndex": 1,
    "explanation": "Хуки инспекции поставляются только в выводе компилятора для разработки — намеренно, ради размера и безопасности.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "Живое изменение значения в Devtools показывает правильный рендер, но реальный сценарий всё ещё сломан. Следующий шаг:",
    "options": [
      "Отправить пользователям инструкции по ручному редактированию",
      "Отключить Devtools",
      "Проследить, какой обработчик/путь кода должен порождать это значение, и исправить там",
      "Заморозить состояние в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Ручные правки проверяют гипотезы («отрендерится ли X?»), а не продакшен-путь — исправляйте источник.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "Оверлей несовпадения гидратации в режиме разработки указывает на `<span>` с разным текстом на сервере и клиенте. Проверьте на:",
    "options": [
      "Специфичность CSS",
      "Отсутствующий адаптер",
      "Размер бандла",
      "Недетерминированный рендер (Date.now/random/locale), различающийся между проходами"
    ],
    "correctIndex": 3,
    "explanation": "Оверлей сравнивает узлы гидратации — найдите первый различающийся текст/атрибут и его недетерминированный источник.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "server-side-rendering"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "```\n{@debug draft, saved}\n```\n\nоставлен в компоненте: влияние на продакшен-бандл:",
    "options": [
      "Вырезается компилятором в продакшене (помощник только для разработки) — но всё равно удаляйте привычно",
      "Логирует данные пользователя в консоль в продакшене",
      "Ломает SSR",
      "Удваивает бандл"
    ],
    "correctIndex": 0,
    "explanation": "Отладочные теги вырезаются из продакшен-сборки; обычные console.log — нет: знайте, каким помощником пользуетесь.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "template-syntax"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "Поиск цикла эффекта: эффект перезапускается без кликов. Эффективная трассировка:",
    "options": [
      "Угадывать зависимости",
      "`console.trace` в эффекте + наблюдение за состоянием в Devtools, чтобы увидеть, какая запись перезапускает его",
      "Отключить эффекты глобально",
      "Добавить задержки"
    ],
    "correctIndex": 1,
    "explanation": "Стек-трейсы раскрывают цепочку записей-триггеров, которая сбросила набор чтений эффекта.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "Терминал режима разработки Kit показывает тайминги load на каждый запрос. Данные страницы не обновились после мутации — проверьте там:",
    "options": [
      "Шрифты",
      "Порядок CSS",
      "Перезапустился ли load или он был отдан из кеша/пропущена инвалидация",
      "Форматы изображений"
    ],
    "correctIndex": 2,
    "explanation": "Логирование запросов/load мгновенно отвечает «был ли повторный запрос?» вместо догадок об инвалидации.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "load-functions"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "Случайный `console.log`, попавший в продакшен, утекает значения формы. Пара мер предотвращения:",
    "options": [
      "Devtools это решает",
      "Вырезание при SSR",
      "Минификатор удаляет логи (ненадёжно)",
      "Правило линтера против console + код-ревью; `$inspect`/`{@debug}` вырезаются автоматически, а console.* — нет"
    ],
    "correctIndex": 3,
    "explanation": "Знайте границу вырезания: отладочные помощники Svelte исчезают в продакшене, а сырые console-выражения остаются.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "compiler"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "Панель производительности показывает длинные задачи при вводе фильтра списка, Devtools показывает корректное состояние. Разделение диагноза:",
    "options": [
      "Баг стоимости (работа перекомпоновки/рендера) — территория профилирования и раскачивания вёрстки, отдельно от причинности",
      "Баг состояния (Devtools показал бы устаревшее)",
      "Баг компилятора",
      "Баг адаптера"
    ],
    "correctIndex": 0,
    "explanation": "Корректный, но медленный ≠ неправильный: трассировки отделяют причинность обновления от стоимости кадра.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "Прежде чем заводить загадку «эффект выполняется дважды», проверка в режиме разработки:",
    "options": [
      "Предположить баг фреймворка",
      "Проверить реальные запуски счётчиками/логами в режиме разработки (ожидания двойного вызова в стиле StrictMode отличаются; эффекты Svelte в режиме разработки следуют семантике монтирования)",
      "Отключить предупреждения",
      "Обновиться вслепую"
    ],
    "correctIndex": 1,
    "explanation": "Сначала измеряйте: счётчики отличают реальные двойные запуски от артефактов логирования/HMR, прежде чем винить рантайм.",
    "docUrl": "https://svelte.dev/docs/kit/debugging",
    "topics": [
      "devtools",
      "effect-runes"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "Кликабельная карточка, реализованная как `<div onclick>`, вызывает предупреждение доступности и тупик для клавиатуры. Правильное преобразование:",
    "options": [
      "Добавить только tabindex",
      "Добавить атрибут title",
      "Использовать семантику `<button>`/`<a>` (или полный ARIA-паттерн виджета с обработкой клавиатуры) — нативные элементы несут контракт",
      "Подавить предупреждение"
    ],
    "correctIndex": 2,
    "explanation": "Нативные интерактивные элементы дают фокус/активацию/роль; div должен воссоздать всё это (обычно лучше сменить элемент).",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "Кнопке удаления только с иконкой нужно имя для скринридера. Минимальная корректная разметка:",
    "options": [
      "`<button><svg…/></button>` (иконка достаточно описательная)",
      "`<button title=\"Delete\">` одного достаточно везде",
      "Альтернативный текст на кнопке",
      "`<button aria-label=\"Delete item\"><svg aria-hidden=\"true\">…</button>`"
    ],
    "correctIndex": 3,
    "explanation": "Элементы управления только с иконкой нуждаются в явных доступных именах; декоративные SVG скрыты от вспомогательных технологий.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "Результаты поиска обновляются асинхронно; пользователи скринридеров ничего не слышат. Исправление:",
    "options": [
      "Обернуть счётчик/список результатов в регион `aria-live=\"polite\"`, объявляющий изменения без кражи фокуса",
      "Переносить фокус на результаты на каждое нажатие клавиши",
      "Увеличить размер шрифта",
      "Автообновление страницы"
    ],
    "correctIndex": 0,
    "explanation": "Живые регионы объявляют динамические изменения, пока фокус клавиатуры остаётся в поле поиска.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "Связывание ошибки с полем:\n\n```svelte\n<input id=\"email\" aria-invalid={!!error} aria-describedby={error ? 'email-err' : undefined}>\n{#if error}<p id=\"email-err\">{error}</p>{/if}\n```",
    "options": [
      "Ошибки только цветом (красная рамка) достаточно",
      "Этот паттерн: describedby+invalid связывает сообщение с полем для вспомогательных технологий",
      "Плейсхолдер показывает ошибку",
      "Всплывающее окно Alert()"
    ],
    "correctIndex": 1,
    "explanation": "Программное связывание ошибки делает валидацию воспринимаемой не только по цвету.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "Баг потока фокуса в модальном окне: открывается, но Tab уходит на страницу под ним. Требуемый паттерн:",
    "options": [
      "`position:fixed` достаточно",
      "Автофокус только на кнопке закрытия",
      "При открытии перевести фокус в диалог, удерживать Tab внутри, при закрытии вернуть фокус на триггер, Esc закрывает",
      "Инертный фон — необязательное украшение"
    ],
    "correctIndex": 2,
    "explanation": "Клавиатурный контракт диалога: фокус при входе, удержание, восстановление — один визуальный оверлей этого не обеспечивает.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "component-composition"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "Глобальный сброс `outline: none` без замены: пользователи клавиатуры теряют:",
    "options": [
      "Ничего (мышь не затронута)",
      "Сам порядок табуляции",
      "Обработчики кликов",
      "Видимую позицию фокуса — навигация становится слепой"
    ],
    "correctIndex": 3,
    "explanation": "Видимость фокуса — это курсор клавиатуры; удаление обводок требует стилизованной замены (`:focus-visible`).",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "styling"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "Выдвижная панель с анимацией fly вызывает жалобы при вестибулярных расстройствах. Уважать `prefers-reduced-motion` означает:",
    "options": [
      "Внутри медиазапроса заменить пространственный fly на мгновенные переходы/только затухание",
      "Отключить весь CSS",
      "Удалить панель",
      "Увеличить длительность"
    ],
    "correctIndex": 0,
    "explanation": "Пользователи с уменьшенной анимацией получают непространственные или мгновенные переходы вместо анимаций перемещения.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "transitions"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "Выигрыш от связывания метки:\n\n```svelte\n<label for=\"pw\">Password</label><input id=\"pw\" type=\"password\">\n```\nКлик по тексту метки:",
    "options": [
      "Не делает ничего особенного",
      "Переводит фокус в поле пароля (и даёт ему имя для вспомогательных технологий)",
      "Отправляет форму",
      "Ошибка: for устарел"
    ],
    "correctIndex": 1,
    "explanation": "Пара `for`/`id` бесплатно даёт доступное имя и фокусировку по клику на метку.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "forms"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "Слайдер, собранный из div: минимум клавиатуры по ARIA-паттерну слайдера:",
    "options": [
      "Только перетаскивание мышью",
      "Только Tab, без стрелок",
      "Фокусируемый (tabindex=0), стрелки меняют значение, семантика Left/Right/Home/End с aria-valuenow/min/max",
      "Текст-плейсхолдер"
    ],
    "correctIndex": 2,
    "explanation": "Пользовательские виджеты должны реализовывать полную модель клавиатурного взаимодействия своей роли.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "events"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "Предупреждение компилятора о доступности для `<img>` без alt при сборке — как к нему относиться:",
    "options": [
      "Косметика; выпускаем так",
      "Добавить вместо этого title",
      "Подавить svelte-check",
      "Исправить: осмысленный alt или `alt=\"\"` для декоративных изображений (иначе скринридеры читают имя файла)"
    ],
    "correctIndex": 3,
    "explanation": "Текст alt — доступное имя изображения; декоративные изображения явно получают пустой alt, чтобы молчать.",
    "docUrl": "https://svelte.dev/docs/kit/accessibility",
    "topics": [
      "accessibility",
      "compiler"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "Фильтрация таблицы на 10 тыс. строк при вводе: обновляется DOM только у совпадающих строк — механизм:",
    "options": [
      "Мелкозернистые эффекты: перезапускаются и патчатся только строки, читающие изменённые фильтр или данные",
      "Полная перезапись innerHTML таблицы",
      "Требуется поход на сервер на каждое нажатие клавиши",
      "Фильтрация через CSS :has"
    ],
    "correctIndex": 0,
    "explanation": "Обновления в области сигналов не требуют диффинга всего дерева на каждое нажатие клавиши — это и есть главный выигрыш в производительности.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "Скрытая панель аналитики с таймерами продолжает жечь CPU, пока стоит display:none. Лучше: уничтожать её через `{#if}`, когда она скрыта, — принимаемый компромисс:",
    "options": [
      "Нет — таймеры приостанавливаются при скрытии через CSS",
      "Состояние сбрасывается при повторном открытии; выигрыш — освобождённые эффекты и таймеры, пока панель скрыта",
      "Фокус сохраняется автоматически",
      "Всегда медленнее"
    ],
    "correctIndex": 1,
    "explanation": "Смонтированная, но скрытая панель всё равно выполняет эффекты; уничтожение освобождает ресурсы ценой повторного создания состояния.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "Раскладка «дёргается» в `$effect`:\n\n```svelte\n$effect(() => { const h = el.offsetHeight; el.style.height = h + extra + 'px'; });\n```\nШаблон исправления:",
    "options": [
      "Добавить больше чтений",
      "Обернуть в setTimeout",
      "Сначала пакетно выполнить все чтения раскладки, затем записи (или наблюдать через ResizeObserver/трансформации)",
      "Отключить эффекты"
    ],
    "correctIndex": 2,
    "explanation": "Чередование чтения и записи вынуждает синхронный пересчёт раскладки на каждом цикле; разделение фаз устраняет дёрганье.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "effect-runes"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "Перестановка 200 элементов списка с полями ввода при использовании ключей: ключи избавляют вас от:",
    "options": [
      "Работы со стилями",
      "Проверки типов",
      "SSR",
      "Патчинга по позиции, который путает фокус и состояние полей ввода и трогает каждую строку"
    ],
    "correctIndex": 3,
    "explanation": "Перемещения по идентичности минимизируют записи в DOM и сохраняют фокус и состояние каждой строки при перестановке.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "loops"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "Аудит чанков маршрута: начальный JS огромен при маленькой странице. Вероятная причина:",
    "options": [
      "Тяжёлая библиотека импортирована целиком (default import), что убивает tree-shaking для начального чанка маршрута",
      "Scoped CSS",
      "Размер рантайма Svelte",
      "Пререндеринг"
    ],
    "correctIndex": 0,
    "explanation": "Форма импорта и флаги sideEffects определяют, что попадёт в сборку; именованные ESM-импорты лучше поддаются tree-shaking.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "vite-plugin"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "График за пределами экрана, производный от общего состояния, пересчитывается на каждом тике, хотя невидим. Оптимизация ленивого derived:",
    "options": [
      "Ничего — derived вычисляются сразу",
      "Значение derived вычисляется, только когда его запрашивает видимый читатель; скрытые панели почти ничего не стоят",
      "Преобразовать в стор (сразу)",
      "Опросить вместо этого"
    ],
    "correctIndex": 1,
    "explanation": "Вычисление по запросу: инвалидация — это дешёвые флаги, пока кто-то не прочитает значение.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "derived-runes"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "Анимация width на растущей карточке (цель 60fps) дёргается; переход на transform scale:",
    "options": [
      "Неправильно меняет семантику",
      "Требует ключей",
      "Переносит анимацию в композитор (без раскладки на каждом кадре) — плавнее",
      "Отключает переходы"
    ],
    "correctIndex": 2,
    "explanation": "Трансформации и opacity композируются без пересчёта раскладки; свойства раскладки вызывают пересчёт на каждом кадре.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "transitions"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "Предзагрузка по наведению на каждой ссылке навигации запускает десятки запросов загрузки в мега-меню. Настройка:",
    "options": [
      "Предзагружать вьюпорт везде",
      "Отключить маршрутизацию",
      "Встроить все данные в HTML",
      "Ограничить предзагрузку по наведению или нажатию стратегическими ссылками; маршруты с тяжёлыми данными оставить без неё"
    ],
    "correctIndex": 3,
    "explanation": "Стратегия предзагрузки — это бюджет на каждую ссылку: спекуляция там, где она окупается, и сдержанность там, где данные дороги.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "Панель видеоредактора должна сохранять позицию воспроизведения при уходе на другую вкладку и возврате: правильный по производительности выбор:",
    "options": [
      "Держать смонтированной и приостанавливать её эффекты, когда скрыта (CSS visibility), — затраты на пересоздание и потерю состояния перевешивают стоимость простоя",
      "Уничтожать через `{#if}` (пересоздание дёшево)",
      "Пререндерить её",
      "Перенести на сервер"
    ],
    "correctIndex": 0,
    "explanation": "Поддеревья с состоянием и дорогие в создании оправдывают схему «смонтировано, но скрыто» с приостановкой эффектов вместо уничтожения и пересоздания.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "conditionals"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "Бандл вырос после добавления библиотеки графиков, используемой только в настройках (редкий маршрут): исправить через:",
    "options": [
      "Более мощный сервер",
      "Разделение кода на уровне маршрута и динамический импорт, чтобы чанк с графиком загружался только на маршруте настроек",
      "Встраивание в CSS",
      "Отключение tree-shaking"
    ],
    "correctIndex": 1,
    "explanation": "Чанки на маршрут и динамические чанки не дают весу редкого маршрута попасть в начальную загрузку.",
    "docUrl": "https://svelte.dev/docs/kit/performance",
    "topics": [
      "performance",
      "routing"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "Конфигурация развёртывания статического сайта документации:\n\n```js\n// svelte.config.js\nimport adapter from '@sveltejs/adapter-static';\nexport default { kit: { adapter: adapter() } };\n```\nКогда все маршруты можно пререндерить, на выходе:",
    "options": [
      "Серверный бандл Node",
      "Edge-функции",
      "Статические HTML и ассеты, которые раздаст любой статический хостинг или CDN",
      "Ничего, пока не добавлен adapter-node"
    ],
    "correctIndex": 2,
    "explanation": "adapter-static выдаёт дерево файлов для статического хостинга, когда каждый маршрут можно испечь на этапе сборки.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "sveltekit"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "Сборка падает с требованием пререндериваемых маршрутов после перехода на adapter-static. Причина: маршрут использует:",
    "options": [
      "Scoped CSS",
      "Сниппеты",
      "Блоки each с ключами",
      "Серверные load и данные сессии на каждый запрос, которые нельзя испечь статически"
    ],
    "correctIndex": 3,
    "explanation": "Статический вывод создаётся на этапе сборки: зависящие от запроса серверные данные нужно перенести в клиентскую загрузку или выбрать серверный адаптер.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "Репетиция развёртывания на Node VM:\n\n```bash\nnpm run build\nnode build\n```\nС adapter-node сервер слушает:",
    "options": [
      "`PORT` из окружения (по умолчанию 3000) / `HOST` (по умолчанию 0.0.0.0) согласно ожиданиям от результата сборки",
      "Порт 5173 (режим разработки)",
      "Без порта — только статика",
      "Принудительно 443"
    ],
    "correctIndex": 0,
    "explanation": "Серверы adapter-node учитывают переменные окружения PORT/HOST во время работы и готовы к менеджерам процессов и контейнерам.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "Секрет утёк в браузерный бандл из-за того, что `$lib/config` импортировал приватную переменную окружения. Правильное размещение:",
    "options": [
      "Переименовать переменную, чтобы она выглядела секретной",
      "Модуль только для сервера (`*.server.js` / `$env/dynamic/private`); клиент получает только значения с префиксом `PUBLIC_`",
      "Закодировать base64 в клиентском коде",
      "Спрятать в CSS-переменных"
    ],
    "correctIndex": 1,
    "explanation": "Всё, что импортируется клиентом, уезжает в браузеры; приватные env- и серверные модули и есть граница секретности.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "Сайт проекта по адресу `https://user.github.io/my-game/`: в Kit `paths.base` должен быть:",
    "options": [
      "`''` всегда",
      "`'https://…'` полный URL",
      "`'/my-game'`, чтобы ссылки и ассеты разрешались внутри подпути",
      "Игнорируется адаптерами"
    ],
    "correctIndex": 2,
    "explanation": "Префикс базового пути заставляет маршрутизацию и ассеты работать, когда приложение не в корне домена.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "routing"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "`adapter-auto` на неизвестном CI-хосте предупреждает вместо развёртывания, потому что:",
    "options": [
      "Он сломан",
      "Отсутствует Node",
      "Требуется пререндер",
      "Платформа не распознана → запасной вывод не является настоящим развёртыванием; выберите явный адаптер"
    ],
    "correctIndex": 3,
    "explanation": "Автоопределение покрывает известные платформы; в остальных случаях для воспроизводимости нужен явный выбор адаптера.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "Публичный ключ аналитики нужен в браузере, пароль от БД — только на сервере. Разделение переменных окружения:",
    "options": [
      "`PUBLIC_ANALYTICS_KEY` через dynamic/public для клиента; пароль от БД в dynamic/private только для сервера",
      "Оба в `.env`, используемом где угодно",
      "Встроить оба в клиентский бандл",
      "Параметры запроса"
    ],
    "correctIndex": 0,
    "explanation": "Префикс PUBLIC_ и есть явное решение опубликовать; всё остальное остаётся только на сервере.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "Проверка развёртывания, которую `npm run dev` дать не может:",
    "options": [
      "Скорость HMR",
      "`npm run build` с настоящим адаптером и раздача его результата (вылезают проблемы с пререндером, SSR и окружением)",
      "Цвета темы",
      "Предупреждения линтера"
    ],
    "correctIndex": 1,
    "explanation": "Только сборка с адаптером репетирует формат боевого вывода и его режимы отказа.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "testing"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "Смешанный статический лендинг и SSR-приложение при одном домене и раскладке путей: типичная настройка Kit использует:",
    "options": [
      "Два отдельных фреймворка",
      "CSR для всего",
      "Опции страницы prerender/ssr для каждого маршрута, а адаптер платформы раздаёт и статический, и динамический вывод",
      "Без адаптера"
    ],
    "correctIndex": 2,
    "explanation": "Опции страницы смешивают испечённые и рантайм-маршруты в одном адаптере и развёртывании.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "server-side-rendering"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "Есть load в `+page.server.js`, но команда выбирает adapter-static. Последствие:",
    "options": [
      "Автоматически заработает через клиентский фолбэк",
      "Секрет утечёт в статические файлы",
      "Маршрутизация отключена",
      "Сборка или пререндер этого маршрута падает (у серверного кода нет рантайма) — перенесите данные на клиент через fetch без эндпоинта или выберите серверный адаптер"
    ],
    "correctIndex": 3,
    "explanation": "Серверным load нужен сервер, а у статических адаптеров его нет — архитектура должна соответствовать возможностям адаптера.",
    "docUrl": "https://svelte.dev/docs/kit/adapters",
    "topics": [
      "deployment",
      "load-functions"
    ]
  }
];
