'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import SalesOrderPrintButton from '@/app/components/sales-order/SalesOrderPrintButton'
import SlsOds0254Content from '@/app/components/sales-order/SlsOds0254Content'
import { slsOds0254Fixture } from '@/app/components/sales-order/fixtures/sls-ods-0254'
import { mapSls0254, type Sls0254Data } from '@/lib/sls-ods-0254-mapping'

/**
 * ISOLATED to sls-ods-0254 only. Only O.D.S/O.D.S Date/Client, the Wire
 * Details table, 8 terms fields (Payment Terms/Payment Mode/Packing
 * Chargs/Insurance/Destination/Transporter/Freight- To Pay-Paid/Freight
 * Charges), Total Amount, Qty Total (computed), Remarks, and GST No are
 * live — everything else stays on the static fixture (Order Details box
 * explicitly untouched per spec; Cust Code and Tin No removed entirely).
 * Other sales-order variants are unaffected.
 */
export default function SlsOds0254Page() {
  const params = useParams()
  const id = typeof params?.id === 'string' ? params.id : ''

  const [data, setData] = useState<Sls0254Data | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) {
      setError('Missing sales order id in URL')
      setLoading(false)
      return
    }

    const fetchSalesOrder = async () => {
      try {
        setLoading(true)
        setError(null)

        // Trigger the ods_wmw_values Custom API first — it's a VOID Deluge
        // function that SAVES the ODS/Credit box values directly onto this
        // Sales Order record (Industry_Type, ODS_OS_As_On, ODS_Current_Order,
        // etc.) rather than returning them in the response. Must complete
        // before we fetch the record below, or we'd read stale values.
        // Soft-fails: if this call errors, we still show the page with
        // whatever ODS_* values are already on the record.
        try {
          await fetch(`/api/zoho-ods-wmw-values?sold=${encodeURIComponent(id)}`)
        } catch (odsErr) {
          console.error('ods_wmw_values Custom API call failed (continuing with existing values):', odsErr)
        }

        const response = await fetch(`/api/zoho-sales-order-report?id=${encodeURIComponent(id)}`)
        const json = await response.json()

        if (!response.ok || json.code !== 3000 || !json.data || json.data.length === 0) {
          throw new Error(json.error || 'No sales order data found')
        }

        const record = json.data[0]
        console.log(`Sales Order Report — record ${id}:`, record)
        setData(mapSls0254(record))
      } catch (err) {
        console.error('Error fetching sales order:', err)
        setError(err instanceof Error ? err.message : 'Failed to load sales order')
      } finally {
        setLoading(false)
      }
    }

    fetchSalesOrder()
  }, [id])

  return (
    <>
      <div className="sales-order-screen-only sales-order-screen-toolbar">
        <SalesOrderPrintButton />
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          <div>Loading sales order…</div>
        </div>
      )}

      {error && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#d32f2f' }}>
          <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Error loading sales order</div>
          <div>{error}</div>
        </div>
      )}

      {!loading && !error && data && (
        <SlsOds0254Content
          fixture={slsOds0254Fixture}
          odsNo={data.odsNo}
          odsDate={data.odsDate}
          clientName={data.clientName}
          currency={data.currency}
          wireDetails={data.wireDetails}
          paymentTerms={data.paymentTerms}
          paymentMode={data.paymentMode}
          packingCharges={data.packingCharges}
          insurance={data.insurance}
          destination={data.destination}
          totalAmount={data.totalAmount}
          lineItemCharges={data.lineItemCharges}
          qtyTotal={data.qtyTotal}
          transporter={data.transporter}
          freightCharges={data.freightCharges}
          remarks={data.remarks}
          freightToPayPaid={data.freightToPayPaid}
          gstNo={data.gstNo}
          creditLimit={data.creditLimit}
          currentOrder={data.currentOrder}
          industryType={data.industryType}
          noOfCd={data.noOfCd}
          pdcAmountInHand={data.pdcAmountInHand}
          osAsOn={data.osAsOn}
          targetValue={data.targetValue}
          tillDateSold={data.tillDateSold}
          otherPendingOrder={data.otherPendingOrder}
          openBalance={data.openBalance}
          newBalance={data.newBalance}
          creditExcess={data.creditExcess}
          calculatedOn={data.calculatedOn}
          roadPermit={data.roadPermit}
          transactionCharges={data.transactionCharges}
          checklist={data.checklist}
          zone={data.zone}
          location={data.location}
          customerPoNo={data.customerPoNo}
          poDate={data.poDate}
        />
      )}
    </>
  )
}
