
export function StatusIndicator({size = 20, status}) {

    const STATUSTOCOLORS = [
        'grey',
        'grey',
        'green',
        'yellow',
        'orange',
        'red'
    ]

    return (
        <svg width={size} height={size} viewBox="0 0 {size} {size}">
            <circle cx={size / 2} cy={size / 2} r={size / 2} fill={STATUSTOCOLORS[(status / 100) | 0] ?? STATUSTOCOLORS[0]} />
        </svg>
    )
}