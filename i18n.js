/**
 * Flashcard Fight - Language layer (English / 한국어)  [Merge 261125, Jaemin]
 *
 * - First visit: a language picker appears before anything else.
 * - The choice is saved in localStorage ("flashcard-fight-lang-v1").
 * - Switching language later (🌐 button) saves the choice and reloads the page.
 *   All battle progress is already saved, so nothing is lost (the session-only
 *   missed-card queue is cleared, same as any refresh - see AC-16).
 * - app.js is NOT edited for this: in Korean mode, a MutationObserver translates
 *   the interface text that app.js writes. User content (card questions, answers,
 *   folder names) is never translated.
 * - adventure.js reads window.FF_I18N.lang and has its own Korean text.
 */
(function () {
  "use strict";

  const LANG_KEY = "flashcard-fight-lang-v1";
  const LANGS = ["en", "ko"];
  let saved = null;
  try { saved = localStorage.getItem(LANG_KEY); } catch (_) {}
  const chosen = LANGS.includes(saved) ? saved : null;
  const lang = chosen || "en";

  window.FF_I18N = {
    lang,
    chosen: Boolean(chosen),
    t: (en, ko) => (lang === "ko" ? ko : en),
    setLang(next) {
      if (!LANGS.includes(next)) return;
      try { localStorage.setItem(LANG_KEY, next); } catch (_) {}
      location.reload();
    }
  };
  document.documentElement.lang = lang;

  /* ---------------- English -> Korean dictionary (exact text, trimmed) ---------------- */
  const EXACT = {
    // header / toolbar
    "☀️ Light": "☀️ 라이트",
    "🌙 Dark": "🌙 다크",
    "My Cards": "내 카드",
    "＋ Import JSON": "＋ JSON 가져오기",
    // cards menu
    "Card order": "카드 순서",
    "Shuffled cycle": "섞어서 한 바퀴",
    "Ordered": "순서대로",
    "My Flashcards": "내 플래시카드",
    "Create and organize cards by subject folder.": "과목 폴더별로 카드를 만들고 정리하세요.",
    "Subject folder": "과목 폴더",
    "New folder": "새 폴더",
    "Rename folder": "폴더 이름 변경",
    "Folder name": "폴더 이름",
    "New folder name": "새 폴더 이름",
    "Create folder": "폴더 만들기",
    "Save name": "이름 저장",
    "Cancel": "취소",
    "Add a card": "카드 추가",
    "Edit card": "카드 수정",
    "Question": "질문",
    "Answer": "정답",
    "Add card": "카드 추가",
    "Save changes": "변경 저장",
    "Cancel edit": "수정 취소",
    "Cards in this folder": "이 폴더의 카드",
    "Edit": "수정",
    "Delete": "삭제",
    "This folder is empty. Add a card above.": "폴더가 비어 있어요. 위에서 카드를 추가하세요.",
    "Enter a folder name.": "폴더 이름을 입력하세요.",
    "A folder with that name already exists.": "같은 이름의 폴더가 이미 있어요.",
    "Enter both a question and an answer.": "질문과 정답을 모두 입력하세요.",
    "Card updated.": "카드를 수정했어요.",
    "Card added.": "카드를 추가했어요.",
    "Card deleted for this session, but browser storage is unavailable.": "이번 세션에서만 삭제됐어요. 브라우저 저장소를 쓸 수 없어요.",
    "Folder selected for this session, but browser storage is unavailable.": "이번 세션에서만 선택됐어요. 브라우저 저장소를 쓸 수 없어요.",
    "Folder updated for this session, but browser storage is unavailable.": "이번 세션에서만 바뀌었어요. 브라우저 저장소를 쓸 수 없어요.",
    "Card updated for this session, but browser storage is unavailable.": "이번 세션에서만 바뀌었어요. 브라우저 저장소를 쓸 수 없어요.",
    // battle
    "Type the answer to attack": "정답을 입력해 공격하세요",
    "Loading question...": "문제 불러오는 중...",
    "Reveal answer": "정답 보기",
    "Show question": "문제 보기",
    "⚔️ Attack": "⚔️ 공격",
    "← Previous": "← 이전",
    "Next →": "다음 →",
    "No cards in this folder": "이 폴더에 카드가 없어요",
    "Add a flashcard below to battle in this folder.": "'내 카드'에서 카드를 추가하면 이 폴더로 전투할 수 있어요.",
    "Answer revealed. Combo reset; no damage dealt.": "정답을 공개했어요. 콤보 초기화, 데미지 없음.",
    "This card is locked until you answer another card. Use Next to keep fighting.": "다른 카드를 맞힐 때까지 이 카드는 잠겨요. '다음'을 눌러 계속 싸우세요.",
    "Skipped to next card. Combo reset; no damage dealt.": "다음 카드로 넘겼어요. 콤보 초기화, 데미지 없음.",
    "Moved to previous card. Combo reset; no damage dealt.": "이전 카드로 돌아갔어요. 콤보 초기화, 데미지 없음.",
    // bosses
    "Inferno Drake": "인페르노 드레이크",
    "Jade Wyrm": "비취 웜",
    "Dusk Colossus": "황혼의 거상",
    // shop
    "Skin Shop ·": "스킨 상점 ·",
    "Free": "무료",
    "Select": "선택",
    "Selected": "선택됨",
    "Buy": "구매",
    "Arcade": "아케이드",
    "Notebook": "노트",
    "Cosmic": "코스믹",
    "Metallic Silver": "메탈릭 실버",
    "Metallic Gold": "메탈릭 골드",
    "Study question": "공부 질문",
    "Others": "기타",
    "Reset boss level": "보스 레벨 초기화",
    "Character Outfits": "캐릭터 의상",
    "Novice Scholar": "초보 학자",
    "Pixel Mage": "픽셀 마법사",
    "Dragon Slayer": "드래곤 슬레이어",
    "Cyber Hero": "사이버 히어로",
    "Wait for the current attack to finish.": "지금 공격이 끝날 때까지 기다려 주세요.",
    "Not enough Rubies yet.": "루비가 부족해요.",
    "Boss level reset to Level 1.": "보스 레벨을 1로 초기화했어요.",
    // import
    "Import flashcards": "플래시카드 가져오기",
    "JSON file": "JSON 파일",
    "Save cards to": "저장할 폴더",
    "Import cards": "카드 가져오기",
    "Create a new folder": "새 폴더 만들기",
    "Copy generation prompt": "생성 프롬프트 복사",
    "Choose a JSON file to import.": "가져올 JSON 파일을 고르세요.",
    "Enter a name for the new folder.": "새 폴더 이름을 입력하세요.",
    "The selected file does not contain valid JSON.": "선택한 파일이 올바른 JSON이 아니에요.",
    "The JSON file must contain a top-level array of flashcards.": "JSON 파일은 플래시카드 배열이어야 해요.",
    "Choose an existing folder or create a new one.": "기존 폴더를 고르거나 새로 만드세요.",
    "Generation prompt copied to the clipboard.": "생성 프롬프트를 클립보드에 복사했어요.",
    "Could not copy the prompt. Check clipboard permissions and try again.": "프롬프트를 복사하지 못했어요. 클립보드 권한을 확인하고 다시 해 보세요."
  };

  const SKINS = { arcade: "아케이드", notebook: "노트", cosmic: "코스믹", silver: "실버", gold: "골드" };
  const typoKo = (s) => s.replace(/ \(Typo accepted - correct spelling: (.+)\)$/, " (오타 허용 - 맞는 철자: $1)");

  // Full-text patterns. Each returns the Korean text or null.
  const PATTERNS = [
    [/^Card (\d+) \/ (\d+)( · Missed earlier)?$/, (m) => `카드 ${m[1]} / ${m[2]}${m[3] ? " · 아까 틀린 카드" : ""}`],
    [/^Level (\d+)$/, (m) => `레벨 ${m[1]}`],
    [/^Lvl (\d+)$/, (m) => `Lv ${m[1]}`],
    [/^🔥 (\d+) Streak$/, (m) => `🔥 ${m[1]} 연속`],
    [/^🔥 (\d+)x COMBO! \(\+(\d+) Dmg\)$/, (m) => `🔥 ${m[1]} 콤보! (+${m[2]} 데미지)`],
    [/^-(\d+) CRIT!$/, (m) => `-${m[1]} 크리티컬!`],
    [/^Answer: ([\s\S]*)$/, (m) => `정답: ${m[1]}`],
    [/^(\d+) cards?$/, (m) => `카드 ${m[1]}장`],
    [/^💥 CRITICAL HIT! Boss defeated!([\s\S]*)$/, (m) => `💥 크리티컬! 보스 처치!${typoKo(m[1])}`],
    [/^🎉 Level (\d+) Boss Spawns! Max HP is now (\d+)\.$/, (m) => `🎉 레벨 ${m[1]} 보스 등장! 최대 HP ${m[2]}.`],
    [/^🔥 COMBO x(\d+)! Scaled damage: (\d+) HP dealt \(\+(\d+)\)!([\s\S]*)$/, (m) => `🔥 ${m[1]} 콤보! ${m[2]} 데미지 (+${m[3]})!${typoKo(m[4])}`],
    [/^💥 Direct Hit! Boss took (\d+) damage!([\s\S]*)$/, (m) => `💥 명중! 보스에게 ${m[1]} 데미지!${typoKo(m[2])}`],
    [/^❌ Miss! Correct answer: ([\s\S]*)\. Streak reset to 0\. Boss took 0 damage\. Press Next to continue\.$/, (m) => `❌ 오답! 정답: ${m[1]}. 연속 기록 0, 데미지 없음. '다음'을 눌러 계속하세요.`],
    [/^❌ Miss! Correct answer: ([\s\S]*)\. Streak reset to 0\. Boss took 0 damage\.$/, (m) => `❌ 오답! 정답: ${m[1]}. 연속 기록 0, 데미지 없음.`],
    [/^Deleted “([\s\S]*)”\.$/, (m) => `“${m[1]}” 카드를 삭제했어요.`],
    [/^Selected “([\s\S]*)”\.$/, (m) => `“${m[1]}” 폴더를 선택했어요.`],
    [/^Folder renamed to “([\s\S]*)”\.$/, (m) => `폴더 이름을 “${m[1]}”(으)로 바꿨어요.`],
    [/^Created “([\s\S]*)”\.$/, (m) => `“${m[1]}” 폴더를 만들었어요.`],
    [/^Imported (\d+) cards?\. Skipped (\d+) invalid entr(?:y|ies) and (\d+) duplicates?\.([\s\S]*)$/, (m) => {
      let rest = m[4]
        .replace(" No folder was created.", " 폴더는 만들지 않았어요.")
        .replace(" Imported for this session only; browser storage is unavailable.", " 이번 세션에서만 가져왔어요. 브라우저 저장소를 쓸 수 없어요.");
      return `카드 ${m[1]}장을 가져왔어요. 잘못된 항목 ${m[2]}개, 중복 ${m[3]}개는 건너뛰었어요.${rest}`;
    }],
    [/^([\s\S]+) equipped\.$/, (m) => `${EXACT[m[1]] || m[1]} 장착 완료.`],
    [/^(arcade|notebook|cosmic|silver|gold) selected\.$/, (m) => `${SKINS[m[1]]} 스킨 선택 완료.`]
  ];

  const ATTR = {
    "Type your answer here...": "정답을 입력하세요...",
    "Several accepted answers? Separate with |  e.g. color|colour": "정답이 여러 개면 | 로 구분 (예: color|colour)",
    "Switch to light study theme": "라이트 테마로 바꾸기",
    "Switch to dark arcade theme": "다크 테마로 바꾸기",
    "Go to previous card": "이전 카드로",
    "Skip to next card": "다음 카드로 넘기기",
    "Open skin shop": "스킨 상점 열기",
    "Close import menu": "가져오기 닫기",
    "Ruby balance": "루비 잔액",
    "Rubies": "루비"
  };

  function translateText(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    let out = EXACT[trimmed];
    if (out === undefined) {
      for (const [re, fn] of PATTERNS) {
        const m = trimmed.match(re);
        if (m) { out = fn(m); break; }
      }
    }
    if (out === undefined || out === null || out === trimmed) return null;
    const lead = raw.match(/^\s*/)[0], tail = raw.match(/\s*$/)[0];
    return lead + out + tail;
  }

  // Never translate user content or the already-localized adventure layer.
  const SKIP = "#card-question, .managed-card-question, select#active-folder-select, select#import-folder-select, .adv-dlg-layer, #adventure-dialog, .ff-lang-picker, textarea, script, style";
  function skipped(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    return !el || Boolean(el.closest(SKIP));
  }
  function translateNode(node) {
    if (node.nodeType === 3) {
      if (skipped(node)) return;
      const next = translateText(node.nodeValue);
      if (next !== null) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== 1 || skipped(node)) return;
    translateAttrs(node);
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeType === 1) { if (!skipped(n)) translateAttrs(n); }
      else if (!skipped(n)) { const next = translateText(n.nodeValue); if (next !== null) n.nodeValue = next; }
    }
  }
  function translateAttrs(el) {
    ["placeholder", "aria-label", "title"].forEach((a) => {
      const v = el.getAttribute(a);
      if (!v) return;
      let out = ATTR[v];
      if (!out) {
        const m = v.match(/^(Edit|Delete) card: ([\s\S]*)$/);
        if (m) out = `${m[1] === "Edit" ? "카드 수정" : "카드 삭제"}: ${m[2]}`;
      }
      if (out && out !== v) el.setAttribute(a, out);
    });
  }

  /* ---------------- 🌐 header button ---------------- */
  const headerStats = document.querySelector(".header-stats");
  if (headerStats) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn ff-lang-btn";
    b.textContent = lang === "ko" ? "🌐 EN" : "🌐 KO";
    b.setAttribute("aria-label", lang === "ko" ? "Switch to English" : "한국어로 바꾸기");
    b.addEventListener("click", () => window.FF_I18N.setLang(lang === "ko" ? "en" : "ko"));
    headerStats.appendChild(b);
  }

  /* ---------------- Korean mode: translate now and on every change ---------------- */
  if (lang === "ko") {
    document.title = "Flashcard Fight - 배틀 아레나";
    const root = document.getElementById("game-app") || document.body;
    translateNode(root);
    new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === "characterData") translateNode(r.target);
        else if (r.type === "attributes") { if (!skipped(r.target)) translateAttrs(r.target); }
        else r.addedNodes.forEach(translateNode);
      }
    }).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title"] });
    // dialogs and ruby drops can live outside #game-app
    if (root !== document.body) {
      new MutationObserver((records) => records.forEach((r) => r.addedNodes.forEach((n) => { if (n.nodeType === 1 && !root.contains(n)) translateNode(n); })))
        .observe(document.body, { childList: true });
    }
  }

  /* ---------------- First visit: language picker ---------------- */
  if (!chosen) {
    const picker = document.createElement("div");
    picker.className = "ff-lang-picker";
    picker.setAttribute("role", "dialog");
    picker.setAttribute("aria-modal", "true");
    picker.setAttribute("aria-label", "Choose language / 언어 선택");
    picker.innerHTML = `
      <div class="ff-lang-box">
        <div class="ff-lang-title">⚔️ Flashcard Fight</div>
        <p>Choose your language<br>언어를 선택하세요</p>
        <div class="ff-lang-options">
          <button type="button" class="btn btn-attack" data-lang="ko">한국어</button>
          <button type="button" class="btn btn-attack" data-lang="en">English</button>
        </div>
        <p class="ff-lang-note">You can change it later with 🌐 · 나중에 🌐 버튼으로 바꿀 수 있어요</p>
      </div>`;
    document.body.appendChild(picker);
    picker.querySelectorAll("[data-lang]").forEach((btn) => btn.addEventListener("click", () => window.FF_I18N.setLang(btn.dataset.lang)));
    setTimeout(() => picker.querySelector("[data-lang]").focus(), 0);
  }
})();
