import { expect, afterEach, afterAll, beforeAll } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'
import server from './mocks/server'

expect.extend(matchers)

afterEach(() => {
  cleanup()
  server.resetHandlers()
})
afterAll(() => {
  server.close()
})
beforeAll(() => {
  server.listen()
})
