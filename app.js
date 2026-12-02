/* ============================================================
   AnchoText v4.0 — 100% offline multilingual reader PWA
   Changes:
   - Custom design system for all form controls (CSS)
   - Top bars removed; controls integrated into workspaces
   - Library: nested sublist visuals; Settings icon removed
   - Read: recent texts view; translation toggle uses Lucide
     Languages SVG; reader settings moved into player bar as
     compact popover; IPA toggle functional; quick translation
     toggle on player bar
   - Quiz: state machine (Setup ↔ Active Flashcard); 5 card-face
     fields; new defaults
   - Settings: logical grouping, live preview, dictionary app +
     online service presets with custom management, cross-platform
     TTS settings handling
   ============================================================ */

const I18N = {
  en: { library: "Library", read: "Read", quiz: "Quiz", settings: "Settings", recent_texts: "Recent texts", no_texts: "No texts yet. Tap + to add your first text.", lookup: "Look up", share: "Share", copy: "Copy", add_to_study: "Add to study list", due_now: "Due now", total_cards: "Total cards", all: "All", show_answer: "Show answer", again: "Again", hard: "Difficult", good: "Good", easy: "Easy", no_cards: "No cards yet. Add words from the reader by tapping them.", all_caught_up: "All caught up! No cards due right now.", deck: "Deck", card_faces: "Card faces", front: "Front", back: "Back", target_word: "Word", word_transcription: "Word Transcription", word_translation: "Word Translation", sentence: "Sentence", sentence_translation: "Sentence Translation", deck_source: "Deck source", all_texts: "All texts", appearance: "Appearance", theme: "Theme", accent: "Accent color", typography: "Typography", font_size: "Font size", font_family: "Font family", line_spacing: "Line spacing", para_spacing: "Paragraph spacing", text_align: "Text alignment", left: "Left", justify: "Justify", center: "Center", reader: "Reader", reader_settings: "Reader settings", show_translation: "Show line-by-line translation", show_transcription: "Show transcription in dictionary", highlight_vocab: "Highlight vocabulary words", interface_language: "Interface language", data_backup: "Data & Backup", storage_status: "Storage status", export_data: "Export all data", import_backup: "Import backup", local_backups: "Local Backups", no_backups: "No backups yet.", tts_management: "Text-to-Speech", tts_engine: "Preferred TTS voice", tts_missing: "No voice available for this language", tts_open_settings: "Open system TTS settings", restore: "Restore", export_json: "Export JSON", import_json: "Import JSON", done: "Done", cancel: "Cancel", save: "Save", next: "Next", back: "Back", add_text: "Add Text", load_json: "Load prepared JSON", create_step: "Create step by step", already_in_srs: "Already in SRS deck", add_to_srs: "Add to SRS", enter_translation: "Enter translation...", not_in_dict: "Not in the text dictionary. You can add a translation:", text_saved: "Text saved!", added_to_srs: "Added to SRS deck", delete_text: "Delete this text?", text_deleted: "Text deleted", export_done: "Backup exported", import_done: "Backup imported successfully", restore_confirm: "Restore this backup? Current data will be replaced.", no_voice: "No voice installed for this language. Install a language pack in system settings.", demo_title: "Demo: English Basics", app_title: "AnchoText", open_dictionary_app: "Dictionary app", open_online: "Online service", fallback_no_data: "No dictionary data for this word. Use an external service:", settings_external: "External dictionaries", dict_app: "Dictionary app", dict_app_custom: "Custom URL scheme", online_service: "Online service URL", save_custom: "Save custom", missing_word: "Word not found in dictionary", start_quiz: "Start", quiz_back: "Back", setup_quiz: "Quiz setup", preset: "Preset", custom: "Custom", add_custom: "Add custom", delete: "Delete", active: "Active", preview_text: "The quick brown fox jumps over the lazy dog.", preview_trans: "/ðə kwɪk braʊn fɒks dʒʌmps ˈəʊvə ðə ˈleɪzi dɒɡ/", preview_tgt: "Быстрая коричневая лиса прыгает через ленивую собаку." },
  ru: { library: "Библиотека", read: "Чтение", quiz: "Карточки", settings: "Настройки", recent_texts: "Недавние тексты", no_texts: "Пока нет текстов. Нажмите +, чтобы добавить первый.", lookup: "Перевод", share: "Поделиться", copy: "Копировать", add_to_study: "В список изучения", due_now: "К повторению", total_cards: "Всего карточек", all: "Все", show_answer: "Показать ответ", again: "Снова", hard: "Сложно", good: "Хорошо", easy: "Легко", no_cards: "Пока нет карточек. Добавляйте слова из режима чтения.", all_caught_up: "Всё повторено! Нет карточек к повторению.", deck: "Колода", card_faces: "Поля карточки", front: "Лицо", back: "Обратная сторона", target_word: "Слово", word_transcription: "Транскрипция слова", word_translation: "Перевод слова", sentence: "Предложение", sentence_translation: "Перевод предложения", deck_source: "Источник колоды", all_texts: "Все тексты", appearance: "Внешний вид", theme: "Тема", accent: "Акцентный цвет", typography: "Типографика", font_size: "Размер шрифта", font_family: "Шрифт", line_spacing: "Межстрочный интервал", para_spacing: "Отступ между абзацами", text_align: "Выравнивание", left: "По левому", justify: "По ширине", center: "По центру", reader: "Чтение", reader_settings: "Настройки чтения", show_translation: "Показывать перевод строк", show_transcription: "Показывать транскрипцию", highlight_vocab: "Подсвечивать изученные слова", interface_language: "Язык интерфейса", data_backup: "Данные и резервные копии", storage_status: "Статус хранилища", export_data: "Экспорт всех данных", import_backup: "Импорт резервной копии", local_backups: "Локальные копии", no_backups: "Резервных копий пока нет.", tts_management: "Синтез речи", tts_engine: "Предпочитаемый голос", tts_missing: "Нет голоса для этого языка", tts_open_settings: "Открыть настройки TTS", restore: "Восстановить", export_json: "Экспорт JSON", import_json: "Импорт JSON", done: "Готово", cancel: "Отмена", save: "Сохранить", next: "Далее", back: "Назад", add_text: "Добавить текст", load_json: "Загрузить готовый JSON", create_step: "Создать пошагово", already_in_srs: "Уже в колоде", add_to_srs: "В колоду", enter_translation: "Введите перевод...", not_in_dict: "Нет в словаре текста. Можно добавить перевод:", text_saved: "Текст сохранён!", added_to_srs: "Добавлено в колоду", delete_text: "Удалить этот текст?", text_deleted: "Текст удалён", export_done: "Копия экспортирована", import_done: "Копия импортирована", restore_confirm: "Восстановить копию? Текущие данные будут заменены.", no_voice: "Нет установленного голоса для этого языка. Установите языковой пакет в настройках системы.", demo_title: "Демо: Английский базовый", app_title: "AnchoText", open_dictionary_app: "Приложение-словарь", open_online: "Онлайн-сервис", fallback_no_data: "Нет данных в словаре для этого слова. Используйте внешний сервис:", settings_external: "Внешние словари", dict_app: "Приложение-словарь", dict_app_custom: "Своя URL-схема", online_service: "URL онлайн-сервиса", save_custom: "Сохранить", missing_word: "Слово не найдено в словаре", start_quiz: "Начать", quiz_back: "Назад", setup_quiz: "Настройка карточек", preset: "Пресет", custom: "Свой", add_custom: "Добавить свой", delete: "Удалить", active: "Активен", preview_text: "Быстрая коричневая лиса прыгает через ленивую собаку.", preview_trans: "/ˈbɨstrəjə kərˈitɕnʲɪvəjə lʲɪˈsa prɨˈɡaɪt tɕɪrʲɪz lʲɪˈnʲivuju sɐˈbakʊ/", preview_tgt: "The quick brown fox jumps over the lazy dog." },
  es: { library: "Biblioteca", read: "Leer", quiz: "Tarjetas", settings: "Ajustes", recent_texts: "Textos recientes", no_texts: "Aún no hay textos. Pulsa + para añadir el primero.", lookup: "Buscar", share: "Compartir", copy: "Copiar", add_to_study: "Añadir a estudio", due_now: "Para repasar", total_cards: "Total tarjetas", all: "Todas", show_answer: "Mostrar respuesta", again: "Otra vez", hard: "Difícil", good: "Bien", easy: "Fácil", no_cards: "Aún no hay tarjetas. Añade palabras desde el lector.", all_caught_up: "¡Todo repasado!", deck: "Mazo", card_faces: "Caras de tarjeta", front: "Frente", back: "Reverso", target_word: "Palabra", word_transcription: "Transcripción de la palabra", word_translation: "Traducción de la palabra", sentence: "Oración", sentence_translation: "Traducción de la oración", deck_source: "Fuente del mazo", all_texts: "Todos los textos", appearance: "Apariencia", theme: "Tema", accent: "Color de acento", typography: "Tipografía", font_size: "Tamaño de fuente", font_family: "Fuente", line_spacing: "Interlineado", para_spacing: "Espaciado entre párrafos", text_align: "Alineación", left: "Izquierda", justify: "Justificado", center: "Centro", reader: "Lector", reader_settings: "Ajustes del lector", show_translation: "Mostrar traducción por línea", show_transcription: "Mostrar transcripción", highlight_vocab: "Resaltar vocabulario", interface_language: "Idioma de la interfaz", data_backup: "Datos y copias", storage_status: "Estado del almacenamiento", export_data: "Exportar todos los datos", import_backup: "Importar copia", local_backups: "Copias locales", no_backups: "Aún no hay copias.", tts_management: "Texto a voz", tts_engine: "Voz preferida", tts_missing: "No hay voz para este idioma", tts_open_settings: "Abrir ajustes de TTS del sistema", restore: "Restaurar", export_json: "Exportar JSON", import_json: "Importar JSON", done: "Hecho", cancel: "Cancelar", save: "Guardar", next: "Siguiente", back: "Atrás", add_text: "Añadir texto", load_json: "Cargar JSON preparado", create_step: "Crear paso a paso", already_in_srs: "Ya en el mazo", add_to_srs: "Añadir al mazo", enter_translation: "Introduce traducción...", not_in_dict: "No está en el diccionario del texto. Puedes añadir traducción:", text_saved: "¡Texto guardado!", added_to_srs: "Añadido al mazo", delete_text: "¿Eliminar este texto?", text_deleted: "Texto eliminado", export_done: "Copia exportada", import_done: "Copia importada", restore_confirm: "¿Restaurar copia? Se reemplazarán los datos actuales.", no_voice: "No hay voz instalada para este idioma. Instala un paquete en ajustes del sistema.", demo_title: "Demo: Inglés básico", app_title: "AnchoText", open_dictionary_app: "App de diccionario", open_online: "Servicio en línea", fallback_no_data: "No hay datos de diccionario para esta palabra. Usa un servicio externo:", settings_external: "Diccionarios externos", dict_app: "App de diccionario", dict_app_custom: "Esquema de URL personalizado", online_service: "URL del servicio en línea", save_custom: "Guardar", missing_word: "Palabra no encontrada en el diccionario", start_quiz: "Empezar", quiz_back: "Atrás", setup_quiz: "Configurar tarjetas", preset: "Preajuste", custom: "Personalizado", add_custom: "Añadir personalizado", delete: "Eliminar", active: "Activo", preview_text: "El veloz murciélago hindú comía feliz cardillo y kiwi.", preview_trans: "/el βeˈloθ muɾˈθjelaɣo inˈdu koˈmia feˈliθ kaɾˈdiʎo i ˈkiwi/", preview_tgt: "The quick Hindu bat happily ate cardillo and kiwi." },
  zh: { library: "书库", read: "阅读", quiz: "测验", settings: "设置", recent_texts: "最近阅读", no_texts: "还没有文本。点击 + 添加第一篇。", lookup: "查词", share: "分享", copy: "复制", add_to_study: "加入学习", due_now: "待复习", total_cards: "总卡片", all: "全部", show_answer: "显示答案", again: "重来", hard: "困难", good: "良好", easy: "简单", no_cards: "还没有卡片。在阅读中点击单词添加。", all_caught_up: "全部复习完成！", deck: "卡组", card_faces: "卡片面", front: "正面", back: "背面", target_word: "单词", word_transcription: "单词注音", word_translation: "单词翻译", sentence: "例句", sentence_translation: "例句翻译", deck_source: "卡组来源", all_texts: "全部文本", appearance: "外观", theme: "主题", accent: "强调色", typography: "排版", font_size: "字号", font_family: "字体", line_spacing: "行距", para_spacing: "段落间距", text_align: "对齐", left: "左对齐", justify: "两端对齐", center: "居中", reader: "阅读器", reader_settings: "阅读设置", show_translation: "显示逐行翻译", show_transcription: "显示音标", highlight_vocab: "高亮词汇", interface_language: "界面语言", data_backup: "数据与备份", storage_status: "存储状态", export_data: "导出全部数据", import_backup: "导入备份", local_backups: "本地备份", no_backups: "暂无备份。", tts_management: "语音合成", tts_engine: "首选语音", tts_missing: "此语言没有可用语音", tts_open_settings: "打开系统语音设置", restore: "恢复", export_json: "导出 JSON", import_json: "导入 JSON", done: "完成", cancel: "取消", save: "保存", next: "下一步", back: "返回", add_text: "添加文本", load_json: "加载 JSON", create_step: "分步创建", already_in_srs: "已在卡组中", add_to_srs: "加入卡组", enter_translation: "输入翻译...", not_in_dict: "文本词典中无此词。可添加翻译：", text_saved: "文本已保存！", added_to_srs: "已加入卡组", delete_text: "删除此文本？", text_deleted: "文本已删除", export_done: "备份已导出", import_done: "备份已导入", restore_confirm: "恢复此备份？当前数据将被替换。", no_voice: "此语言未安装语音。请在系统设置中安装语言包。", demo_title: "演示：英语基础", app_title: "AnchoText", open_dictionary_app: "词典应用", open_online: "在线服务", fallback_no_data: "词典中无此词。请使用外部服务：", settings_external: "外部词典", dict_app: "词典应用", dict_app_custom: "自定义 URL 方案", online_service: "在线服务 URL", save_custom: "保存", missing_word: "词典中未找到单词", start_quiz: "开始", quiz_back: "返回", setup_quiz: "卡片设置", preset: "预设", custom: "自定义", add_custom: "添加自定义", delete: "删除", active: "激活", preview_text: "敏捷的棕色狐狸跳过懒惰的狗。", preview_trans: "/mǐnjié de zōngsè húli tiàoguò lǎnduò de gǒu/", preview_tgt: "The quick brown fox jumps over the lazy dog." },
  fr: { library: "Bibliothèque", read: "Lire", quiz: "Cartes", settings: "Réglages", recent_texts: "Textes récents", no_texts: "Pas encore de textes. Appuyez sur + pour ajouter le premier.", lookup: "Rechercher", share: "Partager", copy: "Copier", add_to_study: "Ajouter à l'étude", due_now: "À réviser", total_cards: "Total cartes", all: "Toutes", show_answer: "Afficher la réponse", again: "Encore", hard: "Difficile", good: "Bien", easy: "Facile", no_cards: "Pas encore de cartes. Ajoutez des mots depuis le lecteur.", all_caught_up: "Tout est révisé !", deck: "Paquet", card_faces: "Faces des cartes", front: "Recto", back: "Verso", target_word: "Mot", word_transcription: "Transcription du mot", word_translation: "Traduction du mot", sentence: "Phrase", sentence_translation: "Traduction de la phrase", deck_source: "Source du paquet", all_texts: "Tous les textes", appearance: "Apparence", theme: "Thème", accent: "Couleur d'accent", typography: "Typographie", font_size: "Taille de police", font_family: "Police", line_spacing: "Interligne", para_spacing: "Espacement des paragraphes", text_align: "Alignement", left: "Gauche", justify: "Justifié", center: "Centré", reader: "Lecteur", reader_settings: "Réglages du lecteur", show_translation: "Afficher la traduction ligne par ligne", show_transcription: "Afficher la transcription", highlight_vocab: "Surligner le vocabulaire", interface_language: "Langue de l'interface", data_backup: "Données et sauvegardes", storage_status: "État du stockage", export_data: "Exporter toutes les données", import_backup: "Importer une sauvegarde", local_backups: "Sauvegardes locales", no_backups: "Aucune sauvegarde.", tts_management: "Synthèse vocale", tts_engine: "Voix préférée", tts_missing: "Aucune voix pour cette langue", tts_open_settings: "Ouvrir les réglages TTS du système", restore: "Restaurer", export_json: "Exporter JSON", import_json: "Importer JSON", done: "Terminé", cancel: "Annuler", save: "Enregistrer", next: "Suivant", back: "Retour", add_text: "Ajouter un texte", load_json: "Charger un JSON", create_step: "Créer étape par étape", already_in_srs: "Déjà dans le paquet", add_to_srs: "Ajouter au paquet", enter_translation: "Saisir la traduction...", not_in_dict: "Absent du dictionnaire du texte. Ajoutez une traduction :", text_saved: "Texte enregistré !", added_to_srs: "Ajouté au paquet", delete_text: "Supprimer ce texte ?", text_deleted: "Texte supprimé", export_done: "Sauvegarde exportée", import_done: "Sauvegarde importée", restore_confirm: "Restaurer cette sauvegarde ? Les données actuelles seront remplacées.", no_voice: "Aucune voix installée pour cette langue. Installez un pack dans les réglages système.", demo_title: "Démo : Anglais de base", app_title: "AnchoText", open_dictionary_app: "App dictionnaire", open_online: "Service en ligne", fallback_no_data: "Aucune donnée de dictionnaire pour ce mot. Utilisez un service externe :", settings_external: "Dictionnaires externes", dict_app: "App dictionnaire", dict_app_custom: "Schéma d'URL personnalisé", online_service: "URL du service en ligne", save_custom: "Enregistrer", missing_word: "Mot introuvable dans le dictionnaire", start_quiz: "Commencer", quiz_back: "Retour", setup_quiz: "Configurer les cartes", preset: "Préréglage", custom: "Personnalisé", add_custom: "Ajouter personnalisé", delete: "Supprimer", active: "Actif", preview_text: "Le vif renard brun saute par-dessus le chien paresseux.", preview_trans: "/lə vif ʁənaʁ bʁœ̃ sot paʁdəsy lə ʃjɛ̃ paʁɛsø/", preview_tgt: "The quick brown fox jumps over the lazy dog." },
  ja: { library: "ライブラリ", read: "読む", quiz: "クイズ", settings: "設定", recent_texts: "最近のテキスト", no_texts: "テキストがありません。+ を押して追加してください。", lookup: "調べる", share: "共有", copy: "コピー", add_to_study: "学習に追加", due_now: "復習待ち", total_cards: "カード総数", all: "すべて", show_answer: "答えを表示", again: "もう一度", hard: "難しい", good: "普通", easy: "簡単", no_cards: "カードがありません。リーダーで単語をタップして追加してください。", all_caught_up: "すべて復習済みです！", deck: "デッキ", card_faces: "カード面", front: "表", back: "裏", target_word: "単語", word_transcription: "単語の発音", word_translation: "単語の翻訳", sentence: "例文", sentence_translation: "例文の翻訳", deck_source: "デッキのソース", all_texts: "すべてのテキスト", appearance: "外観", theme: "テーマ", accent: "アクセントカラー", typography: "タイポグラフィ", font_size: "文字サイズ", font_family: "フォント", line_spacing: "行間", para_spacing: "段落間隔", text_align: "配置", left: "左揃え", justify: "両端揃え", center: "中央", reader: "リーダー", reader_settings: "リーダー設定", show_translation: "行ごとの翻訳を表示", show_transcription: "発音記号を表示", highlight_vocab: "語彙をハイライト", interface_language: "表示言語", data_backup: "データとバックアップ", storage_status: "ストレージ状態", export_data: "すべてのデータをエクスポート", import_backup: "バックアップをインポート", local_backups: "ローカルバックアップ", no_backups: "バックアップはありません。", tts_management: "音声合成", tts_engine: "優先音声", tts_missing: "この言語の音声がありません", tts_open_settings: "システムのTTS設定を開く", restore: "復元", export_json: "JSONエクスポート", import_json: "JSONインポート", done: "完了", cancel: "キャンセル", save: "保存", next: "次へ", back: "戻る", add_text: "テキストを追加", load_json: "JSONを読み込む", create_step: "ステップで作成", already_in_srs: "デッキにあり", add_to_srs: "デッキに追加", enter_translation: "翻訳を入力...", not_in_dict: "テキスト辞書にありません。翻訳を追加できます：", text_saved: "保存しました！", added_to_srs: "デッキに追加しました", delete_text: "このテキストを削除しますか？", text_deleted: "削除しました", export_done: "エクスポート完了", import_done: "インポート完了", restore_confirm: "このバックアップを復元しますか？現在のデータは置き換えられます。", no_voice: "この言語の音声がインストールされていません。システム設定で言語パックをインストールしてください。", demo_title: "デモ：英語の基本", app_title: "AnchoText", open_dictionary_app: "辞書アプリ", open_online: "オンラインサービス", fallback_no_data: "この単語の辞書データがありません。外部サービスを使用してください：", settings_external: "外部辞書", dict_app: "辞書アプリ", dict_app_custom: "カスタムURLスキーム", online_service: "オンラインサービスURL", save_custom: "保存", missing_word: "辞書に単語が見つかりません", start_quiz: "開始", quiz_back: "戻る", setup_quiz: "カード設定", preset: "プリセット", custom: "カスタム", add_custom: "カスタムを追加", delete: "削除", active: "有効", preview_text: "素早い茶色の狐が怠惰な犬を飛び越える。", preview_trans: "/subayai chairo no kitsune ga taidana inu o tobikoeru/", preview_tgt: "The quick brown fox jumps over the lazy dog." },
  de: { library: "Bibliothek", read: "Lesen", quiz: "Karten", settings: "Einstellungen", recent_texts: "Letzte Texte", no_texts: "Noch keine Texte. Tippe +, um den ersten hinzuzufügen.", lookup: "Nachschlagen", share: "Teilen", copy: "Kopieren", add_to_study: "Zum Lernen", due_now: "Fällig", total_cards: "Karten gesamt", all: "Alle", show_answer: "Antwort zeigen", again: "Nochmal", hard: "Schwer", good: "Gut", easy: "Leicht", no_cards: "Noch keine Karten. Füge Wörter aus dem Leser hinzu.", all_caught_up: "Alles wiederholt!", deck: "Stapel", card_faces: "Kartenseiten", front: "Vorderseite", back: "Rückseite", target_word: "Wort", word_transcription: "Worttranskription", word_translation: "Wortübersetzung", sentence: "Satz", sentence_translation: "Satzübersetzung", deck_source: "Stapelquelle", all_texts: "Alle Texte", appearance: "Aussehen", theme: "Design", accent: "Akzentfarbe", typography: "Typografie", font_size: "Schriftgröße", font_family: "Schriftart", line_spacing: "Zeilenabstand", para_spacing: "Absatzabstand", text_align: "Ausrichtung", left: "Links", justify: "Blocksatz", center: "Zentriert", reader: "Leser", reader_settings: "Leser-Einstellungen", show_translation: "Zeilenweise Übersetzung zeigen", show_transcription: "Transkription zeigen", highlight_vocab: "Vokabeln hervorheben", interface_language: "Oberflächensprache", data_backup: "Daten & Backup", storage_status: "Speicherstatus", export_data: "Alle Daten exportieren", import_backup: "Backup importieren", local_backups: "Lokale Backups", no_backups: "Noch keine Backups.", tts_management: "Sprachausgabe", tts_engine: "Bevorzugte Stimme", tts_missing: "Keine Stimme für diese Sprache", tts_open_settings: "System-TTS-Einstellungen öffnen", restore: "Wiederherstellen", export_json: "JSON exportieren", import_json: "JSON importieren", done: "Fertig", cancel: "Abbrechen", save: "Speichern", next: "Weiter", back: "Zurück", add_text: "Text hinzufügen", load_json: "JSON laden", create_step: "Schrittweise erstellen", already_in_srs: "Bereits im Stapel", add_to_srs: "Zum Stapel", enter_translation: "Übersetzung eingeben...", not_in_dict: "Nicht im Textwörterbuch. Übersetzung hinzufügen:", text_saved: "Text gespeichert!", added_to_srs: "Zum Stapel hinzugefügt", delete_text: "Diesen Text löschen?", text_deleted: "Text gelöscht", export_done: "Backup exportiert", import_done: "Backup importiert", restore_confirm: "Dieses Backup wiederherstellen? Aktuelle Daten werden ersetzt.", no_voice: "Keine Stimme für diese Sprache installiert. Installiere ein Sprachpaket in den Systemeinstellungen.", demo_title: "Demo: Englisch Grundlagen", app_title: "AnchoText", open_dictionary_app: "Wörterbuch-App", open_online: "Online-Dienst", fallback_no_data: "Keine Wörterbuchdaten für dieses Wort. Nutze einen externen Dienst:", settings_external: "Externe Wörterbücher", dict_app: "Wörterbuch-App", dict_app_custom: "Benutzerdefiniertes URL-Schema", online_service: "Online-Dienst-URL", save_custom: "Speichern", missing_word: "Wort nicht im Wörterbuch gefunden", start_quiz: "Starten", quiz_back: "Zurück", setup_quiz: "Karten einrichten", preset: "Voreinstellung", custom: "Benutzerdefiniert", add_custom: "Benutzerdefiniert hinzufügen", delete: "Löschen", active: "Aktiv", preview_text: "Der schnelle braune Fuchs springt über den faulen Hund.", preview_trans: "/deːɐ̯ ˈʃnɛlə ˈbʁaʊ̯nə fʊks ʃpʁɪŋt ˈyːbɐ deːn ˈfaʊ̯lən hʊnt/", preview_tgt: "The quick brown fox jumps over the lazy dog." }
};

function t(key) {
  const lang = state?.settings?.uiLang || "en";
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

/* ---------- Presets for external services ---------- */
const DICT_APP_PRESETS = [
  { id: "google", name: "Google Translate", url: "https://translate.google.com/?sl={src}&tl={tgt}&text={word}&op=translate" },
  { id: "yandex", name: "Yandex Translate", url: "https://translate.yandex.com/?source_lang={src}&target_lang={tgt}&text={word}" },
  { id: "microsoft", name: "Microsoft Translator", url: "https://www.bing.com/translator?from={src}&to={tgt}&text={word}" },
  { id: "deepl", name: "DeepL", url: "https://www.deepl.com/translator#{src}/{tgt}/{word}" },
  { id: "promt", name: "PROMT.One", url: "https://www.translate.ru/translation/{src}-{tgt}/{word}" },
  { id: "itranslate", name: "iTranslate", url: "https://itranslate.com/translate/{word}?from={src}&to={tgt}" }
];

const ONLINE_PRESETS = [
  { id: "yandex", name: "Yandex Translate", url: "https://translate.yandex.com/?source_lang={src}&target_lang={tgt}&text={word}" },
  { id: "google", name: "Google Translate", url: "https://translate.google.com/?sl={src}&tl={tgt}&text={word}&op=translate" },
  { id: "deepl", name: "DeepL", url: "https://www.deepl.com/translator#{src}/{tgt}/{word}" },
  { id: "reverso", name: "Reverso Context", url: "https://context.reverso.net/translation/{src}-{tgt}/{word}" },
  { id: "promt", name: "PROMT.One", url: "https://www.translate.ru/translation/{src}-{tgt}/{word}" }
];

/* ---------- DB ---------- */
class DB {
  constructor() { this.db = null; this.DB_NAME = "AnchoTextDB"; this.VERSION = 2; this.STORES = ["texts", "cards", "backups", "settings"]; }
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
  getAll(name) { return new Promise((res, rej) => { const r = this._tx(name).getAll(); r.onsuccess = () => res(r.result || []); r.onerror = () => rej(r.error); }); }
  get(name, key) { return new Promise((res, rej) => { const r = this._tx(name).get(key); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
  put(name, value) { return new Promise((res, rej) => { const r = this._tx(name, "readwrite").put(value); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
  delete(name, key) { return new Promise((res, rej) => { const r = this._tx(name, "readwrite").delete(key); r.onsuccess = () => res(); r.onerror = () => rej(r.error); }); }
  clear(name) { return new Promise((res, rej) => { const r = this._tx(name, "readwrite").clear(); r.onsuccess = () => res(); r.onerror = () => rej(r.error); }); }
}

/* ---------- SRS (SM-2) ---------- */
const SM2 = {
  review(card, quality) {
    let { interval, easeFactor, repetitions } = card;
    const now = Date.now();
    const DAY = 24 * 60 * 60 * 1000;
    const MIN = 60 * 1000;
    let nextReview;
    if (quality === 0) { repetitions = 0; interval = 0; nextReview = now + MIN; }
    else if (quality === 3) { if (repetitions === 0) interval = 1; else interval = Math.max(1, Math.round(interval * 1.2)); repetitions += 1; nextReview = now + interval * DAY; }
    else if (quality === 4) { if (repetitions === 0) interval = 1; else if (repetitions === 1) interval = 3; else interval = Math.round(interval * 2.5); repetitions += 1; nextReview = now + interval * DAY; }
    else { if (repetitions === 0) interval = 4; else interval = Math.round(interval * 3.5); repetitions += 1; nextReview = now + interval * DAY; }
    easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
    if (easeFactor < 1.3) easeFactor = 1.3;
    return { ...card, interval, easeFactor: Math.round(easeFactor * 100) / 100, repetitions, nextReview };
  }
};

/* ---------- Global state ---------- */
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
    showPinyin: true,
    showRomaja: true,
    showRomaji: true,
    showHiragana: true,
    highlightVocabulary: true,
    uiLang: "en",
    speed: 1,
    ttsVoiceURI: "",
    frontFields: ["word"],
    backFields: ["transcription", "translation", "example", "exampleTranslation"],
    deckTextIds: [],
    externalDictAppPreset: "google",
    externalWebPreset: "google",
    externalDictAppCustom: [],
    externalWebCustom: []
  },
  currentReader: null,
  quiz: { state: "setup", queue: [], current: null, revealed: false, filterLang: null },
  speech: { synth: window.speechSynthesis, voices: [], speaking: false }
};

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const langName = (code) => { if (!code) return "Unknown"; try { return new Intl.DisplayNames(["en"], { type: "language" }).of(code) || code; } catch { return code.toUpperCase(); } };
const fmtDate = (ts) => ts ? new Date(ts).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "";

function toast(msg, duration = 2400) {
  const el = $("#toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { el.hidden = true; }, duration);
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => { const key = el.dataset.i18n; if (I18N[state.settings.uiLang]?.[key] || I18N.en[key]) el.textContent = t(key); });
  document.querySelectorAll("[data-i18n-title]").forEach(el => { el.title = t(el.dataset.i18nTitle); });
}

/* ---------- Speech ---------- */
const Speech = {
  loadVoices() { state.speech.voices = state.speech.synth.getVoices() || []; },
  pickVoice(langCode) {
    const voices = state.speech.voices; if (!voices.length) return null;
    if (state.settings.ttsVoiceURI) {
      const selected = voices.find(v => v.voiceURI === state.settings.ttsVoiceURI);
      if (selected) { const prefix = langCode.split("-")[0].toLowerCase(); if (selected.lang.toLowerCase().startsWith(prefix)) return selected; }
    }
    const exact = voices.find(v => v.lang.toLowerCase() === langCode.toLowerCase()); if (exact) return exact;
    const prefix = langCode.split("-")[0].toLowerCase();
    return voices.find(v => v.lang.toLowerCase().startsWith(prefix)) || null;
  },
  hasVoice(langCode) { return !!this.pickVoice(langCode); },
  speak(text, langCode, { rate = 1, onEnd, onBoundary, onError } = {}) {
    this.cancel();
    if (!("speechSynthesis" in window)) { onError?.(new Error("no synth")); return; }
    const voice = this.pickVoice(langCode); if (!voice) { onError?.(new Error("no voice")); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = rate;
    if (onEnd) u.onend = () => { state.speech.speaking = false; onEnd(); };
    if (onError) u.onerror = (e) => { state.speech.speaking = false; onError(e); };
    if (onBoundary) u.onboundary = onBoundary;
    state.speech.speaking = true; state.speech.synth.speak(u);
  },
  cancel() { if (state.speech.synth.speaking) state.speech.synth.cancel(); state.speech.speaking = false; }
};

/* ---------- Tokenizer ---------- */
function tokenize(text, langCode) {
  const tokens = [];
  try {
    const seg = new Intl.Segmenter(langCode, { granularity: "word" });
    for (const part of seg.segment(text)) tokens.push({ text: part.segment, isWord: part.isWordLike });
  } catch {
    text.split(/(\s+)/).forEach(part => { if (part.trim()) tokens.push({ text: part, isWord: true }); else if (part) tokens.push({ text: part, isWord: false }); });
  }
  return tokens;
}

/* ---------- Settings store ---------- */
const Settings = {
  async load() {
    const rows = await state.db.getAll("settings");
    rows.forEach(r => { if (r.key in state.settings) state.settings[r.key] = r.value; });
    this.apply();
  },
  async save(key, value) { state.settings[key] = value; await state.db.put("settings", { key, value }); this.apply(); },
  apply() {
    document.body.dataset.theme = state.settings.theme;
    const root = document.documentElement.style;
    root.setProperty("--accent-color", state.settings.accent);
    root.setProperty("--font-size", state.settings.fontSize + "px");
    root.setProperty("--line-height", state.settings.lineHeight);
    root.setProperty("--para-spacing", state.settings.paraSpacing + "px");
    root.setProperty("--text-align", state.settings.textAlign);
    const families = { sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif', serif: 'Georgia, "Times New Roman", serif', mono: '"SF Mono", Menlo, Consolas, monospace' };
    root.setProperty("--font-family", families[state.settings.fontFamily] || families.sans);
    applyI18n();
  }
};

/* ---------- Backup ---------- */
const Backup = {
  MAX_BACKUPS: 10, _timer: null,
  async _hashSnapshot(snap) {
    const s = JSON.stringify(snap.delta); let h = 0;
    for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return String(h);
  },
  async snapshot(reason = "auto", { force = false } = {}) {
    if (this._timer && !force) clearTimeout(this._timer);
    return new Promise((resolve) => {
      const run = async () => {
        try {
          const allTexts = await state.db.getAll("texts");
          const allCards = await state.db.getAll("cards");
          const allSettings = await state.db.getAll("settings");
          const delta = { texts: allTexts, cards: allCards, settings: allSettings };
          const backupList = await state.db.getAll("backups");
          const hash = await this._hashSnapshot({ delta });
          if (!force) {
            const lastSame = backupList.filter(b => b.reason === reason).sort((a, b) => b.timestamp - a.timestamp)[0];
            if (lastSame) { const lastHash = await this._hashSnapshot(lastSame); if (lastHash === hash) { resolve(); return; } }
          }
          const snap = { id: uid(), timestamp: Date.now(), version: 3, reason, delta };
          await state.db.put("backups", snap);
          if (backupList.length + 1 > this.MAX_BACKUPS) {
            const sorted = [...backupList, snap].sort((a, b) => a.timestamp - b.timestamp);
            for (const b of sorted.slice(0, sorted.length - this.MAX_BACKUPS)) await state.db.delete("backups", b.id);
          }
          resolve();
        } catch (e) { console.warn("Backup failed:", e); resolve(); }
      };
      if (force) run(); else this._timer = setTimeout(run, 800);
    });
  },
  async list() {
    const backups = await state.db.getAll("backups");
    const seen = new Set(); const result = [];
    for (const b of backups.sort((a, b) => b.timestamp - a.timestamp)) {
      const h = await this._hashSnapshot(b); if (seen.has(h)) continue; seen.add(h); result.push(b);
    }
    return result;
  },
  async restore(id) {
    const snap = await state.db.get("backups", id); if (!snap) throw new Error("Backup not found");
    await state.db.clear("texts"); await state.db.clear("cards"); await state.db.clear("settings");
    for (const t of snap.delta.texts || []) await state.db.put("texts", t);
    for (const c of snap.delta.cards || []) await state.db.put("cards", c);
    for (const s of snap.delta.settings || []) await state.db.put("settings", s);
  },
  async exportAll() {
    const texts = await state.db.getAll("texts");
    const cards = await state.db.getAll("cards");
    const settings = await state.db.getAll("settings");
    const data = { version: 3, exportedAt: new Date().toISOString(), texts, cards, settings };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `anchotext-backup-${Date.now()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  },
  async importAll(file) {
    const text = await file.text(); const data = JSON.parse(text);
    if (!data || typeof data !== "object") throw new Error("Invalid backup file");
    if (!Array.isArray(data.texts) || !Array.isArray(data.cards)) throw new Error("Backup missing texts/cards arrays");
    for (const t of data.texts) { if (!t.id || !t.src || !t.s) continue; if (!await state.db.get("texts", t.id)) await state.db.put("texts", t); }
    for (const c of data.cards) { if (!c.id || !c.word) continue; if (!await state.db.get("cards", c.id)) await state.db.put("cards", c); }
    if (Array.isArray(data.settings)) for (const s of data.settings) if (s.key) await state.db.put("settings", s);
    await this.snapshot("post-import", { force: true });
  }
};

/* ---------- Navigation ---------- */
const Nav = {
  currentTab: "library",
  switch(tab) {
    $$(".screen").forEach(s => s.classList.remove("active"));
    const screen = $(`#screen-${tab}`); if (screen) screen.classList.add("active");
    $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.tab === tab));
    $("#fab-add").hidden = tab !== "library";
    this.currentTab = tab;
    if (tab === "library") Library.render();
    if (tab === "read") ReadTab.render();
    if (tab === "quiz") Quiz.render();
    if (tab === "settings") SettingsUI.render();
  }
};

/* ---------- Library ---------- */
const Library = {
  expanded: new Set(),
  async render() {
    const texts = await state.db.getAll("texts");
    state.texts = texts.sort((a, b) => b.createdAt - a.createdAt);
    const body = $("#library-list"); const empty = $("#library-empty");
    if (!state.texts.length) { body.innerHTML = ""; empty.hidden = false; return; }
    empty.hidden = true;
    const groups = new Map();
    state.texts.forEach(t => { const src = t.src || "unknown"; if (!groups.has(src)) groups.set(src, []); groups.get(src).push(t); });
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
      el.addEventListener("click", (e) => { if (e.target.closest("[data-delete-text]")) return; Reader.open(el.dataset.textId); });
    });
    $$("[data-delete-text]").forEach(el => {
      el.addEventListener("click", async (e) => {
        e.stopPropagation(); if (!confirm(t("delete_text"))) return;
        await state.db.delete("texts", el.dataset.deleteText);
        await Backup.snapshot("delete-text", { force: true });
        toast(t("text_deleted")); this.render();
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
    const text = { id: uid(), title: title || s[0][0].slice(0, 40), src, tgt, s, w, createdAt: Date.now(), progress: 0, lastOpened: 0 };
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
        ["hello", "həˈləʊ", "привет"], ["world", "wɜːld", "мир"], ["how", "haʊ", "как"],
        ["are", "ɑː", "быть (мн.ч.)"], ["you", "juː", "ты / вы"], ["i", "aɪ", "я"],
        ["am", "æm", "быть (1 л.)"], ["learning", "ˈlɜːnɪŋ", "изучение"], ["languages", "ˈlæŋɡwɪdʒɪz", "языки"],
        ["this", "ðɪs", "этот"], ["app", "æp", "приложение"], ["works", "wɜːks", "работает"],
        ["completely", "kəmˈpliːtli", "полностью"], ["offline", "ˌɒfˈlaɪn", "офлайн"],
        ["tap", "tæp", "нажать"], ["any", "ˈeni", "любой"], ["word", "wɜːd", "слово"],
        ["see", "siː", "видеть"], ["translation", "trænsˈleɪʃən", "перевод"]
      ]
    };
    await this.addTextFromJSON(demo, t("demo_title"));
  }
};

/* ---------- Read tab ---------- */
const ReadTab = {
  async render() {
    const texts = (await state.db.getAll("texts")).sort((a, b) => (b.lastOpened || b.createdAt) - (a.lastOpened || a.createdAt));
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
    $$("[data-read-id]").forEach(el => el.addEventListener("click", () => Reader.open(el.dataset.readId)));
  }
};

/* ============================================================
   READER
   ============================================================ */
const Reader = {
  text: null, sentences: [], wordMap: new Map(),
  activeIndex: -1, playing: false, rate: 1,

  async open(textId) {
    const text = await state.db.get("texts", textId);
    if (!text) { toast("Text not found"); return; }
    text.lastOpened = Date.now();
    await state.db.put("texts", text);
    this.text = text;
    this.sentences = text.s.map(pair => ({ src: pair[0], tgt: pair[1] }));
    this.wordMap = new Map();
    (text.w || []).forEach(([w, tr, mean]) => this.wordMap.set(w.toLowerCase(), { word: w, transcription: tr, translation: mean }));
    this.activeIndex = -1;
    this.playing = false;
    this.rate = parseFloat(state.settings.speed) || 1;
    this.render();
    this.renderPlayerBar();
    $("#reader-title").textContent = text.title;

    const view = $("#reader-view");
    view.classList.remove("hidden");
    view.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => view.classList.add("open"));

    this.updateProgress();
    this.updatePlayIcon();
    this.updateSpeedBtn();
    $(".reader-top").style.display = "flex";
  },

  close() {
    Speech.cancel();
    this.playing = false;
    this.updatePlayIcon();
    if (window.TextSelection) TextSelection.hide();
    $("#reader-settings-panel").hidden = true;
    const view = $("#reader-view");
    view.classList.remove("open");
    setTimeout(() => { view.classList.add("hidden"); view.setAttribute("aria-hidden", "true"); }, 280);
    Nav.switch("library");
  },

  render() {
    const container = $("#reader-content");
    const knownWords = new Set(state.cards.filter(c => c.src === this.text.src).map(c => c.word.toLowerCase()));
    const lang = this.text.src;

    // Determine which transcription layers to show
    const showIpa = state.settings.showTranscription;
    const showPinyin = state.settings.showPinyin;
    const showRomaja = state.settings.showRomaja;
    const showRomaji = state.settings.showRomaji;
    const showHiragana = state.settings.showHiragana;

    const html = this.sentences.map((s, i) => {
      const tokens = tokenize(s.src, lang);
      const originalHtml = tokens.map((tok, ti) => {
        if (!tok.isWord) return esc(tok.text);
        const key = tok.text.toLowerCase();
        const isKnown = knownWords.has(key);
        const cls = isKnown && state.settings.highlightVocabulary ? "word known" : "word";
        return `<span class="${cls}" data-word="${esc(key)}" data-raw="${esc(tok.text)}" data-si="${i}" data-ti="${ti}">${esc(tok.text)}</span>`;
      }).join("");

      // Choose transcription to show for this phrase
      let transcription = "";
      if (lang === "zh" && showPinyin) transcription = this.findTranscription(tokens);
      else if (lang === "ko" && showRomaja) transcription = this.findTranscription(tokens);
      else if (lang === "ja" && (showRomaji || showHiragana)) transcription = this.findTranscription(tokens);
      else if (showIpa) transcription = this.findTranscription(tokens);

      // For Japanese, could add second chip. We keep one line for simplicity; chips toggle overall layer.
      const transLine = transcription ? `<div class="trans-block">${esc(transcription)}</div>` : "";
      const transTgt = state.settings.showTranslation ? `<div class="translation">${esc(s.tgt)}</div>` : "";

      return `
        <div class="phrase-card" data-idx="${i}">
          <div class="original-text">${originalHtml}</div>
          ${transLine}
          ${transTgt}
        </div>
      `;
    }).join("");

    container.innerHTML = html;

    $$(".word", container).forEach(el => {
      el.addEventListener("click", (e) => {
        if (window.TextSelection?.isActive()) return;
        e.stopPropagation();
        const key = el.dataset.word;
        const raw = el.dataset.raw;
        const entry = this.wordMap.get(key);
        if (!entry || (!entry.translation && !entry.transcription)) {
          FallbackMenu.open(raw, this.text.src, this.text.tgt);
          return;
        }
        WordSheet.open(key, raw, this.text.src, this.text.tgt, parseInt(el.dataset.si, 10));
      });
      let pressTimer;
      el.addEventListener("pointerdown", (e) => {
        pressTimer = setTimeout(() => {
          const sel = window.getSelection();
          sel.removeAllRanges();
          const range = document.createRange();
          range.selectNodeContents(el);
          sel.addRange(range);
          TextSelection.show(e.clientX, e.clientY);
        }, 500);
      });
      el.addEventListener("pointerup", () => clearTimeout(pressTimer));
      el.addEventListener("pointerleave", () => clearTimeout(pressTimer));
      el.addEventListener("pointermove", () => clearTimeout(pressTimer));
    });

    $$(".phrase-card", container).forEach(el => {
      el.addEventListener("click", (e) => {
        if (e.target.closest(".word")) return;
        if (window.TextSelection?.isActive()) return;
        this.jumpTo(parseInt(el.dataset.idx, 10));
      });
    });
  },

  findTranscription(tokens) {
    for (const tok of tokens) {
      if (!tok.isWord) continue;
      const entry = this.wordMap.get(tok.text.toLowerCase());
      if (entry?.transcription) return `/${entry.transcription}/`;
    }
    return "";
  },

  renderPlayerBar() {
    const lang = this.text.src;
    const toggles = $("#text-toggles");
    const chips = [];

    const langSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-languages preview-icon"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`;

    chips.push(`<button class="toggle-chip ${state.settings.showTranslation ? "active" : ""}" data-toggle="translation" aria-label="Translation">${langSvg}</button>`);

    if (lang === "zh") {
      chips.push(`<button class="toggle-chip ${state.settings.showPinyin ? "active" : ""}" data-toggle="pinyin">Pinyin</button>`);
    } else if (lang === "ko") {
      chips.push(`<button class="toggle-chip ${state.settings.showRomaja ? "active" : ""}" data-toggle="romaja">Romaja</button>`);
    } else if (lang === "ja") {
      chips.push(`<button class="toggle-chip ${state.settings.showRomaji ? "active" : ""}" data-toggle="romaji">Romaji</button>`);
      chips.push(`<button class="toggle-chip ${state.settings.showHiragana ? "active" : ""}" data-toggle="hiragana">あ</button>`);
    } else {
      chips.push(`<button class="toggle-chip ${state.settings.showTranscription ? "active" : ""}" data-toggle="transcription">IPA</button>`);
    }

    toggles.innerHTML = chips.join("");
    $$(".toggle-chip", toggles).forEach(chip => {
      chip.addEventListener("click", () => this.toggleLayer(chip.dataset.toggle));
    });
  },

  async toggleLayer(layer) {
    const map = { translation: "showTranslation", transcription: "showTranscription", pinyin: "showPinyin", romaja: "showRomaja", romaji: "showRomaji", hiragana: "showHiragana" };
    const key = map[layer]; if (!key) return;
    await Settings.save(key, !state.settings[key]);
    this.render();
    this.renderPlayerBar();
  },

  highlightPhrase(idx) {
    $$(".phrase-card").forEach(el => el.classList.remove("active"));
    const el = $(`.phrase-card[data-idx="${idx}"]`);
    if (el) { el.classList.add("active"); el.scrollIntoView({ behavior: "smooth", block: "center" }); }
    this.activeIndex = idx;
    this.updateProgress();
  },

  highlightWord(charIndex) {
    $$(".word").forEach(el => el.classList.remove("speaking"));
    if (charIndex == null) return;
    const activeEl = $(`.phrase-card[data-idx="${this.activeIndex}"]`);
    if (!activeEl) return;
    const srcEl = activeEl.querySelector(".original-text"); if (!srcEl) return;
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
    if (!Speech.hasVoice(this.text.src)) { this.promptTTSInstall(this.text.src); return; }
    this.playing = true; this.updatePlayIcon();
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
    $("#tts-open").addEventListener("click", () => { TTS.openSystemSettings(); UI.closeModal(); });
  },

  speakCurrent() {
    if (!this.playing) return;
    if (this.activeIndex >= this.sentences.length) { this.playing = false; this.updatePlayIcon(); return; }
    this.highlightPhrase(this.activeIndex);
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
    this.playing = false; Speech.cancel(); this.updatePlayIcon();
    $$(".word").forEach(el => el.classList.remove("speaking"));
  },
  togglePlay() { if (this.playing) this.pause(); else this.play(); },
  jumpTo(idx) {
    if (idx < 0) idx = 0;
    if (idx >= this.sentences.length) idx = this.sentences.length - 1;
    const wasPlaying = this.playing;
    this.pause();
    this.activeIndex = idx;
    this.highlightPhrase(idx);
    if (wasPlaying) { this.playing = true; this.updatePlayIcon(); this.speakCurrent(); }
  },
  prev() { this.jumpTo(this.activeIndex - 1); },
  next() { this.jumpTo(this.activeIndex + 1); },
  updatePlayIcon() {
    $("#icon-play").hidden = this.playing;
    $("#icon-pause").hidden = !this.playing;
    $("#btn-play").setAttribute("aria-label", this.playing ? "Pause" : "Play");
  },
  updateSpeedBtn() { const btn = $("#speed-btn"); if (btn) btn.textContent = this.rate.toFixed(1) + "x"; },
  cycleSpeed() {
    const speeds = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
    let idx = speeds.findIndex(s => Math.abs(s - this.rate) < 0.01);
    if (idx === -1) idx = 2;
    idx = (idx + 1) % speeds.length;
    this.setRate(speeds[idx]);
  },
  setRate(r) {
    this.rate = parseFloat(r);
    Settings.save("speed", this.rate);
    this.updateSpeedBtn();
    if (this.playing) { Speech.cancel(); setTimeout(() => this.speakCurrent(), 60); }
  }
};

/* ============================================================
   TTS cross-platform system settings
   ============================================================ */
const TTS = {
  openSystemSettings() {
    const ua = navigator.userAgent || "";
    const platform = navigator.platform || "";
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isMac = /Mac/.test(platform) && !isIOS;
    const isWindows = /Win/.test(platform);
    const isLinux = /Linux/.test(platform) && !isAndroid;

    const instructions = {
      android: "Settings → System → Languages & input → Text-to-speech output",
      ios: "Settings → Accessibility → Spoken Content → Voices",
      mac: "System Settings → Accessibility → Spoken Content → System Voice",
      windows: "Settings → Time & Language → Speech → Manage voices",
      linux: "Install speech-dispatcher and voices via your package manager (e.g. espeak-ng, speech-dispatcher)"
    };

    // Try deep-links per platform
    let deepLink = null;
    if (isAndroid) deepLink = "intent:#Intent;action=com.android.settings.TTS_SETTINGS;end";
    if (isIOS) deepLink = "App-Prefs:TextToSpeech";

    if (deepLink) {
      try { window.location.href = deepLink; }
      catch { try { window.open(deepLink, "_blank"); } catch {} }
    }

    // Always show fallback instructions
    let msg = "";
    if (isAndroid) msg = instructions.android;
    else if (isIOS) msg = instructions.ios;
    else if (isMac) msg = instructions.mac;
    else if (isWindows) msg = instructions.windows;
    else if (isLinux) msg = instructions.linux;
    else msg = instructions.android + " / " + instructions.ios;
    toast(msg, 6000);
  }
};

/* ============================================================
   SELECTION
   ============================================================ */
const TextSelection = {
  _active: false,
  show(x, y) {
    const sel = window.getSelection(); const text = sel.toString().trim(); if (!text) return;
    const popup = $("#sel-popup"); popup.hidden = false;
    const rect = popup.getBoundingClientRect(); const pad = 12;
    let left = x - rect.width / 2; let top = y - rect.height - 12;
    if (left < pad) left = pad;
    if (left + rect.width > window.innerWidth - pad) left = window.innerWidth - rect.width - pad;
    if (top < pad) top = y + 20;
    popup.style.left = left + "px"; popup.style.top = top + "px";
    popup._selection = text; this._active = true;
    $$(".sel-btn", popup).forEach(btn => { btn.onclick = (e) => { e.stopPropagation(); this.handle(btn.dataset.act, text); }; });
  },
  hide() { $("#sel-popup").hidden = true; this._active = false; },
  isActive() { return this._active; },
  handle(action, text) {
    if (action === "copy") { navigator.clipboard?.writeText(text).then(() => toast("Copied")); }
    else if (action === "share") { if (navigator.share) navigator.share({ text }).catch(() => {}); else { navigator.clipboard?.writeText(text); toast("Copied to clipboard"); } }
    else if (action === "lookup") {
      const lang = Reader.text?.src || "en"; const targetLang = Reader.text?.tgt || "ru";
      const url = `https://translate.google.com/?sl=${encodeURIComponent(lang)}&tl=${encodeURIComponent(targetLang)}&text=${encodeURIComponent(text)}&op=translate`;
      window.open(url, "_blank");
    } else if (action === "add") { this.addToStudy(text); }
    this.hide(); window.getSelection()?.removeAllRanges();
  },
  async addToStudy(text) {
    if (!Reader.text) { toast("No active reader"); return; }
    const key = text.toLowerCase().trim();
    const entry = Reader.wordMap.get(key);
    const existing = state.cards.find(c => c.word.toLowerCase() === key && c.src === Reader.text.src);
    if (existing) { toast(t("already_in_srs")); return; }
    const card = { id: uid(), src: Reader.text.src, tgt: Reader.text.tgt, word: text, transcription: entry?.transcription || "", translation: entry?.translation || "", example: "", exampleTranslation: "", interval: 1, easeFactor: 2.5, repetitions: 0, nextReview: Date.now() };
    for (let i = 0; i < Reader.sentences.length; i++) {
      if (Reader.sentences[i].src.toLowerCase().includes(key)) { card.example = Reader.sentences[i].src; card.exampleTranslation = Reader.sentences[i].tgt; break; }
    }
    await state.db.put("cards", card); state.cards.push(card);
    await Backup.snapshot("add-card", { force: true });
    toast(t("added_to_srs")); Reader.render();
  }
};
window.TextSelection = TextSelection;

document.addEventListener("pointerdown", (e) => {
  if (!TextSelection.isActive()) return;
  if (e.target.closest("#sel-popup")) return;
  if (window.getSelection()?.toString().trim()) return;
  TextSelection.hide();
});

/* ============================================================
   FALLBACK MENU
   ============================================================ */
const FallbackMenu = {
  _word: "", _lang: "", _tgt: "",
  open(word, langCode, tgtCode) {
    this._word = word; this._lang = langCode; this._tgt = tgtCode;
    $("#fallback-word").textContent = word;
    $("#fallback-hint").textContent = t("fallback_no_data");
    $("#fallback-menu-backdrop").hidden = false;
    const menu = $("#fallback-menu");
    menu.hidden = false; menu.setAttribute("aria-hidden", "false");
  },
  close() {
    $("#fallback-menu-backdrop").hidden = true;
    const menu = $("#fallback-menu");
    menu.hidden = true; menu.setAttribute("aria-hidden", "true");
  },
  share() {
    const word = this._word;
    if (navigator.share) navigator.share({ text: word }).catch(() => {});
    else navigator.clipboard?.writeText(word).then(() => toast("Copied to clipboard"));
    this.close();
  },
  resolveTemplate(template) {
    return template
      .replace(/\{word\}/g, encodeURIComponent(this._word))
      .replace(/\{src\}/g, encodeURIComponent(this._lang))
      .replace(/\{tgt\}/g, encodeURIComponent(this._tgt));
  },
  getDictAppUrl() {
    const custom = (state.settings.externalDictAppCustom || []).find(c => c.id === state.settings.externalDictAppPreset);
    if (custom) return custom.url;
    const preset = DICT_APP_PRESETS.find(p => p.id === state.settings.externalDictAppPreset) || DICT_APP_PRESETS[0];
    return preset.url;
  },
  getWebUrl() {
    const custom = (state.settings.externalWebCustom || []).find(c => c.id === state.settings.externalWebPreset);
    if (custom) return custom.url;
    const preset = ONLINE_PRESETS.find(p => p.id === state.settings.externalWebPreset) || ONLINE_PRESETS[0];
    return preset.url;
  },
  openDictApp() {
    const url = this.resolveTemplate(this.getDictAppUrl());
    try { window.open(url, "_blank"); } catch { window.location.href = url; }
    this.close();
  },
  openWebService() {
    const url = this.resolveTemplate(this.getWebUrl());
    try { window.open(url, "_blank"); } catch { window.location.href = url; }
    this.close();
  }
};

/* ============================================================
   WORD SHEET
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
        ${existing ? `<span class="srs-badge"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>${esc(t("already_in_srs"))}</span>` : `<button class="btn btn-primary" id="ws-add-srs"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>${esc(t("add_to_srs"))}</button>`}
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
        const card = { id: uid(), src: langCode, tgt: tgtCode, word: raw, transcription: entry?.transcription || "", translation,
          example: sentenceIdx != null ? Reader.sentences[sentenceIdx]?.src || "" : "",
          exampleTranslation: sentenceIdx != null ? Reader.sentences[sentenceIdx]?.tgt || "" : "",
          interval: 1, easeFactor: 2.5, repetitions: 0, nextReview: Date.now() };
        await state.db.put("cards", card); state.cards.push(card);
        await Backup.snapshot("add-card", { force: true });
        toast(t("added_to_srs"));
        WordSheet.close(); Reader.render();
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
   QUIZ — state machine (Setup ↔ Active Flashcard)
   ============================================================ */
const Quiz = {
  async render() {
    if (state.quiz.state === "active") this.renderActive();
    else this.renderSetup();
  },

  async renderSetup() {
    $("#quiz-setup").hidden = false;
    $("#quiz-active").hidden = true;

    const all = await state.db.getAll("cards");
    state.cards = all;
    const texts = (await state.db.getAll("texts")).sort((a, b) => b.createdAt - a.createdAt);
    state.texts = texts;

    let deckPool = all;
    if (state.settings.deckTextIds && state.settings.deckTextIds.length) {
      const selectedTexts = texts.filter(t => state.settings.deckTextIds.includes(t.id));
      if (selectedTexts.length) {
        const allowedWords = new Set();
        selectedTexts.forEach(t => (t.w || []).forEach(w => allowedWords.add(w[0].toLowerCase())));
        deckPool = all.filter(c => allowedWords.has(c.word.toLowerCase()) || !texts.some(t => (t.w||[]).some(w => w[0].toLowerCase() === c.word.toLowerCase())));
      }
    }
    const due = deckPool.filter(c => c.nextReview <= Date.now());
    const langs = [...new Set(deckPool.map(c => c.src))];
    const filter = state.quiz.filterLang;
    let pool = due;
    if (filter) pool = pool.filter(c => c.src === filter);

    const statsHtml = `
      <div class="quiz-stats">
        <div class="stat-card"><div class="stat-num">${due.length}</div><div class="stat-label">${esc(t("due_now"))}</div></div>
        <div class="stat-card"><div class="stat-num">${deckPool.length}</div><div class="stat-label">${esc(t("total_cards"))}</div></div>
      </div>
    `;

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

    const faceOptions = [
      { key: "word", label: t("target_word") },
      { key: "transcription", label: t("word_transcription") },
      { key: "translation", label: t("word_translation") },
      { key: "example", label: t("sentence") },
      { key: "exampleTranslation", label: t("sentence_translation") }
    ];
    const frontFields = state.settings.frontFields || ["word"];
    const backFields = state.settings.backFields || ["transcription", "translation", "example", "exampleTranslation"];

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

    const setupContainer = $("#quiz-setup");

    if (!all.length) {
      setupContainer.innerHTML = statsHtml + deckSourceHtml + `<div class="quiz-empty"><p>${esc(t("no_cards"))}</p></div>`;
      this.bindSetupControls(setupContainer); return;
    }
    if (!pool.length) {
      setupContainer.innerHTML = statsHtml + deckSourceHtml + filterHtml + faceSettingsHtml + `<div class="quiz-empty"><p>${esc(t("all_caught_up"))}</p></div>`;
      this.bindSetupControls(setupContainer); return;
    }

    setupContainer.innerHTML = statsHtml + deckSourceHtml + filterHtml + faceSettingsHtml + `
      <button class="btn btn-primary quiz-start-btn" id="quiz-start">${esc(t("start_quiz"))}</button>
    `;
    this.bindSetupControls(setupContainer);
    $("#quiz-start")?.addEventListener("click", () => this.start(pool));
  },

  bindSetupControls(container) {
    $$("[data-filter]", container).forEach(chip => {
      chip.addEventListener("click", () => { state.quiz.filterLang = chip.dataset.filter || null; this.render(); });
    });
    $("#deck-all")?.addEventListener("change", async (e) => { if (e.target.checked) await Settings.save("deckTextIds", []); this.render(); });
    $$(".deck-text-cb", container).forEach(cb => {
      cb.addEventListener("change", async () => {
        const selected = $$(".deck-text-cb").filter(x => x.checked).map(x => x.value);
        await Settings.save("deckTextIds", selected);
        this.render();
      });
    });
    $$(".front-field-cb", container).forEach(cb => {
      cb.addEventListener("change", async () => {
        const vals = $$(".front-field-cb").filter(x => x.checked).map(x => x.value);
        await Settings.save("frontFields", vals.length ? vals : ["word"]); this.render();
      });
    });
    $$(".back-field-cb", container).forEach(cb => {
      cb.addEventListener("change", async () => {
        const vals = $$(".back-field-cb").filter(x => x.checked).map(x => x.value);
        await Settings.save("backFields", vals.length ? vals : ["translation"]); this.render();
      });
    });
  },

  start(pool) {
    if (!pool || !pool.length) { toast(t("all_caught_up")); return; }
    state.quiz.state = "active";
    state.quiz.queue = [...pool];
    state.quiz.current = pool[0];
    state.quiz.revealed = false;
    this.renderActive();
  },

  renderActive() {
    $("#quiz-setup").hidden = true;
    const active = $("#quiz-active");
    active.hidden = false;

    const card = state.quiz.current;
    if (!card) { this.backToSetup(); return; }
    const total = state.quiz.queue.length;
    const idx = state.quiz.queue.findIndex(c => c.id === card.id);
    const progressPct = total ? Math.round(((idx + 1) / total) * 100) : 0;

    const frontFields = state.settings.frontFields || ["word"];
    const backFields = state.settings.backFields || ["transcription", "translation", "example", "exampleTranslation"];

    const renderField = (field) => {
      if (field === "word") return `<div class="flashcard-word">${esc(card.word)}</div>`;
      if (field === "transcription" && card.transcription) return `<div class="flashcard-transcription">[${esc(card.transcription)}]</div>`;
      if (field === "translation") return `<div class="flashcard-translation">${esc(card.translation)}</div>`;
      if (field === "example" && card.example) return `<div class="flashcard-example">${esc(card.example)}</div>`;
      if (field === "exampleTranslation" && card.exampleTranslation) return `<div class="flashcard-example">${esc(card.exampleTranslation)}</div>`;
      return "";
    };

    const frontHtml = frontFields.map(renderField).join("");
    const backHtml = backFields.map(renderField).join("");

    active.innerHTML = `
      <div class="quiz-active-header">
        <button class="icon-btn quiz-back" id="quiz-back-btn" aria-label="Back">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${progressPct}%"></div></div>
      </div>
      <div class="flashcard">
        <div class="flashcard-lang">${esc(langName(card.src))} → ${esc(langName(card.tgt))}</div>
        ${frontHtml}
        <button class="icon-btn" id="quiz-speak" aria-label="Speak">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
        </button>
        ${state.quiz.revealed ? `<div class="flashcard-divider">${backHtml}</div>` : ""}
      </div>
      ${state.quiz.revealed ? `
        <div class="answer-buttons">
          <button class="answer-btn again" data-quality="0">${esc(t("again"))}</button>
          <button class="answer-btn hard" data-quality="3">${esc(t("hard"))}</button>
          <button class="answer-btn good" data-quality="4">${esc(t("good"))}</button>
          <button class="answer-btn easy" data-quality="5">${esc(t("easy"))}</button>
        </div>
      ` : `<div class="answer-buttons" style="grid-template-columns:1fr;"><button class="btn btn-primary" id="quiz-reveal" style="padding:16px;">${esc(t("show_answer"))}</button></div>`}
    `;

    $("#quiz-back-btn")?.addEventListener("click", () => this.backToSetup());
    $("#quiz-speak")?.addEventListener("click", () => {
      if (!Speech.hasVoice(card.src)) { Reader.promptTTSInstall(card.src); return; }
      Speech.speak(card.word, card.src, { rate: 0.85 });
    });
    $("#quiz-reveal")?.addEventListener("click", () => { state.quiz.revealed = true; this.renderActive(); });
    $$(".answer-btn", active).forEach(btn => {
      btn.addEventListener("click", async () => {
        const q = parseInt(btn.dataset.quality, 10);
        const updated = SM2.review(card, q);
        await state.db.put("cards", updated);
        const idx = state.quiz.queue.findIndex(c => c.id === card.id);
        if (idx >= 0) state.quiz.queue[idx] = updated;
        await Backup.snapshot("srs-review");
        this.nextCard();
      });
    });
  },

  nextCard() {
    const now = Date.now();
    const remaining = state.quiz.queue.filter(c => c.id !== state.quiz.current?.id && c.nextReview <= now);
    if (remaining.length) {
      state.quiz.current = remaining[0];
      state.quiz.revealed = false;
      this.renderActive();
    } else {
      toast(t("all_caught_up"));
      this.backToSetup();
    }
  },

  backToSetup() {
    state.quiz.state = "setup";
    state.quiz.current = null;
    state.quiz.revealed = false;
    this.renderSetup();
  },

  async showDeck() {
    const cards = await state.db.getAll("cards");
    $("#modal-title").textContent = `${t("deck")} (${cards.length})`;
    const body = $("#modal-body");
    if (!cards.length) body.innerHTML = `<p style="color:var(--text-2);padding:20px 0;text-align:center;">${esc(t("no_cards"))}</p>`;
    else {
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
          toast("Card deleted"); this.showDeck();
        });
      });
    }
    UI.openModal();
    $("#modal-footer").innerHTML = `<button class="btn btn-secondary" id="modal-close-btn">${esc(t("done"))}</button>`;
    $("#modal-close-btn").addEventListener("click", () => UI.closeModal());
  }
};

/* ============================================================
   READER SETTINGS POPOVER (compact, live preview)
   ============================================================ */
const ReaderSettings = {
  open() {
    const panel = $("#reader-settings-panel");
    panel.hidden = false;
    this.render();
  },
  close() { $("#reader-settings-panel").hidden = true; },

  render() {
    const body = $("#rsp-body");
    const s = state.settings;
    const langs = ["en", "ru", "es", "zh", "fr", "ja", "de"];
    const langNames = { en: "English", ru: "Русский", es: "Español", zh: "中文", fr: "Français", ja: "日本語", de: "Deutsch" };
    const themes = [{ key: "light", label: "Light" }, { key: "sepia", label: "Sepia" }, { key: "dark", label: "Dark" }, { key: "amoled", label: "AMOLED" }];

    body.innerHTML = `
      <div class="field" style="margin-bottom:10px;">
        <label>${esc(t("theme"))}</label>
        <div class="theme-toggle">
          ${themes.map(th => `<button class="theme-btn ${s.theme === th.key ? "selected" : ""}" data-rtheme="${th.key}">${th.label}</button>`).join("")}
        </div>
      </div>
      <div class="field" style="margin-bottom:10px;">
        <label>${esc(t("font_size"))}: <span id="rsp-fs-val">${s.fontSize}px</span></label>
        <input type="range" min="14" max="32" step="1" value="${s.fontSize}" id="rsp-font-size" />
      </div>
      <div class="field" style="margin-bottom:10px;">
        <label>${esc(t("line_spacing"))}: <span id="rsp-lh-val">${s.lineHeight}</span></label>
        <input type="range" min="1.2" max="2.4" step="0.1" value="${s.lineHeight}" id="rsp-line-height" />
      </div>
      <div class="field" style="margin-bottom:10px;">
        <label>${esc(t("font_family"))}</label>
        <select id="rsp-font-family">
          <option value="sans" ${s.fontFamily === "sans" ? "selected" : ""}>System Sans</option>
          <option value="serif" ${s.fontFamily === "serif" ? "selected" : ""}>Serif</option>
          <option value="mono" ${s.fontFamily === "mono" ? "selected" : ""}>Monospace</option>
        </select>
      </div>
      <div class="field" style="margin-bottom:10px;">
        <label>${esc(t("text_align"))}</label>
        <div class="align-buttons">
          <button class="align-btn ${s.textAlign === "left" ? "selected" : ""}" data-ralign="left" title="${esc(t("left"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg></button>
          <button class="align-btn ${s.textAlign === "justify" ? "selected" : ""}" data-ralign="justify" title="${esc(t("justify"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg></button>
          <button class="align-btn ${s.textAlign === "center" ? "selected" : ""}" data-ralign="center" title="${esc(t("center"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="18" y1="18" x2="6" y2="18"/></svg></button>
        </div>
      </div>
      <div class="settings-item" style="padding:8px 0;border:none;background:transparent;">
        <div class="settings-item-label" style="font-size:14px;">${esc(t("show_translation"))}</div>
        <label class="switch"><input type="checkbox" id="rsp-show-trans" ${s.showTranslation ? "checked" : ""} /><span class="switch-track"></span></label>
      </div>
      <div class="settings-item" style="padding:8px 0;border:none;background:transparent;">
        <div class="settings-item-label" style="font-size:14px;">${esc(t("show_transcription"))}</div>
        <label class="switch"><input type="checkbox" id="rsp-show-tr" ${s.showTranscription ? "checked" : ""} /><span class="switch-track"></span></label>
      </div>
      <div class="settings-item" style="padding:8px 0;border:none;background:transparent;">
        <div class="settings-item-label" style="font-size:14px;">${esc(t("highlight_vocab"))}</div>
        <label class="switch"><input type="checkbox" id="rsp-show-vocab" ${s.highlightVocabulary ? "checked" : ""} /><span class="switch-track"></span></label>
      </div>
    `;
    this.bind();
  },

  bind() {
    $$("[data-rtheme]").forEach(btn => {
      btn.addEventListener("click", async () => {
        await Settings.save("theme", btn.dataset.rtheme);
        $$("[data-rtheme]").forEach(b => b.classList.toggle("selected", b === btn));
      });
    });
    $("#rsp-font-size")?.addEventListener("input", (e) => {
      Settings.save("fontSize", parseInt(e.target.value, 10));
      $("#rsp-fs-val").textContent = e.target.value + "px";
      Reader.render();
    });
    $("#rsp-line-height")?.addEventListener("input", (e) => {
      Settings.save("lineHeight", parseFloat(e.target.value));
      $("#rsp-lh-val").textContent = e.target.value;
      Reader.render();
    });
    $("#rsp-font-family")?.addEventListener("change", (e) => { Settings.save("fontFamily", e.target.value); Reader.render(); });
    $$("[data-ralign]").forEach(btn => {
      btn.addEventListener("click", async () => {
        await Settings.save("textAlign", btn.dataset.ralign);
        $$("[data-ralign]").forEach(b => b.classList.toggle("selected", b === btn));
        Reader.render();
      });
    });
    $("#rsp-show-trans")?.addEventListener("change", (e) => {
      Settings.save("showTranslation", e.target.checked);
      Reader.render(); Reader.renderPlayerBar();
    });
    $("#rsp-show-tr")?.addEventListener("change", (e) => {
      Settings.save("showTranscription", e.target.checked);
      Reader.render(); Reader.renderPlayerBar();
    });
    $("#rsp-show-vocab")?.addEventListener("change", (e) => { Settings.save("highlightVocabulary", e.target.checked); Reader.render(); });
  }
};

/* ============================================================
   SETTINGS UI (grouped, live preview, presets)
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
    const themes = [{ key: "light", label: "Light" }, { key: "sepia", label: "Sepia" }, { key: "dark", label: "Dark" }, { key: "amoled", label: "AMOLED" }];
    const voiceOptions = state.speech.voices.slice(0, 50);
    const s = state.settings;

    container.innerHTML = `
      <!-- 1. Language -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("interface_language"))}</div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("interface_language"))}</div>
          <select id="ui-lang-select" style="max-width:50%;">
            ${langs.map(l => `<option value="${l}" ${s.uiLang === l ? "selected" : ""}>${langNames[l]}</option>`).join("")}
          </select>
        </div>
      </div>

      <!-- 2. Appearance -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("appearance"))}</div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("theme"))}</div>
          <div class="theme-toggle">
            ${themes.map(th => `<button class="theme-btn ${s.theme === th.key ? "selected" : ""}" data-theme="${th.key}">${th.label}</button>`).join("")}
          </div>
        </div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("accent"))}</div>
          <div class="color-row">
            ${accents.map(c => `<div class="color-dot ${s.accent === c ? "selected" : ""}" style="background:${c}" data-accent="${c}"></div>`).join("")}
          </div>
        </div>
      </div>

      <!-- 3. Typography with live preview -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("typography"))}</div>
        <div class="live-preview">
          <div class="preview-original">${esc(t("preview_text"))}</div>
          ${s.showTranscription ? `<div class="preview-trans">${esc(t("preview_trans"))}</div>` : ""}
          ${s.showTranslation ? `<div class="preview-tgt">${esc(t("preview_tgt"))}</div>` : ""}
          <div style="margin-top:6px;">
            <span class="preview-word highlight">${esc(t("preview_text").split(" ")[0])}</span>
            <span style="color:var(--text-2);font-size:12px;"> ← ${s.highlightVocabulary ? "highlight" : "no highlight"}</span>
          </div>
        </div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("font_size"))}: <span id="sp-fs-val">${s.fontSize}px</span></div>
          <input type="range" min="14" max="32" step="1" value="${s.fontSize}" id="font-size-range" />
        </div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("line_spacing"))}: <span id="sp-lh-val">${s.lineHeight}</span></div>
          <input type="range" min="1.2" max="2.4" step="0.1" value="${s.lineHeight}" id="line-height-range" />
        </div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("para_spacing"))}: <span id="sp-ps-val">${s.paraSpacing}px</span></div>
          <input type="range" min="8" max="48" step="2" value="${s.paraSpacing}" id="para-spacing-range" />
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("font_family"))}</div>
          <select id="font-family-select" style="max-width:50%;">
            <option value="sans" ${s.fontFamily === "sans" ? "selected" : ""}>System Sans</option>
            <option value="serif" ${s.fontFamily === "serif" ? "selected" : ""}>Serif</option>
            <option value="mono" ${s.fontFamily === "mono" ? "selected" : ""}>Monospace</option>
          </select>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("text_align"))}</div>
          <div class="align-buttons">
            <button class="align-btn ${s.textAlign === "left" ? "selected" : ""}" data-align="left" title="${esc(t("left"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg></button>
            <button class="align-btn ${s.textAlign === "justify" ? "selected" : ""}" data-align="justify" title="${esc(t("justify"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg></button>
            <button class="align-btn ${s.textAlign === "center" ? "selected" : ""}" data-align="center" title="${esc(t("center"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="18" y1="18" x2="6" y2="18"/></svg></button>
          </div>
        </div>
      </div>

      <!-- 4. Reader text layers -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("reader"))}</div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("show_translation"))}</div>
          <label class="switch"><input type="checkbox" id="toggle-translation" ${s.showTranslation ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("show_transcription"))}</div>
          <label class="switch"><input type="checkbox" id="toggle-transcription" ${s.showTranscription ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("highlight_vocab"))}</div>
          <label class="switch"><input type="checkbox" id="toggle-vocab" ${s.highlightVocabulary ? "checked" : ""} /><span class="switch-track"></span></label>
        </div>
      </div>

      <!-- 5. External dictionaries -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("settings_external"))}</div>
        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:6px;">${esc(t("dict_app"))}</div>
          <div class="preset-list" id="dict-presets">
            ${DICT_APP_PRESETS.map(p => `
              <div class="preset-row ${s.externalDictAppPreset === p.id ? "active" : ""}" data-preset="dict" data-id="${p.id}">
                <span class="preset-name">${esc(p.name)}</span>
                <span class="preset-url">${esc(p.url)}</span>
              </div>
            `).join("")}
            ${(s.externalDictAppCustom || []).map(c => `
              <div class="preset-row ${s.externalDictAppPreset === c.id ? "active" : ""}" data-preset="dict" data-id="${c.id}" data-custom="1">
                <span class="preset-name">${esc(c.name)} ${t("custom")}</span>
                <span class="preset-url">${esc(c.url)}</span>
                <button class="icon-btn-sm" data-del-preset="${c.id}" data-del-type="dict" aria-label="Delete">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                </button>
              </div>
            `).join("")}
          </div>
          <div style="display:grid;grid-template-columns:1fr auto;gap:6px;margin-top:8px;">
            <input id="dict-custom-url" placeholder="https://...{word}..." />
            <button class="btn btn-secondary" id="dict-add-custom" style="padding:8px 12px;">${esc(t("add_custom"))}</button>
          </div>
        </div>

        <div class="settings-item" style="flex-direction:column;align-items:stretch;">
          <div class="settings-item-label" style="margin-bottom:6px;">${esc(t("online_service"))}</div>
          <div class="preset-list" id="web-presets">
            ${ONLINE_PRESETS.map(p => `
              <div class="preset-row ${s.externalWebPreset === p.id ? "active" : ""}" data-preset="web" data-id="${p.id}">
                <span class="preset-name">${esc(p.name)}</span>
                <span class="preset-url">${esc(p.url)}</span>
              </div>
            `).join("")}
            ${(s.externalWebCustom || []).map(c => `
              <div class="preset-row ${s.externalWebPreset === c.id ? "active" : ""}" data-preset="web" data-id="${c.id}" data-custom="1">
                <span class="preset-name">${esc(c.name)} ${t("custom")}</span>
                <span class="preset-url">${esc(c.url)}</span>
                <button class="icon-btn-sm" data-del-preset="${c.id}" data-del-type="web" aria-label="Delete">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>
                </button>
              </div>
            `).join("")}
          </div>
          <div style="display:grid;grid-template-columns:1fr auto;gap:6px;margin-top:8px;">
            <input id="web-custom-url" placeholder="https://...{word}..." />
            <button class="btn btn-secondary" id="web-add-custom" style="padding:8px 12px;">${esc(t("add_custom"))}</button>
          </div>
        </div>
      </div>

      <!-- 6. TTS -->
      <div class="settings-section">
        <div class="settings-section-title">${esc(t("tts_management"))}</div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("tts_engine"))}</div>
          <select id="tts-voice-select" style="max-width:60%;">
            <option value="">Auto</option>
            ${voiceOptions.map(v => `<option value="${esc(v.voiceURI)}" ${s.ttsVoiceURI === v.voiceURI ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}
          </select>
        </div>
        <div class="settings-item">
          <div class="settings-item-label">${esc(t("tts_open_settings"))}</div>
          <button class="btn btn-ghost" id="tts-open-system" style="flex:0 0 auto;padding:8px 12px;">${esc(t("tts_open_settings"))}</button>
        </div>
        ${!state.speech.voices.length ? `<div class="settings-item"><div class="settings-item-sub">${esc(t("no_voice"))}</div></div>` : ""}
      </div>

      <!-- 7. Data & backup -->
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

      <!-- 8. Backups -->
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

      <div style="text-align:center;color:var(--text-2);font-size:12px;padding:10px 0 30px;">AnchoText · Offline PWA · v4.0</div>
    `;
    this.bind();
  },

  async checkPersist() { if (!navigator.storage || !navigator.storage.persisted) return false; try { return await navigator.storage.persisted(); } catch { return false; } },
  async getStorageUsage() {
    let used = 0, quota = 0;
    try { if (navigator.storage && navigator.storage.estimate) { const est = await navigator.storage.estimate(); used = est.usage || 0; quota = est.quota || 0; } } catch {}
    const fmt = (b) => b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(1) + " KB" : (b / 1048576).toFixed(1) + " MB";
    return { used: fmt(used), quota: fmt(quota), percent: quota ? Math.min(100, Math.round((used / quota) * 100)) : 0 };
  },

  bind() {
    const rerenderPreview = () => {
      const p = $(".live-preview"); if (!p) return;
      const s = state.settings;
      p.innerHTML = `
        <div class="preview-original">${esc(t("preview_text"))}</div>
        ${s.showTranscription ? `<div class="preview-trans">${esc(t("preview_trans"))}</div>` : ""}
        ${s.showTranslation ? `<div class="preview-tgt">${esc(t("preview_tgt"))}</div>` : ""}
        <div style="margin-top:6px;">
          <span class="preview-word highlight">${esc(t("preview_text").split(" ")[0])}</span>
          <span style="color:var(--text-2);font-size:12px;"> ← ${s.highlightVocabulary ? "highlight" : "no highlight"}</span>
        </div>
      `;
    };

    $("#ui-lang-select")?.addEventListener("change", async (e) => {
      await Settings.save("uiLang", e.target.value);
      this.render(); Nav.switch(Nav.currentTab);
    });
    $$("[data-theme]").forEach(btn => {
      if (!btn.classList.contains("theme-btn")) return;
      btn.addEventListener("click", async () => { await Settings.save("theme", btn.dataset.theme); this.render(); });
    });
    $$("[data-accent]").forEach(dot => {
      dot.addEventListener("click", async () => { await Settings.save("accent", dot.dataset.accent); this.render(); });
    });
    $("#font-size-range")?.addEventListener("input", (e) => {
      Settings.save("fontSize", parseInt(e.target.value, 10));
      const el = $("#sp-fs-val"); if (el) el.textContent = e.target.value + "px";
      rerenderPreview();
    });
    $("#line-height-range")?.addEventListener("input", (e) => {
      Settings.save("lineHeight", parseFloat(e.target.value));
      const el = $("#sp-lh-val"); if (el) el.textContent = e.target.value;
      rerenderPreview();
    });
    $("#para-spacing-range")?.addEventListener("input", (e) => {
      Settings.save("paraSpacing", parseInt(e.target.value, 10));
      const el = $("#sp-ps-val"); if (el) el.textContent = e.target.value + "px";
      rerenderPreview();
    });
    $("#font-family-select")?.addEventListener("change", (e) => { Settings.save("fontFamily", e.target.value); rerenderPreview(); });
    $$("[data-align]").forEach(btn => {
      btn.addEventListener("click", async () => { await Settings.save("textAlign", btn.dataset.align); this.render(); });
    });
    $("#toggle-translation")?.addEventListener("change", (e) => { Settings.save("showTranslation", e.target.checked); rerenderPreview(); });
    $("#toggle-transcription")?.addEventListener("change", (e) => { Settings.save("showTranscription", e.target.checked); rerenderPreview(); });
    $("#toggle-vocab")?.addEventListener("change", (e) => { Settings.save("highlightVocabulary", e.target.checked); rerenderPreview(); });

    // Presets selection
    $$("[data-preset]").forEach(row => {
      row.addEventListener("click", async (e) => {
        if (e.target.closest("[data-del-preset]")) return;
        const type = row.dataset.preset;
        const id = row.dataset.id;
        if (type === "dict") await Settings.save("externalDictAppPreset", id);
        else await Settings.save("externalWebPreset", id);
        this.render();
      });
    });
    // Delete custom preset
    $$("[data-del-preset]").forEach(btn => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const id = btn.dataset.delPreset;
        const type = btn.dataset.delType;
        const key = type === "dict" ? "externalDictAppCustom" : "externalWebCustom";
        const list = (state.settings[key] || []).filter(c => c.id !== id);
        await Settings.save(key, list);
        const presetKey = type === "dict" ? "externalDictAppPreset" : "externalWebPreset";
        if (state.settings[presetKey] === id) {
          const fallback = type === "dict" ? DICT_APP_PRESETS[0].id : ONLINE_PRESETS[0].id;
          await Settings.save(presetKey, fallback);
        }
        this.render();
      });
    });
    // Add custom preset
    $("#dict-add-custom")?.addEventListener("click", async () => {
      const url = $("#dict-custom-url")?.value?.trim();
      if (!url) return;
      const name = prompt("Preset name:", "My dictionary") || "Custom";
      const id = "custom_" + uid();
      const list = [...(state.settings.externalDictAppCustom || []), { id, name, url }];
      await Settings.save("externalDictAppCustom", list);
      await Settings.save("externalDictAppPreset", id);
      this.render();
    });
    $("#web-add-custom")?.addEventListener("click", async () => {
      const url = $("#web-custom-url")?.value?.trim();
      if (!url) return;
      const name = prompt("Preset name:", "My service") || "Custom";
      const id = "custom_" + uid();
      const list = [...(state.settings.externalWebCustom || []), { id, name, url }];
      await Settings.save("externalWebCustom", list);
      await Settings.save("externalWebPreset", id);
      this.render();
    });

    $("#tts-voice-select")?.addEventListener("change", (e) => Settings.save("ttsVoiceURI", e.target.value));
    $("#tts-open-system")?.addEventListener("click", () => TTS.openSystemSettings());
    $("#btn-export")?.addEventListener("click", async () => { await Backup.exportAll(); toast(t("export_done")); });
    $("#btn-import")?.addEventListener("click", () => $("#import-file").click());
    $("#import-file")?.addEventListener("change", async (e) => {
      const file = e.target.files[0]; if (!file) return;
      try { await Backup.importAll(file); await Settings.load(); toast(t("import_done")); this.render(); Library.render(); }
      catch (err) { toast("Import failed: " + err.message, 4000); }
      e.target.value = "";
    });
    $$("[data-restore]").forEach(btn => {
      btn.addEventListener("click", async () => {
        if (!confirm(t("restore_confirm"))) return;
        try { await Backup.restore(btn.dataset.restore); await Settings.load(); toast("Restored"); this.render(); Library.render(); }
        catch (err) { toast("Restore failed: " + err.message, 4000); }
      });
    });
  }
};

/* ---------- UI helpers ---------- */
const UI = {
  openModal() { $("#modal-backdrop").hidden = false; $("#modal").hidden = false; $("#modal").setAttribute("aria-hidden", "false"); },
  closeModal() { $("#modal-backdrop").hidden = true; $("#modal").hidden = true; $("#modal").setAttribute("aria-hidden", "true"); }
};

/* ---------- Add Wizard ---------- */
const AddWizard = {
  step: 1, data: { src: "", tgt: "", title: "", sentences: [], words: [] },
  open() { this.step = 1; this.data = { src: "", tgt: "", title: "", sentences: [], words: [] }; this.render(); },
  render() {
    $("#modal-title").textContent = `${t("create_step")} — ${this.step}/3`;
    const body = $("#modal-body"); const footer = $("#modal-footer");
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
    this.bind(); UI.openModal();
  },
  bind() {
    $("#modal-close")?.addEventListener("click", () => UI.closeModal());
    $("#wiz-cancel")?.addEventListener("click", () => UI.closeModal());
    $("#wiz-next")?.addEventListener("click", () => {
      if (this.step === 1) {
        const src = $("#wiz-src").value.trim(); const tgt = $("#wiz-tgt").value.trim(); const title = $("#wiz-title").value.trim();
        if (!src || !tgt) { toast("Both language codes required"); return; }
        this.data.src = src; this.data.tgt = tgt; this.data.title = title || `${src} → ${tgt}`;
        this.step = 2; this.render();
      } else if (this.step === 2) {
        const raw = $("#wiz-sentences").value.trim(); if (!raw) { toast("Enter at least one pair"); return; }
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
      const json = { src: this.data.src, tgt: this.data.tgt, s: this.data.sentences, w: this.data.words.map(w => [w.word, w.transcription, w.translation]) };
      try { await Library.addTextFromJSON(json, this.data.title); toast(t("text_saved")); UI.closeModal(); Library.render(); }
      catch (err) { toast("Save failed: " + err.message, 4000); }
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
    const file = e.target.files[0]; if (!file) return;
    try {
      const text = await file.text(); const json = JSON.parse(text);
      await Library.addTextFromJSON(json, file.name.replace(/\.json$/i, ""));
      toast(t("text_saved")); UI.closeModal(); Library.render();
    } catch (err) { toast("Failed: " + err.message, 4000); }
    e.target.value = "";
  });
  $("#add-wizard").addEventListener("click", () => AddWizard.open());
}

/* ---------- Bootstrap ---------- */
async function bootstrap() {
  if (navigator.storage && navigator.storage.persist) { try { await navigator.storage.persist(); } catch {} }
  await state.db.open();
  await Settings.load();
  state.cards = await state.db.getAll("cards");
  const texts = await state.db.getAll("texts");
  if (!texts.length) { await Library.createDemoText(); await Backup.snapshot("seed-demo", { force: true }); }

  Speech.loadVoices();
  if (state.speech.synth.onvoiceschanged !== undefined) state.speech.synth.onvoiceschanged = () => Speech.loadVoices();

  if ("serviceWorker" in navigator) {
    try { await navigator.serviceWorker.register("./sw.js"); } catch (e) { console.warn("SW register failed:", e); }
  }

  Nav.currentTab = "library";
  Nav.switch("library");
}

/* ---------- Events ---------- */
function wireEvents() {
  $$(".tab").forEach(tab => tab.addEventListener("click", () => { Nav.currentTab = tab.dataset.tab; Nav.switch(tab.dataset.tab); }));
  $("#fab-add").addEventListener("click", openAddMenu);

  $("#reader-back").addEventListener("click", () => Reader.close());
  $("#btn-prev").addEventListener("click", () => Reader.prev());
  $("#btn-next").addEventListener("click", () => Reader.next());
  $("#btn-play").addEventListener("click", () => Reader.togglePlay());
  $("#speed-btn").addEventListener("click", () => Reader.cycleSpeed());
  $("#reader-settings").addEventListener("click", () => {
    const panel = $("#reader-settings-panel");
    if (panel.hidden) ReaderSettings.open(); else ReaderSettings.close();
  });
  $("#rsp-close").addEventListener("click", () => ReaderSettings.close());

  $("#word-sheet-backdrop").addEventListener("click", () => WordSheet.close());
  $("#fallback-menu-backdrop").addEventListener("click", () => FallbackMenu.close());
  $("#fb-share").addEventListener("click", () => FallbackMenu.share());
  $("#fb-dict").addEventListener("click", () => FallbackMenu.openDictApp());
  $("#fb-web").addEventListener("click", () => FallbackMenu.openWebService());
  $("#fb-cancel").addEventListener("click", () => FallbackMenu.close());

  $("#modal-close").addEventListener("click", () => UI.closeModal());
  $("#modal-backdrop").addEventListener("click", () => UI.closeModal());

  let startY = 0;
  const sheet = $("#word-sheet");
  sheet.addEventListener("touchstart", (e) => { startY = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener("touchend", (e) => { if (e.changedTouches[0].clientY - startY > 80) WordSheet.close(); }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if ($("#reader-view").classList.contains("hidden")) return;
    if (e.key === " ") { e.preventDefault(); Reader.togglePlay(); }
    if (e.key === "ArrowLeft") Reader.prev();
    if (e.key === "ArrowRight") Reader.next();
    if (e.key === "Escape") {
      if (!$("#fallback-menu").hidden) FallbackMenu.close();
      else if (!$("#word-sheet").hidden) WordSheet.close();
      else if (!$("#reader-settings-panel").hidden) ReaderSettings.close();
      else if (!$("#modal").hidden) UI.closeModal();
      else if (TextSelection.isActive()) TextSelection.hide();
      else Reader.close();
    }
  });
}

/* ---------- Go ---------- */
window.addEventListener("DOMContentLoaded", async () => {
  wireEvents();
  try { await bootstrap(); }
  catch (e) { console.error("Bootstrap failed:", e); toast("Init error: " + e.message, 6000); }
});