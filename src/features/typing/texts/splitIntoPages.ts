export const splitIntoPages = <T>(items: T[], pageSize: number): T[][] => {
    const pages: T[][] = [];
    for (let i = 0; i < items.length; i += pageSize) pages.push(items.slice(i, i + pageSize));
    return pages;
}
