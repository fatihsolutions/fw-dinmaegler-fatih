export default function GridLayout({ children, columns = 2, className = "" }) {
    return (
        <div className={`grid gap-6 w-300 mx-auto ${columns === 3 ? "grid-cols-3" : "grid-cols-2"} ${className}`}>
            {children}
        </div>

    )
}