'use client'

import { useRef, useState } from 'react'

export default function Documents() {
  const picker = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<File[]>([])

  function updateFiles(next: File[]) {
    const input = picker.current
    if (!input) return
    const transfer = new DataTransfer()
    next.forEach((file) => transfer.items.add(file))
    input.files = transfer.files
    setFiles(next)
  }

  return (
    <>
      <label className="file-picker">
        ＋ Choose files
        <input
          ref={picker}
          id="documents"
          name="documents"
          type="file"
          multiple
          onChange={(event) => updateFiles([...files, ...Array.from(event.target.files ?? [])])}
        />
      </label>
      {files.length > 0 && (
        <ul>
          {files.map((file, i) => (
            <li key={i}>
              <span>
                {file.name} <small>{Math.ceil(file.size / 1024)} KB</small>
              </span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => updateFiles(files.filter((_, index) => index !== i))}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
