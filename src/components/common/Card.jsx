export default function Card({ children, className = '', as: Component = 'article' }) {
  const classes = ['card', className].filter(Boolean).join(' ')

  return (
    <Component className={classes}>
      <div className="card__body">{children}</div>
    </Component>
  )
}
