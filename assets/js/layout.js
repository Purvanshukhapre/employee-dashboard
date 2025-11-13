// Layout & Navigation Logic
const api = {
  fetchUser: async () => {
    // Simulate fetching user data
    return { name: "John Doe" }
  },
  fetchAttendance: async () => {
    // Simulate fetching attendance data
    return []
  },
  fetchLeaves: async () => {
    // Simulate fetching leaves data
    return []
  },
  getAttendanceStats: (attendance) => {
    // Simulate calculating attendance stats
    return { attendancePercentage: 85 }
  },
  getLeaveStats: (leaves) => {
    // Simulate calculating leave stats
    return { approved: 5, pending: 2 }
  },
}

document.addEventListener("DOMContentLoaded", async () => {
  initializeSidebarToggle()
  setupDropdowns()
  loadUserData()
  updateDashboardData()
  updateActiveNavigation()
})

function setupDropdowns() {
  // Notification dropdown
  const notificationBell = document.getElementById("notificationBell")
  const notificationDropdown = document.getElementById("notificationDropdown")

  if (notificationBell) {
    notificationBell.addEventListener("click", (e) => {
      e.stopPropagation()
      notificationDropdown.classList.toggle("show")
      document.getElementById("profileDropdown").classList.remove("show")
    })
  }

  // Profile dropdown
  const profileBtn = document.getElementById("profileBtn")
  const profileDropdown = document.getElementById("profileDropdown")

  if (profileBtn) {
    profileBtn.addEventListener("click", (e) => {
      e.stopPropagation()
      profileDropdown.classList.toggle("show")
      if (notificationDropdown) {
        notificationDropdown.classList.remove("show")
      }
    })
  }

  // Close dropdowns when clicking outside
  document.addEventListener("click", (e) => {
    if (notificationDropdown && !notificationBell.contains(e.target)) {
      notificationDropdown.classList.remove("show")
    }
    if (profileDropdown && !profileBtn.contains(e.target)) {
      profileDropdown.classList.remove("show")
    }
  })
}

async function loadUserData() {
  try {
    const user = await api.fetchUser()

    // Set user name
    const userName = document.getElementById("userName")
    const userInitials = document.getElementById("userInitials")

    if (userName) userName.textContent = user.name.split(" ")[0]
    if (userInitials) {
      const initials = user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
      userInitials.textContent = initials
    }
  } catch (error) {
    console.error("Error loading user data:", error)
  }
}

async function updateDashboardData() {
  try {
    const attendance = await api.fetchAttendance()
    const leaves = await api.fetchLeaves()
    const stats = api.getAttendanceStats(attendance)
    const leaveStats = api.getLeaveStats(leaves)

    // Update KPI values
    const attendanceValue = document.getElementById("attendanceValue")
    const leavesTaken = document.getElementById("leavesTaken")
    const pendingRequests = document.getElementById("pendingRequests")
    const nextHoliday = document.getElementById("nextHoliday")

    if (attendanceValue) attendanceValue.textContent = stats.attendancePercentage + "%"
    if (leavesTaken) leavesTaken.textContent = leaveStats.approved + " days"
    if (pendingRequests) pendingRequests.textContent = leaveStats.pending
    if (nextHoliday) nextHoliday.textContent = "14 days" // Thanksgiving Nov 27
  } catch (error) {
    console.error("Error updating dashboard:", error)
  }
}

function updateActiveNavigation() {
  const currentPage = window.location.pathname.split("/").pop() || "home.html"
  const navItems = document.querySelectorAll(".nav-item")

  navItems.forEach((item) => {
    const href = item.getAttribute("href")
    if (href === currentPage) {
      item.classList.add("active")
    } else {
      item.classList.remove("active")
    }
  })
}

function initializeSidebarToggle() {
  const sidebarToggle = document.getElementById("sidebarToggle")
  const sidebarToggleDesktop = document.getElementById("sidebarToggleDesktop")
  const sidebar = document.getElementById("sidebar")
  const sidebarOverlay = document.getElementById("sidebarOverlay")

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      sidebar.classList.toggle("show")
      sidebarOverlay.classList.toggle("show")
    })
  }

  if (sidebarToggleDesktop) {
    sidebarToggleDesktop.addEventListener("click", () => {
      sidebar.classList.toggle("collapsed")
    })
  }

  if (sidebarOverlay) {
    sidebarOverlay.addEventListener("click", () => {
      sidebar.classList.remove("show")
      sidebarOverlay.classList.remove("show")
    })
  }
}
