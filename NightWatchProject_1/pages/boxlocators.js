module.exports = {
    login: {
        emailInput:     () => "//input[@id='login-email']",
        submitBtn:      () => "//button[@id='login-submit']",
        passwordInput:  () => "//input[@id='password-login']",
        passwordSubmit: () => "//button[@id='login-submit-password']",
    },
    dashboard: {
        newButton:   () => "//button[@aria-label='New' and not(@aria-disabled='true')]",
        accountMenu: () => "//button[@data-resin-target='accountmenu']",
        logoutLink:  () => "//a[@data-resin-target='logout']",
    },
    createFolder: {
        folderOption:    () => "//span[text()='Folder']",
        folderNameInput: () => "//input[@name='folder-name' and @placeholder='My New Folder']",
        submitBtn:       () => "//button[@data-resin-target='primarybutton' and @type='submit']",
        successMsg:      (folderName) => `//span[text()='"${folderName}" was created successfully.']`,
    },
    deleteFolder: {
        folderRow:   (folderName) => `//a[text()='${folderName}']/ancestor::div[contains(@class,'TableRow-focusBorder')]//input[@name='select-checkbox']`,
        folderHover: (folderName) => `//a[text()='${folderName}']`,
        trashBtn:    () => "//button[@aria-label='Trash']",
        okayBtn:     () => "//span[text()='Okay']",
        deleteMsg:   () => "//span[text()='Item successfully moved to trash.']",
    },
    newMenu: {
        newButton:    () => "//button[@aria-label='New' and not(@aria-disabled='true')]",
        allMenuItems: () => "//div[@class='bp_dropdown_menu_module_menuItemMainContent--6a142-EUA bp_dropdown_menu_module_ellipsis--6a142-EUA']",
    },
    filesList: {
        allFolderNames: () => "//div[@class='TableRow-focusBorder']",
    },
    boxNotes: {
        menuItem:           () => "//a[@role='menuitem' and @data-resin-target='boxnotes']",
        serviceIframe:      () => "//iframe[@id='service_iframe']",
        createNoteBtn:      () => "//button[@data-testid='create-note-button']",
        noteTitleInput:     () => "//div[@data-testid='notes-title-input' or contains(@class,'note-title') or @aria-label='Note title']",
        inboxBtn:           () => "//button[@aria-label='Inbox' and @data-testid='left-side-bar-inbox-button']",
        moreOptionsBtn:     () => "//button[@aria-label='Show more options']",
        deleteNoteOption:   () => "//div[contains(.,'Delete this note') and @title='Delete this note']",
        deleteNotification: () => "//div[contains(.,'Item successfully moved to trash.') and @data-testid='notification']",
    },
};