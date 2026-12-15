/* ===== ដាក់ឈ្មោះបុគ្គលិកនៅទីនេះ (ជំនួសពាក្យ "ឈ្មោះ") =====
   រូបថត (មិនដាក់ក៏បាន) ក្នុង images/team/ :
   director.jpg, deputy-1.jpg, head-1.jpg, teacher-1.jpg ...
*/
const DIRECTOR = ["សឿន វាសនា"];
const DEPUTIES = ["សឿន ហុកសេង", "សឿន គន្ធា"];
/* ប្រធានផ្នែក: [ឈ្មោះ, មុខតំណែង] */
const HEADS = [
  ["សូ យ៉ុត", "ប្រធានផ្នែកភាសាខ្មែរ"],
  ["ស៊ីម សាន់ណា", "ប្រធានផ្នែកភាសាអង់គ្លេស"],
  ["ឌិន ស៊ីណេ", "ប្រធានផ្នែកភាសាខ្មែរ"],
  ["ស្ថិតក្នុងដំណាក់កាលជ្រើសរើស", "ប្រធានផ្នែកភាសាអង់គ្លេស"]
];
const TEACHERS = Array(28).fill("ឈ្មោះ");
/* ពេលដាក់ឈ្មោះគ្រូ ប្តូរបន្ទាត់ខាងលើទៅជា:
   const TEACHERS = ["សុខ ដារ៉ា", "ចាន់ ស្រីនិច", ...];  */

function showPeople(boxId, names, role, photo, column) {
  document.getElementById(boxId).innerHTML = names.map(function (item, i) {
    const name = Array.isArray(item) ? item[0] : item;
    const title = Array.isArray(item) ? item[1] : role;
    const file = names === DIRECTOR ? photo : photo + "-" + (i + 1);
    return '<div class="' + column + '"><div class="info-card team-card">' +
      '<div class="team-photo"><i class="bi bi-person-fill"></i>' +
      '<img src="images/team/' + file + '.jpg" alt="" onerror="this.remove()"></div>' +
      '<h5>' + name + '</h5><p>' + title + '</p></div></div>';
  }).join("");
}

showPeople("director", DIRECTOR, "នាយកសាលា", "director", "col-8 col-md-4 col-lg-3");
showPeople("deputies", DEPUTIES, "នាយករង", "deputy", "col-6 col-md-4 col-lg-3");
showPeople("heads", HEADS, "ប្រធានផ្នែក", "head", "col-6 col-lg-3");
showPeople("teachers", TEACHERS, "គ្រូបង្រៀន", "teacher", "col-6 col-md-3 team-col-7");
