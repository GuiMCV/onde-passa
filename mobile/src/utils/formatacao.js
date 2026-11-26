export function formatarNota(nota) {
  if (nota === null || nota === undefined || nota === 0) {
    return 'Sem nota'
  }
  return `★ ${nota.toFixed(1)}`
}