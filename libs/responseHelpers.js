export function sendResponse(file, msg = {}) {
  return (req, res) => {
    try {
      res.render(file, msg)
    } catch (error) {
      console.error("Render error:", error)
      res.status(500).render("error", { error })
    }
  }
}