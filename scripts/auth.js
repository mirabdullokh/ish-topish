// Authentication functionality
document.addEventListener("DOMContentLoaded", () => {
  initAuthForms()
  initPasswordToggle()
  initSocialLogin()
})

function initAuthForms() {
  const loginForm = document.getElementById("loginForm")
  const registerForm = document.getElementById("registerForm")

  if (loginForm) {
    loginForm.addEventListener("submit", handleLogin)
  }

  if (registerForm) {
    registerForm.addEventListener("submit", handleRegister)
  }
}

function initPasswordToggle() {
  const passwordToggles = document.querySelectorAll(".password-toggle")

  passwordToggles.forEach((toggle) => {
    toggle.addEventListener("click", function () {
      const passwordInput = this.parentElement.querySelector("input")
      const isPassword = passwordInput.type === "password"

      passwordInput.type = isPassword ? "text" : "password"

      // Update icon
      const svg = this.querySelector("svg")
      if (isPassword) {
        svg.innerHTML = `
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20C7 20 2.73 16.39 1 12A18.45 18.45 0 0 1 5.06 5.06L17.94 17.94Z" stroke="currentColor" stroke-width="2"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4C17 4 21.27 7.61 23 12A18.5 18.5 0 0 1 18.94 18.94L9.9 4.24Z" stroke="currentColor" stroke-width="2"/>
                    <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="2"/>
                `
      } else {
        svg.innerHTML = `
                    <path d="M1 12S5 4 12 4S23 12 23 12S19 20 12 20S1 12 1 12Z" stroke="currentColor" stroke-width="2"/>
                    <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>
                `
      }
    })
  })
}

function initSocialLogin() {
  const socialButtons = document.querySelectorAll(".social-btn")

  socialButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const provider = this.classList.contains("google-btn") ? "google" : "facebook"
      handleSocialLogin(provider)
    })
  })
}

async function handleLogin(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const email = formData.get("email")
  const password = formData.get("password")
  const remember = formData.get("remember")

  // Show loading state
  const submitBtn = e.target.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.textContent = "Вход..."
  submitBtn.disabled = true

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Mock authentication
    const user = {
      id: 1,
      email: email,
      name: "Пользователь",
      type: "jobseeker",
      avatar: null,
      loginAt: new Date().toISOString(),
    }

    // Save user data
    saveToStorage("user", user)
    if (remember) {
      saveToStorage("rememberMe", true)
    }

    showNotification("Успешный вход в систему!", "success")

    // Redirect
    const urlParams = new URLSearchParams(window.location.search)
    const redirect = urlParams.get("redirect") || "profile.html"

    setTimeout(() => {
      window.location.href = redirect
    }, 1000)
  } catch (error) {
    showNotification("Ошибка входа. Проверьте данные.", "error")
  } finally {
    submitBtn.textContent = originalText
    submitBtn.disabled = false
  }
}

async function handleRegister(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const name = formData.get("name")
  const email = formData.get("email")
  const password = formData.get("password")
  const confirmPassword = formData.get("confirmPassword")
  const userType = formData.get("userType") || "jobseeker"
  const terms = formData.get("terms")

  // Validate passwords match
  if (password !== confirmPassword) {
    showNotification("Пароли не совпадают", "error")
    return
  }

  // Validate terms acceptance
  if (!terms) {
    showNotification("Необходимо согласиться с условиями", "error")
    return
  }

  // Show loading state
  const submitBtn = e.target.querySelector('button[type="submit"]')
  const originalText = submitBtn.textContent
  submitBtn.textContent = "Регистрация..."
  submitBtn.disabled = true

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock registration
    const user = {
      id: Date.now(),
      name: name,
      email: email,
      type: userType,
      avatar: null,
      registeredAt: new Date().toISOString(),
      verified: false,
    }

    // Save user data
    saveToStorage("user", user)

    showNotification("Регистрация успешна! Добро пожаловать!", "success")

    // Redirect based on user type
    const redirectUrl = userType === "employer" ? "employer.html" : "profile.html"

    setTimeout(() => {
      window.location.href = redirectUrl
    }, 1500)
  } catch (error) {
    showNotification("Ошибка регистрации. Попробуйте снова.", "error")
  } finally {
    submitBtn.textContent = originalText
    submitBtn.disabled = false
  }
}

function handleSocialLogin(provider) {
  showNotification(`Вход через ${provider} временно недоступен`, "info")

  // In a real app, this would redirect to OAuth provider
  // window.location.href = `/auth/${provider}`;
}

function logout() {
  localStorage.removeItem("user")
  localStorage.removeItem("rememberMe")
  showNotification("Вы вышли из системы", "info")

  setTimeout(() => {
    window.location.href = "index.html"
  }, 1000)
}

// Check if user is logged in
function isLoggedIn() {
  return !!getFromStorage("user")
}

// Get current user
function getCurrentUser() {
  return getFromStorage("user")
}

// Protect routes that require authentication
function requireAuth() {
  if (!isLoggedIn()) {
    const currentUrl = encodeURIComponent(window.location.href)
    window.location.href = `login.html?redirect=${currentUrl}`
    return false
  }
  return true
}

// Update UI based on auth state
function updateAuthUI() {
  const user = getCurrentUser()
  const authLinks = document.querySelector(".nav-auth")

  if (user && authLinks) {
    authLinks.innerHTML = `
            <div class="user-menu">
                <button class="user-btn" id="userMenuBtn">
                    <div class="user-avatar">${user.name.charAt(0).toUpperCase()}</div>
                    <span>${user.name}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2"/>
                    </svg>
                </button>
                <div class="user-dropdown" id="userDropdown">
                    <a href="profile.html">Профиль</a>
                    <a href="applications.html">Мои отклики</a>
                    <a href="favorites.html">Избранное</a>
                    <div class="dropdown-divider"></div>
                    <button onclick="logout()">Выйти</button>
                </div>
            </div>
        `

    // Initialize user menu
    initUserMenu()
  }
}

function initUserMenu() {
  const userMenuBtn = document.getElementById("userMenuBtn")
  const userDropdown = document.getElementById("userDropdown")

  if (userMenuBtn && userDropdown) {
    userMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      userDropdown.classList.toggle("active")
    })

    // Close dropdown when clicking outside
    document.addEventListener("click", () => {
      userDropdown.classList.remove("active")
    })

    userDropdown.addEventListener("click", (e) => {
      e.stopPropagation()
    })
  }
}

// Initialize auth UI on page load
document.addEventListener("DOMContentLoaded", () => {
  updateAuthUI()
})

// Storage helper functions
function saveToStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.error("Error saving to localStorage:", e)
  }
}

function getFromStorage(key) {
  try {
    const data = localStorage.getItem(key)
    return data ? JSON.parse(data) : null
  } catch (e) {
    console.error("Error reading from localStorage:", e)
    return null
  }
}

// Notification function
function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `

  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--border-radius);
        padding: 1rem;
        box-shadow: var(--shadow);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        color: var(--text-primary);
    `

  if (type === "success") {
    notification.style.borderColor = "var(--success)"
  } else if (type === "error") {
    notification.style.borderColor = "var(--error)"
  } else if (type === "warning") {
    notification.style.borderColor = "var(--warning)"
  }

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  const closeBtn = notification.querySelector(".notification-close")
  closeBtn.addEventListener("click", () => {
    notification.style.transform = "translateX(100%)"
    setTimeout(() => notification.remove(), 300)
  })

  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = "translateX(100%)"
      setTimeout(() => notification.remove(), 300)
    }
  }, 5000)
}
