/**
 * display.js — presentation forms of original values.
 * These reformat content.js values for display; they add no new facts.
 */
import { SUMMARY } from './content'

// 'Rs. 12500/- +GST Only' → ₹12,500 + GST
const amount = Number(SUMMARY.price.match(/[\d,]+/)[0].replace(/,/g, ''))
const total = Number(SUMMARY.totalValueCrossed.match(/[\d,]+/)[0].replace(/,/g, ''))

export const PRICE_DISPLAY = {
  amount: '₹' + amount.toLocaleString('en-IN'),
  tax: '+ GST',
  short: '₹' + amount.toLocaleString('en-IN') + ' + GST',
  totalValue: '₹' + total.toLocaleString('en-IN'),
}
