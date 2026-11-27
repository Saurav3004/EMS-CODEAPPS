export function exportCSV(
  filename: string,
  rows: (string | number | null)[][]
) {
  const csv = rows
    .map((row) =>
      row
        .map((value) => {
          let text = value === null ? "" : String(value)
          if (/^[=+@-]/.test(text)) text = `'${text}`
          return `"${text.replaceAll('"', '""')}"`
        })
        .join(",")
    )
    .join("\r\n")
  const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" })
    ),
    link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
