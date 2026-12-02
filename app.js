/* ============================================================
   AnchoText v4.1 — 100% offline multilingual reader PWA
   Changes (v4.1):
   - Reader panel: theme & display toggles removed
   - Reader typography scoped to #reader-content only
   - Vocabulary highlight moved to bottom bar (#btn-highlight)
   - Quiz Setup: 2-column parallel chip card-faces selector
   - Quiz Card: single-container architecture, zero layout shift
   - Settings: grouped section cards with per-section Reset
   - Settings: sticky live preview in Text settings
   - Settings: unified dictionary list with radio + edit modal
   ============================================================ */

const I18N = {
  en: { library: "Library", read: "Read", quiz: "Quiz", settings: "Settings", recent_texts: "Recent texts", no_texts: "No texts yet. Tap + to add your first text.", lookup: "Look up", share: "Share", copy: "Copy", add_to_study: "Add to study list", due_now: "Due now", total_cards: "Total cards", all: "All", show_answer: "Show answer", again: "Again", hard: "Difficult", good: "Good", easy: "Easy", no_cards: "No cards yet. Add words from the reader by tapping them.", all_caught_up: "All caught up! No cards due right now.", deck: "Deck", card_faces: "Card faces", front: "Front", back: "Back", target_word: "Word", word_transcription: "Word Transcription", word_translation: "Word Translation", sentence: "Sentence", sentence_translation: "Sentence Translation", deck_source: "Deck source", all_texts: "All texts", appearance: "Appearance", theme: "Theme", accent: "Accent color", typography: "Typography", font_size: "Font size", font_family: "Font family", line_spacing: "Line spacing", para_spacing: "Paragraph spacing", text_align: "Text alignment", left: "Left", justify: "Justify", center: "Center", reader: "Reader", reader_settings: "Reader settings", show_translation: "Show line-by-line translation", show_transcription: "Show transcription in dictionary", highlight_vocab: "Highlight vocabulary words", interface_language: "Interface language", data_backup: "Data & Backup", storage_status: "Storage status", export_data: "Export all data", import_backup: "Import backup", local_backups: "Local Backups", no_backups: "No backups yet.", tts_management: "Text-to-Speech", tts_engine: "Preferred TTS voice", tts_missing: "No voice available for this language", tts_open_settings: "Open system TTS settings", restore: "Restore", export_json: "Export JSON", import_json: "Import JSON", done: "Done", cancel: "Cancel", save: "Save", next: "Next", back: "Back", add_text: "Add Text", load_json: "Load prepared JSON", create_step: "Create step by step", already_in_srs: "Already in SRS deck", add_to_srs: "Add to SRS", enter_translation: "Enter translation...", not_in_dict: "Not in the text dictionary. You can add a translation:", text_saved: "Text saved!", added_to_srs: "Added to SRS deck", delete_text: "Delete this text?", text_deleted: "Text deleted", export_done: "Backup exported", import_done: "Backup imported successfully", restore_confirm: "Restore this backup? Current data will be replaced.", no_voice: "No voice installed for this language. Install a language pack in system settings.", demo_title: "Demo: English Basics", app_title: "AnchoText", open_dictionary_app: "Dictionary app", open_online: "Online service", fallback_no_data: "No dictionary data for this word. Use an external service:", settings_external: "External dictionaries", dict_app: "Dictionary app", dict_app_custom: "Custom URL scheme", online_service: "Online service URL", save_custom: "Save custom", missing_word: "Word not found in dictionary", start_quiz: "Start", quiz_back: "Back", setup_quiz: "Quiz setup", preset: "Preset", custom: "Custom", add_custom: "Add custom", delete: "Delete", active: "Active", preview_text: "The quick brown fox jumps over the lazy dog.", preview_trans: "/ðə kwɪk braʊn fɒks dʒʌmps ˈəʊvə ðə ˈleɪzi dɒɡ/", preview_tgt: "Быстрая коричневая лиса прыгает через ленивую собаку.", reset_section: "Reset to defaults", confirm_reset: "Reset this section to defaults?", add_dictionary: "Add dictionary", edit_dictionary: "Edit dictionary", dict_name: "Name", dict_url: "URL template (use {word}, {lang})", general_appearance: "General & Appearance", text_settings: "Text settings", dictionaries: "Dictionaries", speech_data: "Speech & Data" },
  ru: { library: "Библиотека", read: "Чтение", quiz: "Карточки", settings: "Настройки", recent_texts: "Недавние тексты", no_texts: "Пока нет текстов. Нажмите +, чтобы добавить первый.", lookup: "Перевод", share: "Поделиться", copy: "Копировать", add_to_study: "В список изучения", due_now: "К повторению", total_cards: "Всего карточек", all: "Все", show_answer: "Показать ответ", again: "Снова", hard: "Сложно", good: "Хорошо", easy: "Легко", no_cards: "Пока нет карточек. Добавляйте слова из режима чтения.", all_caught_up: "Всё повторено! Нет карточек к повторению.", deck: "Колода", card_faces: "Поля карточки", front: "Лицо", back: "Обратная сторона", target_word: "Слово", word_transcription: "Транскрипция слова", word_translation: "Перевод слова", sentence: "Предложение", sentence_translation: "Перевод предложения", deck_source: "Источник колоды", all_texts: "Все тексты", appearance: "Внешний вид", theme: "Тема", accent: "Акцентный цвет", typography: "Типографика", font_size: "Размер шрифта", font_family: "Шрифт", line_spacing: "Межстрочный интервал", para_spacing: "Отступ между абзацами", text_align: "Выравнивание", left: "По левому", justify: "По ширине", center: "По центру", reader: "Чтение", reader_settings: "Настройки чтения", show_translation: "Показывать перевод строк", show_transcription: "Показывать транскрипцию", highlight_vocab: "Подсвечивать изученные слова", interface_language: "Язык интерфейса", data_backup: "Данные и резервные копии", storage_status: "Статус хранилища", export_data: "Экспорт всех данных", import_backup: "Импорт резервной копии", local_backups: "Локальные копии", no_backups: "Резервных копий пока нет.", tts_management: "Синтез речи", tts_engine: "Предпочитаемый голос", tts_missing: "Нет голоса для этого языка", tts_open_settings: "Открыть настройки TTS", restore: "Восстановить", export_json: "Экспорт JSON", import_json: "Импорт JSON", done: "Готово", cancel: "Отмена", save: "Сохранить", next: "Далее", back: "Назад", add_text: "Добавить текст", load_json: "Загрузить готовый JSON", create_step: "Создать пошагово", already_in_srs: "Уже в колоде", add_to_srs: "В колоду", enter_translation: "Введите перевод...", not_in_dict: "Нет в словаре текста. Можно добавить перевод:", text_saved: "Текст сохранён!", added_to_srs: "Добавлено в колоду", delete_text: "Удалить этот текст?", text_deleted: "Текст удалён", export_done: "Копия экспортирована", import_done: "Копия импортирована", restore_confirm: "Восстановить копию? Текущие данные будут заменены.", no_voice: "Нет установленного голоса для этого языка. Установите языковой пакет в настройках системы.", demo_title: "Демо: Английский базовый", app_title: "AnchoText", open_dictionary_app: "Приложение-словарь", open_online: "Онлайн-сервис", fallback_no_data: "Нет данных в словаре для этого слова. Используйте внешний сервис:", settings_external: "Внешние словари", dict_app: "Приложение-словарь", dict_app_custom: "Своя URL-схема", online_service: "URL онлайн-сервиса", save_custom: "Сохранить", missing_word: "Слово не найдено в словаре", start_quiz: "Начать", quiz_back: "Назад", setup_quiz: "Настройка карточек", preset: "Пресет", custom: "Свой", add_custom: "Добавить свой", delete: "Удалить", active: "Активен", preview_text: "Быстрая коричневая лиса прыгает через ленивую собаку.", preview_trans: "/ˈbɨstrəjə kərˈitɕnʲɪvəjə lʲɪˈsa prɨˈɡaɪt tɕɪrʲɪz lʲɪˈnʲivuju sɐˈbakʊ/", preview_tgt: "The quick brown fox jumps over the lazy dog.", reset_section: "Сбросить раздел", confirm_reset: "Сбросить этот раздел к умолчаниям?", add_dictionary: "Добавить словарь", edit_dictionary: "Редактировать словарь", dict_name: "Название", dict_url: "URL-шаблон (используйте {word}, {lang})", general_appearance: "Общее и внешний вид", text_settings: "Настройки текста", dictionaries: "Словари", speech_data: "Речь и данные" },
  es: { library: "Biblioteca", read: "Leer", quiz: "Tarjetas", settings: "Ajustes", recent_texts: "Textos recientes", no_texts: "Aún no hay textos. Pulsa + para añadir el primero.", lookup: "Buscar", share: "Compartir", copy: "Copiar", add_to_study: "Añadir a estudio", due_now: "Para repasar", total_cards: "Total tarjetas", all: "Todas", show_answer: "Mostrar respuesta", again: "Otra vez", hard: "Difícil", good: "Bien", easy: "Fácil", no_cards: "Aún no hay tarjetas. Añade palabras desde el lector.", all_caught_up: "¡Todo repasado!", deck: "Mazo", card_faces: "Caras de tarjeta", front: "Frente", back: "Reverso", target_word: "Palabra", word_transcription: "Transcripción de la palabra", word_translation: "Traducción de la palabra", sentence: "Oración", sentence_translation: "Traducción de la oración", deck_source: "Fuente del mazo", all_texts: "Todos los textos", appearance: "Apariencia", theme: "Tema", accent: "Color de acento", typography: "Tipografía", font_size: "Tamaño de fuente", font_family: "Fuente", line_spacing: "Interlineado", para_spacing: "Espaciado entre párrafos", text_align: "Alineación", left: "Izquierda", justify: "Justificado", center: "Centro", reader: "Lector", reader_settings: "Ajustes del lector", show_translation: "Mostrar traducción por línea", show_transcription: "Mostrar transcripción", highlight_vocab: "Resaltar vocabulario", interface_language: "Idioma de la interfaz", data_backup: "Datos y copias", storage_status: "Estado del almacenamiento", export_data: "Exportar todos los datos", import_backup: "Importar copia", local_backups: "Copias locales", no_backups: "Aún no hay copias.", tts_management: "Texto a voz", tts_engine: "Voz preferida", tts_missing: "No hay voz para este idioma", tts_open_settings: "Abrir ajustes de TTS del sistema", restore: "Restaurar", export_json: "Exportar JSON", import_json: "Importar JSON", done: "Hecho", cancel: "Cancelar", save: "Guardar", next: "Siguiente", back: "Atrás", add_text: "Añadir texto", load_json: "Cargar JSON preparado", create_step: "Crear paso a paso", already_in_srs: "Ya en el mazo", add_to_srs: "Añadir al mazo", enter_translation: "Introduce traducción...", not_in_dict: "No está en el diccionario del texto. Puedes añadir traducción:", text_saved: "¡Texto guardado!", added_to_srs: "Añadido al mazo", delete_text: "¿Eliminar este texto?", text_deleted: "Texto eliminado", export_done: "Copia exportada", import_done: "Copia importada", restore_confirm: "¿Restaurar copia? Se reemplazarán los datos actuales.", no_voice: "No hay voz instalada para este idioma. Instala un paquete en ajustes del sistema.", demo_title: "Demo: Inglés básico", app_title: "AnchoText", open_dictionary_app: "App de diccionario", open_online: "Servicio en línea", fallback_no_data: "No hay datos de diccionario para esta palabra. Usa un servicio externo:", settings_external: "Diccionarios externos", dict_app: "App de diccionario", dict_app_custom: "Esquema de URL personalizado", online_service: "URL del servicio en línea", save_custom: "Guardar", missing_word: "Palabra no encontrada en el diccionario", start_quiz: "Empezar", quiz_back: "Atrás", setup_quiz: "Configurar tarjetas", preset: "Preajuste", custom: "Personalizado", add_custom: "Añadir personalizado", delete: "Eliminar", active: "Activo", preview_text: "El veloz murciélago hindú comía feliz cardillo y kiwi.", preview_trans: "/el βeˈloθ muɾˈθjelaɣo inˈdu koˈmia feˈliθ kaɾˈdiʎo i ˈkiwi/", preview_tgt: "The quick Hindu bat happily ate cardillo and kiwi.", reset_section: "Restablecer sección", confirm_reset: "¿Restablecer esta sección?", add_dictionary: "Añadir diccionario", edit_dictionary: "Editar diccionario", dict_name: "Nombre", dict_url: "Plantilla URL (use {word}, {lang})", general_appearance: "General y apariencia", text_settings: "Ajustes de texto", dictionaries: "Diccionarios", speech_data: "Voz y datos" },
  zh: { library: "书库", read: "阅读", quiz: "测验", settings: "设置", recent_texts: "最近阅读", no_texts: "还没有文本。点击 + 添加第一篇。", lookup: "查词", share: "分享", copy: "复制", add_to_study: "加入学习", due_now: "待复习", total_cards: "总卡片", all: "全部", show_answer: "显示答案", again: "重来", hard: "困难", good: "良好", easy: "简单", no_cards: "还没有卡片。在阅读中点击单词添加。", all_caught_up: "全部复习完成！", deck: "卡组", card_faces: "卡片面", front: "正面", back: "背面", target_word: "单词", word_transcription: "单词注音", word_translation: "单词翻译", sentence: "例句", sentence_translation: "例句翻译", deck_source: "卡组来源", all_texts: "全部文本", appearance: "外观", theme: "主题", accent: "强调色", typography: "排版", font_size: "字号", font_family: "字体", line_spacing: "行距", para_spacing: "段落间距", text_align: "对齐", left: "左对齐", justify: "两端对齐", center: "居中", reader: "阅读器", reader_settings: "阅读设置", show_translation: "显示逐行翻译", show_transcription: "显示音标", highlight_vocab: "高亮词汇", interface_language: "界面语言", data_backup: "数据与备份", storage_status: "存储状态", export_data: "导出全部数据", import_backup: "导入备份", local_backups: "本地备份", no_backups: "暂无备份。", tts_management: "语音合成", tts_engine: "首选语音", tts_missing: "此语言没有可用语音", tts_open_settings: "打开系统语音设置", restore: "恢复", export_json: "导出 JSON", import_json: "导入 JSON", done: "完成", cancel: "取消", save: "保存", next: "下一步", back: "返回", add_text: "添加文本", load_json: "加载 JSON", create_step: "分步创建", already_in_srs: "已在卡组中", add_to_srs: "加入卡组", enter_translation: "输入翻译...", not_in_dict: "文本词典中无此词。可添加翻译：", text_saved: "文本已保存！", added_to_srs: "已加入卡组", delete_text: "删除此文本？", text_deleted: "文本已删除", export_done: "备份已导出", import_done: "备份已导入", restore_confirm: "恢复此备份？当前数据将被替换。", no_voice: "此语言未安装语音。请在系统设置中安装语言包。", demo_title: "演示：英语基础", app_title: "AnchoText", open_dictionary_app: "词典应用", open_online: "在线服务", fallback_no_data: "词典中无此词。请使用外部服务：", settings_external: "外部词典", dict_app: "词典应用", dict_app_custom: "自定义 URL 方案", online_service: "在线服务 URL", save_custom: "保存", missing_word: "词典中未找到单词", start_quiz: "开始", quiz_back: "返回", setup_quiz: "卡片设置", preset: "预设", custom: "自定义", add_custom: "添加自定义", delete: "删除", active: "激活", preview_text: "敏捷的棕色狐狸跳过懒惰的狗。", preview_trans: "/mǐnjié de zōngsè húli tiàoguò lǎnduò de gǒu/", preview_tgt: "The quick brown fox jumps over the lazy dog.", reset_section: "重置此节", confirm_reset: "将此节重置为默认值？", add_dictionary: "添加词典", edit_dictionary: "编辑词典", dict_name: "名称", dict_url: "URL 模板（使用 {word}, {lang}）", general_appearance: "常规与外观", text_settings: "文本设置", dictionaries: "词典", speech_data: "语音与数据" },
  fr: { library: "Bibliothèque", read: "Lire", quiz: "Cartes", settings: "Réglages", recent_texts: "Textes récents", no_texts: "Pas encore de textes. Appuyez sur + pour ajouter le premier.", lookup: "Rechercher", share: "Partager", copy: "Copier", add_to_study: "Ajouter à l'étude", due_now: "À réviser", total_cards: "Total cartes", all: "Toutes", show_answer: "Afficher la réponse", again: "Encore", hard: "Difficile", good: "Bien", easy: "Facile", no_cards: "Pas encore de cartes. Ajoutez des mots depuis le lecteur.", all_caught_up: "Tout est révisé !", deck: "Paquet", card_faces: "Faces des cartes", front: "Recto", back: "Verso", target_word: "Mot", word_transcription: "Transcription du mot", word_translation: "Traduction du mot", sentence: "Phrase", sentence_translation: "Traduction de la phrase", deck_source: "Source du paquet", all_texts: "Tous les textes", appearance: "Apparence", theme: "Thème", accent: "Couleur d'accent", typography: "Typographie", font_size: "Taille de police", font_family: "Police", line_spacing: "Interligne", para_spacing: "Espacement des paragraphes", text_align: "Alignement", left: "Gauche", justify: "Justifié", center: "Centré", reader: "Lecteur", reader_settings: "Réglages du lecteur", show_translation: "Afficher la traduction ligne par ligne", show_transcription: "Afficher la transcription", highlight_vocab: "Surligner le vocabulaire", interface_language: "Langue de l'interface", data_backup: "Données et sauvegardes", storage_status: "État du stockage", export_data: "Exporter toutes les données", import_backup: "Importer une sauvegarde", local_backups: "Sauvegardes locales", no_backups: "Aucune sauvegarde.", tts_management: "Synthèse vocale", tts_engine: "Voix préférée", tts_missing: "Aucune voix pour cette langue", tts_open_settings: "Ouvrir les réglages TTS du système", restore: "Restaurer", export_json: "Exporter JSON", import_json: "Importer JSON", done: "Terminé", cancel: "Annuler", save: "Enregistrer", next: "Suivant", back: "Retour", add_text: "Ajouter un texte", load_json: "Charger un JSON", create_step: "Créer étape par étape", already_in_srs: "Déjà dans le paquet", add_to_srs: "Ajouter au paquet", enter_translation: "Saisir la traduction...", not_in_dict: "Absent du dictionnaire du texte. Ajoutez une traduction :", text_saved: "Texte enregistré !", added_to_srs: "Ajouté au paquet", delete_text: "Supprimer ce texte ?", text_deleted: "Texte supprimé", export_done: "Sauvegarde exportée", import_done: "Sauvegarde importée", restore_confirm: "Restaurer cette sauvegarde ? Les données actuelles seront remplacées.", no_voice: "Aucune voix installée pour cette langue. Installez un pack dans les réglages système.", demo_title: "Démo : Anglais de base", app_title: "AnchoText", open_dictionary_app: "App dictionnaire", open_online: "Service en ligne", fallback_no_data: "Aucune donnée de dictionnaire pour ce mot. Utilisez un service externe :", settings_external: "Dictionnaires externes", dict_app: "App dictionnaire", dict_app_custom: "Schéma d'URL personnalisé", online_service: "URL du service en ligne", save_custom: "Enregistrer", missing_word: "Mot introuvable dans le dictionnaire", start_quiz: "Commencer", quiz_back: "Retour", setup_quiz: "Configurer les cartes", preset: "Préréglage", custom: "Personnalisé", add_custom: "Ajouter personnalisé", delete: "Supprimer", active: "Actif", preview_text: "Le vif renard brun saute par-dessus le chien paresseux.", preview_trans: "/lə vif ʁənaʁ bʁœ̃ sot paʁdəsy lə ʃjɛ̃ paʁɛsø/", preview_tgt: "The quick brown fox jumps over the lazy dog.", reset_section: "Réinitialiser", confirm_reset: "Réinitialiser cette section ?", add_dictionary: "Ajouter un dictionnaire", edit_dictionary: "Modifier le dictionnaire", dict_name: "Nom", dict_url: "Modèle d'URL ({word}, {lang})", general_appearance: "Général et apparence", text_settings: "Réglages du texte", dictionaries: "Dictionnaires", speech_data: "Voix et données" },
  ja: { library: "ライブラリ", read: "読む", quiz: "クイズ", settings: "設定", recent_texts: "最近のテキスト", no_texts: "テキストがありません。+ を押して追加してください。", lookup: "調べる", share: "共有", copy: "コピー", add_to_study: "学習に追加", due_now: "復習待ち", total_cards: "カード総数", all: "すべて", show_answer: "答えを表示", again: "もう一度", hard: "難しい", good: "普通", easy: "簡単", no_cards: "カードがありません。リーダーで単語をタップして追加してください。", all_caught_up: "すべて復習済みです！", deck: "デッキ", card_faces: "カード面", front: "表", back: "裏", target_word: "単語", word_transcription: "単語の発音", word_translation: "単語の翻訳", sentence: "例文", sentence_translation: "例文の翻訳", deck_source: "デッキのソース", all_texts: "すべてのテキスト", appearance: "外観", theme: "テーマ", accent: "アクセントカラー", typography: "タイポグラフィ", font_size: "文字サイズ", font_family: "フォント", line_spacing: "行間", para_spacing: "段落間隔", text_align: "配置", left: "左揃え", justify: "両端揃え", center: "中央", reader: "リーダー", reader_settings: "リーダー設定", show_translation: "行ごとの翻訳を表示", show_transcription: "発音記号を表示", highlight_vocab: "語彙をハイライト", interface_language: "表示言語", data_backup: "データとバックアップ", storage_status: "ストレージ状態", export_data: "すべてのデータをエクスポート", import_backup: "バックアップをインポート", local_backups: "ローカルバックアップ", no_backups: "バックアップはありません。", tts_management: "音声合成", tts_engine: "優先音声", tts_missing: "この言語の音声がありません", tts_open_settings: "システムのTTS設定を開く", restore: "復元", export_json: "JSONエクスポート", import_json: "JSONインポート", done: "完了", cancel: "キャンセル", save: "保存", next: "次へ", back: "戻る", add_text: "テキストを追加", load_json: "JSONを読み込む", create_step: "ステップで作成", already_in_srs: "デッキにあり", add_to_srs: "デッキに追加", enter_translation: "翻訳を入力...", not_in_dict: "テキスト辞書にありません。翻訳を追加できます：", text_saved: "保存しました！", added_to_srs: "デッキに追加しました", delete_text: "このテキストを削除しますか？", text_deleted: "削除しました", export_done: "エクスポート完了", import_done: "インポート完了", restore_confirm: "このバックアップを復元しますか？現在のデータは置き換えられます。", no_voice: "この言語の音声がインストールされていません。システム設定で言語パックをインストールしてください。", demo_title: "デモ：英語の基本", app_title: "AnchoText", open_dictionary_app: "辞書アプリ", open_online: "オンラインサービス", fallback_no_data: "この単語の辞書データがありません。外部サービスを使用してください：", settings_external: "外部辞書", dict_app: "辞書アプリ", dict_app_custom: "カスタムURLスキーム", online_service: "オンラインサービスURL", save_custom: "保存", missing_word: "辞書に単語が見つかりません", start_quiz: "開始", quiz_back: "戻る", setup_quiz: "カード設定", preset: "プリセット", custom: "カスタム", add_custom: "カスタムを追加", delete: "削除", active: "有効", preview_text: "素早い茶色の狐が怠惰な犬を飛び越える。", preview_trans: "/subayai chairo no kitsune ga taidana inu o tobikoeru/", preview_tgt: "The quick brown fox jumps over the lazy dog.", reset_section: "セクションをリセット", confirm_reset: "このセクションをデフォルトに戻しますか？", add_dictionary: "辞書を追加", edit_dictionary: "辞書を編集", dict_name: "名前", dict_url: "URLテンプレート（{word}, {lang}）", general_appearance: "一般と外観", text_settings: "テキスト設定", dictionaries: "辞書", speech_data: "音声とデータ" },
  de: { library: "Bibliothek", read: "Lesen", quiz: "Karten", settings: "Einstellungen", recent_texts: "Letzte Texte", no_texts: "Noch keine Texte. Tippe +, um den ersten hinzuzufügen.", lookup: "Nachschlagen", share: "Teilen", copy: "Kopieren", add_to_study: "Zum Lernen", due_now: "Fällig", total_cards: "Karten gesamt", all: "Alle", show_answer: "Antwort zeigen", again: "Nochmal", hard: "Schwer", good: "Gut", easy: "Leicht", no_cards: "Noch keine Karten. Füge Wörter aus dem Leser hinzu.", all_caught_up: "Alles wiederholt!", deck: "Stapel", card_faces: "Kartenseiten", front: "Vorderseite", back: "Rückseite", target_word: "Wort", word_transcription: "Worttranskription", word_translation: "Wortübersetzung", sentence: "Satz", sentence_translation: "Satzübersetzung", deck_source: "Stapelquelle", all_texts: "Alle Texte", appearance: "Aussehen", theme: "Design", accent: "Akzentfarbe", typography: "Typografie", font_size: "Schriftgröße", font_family: "Schriftart", line_spacing: "Zeilenabstand", para_spacing: "Absatzabstand", text_align: "Ausrichtung", left: "Links", justify: "Blocksatz", center: "Zentriert", reader: "Leser", reader_settings: "Leser-Einstellungen", show_translation: "Zeilenweise Übersetzung zeigen", show_transcription: "Transkription zeigen", highlight_vocab: "Vokabeln hervorheben", interface_language: "Oberflächensprache", data_backup: "Daten & Backup", storage_status: "Speicherstatus", export_data: "Alle Daten exportieren", import_backup: "Backup importieren", local_backups: "Lokale Backups", no_backups: "Noch keine Backups.", tts_management: "Sprachausgabe", tts_engine: "Bevorzugte Stimme", tts_missing: "Keine Stimme für diese Sprache", tts_open_settings: "System-TTS-Einstellungen öffnen", restore: "Wiederherstellen", export_json: "JSON exportieren", import_json: "JSON importieren", done: "Fertig", cancel: "Abbrechen", save: "Speichern", next: "Weiter", back: "Zurück", add_text: "Text hinzufügen", load_json: "JSON laden", create_step: "Schrittweise erstellen", already_in_srs: "Bereits im Stapel", add_to_srs: "Zum Stapel", enter_translation: "Übersetzung eingeben...", not_in_dict: "Nicht im Textwörterbuch. Übersetzung hinzufügen:", text_saved: "Text gespeichert!", added_to_srs: "Zum Stapel hinzugefügt", delete_text: "Diesen Text löschen?", text_deleted: "Text gelöscht", export_done: "Backup exportiert", import_done: "Backup importiert", restore_confirm: "Dieses Backup wiederherstellen? Aktuelle Daten werden ersetzt.", no_voice: "Keine Stimme für diese Sprache installiert. Installiere ein Sprachpaket in den Systemeinstellungen.", demo_title: "Demo: Englisch Grundlagen", app_title: "AnchoText", open_dictionary_app: "Wörterbuch-App", open_online: "Online-Dienst", fallback_no_data: "Keine Wörterbuchdaten für dieses Wort. Nutze einen externen Dienst:", settings_external: "Externe Wörterbücher", dict_app: "Wörterbuch-App", dict_app_custom: "Benutzerdefiniertes URL-Schema", online_service: "Online-Dienst-URL", save_custom: "Speichern", missing_word: "Wort nicht im Wörterbuch gefunden", start_quiz: "Starten", quiz_back: "Zurück", setup_quiz: "Karten einrichten", preset: "Voreinstellung", custom: "Benutzerdefiniert", add_custom: "Benutzerdefiniert hinzufügen", delete: "Löschen", active: "Aktiv", preview_text: "Der schnelle braune Fuchs springt über den faulen Hund.", preview_trans: "/deːɐ̯ ˈʃnɛlə ˈbʁaʊ̯nə fʊks ʃpʁɪŋt ˈyːbɐ deːn ˈfaʊ̯lən hʊnt/", preview_tgt: "The quick brown fox jumps over the lazy dog.", reset_section: "Abschnitt zurücksetzen", confirm_reset: "Diesen Abschnitt zurücksetzen?", add_dictionary: "Wörterbuch hinzufügen", edit_dictionary: "Wörterbuch bearbeiten", dict_name: "Name", dict_url: "URL-Vorlage ({word}, {lang})", general_appearance: "Allgemein & Aussehen", text_settings: "Texteinstellungen", dictionaries: "Wörterbücher", speech_data: "Sprache & Daten" }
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

/* ---------- Defaults for per-section reset ---------- */
const DEFAULTS = {
  general: { theme: "amoled", accent: "#3B82F6", uiLang: "en" },
  text: {
    fontSize: 21, fontFamily: "serif", lineHeight: 1.7, paraSpacing: 22, textAlign: "left",
    showTranslation: true, showTranscription: true, highlightVocabulary: true,
    showPinyin: true, showRomaja: true, showRomaji: true, showHiragana: true
  },
  dict: { externalDictAppPreset: "google", externalWebPreset: "google", externalDictAppCustom: [], externalWebCustom: [] },
  speech: { ttsVoiceURI: "", speed: 1 }
};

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
    fontSize: 21,
    fontFamily: "serif",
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
    // Reader-scoped typography — never affects UI
    root.setProperty("--reader-font-size", state.settings.fontSize + "px");
    root.setProperty("--line-height", state.settings.lineHeight);
    root.setProperty("--para-spacing", state.settings.paraSpacing + "px");
    root.setProperty("--text-align", state.settings.textAlign);
    const families = {
      sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      serif: 'Georgia, "Times New Roman", serif',
      mono: '"SF Mono", Menlo, Consolas, monospace'
    };
    root.setProperty("--reader-font-family", families[state.settings.fontFamily] || families.serif);
    applyI18n();
  },
  async resetSection(section) {
    const defs = DEFAULTS[section];
    if (!defs) return;
    for (const [k, v] of Object.entries(defs)) {
      state.settings[k] = v;
      await state.db.put("settings", { key: k, value: v });
    }
    this.apply();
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
    this.syncBottomBar();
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

      let transcription = "";
      if (lang === "zh" && showPinyin) transcription = this.findTranscription(tokens);
      else if (lang === "ko" && showRomaja) transcription = this.findTranscription(tokens);
      else if (lang === "ja" && (showRomaji || showHiragana)) transcription = this.findTranscription(tokens);
      else if (showIpa) transcription = this.findTranscription(tokens);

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
    // Apply highlight class based on global setting (fixes highlight rendering)
    container.classList.toggle("highlight-active", !!state.settings.highlightVocabulary);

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

    const langSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="preview-icon"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`;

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
    this.syncBottomBar();
  },

  // === Bottom-bar tools (Task 1.3) ===
  async toggleTranslation() {
    await Settings.save("showTranslation", !state.settings.showTranslation);
    this.render(); this.renderPlayerBar(); this.syncBottomBar();
  },
  async toggleTranscription() {
    const lang = this.text?.src;
    const key = lang === "zh" ? "showPinyin"
              : lang === "ko" ? "showRomaja"
              : lang === "ja" ? "showRomaji"
              : "showTranscription";
    await Settings.save(key, !state.settings[key]);
    this.render(); this.renderPlayerBar(); this.syncBottomBar();
  },
  async toggleHighlight() {
    await Settings.save("highlightVocabulary", !state.settings.highlightVocabulary);
    this.render();
    this.syncBottomBar();
  },
  syncBottomBar() {
    const s = state.settings;
    const lang = this.text?.src;
    $("#btn-translation")?.classList.toggle("active", s.showTranslation);
    const trKey = lang === "zh" ? "showPinyin"
                : lang === "ko" ? "showRomaja"
                : lang === "ja" ? "showRomaji"
                : "showTranscription";
    $("#btn-transcription")?.classList.toggle("active", s[trKey]);
    $("#btn-highlight")?.classList.toggle("active", s.highlightVocabulary);
    $("#reader-content")?.classList.toggle("highlight-active", s.highlightVocabulary);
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

    let deepLink = null;
    if (isAndroid) deepLink = "intent:#Intent;action=com.android.settings.TTS_SETTINGS;end";
    if (isIOS) deepLink = "App-Prefs:TextToSpeech";

    if (deepLink) {
      try { window.location.href = deepLink; }
      catch { try { window.open(deepLink, "_blank"); } catch {} }
    }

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
      .replace(/\{tgt\}/g, encodeURIComponent(this._tgt))
      .replace(/\{lang\}/g, encodeURIComponent(this._tgt));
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

    // === Task 2.3: parallel 2-column chip card-faces selector ===
    const faceLabels = {
      word: t("target_word"),
      transcription: t("word_transcription"),
      translation: t("word_translation"),
      example: t("sentence"),
      exampleTranslation: t("sentence_translation")
    };
    const frontFields = state.settings.frontFields || ["word"];
    const backFields = state.settings.backFields || ["transcription", "translation", "example", "exampleTranslation"];

    const renderChips = (fields, prefix) => Object.entries(faceLabels).map(([k, label]) => {
      const on = fields.includes(k);
      return `<button class="face-chip ${on ? "active" : ""}" data-face="${prefix}" data-key="${k}" type="button">
        <span class="chip-prefix">${on ? "✓" : "○"}</span>${esc(label)}
      </button>`;
    }).join("");

    const faceSettingsHtml = `
      <div class="flashcard-settings">
        <div class="flashcard-settings-title">${esc(t("card_faces"))}</div>
        <div class="face-columns">
          <div class="face-col">
            <div class="face-col-head">${esc(t("front"))}</div>
            ${renderChips(frontFields, "front")}
          </div>
          <div class="face-col">
            <div class="face-col-head">${esc(t("back"))}</div>
            ${renderChips(backFields, "back")}
          </div>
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
    // === Parallel chip selector bindings ===
    $$(".face-chip", container).forEach(chip => {
      chip.addEventListener("click", async () => {
        const group = chip.dataset.face === "front" ? "frontFields" : "backFields";
        const key = chip.dataset.key;
        const cur = new Set(state.settings[group]);
        cur.has(key) ? cur.delete(key) : cur.add(key);
        const fallback = group === "frontFields" ? ["word"] : ["translation"];
        await Settings.save(group, cur.size ? [...cur] : fallback);
        this.render();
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

  // === Task 3: single-container review card, zero layout shift ===
  renderActive() {
    $("#quiz-setup").hidden = true;
    const active = $("#quiz-active");
    active.hidden = false;

    const card = state.quiz.current;
    if (!card) { this.backToSetup(); return; }
    const total = state.quiz.queue.length;
    const idx = state.quiz.queue.findIndex(c => c.id === card.id);
    const pct = total ? Math.round(((idx + 1) / total) * 100) : 0;

    const s = state.settings;
    const front = s.frontFields || ["word"];
    const back = s.backFields || ["transcription","translation","example","exampleTranslation"];
    const revealed = state.quiz.revealed;

    const slot = (html, backOnly) => {
      const visible = !backOnly || revealed;
      return `<div class="card-slot ${backOnly ? "back-slot" : ""} ${visible ? "show" : ""}">${html}</div>`;
    };

    const wordHtml = `
      <div class="word-row">
        <span class="card-word">${esc(card.word)}</span>
        <button class="card-audio" id="quiz-speak" aria-label="Speak" type="button">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
          </svg>
        </button>
      </div>`;

    // front-only word, back-only transcription/translation/example
    const wordOnFront = front.includes("word");
    const trOnBack = back.includes("transcription") && !front.includes("transcription");
    const transOnBack = back.includes("translation") && !front.includes("translation");
    const exOnBack = (back.includes("example") || back.includes("exampleTranslation")) && !front.includes("example") && !front.includes("exampleTranslation");

    active.innerHTML = `
      <div class="quiz-active-header">
        <button class="icon-btn quiz-back" id="quiz-back-btn" aria-label="Back" type="button">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="review-card" id="review-card">
        <div class="card-lang">${esc(langName(card.src))} → ${esc(langName(card.tgt))}</div>

        ${wordOnFront ? slot(wordHtml, false) : ""}
        ${trOnBack && card.transcription ? slot(`<div class="card-transcription">/${esc(card.transcription)}/</div>`, true) : ""}
        <div class="card-divider"></div>
        ${transOnBack ? slot(`<div class="card-translation">${esc(card.translation)}</div>`, true) : ""}
        ${exOnBack ? slot(`
          <div class="card-example-block">
            ${card.example ? `<div class="card-example">${esc(card.example)}</div>` : ""}
            ${card.exampleTranslation ? `<div class="card-example-tgt">${esc(card.exampleTranslation)}</div>` : ""}
          </div>`, true) : ""}

        <div class="flip-hint ${revealed ? "hidden" : ""}">${esc(t("show_answer"))}</div>
      </div>

      ${revealed ? `
        <div class="srs-bar">
          <button class="srs-btn srs-again" data-quality="0" type="button">${esc(t("again"))}</button>
          <button class="srs-btn srs-hard" data-quality="3" type="button">${esc(t("hard"))}</button>
          <button class="srs-btn srs-good" data-quality="4" type="button">${esc(t("good"))}</button>
          <button class="srs-btn srs-easy" data-quality="5" type="button">${esc(t("easy"))}</button>
        </div>
      ` : `<button class="btn btn-primary reveal-btn" id="quiz-reveal" type="button">${esc(t("show_answer"))}</button>`}
    `;

    // Event isolation: audio does not flip the card
    $("#quiz-speak")?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!Speech.hasVoice(card.src)) { Reader.promptTTSInstall(card.src); return; }
      Speech.speak(card.word, card.src, { rate: 0.85 });
    });
    $("#review-card")?.addEventListener("click", (e) => {
      if (e.target.closest("#quiz-speak")) return;
      if (!state.quiz.revealed) { state.quiz.revealed = true; this.renderActive(); }
    });
    $("#quiz-reveal")?.addEventListener("click", () => { state.quiz.revealed = true; this.renderActive(); });
    $("#quiz-back-btn")?.addEventListener("click", () => this.backToSetup());
    $$(".srs-btn", active).forEach(btn => {
      btn.addEventListener("click", async () => {
        const q = parseInt(btn.dataset.quality, 10);
        const updated = SM2.review(card, q);
        await state.db.put("cards", updated);
        const i = state.quiz.queue.findIndex(c => c.id === card.id);
        if (i >= 0) state.quiz.queue[i] = updated;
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
   Theme & display toggles removed per Task 1.1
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
    body.innerHTML = `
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
          <button class="align-btn ${s.textAlign === "left" ? "selected" : ""}" data-ralign="left" type="button" title="${esc(t("left"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg></button>
          <button class="align-btn ${s.textAlign === "justify" ? "selected" : ""}" data-ralign="justify" type="button" title="${esc(t("justify"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg></button>
          <button class="align-btn ${s.textAlign === "center" ? "selected" : ""}" data-ralign="center" type="button" title="${esc(t("center"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="18" y1="18" x2="6" y2="18"/></svg></button>
        </div>
      </div>
    `;
    this.bind();
  },

  bind() {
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
  }
};

/* ============================================================
   SETTINGS UI (grouped, live preview, presets)
   Task 4: section cards with per-section Reset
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

    const resetIcon = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>`;
    const sectionHeader = (title, resetKey) => `
      <div class="section-header">
        <div class="settings-section-title">${esc(title)}</div>
        <button class="reset-btn" data-reset="${resetKey}" aria-label="${esc(t("reset_section"))}" title="${esc(t("reset_section"))}">${resetIcon}</button>
      </div>`;

    // === Section 1: General & Appearance ===
    const generalSection = `
      <div class="settings-section" data-section="general">
        ${sectionHeader(t("general_appearance"), "general")}
        <div class="section-body">
          <div class="settings-item">
            <div class="settings-item-label">${esc(t("interface_language"))}</div>
            <select id="ui-lang-select">
              ${langs.map(l => `<option value="${l}" ${s.uiLang === l ? "selected" : ""}>${langNames[l]}</option>`).join("")}
            </select>
          </div>
          <div class="settings-item" style="flex-direction:column;align-items:stretch;">
            <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("theme"))}</div>
            <div class="theme-toggle">
              ${themes.map(th => `<button class="theme-btn ${s.theme === th.key ? "selected" : ""}" data-theme="${th.key}" type="button">${th.label}</button>`).join("")}
            </div>
          </div>
          <div class="settings-item" style="flex-direction:column;align-items:stretch;">
            <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("accent"))}</div>
            <div class="color-row">
              ${accents.map(c => `<div class="color-dot ${s.accent === c ? "selected" : ""}" style="background:${c}" data-accent="${c}"></div>`).join("")}
            </div>
          </div>
        </div>
      </div>`;

    // === Section 2: Text settings (sticky preview + controls) ===
    const textSection = `
      <div class="settings-section" data-section="text">
        ${sectionHeader(t("text_settings"), "text")}
        <div class="section-body">
          <div class="live-preview" id="live-preview"></div>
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
            <select id="font-family-select">
              <option value="sans" ${s.fontFamily === "sans" ? "selected" : ""}>System Sans</option>
              <option value="serif" ${s.fontFamily === "serif" ? "selected" : ""}>Serif</option>
              <option value="mono" ${s.fontFamily === "mono" ? "selected" : ""}>Monospace</option>
            </select>
          </div>
          <div class="settings-item">
            <div class="settings-item-label">${esc(t("text_align"))}</div>
            <div class="align-buttons" style="flex:0 0 auto;">
              <button class="align-btn ${s.textAlign === "left" ? "selected" : ""}" data-align="left" type="button" title="${esc(t("left"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg></button>
              <button class="align-btn ${s.textAlign === "justify" ? "selected" : ""}" data-align="justify" type="button" title="${esc(t("justify"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="21" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="3" y2="18"/></svg></button>
              <button class="align-btn ${s.textAlign === "center" ? "selected" : ""}" data-align="center" type="button" title="${esc(t("center"))}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="18" y1="18" x2="6" y2="18"/></svg></button>
            </div>
          </div>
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
      </div>`;

    // === Section 3: Dictionaries (unified list with radio + edit) ===
    const allDicts = [
      ...DICT_APP_PRESETS.map(p => ({ ...p, kind: "preset" })),
      ...(s.externalDictAppCustom || []).map(c => ({ ...c, kind: "custom" }))
    ];
    const allWeb = [
      ...ONLINE_PRESETS.map(p => ({ ...p, kind: "preset" })),
      ...(s.externalWebCustom || []).map(c => ({ ...c, kind: "custom" }))
    ];
    const dictRow = (d, active, group) => `
      <div class="dict-row ${active ? "active" : ""}" data-group="${group}" data-id="${esc(d.id)}">
        <input type="radio" name="active-${group}" value="${esc(d.id)}" ${active ? "checked" : ""} />
        <div class="dict-meta">
          <div class="dict-name">${esc(d.name)}${d.kind === "custom" ? ` <span style="color:var(--text-3);font-weight:400;">(${esc(t("custom"))})</span>` : ""}</div>
          <div class="dict-url">${esc(d.url)}</div>
        </div>
        <button class="icon-btn-sm" data-edit-dict="${esc(d.id)}" data-edit-group="${group}" aria-label="Edit" title="${esc(t("edit_dictionary"))}">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>
        </button>
      </div>`;

    const dictSection = `
      <div class="settings-section" data-section="dict">
        ${sectionHeader(t("dictionaries"), "dict")}
        <div class="section-body">
          <div class="settings-item" style="flex-direction:column;align-items:stretch;">
            <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("dict_app"))}</div>
            <div class="preset-list" id="dict-app-list">
              ${allDicts.map(d => dictRow(d, s.externalDictAppPreset === d.id, "app")).join("")}
            </div>
            <button class="btn btn-secondary" id="dict-add" style="margin-top:10px;padding:8px 12px;font-size:13px;">+ ${esc(t("add_dictionary"))}</button>
          </div>
          <div class="settings-item" style="flex-direction:column;align-items:stretch;">
            <div class="settings-item-label" style="margin-bottom:8px;">${esc(t("online_service"))}</div>
            <div class="preset-list" id="dict-web-list">
              ${allWeb.map(d => dictRow(d, s.externalWebPreset === d.id, "web")).join("")}
            </div>
            <button class="btn btn-secondary" id="web-add" style="margin-top:10px;padding:8px 12px;font-size:13px;">+ ${esc(t("add_dictionary"))}</button>
          </div>
        </div>
      </div>`;

    // === Section 4: Speech & Data ===
    const speechSection = `
      <div class="settings-section" data-section="speech">
        ${sectionHeader(t("speech_data"), "speech")}
        <div class="section-body">
          <div class="settings-item">
            <div class="settings-item-label">${esc(t("tts_engine"))}</div>
            <select id="tts-voice-select">
              <option value="">Auto</option>
              ${voiceOptions.map(v => `<option value="${esc(v.voiceURI)}" ${s.ttsVoiceURI === v.voiceURI ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`).join("")}
            </select>
          </div>
          <button class="settings-row-btn" id="tts-open-system" type="button">
            <span>${esc(t("tts_open_settings"))}</span>
            <span class="chevron">›</span>
          </button>
          ${!state.speech.voices.length ? `<div class="settings-item"><div class="settings-item-sub">${esc(t("no_voice"))}</div></div>` : ""}
        </div>
      </div>`;

    const dataSection = `
      <div class="settings-section" data-section="data">
        <div class="section-header">
          <div class="settings-section-title">${esc(t("data_backup"))}</div>
        </div>
        <div class="section-body">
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
            <button class="btn btn-primary" id="btn-export" type="button" style="padding:10px 16px;">${esc(t("export_json"))}</button>
          </div>
          <div class="settings-item">
            <div class="settings-item-label">${esc(t("import_backup"))}</div>
            <button class="btn btn-secondary" id="btn-import" type="button" style="padding:10px 16px;">${esc(t("import_json"))}</button>
            <input type="file" id="import-file" accept=".json,application/json" hidden />
          </div>
          <div class="settings-item" style="flex-direction:column;align-items:stretch;">
            <div class="settings-item-label" style="margin-bottom:6px;">${esc(t("local_backups"))} (${backups.length})</div>
            ${backups.length ? backups.map(b => `
              <div class="backup-item">
                <div>
                  <div style="font-weight:500;">${esc(b.reason || "auto")}</div>
                  <div class="backup-time">${new Date(b.timestamp).toLocaleString()} · ${(b.delta.texts || []).length} texts, ${(b.delta.cards || []).length} cards</div>
                </div>
                <button class="btn btn-ghost" data-restore="${esc(b.id)}" type="button" style="padding:8px 12px;font-size:13px;">${esc(t("restore"))}</button>
              </div>
            `).join("") : `<div class="backup-item" style="color:var(--text-2);">${esc(t("no_backups"))}</div>`}
          </div>
        </div>
      </div>`;

    container.innerHTML = generalSection + textSection + dictSection + speechSection + dataSection +
      `<div style="text-align:center;color:var(--text-2);font-size:12px;padding:10px 0 30px;">AnchoText · Offline PWA · v4.1</div>`;

    this.renderPreview();
    this.bind();
  },

  renderPreview() {
    const p = $("#live-preview"); if (!p) return;
    const s = state.settings;
    p.innerHTML = `
      <div class="preview-original">${esc(t("preview_text"))}</div>
      ${s.showTranscription ? `<div class="preview-trans">${esc(t("preview_trans"))}</div>` : ""}
      ${s.showTranslation ? `<div class="preview-tgt">${esc(t("preview_tgt"))}</div>` : ""}
      <div style="margin-top:6px;">
        <span class="preview-word ${s.highlightVocabulary ? "highlight" : ""}">${esc(t("preview_text").split(" ")[0])}</span>
        <span style="color:var(--text-3);font-size:12px;font-family:var(--font-ui);"> ← ${s.highlightVocabulary ? "highlight" : "no highlight"}</span>
      </div>
    `;
  },

  async checkPersist() { if (!navigator.storage || !navigator.storage.persisted) return false; try { return await navigator.storage.persisted(); } catch { return false; } },
  async getStorageUsage() {
    let used = 0, quota = 0;
    try { if (navigator.storage && navigator.storage.estimate) { const est = await navigator.storage.estimate(); used = est.usage || 0; quota = est.quota || 0; } } catch {}
    const fmt = (b) => b < 1024 ? b + " B" : b < 1048576 ? (b / 1024).toFixed(1) + " KB" : (b / 1048576).toFixed(1) + " MB";
    return { used: fmt(used), quota: fmt(quota), percent: quota ? Math.min(100, Math.round((used / quota) * 100)) : 0 };
  },

  openDictEditor(group, id) {
    const isApp = group === "app";
    const presets = isApp ? DICT_APP_PRESETS : ONLINE_PRESETS;
    const customList = isApp ? (state.settings.externalDictAppCustom || []) : (state.settings.externalWebCustom || []);
    const preset = presets.find(p => p.id === id);
    const custom = customList.find(c => c.id === id);
    const existing = custom || preset;
    if (!existing) return;

    const isCustom = !!custom;
    $("#modal-title").textContent = t("edit_dictionary");
    $("#modal-body").innerHTML = `
      <div class="field" style="margin-bottom:10px;">
        <label>${esc(t("dict_name"))}</label>
        <input type="text" id="de-name" value="${esc(existing.name)}" ${!isCustom ? "disabled" : ""} />
      </div>
      <div class="field" style="margin-bottom:10px;">
        <label>${esc(t("dict_url"))}</label>
        <input type="text" id="de-url" value="${esc(existing.url)}" ${!isCustom ? "disabled" : ""} />
      </div>
      ${!isCustom ? `<p style="font-size:12px;color:var(--text-3);">Preset dictionaries cannot be edited. Add a custom one to modify.</p>` : ""}
    `;
    $("#modal-footer").innerHTML = `
      <button class="btn btn-ghost" id="de-cancel" type="button">${esc(t("cancel"))}</button>
      ${isCustom ? `<button class="btn btn-primary" id="de-save" type="button">${esc(t("save"))}</button>` : ""}
    `;
    UI.openModal();
    $("#de-cancel")?.addEventListener("click", () => UI.closeModal());
    $("#de-save")?.addEventListener("click", async () => {
      const name = $("#de-name").value.trim();
      const url = $("#de-url").value.trim();
      if (!name || !url) { toast(t("save_custom")); return; }
      if (isApp) {
        const list = (state.settings.externalDictAppCustom || []).map(c => c.id === id ? { ...c, name, url } : c);
        await Settings.save("externalDictAppCustom", list);
      } else {
        const list = (state.settings.externalWebCustom || []).map(c => c.id === id ? { ...c, name, url } : c);
        await Settings.save("externalWebCustom", list);
      }
      UI.closeModal();
      this.render();
    });
  },

  addDict(group) {
    const isApp = group === "app";
    $("#modal-title").textContent = t("add_dictionary");
    $("#modal-body").innerHTML = `
      <div class="field" style="margin-bottom:10px;">
        <label>${esc(t("dict_name"))}</label>
        <input type="text" id="de-name" placeholder="My dictionary" />
      </div>
      <div class="field" style="margin-bottom:10px;">
        <label>${esc(t("dict_url"))}</label>
        <input type="text" id="de-url" placeholder="https://example.com/?q={word}&sl={src}&tl={tgt}" />
      </div>
    `;
    $("#modal-footer").innerHTML = `
      <button class="btn btn-ghost" id="de-cancel" type="button">${esc(t("cancel"))}</button>
      <button class="btn btn-primary" id="de-save" type="button">${esc(t("save"))}</button>
    `;
    UI.openModal();
    $("#de-cancel")?.addEventListener("click", () => UI.closeModal());
    $("#de-save")?.addEventListener("click", async () => {
      const name = $("#de-name").value.trim();
      const url = $("#de-url").value.trim();
      if (!name || !url) { toast("Name and URL required"); return; }
      const newId = "custom_" + uid();
      const entry = { id: newId, name, url };
      if (isApp) {
        const list = [...(state.settings.externalDictAppCustom || []), entry];
        await Settings.save("externalDictAppCustom", list);
      } else {
        const list = [...(state.settings.externalWebCustom || []), entry];
        await Settings.save("externalWebCustom", list);
      }
      UI.closeModal();
      this.render();
    });
  },

  bind() {
    const s = state.settings;

    // --- Reset buttons ---
    $$("[data-reset]").forEach(btn => {
      btn.addEventListener("click", async () => {
        if (!confirm(t("confirm_reset"))) return;
        await Settings.resetSection(btn.dataset.reset);
        toast(t("reset_section"));
        this.render();
      });
    });

    // --- General ---
    $("#ui-lang-select")?.addEventListener("change", async (e) => {
      await Settings.save("uiLang", e.target.value);
      this.render(); Nav.switch(Nav.currentTab);
    });
    $$("[data-theme]").forEach(btn => {
      btn.addEventListener("click", async () => {
        await Settings.save("theme", btn.dataset.theme);
        $$("[data-theme]").forEach(b => b.classList.toggle("selected", b === btn));
      });
    });
    $$("[data-accent]").forEach(dot => {
      dot.addEventListener("click", async () => {
        await Settings.save("accent", dot.dataset.accent);
        $$("[data-accent]").forEach(d => d.classList.toggle("selected", d === dot));
      });
    });

    // --- Text settings: real-time preview binding ---
    const syncPreview = () => {
      this.renderPreview();
      if (Reader.text) Reader.render();
    };
    $("#font-size-range")?.addEventListener("input", async (e) => {
      const v = parseInt(e.target.value, 10);
      $("#sp-fs-val").textContent = v + "px";
      await Settings.save("fontSize", v);
      syncPreview();
    });
    $("#line-height-range")?.addEventListener("input", async (e) => {
      const v = parseFloat(e.target.value);
      $("#sp-lh-val").textContent = v;
      await Settings.save("lineHeight", v);
      syncPreview();
    });
    $("#para-spacing-range")?.addEventListener("input", async (e) => {
      const v = parseInt(e.target.value, 10);
      $("#sp-ps-val").textContent = v + "px";
      await Settings.save("paraSpacing", v);
      syncPreview();
    });
    $("#font-family-select")?.addEventListener("change", async (e) => {
      await Settings.save("fontFamily", e.target.value);
      syncPreview();
    });
    $$("[data-align]").forEach(btn => {
      btn.addEventListener("click", async () => {
        await Settings.save("textAlign", btn.dataset.align);
        $$("[data-align]").forEach(b => b.classList.toggle("selected", b === btn));
        syncPreview();
      });
    });
    $("#toggle-translation")?.addEventListener("change", async (e) => {
      await Settings.save("showTranslation", e.target.checked);
      this.renderPreview();
      if (Reader.text) { Reader.render(); Reader.renderPlayerBar(); Reader.syncBottomBar(); }
    });
    $("#toggle-transcription")?.addEventListener("change", async (e) => {
      await Settings.save("showTranscription", e.target.checked);
      this.renderPreview();
      if (Reader.text) { Reader.render(); Reader.renderPlayerBar(); Reader.syncBottomBar(); }
    });
    $("#toggle-vocab")?.addEventListener("change", async (e) => {
      await Settings.save("highlightVocabulary", e.target.checked);
      this.renderPreview();
      if (Reader.text) { Reader.render(); Reader.syncBottomBar(); }
    });

    // --- Dictionaries ---
    $$("[data-group] input[type=radio]").forEach(radio => {
      radio.addEventListener("change", async () => {
        const row = radio.closest("[data-group]");
        const group = row.dataset.group;
        const key = group === "app" ? "externalDictAppPreset" : "externalWebPreset";
        await Settings.save(key, radio.value);
        this.render();
      });
    });
    $$("[data-edit-dict]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.openDictEditor(btn.dataset.editGroup, btn.dataset.editDict);
      });
    });
    $("#dict-add")?.addEventListener("click", () => this.addDict("app"));
    $("#web-add")?.addEventListener("click", () => this.addDict("web"));

    // --- Speech ---
    $("#tts-voice-select")?.addEventListener("change", async (e) => {
      await Settings.save("ttsVoiceURI", e.target.value);
    });
    $("#tts-open-system")?.addEventListener("click", () => TTS.openSystemSettings());

    // --- Data ---
    $("#btn-export")?.addEventListener("click", async () => {
      await Backup.exportAll();
      toast(t("export_done"));
    });
    $("#btn-import")?.addEventListener("click", () => $("#import-file").click());
    $("#import-file")?.addEventListener("change", async (e) => {
      const file = e.target.files[0]; if (!file) return;
      try {
        await Backup.importAll(file);
        toast(t("import_done"));
        await Settings.load();
        this.render();
      } catch (err) { toast("Import failed: " + err.message); }
      e.target.value = "";
    });
    $$("[data-restore]").forEach(btn => {
      btn.addEventListener("click", async () => {
        if (!confirm(t("restore_confirm"))) return;
        await Backup.restore(btn.dataset.restore);
        await Settings.load();
        toast(t("import_done"));
        this.render();
      });
    });
  }
};

/* ============================================================
   UI (modal)
   ============================================================ */
const UI = {
  openModal() { $("#modal-backdrop").hidden = false; $("#modal").hidden = false; $("#modal").setAttribute("aria-hidden", "false"); },
  closeModal() { $("#modal-backdrop").hidden = true; $("#modal").hidden = true; $("#modal").setAttribute("aria-hidden", "true"); }
};

/* ============================================================
   Global event wiring
   ============================================================ */
function wireGlobal() {
  $$(".tab").forEach(tab => tab.addEventListener("click", () => Nav.switch(tab.dataset.tab)));

  // Reader top bar
  $("#reader-close")?.addEventListener("click", () => Reader.close());
  $("#reader-settings-btn")?.addEventListener("click", () => {
    const p = $("#reader-settings-panel");
    if (p.hidden) ReaderSettings.open(); else ReaderSettings.close();
  });
  $("#rsp-close")?.addEventListener("click", () => ReaderSettings.close());

  // Player
  $("#btn-play")?.addEventListener("click", () => Reader.togglePlay());
  $("#btn-prev")?.addEventListener("click", () => Reader.prev());
  $("#btn-next")?.addEventListener("click", () => Reader.next());
  $("#speed-btn")?.addEventListener("click", () => Reader.cycleSpeed());

  // Bottom bar tools (Task 1.3)
  $("#btn-translation")?.addEventListener("click", () => Reader.toggleTranslation());
  $("#btn-transcription")?.addEventListener("click", () => Reader.toggleTranscription());
  $("#btn-highlight")?.addEventListener("click", () => Reader.toggleHighlight());

  // FAB
  $("#fab-add")?.addEventListener("click", async () => {
    const choice = confirm("Add demo text? (Cancel to cancel)");
    if (choice) {
      await Library.createDemoText();
      toast(t("text_saved"));
      Nav.switch("library");
    }
  });

  // Fallback menu
  $("#fb-dict-app")?.addEventListener("click", () => FallbackMenu.openDictApp());
  $("#fb-web")?.addEventListener("click", () => FallbackMenu.openWebService());
  $("#fb-share")?.addEventListener("click", () => FallbackMenu.share());
  $("#fallback-menu-backdrop")?.addEventListener("click", () => FallbackMenu.close());

  // Word sheet backdrop
  $("#word-sheet-backdrop")?.addEventListener("click", () => WordSheet.close());

  // Modal backdrop
  $("#modal-backdrop")?.addEventListener("click", () => UI.closeModal());

  // Reader settings panel outside click
  document.addEventListener("click", (e) => {
    const p = $("#reader-settings-panel");
    if (!p || p.hidden) return;
    if (p.contains(e.target)) return;
    if (e.target.closest("#reader-settings-btn")) return;
    ReaderSettings.close();
  });
}

/* ============================================================
   Boot
   ============================================================ */
(async function boot() {
  await state.db.open();
  await Settings.load();
  Speech.loadVoices();
  if (state.speech.synth && state.speech.synth.onvoiceschanged !== undefined) {
    state.speech.synth.onvoiceschanged = () => Speech.loadVoices();
  }
  state.cards = await state.db.getAll("cards");
  wireGlobal();
  Nav.switch("library");
})();