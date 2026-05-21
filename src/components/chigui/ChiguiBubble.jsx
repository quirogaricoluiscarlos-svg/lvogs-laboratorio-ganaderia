import dialogs from '../../data/chigui_dialogs.json'

export default function ChiguiBubble({ title, message, context = 'bienvenida' }) {
  const dialog = dialogs.find((item) => item.context === context) ?? dialogs[0]
  const bubbleTitle = title ?? dialog.title ?? 'Chigui orienta'
  const bubbleMessage = message ?? dialog.message

  return (
    <aside className="chigui-bubble" aria-label={bubbleTitle}>
      <div className="chigui-bubble__avatar" aria-hidden="true">
        C
      </div>
      <div>
        <h3>{bubbleTitle}</h3>
        <p>{bubbleMessage}</p>
      </div>
    </aside>
  )
}
