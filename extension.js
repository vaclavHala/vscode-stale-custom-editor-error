const vscode = require('vscode');
const os = require("node:os")
const fs = require("node:fs")
const path = require("node:path")

function activate(context) {

    vscode.window.registerCustomEditorProvider("helloEditor", {
        resolveCustomTextEditor(document, webviewPanel) {
            webviewPanel.webview.html = `
                <html>
                    <body>
                        Hello world
                    </body>
                </html>
            `
        }
    })


    vscode.commands.registerCommand('vscode-stale-custom-editor-error.helloWorld', async function () {
        const p = path.join(os.tmpdir(), "x.hello")
        fs.rmSync(p, { force: true })

        // surely fiel at path p does not exist now, so the editor opens showing error "The editor could not be opened because the file was not found."
        await vscode.commands.executeCommand("vscode.open", vscode.Uri.file(p))

        await sleep(1000)

        await vscode.commands.executeCommand("workbench.action.closeAllEditors")

        await sleep(1000)

        fs.writeFileSync(p, "")

        // surely file at path p exists now, yet the editor that opens still shows error "The editor could not be opened because the file was not found."
        await vscode.commands.executeCommand("vscode.open", vscode.Uri.file(p))
    });
}

function sleep(delay) {
    return new Promise(r => {
        setTimeout(() => {
            r()
        }, delay);
    })
}

function deactivate() { }

module.exports = {
    activate,
    deactivate
}
