/* ===== ដាក់ Link សៀវភៅនៅទីនេះ =====
   "ថ្នាក់-មុខវិជ្ជា": "link"
   ឧទាហរណ៍ PDF ក្នុង folder books:  "1-khmer": "books/1-khmer.pdf",
   ឧទាហរណ៍ Link ក្រៅ:               "1-math": "https://...",
*/
const BOOKS = {
  // ថ្នាក់បឋមសិក្សា
  "1-khmer": "https://sala.moeys.gov.kh/kh/library/00004345",
  "1-math": "https://sala.moeys.gov.kh/kh/library/00004344",
  "1-science": "https://sala.moeys.gov.kh/kh/library/00004346",
  "1-social": "https://sala.moeys.gov.kh/kh/library/00004346",
  "1-english": "",
  "1-art": "",
  "1-pe": "",
  "1-lifeskills": "",
  "2-khmer": "https://sala.moeys.gov.kh/kh/library/00004342",
  "2-math": "https://sala.moeys.gov.kh/kh/library/00004341",
  "2-science": "https://sala.moeys.gov.kh/kh/library/00004343",
  "2-social": "https://sala.moeys.gov.kh/kh/library/00004343",
  "2-english": "",
  "2-art": "",
  "2-pe": "",
  "2-lifeskills": "",
  "3-khmer": "https://sala.moeys.gov.kh/kh/library/00004339",
  "3-math": "https://sala.moeys.gov.kh/kh/library/00004338",
  "3-science": "https://sala.moeys.gov.kh/kh/library/00004340",
  "3-social": "https://sala.moeys.gov.kh/kh/library/00004340",
  "3-english": "",
  "3-art": "",
  "3-pe": "",
  "3-lifeskills": "",
  "4-khmer": "https://sala.moeys.gov.kh/kh/library/00004336",
  "4-math": "https://sala.moeys.gov.kh/kh/library/00004335",
  "4-science": "https://sala.moeys.gov.kh/kh/library/00004334",
  "4-social": "https://sala.moeys.gov.kh/kh/library/00004333",
  "4-english": "",
  "4-art": "",
  "4-pe": "",
  "4-lifeskills": "",
  "5-khmer": "https://sala.moeys.gov.kh/kh/library/00004329",
  "5-math": "https://sala.moeys.gov.kh/kh/library/00004330",
  "5-science": "https://sala.moeys.gov.kh/kh/library/00004331",
  "5-social": "https://sala.moeys.gov.kh/kh/library/00004332",
  "5-english": "",
  "5-art": "",
  "5-pe": "",
  "5-lifeskills": "",
  "6-khmer": "https://sala.moeys.gov.kh/kh/library/00007633",
  "6-math": "https://sala.moeys.gov.kh/kh/library/00004325",
  "6-science": "https://sala.moeys.gov.kh/kh/library/00004324",
  "6-social": "https://sala.moeys.gov.kh/kh/library/00004323",
  "6-english": "",
  "6-art": "",
  "6-pe": "",
  "6-lifeskills": "",
  // ថ្នាក់អនុវិទ្យាល័យ
  "7-khmer": "https://sala.moeys.gov.kh/kh/library/00004319",
  "7-math": "https://sala.moeys.gov.kh/kh/library/00000790",
  "7-physics": "https://sala.moeys.gov.kh/kh/library/00000646",
  "7-chemistry": "https://sala.moeys.gov.kh/kh/library/00000646",
  "7-biology": "https://sala.moeys.gov.kh/kh/library/00000646",
  "7-earth": "https://sala.moeys.gov.kh/kh/library/00000646",
  "7-history": "https://sala.moeys.gov.kh/kh/library/00004321",
  "7-geography": "https://sala.moeys.gov.kh/kh/library/00004321",
  "7-civics": "https://sala.moeys.gov.kh/kh/library/00004321",
  "7-english": "https://sala.moeys.gov.kh/kh/library/00004698",
  "7-ict": "",
  "7-pe": "",
  "8-khmer": "https://sala.moeys.gov.kh/kh/library/00000695",
  "8-math": "https://sala.moeys.gov.kh/kh/library/00006151",
  "8-physics": "https://sala.moeys.gov.kh/kh/library/00004312",
  "8-chemistry": "https://sala.moeys.gov.kh/kh/library/00004312",
  "8-biology": "https://sala.moeys.gov.kh/kh/library/00004312",
  "8-earth": "https://sala.moeys.gov.kh/kh/library/00004312",
  "8-history": "https://sala.moeys.gov.kh/kh/library/00000659",
  "8-geography": "https://sala.moeys.gov.kh/kh/library/00000659",
  "8-civics": "https://sala.moeys.gov.kh/kh/library/00000659",
  "8-english": "https://sala.moeys.gov.kh/kh/library/00004699",
  "8-ict": "",
  "8-pe": "",
  "9-khmer": "https://sala.moeys.gov.kh/kh/library/00004307",
  "9-math": "https://sala.moeys.gov.kh/kh/library/00004306",
  "9-physics": "https://sala.moeys.gov.kh/kh/library/00004309",
  "9-chemistry": "https://sala.moeys.gov.kh/kh/library/00004309",
  "9-biology": "https://sala.moeys.gov.kh/kh/library/00004309",
  "9-earth": "https://sala.moeys.gov.kh/kh/library/00004309",
  "9-history": "https://sala.moeys.gov.kh/kh/library/00004308",
  "9-geography": "https://sala.moeys.gov.kh/kh/library/00004308",
  "9-civics": "https://sala.moeys.gov.kh/kh/library/00004308",
  "9-english": "https://sala.moeys.gov.kh/kh/library/00002544",
  "9-ict": "",
  "9-pe": "",
  // ថ្នាក់វិទ្យាល័យ
  "10-khmer": "https://sala.moeys.gov.kh/kh/library/00003724",
  "10-math": ["https://sala.moeys.gov.kh/kh/library/00004300", "https://sala.moeys.gov.kh/kh/library/00004301"],
  "10-physics": "https://sala.moeys.gov.kh/kh/library/00004303",
  "10-chemistry": "",
  "10-biology": "https://sala.moeys.gov.kh/kh/library/00003700",
  "10-earth": "https://sala.moeys.gov.kh/kh/library/00004293",
  "10-history": "https://sala.moeys.gov.kh/kh/library/00004304",
  "10-geography": "https://sala.moeys.gov.kh/kh/library/00004304",
  "10-civics": "https://sala.moeys.gov.kh/kh/library/00004304",
  "10-english": "https://sala.moeys.gov.kh/kh/library/00005196",
  "10-ict": "",
  "10-pe": "",
  "11-khmer": "https://sala.moeys.gov.kh/kh/library/00004275",
  "11-math": "",
  "11-physics": "https://sala.moeys.gov.kh/kh/library/00004277",
  "11-chemistry": "https://sala.moeys.gov.kh/kh/library/00004280",
  "11-biology": "https://sala.moeys.gov.kh/kh/library/00004290",
  "11-earth": "https://sala.moeys.gov.kh/kh/library/00004283",
  "11-history": "https://sala.moeys.gov.kh/kh/library/00004289",
  "11-geography": "https://sala.moeys.gov.kh/kh/library/00004288",
  "11-civics": "https://sala.moeys.gov.kh/kh/library/00004305",
  "11-english": "https://sala.moeys.gov.kh/kh/library/00005198",
  "11-ict": "",
  "11-pe": "",
  "12-khmer": "https://sala.moeys.gov.kh/kh/library/00004279",
  "12-math": ["https://sala.moeys.gov.kh/kh/library/00004282", "https://sala.moeys.gov.kh/kh/library/00004284"],
  "12-physics": "https://sala.moeys.gov.kh/kh/library/00004286",
  "12-chemistry": "https://sala.moeys.gov.kh/kh/library/00004271",
  "12-biology": "https://sala.moeys.gov.kh/kh/library/00004269",
  "12-earth": "https://sala.moeys.gov.kh/kh/library/00004273",
  "12-history": "https://sala.moeys.gov.kh/kh/library/00004278",
  "12-geography": "https://sala.moeys.gov.kh/kh/library/00004276",
  "12-civics": "https://sala.moeys.gov.kh/kh/library/00004281",
  "12-english": "https://sala.moeys.gov.kh/kh/library/00005199",
  "12-ict": "",
  "12-pe": "",
};

const LEVELS = {
  primary: { title: "ថ្នាក់បឋមសិក្សា", grades: [1, 2, 3, 4, 5, 6] },
  secondary: { title: "ថ្នាក់អនុវិទ្យាល័យ", grades: [7, 8, 9] },
  high: { title: "ថ្នាក់វិទ្យាល័យ", grades: [10, 11, 12] }
};

const SUBJECTS = {
  khmer: "ភាសាខ្មែរ",
  math: "គណិតវិទ្យា",
  science: "វិទ្យាសាស្ត្រ",
  social: "សិក្សាសង្គម",
  english: "ភាសាអង់គ្លេស",
  art: "អប់រំសិល្បៈ",
  pe: "អប់រំកាយ",
  lifeskills: "បំណិនជីវិត",
  physics: "រូបវិទ្យា",
  chemistry: "គីមីវិទ្យា",
  biology: "ជីវវិទ្យា",
  earth: "ផែនដីវិទ្យា",
  history: "ប្រវត្តិវិទ្យា",
  geography: "ភូមិវិទ្យា",
  civics: "សីលធម៌-ពលរដ្ឋ",
  ict: "ព័ត៌មានវិទ្យា"
};

const params = new URLSearchParams(location.search);
const level = LEVELS[params.get("level")];
const subject = params.get("subject");
const list = document.getElementById("book-list");

if (level && SUBJECTS[subject]) {
  document.getElementById("book-title").textContent =
    "សៀវភៅ" + SUBJECTS[subject] + " - " + level.title;

  level.grades.forEach(function (grade) {
    const link = BOOKS[grade + "-" + subject];
    const names = level === LEVELS.high && subject === "math" && grade === 12
      ? ["មូលដ្ឋាន", "កម្រិតខ្ពស់"] : ["ភាគ១", "ភាគ២"];
    const button = link
      ? [].concat(link).map(function (url, i) {
          const text = Array.isArray(link) ? "បើក " + names[i] : "បើកសៀវភៅ";
          return '<a class="btn btn-warning fw-bold m-1" target="_blank" rel="noopener" href="' + url + '">' + text + '</a>';
        }).join("")
      : '<span class="btn btn-secondary disabled">មិនទាន់មាន</span>';

    list.insertAdjacentHTML("beforeend",
      '<div class="col-6 col-md-4"><div class="info-card course-card">' +
      '<div class="book-cover">' +
      '<div class="cover-empty"><i class="bi bi-book"></i><span>' + SUBJECTS[subject] + '</span><small>ថ្នាក់ទី' + grade + '</small></div>' +
      '<img src="books/covers/' + grade + '-' + subject + '.jpg" alt="សៀវភៅ' + SUBJECTS[subject] + ' ថ្នាក់ទី' + grade + '" onerror="this.remove()">' +
      '</div>' +
      '<h5>ថ្នាក់ទី' + grade + '</h5>' + button + '</div></div>');
  });
} else {
  list.innerHTML = '<p class="text-center">សូមជ្រើសរើសមុខវិជ្ជាពីទំព័រមុខវិជ្ជា។</p>';
}
