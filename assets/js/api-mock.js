// Mock API functions - simulate backend calls
class APIService {
  constructor() {
    this.baseURL = "/data"
  }

  async fetchUser() {
    return fetch(`${this.baseURL}/user.json`).then((r) => r.json())
  }

  async fetchAttendance() {
    return fetch(`${this.baseURL}/attendance.json`).then((r) => r.json())
  }

  async fetchLeaves() {
    return fetch(`${this.baseURL}/leaves.json`).then((r) => r.json())
  }

  async fetchPayslips() {
    return fetch(`${this.baseURL}/payslips.json`).then((r) => r.json())
  }

  async fetchEmployees() {
    return fetch(`${this.baseURL}/employees.json`).then((r) => r.json())
  }

  // Simulate data processing
  getAttendanceStats(attendance) {
    const present = attendance.filter((a) => a.status === "Present").length
    const absent = attendance.filter((a) => a.status === "Absent").length
    const halfDay = attendance.filter((a) => a.status === "Half Day").length
    const total = attendance.filter((a) => a.status !== "Weekend").length

    return {
      presentDays: present,
      absentDays: absent,
      halfDays: halfDay,
      attendancePercentage: total > 0 ? Math.round((present / total) * 100) : 0,
      totalWorkingDays: total,
    }
  }

  getLeaveStats(leaves) {
    const approved = leaves.filter((l) => l.status === "Approved").length
    const pending = leaves.filter((l) => l.status === "Pending").length
    const rejected = leaves.filter((l) => l.status === "Rejected").length

    return { approved, pending, rejected }
  }
}

const api = new APIService()
