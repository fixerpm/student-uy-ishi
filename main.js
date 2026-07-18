let cards = document.querySelector(".cards");
async function getData() {
  try {
    let res = await fetch("https://6a5b08baad8332e75f02e263.mockapi.io/students/api/v1/students");
    let result = await res.json();
    result.map((el) => {
      cards.innerHTML += `
    <a href="./single-teacher.html?id=${el.id}" class="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">

      <!-- Header -->
      <div class="relative h-28 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500">

        <img
          src="${el.avatar}"
          alt="${el.name}"
          class="absolute left-1/2 -bottom-10 -translate-x-1/2 w-24 h-24 rounded-full border-4 border-white object-cover shadow-lg group-hover:scale-105 transition">

        <span class="absolute top-4 right-4 bg-white text-emerald-600 text-xs font-semibold px-3 py-1 rounded-full shadow">
          ⭐ Top Teacher
        </span>

      </div>

      <!-- Body -->
      <div class="pt-16 pb-6 px-6 text-center">

        <h2 class="text-xl font-bold text-gray-800">
          ${el.name}
        </h2>

        <p class="text-gray-500 text-sm mt-1">
          Frontend Developer & Mentor
        </p>

        <div class="flex justify-center items-center gap-1 mt-3 text-yellow-400">
          ⭐⭐⭐⭐⭐
          <span class="text-gray-500 text-sm ml-2">(4.9)</span>
        </div>

        <div class="grid grid-cols-3 gap-4 mt-6">

          <div>
            <h3 class="text-lg font-bold text-emerald-600">${el.age}</h3>
            <p class="text-xs text-gray-500">Years</p>
          </div>

          <div>
            <h3 class="text-lg font-bold text-blue-600">320+</h3>
            <p class="text-xs text-gray-500">Students</p>
          </div>

          <div>
            <h3 class="text-lg font-bold text-purple-600">28</h3>
            <p class="text-xs text-gray-500">Courses</p>
          </div>

        </div>

        <div class="mt-6 space-y-2 text-sm">

          <div class="flex justify-between">
            <span class="text-gray-500">Phone</span>
            <span class="font-semibold">${el.number}</span>
          </div>

          <div class="flex justify-between">
            <span class="text-gray-500">Teacher ID</span>
            <span class="font-semibold">#${el.id}</span>
          </div>

          <div class="flex justify-between">
            <span class="text-gray-500">Created</span>
            <span class="font-semibold">
              ${new Date(el.createdAt).toLocaleDateString()}
            </span>
          </div>

        </div>

        <div class="flex gap-3 mt-6">

          <button class="flex-1 py-3 rounded-xl border border-emerald-500 text-emerald-600 hover:bg-emerald-50 transition font-semibold">
            View Profile
          </button>

          <button class="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition font-semibold">
            Contact
          </button>

        </div>

      </div>

    </a>
  `;
    });
  } catch (err) {
    console.log(err);
  }
}
getData()