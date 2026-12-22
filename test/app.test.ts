import { Hono } from 'hono'
import { HTTPException } from 'hono/http-exception'
import { expect, test } from 'vitest'
import app from '../src/app'
import { errorhandler } from '../src/middlewares/error'

test('GET /', async () => {
    const res = await app.request('/')
    expect(res.headers.get('x-request-id')).toBeTruthy()
    expect(await res.json()).toEqual({ message: 'Hello Hono!' })
})

test('GET /runtime', async () => {
    const res = await app.request('/runtime')
    expect(await res.json()).toEqual({
        runtime: expect.any(String),
        nodeVersion: expect.any(String),
        requestId: expect.any(String),
    })
})

test('GET /not-found', async () => {
    const res = await app.request('/not-found')
    expect(res.status).toBe(404)
    expect(await res.json()).toEqual({
        status: 404,
        message: 'Cannot GET /not-found',
    })
})

test('onError handles HTTPException', async () => {
    const errorApp = new Hono()
    errorApp.onError(errorhandler)
    errorApp.get('/error', () => {
        throw new HTTPException(418, { message: 'teapot' })
    })
    const res = await errorApp.request('/error')
    expect(res.status).toBe(418)
    expect(await res.json()).toMatchObject({
        status: 418,
        message: expect.stringContaining('teapot'),
    })
})
