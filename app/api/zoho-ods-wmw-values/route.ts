import { NextRequest, NextResponse } from 'next/server'

/**
 * Zoho Creator CUSTOM API (India DC) - ODS WMW Values.
 * Returns the computed Credit/ODS box values (O/S As On, Target Value, Till
 * Date Sold, Other Pending Order, Current Order, Open Balance, New Balance,
 * Credit Limit, Credit Excess, Calculated On, Industry Type, No. of C.D.,
 * PDC Amount in Hand) for a given Sales Order record.
 *
 * Public-key based (NOT OAuth) — the refresh token used by every other
 * /api/zoho-* route in this app only carries ZohoCreator.data.READ/CREATE
 * scope, which Zoho rejects for this Custom API (error 2945, invalid
 * oauthscope). This endpoint was deployed with public access instead, so
 * it's called with `publickey` as a query param — no Authorization header.
 */
const CUSTOM_API_URL = 'https://www.zohoapis.in/creator/custom/bvkinfrasoftservicespvtltd/ods_wmw_values'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sold = searchParams.get('sold') || ''

    if (!sold) {
      return NextResponse.json({ error: 'Missing required query param: sold' }, { status: 400 })
    }

    const publicKey = process.env.ZOHO_ODS_WMW_VALUES_PUBLIC_KEY
    if (!publicKey) {
      throw new Error('Missing env: ZOHO_ODS_WMW_VALUES_PUBLIC_KEY')
    }

    const url = new URL(CUSTOM_API_URL)
    url.searchParams.set('publickey', publicKey)
    url.searchParams.set('sold', sold)

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        {
          error: 'Zoho Creator custom API error',
          details: data,
          status: response.status,
        },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : 'Failed to fetch ODS WMW values',
        details: err instanceof Error ? { message: err.message, stack: err.stack } : err,
      },
      { status: 500 }
    )
  }
}
