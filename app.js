// ---------------------- Toaster ----------------------

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) {
    console.error("Toast container not found!");
    return;
  }

  const toastEl = document.createElement("div");
  toastEl.className = [
    "toast",
    "fade",
    "align-items-center",
    `text-bg-${type === "error" ? "danger" : "success"}`,
    "border-0",
  ].join(" ");
  toastEl.setAttribute("role", "alert");
  toastEl.setAttribute("aria-live", "assertive");
  toastEl.setAttribute("aria-atomic", "true");
  toastEl.innerHTML = `
        <div class="d-flex">
          <div class="toast-body">
            ${message}
          </div>
          <button type="button"
                  class="btn-close btn-close-white me-2 m-auto"
                  data-bs-dismiss="toast"
                  aria-label="Close">
          </button>
        </div>
      `;

  container.appendChild(toastEl);

  const toast = new bootstrap.Toast(toastEl, { delay: 3000, autohide: true });
  toast.show();

  toastEl.addEventListener("hidden.bs.toast", () => {
    toastEl.remove();
  });
}

// ---------------------- Validation ----------------------

function isAuthenticated() {
  // write your code here
}

// ---------------------- Register ----------------------

function registerUser(user) {
  // write your code here
}

// ---------------------- Login----------------------

function loginUser(creds) {
  // write your code here
}

// ---------------------- Dashboard And Forms ----------------------
const userContent = `
      <h2>داشبورد کاربر</h2>
      <ul>
        <li>مشاهده محصولات</li>
        <li>ویرایش اطلاعات کاربری</li>
      </ul>
    `;

const adminContent = `
      <h2>داشبورد مدیر</h2>
      <ul>
        <li>مشاهده محصولات</li>
        <li>ویرایش اطلاعات کاربری</li>
        <li>مشاهده کاربران</li>
        <li>اضافه کردن محصول</li>
      </ul>
    `;

document.addEventListener("DOMContentLoaded", function () {
  //  Write your code here
  // Login Form
  // Register Form
  // dashboardPage
  // redirect
});
