import { test, expect, beforeEach, describe } from '@playwright/test'
import { loginWith } from './helper'

const testUser = {
    username: 'ammar_e2e',
    name: 'Ammar E2E',
    password: 'testpass123'
}

const secondUser = {
    username: 'ahmed_e2e',
    name: 'Ahmed E2E',
    password: 'testpass456'
}

describe('Blog app', () => {
    beforeEach(async ({ page, request }) => {
        const resetResponse = await request.post(
            'http://localhost:3003/api/testing/reset'
        )

        expect(resetResponse.status()).toBe(204)

        const userResponse = await request.post(
            'http://localhost:3003/api/users',
            {
                data: testUser
            }
        )

        expect(userResponse.status()).toBe(201)

        await page.goto('/')
    })

    test('Login form is shown', async ({ page }) => {
        await expect(
            page.getByRole('heading', {
                name: 'Log in to application'
            })
        ).toBeVisible()

        await expect(page.getByLabel('username')).toBeVisible()
        await expect(page.getByLabel('password')).toBeVisible()
    })

    describe('Login', () => {
        test('succeeds with correct credentials', async ({ page }) => {
            await loginWith(page, testUser.username, testUser.password)

            await expect(
                page.getByText('Ammar E2E logged in')
            ).toBeVisible()
        })

        test('fails with wrong credentials', async ({ page }) => {
            await loginWith(page, testUser.username, 'wrongpassword')

            await expect(
                page.getByText('Wrong username or password')
            ).toBeVisible()

            await expect(
                page.getByRole('heading', {
                    name: 'Log in to application'
                })
            ).toBeVisible()
        })
    })

    describe('When logged in', () => {
        beforeEach(async ({ page }) => {
            await loginWith(page, testUser.username, testUser.password)
        })

        test('a new blog can be created', async ({ page }) => {
            await page.getByRole('link', { name: 'Create new blog' }).click()

            const inputs = page.getByRole('textbox')

            await inputs.nth(0).fill('Learning Playwright')
            await inputs.nth(1).fill('Ammar')
            await inputs.nth(2).fill('https://playwright.dev')

            await page.getByRole('button', {
                name: 'create',
                exact: true
            }).click()

            await expect(
                page.getByRole('link', { name: 'Learning Playwright' })
            ).toBeVisible()
        })

        test('a blog can be liked', async ({ page }) => {
            await page.getByRole('link', { name: 'Create new blog' }).click()

            const inputs = page.getByRole('textbox')

            await inputs.nth(0).fill('Testing Likes')
            await inputs.nth(1).fill('Ammar')
            await inputs.nth(2).fill('https://example.com')

            await page.getByRole('button', {
                name: 'create',
                exact: true
            }).click()

            await page.getByRole('link', { name: 'Testing Likes' }).click()

            await expect(page.getByText('likes 0')).toBeVisible()

            await page.getByRole('button', { name: 'like' }).click()

            await expect(page.getByText('likes 1')).toBeVisible()
        })

        test('user can delete their own blog', async ({ page }) => {
            await page.getByRole('link', { name: 'Create new blog' }).click()

            const inputs = page.getByRole('textbox')

            await inputs.nth(0).fill('Blog to Delete')
            await inputs.nth(1).fill('Ammar')
            await inputs.nth(2).fill('https://example.com')

            await page.getByRole('button', {
                name: 'create',
                exact: true
            }).click()

            await page.getByRole('link', { name: 'Blog to Delete' }).click()

            const removeButton = page.getByRole('button', { name: 'remove' })

            await expect(removeButton).toBeVisible()

            page.once('dialog', dialog => dialog.accept())

            await removeButton.click()

            await expect(
                page.getByRole('link', { name: 'Blog to Delete' })
            ).toHaveCount(0)
        })

        test('only the creator sees the remove button', async ({ page, request }) => {
            await page.getByRole('link', { name: 'Create new blog' }).click()

            const inputs = page.getByRole('textbox')

            await inputs.nth(0).fill('Ammar Personal Blog')
            await inputs.nth(1).fill('Ammar')
            await inputs.nth(2).fill('https://example.com')

            await page.getByRole('button', {
                name: 'create',
                exact: true
            }).click()

            await page.getByRole('link', { name: 'Ammar Personal Blog' }).click()

            await expect(
                page.getByRole('button', { name: 'remove' })
            ).toBeVisible()

            const userResponse = await request.post(
                'http://localhost:3003/api/users',
                {
                    data: secondUser
                }
            )

            expect(userResponse.status()).toBe(201)

            await page.getByRole('button', { name: 'logout' }).click()

            await loginWith(page, secondUser.username, secondUser.password)

            await page.getByRole('link', { name: 'Ammar Personal Blog' }).click()

            await expect(
                page.getByRole('button', { name: 'remove' })
            ).toHaveCount(0)
        })

        test('blogs are ordered according to likes', async ({ page }) => {
            const createBlog = async title => {
                await page.getByRole('link', { name: 'Create new blog' }).click()

                const inputs = page.getByRole('textbox')

                await inputs.nth(0).fill(title)
                await inputs.nth(1).fill('Ammar')
                await inputs.nth(2).fill('https://example.com')

                await page.getByRole('button', {
                    name: 'create',
                    exact: true
                }).click()

                await expect(
                    page.getByRole('link', { name: title })
                ).toBeVisible()
            }

            const likeBlog = async (title, amount) => {
                await page.getByRole('link', { name: title }).click()

                for (let i = 0; i < amount; i++) {
                    await page.getByRole('button', { name: 'like' }).click()

                    await expect(
                        page.getByText(`likes ${i + 1}`)
                    ).toBeVisible()
                }

                await page.getByRole('navigation').getByRole('link', { name: 'Blogs' }).click()
            }

            await createBlog('First Blog')
            await createBlog('Second Blog')
            await createBlog('Third Blog')

            await likeBlog('First Blog', 2)
            await likeBlog('Second Blog', 1)
            await likeBlog('Third Blog', 3)

            await expect(
                page.locator('.blog a')
            ).toHaveText([
                'Third Blog',
                'First Blog',
                'Second Blog'
            ])
        })
    })
})