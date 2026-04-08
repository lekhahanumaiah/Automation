const { test, expect } = require('@playwright/test')
const LoginPage = require('../pages/LoginPage')
const DashboardPage = require('../pages/DashboardPage')
const TaskPage = require('../pages/TaskPage')

test('Message Box Task Automation', async ({ page }) => {

    await page.goto('https://www.automationanywhere.com/products/enterprise/community-edition')

    const loginPage = new LoginPage(page)
    const dashboard = new DashboardPage(page)
    const taskPage = new TaskPage(page)

    await loginPage.login('your-email', 'your-password')

    await expect(page).toHaveURL(/dashboard/)

    await dashboard.navigateToTaskBot()

    await taskPage.createTask('Test Task')

    await expect(taskPage.nameField).toBeVisible()

    await taskPage.addMessageBox()

    await taskPage.saveTask()

    await expect(taskPage.successMsg).toBeVisible()
})