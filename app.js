/* ============================================================
   AnchoText — Application Logic
   Vanilla ES6. 100% offline. No dependencies.
   ============================================================ */

/* ============================================================
   SECTION 0: i18n — UI Localization
   ============================================================ */
const I18N = {
  en: {
    library: "Library", read: "Read", quiz: "Quiz", settings: "Settings", list: "List",
    no_texts: "No texts yet. Tap + to add your first text.",
    lookup: "Look up", share: "Share", copy: "Copy", add_to_study: "Add to study list",
    due_now: "Due now", total_cards: "Total cards", all: "All",
    show_answer: "Show answer", again: "Again", hard: "Difficult", good: "Good", easy: "Easy",
    no_cards: "No cards yet. Add words from the reader by tapping them.",
    all_caught_up: "All caught up! No cards due right now.",
    deck: "Deck", card_faces: "Card faces", front: "Front", back: "Back",
    target_word: "Target word", translation: "Translation",
    usage_example: "Usage example", sentence_translation: "Sentence translation",
    deck_source: "Deck source", all_texts: "All texts",
    appearance: "Appearance", theme: "Theme", accent: "Accent color",
    typography: "Typography", font_size: "Font size", font_family: "Font family",
    line_spacing: "Line spacing", para_spacing: "Paragraph spacing", text_align: "Text alignment",
    left: "Left", justify: "Justify", center: "Center",
    reader: "Reader", show_translation: "Show line-by-line translation",
    show_transcription: "Show transcription in dictionary", highlight_vocab: "Highlight vocabulary words",
    interface_language: "Interface language",
    data_backup: "Data & Backup", storage_status: "Storage status",
    export_data: "Export all data", import_backup: "Import backup",
    local_backups: "Local Backups", no_backups: "No backups yet.",
    tts_management: "Text-to-Speech", tts_engine: "Preferred TTS voice",
    tts_missing: "No voice available for this language",
    tts_open_settings: "Open system TTS settings",
    restore: "Restore", export_json: "Export JSON", import_json: "Import JSON",
    done: "Done", cancel: "Cancel", save: "Save", next: "Next", back: "Back",
    add_text: "Add Text", load_json: "Load prepared JSON", create_step: "Create step by step",
    already_in_srs: "Already in SRS deck", add_to_srs: "Add to SRS",
    enter_translation: "Enter translation...", not_in_dict: "Not in the text dictionary. You can add a translation:",
    text_saved: "Text saved!", added_to_srs: "Added to SRS deck",
    delete_text: "Delete this text?", text_deleted: "Text deleted",
    export_done: "Backup exported", import_done: "Backup imported successfully",
    restore_confirm: "Restore this backup? Current data will be replaced.",
    no_voice: "No voice installed for this language. Install a language pack in system settings.",
    demo_title: "Demo: English Basics", app_title: "AnchoText"
  },
  ru: {
    library: "Библиотека", read: "Чтение", quiz: "Карточки", settings: "Настройки", list: "Список",
    no_texts: "Пока нет текстов. Нажмите +, чтобы добавить первый.",
    lookup: "Перевод", share: "Поделиться", copy: "Копировать", add_to_study: "В список изучения",
    due_now: "К повторению", total_cards: "Всего карточек", all: "Все",
    show_answer: "Показать ответ", again: "Снова", hard: "Сложно", good: "Хорошо", easy: "Легко",
    no_cards: "Пока нет карточек. Добавляйте слова из режима чтения.",
    all_caught_up: "Всё повторено! Нет карточек к повторению.",
    deck: "Колода", card_faces: "Поля карточки", front: "Лицо", back: "Обратная сторона",
    target_word: "Слово", translation: "Перевод",
    usage_example: "Пример из текста", sentence_translation: "Перевод предложения",
    deck_source: "Источник колоды", all_texts: "Все тексты",
    appearance: "Внешний вид", theme: "Тема", accent: "Акцентный цвет",
    typography: "Типографика", font_size: "Размер шрифта", font_family: "Шрифт",
    line_spacing: "Межстрочный интервал", para_spacing: "Отступ между абзацами", text_align: "Выравнивание",
    left: "По левому", justify: "По ширине", center: "По центру",
    reader: "Чтение", show_translation: "Показывать перевод строк",
    show_transcription: "Показывать транскрипцию", highlight_vocab: "Подсвечивать изученные слова",
    interface_language: "Язык интерфейса",
    data_backup: "Данные и резервные копии", storage_status: "Статус хранилища",
    export_data: "Экспорт всех данных", import_backup: "Импорт резервной копии",
    local_backups: "Локальные копии", no_backups: "Резервных копий пока нет.",
    tts_management: "Синтез речи", tts_engine: "Предпочитаемый голос",
    tts_missing: "Нет голоса для этого языка",
    tts_open_settings: "Открыть настройки TTS",
    restore: "Восстановить", export_json: "Экспорт JSON", import_json: "Импорт JSON",
    done: "Готово", cancel: "Отмена", save: "Сохранить", next: "Далее", back: "Назад",
    add_text: "Добавить текст", load_json: "Загрузить готовый JSON", create_step: "Создать пошагово",
    already_in_srs: "Уже в колоде", add_to_srs: "В колоду",
    enter_translation: "Введите перевод...", not_in_dict: "Нет в словаре текста. Можно добавить перевод:",
    text_saved: "Текст сохранён!", added_to_srs: "Добавлено в колоду",
    delete_text: "Удалить этот текст?", text_deleted: "Текст удалён",
    export_done: "Копия экспортирована", import_done: "Копия импортирована",
    restore_confirm: "Восстановить копию? Текущие данные будут заменены.",
    no_voice: "Нет установленного голоса для этого языка. Установите языковой пакет в настройках системы.",
    demo_title: "Демо: Английский базовый", app_title: "AnchoText"
  },
  es: {
    library: "Biblioteca", read: "Leer", quiz: "Tarjetas", settings: "Ajustes", list: "Lista",
    no_texts: "Aún no hay textos. Pulsa + para añadir el primero.",
    lookup: "Buscar", share: "Compartir", copy: "Copiar", add_to_study: "Añadir a estudio",
    due_now: "Para repasar", total_cards: "Total tarjetas", all: "Todas",
    show_answer: "Mostrar respuesta", again: "Otra vez", hard: "Difícil", good: "Bien", easy: "Fácil",
    no_cards: "Aún no hay tarjetas. Añade palabras desde el lector.",
    all_caught_up: "¡Todo repasado! No hay tarjetas pendientes.",
    deck: "Mazo", card_faces: "Caras de tarjeta", front: "Frente", back: "Reverso",
    target_word: "Palabra", translation: "Traducción",
    usage_example: "Ejemplo de uso", sentence_translation: "Traducción de frase",
    deck_source: "Fuente del mazo", all_texts: "Todos los textos",
    appearance: "Apariencia", theme: "Tema", accent: "Color de acento",
    typography: "Tipografía", font_size: "Tamaño de fuente", font_family: "Fuente",
    line_spacing: "Interlineado", para_spacing: "Espaciado entre párrafos", text_align: "Alineación",
    left: "Izquierda", justify: "Justificado", center: "Centro",
    reader: "Lector", show_translation: "Mostrar traducción por línea",
    show_transcription: "Mostrar transcripción", highlight_vocab: "Resaltar vocabulario",
    interface_language: "Idioma de la interfaz",
    data_backup: "Datos y copias", storage_status: "Estado del almacenamiento",
    export_data: "Exportar todos los datos", import_backup: "Importar copia",
    local_backups: "Copias locales", no_backups: "Aún no hay copias.",
    tts_management: "Texto a voz", tts_engine: "Voz preferida",
    tts_missing: "No hay voz para este idioma",
    tts_open_settings: "Abrir ajustes de TTS del sistema",
    restore: "Restaurar", export_json: "Exportar JSON", import_json: "Importar JSON",
    done: "Hecho", cancel: "Cancelar", save: "Guardar", next: "Siguiente", back: "Atrás",
    add_text: "Añadir texto", load_json: "Cargar JSON preparado", create_step: "Crear paso a paso",
    already_in_srs: "Ya en el mazo", add_to_srs: "Añadir al mazo",
    enter_translation: "Introduce traducción...", not_in_dict: "No está en el diccionario del texto. Puedes añadir traducción:",
    text_saved: "¡Texto guardado!", added_to_srs: "Añadido al mazo",
    delete_text: "¿Eliminar este texto?", text_deleted: "Texto eliminado",
    export_done: "Copia exportada", import_done: "Copia importada",
    restore_confirm: "¿Restaurar copia? Se reemplazarán los datos actuales.",
    no_voice: "No hay voz instalada para este idioma. Instala un paquete en ajustes del sistema.",
    demo_title: "Demo: Inglés básico", app_title: "AnchoText"
  },
  zh: {
    library: "书库", read: "阅读", quiz: "测验", settings: "设置", list: "列表",
    no_texts: "还没有文本。点击 + 添加第一篇。",
    lookup: "查词", share: "分享", copy: "复制", add_to_study: "加入学习",
    due_now: "待复习", total_cards: "总卡片", all: "全部",
    show_answer: "显示答案", again: "重来", hard: "困难", good: "良好", easy: "简单",
    no_cards: "还没有卡片。在阅读中点击单词添加。",
    all_caught_up: "全部复习完成！暂无待复习卡片。",
    deck: "卡组", card_faces: "卡片面", front: "正面", back: "背面",
    target_word: "单词", translation: "翻译",
    usage_example: "例句", sentence_translation: "句子翻译",
    deck_source: "卡组来源", all_texts: "全部文本",
    appearance: "外观", theme: "主题", accent: "强调色",
    typography: "排版", font_size: "字号", font_family: "字体",
    line_spacing: "行距", para_spacing: "段落间距", text_align: "对齐",
    left: "左对齐", justify: "两端对齐", center: "居中",
    reader: "阅读器", show_translation: "显示逐行翻译",
    show_transcription: "显示音标", highlight_vocab: "高亮词汇",
    interface_language: "界面语言",
    data_backup: "数据与备份", storage_status: "存储状态",
    export_data: "导出全部数据", import_backup: "导入备份",
    local_backups: "本地备份", no_backups: "暂无备份。",
    tts_management: "语音合成", tts_engine: "首选语音",
    tts_missing: "此语言没有可用语音",
    tts_open_settings: "打开系统语音设置",
    restore: "恢复", export_json: "导出 JSON", import_json: "导入 JSON",
    done: "完成", cancel: "取消", save: "保存", next: "下一步", back: "返回",
    add_text: "添加文本", load_json: "加载 JSON", create_step: "分步创建",
    already_in_srs: "已在卡组中", add_to_srs: "加入卡组",
    enter_translation: "输入翻译...", not_in_dict: "文本词典中无此词。可添加翻译：",
    text_saved: "文本已保存！", added_to_srs: "已加入卡组",
    delete_text: "删除此文本？", text_deleted: "文本已删除",
    export_done: "备份已导出", import_done: "备份已导入",
    restore_confirm: "恢复此备份？当前数据将被替换。",
    no_voice: "此语言未安装语音。请在系统设置中安装语言包。",
    demo_title: "演示：英语基础", app_title: "AnchoText"
  },
  fr: {
    library: "Bibliothèque", read: "Lire", quiz: "Cartes", settings: "Réglages", list: "Liste",
    no_texts: "Pas encore de textes. Appuyez sur + pour ajouter le premier.",
    lookup: "Rechercher", share: "Partager", copy: "Copier", add_to_study: "Ajouter à l'étude",
    due_now: "À réviser", total_cards: "Total cartes", all: "Toutes",
    show_answer: "Afficher la réponse", again: "Encore", hard: "Difficile", good: "Bien", easy: "Facile",
    no_cards: "Pas encore de cartes. Ajoutez des mots depuis le lecteur.",
    all_caught_up: "Tout est révisé ! Aucune carte à réviser.",
    deck: "Paquet", card_faces: "Faces des cartes", front: "Recto", back: "Verso",
    target_word: "Mot", translation: "Traduction",
    usage_example: "Exemple d'usage", sentence_translation: "Traduction de la phrase",
    deck_source: "Source du paquet", all_texts: "Tous les textes",
    appearance: "Apparence", theme: "Thème", accent: "Couleur d'accent",
    typography: "Typographie", font_size: "Taille de police", font_family: "Police",
    line_spacing: "Interligne", para_spacing: "Espacement des paragraphes", text_align: "Alignement",
    left: "Gauche", justify: "Justifié", center: "Centré",
    reader: "Lecteur", show_translation: "Afficher la traduction ligne par ligne",
    show_transcription: "Afficher la transcription", highlight_vocab: "Surligner le vocabulaire",
    interface_language: "Langue de l'interface",
    data_backup: "Données et sauvegardes", storage_status: "État du stockage",
    export_data: "Exporter toutes les données", import_backup: "Importer une sauvegarde",
    local_backups: "Sauvegardes locales", no_backups: "Aucune sauvegarde.",
    tts_management: "Synthèse vocale", tts_engine: "Voix préférée",
    tts_missing: "Aucune voix pour cette langue",
    tts_open_settings: "Ouvrir les réglages TTS du système",
    restore: "Restaurer", export_json: "Exporter JSON", import_json: "Importer JSON",
    done: "Terminé", cancel: "Annuler", save: "Enregistrer", next: "Suivant", back: "Retour",
    add_text: "Ajouter un texte", load_json: "Charger un JSON", create_step: "Créer étape par étape",
    already_in_srs: "Déjà dans le paquet", add_to_srs: "Ajouter au paquet",
    enter_translation: "Saisir la traduction...", not_in_dict: "Absent du dictionnaire du texte. Ajoutez une traduction :",
    text_saved: "Texte enregistré !", added_to_srs: "Ajouté au paquet",
    delete_text: "Supprimer ce texte ?", text_deleted: "Texte supprimé",
    export_done: "Sauvegarde exportée", import_done: "Sauvegarde importée",
    restore_confirm: "Restaurer cette sauvegarde ? Les données actuelles seront remplacées.",
    no_voice: "Aucune voix installée pour cette langue. Installez un pack dans les réglages système.",
    demo_title: "Démo : Anglais de base", app_title: "AnchoText"
  },
  ja: {
    library: "ライブラリ", read: "読む", quiz: "クイズ", settings: "設定", list: "リスト",
    no_texts: "テキストがありません。+ を押して追加してください。",
    lookup: "調べる", share: "共有", copy: "コピー", add_to_study: "学習に追加",
    due_now: "復習待ち", total_cards: "カード総数", all: "すべて",
    show_answer: "答えを表示", again: "もう一度", hard: "難しい", good: "普通", easy: "簡単",
    no_cards: "カードがありません。リーダーで単語をタップして追加してください。",
    all_caught_up: "すべて復習済みです！",
    deck: "デッキ", card_faces: "カード面", front: "表", back: "裏",
    target_word: "単語", translation: "翻訳",
    usage_example: "用例", sentence_translation: "文の翻訳",
    deck_source: "デッキのソース", all_texts: "すべてのテキスト",
    appearance: "外観", theme: "テーマ", accent: "アクセントカラー",
    typography: "タイポグラフィ", font_size: "文字サイズ", font_family: "フォント",
    line_spacing: "行間", para_spacing: "段落間隔", text_align: "配置",
    left: "左揃え", justify: "両端揃え", center: "中央",
    reader: "リーダー", show_translation: "行ごとの翻訳を表示",
    show_transcription: "発音記号を表示", highlight_vocab: "語彙をハイライト",
    interface_language: "表示言語",
    data_backup: "データとバックアップ", storage_status: "ストレージ状態",
    export_data: "すべてのデータをエクスポート", import_backup: "バックアップをインポート",
    local_backups: "ローカルバックアップ", no_backups: "バックアップはありません。",
    tts_management: "音声合成", tts_engine: "優先音声",
    tts_missing: "この言語の音声がありません",
    tts_open_settings: "システムのTTS設定を開く",
    restore: "復元", export_json: "JSONエクスポート", import_json: "JSONインポート",
    done: "完了", cancel: "キャンセル", save: "保存", next: "次へ", back: "戻る",
    add_text: "テキストを追加", load_json: "JSONを読み込む", create_step: "ステップで作成",
    already_in_srs: "デッキにあり", add_to_srs: "デッキに追加",
    enter_translation: "翻訳を入力...", not_in_dict: "テキスト辞書にありません。翻訳を追加できます：",
    text_saved: "保存しました！", added_to_srs: "デッキに追加しました",
    delete_text: "このテキストを削除しますか？", text_deleted: "削除しました",
    export_done: "エクスポート完了", import_done: "インポート完了",
    restore_confirm: "このバックアップを復元しますか？現在のデータは置き換えられます。",
    no_voice: "この言語の音声がインストールされていません。システム設定で言語パックをインストールしてください。",
    demo_title: "デモ：英語の基本", app_title: "AnchoText"
  },
  de: {
    library: "Bibliothek", read: "Lesen", quiz: "Karten", settings: "Einstellungen", list: "Liste",
    no_texts: "Noch keine Texte. Tippe +, um den ersten hinzuzufügen.",
    lookup: "Nachschlagen", share: "Teilen", copy: "Kopieren", add_to_study: "Zum Lernen",
    due_now: "Fällig", total_cards: "Karten gesamt", all: "Alle",
    show_answer: "Antwort zeigen", again: "Nochmal", hard: "Schwer", good: "Gut", easy: "Leicht",
    no_cards: "Noch keine Karten. Füge Wörter aus dem Leser hinzu.",
    all_caught_up: "Alles wiederholt! Keine Karten fällig.",
    deck: "Stapel", card_faces: "Kartenseiten", front: "Vorderseite", back: "Rückseite",
    target_word: "Wort", translation: "Übersetzung",
    usage_example: "Beispielsatz", sentence_translation: "Satzübersetzung",
    deck_source: "Stapelquelle", all_texts: "Alle Texte",
    appearance: "Aussehen", theme: "Design", accent: "Akzentfarbe",
    typography: "Typografie", font_size: "Schriftgröße", font_family: "Schriftart",
    line_spacing: "Zeilenabstand", para_spacing: "Absatzabstand", text_align: "Ausrichtung",
    left: "Links", justify: "Blocksatz", center: "Zentriert",
    reader: "Leser", show_translation: "Zeilenweise Übersetzung zeigen",
    show_transcription: "Transkription zeigen", highlight_vocab: "Vokabeln hervorheben",
    interface_language: "Oberflächensprache",
    data_backup: "Daten & Backup", storage_status: "Speicherstatus",
    export_data: "Alle Daten exportieren", import_backup: "Backup importieren",
    local_backups: "Lokale Backups", no_backups: "Noch keine Backups.",
    tts_management: "Sprachausgabe", tts_engine: "Bevorzugte Stimme",
    tts_missing: "Keine Stimme für diese Sprache",
    tts_open_settings: "System-TTS-Einstellungen öffnen",
    restore: "Wiederherstellen", export_json: "JSON exportieren", import_json: "JSON importieren",
    done: "Fertig", cancel: "Abbrechen", save: "Speichern", next: "Weiter", back: "Zurück",
    add_text: "Text hinzufügen", load_json: "JSON laden", create_step: "Schrittweise erstellen",
    already_in_srs: "Bereits im Stapel", add_to_srs: "Zum Stapel",
    enter_translation: "Übersetzung eingeben...", not_in_dict: "Nicht im Textwörterbuch. Übersetzung hinzufügen:",
    text_saved: "Text gespeichert!", added_to_srs: "Zum Stapel hinzugefügt",
    delete_text: "Diesen Text löschen?", text_deleted: "Text gelöscht",
    export_done: "Backup exportiert", import_done: "Backup importiert",
    restore_confirm: "Dieses Backup wiederherstellen? Aktuelle Daten werden ersetzt.",
    no_voice: "Keine Stimme für diese Sprache installiert. Installiere ein Sprachpaket in den Systemeinstellungen.",
    demo_title: "Demo: Englisch Grundlagen", app_title: "AnchoText"
  }
};

function t(key) {
  const lang = state?.settings?.uiLang || "en";
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

/* ============================================================
   SECTION 1: Database (IndexedDB)
   ============================================================ */
class DB {
  constructor() {
    this.db = null;
    this.DB_NAME = "AnchoTextDB";
    this.VERSION = 2;
    this.STORES = ["texts", "cards", "backups", "settings"];
  }
  open() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.DB_NAME, this.VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        this.STORES.forEach((name) => {
          if (!db.objectStoreNames.contains(name)) {
            if (name === "settings") db.createObjectStore(name, { keyPath: "key" });
            else db.createObjectStore(name, { keyPath: "id" });
          }
        });
      };
      req.onsuccess = (e) => { this.db = e.target.result; resolve(this.db); };
      req.onerror = () => reject(req.error);
    });
  }
  _tx(name, mode = "readonly") { return this.db.transaction(name, mode).objectStore(name); }
  getAll(name) {
    return new Promise((res, rej) => {
      const r = this._tx(name).getAll();
      r.onsuccess = () => res(r.result || []);
      r.onerror = () => rej(r.error);
    });
  }
  get(name, key) {
    return new Promise((res, rej) => {
      const r = this._tx(name).get(key);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  put(name, value) {
    return new Promise((res, rej) => {
      const r = this._tx(name, "readwrite").put(value);
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  delete(name, key) {
    return new Promise((res, rej) => {
      const r = this._tx(name, "readwrite").delete(key);
      r.onsuccess = () => res();
      r.onerror = () => rej(r.error);
    });
  }
  clear(name) {
    return new Promise((res, rej) => {
      const r = this._tx(name, "readwrite").clear();
      r.onsuccess = () => res();
      r.onerror = () => rej(r.error);
    });
  }
}

/* ============================================================
   SECTION 2: SM-2+ (Anki-style) SRS
   - Again (0) → reset, due in 1 min (learning)
   - Hard  (3) → 1 day if new, 1.2x interval otherwise
   - Good  (4) → 1 day if new, 2.5x interval
   - Easy  (5) → 4 days if new, 3.5x interval
   ============================================================ */
const SM2 = {
  review(card, quality) {
    let { interval, easeFactor, repetitions } = card;
    const now = Date.now();
    const DAY = 24 * 60 * 60 * 1000;
    const MIN = 60 * 1000;
    let nextReview;

    if (quality === 0) {
      repetitions = 0;
      interval = 0;
      nextReview = now + MIN;
    } else if (quality === 3) {
      if (repetitions === 0) interval = 1;
      else interval = Math.max(1, Math.round(interval * 1.2));
      repetitions += 1;
      nextReview = now + interval * DAY;
    } else if (quality === 4) {
      if (repetitions === 0) interval = 1;
      else if (repetitions === 1) interval = 3;
      else interval = Math.round(interval * 2.5);
      repetitions += 1;
      nextReview = now + interval * DAY;
    } else {
      if (repetitions === 0) interval = 4;
      else interval = Math.round(interval * 3.5);
      repetitions += 1;
      nextReview = now + interval * DAY;
    }
    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;
    return {
      ...card,
      interval, easeFactor: Math.round(easeFactor * 100) / 100, repetitions, nextReview
    };
  }
};

/* ============================================================
   SECTION 3: State
   ============================================================ */
const state = {
  db: new DB(),
  texts: [],
  cards: [],
  settings: {
    theme: "amoled",
    accent: "#3B82F6",
    fontSize: 18,
    fontFamily: "sans",
    lineHeight: 1.7,
    paraSpacing: 22,
    textAlign: "left",
    showTranslation: true,
    showTranscription: true,
    highlightVocabulary: true,
    uiLang: "en",
    speed: 1,
    ttsVoiceURI: "",
    frontFields: ["word"],
    backFields: ["translation"],
    deckTextIds: []
  },
  currentReader: null,
  quiz: { queue: [], current: null, revealed: false, filterLang: null, filterTextId: null },
  speech: { synth: window.speechSynthesis, voices: [], speaking: false }
};

/* ============================================================
   SECTION 4: Helpers
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const langName = (code) => {
  if (!code) return "Unknown";
  try { return new Intl.DisplayNames(["en"], { type: "language" }).of(code) || code; }
  catch { return code.toUpperCase(); }
};
function fmtDate(ts) {
  if (!ts) return "";
  return new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}
function toast(msg, duration = 2400) {
  const el = $("#toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { el.hidden = true; }, duration);
}
function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
}

/* ============================================================
   SECTION 5: Speech Synthesis
   ============================================================ */
const Speech = {
  loadVoices() {
    state.speech.voices = state.speech.synth.getVoices() || [];
  },
  pickVoice(langCode) {
    const voices = state.speech.voices;
    if (!voices.length) return null;
    // Prefer user-selected voice
    if (state.settings.ttsVoiceURI) {
      const selected = voices.find(v => v.voiceURI === state.settings.ttsVoiceURI);
      if (selected) {
        const prefix = langCode.split("-")[0].toLowerCase();
        if (selected.lang.toLowerCase().startsWith(prefix)) return selected;
      }
    }
    const exact = voices.find(v => v.lang.toLowerCase() === langCode.toLowerCase());
    if (exact) return exact;
    const prefix = langCode.split("-")[0].toLowerCase();
    return voices.find(v => v.lang.toLowerCase().startsWith(prefix)) || null;
  },
  hasVoice(langCode) { return !!this.pickVoice(langCode); },
  speak(text, langCode, { rate = 1, onEnd, onBoundary, onError } = {}) {
    this.cancel();
    if (!("speechSynthesis" in window)) { onError?.(new Error("no synth")); return; }
    const voice = this.pickVoice(langCode);
    if (!voice) { onError?.(new Error("no voice")); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = rate;
    if (onEnd) u.onend = () => { state.speech.speaking = false; onEnd(); };
    if (onError) u.onerror = (e) => { state.speech.speaking = false; onError(e); };
    if (onBoundary) u.onboundary = onBoundary;
    state.speech.speaking = true;
    state.speech.synth.speak(u);
  },
  cancel() {
    if (state.speech.synth.speaking) state.speech.synth.cancel();
    state.speech.speaking = false;
  },
  voicesForLang(langCode) {
    const prefix = langCode.split("-")[0].toLowerCase();
    return state.speech.voices.filter(v => v.lang.toLowerCase().startsWith(prefix));
  }
};

/* ============================================================
   SECTION 6: Tokenizer
   ============================================================ */
function tokenize(text, langCode) {
  const tokens = [];
  try {
    const seg = new Intl.Segmenter(langCode, { granularity: "word" });
    for (const part of seg.segment(text)) tokens.push({ text: part.segment, isWord: part.isWordLike });
  } catch {
    text.split(/(\s+)/).forEach(part => {
      if (part.trim()) tokens.push({ text: part, isWord: true });
      else if (part) tokens.push({ text: part, isWord: false });
    });
  }
  return tokens;
}

/* ============================================================
   SECTION 7: Settings
   ============================================================ */
const Settings = {
  async load() {
    const rows = await state.db.getAll("settings");
    rows.forEach(r => { if (r.key in state.settings) state.settings[r.key] = r.value; });
    this.apply();
  },
  async save(key, value) {
    state.settings[key] = value;
    await state.db.put("settings", { key, value });
    this.apply();
  },
  apply() {
    document.body.dataset.theme = state.settings.theme;
    const root = document.documentElement.style;
    root.setProperty("--accent-color", state.settings.accent);
    root.setProperty("--font-size", state.settings.fontSize + "px");
    root.setProperty("--line-height", state.settings.lineHeight);
    root.setProperty("--para-spacing", state.settings.paraSpacing + "px");
    root.setProperty("--text-align", state.settings.textAlign);
    const families = {
      sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
      serif: 'Georgia, "Times New Roman", serif',
      mono: '"SF Mono", Menlo, Consolas, monospace'
    };
    root.setProperty("--font-family", families[state.settings.fontFamily] || families.sans);
    applyI18n();
  }
};

/* ============================================================
   SECTION 8: Backup (with duplicate-prevention fix)
   ============================================================ */
const Backup = {
  MAX_BACKUPS: 10,
  _lastHash: null,
  _timer: null,

  async _hashSnapshot(snap) {
    const s = JSON.stringify(snap.delta);
    let h = 0;
    for (let i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) | 0; }
    return String(h);
  },

  async snapshot(reason = "auto", { force = false } = {}) {
    // Debounce: coalesce rapid calls
    if (this._timer && !force) {
      clearTimeout(this._timer);
    }
    return new Promise((resolve) => {
      const run = async () => {
        try {
          const allTexts = await state.db.getAll("texts");
          const allCards = await state.db.getAll("cards");
          const allSettings = await state.db.getAll("settings");
          const delta = { texts: allTexts, cards: allCards, settings: allSettings };
          // Duplicate check against last snapshot
          const backupList = await state.db.getAll("backups");
          const hash = await this._hashSnapshot({ delta });
          if (!force) {
            const lastSame = backupList
              .filter(b => b.reason === reason)
              .sort((a, b) => b.timestamp - a.timestamp)[0];
            if (lastSame) {
              const lastHash = await this._hashSnapshot(lastSame);
              if (lastHash === hash) { resolve(); return; }
            }
          }
          // Also skip if recent identical snapshot (within 5s)
          const recent = backupList.find(b => Math.abs(Date.now() - b.timestamp) < 5000);
          if (recent && !force) {
            const rHash = await this._hashSnapshot(recent);
            if (rHash === hash) { resolve(); return; }
          }

          const snap = {
            id: uid(), timestamp: Date.now(), version: 2,
            reason, delta
          };
          await state.db.put("backups", snap);

          // Prune old
          if (backupList.length + 1 > this.MAX_BACKUPS) {
            const sorted = [...backupList, snap].sort((a, b) => a.timestamp - b.timestamp);
            const excess = sorted.slice(0, sorted.length - this.MAX_BACKUPS);
            for (const b of excess) await state.db.delete("backups", b.id);
          }
          resolve();
        } catch (e) { console.warn("Backup failed:", e); resolve(); }
      };
      if (force) run();
      else {
        this._timer = setTimeout(run, 800);
      }
    });
  },

  async list() {
    const backups = await state.db.getAll("backups");
    // Deduplicate identical consecutive snapshots by hash
    const seen = new Set();
    const result = [];
    for (const b of backups.sort((a, b) => b.timestamp - a.timestamp)) {
      const h = await this._hashSnapshot(b);
      if (seen.has(h)) continue;
      seen.add(h);
      result.push(b);
    }
    return result;
  },

  async restore(id) {
    const snap = await state.db.get("backups", id);
    if (!snap) throw new Error("Backup not found");
    await state.db.clear("texts");
    await state.db.clear("cards");
    await state.db.clear("settings");
    for (const t of snap.delta.texts || []) await state.db.put("texts", t);
    for (const c of snap.delta.cards || []) await state.db.put("cards", c);
    for (const s of snap.delta.settings || []) await state.db.put("settings", s);
  },

  async exportAll() {
    const texts = await state.db.getAll("texts");
    const cards = await state.db.getAll("cards");
    const settings = await state.db.getAll("settings");
    const data = { version: 2, exportedAt: new Date().toISOString(), texts, cards, settings };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `anchotext-backup-${Date.now()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  },

  async importAll(file) {
    const text = await file.text();
    const data = JSON.parse(text);
    if (!data || typeof data !== "object") throw new Error("Invalid backup file");
    if (!Array.isArray(data.texts) || !Array.isArray(data.cards)) {
      throw new Error("Backup missing texts/cards arrays");
    }
    for (const t of data.texts) {
      if (!t.id || !t.src || !t.s) continue;
      if (!await state.db.get("texts", t.id)) await state.db.put("texts", t);
    }
    for (const c of data.cards) {
      if (!c.id || !c.word) continue;
      if (!await state.db.get("cards", c.id)) await state.db.put("cards", c);
    }
    if (Array.isArray(data.settings)) {
      for (const s of data.settings) if (s.key) await state.db.put("settings", s);
    }
    await this.snapshot("post-import", { force: true });
  }
};

/* ============================================================
   SECTION 9: Navigation
   ============================================================ */
const Nav = {
  switch(tab) {
    $$(".screen").forEach(s => s.classList.remove("active"));
    const screen = $(`#screen-${tab}`);
    if (screen) screen.classList.add("active");
    $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.tab === tab));
    $("#fab-add").hidden = tab !== "library";
    if (tab === "library") Library.render();
    if (tab === "read") ReadTab.render();
    if (tab === "quiz") Quiz.render();
    if (tab === "settings") SettingsUI.render();
  }
};

/* ============================================================
   SECTION 10: Library
   ============================================================ */
const Library = {
  expanded: new Set(),
  async render() {
    const texts = await state.db.getAll("texts");
    state.texts = texts.sort((a, b) => b.createdAt - a.createdAt);
    const body = $("#library-list");
    const empty = $("#library-empty");
    if (!state.texts.length) { body.innerHTML = ""; empty.hidden = false; return; }
    empty.hidden = true;
    const groups = new Map();
    state.texts.forEach(t => {
      const src = t.src || "unknown";
      if (!groups.has(src)) groups.set(src, []);
      groups.get(src).push(t);
    });
    const html = [];
    for (const [src, items] of groups) {
      const isOpen = this.expanded.has(src);
      html.push(`
        <div class="lang-group ${isOpen ? "open" : ""}" data-lang="${esc(src)}">
          <div class="lang-header" data-lang-toggle="${esc(src)}">
            <div class="lang-flag">${esc(src.slice(0, 2))}</div>
            <div class="lang-meta">
              <div class="lang-name">${esc(langName(src))}</div>
              <div class="lang-count">${items.length} text${items.length > 1 ? "s" : ""}</div>
            </div>
            <svg class="chevron" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </div>
          <div class="text-list">
            ${items.map(t => `
              <div class="text-item" data-text-id="${esc(t.id)}">
                <div class="text-item-meta">
                  <div class="text-item-title">${esc(t.title)}</div>
                  <div class="text-item-sub">${esc(langName(t.src))} → ${esc(langName(t.tgt))} · ${fmtDate(t.createdAt)}</div>
                </div>
                <div class="progress-bar"><div class="progress-fill" style="width:${Math.round((t.progress || 0) * 100)}%"></div></div>
                <button class="icon-btn-sm" data-delete-text="${esc(t.id)}" aria-label="Delete">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                </button>
              </div>
            `).join("")}
          </div>
        </div>
      `);
    }
    body.innerHTML = html.join("");
    $$("[data-lang-toggle]").forEach(el => {
      el.addEventListener("click", () => {
        const lang = el.dataset.langToggle;
        if (this.expanded.has(lang)) this.expanded.delete(lang); else this.expanded.add(lang);
        this.render();
      });
    });
    $$("[data-text-id]").forEach(el => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-delete-text]")) return;
        Reader.open(el.dataset.textId);
      });
    });
    $$("[data-delete-text]").forEach(el => {
      el.addEventListener("click", async (e) => {
        e.stopPropagation();
        if (!confirm(t("delete_text"))) return;
        await state.db.delete("texts", el.dataset.deleteText);
        await Backup.snapshot("delete-text", { force: true });
        toast(t("text_deleted"));
        this.render();
      });
    });
  },

  async addTextFromJSON(jsonData, title) {
    if (!jsonData || typeof jsonData !== "object") throw new Error("Invalid JSON");
    const { src, tgt, s, w } = jsonData;
    if (!src || typeof src !== "string") throw new Error("Missing 'src'");
    if (!tgt || typeof tgt !== "string") throw new Error("Missing 'tgt'");
    if (!Array.isArray(s) || !s.length) throw new Error("Missing 's'");
    if (!Array.isArray(w)) throw new Error("Missing 'w'");
    for (const pair of s) if (!Array.isArray(pair) || pair.length < 2) throw new Error("Invalid sentence pair");
    for (const triple of w) if (!Array.isArray(triple) || triple.length < 3) throw new Error("Invalid word triple");
    const text = { id: uid(), title: title || s[0][0].slice(0, 40), src, tgt, s, w, createdAt: Date.now(), progress: 0 };
    await state.db.put("texts", text);
    await Backup.snapshot("add-text", { force: true });
    return text;
  },

  async createDemoText() {
    const demo = {
      src: "en", tgt: "ru",
      s: [
        ["Hello, world!", "Привет, мир!"],
        ["How are you?", "Как дела?"],
        ["I am learning languages.", "Я изучаю языки."],
        ["This app works completely offline.", "Это приложение работает полностью офлайн."],
        ["Tap any word to see its translation.", "Нажмите на любое слово, чтобы увидеть перевод."]
      ],
      w: [
        ["hello", "həˈləʊ", "привет"], ["world", "wɜːld", "мир"],
        ["how", "haʊ", "как"], ["are", "ɑː", "быть (мн.ч.)"], ["you", "juː", "ты / вы"],
        ["i", "aɪ", "я"], ["am", "æm", "быть (1 л.)"], ["learning", "ˈlɜːnɪŋ", "изучение"],
        ["languages", "ˈlæŋɡwɪdʒɪz", "языки"], ["this", "ðɪs", "этот"], ["app", "æp", "приложение"],
        ["works", "wɜːks", "работает"], ["completely", "kəmˈpliːtli", "полностью"],
        ["offline", "ˌɒfˈlaɪn", "офлайн"], ["tap", "tæp", "нажать"],
        ["any", "ˈeni", "любой"], ["word", "wɜːd", "слово"], ["see", "siː", "видеть"],
        ["translation", "trænsˈleɪʃən", "перевод"]
      ]
    };
    await this.addTextFromJSON(demo, t("demo_title"));
  }
};

/* ============================================================
   SECTION 11: Read Tab (recent)
   ============================================================ */
const ReadTab = {
  async render() {
    const texts = (await state.db.getAll("texts")).sort((a, b) => b.createdAt - a.createdAt);
    const container = $("#read-recent");
    if (!texts.length) {
      container.innerHTML = `<div class="empty-state">
        <svg viewBox="0 0 24 24" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
        <p>${esc(t("no_texts"))}</p>
      </div>`;
      return;
    }
    container.innerHTML = texts.map(t => `
      <div class="recent-card" data-read-id="${esc(t.id)}">
        <div class="lang-flag">${esc(t.src.slice(0, 2))}</div>
        <div class="recent-meta">
          <div class="recent-title">${esc(t.title)}</div>
          <div class="recent-sub">${esc(langName(t.src))} → ${esc(langName(t.tgt))} · ${Math.round((t.progress || 0) * 100)}%</div>
        </div>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--text-2)"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
    `).join("");
    $$("[data-read-id]").forEach(el => {
      el.addEventListener("click", () => Reader.open(el.dataset.readId));
    });
  }
};

/* ============================================================
   SECTION 12: Reader
   ============================================================ */
const Reader = {
  text: null, sentences: [], wordMap: new Map(), activeIndex: -1, playing: false, rate: 1,

  async open(textId) {
    const text = await state.db.get("texts", textId);
    if (!text) { toast("Text not found"); return; }
    this.text = text;
    this.sentences = text.s.map(pair => ({ src: pair[0], tgt: pair[1] }));
    this.wordMap = new Map();
    (text.w || []).forEach(([w, tr, mean]) => this.wordMap.set(w.toLowerCase(), { word: w, transcription: tr, translation: mean }));
    this.activeIndex = -1;
    this.playing = false;
    this.render();
    $("#reader-title").textContent = text.title;
    $("#reader-view").classList.remove("hidden");
    requestAnimationFrame(() => $("#reader-view").classList.add("open"));
    $("#reader-view").setAttribute("aria-hidden", "false");
    this.updateProgress();
  },

  close() {
    Speech.cancel();
    this.playing = false;
    this.updatePlayIcon();
    Selection.close();
    $("#reader-view").classList.remove("open");
    setTimeout(() => {
      $("#reader-view").classList.add("hidden");
      $("#reader-view").setAttribute("aria-hidden", "true");
    }, 280);
  },

  render() {
    const container = $("#reader-content");
    const knownWords = new Set(state.cards.filter(c => c.src === this.text.src).map(c => c.word.toLowerCase()));
    const html = this.sentences.map((s, i) => {
      const tokens = tokenize(s.src, this.text.src);
      const wordHtml = tokens.map((tok, ti) => {
        if (!tok.isWord) return esc(tok.text);
        const key = tok.text.toLowerCase();
        const isKnown = knownWords.has(key);
        const cls = isKnown && state.settings.highlightVocabulary ? "word known" : "word";
        return `<span class="${cls}" data-word="${esc(key)}" data-raw="${esc(tok.text)}" data-si="${i}" data-ti="${ti}">${esc(tok.text)}</span>`;
      }).join("");
      return `
        <div class="sentence" data-idx="${i}">
          <div class="sentence-src">${wordHtml}</div>
          ${state.settings.showTranslation ? `<div class="sentence-tgt">${esc(s.tgt)}</div>` : ""}
        </div>
      `;
    }).join("");
    container.innerHTML = html;

    // Word click → bottom sheet
    $$(".word", container).forEach(el => {
      el.addEventListener("click", (e) => {
        if (Selection.isActive()) return;
        e.stopPropagation();
        WordSheet.open(el.dataset.word, el.dataset.raw, this.text.src, this.text.tgt, parseInt(el.dataset.si, 10));
      });
      // Long press → selection
      let pressTimer;
      el.addEventListener("pointerdown", (e) => {
        pressTimer = setTimeout(() => {
          const sel = window.getSelection();
          sel.removeAllRanges();
          const range = document.createRange();
          range.selectNodeContents(el);
          sel.addRange(range);
          Selection.show(e.clientX, e.clientY);
        }, 500);
      });
      el.addEventListener("pointerup", () => clearTimeout(pressTimer));
      el.addEventListener("pointerleave", () => clearTimeout(pressTimer));
      el.addEventListener("pointermove", () => clearTimeout(pressTimer));
    });

    // Sentence click → jump
    $$(".sentence", container).forEach(el => {
      el.addEventListener("click", (e) => {
        if (e.target.closest(".word")) return;
        if (Selection.isActive()) return;
        const idx = parseInt(el.dataset.idx, 10);
        this.jumpTo(idx);
      });
    });

    // Drag selection across words → show popup
    let dragStart = null;
    container.addEventListener("pointerdown", (e) => {
      const w = e.target.closest(".word");
      if (w) dragStart = w;
    });
    container.addEventListener("pointerup", (e) => {
      const w = e.target.closest(".word");
      if (dragStart && w && dragStart !== w) {
        const sel = window.getSelection();
        sel.removeAllRanges();
        const range = document.createRange();
        range.setStartBefore(dragStart);
        range.setEndAfter(w);
        sel.addRange(range);
        Selection.show(e.clientX, e.clientY);
      }
      dragStart = null;
    });
  },

  highlightSentence(idx) {
    $$(".sentence").forEach(el => el.classList.remove("active"));
    const el = $(`.sentence[data-idx="${idx}"]`);
    if (el) { el.classList.add("active"); el.scrollIntoView({ behavior: "smooth", block: "center" }); }
    this.activeIndex = idx;
    this.updateProgress();
  },

  highlightWord(charIndex) {
    $$(".word").forEach(el => el.classList.remove("speaking"));
    if (charIndex == null) return;
    const activeEl = $(`.sentence[data-idx="${this.activeIndex}"]`);
    if (!activeEl) return;
    const srcEl = activeEl.querySelector(".sentence-src");
    if (!srcEl) return;
    let pos = 0;
    for (const w of srcEl.querySelectorAll(".word")) {
      const len = w.textContent.length;
      if (charIndex >= pos && charIndex < pos + len) { w.classList.add("speaking"); return; }
      pos += len;
    }
  },

  updateProgress() {
    if (!this.text || this.sentences.length === 0) return;
    const prog = (this.activeIndex + 1) / this.sentences.length;
    if (prog > (this.text.progress || 0)) {
      this.text.progress = prog;
      state.db.put("texts", this.text).then(() => Backup.snapshot("progress"));
    }
  },

  play() {
    if (this.playing) return;
    if (!Speech.hasVoice(this.text.src)) {
      this.promptTTSInstall(this.text.src);
      return;
    }
    this.playing = true;
    this.updatePlayIcon();
    if (this.activeIndex < 0) this.activeIndex = 0;
    this.speakCurrent();
  },

  promptTTSInstall(langCode) {
    $("#modal-title").textContent = t("tts_management");
    $("#modal-body").innerHTML = `
      <p style="padding:8px 0 16px;line-height:1.5;">${esc(t("no_voice"))}</p>
      <p style="color:var(--text-2);font-size:13px;">${esc(t("tts_open_settings"))}:</p>
    `;
    $("#modal-footer").innerHTML = `<button class="btn btn-ghost" id="tts-close">${esc(t("cancel"))}</button><button class="btn btn-primary" id="tts-open">${esc(t("tts_open_settings"))}</button>`;
    UI.openModal();
    $("#tts-close").addEventListener("click", () => UI.closeModal());
    $("#tts-open").addEventListener("click", () => {
      // Try to open system TTS settings (works on Android via intent; on iOS we can't deep link)
      try {
        window.open("intent:#Intent;action=com.android.settings.TTS_SETTINGS;end", "_blank");
      } catch {}
      // Fallback: iOS Settings
      try { window.location.href = "App-Prefs:TextToSpeech"; } catch {}
      toast("Open Settings → Accessibility → Text-to-Speech", 4000);
      UI.closeModal();
    });
  },

  speakCurrent() {
    if (!this.playing) return;
    if (this.activeIndex >= this.sentences.length) { this.playing = false; this.updatePlayIcon(); return; }
    this.highlightSentence(this.activeIndex);
    const sent = this.sentences[this.activeIndex];
    Speech.speak(sent.src, this.text.src, {
      rate: this.rate,
      onBoundary: (e) => { if (e.name === "word") this.highlightWord(e.charIndex); },
      onEnd: () => {
        if (!this.playing) return;
        this.activeIndex++;
        if (this.activeIndex < this.sentences.length) this.speakCurrent();
        else { this.playing = false; this.updatePlayIcon(); $$(".word").forEach(el => el.classList.remove("speaking")); }
      },
      onError: () => { this.playing = false; this.updatePlayIcon(); this.promptTTSInstall(this.text.src); }
    });
  },

  pause() {
    this.playing = false;
    Speech.cancel();
    this.updatePlayIcon();
    $$(".word").forEach(el => el.classList.remove("speaking"));
  },

  togglePlay() { if (this.playing) this.pause(); else this.play(); },

  jumpTo(idx) {
    if (idx < 0) idx = 0;
    if (idx >= this.sentences.length) idx = this.sentences.length - 1;
    const wasPlaying = this.playing;
    this.pause();
    this.activeIndex = idx;
    this.highlightSentence(idx);
    if (wasPlaying) { this.playing = true; this.updatePlayIcon(); this.speakCurrent(); }
  },

  prev() { this.jumpTo(this.activeIndex - 1); },
  next() { this.jumpTo(this.activeIndex + 1); },

  updatePlayIcon() {
    $("#icon-play").hidden = this.playing;
    $("#icon-pause").hidden = !this.playing;
    $("#btn-play").setAttribute("aria-label", this.playing ? "Pause" : "Play");
  },

  setRate(r) {
    this.rate = parseFloat(r);
    Settings.save("speed", this.rate);
    if (this.playing) { Speech.cancel(); setTimeout(() => this.speakCurrent(), 60); }
  }
};

/* ============================================================
   SECTION 13: Selection Popup
   ============================================================ */
const Selection = {
  _active: false,
  show(x, y) {
    const sel = window.getSelection();
    const text = sel.toString().trim();
    if (!text) return;
    const popup = $("#sel-popup");
    popup.hidden = false;
    const rect = popup.getBoundingClientRect();
    const pad = 12;
    let left = x - rect.width / 2;
    let top = y - rect.height - 12;
    if (left < pad) left = pad;
    if (left + rect.width > window.innerWidth - pad) left = window.innerWidth - rect.width - pad;
    if (top < pad) top = y + 20;
    popup.style.left = left + "px";
    popup.style.top = top + "px";
    popup._selection = text;
    this._active = true;

    // Bind action buttons
    $$(".sel-btn", popup).forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        this.handle(btn.dataset.act, text);
      };
    });
  },

  hide() {
    $("#sel-popup").hidden = true;
    this._active = false;
  },

  isActive() { return this._active; },

  handle(action, text) {
    if (action === "copy") {
      navigator.clipboard?.writeText(text).then(() => toast("Copied"));
    } else if (action === "share") {
      if (navigator.share) {
        navigator.share({ text }).catch(() => {});
      } else {
        navigator.clipboard?.writeText(text);
        toast("Copied to clipboard");
      }
    } else if (action === "lookup") {
      const lang = Reader.text?.src || "en";
      const targetLang = Reader.text?.tgt || "ru";
      const url = `https://translate.google.com/?sl=${encodeURIComponent(lang)}&tl=${encodeURIComponent(targetLang)}&text=${encodeURIComponent(text)}&op=translate`;
      window.open(url, "_blank");
    } else if (action === "add") {
      this.addToStudy(text);
    }
    this.hide();
    window.getSelection()?.removeAllRanges();
  },

  async addToStudy(text) {
    if (!Reader.text) { toast("No active reader"); return; }
    const key = text.toLowerCase().trim();
    const entry = Reader.wordMap.get(key);
    const existing = state.cards.find(c => c.word.toLowerCase() === key && c.src === Reader.text.src);
    if (existing) { toast(t("already_in_srs")); return; }
    const card = {
      id: uid(), src: Reader.text.src, tgt: Reader.text.tgt,
      word: text, transcription: entry?.transcription || "",
      translation: entry?.translation || "",
      example: "", exampleTranslation: "",
      interval: 1, easeFactor: 2.5, repetitions: 0, nextReview: Date.now()
    };
    // Find usage example
    for (let i = 0; i < Reader.sentences.length; i++) {
      if (Reader.sentences[i].src.toLowerCase().includes(key)) {
        card.example = Reader.sentences[i].src;
        card.exampleTranslation = Reader.sentences[i].tgt;
        break;
      }
    }
    await state.db.put("cards", card);
    state.cards.push(card);
    await Backup.snapshot("add-card", { force: true });
    toast(t("added_to_srs"));
    Reader.render();
  }
};

document.addEventListener("pointerdown", (e) => {
  if (!Selection.isActive()) return;
  if (e.target.closest("#sel-popup")) return;
  if (window.getSelection()?.toString().trim()) return;
  Selection.hide();
});

/* ============================================================
   SECTION 14: Word Bottom Sheet
   ============================================================ */
const WordSheet = {
  open(key, raw, langCode, tgtCode, sentenceIdx) {
    const entry = Reader.wordMap.get(key);
    const existing = state.cards.find(c => c.word.toLowerCase() === key && c.src === langCode);
    const body = $("#word-sheet-body");
    body.innerHTML = `
      <div class="word-head">
        <div class="word-title">${esc(raw)}</div>
        <button class="icon-btn" id="ws-speak" aria-label="Speak">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        </button>
      </div>
      ${state.settings.showTranscription && entry?.transcription ? `<div class="word-transcription">[${esc(entry.transcription)}]</div>` : ""}
      <div class="word-translation">${entry ? esc(entry.translation) : `<em style="color:var(--text-2)">${esc(t("not_in_dict"))}</em><div class="field" style="margin-top:10px"><input id="ws-custom-trans" placeholder="${esc(t("enter_translation"))}" /></div>`}</div>
      <div class="word-actions">
        ${existing
          ? `<span class="srs-badge"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>${esc(t("already_in_srs"))}</span>`
          : `<button class="btn btn-primary" id="ws-add-srs"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>${esc(t("add_to_srs"))}</button>`}
      </div>
    `;
    $("#ws-speak").addEventListener("click", () => {
      if (!Speech.hasVoice(langCode)) { Reader.promptTTSInstall(langCode); return; }
      Speech.speak(raw, langCode, { rate: 0.9 });
    });
    const addBtn = $("#ws-add-srs");
    if (addBtn) {
      addBtn.addEventListener("click", async () => {
        const customInput = $("#ws-custom-trans");
        const translation = entry?.translation || customInput?.value?.trim() || "";
        if (!translation) { toast(t("enter_translation")); return; }
        const card = {
          id: uid(), src: langCode, tgt: tgtCode, word: raw,
          transcription: entry?.transcription || "",
          translation,
          example: sentenceIdx != null ? Reader.sentences[sentenceIdx]?.src || "" : "",
          exampleTranslation: sentenceIdx != null ? Reader.sentences[sentenceIdx]?.tgt || "" : "",
          interval: 1, easeFactor: 2.5, repetitions: 0, nextReview: Date.now()
        };
        await state.db.put("cards", card);
        state.cards.push(card);
        await Backup.snapshot("add-card", { force: true });
        toast(t("added_to_srs"));
        WordSheet.close();
        Reader.render();
      });
    }
    $("#word-sheet-backdrop").hidden = false;
    $("#word-sheet").hidden = false;
    $("#word-sheet").setAttribute("aria-hidden", "false");
  },
  close() {
    $("#word-sheet-backdrop").hidden = true;
    $("#word-sheet").hidden = true;
    $("#word-sheet").setAttribute("aria-hidden", "true");
  }
};

/* ============================================================
   SECTION 15: Quiz (with card-face config, deck source, layout-stable)
   ============================================================ */
const Quiz = {
  async render() {
    const all = await state.db.getAll("cards");
    state.cards = all;
    const container = $("#quiz-content");

    // Determine deck pool based on filter settings
    let deckPool = all;
    if (state.settings.deckTextIds && state.settings.deckTextIds.length) {
      deckPool = all.filter(c => {
        return state.settings.deckTextIds.some(tid => {
          // Match card to text by checking word occurrence
          return true; // simple: keep all if any text selected (extended below)
        });
      });
    }
    // Deck source filter by text: match cards whose word appears in selected text
    if (state.settings.deckTextIds && state.settings.deckTextIds.length && state.texts.length) {
      const selectedTexts = state.texts.filter(t => state.settings.deckTextIds.includes(t.id));
      if (selectedTexts.length) {
        const allowedWords = new Set();
        selectedTexts.forEach(t => (t.w || []).forEach(w => allowedWords.add(w[0].toLowerCase())));
        deckPool = all.filter(c => allowedWords.has(c.word.toLowerCase()) || !state.texts.some(t => (t.w||[]).some(w => w[0].toLowerCase() === c.word.toLowerCase())));
      }
    }

    const due = deckPool.filter(c => c.nextReview <= Date.now());

    // Language filter
    const langs = [...new Set(deckPool.map(c => c.src))];
    const filter = state.quiz.filterLang;
    let pool = due;
    if (filter) pool = pool.filter(c => c.src === filter);

    // Stable layout stats + filters (always rendered, no jitter)
    const statsHtml = `
      <div class="quiz-stats">
        <div class="stat-card"><div class="stat-num">${due.length}</div><div class="stat-label">${esc(t("due_now"))}</div></div>
        <div class="stat-card"><div class="stat-num">${deckPool.length}</div><div class="stat-label">${esc(t("total_cards"))}</div></div>
      </div>
    `;

    // Deck source selector
    const texts = state.texts.length ? state.texts : await state.db.getAll("texts");
    const deckSourceHtml = texts.length ? `
      <div class="flashcard-settings">
        <div class="flashcard-settings-title">${esc(t("deck_source"))}</div>
        <div class="checkbox-row">
          <label><input type="checkbox" id="deck-all" ${(!state.settings.deckTextIds || !state.settings.deckTextIds.length) ? "checked" : ""} /> ${esc(t("all_texts"))}</label>
          ${texts.map(t => `<label><input type="checkbox" class="deck-text-cb" value="${esc(t.id)}" ${(state.settings.deckTextIds || []).includes(t.id) ? "checked" : ""} /> ${esc(t.title)}</label>`).join("")}
        </div>
      </div>
    ` : "";

    const filterHtml = langs.length > 1 ? `
      <div class="filter-row">
        <button class="chip ${!filter ? "active" : ""}" data-filter="">${esc(t("all"))}</button>
        ${langs.map(l => `<button class="chip ${filter === l ? "active" : ""}" data-filter="${esc(l)}">${esc(langName(l))}</button>`).join("")}
      </div>
    ` : "";

    // Flashcard face settings
    const frontFields = state.settings.frontFields || ["word"];
    const backFields = state.settings.backFields || ["translation"];
    const faceOptions = [
      { key: "word", label: t("target_word") },
      { key: "translation", label: t("translation") },
      { key: "example", label: t("usage_example") },
      { key: "exampleTranslation", label: t("sentence_translation") }
    ];
    const faceSettingsHtml = `
      <div class="flashcard-settings">
        <div class="flashcard-settings-title">${esc(t("card_faces"))}</div>
        <div style="margin-bottom:8px;"><strong style="font-size:13px;">${esc(t("front"))}:</strong></div>
        <div class="checkbox-row">
          ${faceOptions.map(o => `<label><input type="checkbox" class="front-field-cb" value="${o.key}" ${frontFields.includes(o.key) ? "checked" : ""} /> ${esc(o.label)}</label>`).join("")}
        </div>
        <div style="margin:10px 0 8px;"><strong style="font-size:13px;">${esc(t("back"))}:</strong></div>
        <div class="checkbox-row">
          ${faceOptions.map(o => `<label><input type="checkbox" class="back-field-cb" value="${o.key}" ${backFields.includes(o.key) ? "checked" : ""} /> ${esc(o.label)}</label>`).join("")}
        </div>
      </div>
    `;

    if (!all.length) {
      container.innerHTML = statsHtml + deckSourceHtml + `
        <div class="quiz-empty">
          <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <p>${esc(t("no_cards"))}</p>
        </div>`;
      this.bindControls(container);
      return;
    }

    if (!pool.length) {
      container.innerHTML = statsHtml + deckSourceHtml + filterHtml + faceSettingsHtml + `
        <div class="quiz-empty">
          <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <p>${esc(t("all_caught_up"))}</p>
        </div>`;
      this.bindControls(container);
      return;
    }

    if (!state.quiz.current || !pool.find(c => c.id === state.quiz.current.id)) {
      state.quiz.current = pool[0];
      state.quiz.revealed = false;
    }
    const card = state.quiz.current;

    const renderField = (field) => {
      if (field === "word") return `<div class="flashcard-word">${esc(card.word)}</div>`;
      if (field === "translation") return `<div class="flashcard-translation">${esc(card.translation)}</div>`;
      if (field === "example" && card.example) return `<div class="flashcard-example">${esc(card.example)}</div>`;
      if (field === "exampleTranslation" && card.exampleTranslation) return `<div class="flashcard-example">${esc(card.exampleTranslation)}</div>`;
      return "";
    };

    const frontHtml = frontFields.map(renderField).join("");
    const backHtml = backFields.map(renderField).join("");

    const cardHtml = `
      <div class="flashcard">
        <div class="flashcard-lang">${esc(langName(card.src))} → ${esc(langName(card.tgt))}</div>
        ${frontHtml}
        ${card.transcription && state.settings.showTranscription && frontFields.includes("word") ? `<div class="flashcard-transcription">[${esc(card.transcription)}]</div>` : ""}
        <button class="icon-btn" id="quiz-speak" aria-label="Speak">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        </button>
        ${state.quiz.revealed ? `<div style="margin-top:12px;border-top:1px solid var(--border);padding-top:14px;width:100%;">${backHtml}</div>` : ""}
      </div>
      ${state.quiz.revealed ? `
        <div class="answer-buttons">
          <button class="answer-btn again" data-quality="0">${esc(t("again"))}</button>
          <button class="answer-btn hard"  data-quality="3">${esc(t("hard"))}</button>
          <button class="answer-btn good"  data-quality="4">${esc(t("good"))}</button>
          <button class="answer-btn easy"  data-quality="5">${esc(t("easy"))}</button>
        </div>
      ` : `<div class="answer-buttons" style="grid-template-columns:1fr;"><button class="btn btn-primary" id="quiz-reveal" style="padding:16px;">${esc(t("show_answer"))}</button></div>`}
    `;

    container.innerHTML = statsHtml + deckSourceHtml + filterHtml + faceSettingsHtml + cardHtml;
    this.bindControls(container);

    $("#quiz-speak")?.addEventListener("click", () => {
      if (!Speech.hasVoice(card.src)) { Reader.promptTTSInstall(card.src); return; }
      Speech.speak(card.word, card.src, { rate: 0.85 });
    });

    $("#quiz-reveal")?.addEventListener("click", () => {
      state.quiz.revealed = true;
      this.render();
    });

    $$(".answer-btn", container).forEach(btn => {
      btn.addEventListener("click", async () => {
        const q = parseInt(btn.dataset.quality, 10);
        const updated = SM2.review(card, q);
        await state.db.put("cards", updated);
        if (q > 0) state.quiz.current = null;
        state.quiz.revealed = false;
        await Backup.snapshot("srs-review");
        this.render();
      });
    });
  },

  bindControls(container) {
    // Language chips
    $$("[data-filter]", container).forEach(chip => {
      chip.addEventListener("click", () => {
        state.quiz.filterLang = chip.dataset.filter || null;
        state.quiz.current = null;
        this.render();
      });
    });
    // Deck source
    $("#deck-all")?.addEventListener("change", async (e) => {
      if (e.target.checked) {
        await Settings.save("deckTextIds", []);
      }
      this.render();
    });
    $$(".deck-text-cb", container).forEach(cb => {
      cb.addEventListener("change", async () => {
        const selected = $$(".deck-text-cb").filter(x => x.checked).map(x => x.value);
        await Settings.save("deckTextIds", selected);
        state.quiz.current = null;
        this.render();
      });
    });
    // Card face config
    $$(".front-field-cb", container).forEach(cb => {
      cb.addEventListener("change", async () => {
        const vals = $$(".front-field-cb").filter(x => x.checked).map(x => x.value);
        await Settings.save("frontFields", vals.length ? vals : ["word"]);
        this.render();
      });
    });
    $$(".back-field-cb", container).forEach(cb => {
      cb.addEventListener("change", async () => {
        const vals = $$(".back-field-cb").filter(x => x.checked).map(x => x.value);
        await Settings.save("backFields", vals.length ? vals : ["translation"]);
        this.render();
      });
    });
  },

  async showDeck() {
    const cards = await state.db.getAll("cards");
    $("#modal-title").textContent = `${t("deck")} (${cards.length})`;
    const body = $("#modal-body");
    if (!cards.length) {
      body.innerHTML = `<p style="color:var(--text-2);padding:20px 0;text-align:center;">${esc(t("no_cards"))}</p>`;
    } else {
      body.innerHTML = `
        <div style="max-height:50vh;overflow-y:auto;">
          ${cards.sort((a, b) => b.nextReview - a.nextReview).map(c => `
            <div class="backup-item" style="gap:10px;">
              <div style="flex:1;min-width:0;">
                <div style="font-weight:600;">${esc(c.word)}</div>
                <div style="font-size:12px;color:var(--text-2);">${esc(c.translation)} · ${esc(langName(c.src))}</div>
                <div style="font-size:11px;color:var(--text-2);">${new Date(c.nextReview).toLocaleDateString()}</div>
              </div>
              <button class="icon-btn-sm" data-delete-card="${esc(c.id)}" aria-label="Delete">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
              </button>
            </div>
          `).join("")}
        </div>
      `;
      $$("[data-delete-card]").forEach(btn => {
        btn.addEventListener("click", async () => {
          await state.db.delete("cards", btn.dataset.deleteCard);
          await Backup.snapshot("delete-card", { force: true });
          toast("Card deleted");
          this.showDeck();
        });
      });
    }
    UI.openModal();
    $("#modal-footer").innerHTML = `<button class="btn btn-secondary" id="modal-close-btn">${esc(t("done"))}</button>`;
    $("#modal-close-btn").addEventListener("click", () => UI.closeModal());
  }
};

/* ============================================================
   SECTION 16: Settings UI (grouped, i18n, TTS)
   ============================================================ */
const SettingsUI = {
  async render() {
    const container = $("#settings-content");
    const persistActive = await this.checkPersist();
    const usage = await this.getStorageUsage();
    const backups = await Backup.list();
    const langs = ["en", "ru", "es", "zh", "fr", "ja", "de"];
    const langNames = { en: "English", ru: "Русский", es: "Español", zh: "中文", fr: "Français", ja: "日本語", de: "Deutsch" };
    const accents = ["#3B82F6", "#10B981", "#EF4444", "#F59E0B", "#8B5CF6", "#EC4899"];
    const themes = [
      { key: "light", label: "Light" }, { key: "sepia", label: "Sepia" },
      { key: "dark", label: "Dark" }, { key: "amoled", label: "AMOLED" }
    ];

    // TTS voices for default lang (or all)
    const voiceOptions = state.speech.voices.slice(0, 50);

    container.innerHTML = `
      <!-- Interface language -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("interface_language"))}</div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("interface_language"))}</div>
          <select id="ui-lang-select" style="padding:8px;background:var(--surface-3);border:1px solid var(--border);border-radius:8px;">
            ${langs.map(l => `<option value="${l}" ${state.settings.uiLang === l ? "selected" : ""}>${langNames[l]}</option>`).join("")}
          </select>
        </div>
      </div>

      <!-- Appearance -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("appearance"))}</div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("theme"))}</div>
          <div class="theme-toggle">
            ${themes.map(th => `<button class="theme-btn ${state.settings.theme === th.key ? "selected" : ""}" data-theme="${th.key}">${th.label}</button>`).join("")}
          </div>
        </div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("accent"))}</div>
          <div class="color-row">
            ${accents.map(c => `<div class="color-dot ${state.settings.accent === c ? "selected" : ""}" style="background:${c}" data-accent="${c}"></div>`).join("")}
          </div>
        </div>
      </div>

      <!-- Typography -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("typography"))}</div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("font_size"))}: ${state.settings.fontSize}px</div>
          <input type="range" min="14" max="32" step="1" value="${state.settings.fontSize}" id="font-size-range" style="width:100%;accent-color:var(--accent-color);" />
        </div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("line_spacing"))}: ${state.settings.lineHeight}</div>
          <input type="range" min="1.2" max="2.4" step="0.1" value="${state.settings.lineHeight}" id="line-height-range" style="width:100%;accent-color:var(--accent-color);" />
        </div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("para_spacing"))}: ${state.settings.paraSpacing}px</div>
          <input type="range" min="8" max="48" step="2" value="${state.settings.paraSpacing}" id="para-spacing-range" style="width:100%;accent-color:var(--accent-color);" />
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("font_family"))}</div>
          <select id="font-family-select" style="padding:8px;background:var(--surface-3);border:1px solid var(--border);border-radius:8px;">
            <option value="sans" ${state.settings.fontFamily === "sans" ? "selected" : ""}>System Sans</option>
            <option value="serif" ${state.settings.fontFamily === "serif" ? "selected" : ""}>Serif</option>
            <option value="mono" ${state.settings.fontFamily === "mono" ? "selected" : ""}>Monospace</option>
          </select>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("text_align"))}</div>
          <div class="align-buttons">
            <button class="align-btn ${state.settings.textAlign === "left" ? "selected" : ""}" data-align="left" title="${esc(t("left"))}">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg>
            </button>
            <button class="align-btn ${state.settings.textAlign === "justify" ? "selected" : ""}" data-align="justify" title="${esc(t("justify"))}">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg>
            </button>
            <button class="align-btn ${state.settings.textAlign === "center" ? "selected" : ""}" data-align="center" title="${esc(t("center"))}">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="18" y1="18" x2="6" y2="18"/></svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Reader -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("reader"))}</div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("show_translation"))}</div>
          <label class="switch"><input type="checkbox" id="toggle-translation" ${state.settings.showTranslation ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("show_transcription"))}</div>
          <label class="switch"><input type="checkbox" id="toggle-transcription" ${state.settings.showTranscription ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("highlight_vocab"))}</div>
          <label class="switch"><input type="checkbox" id="toggle-vocab" ${state.settings.highlightVocabulary ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
      </div>

      <!-- TTS -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("tts_management"))}</div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("tts_engine"))}</div>
          <select id="tts-voice-select" style="max-width:60%;padding:8px;background:var(--surface-3);border:1px solid var(--border);border-radius:8px;">
            <option value="">Auto</option>
            ${voiceOptions.map(v => `<option value="${esc(v.voiceURI)}" ${state.settings.ttsVoiceURI === v.voiceURI ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}
          </select>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("tts_open_settings"))}</div>
          <button class="btn btn-ghost" id="tts-open-system" style="flex:0 0 auto;padding:8px 12px;">${esc(t("tts_open_settings"))}</button>
        </div>
        ${!state.speech.voices.length ? `<div class="settings-item"><div class="settings-item-sub">${esc(t("no_voice"))}</div></div>` : ""}
      </div>

      <!-- Data & Backup -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("data_backup"))}</div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label">${esc(t("storage_status"))}</div>
          <div class="settings-item-sub">
            Persistent: <strong style="color:${persistActive ? "#10B981" : "#F59E0B"}">${persistActive ? "Active" : "Inactive"}</strong><br/>
            ${usage.used} / ${usage.quota} (${usage.percent}%)
          </div>
          <div class="storage-bar"><div class="storage-fill" style="width:${usage.percent}%"></div></div>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("export_data"))}</div>
          <button class="btn btn-primary" id="btn-export" style="flex:0 0 auto;padding:10px 16px;">${esc(t("export_json"))}</button>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("import_backup"))}</div>
          <button class="btn btn-secondary" id="btn-import" style="flex:0 0 auto;padding:10px 16px;">${esc(t("import_json"))}</button>
          <input type="file" id="import-file" accept=".json,application/json" hidden />
        </div>
      </div>

      <!-- Backups -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("local_backups"))} (${backups.length})</div>
        ${backups.length ? backups.map(b => `
          <div class="backup-item">
            <div>
              <div style="font-weight:500;">${esc(b.reason || "auto")}</div>
              <div class="backup-time">${new Date(b.timestamp).toLocaleString()} · ${(b.delta.texts || []).length} texts, ${(b.delta.cards || []).length} cards</div>
            </div>
            <button class="btn btn-ghost" data-restore="${esc(b.id)}" style="flex:0 0 auto;padding:8px 12px;font-size:13px;">${esc(t("restore"))}</button>
          </div>
        `).join("") : `<div class="backup-item" style="color:var(--text-2);">${esc(t("no_backups"))}</div>`}
      </div>

      <div style="text-align:center;color:var(--text-2);font-size:12px;padding:10px 0 30px;">AnchoText · Offline PWA · v2.0</div>
    `;

    this.bind();
  },

  async checkPersist() {
    if (!navigator.storage || !navigator.storage.persisted) return false;
    try { return await navigator.storage.persisted(); } catch { return false; }
  },
  async getStorageUsage() {
    let used = 0, quota = 0;
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const est = await navigator.storage.estimate();
        used = est.usage || 0; quota = est.quota || 0;
      }
    } catch {}
    const fmt = (b) => b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(1) + " KB" : (b / 1048576).toFixed(1) + " MB";
    return { used: fmt(used), quota: fmt(quota), percent: quota ? Math.min(100, Math.round((used / quota) * 100)) : 0 };
  },

  bind() {
    // UI language
    $("#ui-lang-select")?.addEventListener("change", async (e) => {
      await Settings.save("uiLang", e.target.value);
      this.render();
      Nav.switch(Nav.currentTab || "settings");
    });
    // Theme
    $$("[data-theme]").forEach(btn => {
      if (!btn.classList.contains("theme-btn")) return;
      btn.addEventListener("click", async () => { await Settings.save("theme", btn.dataset.theme); this.render(); });
    });
    // Accent
    $$("[data-accent]").forEach(dot => {
      dot.addEventListener("click", async () => { await Settings.save("accent", dot.dataset.accent); this.render(); });
    });
    // Font size
    $("#font-size-range")?.addEventListener("input", (e) => {
      Settings.save("fontSize", parseInt(e.target.value, 10));
      e.target.closest(".settings-item").querySelector(".settings-item-label").textContent = `${t("font_size")}: ${e.target.value}px`;
    });
    // Line height
    $("#line-height-range")?.addEventListener("input", (e) => {
      Settings.save("lineHeight", parseFloat(e.target.value));
      e.target.closest(".settings-item").querySelector(".settings-item-label").textContent = `${t("line_spacing")}: ${e.target.value}`;
    });
    // Para spacing
    $("#para-spacing-range")?.addEventListener("input", (e) => {
      Settings.save("paraSpacing", parseInt(e.target.value, 10));
      e.target.closest(".settings-item").querySelector(".settings-item-label").textContent = `${t("para_spacing")}: ${e.target.value}px`;
    });
    // Font family
    $("#font-family-select")?.addEventListener("change", (e) => Settings.save("fontFamily", e.target.value));
    // Align
    $$("[data-align]").forEach(btn => {
      btn.addEventListener("click", async () => { await Settings.save("textAlign", btn.dataset.align); this.render(); });
    });
    // Toggles
    $("#toggle-translation")?.addEventListener("change", (e) => Settings.save("showTranslation", e.target.checked));
    $("#toggle-transcription")?.addEventListener("change", (e) => Settings.save("showTranscription", e.target.checked));
    $("#toggle-vocab")?.addEventListener("change", (e) => Settings.save("highlightVocabulary", e.target.checked));
    // TTS voice
    $("#tts-voice-select")?.addEventListener("change", (e) => Settings.save("ttsVoiceURI", e.target.value));
    // TTS open system settings
    $("#tts-open-system")?.addEventListener("click", () => {
      try { window.open("intent:#Intent;action=com.android.settings.TTS_SETTINGS;end", "_blank"); } catch {}
      try { window.location.href = "App-Prefs:TextToSpeech"; } catch {}
      toast("Settings → Accessibility → Text-to-Speech", 4000);
    });
    // Export
    $("#btn-export")?.addEventListener("click", async () => { await Backup.exportAll(); toast(t("export_done")); });
    // Import
    $("#btn-import")?.addEventListener("click", () => $("#import-file").click());
    $("#import-file")?.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        await Backup.importAll(file);
        await Settings.load();
        toast(t("import_done"));
        this.render();
        Library.render();
      } catch (err) { toast("Import failed: " + err.message, 4000); }
      e.target.value = "";
    });
    // Restore
    $$("[data-restore]").forEach(btn => {
      btn.addEventListener("click", async () => {
        if (!confirm(t("restore_confirm"))) return;
        try {
          await Backup.restore(btn.dataset.restore);
          await Settings.load();
          toast("Restored");
          this.render();
          Library.render();
        } catch (err) { toast("Restore failed: " + err.message, 4000); }
      });
    });
  }
};

/* ============================================================
   SECTION 17: Modal Helpers
   ============================================================ */
const UI = {
  openModal() {
    $("#modal-backdrop").hidden = false;
    $("#modal").hidden = false;
    $("#modal").setAttribute("aria-hidden", "false");
  },
  closeModal() {
    $("#modal-backdrop").hidden = true;
    $("#modal").hidden = true;
    $("#modal").setAttribute("aria-hidden", "true");
  }
};

/* ============================================================
   SECTION 18: Add Text Wizard
   ============================================================ */
const AddWizard = {
  step: 1,
  data: { src: "", tgt: "", title: "", sentences: [], words: [] },
  open() {
    this.step = 1;
    this.data = { src: "", tgt: "", title: "", sentences: [], words: [] };
    this.render();
  },
  render() {
    $("#modal-title").textContent = `${t("create_step")} — ${this.step}/3`;
    const body = $("#modal-body");
    const footer = $("#modal-footer");
    if (this.step === 1) {
      body.innerHTML = `
        <div class="wizard-steps"><div class="wizard-step active"></div><div class="wizard-step"></div><div class="wizard-step"></div></div>
        <div class="row">
          <div class="field"><label>Source</label><input id="wiz-src" placeholder="en" value="${esc(this.data.src)}" /></div>
          <div class="field"><label>Target</label><input id="wiz-tgt" placeholder="ru" value="${esc(this.data.tgt)}" /></div>
        </div>
        <div class="field"><label>${esc(t("add_text"))}</label><input id="wiz-title" placeholder="Title" value="${esc(this.data.title)}" /></div>
      `;
      footer.innerHTML = `<button class="btn btn-ghost" id="wiz-cancel">${esc(t("cancel"))}</button><button class="btn btn-primary" id="wiz-next">${esc(t("next"))}</button>`;
    } else if (this.step === 2) {
      body.innerHTML = `
        <div class="wizard-steps"><div class="wizard-step active"></div><div class="wizard-step active"></div><div class="wizard-step"></div></div>
        <p class="hint">Format: <code>original|translation</code></p>
        <div class="field"><textarea id="wiz-sentences" style="min-height:160px;" placeholder="Hello, world!|Привет, мир!">${esc(this.data.sentences.map(p => p.join("|")).join("\n"))}</textarea></div>
      `;
      footer.innerHTML = `<button class="btn btn-ghost" id="wiz-back">${esc(t("back"))}</button><button class="btn btn-primary" id="wiz-next">${esc(t("next"))}</button>`;
    } else {
      const wordRows = this.data.words.map((w, i) => `
        <tr>
          <td>${esc(w.word)}</td>
          <td><input data-wid="${i}" data-field="transcription" value="${esc(w.transcription)}" /></td>
          <td><input data-wid="${i}" data-field="translation" value="${esc(w.translation)}" /></td>
        </tr>
      `).join("");
      body.innerHTML = `
        <div class="wizard-steps"><div class="wizard-step active"></div><div class="wizard-step active"></div><div class="wizard-step active"></div></div>
        <div style="max-height:40vh;overflow-y:auto;">
          <table class="word-table">
            <thead><tr><th>Word</th><th>Transcription</th><th>Translation</th></tr></thead>
            <tbody>${wordRows || `<tr><td colspan="3" style="text-align:center;padding:16px;color:var(--text-2);">No words.</td></tr>`}</tbody>
          </table>
        </div>
      `;
      footer.innerHTML = `<button class="btn btn-ghost" id="wiz-back">${esc(t("back"))}</button><button class="btn btn-primary" id="wiz-save">${esc(t("save"))}</button>`;
    }
    this.bind();
    UI.openModal();
  },
  bind() {
    $("#modal-close")?.addEventListener("click", () => UI.closeModal());
    $("#wiz-cancel")?.addEventListener("click", () => UI.closeModal());
    $("#wiz-next")?.addEventListener("click", () => {
      if (this.step === 1) {
        const src = $("#wiz-src").value.trim();
        const tgt = $("#wiz-tgt").value.trim();
        const title = $("#wiz-title").value.trim();
        if (!src || !tgt) { toast("Both language codes required"); return; }
        this.data.src = src; this.data.tgt = tgt; this.data.title = title || `${src} → ${tgt}`;
        this.step = 2; this.render();
      } else if (this.step === 2) {
        const raw = $("#wiz-sentences").value.trim();
        if (!raw) { toast("Enter at least one pair"); return; }
        const lines = raw.split("\n").map(l => l.trim()).filter(Boolean);
        const pairs = [];
        for (const line of lines) {
          const parts = line.split("|").map(p => p.trim());
          if (parts.length < 2 || !parts[0] || !parts[1]) { toast(`Invalid line: "${line}"`); return; }
          pairs.push([parts[0], parts[1]]);
        }
        this.data.sentences = pairs;
        const seen = new Map();
        for (const [srcSent] of pairs) {
          tokenize(srcSent, this.data.src).forEach(tok => {
            if (!tok.isWord) return;
            const key = tok.text.toLowerCase();
            if (!seen.has(key)) seen.set(key, { word: tok.text, transcription: "", translation: "" });
          });
        }
        this.data.words = [...seen.values()];
        this.step = 3; this.render();
      }
    });
    $("#wiz-back")?.addEventListener("click", () => { if (this.step > 1) { this.step--; this.render(); } });
    $("#wiz-save")?.addEventListener("click", async () => {
      $$("[data-wid]").forEach(input => {
        const i = parseInt(input.dataset.wid, 10);
        this.data.words[i][input.dataset.field] = input.value.trim();
      });
      const json = {
        src: this.data.src, tgt: this.data.tgt,
        s: this.data.sentences,
        w: this.data.words.map(w => [w.word, w.transcription, w.translation])
      };
      try {
        await Library.addTextFromJSON(json, this.data.title);
        toast(t("text_saved"));
        UI.closeModal();
        Library.render();
      } catch (err) { toast("Save failed: " + err.message, 4000); }
    });
  }
};

function openAddMenu() {
  $("#modal-title").textContent = t("add_text");
  $("#modal-body").innerHTML = `
    <button class="btn btn-secondary" id="add-json" style="width:100%;margin-bottom:10px;padding:16px;">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      ${esc(t("load_json"))}
    </button>
    <button class="btn btn-secondary" id="add-wizard" style="width:100%;padding:16px;">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      ${esc(t("create_step"))}
    </button>
    <input type="file" id="json-file" accept=".json,application/json" hidden />
  `;
  $("#modal-footer").innerHTML = `<button class="btn btn-ghost" id="add-cancel">${esc(t("cancel"))}</button>`;
  UI.openModal();
  $("#add-cancel").addEventListener("click", () => UI.closeModal());
  $("#add-json").addEventListener("click", () => $("#json-file").click());
  $("#json-file").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const text = await file.text();
      const json = JSON.parse(text);
      await Library.addTextFromJSON(json, file.name.replace(/\.json$/i, ""));
      toast(t("text_saved"));
      UI.closeModal();
      Library.render();
    } catch (err) { toast("Failed: " + err.message, 4000); }
    e.target.value = "";
  });
  $("#add-wizard").addEventListener("click", () => AddWizard.open());
}

/* ============================================================
   SECTION 19: Bootstrap
   ============================================================ */
async function bootstrap() {
  if (navigator.storage && navigator.storage.persist) {
    try { await navigator.storage.persist(); } catch {}
  }
  await state.db.open();
  await Settings.load();
  state.cards = await state.db.getAll("cards");
  const texts = await state.db.getAll("texts");
  if (!texts.length) {
    await Library.createDemoText();
    await Backup.snapshot("seed-demo", { force: true });
  }
  Speech.loadVoices();
  if (state.speech.synth.onvoiceschanged !== undefined) {
    state.speech.synth.onvoiceschanged = () => Speech.loadVoices();
  }
  if ("serviceWorker" in navigator) {
    try { await navigator.serviceWorker.register("./sw.js"); } catch (e) { console.warn(e); }
  }
  Nav.currentTab = "library";
  Nav.switch("library");
  if (state.settings.speed) {
    const sel = $("#speed-select");
    if (sel) sel.value = String(state.settings.speed);
    Reader.rate = parseFloat(state.settings.speed) || 1;
  }
}

/* ============================================================
   SECTION 20: Event Wiring
   ============================================================ */
function wireEvents() {
  $$(".tab").forEach(tab => tab.addEventListener("click", () => { Nav.currentTab = tab.dataset.tab; Nav.switch(tab.dataset.tab); }));
  $("#btn-library-settings").addEventListener("click", () => { Nav.currentTab = "settings"; Nav.switch("settings"); });
  $("#fab-add").addEventListener("click", openAddMenu);
  $("#reader-back").addEventListener("click", () => Reader.close());
  $("#btn-prev").addEventListener("click", () => Reader.prev());
  $("#btn-next").addEventListener("click", () => Reader.next());
  $("#btn-play").addEventListener("click", () => Reader.togglePlay());
  $("#speed-select").addEventListener("change", (e) => Reader.setRate(e.target.value));
  $("#reader-settings").addEventListener("click", openReaderSettings);
  $("#word-sheet-backdrop").addEventListener("click", () => WordSheet.close());
  $("#modal-close").addEventListener("click", () => UI.closeModal());
  $("#modal-backdrop").addEventListener("click", () => UI.closeModal());
  $("#btn-quiz-deck").addEventListener("click", () => Quiz.showDeck());

  let startY = 0;
  const sheet = $("#word-sheet");
  sheet.addEventListener("touchstart", (e) => { startY = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener("touchend", (e) => {
    if (e.changedTouches[0].clientY - startY > 80) WordSheet.close();
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if ($("#reader-view").classList.contains("hidden")) return;
    if (e.key === " ") { e.preventDefault(); Reader.togglePlay(); }
    if (e.key === "ArrowLeft") Reader.prev();
    if (e.key === "ArrowRight") Reader.next();
    if (e.key === "Escape") {
      if (!$("#word-sheet").hidden) WordSheet.close();
      else if (!$("#modal").hidden) UI.closeModal();
      else if (Selection.isActive()) Selection.hide();
      else Reader.close();
    }
  });
}

function openReaderSettings() {
  $("#modal-title").textContent = t("reader");
  const body = $("#modal-body");
  body.innerHTML = `
    <div class="field">
      <label>${esc(t("theme"))}</label>
      <div class="theme-toggle">
        ${["light","sepia","dark","amoled"].map(th => `<button class="theme-btn ${state.settings.theme === th ? "selected" : ""}" data-rtheme="${th}">${th}</button>`).join("")}
      </div>
    </div>
    <div class="field">
      <label>${esc(t("font_size"))}: ${state.settings.fontSize}px</label>
      <input type="range" min="14" max="32" step="1" value="${state.settings.fontSize}" id="r-font-size" style="width:100%;accent-color:var(--accent-color);" />
    </div>
    <div class="field">
      <label>${esc(t("line_spacing"))}: ${state.settings.lineHeight}</label>
      <input type="range" min="1.2" max="2.4" step="0.1" value="${state.settings.lineHeight}" id="r-line-height" style="width:100%;accent-color:var(--accent-color);" />
    </div>
    <div class="field">
      <label>${esc(t("font_family"))}</label>
      <select id="r-font-family" style="width:100%;padding:10px;background:var(--surface-3);border:1px solid var(--border);border-radius:8px;">
        <option value="sans" ${state.settings.fontFamily === "sans" ? "selected" : ""}>System Sans</option>
        <option value="serif" ${state.settings.fontFamily === "serif" ? "selected" : ""}>Serif</option>
        <option value="mono" ${state.settings.fontFamily === "mono" ? "selected" : ""}>Monospace</option>
      </select>
    </div>
    <div class="settings-item" style="padding:10px 0;border:none;">
      <div class="settings-item-label">${esc(t("show_translation"))}</div>
      <label class="switch"><input type="checkbox" id="r-show-trans" ${state.settings.showTranslation ? "checked" : ""} /><span class="switch-track"></span></label>
    </div>
    <div class="settings-item" style="padding:10px 0;border:none;">
      <div class="settings-item-label">${esc(t("show_transcription"))}</div>
      <label class="switch"><input type="checkbox" id="r-show-tr" ${state.settings.showTranscription ? "checked" : ""} /><span class="switch-track"></span></label>
    </div>
    <div class="settings-item" style="padding:10px 0;border:none;">
      <div class="settings-item-label">${esc(t("highlight_vocab"))}</div>
      <label class="switch"><input type="checkbox" id="r-show-vocab" ${state.settings.highlightVocabulary ? "checked" : ""} /><span class="switch-track"></span></label>
    </div>
  `;
  $("#modal-footer").innerHTML = `<button class="btn btn-secondary" id="r-close">${esc(t("done"))}</button>`;
  UI.openModal();
  $$("[data-rtheme]").forEach(btn => {
    btn.addEventListener("click", async () => {
      await Settings.save("theme", btn.dataset.rtheme);
      $$("[data-rtheme]").forEach(b => b.classList.toggle("selected", b === btn));
    });
  });
  $("#r-font-size").addEventListener("input", (e) => {
    Settings.save("fontSize", parseInt(e.target.value, 10));
    e.target.closest(".field").querySelector("label").textContent = `${t("font_size")}: ${e.target.value}px`;
    Reader.render();
  });
  $("#r-line-height").addEventListener("input", (e) => {
    Settings.save("lineHeight", parseFloat(e.target.value));
    e.target.closest(".field").querySelector("label").textContent = `${t("line_spacing")}: ${e.target.value}`;
  });
  $("#r-font-family").addEventListener("change", (e) => { Settings.save("fontFamily", e.target.value); Reader.render(); });
  $("#r-show-trans").addEventListener("change", (e) => { Settings.save("showTranslation", e.target.checked); Reader.render(); });
  $("#r-show-tr").addEventListener("change", (e) => { Settings.save("showTranscription", e.target.checked); });
  $("#r-show-vocab").addEventListener("change", (e) => { Settings.save("highlightVocabulary", e.target.checked); Reader.render(); });
  $("#r-close").addEventListener("click", () => UI.closeModal());
}

/* ============================================================
   SECTION 21: Boot
   ============================================================ */
window.addEventListener("DOMContentLoaded", async () => {
  wireEvents();
  try { await bootstrap(); }
  catch (e) { console.error("Bootstrap failed:", e); toast("Init error: " + e.message, 6000); }
});