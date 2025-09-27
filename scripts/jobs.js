// Jobs page functionality
document.addEventListener("DOMContentLoaded", () => {
  initJobsPage()
  loadJobs()
  initFilters()
  initSorting()
  initViewToggle()
  initPagination()
})

// Sample job data
const jobsData = [
  {
    id: 1,
    title: "Frontend разработчик",
    company: "EPAM Uzbekistan",
    location: "Ташкент",
    salary: "8,000,000 - 15,000,000 сум",
    type: "Полная занятость",
    experience: "3-5 лет",
    category: "it",
    remote: true,
    description: "Разработка современных веб-приложений на React.js",
    skills: ["React", "JavaScript", "TypeScript", "CSS"],
    posted: "2 дня назад",
    logo: "EP",
  },
  {
    id: 2,
    title: "Менеджер по продажам",
    company: "Uzcard",
    location: "Ташкент",
    salary: "5,000,000 - 10,000,000 сум",
    type: "Полная занятость",
    experience: "1-3 года",
    category: "sales",
    remote: false,
    description: "Продажа банковских продуктов и услуг",
    skills: ["Продажи", "CRM", "Коммуникации"],
    posted: "1 день назад",
    logo: "UZ",
  },
  {
    id: 3,
    title: "Backend разработчик",
    company: "UzbekTelecom",
    location: "Ташкент",
    salary: "10,000,000 - 18,000,000 сум",
    type: "Полная занятость",
    experience: "3-5 лет",
    category: "it",
    remote: true,
    description: "Разработка серверной части приложений",
    skills: ["Node.js", "Python", "PostgreSQL", "Docker"],
    posted: "3 дня назад",
    logo: "UT",
  },
  {
    id: 4,
    title: "Финансовый аналитик",
    company: "NBU Bank",
    location: "Ташкент",
    salary: "6,000,000 - 12,000,000 сум",
    type: "Полная занятость",
    experience: "1-3 года",
    category: "finance",
    remote: false,
    description: "Анализ финансовых показателей и подготовка отчетов",
    skills: ["Excel", "Финансовый анализ", "SQL"],
    posted: "1 неделю назад",
    logo: "NB",
  },
  {
    id: 5,
    title: "UX/UI дизайнер",
    company: "Digital Agency",
    location: "Ташкент",
    salary: "7,000,000 - 14,000,000 сум",
    type: "Полная занятость",
    experience: "1-3 года",
    category: "it",
    remote: true,
    description: "Создание пользовательских интерфейсов",
    skills: ["Figma", "Adobe XD", "Prototyping"],
    posted: "4 дня назад",
    logo: "DA",
  },
  {
    id: 6,
    title: "Преподаватель английского языка",
    company: "Language Center",
    location: "Самарканд",
    salary: "3,000,000 - 6,000,000 сум",
    type: "Частичная занятость",
    experience: "Без опыта",
    category: "education",
    remote: false,
    description: "Обучение английскому языку студентов",
    skills: ["Английский язык", "Педагогика"],
    posted: "5 дней назад",
    logo: "LC",
  },
]

let filteredJobs = [...jobsData]
let currentPage = 1
const jobsPerPage = 10

function initJobsPage() {
  // Parse URL parameters
  const urlParams = new URLSearchParams(window.location.search)
  const query = urlParams.get("q")
  const location = urlParams.get("location")
  const category = urlParams.get("category")

  // Set form values from URL
  if (query) document.getElementById("searchQuery").value = query
  if (location) document.getElementById("locationFilter").value = location
  if (category) document.getElementById("categoryFilter").value = category

  // Apply initial filters
  applyFilters()
}

function loadJobs() {
  const jobsList = document.getElementById("jobsList")
  const startIndex = (currentPage - 1) * jobsPerPage
  const endIndex = startIndex + jobsPerPage
  const jobsToShow = filteredJobs.slice(startIndex, endIndex)

  jobsList.innerHTML = ""

  jobsToShow.forEach((job) => {
    const jobCard = createJobCard(job)
    jobsList.appendChild(jobCard)
  })

  updateJobCount()
  updatePagination()
}

function createJobCard(job) {
  const card = document.createElement("div")
  card.className = "job-card"
  card.innerHTML = `
        <div class="job-header">
            <div class="job-company">
                <div class="company-logo">${job.logo}</div>
                <div class="job-info">
                    <h3 class="job-title">${job.title}</h3>
                    <p class="company-name">${job.company}</p>
                </div>
            </div>
            <div class="job-actions">
                <button class="btn-icon favorite-btn" data-job-id="${job.id}">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                        <path d="M20.84 4.61C20.3292 4.099 19.7228 3.69364 19.0554 3.41708C18.3879 3.14052 17.6725 2.99817 16.95 2.99817C16.2275 2.99817 15.5121 3.14052 14.8446 3.41708C14.1772 3.69364 13.5708 4.099 13.06 4.61L12 5.67L10.94 4.61C9.9083 3.5783 8.50903 2.9987 7.05 2.9987C5.59096 2.9987 4.19169 3.5783 3.16 4.61C2.1283 5.6417 1.5487 7.04097 1.5487 8.5C1.5487 9.95903 2.1283 11.3583 3.16 12.39L12 21.23L20.84 12.39C21.351 11.8792 21.7563 11.2728 22.0329 10.6053C22.3095 9.93789 22.4518 9.22248 22.4518 8.5C22.4518 7.77752 22.3095 7.06211 22.0329 6.39467C21.7563 5.72723 21.351 5.1208 20.84 4.61V4.61Z" stroke="currentColor" stroke-width="2"/>
                    </svg>
                </button>
                <button class="btn-primary apply-btn" data-job-id="${job.id}">Откликнуться</button>
            </div>
        </div>
        
        <div class="job-details">
            <div class="job-meta">
                <span class="job-location">📍 ${job.location}</span>
                <span class="job-salary">💰 ${job.salary}</span>
                <span class="job-type">⏰ ${job.type}</span>
                <span class="job-experience">👨‍💼 ${job.experience}</span>
                ${job.remote ? '<span class="job-remote">🏠 Удаленно</span>' : ""}
            </div>
            
            <p class="job-description">${job.description}</p>
            
            <div class="job-skills">
                ${job.skills.map((skill) => `<span class="skill-tag">${skill}</span>`).join("")}
            </div>
            
            <div class="job-footer">
                <span class="job-posted">${job.posted}</span>
                <a href="job-details.html?id=${job.id}" class="job-link">Подробнее →</a>
            </div>
        </div>
    `

  // Add event listeners
  const favoriteBtn = card.querySelector(".favorite-btn")
  const applyBtn = card.querySelector(".apply-btn")

  favoriteBtn.addEventListener("click", () => toggleFavorite(job.id))
  applyBtn.addEventListener("click", () => applyToJob(job.id))

  return card
}

function initFilters() {
  const filtersForm = document.getElementById("filtersForm")
  const toggleFiltersBtn = document.getElementById("toggleFilters")
  const advancedFilters = document.getElementById("advancedFilters")

  // Toggle advanced filters
  toggleFiltersBtn.addEventListener("click", function () {
    advancedFilters.classList.toggle("active")
    this.textContent = advancedFilters.classList.contains("active") ? "Скрыть фильтры" : "Расширенные фильтры"
  })

  // Apply filters on form submit
  filtersForm.addEventListener("submit", (e) => {
    e.preventDefault()
    applyFilters()
  })

  // Apply filters on input change
  const filterInputs = filtersForm.querySelectorAll("input, select")
  filterInputs.forEach((input) => {
    input.addEventListener("change", applyFilters)
  })

  // Sidebar filters
  const sidebarFilters = document.querySelectorAll(".filter-checkbox input")
  sidebarFilters.forEach((filter) => {
    filter.addEventListener("change", applyFilters)
  })
}

function applyFilters() {
  const query = document.getElementById("searchQuery").value.toLowerCase()
  const location = document.getElementById("locationFilter").value
  const category = document.getElementById("categoryFilter").value
  const experience = document.getElementById("experienceFilter").value
  const employment = document.getElementById("employmentFilter").value
  const salaryFrom = Number.parseInt(document.getElementById("salaryFrom").value) || 0
  const salaryTo = Number.parseInt(document.getElementById("salaryTo").value) || Number.POSITIVE_INFINITY
  const remoteWork = document.getElementById("remoteWork").checked

  // Get selected sidebar filters
  const selectedCategories = Array.from(document.querySelectorAll(".category-filters input:checked")).map(
    (input) => input.value,
  )
  const selectedCompanies = Array.from(document.querySelectorAll(".company-filters input:checked")).map(
    (input) => input.value,
  )

  filteredJobs = jobsData.filter((job) => {
    // Text search
    if (
      query &&
      !job.title.toLowerCase().includes(query) &&
      !job.company.toLowerCase().includes(query) &&
      !job.description.toLowerCase().includes(query)
    ) {
      return false
    }

    // Location filter
    if (location && job.location.toLowerCase() !== location) {
      return false
    }

    // Category filter
    if (category && job.category !== category) {
      return false
    }

    // Experience filter
    if (experience && job.experience !== experience) {
      return false
    }

    // Employment type filter
    if (employment && job.type !== employment) {
      return false
    }

    // Salary filter
    const jobSalary = Number.parseInt(job.salary.replace(/[^\d]/g, ""))
    if (jobSalary < salaryFrom || jobSalary > salaryTo) {
      return false
    }

    // Remote work filter
    if (remoteWork && !job.remote) {
      return false
    }

    // Sidebar category filters
    if (selectedCategories.length > 0 && !selectedCategories.includes(job.category)) {
      return false
    }

    // Sidebar company filters
    if (selectedCompanies.length > 0) {
      const companyKey = job.company.toLowerCase().replace(/\s+/g, "")
      if (!selectedCompanies.some((company) => companyKey.includes(company))) {
        return false
      }
    }

    return true
  })

  currentPage = 1
  loadJobs()
}

function initSorting() {
  const sortSelect = document.getElementById("sortBy")

  sortSelect.addEventListener("change", function () {
    const sortBy = this.value

    filteredJobs.sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(b.posted) - new Date(a.posted)
        case "salary":
          const salaryA = Number.parseInt(a.salary.replace(/[^\d]/g, ""))
          const salaryB = Number.parseInt(b.salary.replace(/[^\d]/g, ""))
          return salaryB - salaryA
        case "company":
          return a.company.localeCompare(b.company)
        case "relevance":
        default:
          return 0
      }
    })

    loadJobs()
  })
}

function initViewToggle() {
  const viewButtons = document.querySelectorAll(".view-btn")
  const jobsList = document.getElementById("jobsList")

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      viewButtons.forEach((b) => b.classList.remove("active"))
      this.classList.add("active")

      const view = this.getAttribute("data-view")
      jobsList.className = view === "grid" ? "jobs-list grid-view" : "jobs-list"
    })
  })
}

function initPagination() {
  const paginationBtns = document.querySelectorAll(".pagination-btn")

  paginationBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      if (this.disabled) return

      const text = this.textContent.trim()

      if (text.includes("Предыдущая")) {
        if (currentPage > 1) {
          currentPage--
          loadJobs()
        }
      } else if (text.includes("Следующая")) {
        const totalPages = Math.ceil(filteredJobs.length / jobsPerPage)
        if (currentPage < totalPages) {
          currentPage++
          loadJobs()
        }
      } else if (!isNaN(text)) {
        currentPage = Number.parseInt(text)
        loadJobs()
      }
    })
  })
}

function updateJobCount() {
  const jobCountElement = document.getElementById("jobCount")
  if (jobCountElement) {
    jobCountElement.textContent = filteredJobs.length.toLocaleString()
  }
}

function updatePagination() {
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage)
  const paginationBtns = document.querySelectorAll(".pagination-btn")

  paginationBtns.forEach((btn, index) => {
    const text = btn.textContent.trim()

    if (text.includes("Предыдущая")) {
      btn.disabled = currentPage === 1
    } else if (text.includes("Следующая")) {
      btn.disabled = currentPage === totalPages
    } else if (!isNaN(text)) {
      const pageNum = Number.parseInt(text)
      btn.classList.toggle("active", pageNum === currentPage)
      btn.style.display = pageNum <= totalPages ? "block" : "none"
    }
  })
}

function toggleFavorite(jobId) {
  const favorites = getFromStorage("favorites") || []
  const index = favorites.indexOf(jobId)

  if (index > -1) {
    favorites.splice(index, 1)
    showNotification("Вакансия удалена из избранного", "info")
  } else {
    favorites.push(jobId)
    showNotification("Вакансия добавлена в избранное", "success")
  }

  saveToStorage("favorites", favorites)
  updateFavoriteButtons()
}

function updateFavoriteButtons() {
  const favorites = getFromStorage("favorites") || []
  const favoriteButtons = document.querySelectorAll(".favorite-btn")

  favoriteButtons.forEach((btn) => {
    const jobId = Number.parseInt(btn.getAttribute("data-job-id"))
    const isFavorite = favorites.includes(jobId)

    btn.classList.toggle("active", isFavorite)
    btn.querySelector("svg path").setAttribute("fill", isFavorite ? "currentColor" : "none")
  })
}

function applyToJob(jobId) {
  const job = jobsData.find((j) => j.id === jobId)
  if (!job) return

  // Check if user is logged in
  const user = getFromStorage("user")
  if (!user) {
    showNotification("Войдите в систему, чтобы откликнуться на вакансию", "warning")
    setTimeout(() => {
      window.location.href = "login.html?redirect=" + encodeURIComponent(window.location.href)
    }, 2000)
    return
  }

  // Save application
  const applications = getFromStorage("applications") || []
  const existingApplication = applications.find((app) => app.jobId === jobId)

  if (existingApplication) {
    showNotification("Вы уже откликнулись на эту вакансию", "info")
    return
  }

  applications.push({
    jobId: jobId,
    jobTitle: job.title,
    company: job.company,
    appliedAt: new Date().toISOString(),
    status: "pending",
  })

  saveToStorage("applications", applications)
  showNotification("Отклик успешно отправлен!", "success")

  // Update button
  const applyBtn = document.querySelector(`[data-job-id="${jobId}"].apply-btn`)
  if (applyBtn) {
    applyBtn.textContent = "Отклик отправлен"
    applyBtn.disabled = true
    applyBtn.classList.add("applied")
  }
}

// Initialize favorite buttons on page load
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(updateFavoriteButtons, 100)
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
