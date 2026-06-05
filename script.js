
let students = []; // Массив имен
let historyData = []; // Массив для истории
let selectedSubject = "";

// Навигация
function openPage(id) {
    document.getElementById('page-1').classList.add('d-none');
    document.getElementById('page-2').classList.add('d-none');
    document.getElementById(id).classList.remove('d-none');
}

// Добавить студента (Страница 1)
function addStudent() {
    let input = document.getElementById('inp1');
    let name = input.value.trim();
    if (name) {
        students.push(name);
        input.value = "";
        renderListP1();
    }
}

// Рендер списка (Страница 1)
function renderListP1() {
    let res = document.getElementById('res1');
    res.innerHTML = "";
    students.forEach((s) => {
        res.innerHTML += `
                    <div class="card mb-2 p-3 shadow-sm border-0 bg-light">
                        <b>${s}</b>
                    </div>`;
    });
}

// Переход на 2 страницу
function goToPage2() {
    if (students.length === 0) return alert("Добавьте студентов!");
    openPage('page-2');
    renderChecklist();
}

// Выбор предмета
function selectSubject(btn, sub) {
    document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('subject-active'));
    btn.classList.add('subject-active');
    selectedSubject = sub;
}

// Рендер списка для отметок (Страница 2)
function renderChecklist() {
    let list = document.getElementById('checklist');
    list.innerHTML = "";
    students.forEach((name, index) => {
        list.innerHTML += `
                    <div class="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
                        <span id="st-name-${index}" class="fw-bold">${name}</span>
                        <div class="d-flex gap-3">
                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="status-${index}" id="absent-${index}" onchange="toggleStrike(${index}, true)">
                                <label class="form-check-label text-danger small" for="absent-${index}">НБ</label>
                            </div>
                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="status-${index}" id="present-${index}" checked onchange="toggleStrike(${index}, false)">
                                <label class="form-check-label text-success small" for="present-${index}">Был</label>
                            </div>
                        </div>
                    </div>`;
    });
}

// Логика перечеркивания
function toggleStrike(index, isAbsent) {
    let el = document.getElementById(`st-name-${index}`);
    if (isAbsent) el.classList.add('strikethrough');
    else el.classList.remove('strikethrough');
}

// Сохранение
function saveHistory() {
    if (!selectedSubject) return alert("Выберите предмет!");
    let time = new Date().toLocaleTimeString();

    students.forEach((name, index) => {
        let isAbsent = document.getElementById(`absent-${index}`).checked;
        historyData.push({
            name: name,
            subject: selectedSubject,
            status: isAbsent ? "ОТСУТСТВОВАЛ (НБ)" : "Присутствовал",
            isAbsent: isAbsent,
            time: time
        });
    });
    alert("Данные сохранены в историю!");
    openPage('page-1');
}

// История
function renderHistory() {
    let res = document.getElementById('resHistory');
    res.innerHTML = historyData.length === 0 ? "История пуста" : "";
    historyData.slice().reverse().forEach(item => {
        res.innerHTML += `
                    <div class="card p-2 mb-2 border-0 bg-light shadow-sm">
                        <div class="${item.isAbsent ? 'strikethrough text-danger' : 'fw-bold'}">
                            ${item.name} — ${item.subject}
                        </div>
                        <div class="small text-muted">${item.status} | ${item.time}</div>
                    </div>`;
    });
}


