let params = new URLSearchParams(window.location.search)
let id = params.get("id");
let studentsCard = document.querySelector(".student-card")

async function getStudents() {
  try {
    let res = await fetch(`https://6a5b08baad8332e75f02e263.mockapi.io/students/api/v1/students/${id}`);
    let data = await res.json();
    console.log(data);

    studentsCard.innerHTML += `
      <div class="h-28 bg-gradient-to-r from-emerald-500 to-teal-400 relative rounded-t-2xl">
        <span class="absolute top-4 right-4 bg-white text-emerald-600 text-xs font-semibold px-3 py-1 rounded-full shadow">
          ⭐ Top Teacher
        </span>
        <img src="${data.avatar}" alt="avatar"
             class="w-28 h-28 rounded-full border-4 border-white object-cover absolute -bottom-14 left-1/2 -translate-x-1/2 shadow-lg">
      </div>

      <div class="pt-20 pb-6 px-6 text-center">
        <h1 class="text-2xl font-bold text-gray-800">${data.name}</h1>
        <p class="text-gray-500 text-sm mt-1">Frontend Developer & Mentor</p>

        <div class="flex justify-center gap-1 mt-2 text-yellow-400">
          ★★★★★ <span class="text-gray-500 text-sm ml-1">(4.9)</span>
        </div>

        <div class="grid grid-cols-3 gap-2 mt-6 border-t border-b border-gray-100 py-4">
          <div>
            <p class="text-emerald-600 font-bold text-lg">${data.age}</p>
            <p class="text-gray-400 text-xs">Years</p>
          </div>
          <div>
            <p class="text-blue-600 font-bold text-lg">320+</p>
            <p class="text-gray-400 text-xs">Students</p>
          </div>
          <div>
            <p class="text-purple-600 font-bold text-lg">28</p>
            <p class="text-gray-400 text-xs">Courses</p>
          </div>
        </div>

        <div class="mt-4 space-y-2 text-left text-sm">
          <div class="flex justify-between">
            <span class="text-gray-500">Phone</span>
            <span class="font-medium text-gray-800">${data.number}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">Teacher ID</span>
            <span class="font-medium text-gray-800">#${data.id}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-gray-500">Created</span>
            <span class="font-medium text-gray-800">${new Date(data.createdAt).toLocaleDateString("uz-UZ")}</span>
          </div>
        </div>

        <div class="flex gap-3 mt-6">
          <button class="flex-1 border border-emerald-500 text-emerald-600 font-medium py-2 rounded-lg hover:bg-emerald-50 transition">
            View Profile
          </button>
          <button class="flex-1 bg-emerald-600 text-white font-medium py-2 rounded-lg hover:bg-emerald-700 transition">
            Contact
          </button>
        </div>
      </div>
    `;
  } catch (err) {
    console.log(err);
    studentsCard.innerHTML = `<p class="text-red-500 text-center p-6">Xatolik yuz berdi ❌</p>`;
  }
}

getStudents();