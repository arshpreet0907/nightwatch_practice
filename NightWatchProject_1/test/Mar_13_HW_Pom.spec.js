describe("Box App Tests", function () {
    let box;

    before(async function (browser) {
        box = browser.page.BoxPage();
        await box.openApp();
        await box.login();
    });

    test("create delete note", async function (browser) {
        const noteName = browser.globals.noteName;
        await box.clickNotesSwitchWindow();
        await box.createNote(noteName);
        await box.deleteNote();      
    });

    after(async function () {
        await box.logout();
        await box.exitBrowser();
    });
});