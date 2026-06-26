import { useMemo, useRef, useState } from "react";
import "./index.css";

const MEALS = {
  breakfast: {
    label: "Sniadanie",
    icon: "🍯",
    color: "#6f7f42",
    recipes: [
      {
        id: "b1",
        title: "Delikatna owsianka bananowa",
        subtitle: "Kremowa, ciepla i bardzo lagodna",
        time: "12 min",
        difficulty: "latwe",
        ingredients: [
          "40 g platkow owsianych blyskawicznych",
          "220 ml mleka 2% lub napoju owsianego",
          "1 dojrzaly banan (ok. 120 g)",
          "1 lyzeczka masla klarowanego (5 g)",
        ],
        instructions:
          "Ugotuj platki na mleku do bardzo miekkiej konsystencji. Dodaj rozgniecionego banana i maslo. Jesli trzeba, zblenduj na gladki krem.",
        whySafe:
          "Posilek jest miekki, niekwasowy i latwy do przelkniecia. Banan lagodzi smak i nie podraznia gardla.",
      },
      {
        id: "b2",
        title: "Jajka na parze z pieczywem bez skorki",
        subtitle: "Bialko na start dnia",
        time: "10 min",
        difficulty: "latwe",
        ingredients: [
          "2 jajka M",
          "1 lyzka mleka (15 ml)",
          "1 mala szczypta soli",
          "1 kromka miekkiego jasnego pieczywa bez skorki (ok. 35 g)",
        ],
        instructions:
          "Roztrzep jajka z mlekiem i sola. Podgrzewaj na minimalnym ogniu, mieszajac, az beda kremowe i wilgotne. Podaj z bardzo miekkim pieczywem.",
        whySafe:
          "Bardzo delikatna struktura i duza ilosc bialka wspieraja regeneracje po zabiegu.",
      },
      {
        id: "b3",
        title: "Kasza manna z musem gruszkowym",
        subtitle: "Lekkie sniadanie bez kwasnosci",
        time: "15 min",
        difficulty: "latwe",
        ingredients: [
          "35 g kaszy manny",
          "250 ml mleka 2%",
          "1 ugotowana gruszka (ok. 140 g)",
          "1 szczypta cynamonu (opcjonalnie)",
        ],
        instructions:
          "Ugotuj kasze na rzadko. Gruszke ugotuj i zblenduj na mus. Polacz i podaj letnie.",
        whySafe:
          "Gruszka jest lagodna i mniej kwasna niz wiele innych owocow. Danie nie wymaga gryzienia.",
      },
      {
        id: "b4",
        title: "Koktajl skyr + awokado",
        subtitle: "Szybko i odzywczo",
        time: "6 min",
        difficulty: "latwe",
        ingredients: [
          "150 g jogurtu skyr naturalnego",
          "0,5 miekkiego awokado (ok. 70 g)",
          "0,5 banana (ok. 60 g)",
          "60 ml wody",
        ],
        instructions:
          "Zblenduj wszystko na jednolity, gesty koktajl. W razie potrzeby dodaj wiecej wody.",
        whySafe:
          "Forma plynna i brak ostrych smakow ulatwiaja jedzenie przy podraznionym gardle.",
      },
    ],
  },
  lunch: {
    label: "Obiad",
    icon: "🍲",
    color: "#aa5a3c",
    recipes: [
      {
        id: "l1",
        title: "Krem z cukinii i ziemniaka",
        subtitle: "Klasyk pooperacyjny",
        time: "28 min",
        difficulty: "latwe",
        ingredients: [
          "1 mala cukinia (ok. 220 g)",
          "2 male ziemniaki (ok. 220 g)",
          "1 marchew (ok. 90 g)",
          "500 ml lagodnego bulionu",
          "1 lyzka jogurtu naturalnego (20 g)",
        ],
        instructions:
          "Ugotuj warzywa w bulionie do miekkosci. Zblenduj na idealny krem i dodaj jogurt.",
        whySafe:
          "Kremowa forma i brak ostrych przypraw zmniejszaja ryzyko podraznienia po zabiegu.",
      },
      {
        id: "l2",
        title: "Dorsz pieczony + puree marchewkowe",
        subtitle: "Lekkie bialko i warzywa",
        time: "30 min",
        difficulty: "srednie",
        ingredients: [
          "160 g filetu z dorsza",
          "2 marchewki (ok. 160 g)",
          "1 sredni ziemniak (ok. 120 g)",
          "1 lyzeczka masla klarowanego (5 g)",
          "1 mala szczypta soli",
        ],
        instructions:
          "Dorsza upiecz w folii bez rumienienia. Marchew i ziemniaka ugotuj, a potem zrob gladkie puree z maslem.",
        whySafe:
          "Ryba jest lekkostrawna, a puree nie wymaga intensywnego zucia.",
      },
      {
        id: "l3",
        title: "Pulpeciki z indyka w sosie koperkowym",
        subtitle: "Miekkie i sycace",
        time: "34 min",
        difficulty: "srednie",
        ingredients: [
          "200 g mielonego indyka",
          "1 jajko M",
          "0,5 miekkiej bulki namoczonej w 40 ml mleka",
          "350 ml lagodnego bulionu",
          "2 lyzki jogurtu + 1 lyzka drobnego koperku",
        ],
        instructions:
          "Uformuj male pulpety, ugotuj w bulionie bez smazenia. Sos zrob z jogurtu i drobno posiekanego koperku.",
        whySafe:
          "Pulpety sa miekkie i wilgotne, przez co latwiej je przelknac.",
      },
      {
        id: "l4",
        title: "Risotto z dynia i mascarpone",
        subtitle: "Miekki obiad na cieplo",
        time: "27 min",
        difficulty: "srednie",
        ingredients: [
          "80 g ryzu arborio",
          "150 g puree z pieczonej dyni",
          "450 ml lagodnego bulionu",
          "1 lyzka mascarpone (25 g)",
        ],
        instructions:
          "Gotuj ryz stopniowo w bulionie, az bedzie bardzo miekki. Dodaj puree z dyni i mascarpone.",
        whySafe:
          "Danie ma gladka, wilgotna konsystencje i jest neutralne smakowo.",
      },
    ],
  },
  dinner: {
    label: "Kolacja",
    icon: "🕯️",
    color: "#8f7a4f",
    recipes: [
      {
        id: "d1",
        title: "Pasta twarogowa z koperkiem",
        subtitle: "Szybka kolacja bez wysilku",
        time: "8 min",
        difficulty: "latwe",
        ingredients: [
          "120 g twarogu poltlustego",
          "2 lyzki jogurtu naturalnego (40 g)",
          "1 lyzka drobno posiekanego koperku",
          "1 mala szczypta soli",
          "1-2 kromki miekkiego pieczywa bez skorki (ok. 60 g)",
        ],
        instructions:
          "Rozetrzyj twarog z jogurtem na gladka mase. Dodaj koperek i podawaj na miekkim pieczywie.",
        whySafe:
          "Delikatna pasta jest latwa do jedzenia wieczorem i daje porcje bialka.",
      },
      {
        id: "d2",
        title: "Leniwe kluseczki na miekko",
        subtitle: "Domowo i lagodnie",
        time: "22 min",
        difficulty: "srednie",
        ingredients: [
          "180 g twarogu poltlustego",
          "1 jajko M",
          "45 g maki pszennej",
          "1 lyzeczka masla roztopionego (5 g)",
        ],
        instructions:
          "Przygotuj ciasto, ugotuj kluski do bardzo miekkiego stanu. Podawaj tylko z odrobina masla.",
        whySafe:
          "Miekka struktura i brak ostrych dodatkow pomagaja unikac podraznien.",
      },
      {
        id: "d3",
        title: "Krem z kalafiora z ricotta",
        subtitle: "Kolacja lyzeczkowa",
        time: "25 min",
        difficulty: "latwe",
        ingredients: [
          "250 g kalafiora",
          "1 sredni ziemniak (ok. 120 g)",
          "450 ml lagodnego bulionu",
          "1 lyzka ricotty (25 g)",
        ],
        instructions:
          "Ugotuj warzywa, zblenduj na krem i wmieszaj ricotte na koncu.",
        whySafe:
          "Zupa krem nie wymaga gryzienia i dobrze sprawdza sie na wieczor.",
      },
      {
        id: "d4",
        title: "Ryżanka mleczna z musem jablkowym",
        subtitle: "Lagodny deser-kolacja",
        time: "20 min",
        difficulty: "latwe",
        ingredients: [
          "55 g ryzu",
          "260 ml mleka 2%",
          "1 jablko slodkiej odmiany (ok. 150 g)",
          "1 mala szczypta cynamonu",
        ],
        instructions:
          "Ugotuj ryz na miekko w mleku. Jablko ugotuj i zblenduj na mus, podaj razem.",
        whySafe:
          "Cieple i miekkie danie jest dobrze tolerowane przy wrazliwym gardle.",
      },
    ],
  },
};

const TIPS = [
  "Jedz 5-6 malych posilkow dziennie zamiast 2-3 duzych.",
  "Wybieraj forme miekka: krem, puree, mus, pulpety.",
  "Unikaj potraw bardzo goracych, ostrych i kwasnych.",
  "Po kazdym posilku pij kilka lykow letniej wody.",
  "W razie bolu przy przelykaniu skontaktuj jadlospis z lekarzem.",
];

function Badge({ children, tone }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}

function normalizeIngredient(value) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function formatQuantity(value) {
  if (Number.isInteger(value)) {
    return String(value);
  }
  return String(Math.round(value * 10) / 10).replace(".", ",");
}

function polishPluralForm(value, forms) {
  if (!Number.isInteger(value)) {
    return forms.few;
  }

  if (value === 1) {
    return forms.one;
  }

  const mod10 = value % 10;
  const mod100 = value % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return forms.few;
  }

  return forms.many;
}

function scaleParentheticalValues(text, multiplier) {
  return text.replace(/\(([^)]*)\)/g, (full, inner) => {
    const scaledInner = inner
      .replace(/(\d+(?:[.,]\d+)?)\s*-\s*(\d+(?:[.,]\d+)?)\s*(g|ml)\b/gi, (_match, a, b, unit) => {
        const min = Number(a.replace(",", ".")) * multiplier;
        const max = Number(b.replace(",", ".")) * multiplier;
        return `${formatQuantity(min)}-${formatQuantity(max)} ${unit}`;
      })
      .replace(/(\d+(?:[.,]\d+)?)\s*(g|ml)\b/gi, (_match, amount, unit) => {
        const scaled = Number(amount.replace(",", ".")) * multiplier;
        return `${formatQuantity(scaled)} ${unit}`;
      });

    return `(${scaledInner})`;
  });
}

function applyCountGrammar(restText, quantityHint) {
  const formsMap = [
    {
      pattern: /^mala\s+szczypta\b/i,
      forms: { one: "mala szczypta", few: "male szczypty", many: "malych szczypt" },
    },
    {
      pattern: /^szczypta\b/i,
      forms: { one: "szczypta", few: "szczypty", many: "szczypt" },
    },
    {
      pattern: /^lyzeczka\b/i,
      forms: { one: "lyzeczka", few: "lyzeczki", many: "lyzeczek" },
    },
    {
      pattern: /^lyzka\b/i,
      forms: { one: "lyzka", few: "lyzki", many: "lyzek" },
    },
    {
      pattern: /^kromka\b/i,
      forms: { one: "kromka", few: "kromki", many: "kromek" },
    },
    {
      pattern: /^jajko\b/i,
      forms: { one: "jajko", few: "jajka", many: "jajek" },
    },
  ];

  const entry = formsMap.find((item) => item.pattern.test(restText));
  if (!entry) {
    return restText;
  }

  const nextWord = polishPluralForm(quantityHint, entry.forms);
  return restText.replace(entry.pattern, nextWord);
}

function scaleIngredientText(ingredient, multiplier) {
  if (multiplier === 1) {
    return ingredient;
  }

  const withScaledParens = scaleParentheticalValues(ingredient, multiplier);

  const numericRange = withScaledParens.match(/^(\d+(?:[.,]\d+)?)\s*-\s*(\d+(?:[.,]\d+)?)\s+(.+)$/i);
  if (numericRange) {
    const min = Number(numericRange[1].replace(",", ".")) * multiplier;
    const max = Number(numericRange[2].replace(",", ".")) * multiplier;
    const rest = applyCountGrammar(numericRange[3], max);
    return `${formatQuantity(min)}-${formatQuantity(max)} ${rest}`;
  }

  const numeric = withScaledParens.match(/^(\d+(?:[.,]\d+)?)\s+(.+)$/i);
  if (numeric) {
    const amount = Number(numeric[1].replace(",", "."));
    const scaledAmount = amount * multiplier;
    const rest = applyCountGrammar(numeric[2], scaledAmount);
    return `${formatQuantity(scaledAmount)} ${rest}`;
  }

  const half = withScaledParens.match(/^(pol|pół)\s+(.+)$/i);
  if (half) {
    const scaledAmount = 0.5 * multiplier;
    const rest = applyCountGrammar(half[2], scaledAmount);
    return `${formatQuantity(scaledAmount)} ${rest}`;
  }

  const fraction = withScaledParens.match(/^(\d+)\/(\d+)\s+(.+)$/i);
  if (fraction) {
    const amount = Number(fraction[1]) / Number(fraction[2]);
    const scaledAmount = amount * multiplier;
    const rest = applyCountGrammar(fraction[3], scaledAmount);
    return `${formatQuantity(scaledAmount)} ${rest}`;
  }

  return `${withScaledParens} (x${multiplier})`;
}

function RecipeCard({ recipe, color, index, selected, onOpen, onToggleSelect }) {
  return (
    <article
      className="recipe-card"
      style={{ animationDelay: `${120 + index * 90}ms` }}
      onClick={onOpen}
    >
      <span className="recipe-pin" style={{ backgroundColor: color }} />
      <div className="recipe-content">
        <h3>{recipe.title}</h3>
        <p>{recipe.subtitle}</p>
        <div className="recipe-meta-row">
          <Badge tone="neutral">{recipe.time}</Badge>
          <Badge tone={recipe.difficulty === "latwe" ? "olive" : "brick"}>
            {recipe.difficulty === "latwe" ? "latwe" : "srednie"}
          </Badge>
        </div>
      </div>

      <div className="recipe-actions">
        <button
          className={`mini-btn ${selected ? "active" : ""}`}
          onClick={(event) => {
            event.stopPropagation();
            onToggleSelect();
          }}
          type="button"
        >
          {selected ? "W liscie ✓" : "+ Lista"}
        </button>
      </div>
    </article>
  );
}

function RecipeDetails({ recipe, meal, portions, isSelected, onBack, onToggleSelect }) {
  return (
    <section className="details-shell">
      <button className="ghost-btn" type="button" onClick={onBack}>
        ← Powrot do listy
      </button>

      <div className="details-card">
        <p className="eyebrow">{meal.label}</p>
        <h2>{recipe.title}</h2>
        <p className="details-subtitle">{recipe.subtitle}</p>

        <div className="details-badges">
          <Badge tone="neutral">{recipe.time}</Badge>
          <Badge tone={recipe.difficulty === "latwe" ? "olive" : "brick"}>
            {recipe.difficulty === "latwe" ? "latwe" : "srednie"}
          </Badge>
        </div>

        <div className="details-block">
          <h3>Skladniki</h3>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{scaleIngredientText(ingredient, portions)}</li>
            ))}
          </ul>
        </div>

        <div className="details-block">
          <h3>Jak przygotowac</h3>
          <p>{recipe.instructions}</p>
        </div>

        <div className="details-safe" style={{ borderColor: meal.color }}>
          <h3>Dlaczego to dobre po operacji</h3>
          <p>{recipe.whySafe}</p>
        </div>

        <button className={`select-btn ${isSelected ? "selected" : ""}`} type="button" onClick={onToggleSelect}>
          {isSelected ? "Usun z listy zakupow" : "Dodaj do listy zakupow"}
        </button>
      </div>
    </section>
  );
}

export default function App() {
  const [mealKey, setMealKey] = useState("breakfast");
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);
  const [selectedRecipeIds, setSelectedRecipeIds] = useState([]);
  const [portions, setPortions] = useState(1);

  const shoppingRef = useRef(null);
  const recipesRef = useRef(null);

  const activeMeal = MEALS[mealKey];
  const activeRecipe = activeMeal.recipes.find((item) => item.id === selectedRecipeId) || null;
  const tip = useMemo(() => TIPS[Math.floor(Math.random() * TIPS.length)], []);

  const allRecipes = useMemo(
    () => Object.values(MEALS).flatMap((meal) => meal.recipes),
    []
  );

  const selectedRecipes = useMemo(
    () => allRecipes.filter((recipe) => selectedRecipeIds.includes(recipe.id)),
    [allRecipes, selectedRecipeIds]
  );

  const shoppingItems = useMemo(() => {
    const map = new Map();

    selectedRecipes.forEach((recipe) => {
      recipe.ingredients.forEach((ingredient) => {
        const key = normalizeIngredient(ingredient);
        if (!map.has(key)) {
          map.set(key, { label: ingredient, count: portions });
          return;
        }

        map.set(key, {
          ...map.get(key),
          count: map.get(key).count + portions,
        });
      });
    });

    return [...map.values()].sort((a, b) => a.label.localeCompare(b.label));
  }, [portions, selectedRecipes]);

  const toggleRecipeSelection = (recipeId) => {
    setSelectedRecipeIds((prev) => {
      if (prev.includes(recipeId)) {
        return prev.filter((id) => id !== recipeId);
      }
      return [...prev, recipeId];
    });
  };

  return (
    <main className="app-shell">
      <div className="bg-shape bg-olive" />
      <div className="bg-shape bg-brick" />

      <header className="top-nav">
        <p className="brand">Lagodna</p>
        <div className="top-links">
          <a href="#menu">Menu</a>
          <a href="#lista">Lista</a>
        </div>
      </header>

      <section className="hero" id="menu">
        <p className="eyebrow">Menu regeneracyjne</p>
        <h1>Ciepla kuchnia po operacji tarczycy</h1>
        <p className="hero-text">
          Delikatne dania z prostych skladnikow - miekkie, cieple i lagodne dla
          gardla w czasie powrotu do sil.
        </p>
      </section>

      <section className="tip-box">
        <strong>Wskazowka dnia:</strong> {tip}
      </section>

      <section className="portions-box">
        <p>Dla ilu osob gotujesz?</p>
        <div className="portions-actions" role="group" aria-label="Wybierz liczbe osob">
          {[1, 2, 3].map((value) => (
            <button
              key={value}
              type="button"
              className={`portion-btn ${portions === value ? "active" : ""}`}
              onClick={() => setPortions(value)}
            >
              {value} {value === 1 ? "osoba" : "osoby"}
            </button>
          ))}
        </div>
      </section>

      <section className="shopping-box" ref={shoppingRef} id="lista">
        <div className="shopping-head">
          <h2>Lista zakupow</h2>
          {selectedRecipeIds.length > 0 && (
            <button className="clear-btn" type="button" onClick={() => setSelectedRecipeIds([])}>
              Wyczysc
            </button>
          )}
        </div>

        {selectedRecipes.length === 0 ? (
          <p className="shopping-empty">Zaznacz dania w menu przyciskiem "+ Lista", a skladniki zbiora sie tutaj automatycznie.</p>
        ) : (
          <>
            <p className="shopping-subtitle">Wybrane dania: {selectedRecipes.map((recipe) => recipe.title).join(", ")}</p>
            <ul className="shopping-list">
              {shoppingItems.map((item) => (
                <li key={item.label}>
                  <span>{scaleIngredientText(item.label, item.count)}</span>
                  {item.count > 1 && <Badge tone="brick">x{item.count}</Badge>}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {activeRecipe ? (
        <RecipeDetails
          recipe={activeRecipe}
          meal={activeMeal}
          portions={portions}
          isSelected={selectedRecipeIds.includes(activeRecipe.id)}
          onBack={() => setSelectedRecipeId(null)}
          onToggleSelect={() => toggleRecipeSelection(activeRecipe.id)}
        />
      ) : (
        <>
          <section className="tabs" aria-label="Wybierz posilek">
            {Object.entries(MEALS).map(([key, meal]) => (
              <button
                key={key}
                type="button"
                className={`tab ${mealKey === key ? "active" : ""}`}
                onClick={() => setMealKey(key)}
                style={{ "--tab-color": meal.color }}
              >
                <span>{meal.icon}</span>
                {meal.label}
              </button>
            ))}
          </section>

          <section className="list-head">
            <h2>
              {activeMeal.label} ({activeMeal.recipes.length} przepisy)
            </h2>
            <span className="meal-dot" style={{ backgroundColor: activeMeal.color }} />
          </section>

          <section className="recipes-grid" ref={recipesRef}>
            {activeMeal.recipes.map((recipe, index) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                color={activeMeal.color}
                index={index}
                selected={selectedRecipeIds.includes(recipe.id)}
                onOpen={() => setSelectedRecipeId(recipe.id)}
                onToggleSelect={() => toggleRecipeSelection(recipe.id)}
              />
            ))}
          </section>
        </>
      )}

      <nav className="mobile-quickbar" aria-label="Szybkie akcje mobilne">
        <button
          type="button"
          onClick={() => shoppingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          Lista
        </button>
        <button
          type="button"
          onClick={() => recipesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
        >
          Przepisy
        </button>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Gora
        </button>
      </nav>

      <footer className="disclaimer">
        <p>Uwaga: To wsparcie kulinarne, a nie porada medyczna.</p>
        <p>Przy nasileniu bolu, dusznosci lub problemach z przelykaniem od razu skontaktuj sie z lekarzem.</p>
      </footer>
    </main>
  );
}