class TaskPage {
    constructor(page) {
        this.page = page
        this.nameField = page.locator('input[name="name"]')
        this.createBtn = page.locator('button:has-text("Create")')
        this.messageBoxSearch = page.locator('input[placeholder="Search actions"]')
        this.messageBoxOption = page.locator('text=Message Box')
        this.saveBtn = page.locator('button:has-text("Save")')
        this.successMsg = page.locator('text=success')
    }

    async createTask(taskName) {
        await this.nameField.fill(taskName)
        await this.createBtn.click()
    }

    async addMessageBox() {
        await this.messageBoxSearch.fill('Message Box')
        await this.messageBoxOption.dblclick()
    }

    async saveTask() {
        await this.saveBtn.click()
    }
}

module.exports = TaskPage