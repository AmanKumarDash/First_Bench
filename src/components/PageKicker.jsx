export default function PageKicker({ number, children, light = false }) {
  return (
    <div className={`section-kicker${light ? ' section-kicker-light' : ''}`}>
      <span>{number}</span> {children}
    </div>
  );
}
