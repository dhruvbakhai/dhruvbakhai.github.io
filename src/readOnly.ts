// The read-only rule: a query may only start with SELECT or WITH, and may not contain a word that changes something.

const banned = [
  'insert', 'update', 'delete', 'merge', 'into', 'drop', 'alter', 'create', 'truncate', 'grant', 'revoke',
  'copy', 'call', 'execute', 'do', 'set', 'lock', 'vacuum', 'commit', 'rollback',
]

// Returns why a query is stopped, or an empty text when it may run.
export function whyStopped(sql: string): string {
  const query = sql.trim().replace(/;$/, '').toLowerCase()
  if (!query) return 'There is no query.'
  if (query.includes(';')) return 'Only one query at a time.'

  const words = query.match(/[a-z_]+/g) ?? []
  if (!/^(select|with)\b/.test(query)) return `It starts with ${(words[0] ?? 'something else').toUpperCase()}. Only SELECT and WITH are allowed.`

  const found = words.find((word) => banned.includes(word))
  return found ? `It contains ${found.toUpperCase()}.` : ''
}
