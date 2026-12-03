'use client'

/**
 * sls-ods-0254 — ISOLATED sibling of SecondarySalesOdsContent.tsx.
 *
 * Only these pieces are live (mapSls0254, lib/sls-ods-0254-mapping.ts):
 *   - O.D.S / O.D.S Date / Client (header strip)
 *   - Wire Details table: Product Description (new, replaces Item Name +
 *     Item Code), Type, Len/Wid, QTY, Unit, Total SQM, Std/Billed (Agreed
 *     column removed), Brand, D.Date, Quality, Values (dynamic currency,
 *     header reads "Values in {Currency}" — root `Currency`, same pattern as
 *     sls-ods-no-44's "Total Value in {currency}"), HSN Code.
 *     Std/Billed/Values are shown up to 2 decimals, trailing zeros
 *     stripped. ("Wire" column not mapped yet.) Covers both the WI family
 *     and the WMW family (Category 1/2 WMW). For WMW, QTY/Unit/Std/Total
 *     SQM come off the main product row
 *     (Pieces/UOM_Billing/List_Price/Total_SQM), D.Date comes off `_3_0`'s
 *     PPC_Committed_Date (not Sales_Desired_Date, which is WI-only), and
 *     Values (INR) comes off `_3_0`'s Cost_After_Tax — Type/Len/Wid have
 *     no confirmed field for WMW yet, so they stay blank for WMW records.
 *     Total SQM has no confirmed field for WI, so it stays blank for WI
 *     records.
 *   - Terms: Payment Terms, Payment Mode, Packing Chargs, Insurance,
 *     Destination, Transporter, Road Permit, Freight- To Pay / Paid,
 *     Freight Charges, Transaction Charges
 *   - Total Amount (root `Total_Cost_After_Tax_Grand_Total`)
 *   - Qty Total — computed, not read from Zoho: sum of every line's Total
 *     SQM (effectively WMW-only, since WI lines contribute 0 there).
 *   - Remarks (under Total Amount, root `Remarks`)
 *   - GST No (top info strip, root `Billing_GST_No`)
 *   - Credit Limit / No. of C.D. (top info strip) and the entire Credit
 *     Limit Exceeded box (Open/Current/Other Pending/New Balance, Credit
 *     Limit, Credit Excess, Calculated On) — all 13 fields saved onto the
 *     record by the `ods_wmw_values` Custom API; see
 *     `lib/sls-ods-0254-mapping.ts` for the full field list.
 *   - Industry Type, Till Date Sold, Target Value, O/S As On, PDC Amount in
 *     Hand (Order Details box) — same Custom API.
 *   - Checklist (8 items) — root boolean-as-string fields.
 *
 * Transporter reads `Transporter_Names.zc_display_value` — UNCONFIRMED
 * against a populated sample (empty `{}` on every record checked so far).
 * Freight- To Pay / Paid reads `Delivery_Terms`, keeping only the short
 * code before the first "-" (uppercased) — e.g. "EXW - Ex Works (insert
 * place of delivery)" -> "EXW"; no "-" present -> shown as-is.
 * Transaction Charges uses the same toggle-gated pattern as
 * Saint/Performa/Acceptance of Order (`Transaction_changes` /
 * `_Value` / `_Descriptions`); the row's own label is already static, so
 * only the amount is shown, blank unless the toggle is true.
 *
 * Cust Code and Tin No fields were removed entirely (per spec) — their
 * table cells are now empty placeholders so File No/Location (row 1) and
 * GST No (row 2) keep their column alignment.
 *
 * Everything else — File No/Location strip (File No only), the rest of the
 * "Order Details" box (Cons Values, Delivery Requested, Delivery
 * Commit/ODS In Hand), Banker Name, Direct Truck/Small, Quality
 * Harmonisation Number/Date, RNA block, "Processing Limit" row, System
 * Timestamp — stays on the static fixture, unchanged (no confirmed field
 * found for any of these yet).
 *
 * Does NOT import from or modify `SecondarySalesOdsContent.tsx` / `types.ts`.
 */

import type { SecondarySalesOdsData } from './types'
import type { Sls0254WireRow } from '@/lib/sls-ods-0254-mapping'

/** Std / Billed / Values INR — up to 2 decimals, no trailing zeros (e.g. "482.5", not "482.50"). */
function formatUpToTwoDecimals(v: string): string {
  const n = parseFloat(v.replace(/,/g, '').trim())
  if (!Number.isFinite(n)) return v
  return n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
}

export default function SlsOds0254Content({
  fixture,
  odsNo,
  odsDate,
  clientName,
  currency,
  wireDetails,
  paymentTerms,
  paymentMode,
  packingCharges,
  insurance,
  destination,
  totalAmount,
  lineItemCharges,
  qtyTotal,
  transporter,
  freightCharges,
  remarks,
  freightToPayPaid,
  gstNo,
  creditLimit,
  currentOrder,
  industryType,
  noOfCd,
  pdcAmountInHand,
  osAsOn,
  targetValue,
  tillDateSold,
  otherPendingOrder,
  openBalance,
  newBalance,
  creditExcess,
  calculatedOn,
  roadPermit,
  transactionCharges,
  checklist,
  zone,
  location,
  customerPoNo,
  poDate,
}: {
  fixture: SecondarySalesOdsData
  odsNo: string
  odsDate: string
  clientName: string
  currency: string
  wireDetails: Sls0254WireRow[]
  paymentTerms: string
  paymentMode: string
  packingCharges: string
  insurance: string
  destination: string
  totalAmount: string
  lineItemCharges: Array<{ name: string; amount: string }>
  qtyTotal: string
  transporter: string
  freightCharges: string
  remarks: string
  freightToPayPaid: string
  gstNo: string
  creditLimit: string
  currentOrder: string
  industryType: string
  noOfCd: string
  pdcAmountInHand: string
  osAsOn: string
  targetValue: string
  tillDateSold: string
  otherPendingOrder: string
  openBalance: string
  newBalance: string
  creditExcess: string
  calculatedOn: string
  roadPermit: string
  transactionCharges: string
  checklist: Array<{ label: string; checked: boolean }>
  zone: string
  location: string
  customerPoNo: string
  poDate: string
}) {
  return (
    <div className={`sales-order-print-sheet sales-order-doc--${fixture.variant} sos-sheet`}>
      {/* ── Brand header ────────────────────────────────────────── */}
      <div className="sos-brand">
        <img
          src={fixture.logo.src}
          alt={fixture.logo.alt}
          className="sos-brand-logo"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            const fallback = e.currentTarget.nextElementSibling
            if (fallback instanceof HTMLElement) fallback.style.display = 'block'
          }}
        />
        <div className="sos-brand-fallback" style={{ display: 'none', whiteSpace: 'pre-line' }}>
          {fixture.logo.fallbackText}
        </div>
        <div className="sos-brand-text">
          {fixture.logo.tagline ? <div className="sos-brand-name">{fixture.logo.tagline}</div> : null}
          {fixture.logo.taglineSub ? <div className="sos-brand-tagline">{fixture.logo.taglineSub}</div> : null}
        </div>
      </div>

      {/* ── Title / ODS / Client strip — ODS/Date/Client are LIVE ──── */}
      <div className="sos-title-strip">
        <div className="sos-title">{fixture.title}</div>
      </div>
      <div className="sos-ods-strip">
        <span className="sos-label">O.D.S : </span>
        <span className="sos-value">{odsNo}</span>
        <span className="sos-label sos-ods-date-label">O.D.S Date: </span>
        <span className="sos-value">{odsDate}</span>
      </div>
      <div className="sos-client-strip">
        <div className="sos-client">
          <span className="sos-label">Client : </span>
          <span className="sos-value">{clientName}</span>
        </div>
        <div className="sos-sales-category">{fixture.header.salesCategory}</div>
      </div>

      {/* ── File No / Cust Code / Location / Credit Limit strip — fixture, unchanged ── */}
      <table className="sos-info-strip">
        <colgroup>
          <col style={{ width: '13%' }} />
          <col style={{ width: '20%' }} />
          <col style={{ width: '14%' }} />
          <col style={{ width: '20%' }} />
          <col style={{ width: '13%' }} />
          <col style={{ width: '20%' }} />
        </colgroup>
        <tbody>
          <tr>
            <td className="sos-label">File No :.</td>
            <td>{fixture.header.fileNo}</td>
            <td></td>
            <td></td>
            <td className="sos-label">Location :.</td>
            <td>{location || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Credit Limit :</td>
            <td>{creditLimit || ' '}</td>
            <td className="sos-label">No. of C.D. :.</td>
            <td>{noOfCd || ' '}</td>
            <td className="sos-label">GST No :.</td>
            <td>{gstNo || ' '}</td>
          </tr>
        </tbody>
      </table>

      {/* ── Order Details section — NOT touched, fixture unchanged ── */}
      <div className="sos-outlined-box">
      <div className="sos-section-heading">Order Details</div>

      <table className="sos-order-details">
        <colgroup>
          <col style={{ width: '17%' }} />
          <col style={{ width: '16%' }} />
          <col style={{ width: '17%' }} />
          <col style={{ width: '17%' }} />
          <col style={{ width: '17%' }} />
          <col style={{ width: '16%' }} />
        </colgroup>
        <tbody>
          <tr>
            <td className="sos-label">Customer P.O. No :</td>
            <td>{customerPoNo || ' '}</td>
            <td className="sos-label">Cons Values :.</td>
            <td>{fixture.orderDetails.consValues}</td>
            <td className="sos-label">Zone :.</td>
            <td>{zone || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">P.O. Date :.</td>
            <td>{poDate || ' '}</td>
            <td className="sos-label">Till Date Sold :.</td>
            <td>{tillDateSold || ' '}</td>
            <td className="sos-label">Industry Type:.</td>
            <td>{industryType || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Delivery Requested :.</td>
            <td>{fixture.orderDetails.deliveryRequested}</td>
            <td className="sos-label">Target Value :.</td>
            <td>{targetValue || ' '}</td>
            <td className="sos-label">O/S As On :.</td>
            <td>{osAsOn || ' '}</td>
          </tr>
          {/* <tr>
            <td className="sos-label">Delivery Commit :.</td>
            <td>{fixture.orderDetails.deliveryCommit || ' '}</td>
            <td></td>
            <td></td>
            <td className="sos-label">ODS In Hand :.</td>
            <td>{fixture.orderDetails.odsInHand}</td>
          </tr> */}
          <tr>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td className="sos-label">PDC AMOUNT IN HAND</td>
            <td>{pdcAmountInHand || ' '}</td>
          </tr>
        </tbody>
      </table>
      </div>

      {/* ── Wire Details — LIVE. Item Name + Item Code columns removed,
          replaced by a single "Product Description" column. ─────────── */}
      <div className="sos-section-heading">Wire Details</div>

      <table className="sos-wire-details">
        <colgroup>
          <col style={{ width: '3%' }} />
          <col style={{ width: '14%' }} />
          <col style={{ width: '5%' }} />
          <col style={{ width: '5%' }} />
          <col style={{ width: '5%' }} />
          <col style={{ width: '5%' }} />
          <col style={{ width: '5%' }} />
          <col style={{ width: '5%' }} />
          <col style={{ width: '6%' }} />
          <col style={{ width: '6%' }} />
          <col style={{ width: '6%' }} />
          <col style={{ width: '8%' }} />
          <col style={{ width: '6%' }} />
          <col style={{ width: '6%' }} />
          <col style={{ width: '7%' }} />
          <col style={{ width: '8%' }} />
        </colgroup>
        <thead>
          <tr className="sos-wire-head-1">
            <th rowSpan={2}>SNo.</th>
            <th rowSpan={2}>Product Description</th>
            <th rowSpan={2}>Wire</th>
            <th rowSpan={2}>Type</th>
            <th colSpan={2}>Invoice Size</th>
            <th rowSpan={2}>QTY</th>
            <th rowSpan={2}>Unit</th>
            <th rowSpan={2}>Total SQM</th>
            <th colSpan={2}>Price Per SQM</th>
            <th rowSpan={2}>Brand</th>
            <th rowSpan={2}>D.Date</th>
            <th rowSpan={2}>Quality</th>
            <th rowSpan={2}>Values{currency ? ` in ${currency}` : ''}</th>
            <th rowSpan={2}>HSN Code</th>
          </tr>
          <tr className="sos-wire-head-2">
            <th>Len</th>
            <th>Wid</th>
            <th>Std</th>
            <th>Billed</th>
          </tr>
        </thead>
        <tbody>
          {wireDetails.map((row, i) => (
            <tr key={i}>
              <td className="sos-num">{row.sno}</td>
              <td>{row.productDescription || ' '}</td>
              <td>{row.wire || ' '}</td>
              <td>{row.type || ' '}</td>
              <td className="sos-num">{row.len || ' '}</td>
              <td className="sos-num">{row.wid || ' '}</td>
              <td className="sos-num">{row.qty || ' '}</td>
              <td>{row.unit || ' '}</td>
              <td className="sos-num">{row.totalSqm || ' '}</td>
              <td className="sos-num">{row.priceStd ? formatUpToTwoDecimals(row.priceStd) : ' '}</td>
              <td className="sos-num">{row.priceBilled ? formatUpToTwoDecimals(row.priceBilled) : ' '}</td>
              <td>{row.brand || ' '}</td>
              <td>{row.dDate || ' '}</td>
              <td>{row.quality || ' '}</td>
              <td className="sos-num">{row.valuesInr ? formatUpToTwoDecimals(row.valuesInr) : ' '}</td>
              <td>{row.hsnCode || ' '}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="sos-qty-total">
        <span className="sos-qty-total-underline">{qtyTotal || ' '}</span>
      </div>

      {/* ── Terms + Total Amount / Remarks — 5 fields LIVE, rest fixture ── */}
      <table className="sos-terms">
        <colgroup>
          <col style={{ width: '22%' }} />
          <col style={{ width: '28%' }} />
          <col style={{ width: '20%' }} />
          <col style={{ width: '30%' }} />
        </colgroup>
        <tbody>
          <tr>
            <td className="sos-label">Payment Terms :.</td>
            <td>{paymentTerms || ' '}</td>
            {/* Total Amount / Remarks label / remarks body — stacked vertically
             * inside a single cell spanning both right columns and all 12 term rows.
             * Divider between the Total Amount strip, the Remarks label strip,
             * and the empty remarks body is horizontal (not vertical). */}
            <td className="sos-total-remarks-cell" colSpan={2} rowSpan={12}>
              <div className="sos-total-amount-strip">
                <span className="sos-label">Total Amount:</span>
                <span className="sos-total-value">{totalAmount || ' '}</span>
              </div>
              {lineItemCharges.map((charge) => (
                <div className="sos-total-amount-strip" key={charge.name}>
                  <span className="sos-label">{charge.name}:</span>
                  <span className="sos-total-value">{charge.amount}</span>
                </div>
              ))}
              <div className="sos-remarks-strip">
                <span className="sos-label">Remarks</span>
              </div>
              <div className="sos-remarks-fill">{remarks || ' '}</div>
            </td>
          </tr>
          <tr>
            <td className="sos-label">Payment Mode :.</td>
            <td>{paymentMode || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Packing Chargs :.</td>
            <td>{packingCharges || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Insurance :.</td>
            <td>{insurance || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Banker Name :.</td>
            <td>{fixture.terms.bankerName || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Destination :.</td>
            <td>{destination || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Road Permit :.</td>
            <td>{roadPermit || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Transporter :.</td>
            <td>{transporter || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Direct Truck / Small :.</td>
            <td>{fixture.terms.directTruckSmall}</td>
          </tr>
          <tr>
            <td className="sos-label">Freight- To Pay / Paid :.</td>
            <td>{freightToPayPaid || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Freight Charges :.</td>
            <td>{freightCharges || ' '}</td>
          </tr>
          <tr>
            <td className="sos-label">Transaction Charges</td>
            <td>{transactionCharges || ' '}</td>
          </tr>
        </tbody>
      </table>

      {/* Quality Harmonisation Number + Date — fixture, unchanged */}
      <div className="sos-qh-line">
        <span className="sos-label">Quality Harmonisation Number :</span>{' '}
        <span>{fixture.qualityHarmonisationNumber || ' '}</span>
      </div>
      <div className="sos-qh-line">
        <span className="sos-label">Date :</span>{' '}
        <span>{fixture.qualityHarmonisationDate || ' '}</span>
      </div>

      {/* ── Remarks if any + RNA table — fixture, unchanged ─────────── */}
      <div className="sos-remarks-if-any">{fixture.remarksIfAnyLabel}</div>
      <div className="sos-rna-heading">{fixture.rnaBlock.heading}</div>
      <table className="sos-rna-table">
        <colgroup>
          <col style={{ width: '65%' }} />
          <col style={{ width: '35%' }} />
        </colgroup>
        <thead>
          <tr>
            <th>{fixture.rnaBlock.rnaHeader}</th>
            <th>{fixture.rnaBlock.amountHeader}</th>
          </tr>
        </thead>
        <tbody>
          {fixture.rnaBlock.rows.map((r, i) => (
            <tr key={i}>
              <td className="sos-rna-label">{r.label}</td>
              <td className="sos-num">{r.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ── Bottom section: checklist + Credit Limit Exceeded — fixture, unchanged ── */}
      <div className="sos-bottom">
        <table className="sos-checklist">
          <tbody>
            {checklist.map((item, i) => (
              <tr key={i}>
                <td className="sos-checklist-label">
                  ({i + 1}).{item.label}
                </td>
                <td className="sos-checklist-box">
                  <span className="sos-checkbox">{item.checked ? '✓' : ''}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <table className="sos-credit-limit">
          <thead>
            <tr>
              <th colSpan={2}>{fixture.creditLimitExceeded.title}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="sos-label">Open Balance</td>
              <td className="sos-num">{openBalance || ' '}</td>
            </tr>
            <tr>
              <td className="sos-label">Current Order</td>
              <td className="sos-num">{currentOrder || ' '}</td>
            </tr>
            <tr>
              <td className="sos-label">Other Pending Order</td>
              <td className="sos-num">{otherPendingOrder || ' '}</td>
            </tr>
            <tr>
              <td className="sos-label">New Balance</td>
              <td className="sos-num">{newBalance || ' '}</td>
            </tr>
            <tr>
              <td className="sos-label">Credit Limit</td>
              <td className="sos-num">{creditLimit || ''}</td>
            </tr>
            {/* <tr>
              <td className="sos-label">Processing Limit</td>
              <td className="sos-num">{fixture.creditLimitExceeded.processingLimit}</td>
            </tr> */}
            <tr>
              <td className="sos-label">Credit Excess</td>
              <td className="sos-num">{creditExcess || ' '}</td>
            </tr>
            <tr>
              <td className="sos-label">Calculated On</td>
              <td className="sos-num">{calculatedOn || ' '}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ── System timestamp (bottom-right) — fixture, unchanged ────── */}
      <div className="sos-timestamp">{fixture.systemTimestamp}</div>
    </div>
  )
}
