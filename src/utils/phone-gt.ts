import { parsePhoneNumberFromString, type CountryCode } from 'libphonenumber-js/min';

const DEFAULT_COUNTRY: CountryCode =
  (import.meta.env.VITE_DEFAULT_PHONE_COUNTRY as CountryCode | undefined) ?? 'GT';

/**
 * Formatea un numero telefonico al formato internacional legible (+502 5555 1234)
 * usando GT como pais predeterminado para visualizacion tabular.
 */
export function formatPhoneDisplay(
  rawPhone: string,
  defaultCountry: CountryCode = DEFAULT_COUNTRY,
): string {
  const trimmed = rawPhone.trim();
  if (!trimmed) {
    return '';
  }

  const parsed = parsePhoneNumberFromString(trimmed, defaultCountry);
  if (!parsed || !parsed.isValid()) {
    return trimmed;
  }

  return parsed.formatInternational();
}
