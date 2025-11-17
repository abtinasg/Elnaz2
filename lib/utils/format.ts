/**
 * Format price in Toman with Persian number separators
 */
export function formatPrice(price: number, locale: string = "fa"): string {
  if (locale === "fa") {
    return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
  }
  return new Intl.NumberFormat("en-US").format(price) + " Toman";
}

/**
 * Format date in Persian or English
 */
export function formatDate(date: Date | string, locale: string = "fa"): string {
  const dateObj = typeof date === "string" ? new Date(date) : date;

  if (locale === "fa") {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(dateObj);
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(dateObj);
}

/**
 * Convert English numbers to Persian
 */
export function toPersianNumber(num: number | string): string {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return num.toString().replace(/\d/g, (digit) => persianDigits[parseInt(digit)]);
}

/**
 * Convert Persian numbers to English
 */
export function toEnglishNumber(str: string): string {
  const persianDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return str.replace(/[۰-۹]/g, (digit) => persianDigits.indexOf(digit).toString());
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}
