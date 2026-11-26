const gtqDecimalFormatter = new Intl.NumberFormat('es-GT', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: true,
});

/**
 * Formatea montos monetarios al estandar exacto de Guatemala: "Q 1,250.00".
 * Emplea la configuracion regional es-GT y garantiza separacion consistente
 * entre el simbolo monetario Q y el valor tabular.
 */
export function formatCurrencyGTQ(amount: number): string {
  if (!Number.isFinite(amount)) {
    return 'Q 0.00';
  }

  const normalizedZero = Object.is(amount, -0) ? 0 : amount;
  const isNegative = normalizedZero < 0;
  const absoluteFormatted = gtqDecimalFormatter
    .format(Math.abs(normalizedZero))
    .replace(/\u00A0/g, ' ');

  return isNegative ? `-Q ${absoluteFormatted}` : `Q ${absoluteFormatted}`;
}
