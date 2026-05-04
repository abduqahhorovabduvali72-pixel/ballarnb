let students = [];

function addStudent() {
    let name = document.getElementById("nameInput").value.trim();
    let group = document.getElementById("groupInput").value.trim();
    let error = document.getElementById("error");

    error.textContent = "";

    // ❗ limit 5 ta
    if (students.length >= 5) {
        error.textContent = "❌ Faqat 5 ta talaba qo‘shish mumkin!";
        return;
    }

    if (name === "" || group === "") {
        error.textContent = "❌ Ma'lumotlarni to‘ldiring!";
        return;
    }

    // ❗ faqat Kiber 7
    if (group.toLowerCase() !== "kiber 7") {
        error.textContent = "❌ Faqat Kiber 7 guruhi!";
        return;
    }

    // 🔥 random NB va ball
    let nb = Math.floor(Math.random() * 6) + 1;   // 1–6
    let soat = nb * 2;
    let ball = Math.floor(Math.random() * 51) + 50; // 50–100

    students.push({ name, group, nb, soat, ball });

    document.getElementById("nameInput").value = "";
    document.getElementById("groupInput").value = "";

    displayStudents();
}

function displayStudents() {
    let list = document.getElementById("studentList");
    let summary = document.getElementById("summary");

    list.innerHTML = "";

    let validStudents = 0;
    let totalSoat = 0;

    students.forEach((s, i) => {

        let invalid = s.soat > 10;

        if (!invalid) {
            validStudents++;
            totalSoat += s.soat;
        }

        let li = document.createElement("li");

        li.innerHTML = `
            <span class="${invalid ? 'red-line' : ''}">
                ${i + 1}. ${s.name} (${s.group})
            </span>
            <br>
            🎯 Ball: ${s.ball} | NB: ${s.nb} | ⏱ ${s.soat} soat
            ${invalid ? '<span class="warning">❌ Yakuniyga kiritilmasin</span>' : ''}
            <button class="delete" onclick="deleteStudent(${i})">X</button>
        `;

        list.appendChild(li);
    });

    summary.textContent =
        `✔ Yaroqli talabalar: ${validStudents} ta | Jami soat: ${totalSoat}`;
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayStudents();
}