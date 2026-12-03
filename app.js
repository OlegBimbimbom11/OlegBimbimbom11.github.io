import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://unouraogdkxhsmiwmtsd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_L2Lx3cQtzsmtSLSOMvJKtQ_zF2JbJSM";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Элементы интерфейса
const authSection = document.getElementById("auth-section");
const appSection = document.getElementById("app-section");
const userEmailSpan = document.getElementById("user-email");
const itemsList = document.getElementById("items-list");

// 1. Вход и регистрация по Email + Пароль
document.getElementById("btn-signup").onclick = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) alert("Ошибка регистрации: " + error.message);
  else alert("Регистрация успешна! Теперь нажмите \"Войти по Email\".");
};

document.getElementById("btn-login").onclick = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) alert("Ошибка входа: " + error.message);
};

// 2. Вход через GitHub и Google
document.getElementById("btn-github").onclick = async () => {
  await supabase.auth.signInWithOAuth({
    provider: "github",
    options: { redirectTo: "https://Olegbimbimbom11.github.io/" }
  });
};

document.getElementById("btn-google").onclick = async () => {
  await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: "https://Olegbimbimbom11.github.io/" }
  });
};

// 3. Выход из аккаунта
document.getElementById("btn-logout").onclick = async () => {
  await supabase.auth.signOut();
};

// 4. Отслеживание состояния авторизации
supabase.auth.onAuthStateChange((event, session) => {
  if (session) {
    authSection.classList.add("hidden");
    appSection.classList.remove("hidden");
    userEmailSpan.textContent = session.user.email;
    loadItems(); // Загружаем данные после входа
  } else {
    authSection.classList.remove("hidden");
    appSection.classList.add("hidden");
  }
});

// 5. Добавление записи в таблицу 'items'
document.getElementById("btn-add").onclick = async () => {
  const title = document.getElementById("item-title").value;
  const description = document.getElementById("item-desc").value;

  if (!title) return alert("Введите название!");

  const { error } = await supabase
    .from("items")
    .insert([{ title, description }]);

  if (error) {
    alert("Ошибка сохранения: " + error.message);
  } else {
    document.getElementById("item-title").value = "";
    document.getElementById("item-desc").value = "";
    loadItems(); // Обновляем список на экране
  }
};

// 6. Чтение и вывод списка данных из таблицы 'items'
async function loadItems() {
  const { data, error } = await supabase
    .from("items")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    console.error("Ошибка загрузки:", error);
    return;
  }

  itemsList.innerHTML = "";
  data.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${item.title}</strong> — ${item.description || ""}`;
    itemsList.appendChild(li);
  });
}
