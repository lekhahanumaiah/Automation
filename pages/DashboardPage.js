class DashboardPage {
    constructor(page) {
        this.page = page
        this.automationMenu = page.locator('text=Automation')
        this.createDropdown = page.locator('text=Create')
        this.taskBotOption = page.locator('text=Task Bot')
    }

    async navigateToTaskBot() {
        await this.automationMenu.click()
        await this.createDropdown.click()
        await this.taskBotOption.click()
    }
}

module.exports = DashboardPage