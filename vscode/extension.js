// Atacama · tema de la commente.me
// Un tema de VS Code solo lleva colores. Las fuentes van en la configuracion del usuario,
// por eso este comando las escribe, siempre a pedido de la persona.
// Desde el Atacama 2.0 (27-11-2026) son las fuentes del sistema, la misma pila de GitHub: no hay nada que descargar.
const vscode = require('vscode');

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol'";
const MONO = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace";
const FUENTES = {
  'editor.fontFamily': MONO,
  'editor.fontLigatures': false,
  'terminal.integrated.fontFamily': MONO,
  'debug.console.fontFamily': MONO,
  'editor.inlayHints.fontFamily': MONO,
  'markdown.preview.fontFamily': SANS,
};

async function usarFuentes() {
  const cfg = vscode.workspace.getConfiguration();
  for (const [clave, valor] of Object.entries(FUENTES)) {
    await cfg.update(clave, valor, vscode.ConfigurationTarget.Global);
  }
  vscode.window.showInformationMessage('Listo: el editor y la terminal usan la mono del sistema (SF Mono, Menlo o Consolas), y la vista de Markdown, la fuente del sistema.');
}

function activate(context) {
  context.subscriptions.push(vscode.commands.registerCommand('atacama.usarFuentes', usarFuentes));
  // Una sola vez: si el tema Atacama esta activo, ofrece aplicar las fuentes del sistema.
  const ya = context.globalState.get('atacama.ofrecido.sistema');
  const tema = vscode.workspace.getConfiguration('workbench').get('colorTheme') || '';
  if (!ya && tema.startsWith('Atacama')) {
    context.globalState.update('atacama.ofrecido.sistema', true);
    vscode.window.showInformationMessage('Quieres usar las fuentes del sistema (la misma pila de GitHub) en el editor y la terminal?', 'Usar')
      .then(r => { if (r === 'Usar') usarFuentes(); });
  }
}
function deactivate() {}
module.exports = { activate, deactivate };
