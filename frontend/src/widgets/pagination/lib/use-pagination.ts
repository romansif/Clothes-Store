const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const usePagination = (current: number, total: number, siblings = 1): (number | "...")[] => {
    if (total <= siblings * 2 + 5) return range(1, total);

    const left = Math.max(current - siblings, 1);
    const right = Math.min(current + siblings, total);

    const showLeftDots = left > 2;
    const showRightDots = right < total - 1;
    const edgeCount = siblings * 2 + 3;

    if (!showLeftDots) return [...range(1, edgeCount), "...", total];
    if (!showRightDots) return [1, "...", ...range(total - edgeCount + 1, total)];

    return [
        1,
        "...",
        ...range(left, right),
        "...", total
    ];
}