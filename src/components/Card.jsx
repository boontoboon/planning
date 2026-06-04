import './Card.css'

/**
 * @param {'default'|'outlined'|'brand'} variant
 */
export default function Card({ variant = 'default', children, className = '', ...props }) {
  return (
    <div className={`card card-${variant} ${className}`} {...props}>
      {children}
    </div>
  )
}

Card.Label   = function CardLabel({ children })  { return <span className="card-label">{children}</span> }
Card.Title   = function CardTitle({ children })  { return <h3 className="card-title">{children}</h3> }
Card.Body    = function CardBody({ children })   { return <p className="card-body">{children}</p> }
Card.Footer  = function CardFooter({ children }) { return <div className="card-footer">{children}</div> }
