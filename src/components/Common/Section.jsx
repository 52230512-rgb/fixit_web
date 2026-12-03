import './Section.css'

function Section ({ title, subtitle, variant = 'default', children }) {
  return (
    <section className={`section section--${variant}`}>
        <div className="section__inner">
            <h2 className="section__title">{title}</h2>
           <p className="section__subtitle">{subtitle}</p>
            <div className="section__body">{children}</div>
        </div>
    </section>
    )
}
export default Section
            