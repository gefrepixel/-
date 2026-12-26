const SUPABASE_URL = "https://oggsqhvxifhmekzvoozc.supabase.co";
const SUPABASE_KEY = "sb_publishable_Iv8o7y6NbAH8nColNxj9Xw_2TGqLavD";
const DEFAULT_CATEGORIES = ["All", "Tech", "Psychology", "History", "Business"];
let sbClient=null;
const state={categories:[...DEFAULT_CATEGORIES]};
let currentUser = null;
let isAdminUser = false, canEditLessons=false, authRevision=0;
let authModalMode = "login"; // "login" | "register"
const appShell = document.querySelector(".app-shell");
const brandHomeLink = document.getElementById("brandHomeLink");
const streamView = document.getElementById("streamView");
const savedView = document.getElementById("savedView");
const savedList = document.getElementById("savedList");
const subjectName = document.getElementById("subjectName");
const savedSearchInput = document.getElementById("savedSearchInput");
const savedFilterLabel = document.getElementById("savedFilterLabel");
const categoryBar = document.getElementById("categoryBar");
const addCategoryBtn = document.getElementById("addCategoryBtn");
const viewToggle = document.getElementById("viewToggle");
const contentsBtn = document.getElementById("contentsBtn");
const bottomActionBtn = document.getElementById("bottomActionBtn");
const shareToast = document.getElementById("shareToast");

/* ვიდეოს შენახვის მოდალის DOM ელემენტები */
const saveVideoModal = document.getElementById("saveVideoModal");
const saveModalTitle = document.getElementById("saveModalTitle");
const closeSaveModalBtn = document.getElementById("closeSaveModalBtn");
const cancelSaveModalBtn = document.getElementById("cancelSaveModalBtn");
const saveVideoForm = document.getElementById("saveVideoForm");
const saveModalVideoPreview = document.getElementById("saveModalVideoPreview");
const saveModalNoteInput = document.getElementById("saveModalNoteInput");
const unsaveFromModalBtn = document.getElementById("unsaveFromModalBtn");
const confirmSaveVideoBtn = document.getElementById("confirmSaveVideoBtn");

/* ავტორიზაციისა და ადმინის DOM ელემენტები */
const authMenuBtn = document.getElementById("authMenuBtn");
const authModal = document.getElementById("authModal");
const closeAuthModalBtn = document.getElementById("closeAuthModalBtn");
const cancelAuthModalBtn = document.getElementById("cancelAuthModalBtn");
const closeAccountDoneBtn = document.getElementById("closeAccountDoneBtn");
const authGuestSection = document.getElementById("authGuestSection");
const authUserSection = document.getElementById("authUserSection");
const authTabLogin = document.getElementById("authTabLogin");
const authTabRegister = document.getElementById("authTabRegister");
const authForm = document.getElementById("authForm");
const authEmailInput = document.getElementById("authEmailInput");
const authPasswordLabel = document.getElementById("authPasswordLabel");
const authPasswordInput = document.getElementById("authPasswordInput");
const authErrorText = document.getElementById("authErrorText");
const authSuccessText = document.getElementById("authSuccessText");
const authSubmitBtn = document.getElementById("authSubmitBtn");
const authUserRoleBadge = document.getElementById("authUserRoleBadge");
const authUserEmail = document.getElementById("authUserEmail");
const adminCategoryManager = document.getElementById("adminCategoryManager");
const adminCategoryList = document.getElementById("adminCategoryList");
const logoutBtn = document.getElementById("logoutBtn");
/* ავტორიზაცია და ადმინის როლის შემოწმება Supabase-ის მეშვეობით */
async function resolveUserRole(user) {
  if (!user) return 'user';

  if (user.app_metadata && user.app_metadata.role === "admin") {
    return 'admin';
  }

  if (sbClient) {
    try {
      const { data, error } = await sbClient
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();
      if (!error && data && ["teacher","admin"].includes(data.role)) {
        return data.role;
      }
    } catch {
      // ignore if profiles table is not accessible
    }
  }

  return user.app_metadata?.role==='teacher'?'teacher':'user';
}

function updateRoleUI() {
  if (isAdminUser) {
    authMenuBtn.textContent = "👑 Admin";
    authMenuBtn.classList.add("is-admin");
    addCategoryBtn.classList.remove("hidden");
  } else if (currentUser) {
    const shortName = currentUser.email ? currentUser.email.split("@")[0] : "User";
    authMenuBtn.textContent = `👤 ${shortName}`;
    authMenuBtn.classList.remove("is-admin");
    addCategoryBtn.classList.add("hidden");
  } else {
    authMenuBtn.textContent = "🔒 შესვლა";
    authMenuBtn.classList.remove("is-admin");
    addCategoryBtn.classList.add("hidden");
  }

  window.feed?.refresh();
}

async function applyAuthSession(session) {
  const revision=++authRevision;
  const nextUser=session?.user||null;
  const sameAccount=!!nextUser&&nextUser.id===currentUser?.id;
  currentUser=nextUser;
  // SIGNED_IN can repeat on mobile focus / return from a file picker.
  // Do not temporarily clear the role of an unchanged account while revalidating.
  // Different accounts and sign-out are cleared immediately; RLS still guards every write.
  if(!sameAccount){isAdminUser=false;canEditLessons=false;updateRoleUI();}
  const role=await resolveUserRole(currentUser);
  if(revision!==authRevision)return;
  isAdminUser=role==='admin';
  canEditLessons=isAdminUser||role==='teacher';
  updateRoleUI();
  await syncSubjects();
}

function setAuthModalMode(mode) {
  authModalMode = mode;
  authPasswordInput.autocomplete = mode==='register'?'new-password':'current-password';
  authTabLogin.classList.toggle("active", mode === "login");
  authTabRegister.classList.toggle("active", mode === "register");

  authErrorText.classList.add("hidden");
  authSuccessText.classList.add("hidden");

  if (mode === "register") {
    authPasswordLabel.textContent = "პაროლი (მინ. 6 სიმბოლო)";
    authSubmitBtn.textContent = "რეგისტრაცია";
  } else {
    authPasswordLabel.textContent = "პაროლი";
    authSubmitBtn.textContent = "შესვლა";
  }
}

function renderAdminCategoryManager() {
  if (!isAdminUser) {
    adminCategoryManager.classList.add("hidden");
    return;
  }

  adminCategoryManager.classList.remove("hidden");
  adminCategoryList.innerHTML = "";

  state.categories
    .filter((cat) => cat !== "All")
    .forEach((cat) => {
      const chip = document.createElement("span");
      chip.className = "admin-cat-chip";
      chip.innerHTML = `<span>${String(cat).replaceAll("&","&amp;").replaceAll("<","&lt;")}</span>`;

      if (!DEFAULT_CATEGORIES.includes(cat)) {
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "admin-cat-del";
        delBtn.textContent = "✕";
        delBtn.title = "კატეგორიის წაშლა";
        delBtn.addEventListener("click", async () => {
          await deleteCategoryAsAdmin(cat);
        });
        chip.appendChild(delBtn);
      }

      adminCategoryList.appendChild(chip);
    });
}

function openAuthModal() {
  authErrorText.classList.add("hidden");
  authSuccessText.classList.add("hidden");

  if (currentUser) {
    authGuestSection.classList.add("hidden");
    authUserSection.classList.remove("hidden");
    authUserEmail.textContent = currentUser.email || "";
    authUserRoleBadge.textContent = isAdminUser ? "👑 ადმინისტრატორი" : canEditLessons ? "მასწავლებელი" : "👤 მომხმარებელი";
    renderAdminCategoryManager();
  } else {
    authUserSection.classList.add("hidden");
    authGuestSection.classList.remove("hidden");
    setAuthModalMode("login");
  }

  authModal.classList.remove("hidden");
}

function closeAuthModal() {
  authModal.classList.add("hidden");
  authForm.reset();
  authErrorText.classList.add("hidden");
  authSuccessText.classList.add("hidden");
}

async function fetchRemoteCategories() {
  if (!sbClient) return [];
  try {
    const { data, error } = await sbClient
      .from("categories")
      .select("name")
      .order("created_at", { ascending: true });
    if (error || !Array.isArray(data)) return [];
    return data.map((row) => row.name).filter(Boolean);
  } catch {
    return [];
  }
}

/* ავტორიზაციის მოვლენები */
authMenuBtn.addEventListener("click", openAuthModal);
closeAuthModalBtn.addEventListener("click", closeAuthModal);
cancelAuthModalBtn.addEventListener("click", closeAuthModal);
closeAccountDoneBtn.addEventListener("click", closeAuthModal);

authModal.addEventListener("click", (e) => {
  if (e.target === authModal) {
    closeAuthModal();
  }
});

authTabLogin.addEventListener("click", () => setAuthModalMode("login"));
authTabRegister.addEventListener("click", () => setAuthModalMode("register"));

authForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  authErrorText.classList.add("hidden");
  authSuccessText.classList.add("hidden");

  if (!sbClient) {
    authErrorText.textContent = "Supabase კავშირი ვერ მოიძებნა.";
    authErrorText.classList.remove("hidden");
    return;
  }

  const email = authEmailInput.value.trim();
  const password = authPasswordInput.value;

  if (!email || !password) {
    authErrorText.textContent = "შეავსე ელ-ფოსტა და პაროლი.";
    authErrorText.classList.remove("hidden");
    return;
  }

  authSubmitBtn.disabled = true;
  const originalLabel = authSubmitBtn.textContent;
  authSubmitBtn.textContent = "მოიცადე...";

  try {
    if (authModalMode === "register") {
      const { data, error } = await sbClient.auth.signUp({ email, password });
      if (error) throw error;

      if (data && data.session) {
        await applyAuthSession(data.session);
        closeAuthModal();
      } else {
        authSuccessText.textContent =
          "შეამოწმე ელფოსტა და დაადასტურე რეგისტრაცია. თუ ანგარიში უკვე გაქვს, აირჩიე „შესვლა“.";
        authSuccessText.classList.remove("hidden");
      }
    } else {
      const { data, error } = await sbClient.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;

      await applyAuthSession(data.session);
      closeAuthModal();
    }
  } catch (err) {
    const messages={
      invalid_credentials:'ელფოსტა ან პაროლი არასწორია.',
      email_not_confirmed:'ჯერ დაადასტურე ელფოსტა მიღებული ბმულით.',
      over_email_send_rate_limit:'წერილების გაგზავნის ლიმიტი ამოიწურა. სცადე მოგვიანებით.',
      over_request_rate_limit:'ძალიან ბევრი მცდელობაა. სცადე მოგვიანებით.',
      weak_password:'აირჩიე უფრო ძლიერი პაროლი.'
    };
    authErrorText.textContent = messages[err.code] || (/egress_quota/i.test(err.message)?'Supabase-ის ტრაფიკის ლიმიტი ამოიწურა.':err.message || 'ავტორიზაცია ვერ მოხერხდა.');
    authErrorText.classList.remove("hidden");
  } finally {
    authSubmitBtn.disabled = false;
    authSubmitBtn.textContent = originalLabel;
  }
});

logoutBtn.addEventListener("click", async () => {
  if (sbClient) {
    await sbClient.auth.signOut();
  }
  await applyAuthSession(null);
  closeAuthModal();
});
function isAnyModalOpen(){
 return !authModal.classList.contains('hidden')||!saveVideoModal.classList.contains('hidden');
}
async function syncSubjects(){
 const names=await fetchRemoteCategories();
 state.categories=[...new Set([...DEFAULT_CATEGORIES,...names])];
 window.feed?.refresh();
}
async function deleteCategoryAsAdmin(name){
 if(!sbClient||!isAdminUser||DEFAULT_CATEGORIES.includes(name))return;
 if(!confirm('წაიშალოს კატეგორია „'+name+'“ Supabase-დან?'))return;
 const {error}=await sbClient.from('categories').delete().eq('name',name);
 if(error)return alert(error.message);
 await syncSubjects();renderAdminCategoryManager();
}
addCategoryBtn.onclick=async()=>{
 if(!sbClient||!isAdminUser)return;
 const name=prompt('ახალი კატეგორიის სახელი')?.trim();
 if(!name||state.categories.includes(name))return;
 const {error}=await sbClient.from('categories').insert({name});
 if(error)return alert(error.message);
 await syncSubjects();
};
async function connectAccount(){
 if(!window.supabase||sbClient)return;
 sbClient=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
 sbClient.auth.onAuthStateChange((event,session)=>{
  if(event!=='TOKEN_REFRESHED')setTimeout(()=>applyAuthSession(session),0);
 });
}
if(location.protocol==='https:'&&'serviceWorker' in navigator)
 navigator.serviceWorker.register('./sw.js').catch(()=>{});
