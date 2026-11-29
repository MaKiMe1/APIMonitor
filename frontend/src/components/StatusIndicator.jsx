
export function StatusIndicator({size = 20}) {
    return (
        <svg width={size} height={size} viewBox="0 0 {size} {size}">
            <circle cx={size / 2} cy={size / 2} r={size / 2} />
        </svg>
    )
}