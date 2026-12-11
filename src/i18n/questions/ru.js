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
  }
];
