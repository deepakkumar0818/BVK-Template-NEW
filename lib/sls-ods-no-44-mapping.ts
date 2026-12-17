/**
 * sls-ods-no-44 — ISOLATED Zoho field mapping for the Sales Order Detail
 * Sheet at /sales-order/sls-ods-no-44/[id].
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  DEVELOPER ISOLATION NOTE
 * ─────────────────────────────────────────────────────────────────────────
 * This file is a from-scratch mapping layer for sls-ods-no-44 ONLY. It does
 * NOT touch `app/components/sales-order/types.ts` or
 * `app/components/sales-order/OrderDetailSheetContent.tsx`, which the other
 * 6 Order Detail Sheet variants (bvk, sls-ods-44-hydrotech, sls-ods-no-44-p,
 * sls-ods-44-p-hydrotech, sls-ods-50-a, sls-ods-50-p) still depend on
 * unchanged. Consumed only by `SlsOdsNo44Content.tsx` and
 * `app/sales-order/sls-ods-no-44/[id]/page.tsx`.
 *
 * Data source: Zoho Creator report `Sales_Order_Report` (app
 * `machine-master2`, owner `bvkinfrasoftservicespvtltd`), fetched via
 * `/api/zoho-sales-order-report`.
 *
 * ─────────────────────────────────────────────────────────────────────────
 *  FIELD MAPPING — confirmed against real payload (record 238786000008248088,
 *  Template = "Category 1 WI") on 2026-08-18. Fields with no confident match
 *  in that payload are flagged inline — verify before trusting them blindly.
 * ─────────────────────────────────────────────────────────────────────────
 */

// ──────────────────────────────────────────────────────────────────────────
// Zoho API field name registry
// ──────────────────────────────────────────────────────────────────────────
export const SLS_ODS_NO_44_ZOHO_FIELDS = {
  name: 'Name',
  template: 'Template',
  currency: 'Currency',
  /**
   * ODS DATE — root `ODS_DATE` (confirmed field name; NOT `Created_Date_and_time`).
   * Shared by every form that shows this value: sls-ods-no-44's "ODS DATE" row,
   * sls-ods-no-44-p (same mapSlsOdsNo44 pipeline), and argo-multi-ao's "Date:" row.
   */
  odsDate: 'ODS_DATE',
  /**
   * Created date/time — root `Created_Date_and_time`, e.g.
   * "07-Oct-2026 11:49:57". Date-only (time stripped via `dateOnly`).
   * ISOLATED to sls-ods-no-44's own "ODS DATE" row display — does NOT
   * replace `odsDate` above, so sls-ods-no-44-p is unaffected.
   */
  createdDateAndTime: 'Created_Date_and_time',
  /** REMARKS section — root `Remarks` (distinct from `Workflow[0].Remarks`, which feeds Billing Description). */
  rootRemarks: 'Remarks',

  // Customer Name — no literal "Client Name" field on this report; closest
  // real match is the linked CRM account's business name.
  customerName: 'Bussiness_Account', // read via Account_Module.Bussiness_Account
  /**
   * Application (per-line column) — sourced from a SECOND Zoho report, NOT
   * this sales order record. Flow: read the sales order's linked
   * `Account_Module.ID`, search the `All_Account_Modules` report for that ID
   * (via /api/zoho-account-module-report), then read that matched record's
   * `application` field (confirmed lowercase — NOT `Application`). The same
   * resolved value is applied to every line item (one lookup for the whole
   * document, not per-line).
   */
  accountModuleId: 'ID',
  accountModuleApplication: 'application',

  // Billing (was "Invoice") address
  billingAddressName: 'Billing_Address_Name',
  billingStreet: 'Billing_Street',
  billingCity: 'Billing_City',
  billingState: 'Billing_State',
  billingPostalCode: 'Billing_Postal_Code',
  billingCountry: 'Billing_Country',
  billingGst: 'Billing_GST_No',

  // Shipping (was "Delivery") address
  shippingAddressName: 'Shipping_Address_Name',
  shippingStreet: 'Shipping_Street',
  shippingCity: 'Shipping_City',
  shippingState: 'Shipping_State',
  shippingPostalCode: 'Shipping_Postal_Code',
  shippingCountry: 'Shipping_Country',
  shippingGst: 'Shipping_GST_No',

  /**
   * Confirmed field name — column label is "Client PO No.". Per-line field
   * on the `_3_0` subform (Category_1/2_MM_Database_WI_3_0), NOT root-level
   * — each line item has its own value.
   */
  clientPoNo: 'Client_PO_No',
  /** Confirmed field name. Per-line, same `_3_0` subform as Client_PO_No. */
  poDate: 'PO_Date',
  /** Confirmed field name. Per-line, same `_3_0` subform as Client_PO_No. */
  qctNo: 'QCT_No',
  /** Confirmed field name. Per-line, same `_3_0` subform as Client_PO_No. */
  qctDate: 'QCT_Date',
  /**
   * Customer Reference — per-line `Customer_Reference` (capital C; NOT the
   * lowercase `customer_Reference` root field, and NOT
   * `Customer_Reference_Date`). Checked across THREE subforms in order —
   * Category 2 WI `_3_0`, Category 1 WI `_3_0`, then `Product_Fitments3_0`
   * — using whichever one actually has data for that line, regardless of
   * which family the record's `Template` resolved to.
   */
  customerReferenceField: 'Customer_Reference',
  /** Third fallback source for Customer Reference. */
  productFitments30: 'Product_Fitments3_0',

  // Subform families (Category 1 / Category 2 WI triplet — same shape as quotations)
  cat1Product: 'Category_1_MM_Database_WI',
  cat1Line20: 'Category_1_MM_Database_WI_2_0',
  cat1Line30: 'Category_1_MM_Database_WI_3_0',
  cat2Product: 'Category_2_MM_Database_WI',
  cat2Line20: 'Category_2_MM_Database_WI_2_0',
  cat2Line30: 'Category_2_MM_Database_WI_3_0',
  /**
   * Delivery Schedule source — a SEPARATE subform from the line-item
   * triplet above, one row per delivery batch (a line item can have
   * several). Matched to a line item via its own `Line_Item_ref`. Same
   * shape as the quotation templates' Delivery Schedule feature.
   */
  cat1DesiredDate: 'Category_1_MM_Database_WI_Desired_Date',
  cat2DesiredDate: 'Category_2_MM_Database_WI_Desired_Date',

  lineItemRef: 'Line_Item_ref',

  // Per-line fields
  productGroup: 'Product_Group',
  productCode: 'Product_Code',
  /**
   * Billing Description = Brand Selling Name + Remarks (computed once per
   * document, not per line — see `resolveBillingDescription`).
   * Brand Selling Name is normally `Brand_Selling_Name` (confirmed correct
   * on Category_2_MM_Database_WI). EXCEPTION: on Category_1_MM_Database_WI
   * that field is mislabeled — the actual field link name there is
   * `Brand_Category`. Applies ONLY to Category_1_MM_Database_WI.
   */
  brandCategoryAsSellingName: 'Brand_Category',
  brandSellingName: 'Brand_Selling_Name',
  /** Remarks for Billing Description — root `Workflow[0].Remarks`, NOT the per-line WI_2_0/_3_0 Remarks. */
  workflowSubform: 'Workflow',
  workflowRemarks: 'Remarks',
  /**
   * Per-line Remarks — `Category_1/2_MM_Database_WI_2_0[i].Remarks` (e.g.
   * "PET/AISI 304L ... Q17-MESH"). Distinct from `workflowRemarks` above
   * (document-level, feeds Billing Description itself). Shown stacked
   * below the existing Billing Description value, ISOLATED to
   * sls-ods-no-44's own product table.
   */
  lineRemarks: 'Remarks',
  /** SAP No — read-only from Zoho, no manual entry. */
  sapNo: 'SAP_No',
  hsnCode: 'HSN_Code',
  ppcDate: 'PPC_Committed_Date',
  invoiceDimension1AsLength: 'Invoice_Dimension_1',
  invoiceDimension2AsWidth: 'Invoice_Dimension_2',
  /** Drives the "Length"/"Width" column header text (split on "x") — e.g. "Length x Width". Lives on the main product row. */
  invoiceDimensionType: 'Invoice_Dimension_Type',
  sqm: 'SQM',
  qty: 'Qty',
  uomBilling: 'UOM_Billing',
  /** Per-line, on the `_2_0` row. */
  customerDesiredDate: 'Customer_Desired_Date',
  /** Per-line, on the `_2_0` row — "Delivery Date" column (argo-multi-ao / argo-multi-ao-hydrotech only). */
  salesDesiredDate: 'Sales_Desired_Date',
  sellingPrice: 'Selling_Price',
  totalSaleValue: 'Total_Sale_Value',
  grossAmount: 'Gross_Amount',
  netSellingAmount: 'Net_Selling_Amount',

  // Totals
  totalIgst: 'Total_IGST',
  totalCgst: 'Total_CGST',
  totalSgst: 'Total_SGST',
  totalCostBeforeTax: 'Total_Cost_Before_Tax',
  overallGrandTotal: 'Overall_Grand_Total_incl_Accessories',

  // Terms — confirmed field names
  destination: 'Final_Destination',
  packingType: 'Packing_Type',
  documentsRequired: 'Document_Required',
  insurance: 'Insurance',
  /** Contact Person Name (Terms section, new row below Destination/Packing Type/Insurance) — root field, confirmed e.g. "Pankaj Upadhyay". */
  contactPersonName: 'Contact_Name',
  incoterms: 'Delivery_Terms',
  dispatchMode: 'Mode_of_Delivery',
  termOfPayment: 'Term_of_Payment',
  methodOfPayment: 'Method_of_Payment',
  roadPermit: 'Road_Permit',
  freight: 'Freight_To_Pay_Paid',
} as const

const F = SLS_ODS_NO_44_ZOHO_FIELDS

// ──────────────────────────────────────────────────────────────────────────
// View model consumed by SlsOdsNo44Content.tsx
// ──────────────────────────────────────────────────────────────────────────
export interface SlsOdsNo44Line {
  productCode: string
  application: string
  billingDescription: string
  /**
   * Brand Selling Name alone — the same document-level value that feeds
   * `billingDescription` (Brand_Selling_Name, or Category 1 WI's mislabeled
   * Brand_Category), exposed standalone for variants that want it without
   * the Workflow Remarks also folded into billingDescription.
   */
  brandSellingName: string
  /**
   * Brand Selling Name, matched PER LINE (via the same ref-matched
   * `productRow` as `productCode`/`sapNo`/etc.) — unlike `brandSellingName`
   * above, this varies row to row. Used by argo-multi-ao /
   * argo-multi-ao-hydrotech's per-line "Product Description" column, which
   * needs each line's own brand name, not the document-level one.
   */
  lineBrandSellingName: string
  /** Per-line Remarks (`Category_1/2_MM_Database_WI_2_0[i].Remarks`) — shown stacked below Billing Description, not merged into it. */
  lineRemarks: string
  /** Read-only from Zoho — no manual entry / editable control for this field. */
  sapNo: string
  hsnCode: string
  ppcDate: string
  length: string
  width: string
  totalSqm: string
  qty: string
  uom: string
  customerDesiredDate: string
  /** Per-line `Sales_Desired_Date` on the active WI category's `_2_0` row — "Delivery Date" column (argo-multi-ao / argo-multi-ao-hydrotech only). */
  salesDesiredDate: string
  price: string
  totalValue: string
  clientPoNo: string
  poDate: string
  qctNo: string
  qctDate: string
  /** Per-line `Customer_Reference` — first non-empty of Cat 2 WI `_3_0` / Cat 1 WI `_3_0` / `Product_Fitments3_0`. */
  customerReference: string
}

export interface SlsOdsNo44Data {
  /** Document control number — STATIC, never derived from Revision Number or any Zoho field. */
  docNo: string
  /** Revision Number — STATIC and independent of Document No. (changing one must never change the other). */
  docRev: string
  pageNo: string
  issueNo: string
  issueDate: string
  odsNo: string
  odsDate: string
  /** Date-only `Created_Date_and_time` — used in place of `odsDate` for sls-ods-no-44's own ODS DATE row. */
  createdDateAndTime: string
  customerName: string
  /** Root `Currency` — e.g. "INR". Used in place of a hardcoded "INR" in column headers that want the live currency. */
  currency: string
  productGroup: string
  /** "Length"/"Width" column header text — derived from the first line's `Invoice_Dimension_Type` (split on "x"). Falls back to "Length"/"Width" when absent/unparsable. */
  lengthColumnLabel: string
  widthColumnLabel: string
  billingAddressLines: string[]
  shippingAddressLines: string[]
  lines: SlsOdsNo44Line[]
  /** Line-item-level "Other Charges" — Category_1/2_MM_Database_WI_Other_Charges, grouped by Name and summed across every line item. */
  lineItemCharges: Array<{ name: string; amount: string }>
  gstLabel: string
  gstAmount: string
  totalValue: string
  destination: string
  packingType: string
  documentsRequired: string
  insurance: string
  /** Contact Person Name — root `Contact_Name`. New row below Destination/Packing Type/Insurance. */
  contactPersonName: string
  incoterms: string
  dispatchMode: string
  termOfPayment: string
  methodOfPayment: string
  roadPermit: string
  freight: string
  remarks: string
  signerName: string
  /** Delivery Schedule section — printed on its own page. One group per line item (not deduped by Product Code). */
  deliverySchedule: SlsOdsNo44DeliveryGroup[]
}

/**
 * Delivery Schedule — mirrors the quotation templates' feature, sourced
 * from the `*_Desired_Date` subform (a line item can have several batches).
 * Heading is the line's Product Code (NOT Brand Category/Brand Selling
 * Name, unlike the quotation version) — ISOLATED to sls-ods-no-44.
 */
export interface SlsOdsNo44DeliveryEntry {
  label: 'Date' | 'Week' | 'Month'
  value: string
  count: string
  uom: string
  /** `Delivery` on the same `*_Desired_Date` row — printed after UOM. */
  delivery: string
}

export interface SlsOdsNo44DeliveryGroup {
  ref: string
  productCode: string
  /** `Brand_Category` (Category 1 WI) or `Brand_Selling_Name` (Category 2 WI) on the matching product row — same rule as the quotation templates' Delivery Schedule heading. Used by argo-multi-ao / argo-multi-ao-hydrotech instead of `productCode`. */
  brandSellingName: string
  entries: SlsOdsNo44DeliveryEntry[]
}

// ──────────────────────────────────────────────────────────────────────────
// Fixed document-control constants — this is a standardized company form,
// not per-record Zoho data. Document No. and Revision Number are two
// independent constants on purpose: editing one can never affect the other.
// ──────────────────────────────────────────────────────────────────────────
const DOCUMENT_NO = 'SALES-ODS-F-001'
const REVISION_NUMBER = '0'
const PAGE_NO = '1 of 1'
const ISSUE_NO = '2'
const ISSUE_DATE = '01.09.2019'

// ──────────────────────────────────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────────────────────────────────
function strVal(v: unknown): string {
  if (v == null) return ''
  return String(v).trim()
}

function numFromString(v: unknown): number {
  const s = strVal(v).replace(/,/g, '')
  if (!s) return 0
  const n = parseFloat(s)
  return Number.isFinite(n) ? n : 0
}

function subformRows(raw: Record<string, unknown> | null | undefined, key: string): Record<string, unknown>[] {
  const v = raw?.[key]
  if (v == null) return []
  if (Array.isArray(v)) return v.filter((r) => r != null && typeof r === 'object') as Record<string, unknown>[]
  if (typeof v === 'object') return [v as Record<string, unknown>]
  return []
}

function lineRef(row: Record<string, unknown>): string {
  return strVal(row[F.lineItemRef])
}

function resolveCategoryBundle(raw: Record<string, unknown> | null | undefined): {
  product: string
  line20: string
  line30: string
  desiredDate: string
} {
  const t = strVal(raw?.[F.template]).toLowerCase()
  if (t.includes('category 2')) {
    return { product: F.cat2Product, line20: F.cat2Line20, line30: F.cat2Line30, desiredDate: F.cat2DesiredDate }
  }
  return { product: F.cat1Product, line20: F.cat1Line20, line30: F.cat1Line30, desiredDate: F.cat1DesiredDate }
}

function mergedLineRow(row20: Record<string, unknown>, rows30: Record<string, unknown>[], index: number): Record<string, unknown> {
  const ref = lineRef(row20)
  const row30 = (ref ? rows30.find((r) => lineRef(r) === ref) : undefined) ?? rows30[index] ?? {}
  return { ...row30, ...row20 }
}

function matchProductRow(productRows: Record<string, unknown>[], row20: Record<string, unknown>, index: number): Record<string, unknown> {
  const ref = lineRef(row20)
  return (ref ? productRows.find((r) => lineRef(r) === ref) : undefined) ?? productRows[index] ?? {}
}

function lineTotalFromRow(row: Record<string, unknown>): number {
  const gross = numFromString(row[F.grossAmount])
  if (gross !== 0) return gross
  const total = numFromString(row[F.totalSaleValue])
  if (total !== 0) return total
  return numFromString(row[F.netSellingAmount])
}

function formatMoney(n: number): string {
  if (!Number.isFinite(n)) return ''
  return n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/**
 * Line-item-level "Other Charges" — `Category_1/2_MM_Database_WI_Other_Charges`,
 * a SEPARATE subform from the line-item triplet: an array of
 * `{Name, Price, Line_Item_ref}` rows, zero or more per line item (same
 * shape confirmed on the Quotation report, now also present on
 * Sales_Order_Report — e.g. record 238786000009296130). Collects every
 * row across every line item, groups by `Name`, sums `Price` within each
 * group. Family resolved the same way as the main line items
 * (`resolveCategoryBundle`'s `line20` key, suffix swapped).  A bare
 * "Other" name prints as "Other Charges"; any other name prints as-is.
 */
function resolveLineItemCharges(
  raw: Record<string, unknown> | null | undefined,
  line20Key: string
): Array<{ name: string; amount: number }> {
  if (!raw) return []
  const chargesKey = line20Key.replace(/_2_0$/, '_Other_Charges')
  const rows = subformRows(raw, chargesKey)
  const totals = new Map<string, number>()
  const order: string[] = []
  for (const row of rows) {
    const rawName = strVal(row.Name)
    if (!rawName) continue
    const name = rawName.toLowerCase() === 'other' ? 'Other Charges' : rawName
    const price = parseFloat(strVal(row.Price).replace(/,/g, ''))
    if (!Number.isFinite(price) || price === 0) continue
    if (!totals.has(name)) {
      totals.set(name, 0)
      order.push(name)
    }
    totals.set(name, (totals.get(name) ?? 0) + price)
  }
  return order.map((name) => ({ name, amount: totals.get(name) ?? 0 }))
}

/** Drops the time portion from Zoho's "DD-Mon-YYYY HH:MM:SS" date-time fields (e.g. Created_Date_and_time). */
function dateOnly(v: string): string {
  return v.split(' ')[0] ?? v
}

/**
 * "Length"/"Width" column header labels, derived from `Invoice_Dimension_Type`.
 * Separator can be EITHER `*` or `x`/`X` (e.g. "ID*OD MM" or "ID x OD MM" or
 * plain "Length x Width"). An optional shared trailing unit word (e.g. "MM")
 * is appended to BOTH sides when present — "ID*OD MM" → "ID MM" / "OD MM";
 * "Length x Width" (no trailing unit) → "Length" / "Width" unchanged.
 * Falls back to "Length"/"Width" when the field is empty or unparsable.
 */
function parseDimensionTypeLabels(raw: string): { length: string; width: string } {
  const trimmed = raw.trim()
  if (!trimmed) return { length: 'Length', width: 'Width' }

  const match = trimmed.match(/^(.+?)[*x](.+?)(?:\s+(\S+))?$/i)
  if (match) {
    const unitSuffix = match[3] ? ` ${match[3]}` : ''
    return {
      length: `${match[1].trim()}${unitSuffix}`,
      width: `${match[2].trim()}${unitSuffix}`,
    }
  }

  return { length: 'Length', width: 'Width' }
}

function joinAddressLines(name: string, street: string, city: string, state: string, postal: string, country: string, gst: string): string[] {
  const lines: string[] = []
  if (name) lines.push(name)
  if (street) lines.push(street)
  const cityStatePostal = [city, state, postal].filter(Boolean).join(', ')
  if (cityStatePostal) lines.push(cityStatePostal)
  if (country) lines.push(country)
  if (gst) lines.push(`GSTIN: ${gst}`)
  return lines
}

// ──────────────────────────────────────────────────────────────────────────
// Account Module lookup helpers (Application column — see field registry note)
// ──────────────────────────────────────────────────────────────────────────

/** The sales order's linked Account_Module.ID — search /api/zoho-account-module-report with this. */
export function accountModuleIdFromSalesOrder(raw: Record<string, unknown> | null | undefined): string {
  const accountModule = (raw?.Account_Module ?? {}) as Record<string, unknown>
  return strVal(accountModule[F.accountModuleId])
}

/** Reads `Application` off the matched All_Account_Modules record. */
export function applicationFromAccountModuleRecord(record: Record<string, unknown> | null | undefined): string {
  return strVal(record?.[F.accountModuleApplication])
}

// ──────────────────────────────────────────────────────────────────────────
// Public transform
// ──────────────────────────────────────────────────────────────────────────
/**
 * @param application Resolved once via `accountModuleIdFromSalesOrder` +
 * `applicationFromAccountModuleRecord` (a separate Zoho report lookup) and
 * applied to every line item — Application is not a per-line field.
 */
export function mapSlsOdsNo44(
  raw: Record<string, unknown> | null | undefined,
  application: string = ''
): SlsOdsNo44Data {
  if (!raw) {
    return {
      docNo: DOCUMENT_NO,
      docRev: REVISION_NUMBER,
      pageNo: PAGE_NO,
      issueNo: ISSUE_NO,
      issueDate: ISSUE_DATE,
      odsNo: '',
      odsDate: '',
      createdDateAndTime: '',
      customerName: '',
      currency: '',
      productGroup: '',
      lengthColumnLabel: 'Length',
      widthColumnLabel: 'Width',
      billingAddressLines: [],
      shippingAddressLines: [],
      lines: [],
      lineItemCharges: [],
      gstLabel: 'GST',
      gstAmount: '',
      totalValue: '',
      destination: '',
      packingType: '',
      documentsRequired: '',
      insurance: '',
      contactPersonName: '',
      incoterms: '',
      dispatchMode: '',
      termOfPayment: '',
      methodOfPayment: '',
      roadPermit: '',
      freight: '',
      remarks: '',
      signerName: '',
      deliverySchedule: [],
    }
  }

  const accountModule = (raw.Account_Module ?? {}) as Record<string, unknown>
  const customerName = strVal(accountModule[F.customerName])

  const bundle = resolveCategoryBundle(raw)
  const isCategory1Wi = bundle.product === F.cat1Product
  const rows20 = subformRows(raw, bundle.line20)
  const rows30 = subformRows(raw, bundle.line30)
  const lineItemCharges = resolveLineItemCharges(raw, bundle.line20).map((charge) => ({
    name: charge.name,
    amount: formatMoney(charge.amount),
  }))
  const productRows = subformRows(raw, bundle.product)

  // Customer Reference fallback sources — checked regardless of which
  // family the record's Template actually resolved to.
  const customerReferenceCat2Rows = subformRows(raw, F.cat2Line30)
  const customerReferenceCat1Rows = subformRows(raw, F.cat1Line30)
  const customerReferenceFitmentsRows = subformRows(raw, F.productFitments30)

  const productGroup = strVal(productRows[0]?.[F.productGroup])

  // "Length"/"Width" column headers — derived from the first product row's
  // `Invoice_Dimension_Type` (e.g. "ID*OD MM" → "ID MM" / "OD MM"; see
  // `parseDimensionTypeLabels` for the exact rules).
  const invoiceDimensionTypeLabel = productRows.map((r) => strVal(r[F.invoiceDimensionType])).find(Boolean) ?? ''
  const { length: lengthColumnLabel, width: widthColumnLabel } = parseDimensionTypeLabels(invoiceDimensionTypeLabel)

  // Brand Selling Name — kept as a document-level value (first product row)
  // for `brandSellingName`/`billingDescription` below, which some variants
  // read expecting the old document-level behavior.
  //
  // IMPORTANT: `billingDescription` itself is now built PER LINE (see inside
  // the map below), not from this document-level `brandSellingName` — every
  // consumer of `line.billingDescription` (sls-ods-no-44, -p,
  // -44-hydrotech, -p-hydrotech) renders it inside a per-line product table
  // next to `line.productCode`, which already varies correctly per line.
  // Using the same first-row value for every line was the same bug already
  // fixed for argo-multi-ao's Product Description column (see
  // `lineBrandSellingName`) — confirmed live on record 238786000011071048
  // (Category_2_MM_Database_WI has 3 distinct Brand_Selling_Name values,
  // "Ring Disc 50/74/200 Micron", one per line).
  const brandField = isCategory1Wi ? F.brandCategoryAsSellingName : F.brandSellingName
  const brandSellingName = strVal(productRows[0]?.[brandField])
  const workflowRows = subformRows(raw, F.workflowSubform)
  const workflowRemarks = strVal(workflowRows[0]?.[F.workflowRemarks])

  const lines: SlsOdsNo44Line[] = rows20.map((row20, index) => {
    const merged = mergedLineRow(row20, rows30, index)
    const productRow = matchProductRow(productRows, row20, index)
    const lineBrandSellingName = strVal(productRow[brandField])

    return {
      productCode: strVal(productRow[F.productCode]),
      application,
      billingDescription: [lineBrandSellingName, workflowRemarks].filter(Boolean).join(' | '),
      brandSellingName,
      lineBrandSellingName,
      lineRemarks: strVal(row20[F.lineRemarks]),
      sapNo: strVal(merged[F.sapNo]) || strVal(productRow[F.sapNo]),
      hsnCode: strVal(merged[F.hsnCode]) || strVal(productRow[F.hsnCode]),
      ppcDate: strVal(merged[F.ppcDate]),
      // Invoice_Dimension_1/2 and UOM_Billing live on the main product row
      // for some families (e.g. Category 2 WI) and on the `_2_0`/`_3_0`
      // rows for others — check the product row first, merged as fallback.
      length: strVal(productRow[F.invoiceDimension1AsLength]) || strVal(merged[F.invoiceDimension1AsLength]),
      width: strVal(productRow[F.invoiceDimension2AsWidth]) || strVal(merged[F.invoiceDimension2AsWidth]),
      totalSqm: strVal(merged[F.sqm]),
      qty: strVal(merged[F.qty]),
      uom: strVal(productRow[F.uomBilling]) || strVal(merged[F.uomBilling]),
      customerDesiredDate: strVal(merged[F.customerDesiredDate]),
      salesDesiredDate: strVal(merged[F.salesDesiredDate]),
      price: strVal(merged[F.sellingPrice]),
      totalValue: formatMoney(lineTotalFromRow(merged)),
      // Client_PO_No / PO_Date / QCT_No are per-line fields on the `_3_0`
      // subform (confirmed: each of the 5 sample rows has a distinct value —
      // PO19001..PO19005 / QCT-001..QCT-005), NOT root-level fields.
      clientPoNo: strVal(merged[F.clientPoNo]),
      poDate: strVal(merged[F.poDate]),
      qctNo: strVal(merged[F.qctNo]),
      qctDate: strVal(merged[F.qctDate]),
      // Customer Reference — first non-empty of Cat 2 WI `_3_0`, Cat 1 WI
      // `_3_0`, then Product_Fitments3_0 (checked regardless of which
      // family the record's Template actually resolved to).
      customerReference: (() => {
        const ref = lineRef(row20)
        const findIn = (rows: Record<string, unknown>[]) => {
          const match = (ref ? rows.find((r) => lineRef(r) === ref) : undefined) ?? rows[index]
          return strVal(match?.[F.customerReferenceField])
        }
        return (
          findIn(customerReferenceCat2Rows) ||
          findIn(customerReferenceCat1Rows) ||
          findIn(customerReferenceFitmentsRows)
        )
      })(),
    }
  })

  // Delivery Schedule — same mechanism as the quotation templates' feature
  // (a `*_Desired_Date` subform, one row per delivery batch, matched to a
  // line item via `Line_Item_ref`), except the group heading is the line's
  // Product Code, not Brand Category/Brand Selling Name. A line item with
  // several batches gets several entries under its own group; lines are
  // NOT deduped by Product Code.
  const deliverySchedule: SlsOdsNo44DeliveryGroup[] = (() => {
    const desiredRows = subformRows(raw, bundle.desiredDate)
    const groups = new Map<string, SlsOdsNo44DeliveryGroup>()
    for (const row of desiredRows) {
      const ref = lineRef(row)
      if (!ref) continue
      const dateVal = strVal(row.Date_field)
      const weekVal = strVal(row.Week)
      const monthVal = strVal(row.Month_field ?? row.month_field)
      const count = strVal(row.No_Of_Items ?? row.No_of_Items)
      const row20Match = rows20.find((r) => lineRef(r) === ref)
      const productRowMatchForUom = productRows.find((r) => lineRef(r) === ref)
      // UOM_Billing may live on the `_2_0` linked row OR on the main product
      // row (e.g. Category_2_MM_Database_WI stores it on the main row, not
      // `_2_0`) — same fallback used for line items in wi-line-display-shared.ts.
      const uom = strVal(row20Match?.[F.uomBilling]) || strVal(productRowMatchForUom?.[F.uomBilling])
      const delivery = strVal(row.Delivery)
      let entry: SlsOdsNo44DeliveryEntry | null = null
      if (dateVal) entry = { label: 'Date', value: dateVal, count, uom, delivery }
      else if (weekVal) entry = { label: 'Week', value: weekVal, count, uom, delivery }
      else if (monthVal) entry = { label: 'Month', value: monthVal, count, uom, delivery }
      if (!entry) continue
      let group = groups.get(ref)
      if (!group) {
        const productRowMatch = productRows.find((r) => lineRef(r) === ref)
        group = {
          ref,
          productCode: strVal(productRowMatch?.[F.productCode]),
          brandSellingName: strVal(productRowMatch?.[brandField]),
          entries: [],
        }
        groups.set(ref, group)
      }
      group.entries.push(entry)
    }
    return Array.from(groups.values()).sort((a, b) => {
      const na = parseInt(a.ref, 10)
      const nb = parseInt(b.ref, 10)
      return (Number.isFinite(na) ? na : 0) - (Number.isFinite(nb) ? nb : 0)
    })
  })()

  const billingAddressLines = joinAddressLines(
    strVal(raw[F.billingAddressName]),
    strVal(raw[F.billingStreet]),
    strVal(raw[F.billingCity]),
    strVal(raw[F.billingState]),
    strVal(raw[F.billingPostalCode]),
    strVal(raw[F.billingCountry]),
    strVal(raw[F.billingGst])
  )
  const shippingAddressLines = joinAddressLines(
    strVal(raw[F.shippingAddressName]),
    strVal(raw[F.shippingStreet]),
    strVal(raw[F.shippingCity]),
    strVal(raw[F.shippingState]),
    strVal(raw[F.shippingPostalCode]),
    strVal(raw[F.shippingCountry]),
    strVal(raw[F.shippingGst])
  )

  const igst = numFromString(raw[F.totalIgst])
  const cgst = numFromString(raw[F.totalCgst])
  const sgst = numFromString(raw[F.totalSgst])
  const gstAmount = igst || cgst + sgst
  const gstLabel = igst ? 'IGST' : cgst || sgst ? 'CGST + SGST' : 'GST'

  return {
    docNo: DOCUMENT_NO,
    docRev: REVISION_NUMBER,
    pageNo: PAGE_NO,
    issueNo: ISSUE_NO,
    issueDate: ISSUE_DATE,
    odsNo: strVal(raw[F.name]),
    odsDate: dateOnly(strVal(raw[F.odsDate])),
    createdDateAndTime: dateOnly(strVal(raw[F.createdDateAndTime])),
    customerName,
    currency: strVal(raw[F.currency]),
    productGroup,
    lengthColumnLabel,
    widthColumnLabel,
    billingAddressLines,
    shippingAddressLines,
    lines,
    lineItemCharges,
    gstLabel,
    gstAmount: formatMoney(gstAmount),
    totalValue: formatMoney(numFromString(raw[F.overallGrandTotal])),
    destination: strVal(raw[F.destination]),
    packingType: strVal(raw[F.packingType]),
    documentsRequired: strVal(raw[F.documentsRequired]),
    insurance: strVal(raw[F.insurance]),
    contactPersonName: strVal(raw[F.contactPersonName]),
    incoterms: strVal(raw[F.incoterms]),
    dispatchMode: strVal(raw[F.dispatchMode]),
    termOfPayment: strVal(raw[F.termOfPayment]),
    methodOfPayment: strVal(raw[F.methodOfPayment]),
    roadPermit: strVal(raw[F.roadPermit]),
    freight: strVal(raw[F.freight]),
    remarks: strVal(raw[F.rootRemarks]),
    signerName: '',
    deliverySchedule,
  }
}
