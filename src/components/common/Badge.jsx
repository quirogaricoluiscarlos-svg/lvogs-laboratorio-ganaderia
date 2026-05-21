export default function Badge({ children, tone = 'info', className = '' }) {
  const classes = ['badge', `badge--${tone}`, className].filter(Boolean).join(' ')

  return <span className={classes}>{children}</span>
}
