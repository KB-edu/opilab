/* ÕpiLab — shared, offline bilingual support. One preference for all pages. */
(function(global){
"use strict";
if(global.OpilabTranslations)return;
const STORE="opilab.translation.language";
const LANGS=[{id:"et",name:"Eesti keel (tõlketa)"},{id:"en",name:"English"},{id:"uk",name:"Українська"},{id:"ru",name:"Русский"},{id:"vi",name:"Tiếng Việt"}];
const indexes={en:0,uk:1,ru:2,vi:3};
const UI={"Tõlkeabi":["Translation help","Допомога з перекладом","Помощь с переводом","Hỗ trợ dịch"],"Õpetajale":["Teacher","Для вчителя","Для учителя","Dành cho giáo viên"],"Õpetaja vaade":["Teacher mode","Режим учителя","Режим учителя","Chế độ giáo viên"],"Õpetaja vaade · Kõik osad on avatud. Proovivastused ei muuda õpilase tulemusi.":["Teacher mode · All sections are open. Trial answers do not change student results.","Режим учителя · Усі розділи відкриті. Пробні відповіді не змінюють результати учня.","Режим учителя · Все разделы открыты. Пробные ответы не меняют результаты ученика.","Chế độ giáo viên · Tất cả các phần đã mở. Câu trả lời thử không thay đổi kết quả của học sinh."],"Välju õpetaja vaatest":["Exit teacher mode","Вийти з режиму учителя","Выйти из режима учителя","Thoát chế độ giáo viên"],"Tunniplaan":["Lesson plan","План уроку","План урока","Kế hoạch bài học"],"Enne alustamist":["Before you start","Перед початком","Перед началом","Trước khi bắt đầu"],"Tunni aeg on lõppenud.":["The lesson time has ended.","Час уроку вичерпано.","Время урока закончилось.","Thời gian bài học đã hết."],"120 minutit on möödunud. Selle vahekaardi vastused ja tulemused on kustutatud.":["120 minutes have passed. Answers and results in this tab have been deleted.","Минуло 120 хвилин. Відповіді та результати в цій вкладці видалено.","Прошло 120 минут. Ответы и результаты в этой вкладке удалены.","Đã qua 120 phút. Câu trả lời và kết quả trong tab này đã bị xóa."],"Alusta uuesti":["Start again","Почати заново","Начать заново","Bắt đầu lại"],"Vastuseid ei saadeta õpetajale. Tulemused säilivad ainult selles vahekaardis kuni 120 minutit.":["Answers are not sent to the teacher. Results are kept only in this tab for up to 120 minutes.","Відповіді не надсилаються вчителю. Результати зберігаються лише в цій вкладці до 120 хвилин.","Ответы не отправляются учителю. Результаты хранятся только в этой вкладке до 120 минут.","Câu trả lời không được gửi cho giáo viên. Kết quả chỉ được lưu trong tab này tối đa 120 phút."],"Allikad ja illustratsioonid":["Sources and illustrations","Джерела та ілюстрації","Источники и иллюстрации","Nguồn và hình minh họa"],"Sisesta PIN-kood, et avada kõik tunnitöö osad korraga.":["Enter the PIN to open all sections at once.","Введи PIN-код, щоб відкрити всі розділи одразу.","Введи PIN-код, чтобы открыть все разделы сразу.","Nhập mã PIN để mở tất cả các phần cùng lúc."],"Õpetaja PIN-kood":["Teacher PIN","ПІН-код учителя","PIN-код учителя","Mã PIN giáo viên"],"Loobu":["Cancel","Скасувати","Отмена","Hủy"],"Ava kõik osad":["Open all sections","Відкрити всі розділи","Открыть все разделы","Mở tất cả các phần"],"Kõik osad on avatud. Õpetaja proovivastuseid ei salvestata õpilase tulemustena.":["All sections are open. Teacher trial answers are not saved as student results.","Усі розділи відкриті. Пробні відповіді вчителя не зберігаються як результати учня.","Все разделы открыты. Пробные ответы учителя не сохраняются как результаты ученика.","Tất cả các phần đã mở. Câu trả lời thử của giáo viên không được lưu như kết quả học sinh."],"Kustuta tulemused":["Delete results","Видалити результати","Удалить результаты","Xóa kết quả"],"Kas kustutada selle vahekaardi kõik õpilase ja õpetaja proovivastused ning alustada uuesti õpilase vaates?":["Delete all student and teacher trial answers in this tab and restart in student mode?","Видалити всі відповіді учня та пробні відповіді вчителя в цій вкладці й почати заново в режимі учня?","Удалить все ответы ученика и пробные ответы учителя в этой вкладке и начать заново в режиме ученика?","Xóa tất cả câu trả lời của học sinh và câu trả lời thử của giáo viên trong tab này rồi bắt đầu lại ở chế độ học sinh?"],"Vale PIN-kood.":["Incorrect PIN.","Неправильний PIN-код.","Неверный PIN-код.","Mã PIN không đúng."],"Ülesanded":["Tasks","Завдання","Задания","Bài tập"],"Vali vastus":["Choose an answer","Обери відповідь","Выбери ответ","Chọn câu trả lời"],"Vali mõiste":["Choose a concept","Обери поняття","Выбери понятие","Chọn khái niệm"],"Kirjuta vastus":["Write your answer","Напиши відповідь","Напиши ответ","Viết câu trả lời"],"Kirjuta oma vastus siia...":["Write your answer here...","Напиши свою відповідь тут...","Напиши свой ответ здесь...","Viết câu trả lời của em tại đây..."],"Vasta eesti keeles.":["Answer in Estonian.","Відповідай естонською мовою.","Отвечай на эстонском языке.","Trả lời bằng tiếng Estonia."],"Kontrolli vastuseid":["Check answers","Перевір відповіді","Проверь ответы","Kiểm tra câu trả lời"],"Eelmine osa":["Previous section","Попередній розділ","Предыдущий раздел","Phần trước"],"Järgmine osa":["Next section","Наступний розділ","Следующий раздел","Phần tiếp theo"],"Vaata kokkuvõtet":["View summary","Переглянути підсумок","Посмотреть итог","Xem tổng kết"],"Osa on tehtud.":["Section completed.","Розділ виконано.","Раздел выполнен.","Đã hoàn thành phần này."],"Hästi tehtud! Järgmine osa on avatud.":["Well done! The next section is open.","Молодець! Наступний розділ відкрито.","Молодец! Следующий раздел открыт.","Làm tốt lắm! Phần tiếp theo đã mở."],"Osa on tehtud. Kõik osad on juba avatud.":["Section completed. All sections are already open.","Розділ виконано. Усі розділи вже відкрито.","Раздел выполнен. Все разделы уже открыты.","Đã hoàn thành phần này. Tất cả các phần đã mở."],"Kõik prooviosad on tehtud.":["All trial sections are completed.","Усі пробні розділи виконано.","Все пробные разделы выполнены.","Đã hoàn thành tất cả các phần thử."],"Tunnitöö on lõpetatud. Näita kokkuvõtet õpetajale.":["The lesson is complete. Show the summary to your teacher.","Роботу завершено. Покажи підсумок учителю.","Работа завершена. Покажи итог учителю.","Đã hoàn thành bài học. Cho giáo viên xem tổng kết."],"Minu kokkuvõte":["My summary","Мій підсумок","Мой итог","Tổng kết của em"],"Õpetaja proovikokkuvõte":["Teacher trial summary","Пробний підсумок учителя","Пробный итог учителя","Tổng kết thử của giáo viên"],"Proovivastuseid ei salvestata õpilase tulemustena.":["Trial answers are not saved as student results.","Пробні відповіді не зберігаються як результати учня.","Пробные ответы не сохраняются как результаты ученика.","Câu trả lời thử không được lưu như kết quả học sinh."],"Näita kokkuvõtet õpetajale. Ära sulge vahekaarti enne, kui õpetaja on seda vaadanud.":["Show the summary to your teacher. Do not close the tab until the teacher has seen it.","Покажи підсумок учителю. Не закривай вкладку, доки вчитель її не перегляне.","Покажи итог учителю. Не закрывай вкладку, пока учитель не посмотрит её.","Cho giáo viên xem tổng kết. Đừng đóng tab trước khi giáo viên xem."],"Palun vasta sellele küsimusele.":["Please answer this question.","Будь ласка, відповідай на це запитання.","Пожалуйста, ответь на этот вопрос.","Vui lòng trả lời câu hỏi này."],"Mõtle järjestus veel kord läbi.":["Think through the order again.","Подумай над послідовністю ще раз.","Обдумай последовательность ещё раз.","Hãy suy nghĩ lại về trình tự."],"Vähemalt üks kaart on vales rühmas. Proovi uuesti.":["At least one card is in the wrong group. Try again.","Щонайменше одна картка в неправильній групі. Спробуй знову.","Как минимум одна карточка находится не в той группе. Попробуй снова.","Ít nhất một thẻ nằm sai nhóm. Hãy thử lại."],"Vähemalt üks seos vajab parandamist.":["At least one match needs correcting.","Щонайменше один зв'язок потрібно виправити.","Как минимум одну пару нужно исправить.","Ít nhất một cặp cần được sửa."],"Arvuta vahe uuesti ja nihuta liugurit.":["Calculate the difference again and move the slider.","Обчисли різницю ще раз і пересунь повзунок.","Вычисли разницу заново и передвинь ползунок.","Tính lại chênh lệch và di chuyển thanh trượt."],"Kontrolli lünkadesse valitud sõnu.":["Check the words selected for the blanks.","Перевір слова, вибрані для пропусків.","Проверь слова, выбранные для пропусков.","Kiểm tra các từ đã chọn cho chỗ trống."],"Proovi uuesti. Vaata üle teema selgitus.":["Try again. Review the explanation.","Спробуй знову. Переглянь пояснення теми.","Попробуй снова. Просмотри объяснение темы.","Hãy thử lại. Xem lại phần giải thích."],"Õige.":["Correct.","Правильно.","Верно.","Đúng."],"Proovi uuesti.":["Try again.","Спробуй знову.","Попробуй снова.","Hãy thử lại."],"Vastus on salvestatud; pikkus vastab juhisele. Sisu hindab õpetaja. Võrdle:":["Your answer has been saved and meets the length requirement. The teacher assesses the content. Compare:","Відповідь збережено; обсяг відповідає вимогам. Зміст оцінює вчитель. Порівняй:","Ответ сохранён и соответствует требованиям по объёму. Содержание оценивает учитель. Сравни:","Câu trả lời đã được lưu và đáp ứng yêu cầu về độ dài. Giáo viên đánh giá nội dung. Hãy so sánh:"],"Lohista kaarte rühmadesse või vali kaart ja vajuta sobivale rühmale. Valitud kaarti saad ümber tõsta.":["Drag cards into groups or select a card and tap the appropriate group. You can move a selected card.","Перетягни картки до груп або вибери картку й натисни відповідну групу. Вибрану картку можна перемістити.","Перетащи карточки в группы или выбери карточку и нажми на подходящую группу. Выбранную карточку можно переместить.","Kéo thẻ vào các nhóm hoặc chọn thẻ rồi nhấn nhóm phù hợp. Em có thể di chuyển thẻ đã chọn."],"Kaardid":["Cards","Картки","Карточки","Thẻ"],"Kõik kaardid on rühmades.":["All cards are in groups.","Усі картки в групах.","Все карточки распределены по группам.","Tất cả các thẻ đã được xếp vào nhóm."],"Tagasi kaartide hulka":["Return to the card bank","Повернути до набору карток","Вернуть к списку карточек","Trả về kho thẻ"],"Vali esmalt kaart.":["Select a card first.","Спочатку обери картку.","Сначала выбери карточку.","Trước tiên chọn một thẻ."],"Lohista siia":["Drag here","Перетягни сюди","Перетащи сюда","Kéo vào đây"],"Kaart eemaldati rühmast.":["Card removed from the group.","Картку видалено з групи.","Карточка убрана из группы.","Đã bỏ thẻ khỏi nhóm."],"Valik tühistatud.":["Selection cancelled.","Вибір скасовано.","Выбор отменён.","Đã hủy lựa chọn."],"Kaardid on tagasi valikus.":["Cards have returned to the card bank.","Картки повернуто до набору.","Карточки возвращены в список.","Các thẻ đã trở về kho thẻ."],"Vali vasakult üks kaart ja seejärel paremalt sobiv paariline. Ühenduse muutmiseks vali kaart uuesti.":["Select a card on the left, then its match on the right. To change a connection, select the card again.","Обери картку зліва, потім відповідну пару справа. Щоб змінити зв'язок, обери картку ще раз.","Выбери карточку слева, затем подходящую пару справа. Чтобы изменить связь, выбери карточку заново.","Chọn một thẻ bên trái, rồi chọn thẻ tương ứng bên phải. Để thay đổi kết nối, chọn lại thẻ."],"Vali esmalt vasakpoolne kaart.":["Select a card on the left first.","Спочатку обери ліву картку.","Сначала выбери карточку слева.","Trước tiên chọn thẻ bên trái."],"Eemalda ühendused":["Clear connections","Видалити зв'язки","Удалить соединения","Xóa kết nối"],"Ühendused eemaldati.":["Connections cleared.","Зв'язки видалено.","Соединения удалены.","Đã xóa kết nối."],"Lohista kaarte soovitud järjekorda või kasuta üles- ja allanoole nuppe.":["Drag the cards into the desired order or use the up and down arrow buttons.","Перетягни картки в потрібному порядку або використовуй кнопки зі стрілками вгору й униз.","Перетащи карточки в нужном порядке или используй стрелки вверх и вниз.","Kéo các thẻ vào thứ tự mong muốn hoặc dùng nút mũi tên lên và xuống."],"Taasta algne järjekord":["Restore original order","Відновити початковий порядок","Восстановить начальный порядок","Khôi phục thứ tự ban đầu"],"Algne järjekord taastatud.":["Original order restored.","Початковий порядок відновлено.","Начальный порядок восстановлен.","Đã khôi phục thứ tự ban đầu."],"Vali otsitav element, seejärel vajuta fotol sobivale tähistatud kohale. Pärast klõpsu näed lühiselgitust.":["Choose the element to find, then tap the matching marked spot in the picture. After clicking, you will see a brief explanation.","Обери елемент, який треба знайти, потім натисни відповідне позначене місце на зображенні. Після натискання побачиш коротке пояснення.","Выбери искомый элемент, затем нажми на соответствующее отмеченное место на изображении. После нажатия увидишь краткое объяснение.","Chọn yếu tố cần tìm, sau đó nhấn vị trí đánh dấu phù hợp trên hình. Sau khi nhấn, em sẽ thấy giải thích ngắn."],"Otsitavad elemendid":["Elements to find","Елементи для пошуку","Искомые элементы","Các yếu tố cần tìm"],"Vali pildilt tähistatud koht, et avada selgitus.":["Select a marked spot in the picture to open an explanation.","Обери позначене місце на зображенні, щоб відкрити пояснення.","Выбери отмеченное место на изображении, чтобы открыть объяснение.","Chọn vị trí đánh dấu trên hình để mở phần giải thích."],"Tühista valikud":["Clear selections","Скасувати вибір","Отменить выбор","Xóa lựa chọn"],"Valikud tühistati.":["Selections cleared.","Вибір скасовано.","Выборы отменены.","Đã xóa lựa chọn."],"Nihuta liugurit. Täpseks valimiseks kasuta ka nooleklahve või + / − nuppe.":["Move the slider. For a precise value, use arrow keys or the + / − buttons.","Пересунь повзунок. Для точного вибору використовуй стрілки або кнопки + / −.","Передвинь ползунок. Для точного выбора используй стрелки или кнопки + / −.","Di chuyển thanh trượt. Để chọn chính xác, dùng phím mũi tên hoặc nút + / −."],"Valimata":["Not selected","Не вибрано","Не выбрано","Chưa chọn"],"Vali iga lünga jaoks sobiv mõiste.":["Choose the correct concept for each blank.","Обери відповідне поняття для кожного пропуску.","Выбери подходящее понятие для каждого пропуска.","Chọn khái niệm phù hợp cho mỗi chỗ trống."],"Tehtud":["Completed","Виконано","Выполнено","Hoàn thành"],"Lukus":["Locked","Заблоковано","Закрыто","Đã khóa"],"Avatud":["Open","Відкрито","Открыто","Đã mở"],"Automaatselt õiged":["Correct by automatic check","Правильні за автоматичною перевіркою","Верные при автоматической проверке","Đúng qua kiểm tra tự động"],"Esimesel kontrollil õiged":["Correct on the first check","Правильні з першої перевірки","Верные при первой проверке","Đúng ở lần kiểm tra đầu tiên"],"Kirjalikud vastused":["Written answers","Письмові відповіді","Письменные ответы","Câu trả lời bằng văn bản"],"Kirjalike vastuste sisu ei hinnatud automaatselt. Õpetaja saab neid lugeda allpool.":["The content of written answers was not graded automatically. The teacher can read them below.","Зміст письмових відповідей не оцінювався автоматично. Учитель може прочитати їх нижче.","Содержание письменных ответов не оценивалось автоматически. Учитель может прочитать их ниже.","Nội dung câu trả lời viết không được chấm tự động. Giáo viên có thể đọc chúng bên dưới."]};
const NOTE="opilab-translation";
const ignore=".opilab-translation,.opilab-language-control,[data-i18n-ignore]";
const SEL=[
 "h1","h2","h3:not(.question-title)","h4","p","summary",
 ".question-title > span:not(.q-num)","label:not(.choice):not(.radio-option)",".choice > span",
 "button:not(.step):not(.hot-dot):not(.order-arrow):not(.range-nudge):not(.section-head):not(.tab):not(.color-btn):not(.achievement-button):not(.emoji-choice):not(.cell)",
 ".step-title",".step-meta",".term > b",".hot-info > strong",".order-text",
 ".mechanic-label",".mechanic-count",".range-value",".word-count",
 ".hero-kicker",".crumb","#progress-text","#timer",".time-badge",
 ".teacher-banner > span",".footer",".callout",".chart-key > div > span:last-child",
 ".statbar > span:first-child",".bars > b",".metric > span",".report-answer > b",".feedback",
 ".eyebrow",".back","footer",".storage-info",".side-stat > span",".side-list li > span:last-child",
 ".report-stat > span",".achievement-name",".achievement-count",".achievement-info",".head-text > strong",".head-text > small",
 ".radio-option > span",".emoji-choice > span:not(.emoji)","figcaption","th","td",".field small",
 ".ref-item > small",".ref-item > strong",".stat > small",".saved-banner",".teacher-note > strong",".teacher-note",
 ".field-label",".balance-hint",".bank-label",".balance-status",".balance-message",".chart-y",".chart-x",".xlabels > span",
 ".match-head > span",".book-title",".question-legend > span",".check-summary","#progress-label",
 ".tab-title",".tab-state",".stage-label",".sheet-title > span:not(.sheet-logo)",".tool-label",".color-btn > span:not(.swatch)",
 ".selection-info",".name-error",".worksheet-tab",".saved",".legend",".path-note",".steps > li",
 ".rule-head > span:not(.swatch):not(.rule-status)",".free-counter > span",".bottom-note",".progress-row > span",
 "#question-counter",".given > span"
].join(",");
const STYLE=`
.opilab-language-control{display:flex;align-items:center;gap:6px;flex:none;color:#37596c;white-space:nowrap;font-size:12px;font-weight:700}
.opilab-language-control select{max-width:160px;min-height:37px;padding:7px 9px;border:1px solid #bfd4dc;border-radius:9px;background:#fff;color:#254d5b;font-size:13px;font-weight:650}
.opilab-language-control label{font-size:12px;color:#607584}
.opilab-translation{display:block;color:#64727d!important;font-size:.84em!important;font-style:italic!important;font-weight:400!important;letter-spacing:normal!important;text-transform:none!important;line-height:1.45!important;white-space:normal!important;overflow-wrap:anywhere!important;margin:3px 0 0!important;min-width:0;text-shadow:none!important}
.opilab-translation:empty{display:none!important}
.color-btn>span:not(.swatch),.radio-option>span,.emoji-choice>span:not(.emoji),.head-text,.tab-copy{min-width:0}
.sheet-title:has(.opilab-translation){flex-wrap:wrap}
.pair-button:has(>.opilab-translation){flex-wrap:wrap}
.pair-button>.opilab-translation{flex-basis:100%}
.achievement-name .opilab-translation{font-size:.76em!important}
.teacher-banner>span{min-width:0;flex:1}
.xlabels>span>.opilab-translation{font-size:10px!important}

.hero .opilab-translation{color:#d9e7ea!important}.hero h1 .opilab-translation{font-size:.46em!important;font-weight:500!important}
.teacher-btn .opilab-translation{font-size:10px!important}.step-title .opilab-translation{font-size:11px!important}.step-meta .opilab-translation{font-size:10px!important}
.pair-tile:has(>.opilab-translation){flex-wrap:wrap}.pair-tile>.opilab-translation,.section-title>.opilab-translation{flex-basis:100%;margin-top:0!important;order:3}
.section-title:has(>.opilab-translation){flex-wrap:wrap}.section-title>.opilab-translation{font-size:13px!important}
.question-title>span:not(.q-num){min-width:0}.choice>span{min-width:0}.bucket-target>.opilab-translation,.hot-target>.opilab-translation{font-size:11px!important}
.opilab-select-translation{display:block;margin:4px 0 0!important;padding:0 2px;color:#64727d!important;font-size:12px!important;font-style:italic!important;line-height:1.45!important;grid-column:2;min-width:0}
.cloze-text>.opilab-translation{border-top:1px dashed #d2e0e4;margin-top:12px!important;padding-top:9px;line-height:1.7!important}
.statbar>span:first-child .opilab-translation{font-size:11px!important}.opilab-language-control select:focus-visible{outline:2px solid #6bafd0;outline-offset:2px}
.primary>.opilab-translation,.danger>.opilab-translation{color:#e5edf1!important}
@media(max-width:700px){.opilab-language-control{flex-direction:column;align-items:flex-start;gap:0}.opilab-language-control select{max-width:125px;min-height:33px;padding:5px;font-size:11px}.opilab-language-control label{font-size:10px}.topbar-inner:has(.opilab-language-control){flex-wrap:wrap;gap:8px}.topbar-inner:has(.opilab-language-control) .crumb{display:none}.opilab-language-control{margin-left:auto}.opilab-translation{font-size:.83em!important}.opilab-select-translation{grid-column:1/-1}}
`;
function readLang(){try{const v=global.localStorage.getItem(STORE);return LANGS.some(x=>x.id===v)?v:"et"}catch{return "et"}}
function normalize(s){return String(s??"").replace(/\s+/gu," ").trim()}
function source(el){
 let out="";
 for(const n of el.childNodes||[]){
  if(n.nodeType===3){out+=n.nodeValue||"";continue}
  if(n.nodeType!==1)continue;
  if(n.matches(ignore+",.q-num,.qnum,.pair-marker,.pair-badge,.step-no,.section-number,.emoji,.achievement-medal,.swatch,select,input,textarea,img,canvas,svg"))continue;
  if(n.tagName==="BR"){out+=" ";continue}
  out+=source(n)
 }
 return normalize(out)
}
function mount(options={}){
 if(document.getElementById("opilab-lang"))return;
 const dictionary=Object.assign({},UI,options.dictionary||{}), lower=new Map(Object.keys(dictionary).map(k=>[k.toLocaleLowerCase("et"),dictionary[k]]));
 let lang=readLang(), pending=false, repainting=false, observer;
 const pick=values=>values?.[indexes[lang]]||"";
 function translate(text){
  const k=normalize(text);if(!k||lang==="et")return "";
  const exact=pick(dictionary[k]||lower.get(k.toLocaleLowerCase("et")));if(exact)return exact;
  const L=(en,uk,ru,vi)=>pick([en,uk,ru,vi]);
  let m;
  // Numeric and composed UI strings. Translate only known interface text.
  if((m=k.match(/^(\d+) \/ (\d+) (osa läbitud|tehtud|märki kogutud)$/))) {
   const units={"osa läbitud":["sections completed","розділів пройдено","частей пройдено","phần đã hoàn thành"],tehtud:["completed","виконано","выполнено","đã hoàn thành"],"märki kogutud":["badges earned","значків отримано","значков получено","huy hiệu đạt được"]};
   return m[1]+" / "+m[2]+" "+pick(units[m[3]]);
  }
  if((m=k.match(/^(\d+) min · (.+)$/))){const t=translate(m[2]);if(t)return L(m[1]+" min",m[1]+" хв",m[1]+" мин",m[1]+" phút")+" · "+t}
  if((m=k.match(/^(\d+)\. (.+)$/))){const t=translate(m[2]);if(t)return m[1]+". "+t}
  if((m=k.match(/^Õpilaste arv: (\d+) raamatut$/)))return L("Number of pupils: "+m[1]+" books","Кількість учнів: "+m[1]+" книжок","Количество учеников: "+m[1]+" книг","Số học sinh: "+m[1]+" cuốn sách");
  if((m=k.match(/^(Küsimus|Arvutus|Tööleht|Ülesanne) (\d+)(.*)$/))){const t=translate(m[1]);if(t)return t+" "+m[2]+m[3]}
  if((m=k.match(/^Kontrollimata · (\d+) min$/)))return translate("Kontrollimata ·")+" "+L(m[1]+" min",m[1]+" хв",m[1]+" мин",m[1]+" phút");
  if((m=k.match(/^Kõik õige · (\d+)\. kontroll$/)))return L("All correct · check "+m[1],"Усе правильно · перевірка "+m[1],"Всё верно · проверка "+m[1],"Tất cả đúng · lần kiểm tra "+m[1]);
  if((m=k.match(/^(\d+) viga · paranda vastused$/)))return L(m[1]+" errors · correct the answers",m[1]+" помилок · виправ відповіді",m[1]+" ошибок · исправь ответы",m[1]+" lỗi · sửa đáp án");
  if((m=k.match(/^(\d+\s*\/\s*\d+) (õiged\. .+)$/))){const t=translate(m[2]);if(t)return m[1]+" "+t}
  if((m=k.match(/^Kontroll nr (\d+): (\d+\/\d+) õiget vastust\. (.+)$/))){let t=translate(m[3]);const d=m[3].match(/^(\d+) viga\. (.+)$/);if(!t&&d){t=d[1]+" "+translate("viga. "+d[2])}return L("Check no. ","Перевірка № ","Проверка № ","Kiểm tra số ")+m[1]+": "+m[2]+" "+L("correct answers.","правильних відповідей.","верных ответов.","câu đúng.")+(t?" "+t:"")}
  if((m=k.match(/^(Saavutatud:|Lukus:) (.+)$/))){const t=translate(m[2]);if(t)return translate(m[1])+" "+t}
  if((m=k.match(/^Parandamata vastused \((\d+)\)$/)))return translate("Parandamata vastused (")+m[1]+")";
  if((m=k.match(/^Valitud: ([A-Z]+\d+(?::[A-Z]+\d+)?)(?: \((\d+) lahtrit\))?$/)))return L("Selected: ","Вибрано: ","Выбрано: ","Đã chọn: ")+m[1]+(m[2]?" ("+m[2]+" "+L("cells","клітинок","ячеек","ô")+")":"");
  if((m=k.match(/^Sisesta lahter A1–([A-Z]+\d+) või vahemik, näiteks B2:D4\.$/)))return translate("Sisesta lahter A1–")+m[1]+" "+translate("või vahemik, näiteks B2:D4.");
  if((m=k.match(/^Õige! Salapildil on (.+)\.(?: (Järgmine ülesanne avaneb kohe…))?$/))){const t=translate(m[1]);return translate("Õige! Salapildil on")+(t?" "+t+".":" "+m[1]+".")+(m[2]?" "+translate(m[2]):"")}
  if(k==="Väga hea! Lahtrid ja vahemikud on õigesti värvitud. Järgmine ülesanne avaneb kohe…")return translate("Väga hea! Lahtrid ja vahemikud on õigesti värvitud.")+" "+translate("Järgmine ülesanne avaneb kohe…");
  if((m=k.match(/^Õigesti värvitud: (\d+ \/ \d+)\. (.*)Proovi uuesti\.$/))){let t=translate("Õigesti värvitud:")+" "+m[1]+". ";const missing=m[2].match(/Täida veel (\d+) lahtrit\./),wrong=m[2].match(/Paranda (\d+) vale või üleliigselt värvitud lahtrit\./);if(missing)t+=L("Fill another "+missing[1]+" cells. ","Заповни ще "+missing[1]+" клітинок. ","Заполни ещё "+missing[1]+" ячеек. ","Tô thêm "+missing[1]+" ô. ");if(wrong)t+=L("Correct "+wrong[1]+" incorrectly or extra coloured cells. ","Виправ "+wrong[1]+" неправильних або зайвих клітинок. ","Исправь "+wrong[1]+" неверных или лишних ячеек. ","Sửa "+wrong[1]+" ô tô sai hoặc thừa. ");return t+translate("Proovi uuesti.")}
  if((m=k.match(/^Palun (.+)\.$/))){const parts=m[1].split(", "),out=parts.map(x=>{const n=x.match(/^värvi veel vähemalt (\d+) lahtrit$/);return n?L("colour at least "+n[1]+" more cells","зафарбуй ще щонайменше "+n[1]+" клітинок","закрась ещё не менее "+n[1]+" ячеек","tô thêm ít nhất "+n[1]+" ô"):translate(x)});if(out.every(Boolean))return translate("Palun")+" "+out.join(", ")+"."}
  if((m=k.match(/^(Antud:|Leida:) (.+)$/)))return translate(m[1])+" "+m[2];
  if((m=k.match(/^((?:🔥|🤔|😵‍💫) )(.+)$/u))){const t=translate(m[2]);if(t)return m[1]+t}
  if((m=k.match(/^(\d+) \/ (\d+) osa tehtud$/)))return L(`${m[1]} / ${m[2]} sections completed`,`${m[1]} / ${m[2]} розділів виконано`,`${m[1]} / ${m[2]} разделов выполнено`,`Đã hoàn thành ${m[1]} / ${m[2]} phần`);
  if((m=k.match(/^Aega jäänud (\d+:\d+)$/)))return L(`Time remaining ${m[1]}`,`Залишилося ${m[1]}`,`Осталось ${m[1]}`,`Còn lại ${m[1]}`);
  if((m=k.match(/^(\d+) min · (Tehtud|Lukus|Avatud)$/)))return L(`${m[1]} min`,`${m[1]} хв`,`${m[1]} мин`,`${m[1]} phút`)+" · "+translate(m[2]);
  if((m=k.match(/^(\d+) min$/)))return L(`${m[1]} min`,`${m[1]} хв`,`${m[1]} мин`,`${m[1]} phút`);
  if((m=k.match(/^(\d+) \/ (\d+) (paigutatud|paari|elementi|sõna)$/))){
   const units={paigutatud:["placed","розподілено","распределено","đã xếp"],paari:["pairs","пар","пар","cặp"],elementi:["elements","елементів","элементов","yếu tố"],sõna:["words","слів","слов","từ"]};
   return m[1]+" / "+m[2]+" "+pick(units[m[3]])
  }
  if((m=k.match(/^(\d+) pp$/)))return m[1]+" "+L("percentage points","відс. пунктів","проц. пунктов","điểm phần trăm");
  if((m=k.match(/^(\d+) \/ (\d+) valmis\. Paranda (\d+) vastust ja kontrolli uuesti\.$/)))return L(`${m[1]} / ${m[2]} completed. Correct ${m[3]} answers and check again.`,`${m[1]} / ${m[2]} виконано. Виправ ${m[3]} відповідей і перевір знову.`,`${m[1]} / ${m[2]} выполнено. Исправь ${m[3]} ответов и проверь снова.`,`Đã hoàn thành ${m[1]} / ${m[2]}. Sửa ${m[3]} câu trả lời rồi kiểm tra lại.`);
  if((m=k.match(/^Lisa põhjendus: kirjuta vähemalt (\d+) sõna\.$/)))return L(`Add a reason: write at least ${m[1]} words.`,`Додай обґрунтування: напиши щонайменше ${m[1]} слів.`,`Добавь обоснование: напиши не менее ${m[1]} слов.`,`Thêm lý do: viết ít nhất ${m[1]} từ.`);
  const prefixes=["Õige.","Proovi uuesti.","Vastus on salvestatud; pikkus vastab juhisele. Sisu hindab õpetaja. Võrdle:"];
  for(const p of prefixes)if(k.startsWith(p+" ")){const tail=translate(k.slice(p.length+1));if(tail)return translate(p)+" "+tail}
  if((m=k.match(/^Kaart liigutati: (.+)\.$/))){const t=translate(m[1]);return t?L("Card moved: ","Картку переміщено: ","Карточка перемещена: ","Đã chuyển thẻ: ")+t+".":""}
  if((m=k.match(/^Valitud kaart: (.+)\. Vali rühm\.$/))){const t=translate(m[1]);return t?L("Selected card: ","Вибрана картка: ","Выбранная карточка: ","Thẻ đã chọn: ")+t+L(" Choose a group."," Обери групу."," Выбери группу."," Chọn nhóm."):""}
  if((m=k.match(/^Valitud: (.+)\. Vali parempoolne kaart\.$/))){const t=translate(m[1]);return t?L("Selected: ","Вибрано: ","Выбрано: ","Đã chọn: ")+t+L(". Choose the card on the right.",". Обери картку справа.",". Выбери карточку справа.",". Chọn thẻ bên phải."):""}
  if((m=k.match(/^Paar ühendatud: (.+) – (.+)\.$/))){const l=translate(m[1]),r=translate(m[2]);return l&&r?L("Connected: ","З'єднано: ","Соединено: ","Đã ghép: ")+l+" – "+r+".":""}
  if((m=k.match(/^Kaart liikus kohale (\d+)\.$/)))return L(`Card moved to position ${m[1]}.`,`Картку переміщено на позицію ${m[1]}.`,`Карточка перемещена на позицию ${m[1]}.`,`Đã chuyển thẻ đến vị trí ${m[1]}.`);
  if((m=k.match(/^Valitud: (.+)\. Vajuta sobivale kohale fotol\.$/))){const t=translate(m[1]);return t?L("Selected: ","Вибрано: ","Выбрано: ","Đã chọn: ")+t+L(". Tap the matching area.",". Натисни відповідне місце.",". Нажми на подходящее место.",". Nhấn vị trí phù hợp."):""}
  if((m=k.match(/^Avatud selgitus: (.+)\.$/))){const t=translate(m[1]);return t?L("Explanation opened: ","Відкрито пояснення: ","Открыто пояснение: ","Đã mở giải thích: ")+t+".":""}
  if((m=k.match(/^(.+) · ([A-Z])$/))){const t=translate(m[1]);return t?t+" · "+m[2]:""}
  return ""
 }
 function directNote(el){return Array.from(el.children||[]).find(n=>n.classList.contains(NOTE)&&!n.classList.contains("opilab-select-translation"))}
 function setNote(el,value){
  let n=directNote(el);
  if(value===source(el))value="";
  if(!value){if(n)n.remove();return}
  if(!n){n=document.createElement("span");n.className=NOTE;el.append(n)}
  if(n.lang!==lang)n.lang=lang;
  if(n.textContent!==value)n.textContent=value
 }
 function optionLabel(opt){
  if(!opt.hasAttribute("data-opilab-original")){const value=opt.value;opt.setAttribute("data-opilab-original",opt.textContent||"");if(!opt.hasAttribute("value"))opt.value=value;}
  return opt.getAttribute("data-opilab-original")
 }
 function decorateSelect(sel){
  if(sel.id==="opilab-lang"||sel.closest("[data-i18n-ignore]"))return;
  for(const opt of sel.options){
   const original=optionLabel(opt),tr=translate(original);
   const v=tr&&tr!==original?original+" — "+tr:original;
   if(opt.textContent!==v)opt.textContent=v;
  }
  const inCloze=sel.closest(".cloze-text");
  let n=sel.nextElementSibling;
  if(!n?.classList.contains("opilab-select-translation"))n=null;
  const current=sel.selectedOptions?.[0],value=current?translate(optionLabel(current)):"";
  if(!value||inCloze||sel.value==="-1"||sel.value===""){if(n)n.remove();return}
  if(!n){n=document.createElement("span");n.className=NOTE+" opilab-select-translation";sel.after(n)}
  if(n.lang!==lang)n.lang=lang;if(n.textContent!==value)n.textContent=value
 }
 function decorateCloze(el){
  if(lang==="et"){setNote(el,"");return}
  const out=[];
  for(const n of el.children){
   if(n.classList.contains(NOTE))continue;
   if(n.tagName==="SELECT"){
    const current=n.selectedOptions?.[0];out.push(n.value==="-1"||!current?"______":translate(optionLabel(current))||optionLabel(current));
   }else if(n.tagName==="SPAN"){const t=translate(source(n));if(t)out.push(t);else out.push(source(n))}
  }
  setNote(el,out.join(" ").replace(/\s+([.,;!?])/g,"$1"))
 }
 function refresh(){
  pending=false;if(repainting)return;repainting=true;observer?.disconnect();
  try{
   document.documentElement.dataset.opilabLanguage=lang;
   for(const el of document.querySelectorAll(SEL)){
    if(el.closest(ignore)||el.closest(".cloze-text"))continue;
    setNote(el,translate(source(el)))
   }
   for(const sel of document.querySelectorAll("select"))decorateSelect(sel);
   for(const el of document.querySelectorAll(".cloze-text"))decorateCloze(el);
   // Translated cards may change height; keep pair connectors aligned.
   if(typeof global.requestAnimationFrame==="function")global.requestAnimationFrame(()=>document.querySelectorAll(".pair-board").forEach(b=>b.drawLines?.()));
  }finally{repainting=false;observer?.observe(document.body,{subtree:true,childList:true,characterData:true})}
 }
 function schedule(){if(!pending){pending=true;if(typeof global.requestAnimationFrame==="function")global.requestAnimationFrame(refresh);else setTimeout(refresh,0)}}
 // One shared selector; all pages remember the same preference.
 if(!document.getElementById("opilab-i18n-style")){const style=document.createElement("style");style.id="opilab-i18n-style";style.textContent=STYLE;document.head.append(style)}
 const wrap=document.createElement("div");wrap.className="opilab-language-control";wrap.setAttribute("data-i18n-ignore","");
 const label=document.createElement("label");label.textContent="Tõlkeabi";label.htmlFor="opilab-lang";
 const sel=document.createElement("select");sel.id="opilab-lang";sel.setAttribute("aria-label","Tõlkeabi / Translation help");
 for(const l of LANGS){const opt=document.createElement("option");opt.value=l.id;opt.textContent=l.name;sel.append(opt)}sel.value=lang;wrap.append(label,sel);
 const anchor=document.querySelector(options.anchor||"#teacher-open");
 if(anchor)anchor.before(wrap);else (document.querySelector(".topbar-inner")||document.body).prepend(wrap);
 function setLanguage(next){if(!LANGS.some(l=>l.id===next))next="et";lang=next;sel.value=next;try{global.localStorage.setItem(STORE,next)}catch{}refresh()}
 sel.addEventListener("change",()=>setLanguage(sel.value));
 document.addEventListener("change",e=>{if(e.target!==sel&&e.target?.tagName==="SELECT")schedule()});
 global.addEventListener("storage",e=>{if(e.key===STORE&&LANGS.some(x=>x.id===e.newValue)){lang=e.newValue;sel.value=lang;refresh()}});
 if(typeof MutationObserver!=="undefined")observer=new MutationObserver(records=>{if(records.some(r=>!r.target.parentElement?.closest(".opilab-translation")&&!r.target.closest?.(".opilab-language-control")))schedule()});
 refresh();
 return {setLanguage,refresh,translate,get language(){return lang}}
}
global.OpilabTranslations={mount,readLang,storageKey:STORE};
})(window);
