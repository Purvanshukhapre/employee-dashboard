// Authentication check
function checkAuth() {
  const isLoggedIn = localStorage.getItem("isLoggedIn")
  const currentPage = window.location.pathname.split("/").pop() || "index.html"

  if (!isLoggedIn && currentPage !== "index.html") {
    window.location.href = "index.html"
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  checkAuth()
  initializeNavigation()
})

function initializeNavigation() {
  const isLoggedIn = localStorage.getItem("isLoggedIn")
  if (!isLoggedIn) return

  // Add logout functionality
  const logoutBtns = document.querySelectorAll("[data-logout]")
  logoutBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault()
      localStorage.removeItem("isLoggedIn")
      localStorage.removeItem("userEmail")
      window.location.href = "index.html"
    })
  })
}

// Toast notification system
class ToastService {
  static show(message, type = "info", duration = 3000) {
    const container = document.querySelector(".toast-container") || this.createContainer()
    const toast = document.createElement("div")
    toast.className = `toast ${type}`
    toast.textContent = message
    toast.setAttribute("role", "status")

    container.appendChild(toast)

    setTimeout(() => {
      toast.style.animation = "slideOutRight 0.3s ease forwards"
      setTimeout(() => toast.remove(), 300)
    }, duration)
  }

  static createContainer() {
    const container = document.createElement("div")
    container.className = "toast-container"
    document.body.appendChild(container)
    return container
  }
}

// Utility: Generate random avatar color
function getAvatarColor(name) {
  const colors = ["#1A73E8", "#34A853", "#EA4335", "#FBBC04", "#EC7C26"]
  const hash = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)
  return colors[hash % colors.length]
}

// Utility: Format date
function formatDate(dateString) {
  const options = { year: "numeric", month: "short", day: "numeric" }
  return new Date(dateString).toLocaleDateString("en-US", options)
}

// Utility: Format time
function formatTime(timeString) {
  if (!timeString) return "--:--"
  const [hours, minutes] = timeString.split(":")
  const hour = Number.parseInt(hours)
  const ampm = hour >= 12 ? "PM" : "AM"
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

// Sidebar toggle for mobile
function initializeSidebarToggle() {
  const sidebarToggle = document.getElementById("sidebarToggle")
  const sidebar = document.getElementById("sidebar")
  const sidebarOverlay = document.getElementById("sidebarOverlay")

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("show")
      sidebarOverlay.classList.toggle("show")
    })
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", () => {
      sidebar.classList.remove("show")
      sidebarOverlay.classList.remove("show")
    })
  }
}

// Loading skeleton helper
function createSkeletonLoader(count = 3) {
  let html = ""
  for (let i = 0; i < count; i++) {
    html += '<div class="skeleton skeleton-card"></div>'
  }
  return html
}
